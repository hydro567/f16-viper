# F-16 kokpit ici. Calistir: blender -b -P cockpit.py -- <cikti.glb>
# Goz noktasi orijinde. P(x, f, u): x = sol (+), f = ileri, u = yukari (metre). three.js'te (x, u, f) olur.
import bpy, bmesh, sys
from math import pi, sin, cos, radians
from mathutils import Vector, Matrix

OUT = sys.argv[sys.argv.index('--') + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
P = lambda x, f, u: Vector((x, -f, u))

def mat(name, c, rough=.6, metal=0., alpha=1., emit=None, es=1.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['Alpha'].default_value = alpha
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = es
    return m
M = {n: mat('C_' + n, *a) for n, a in dict(
    Shield=((.022, .023, .025), .95), Panel=((.16, .17, .18), .62), Bezel=((.03, .031, .034), .5), Key=((.07, .072, .076), .55),
    Frame=((.10, .105, .11), .45, .4), Rail=((.20, .215, .23), .5, .2), Metal=((.45, .46, .47), .3, .9), Glove=((.085, .095, .065), .85), Palm=((.16, .13, .09), .8),
    Sleeve=((.11, .125, .075), .95), Grip=((.018, .018, .02), .55), Red=((.5, .03, .02), .4), Yellow=((.65, .42, .03), .5), Strap=((.14, .15, .12), .9),
    Glass=((.25, .5, .35), .05, 0., .10), GlassEdge=((.25, .55, .4), .1, 0., .55),
    MfdL=((0, 0, 0), .25), MfdR=((0, 0, 0), .25), Ded=((0, 0, 0), .3),
    Lamp=((.05, .3, .1), .4, 0., 1., (.15, 1., .35), 2.), LampA=((.4, .2, .02), .4, 0., 1., (1., .5, .08), 2.)).items()}

def add(name, bm, m, parent=None, bevel=0., seg=2, smooth=True):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    me.materials.append(M[m]); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.harden_normals = False
    if smooth:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=radians(35))
    if parent: o.parent = parent
    return o
def empty(name, loc):
    o = bpy.data.objects.new(name, None); o.location = loc; bpy.context.scene.collection.objects.link(o); return o
def box(name, c, s, m, tilt=0., bevel=.003, parent=None, yaw=0., roll=0.):
    """c = (x,f,u) merkez, s = (en, derinlik, boy); tilt: ust kenar ileri yatar"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    T = Matrix.Translation(P(*c)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Diagonal((s[0], s[1], s[2], 1))
    bmesh.ops.transform(bm, matrix=T, verts=bm.verts); return add(name, bm, m, parent, bevel)
def quad(name, c, w, h, m, tilt=0., yaw=0.):
    bm = bmesh.new(); R = Matrix.Translation(P(*c)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X')
    vs = [bm.verts.new(R @ Vector((x * w / 2, 0, z * h / 2))) for x, z in ((1, -1), (-1, -1), (-1, 1), (1, 1))]
    fc = bm.faces.new(vs); uv = bm.loops.layers.uv.new('UVMap')
    for l, t in zip(fc.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): l[uv].uv = t
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(M[m]); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def cyl(name, a, b, r0, r1, m, n=20, parent=None, bevel=0.):
    a, b = P(*a), P(*b); d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r0, radius2=r1, depth=d.length)
    bmesh.ops.transform(bm, matrix=Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(), verts=bm.verts); return add(name, bm, m, parent, bevel)
def blob(name, pts, m, parent=None, sub=2):
    """kalinlik degisen yumusak uzuv (metaball yerine skin benzeri loft): [(x,f,u,r)]"""
    bm = bmesh.new(); N = 12; rings = []
    V = [P(*p[:3]) for p in pts]
    for i, p in enumerate(pts):
        d = (V[min(i+1, len(V)-1)] - V[max(i-1, 0)]).normalized(); a = d.orthogonal().normalized()
        if i: a = (prev - d * prev.dot(d)).normalized()
        prev = a; c = d.cross(a); rings.append([bm.verts.new(V[i] + p[3] * (cos(t) * a + sin(t) * c)) for t in [2*pi*k/N for k in range(N)]])
    for r, q in zip(rings, rings[1:]):
        for k in range(N): bm.faces.new((r[k], r[(k+1) % N], q[(k+1) % N], q[k]))
    for r, e, s in ((rings[0], 0, -1), (rings[-1], -1, 1)):
        d = (V[1] - V[0] if e == 0 else V[-1] - V[-2]).normalized(); t = bm.verts.new(V[e] + d * s * pts[e][3] * .7)
        for k in range(N): bm.faces.new((r[k], r[(k+1) % N], t))
    o = add(name, bm, m, parent); md = o.modifiers.new('s', 'SUBSURF'); md.levels = md.render_levels = sub - 1; return o

TL = radians(14)   # gosterge paneli egimi
# ---------------------------------------------------------------- siperlik (glareshield)
bm = bmesh.new(); rows = []
for f, w, top, drop in ((.50, .395, -.200, .030), (.515, .40, -.180, .045), (.60, .40, -.168, .06), (.78, .37, -.165, .08), (1.0, .30, -.185, .10), (1.30, .17, -.24, .10)):
    rows.append([bm.verts.new(P(w * sin(a), f, top - drop * (1 - cos(a)) * 1.0 - (.05 if abs(a) > 1.5 else 0))) for a in [(-1 + 2*k/24) * pi/2 for k in range(25)]])
for r, q in zip(rows, rows[1:]):
    for k in range(24): bm.faces.new((r[k], r[k+1], q[k+1], q[k]))
low = [bm.verts.new(v.co + Vector((0, -.03, -.022))) for v in rows[0]]
for k in range(24): bm.faces.new((rows[0][k], rows[0][k+1], low[k+1], low[k]))
add('Glareshield', bm, 'Shield')
# ---------------------------------------------------------------- ana panel
box('MainPanel', (0, .640, -.465), (.80, .02, .43), 'Panel', TL, .004)
for sx in (1, -1):
    n = 'L' if sx > 0 else 'R'; c = (sx * .222, .592, -.318)
    box('Bezel' + n, c, (.196, .045, .196), 'Bezel', TL, .006, None)
    quad('Mfd' + n, (c[0], .5675, c[2]), .146, .146, 'Mfd' + n, TL)
    for k in range(5):
        o = (k - 2) * .0265
        for dx, du in ((o, .0855), (o, -.0855), (.0855, o), (-.0855, o)):

            box('Key', (c[0] + dx, .5665 + du * .249, c[2] + du * .97), (.0135, .010, .0135), 'Key', TL, .002)
    for dx in (.083, -.083):
        for du in (.083, -.083): cyl('Knob', (c[0] + dx, .572 + du * .249, c[2] + du * .97), (c[0] + dx, .556 + du * .249, c[2] + du * .97), .0052, .0045, 'Metal', 10)
# ---------------------------------------------------------------- ICP + DED
box('IcpBody', (0, .545, -.288), (.172, .07, .142), 'Bezel', radians(20), .006)
I = lambda dx, du, df=0: (dx, .508 + du * .364 - df, -.288 + du * .94)
for r in range(3):
    for k in range(3): box('IcpKey', I(.012 - k * .027 + .016, .012 - r * .027), (.022, .012, .022), 'Key', radians(20), .003)
for r in range(3): box('IcpKey', I(-.062, .012 - r * .027), (.028, .012, .020), 'Key', radians(20), .003)
for k, m in enumerate(('Key', 'Key', 'Yellow', 'Key', 'Key')): box('IcpTop', I(.062 - k * .031, .050), (.025, .012, .017), m, radians(20), .003)
for du in (.012, -.018): cyl('IcpWheel', I(.072, du, .0), I(.055, du, .0), .013, .013, 'Grip', 18, None, .002)
cyl('IcpRock', I(.062, -.048, -.006), I(.062, -.048, .012), .010, .009, 'Metal', 16, None, .002)
quad('Ded', (0, .4765, -.188), .150, .030, 'Ded')
# orta konsol: yapay ufuk + saatler
box('Pedestal', (0, .600, -.49), (.215, .06, .26), 'Panel', TL, .005)
for x, u, r in ((0, -.425, .048), (.072, -.40, .024), (-.072, -.40, .024), (.072, -.46, .024), (-.072, -.46, .024)):
    f = .566 + (u + .49) * .249
    cyl('Gauge', (x, f + .004, u), (x, f - .010, u + .002), r, r * .94, 'Bezel', 32, None, .002); cyl('GaugeFace', (x, f - .0095, u + .002), (x, f - .0112, u + .0022), r * .84, r * .84, 'Grip', 32)
    for a in range(0, 360, 30): t = radians(a); box('Tick', (x + r*.70*sin(t), f - .0118, u + .002 + r*.70*cos(t)), (.0014, .0008, r*.16), 'Metal', 0, 0, None, 0, t)
    box('Needle', (x + r*.2, f - .0125, u + .002 + r*.25), (.0022, .0008, r*.75), 'Yellow' if r > .04 else 'Metal', 0, 0, None, 0, .7)
# anahtarlar ve ikaz isiklari
for i in range(6):
    x = .118 + i * .036; cyl('Tog', (x, .600, -.452), (x, .585, -.450), .0035, .0035, 'Metal', 8); cyl('TogB', (x, .606, -.453), (x, .596, -.452), .008, .008, 'Bezel', 12)
    x = -x; cyl('Tog', (x, .600, -.452), (x, .585, -.447), .0035, .0035, 'Metal', 8); cyl('TogB', (x, .606, -.453), (x, .596, -.452), .008, .008, 'Bezel', 12)
for i, m in enumerate(('LampA', 'Bezel', 'Lamp')): box('Aoa', (.196, .555, -.130 - i * .019), (.016, .016, .015), m, 0, .002)
box('AoaB', (.196, .565, -.149), (.026, .02, .068), 'Bezel', 0, .003)
for i, m in enumerate(('Lamp', 'Bezel', 'Bezel')): box('Nws', (-.196, .555, -.130 - i * .019), (.016, .016, .015), m, 0, .002)
box('NwsB', (-.196, .565, -.149), (.026, .02, .068), 'Bezel', 0, .003)
# ---------------------------------------------------------------- HUD
HT = radians(-28); hc = (0, .60, -.012); hw, hh = .290, .300
bm = bmesh.new(); R = Matrix.Translation(P(*hc)) @ Matrix.Rotation(HT, 4, 'X'); pts = []
for k in range(8): a = pi/2 * k/7; pts.append((hw/2 - .045 + .045*cos(a), hh/2 - .045 + .045*sin(a)))
outl = pts + [(-x, z) for x, z in pts[::-1]] + [(-hw/2 + .02, -hh/2), (hw/2 - .02, -hh/2)]
f0 = [bm.verts.new(R @ Vector((x, -.004, z))) for x, z in outl]; f1 = [bm.verts.new(R @ Vector((x, .004, z))) for x, z in outl]
bm.faces.new(f0); bm.faces.new(f1[::-1]); add('HudGlass', bm, 'Glass', smooth=False)
bm = bmesh.new(); f0 = [bm.verts.new(R @ Vector((x, -.0045, z))) for x, z in outl]; f1 = [bm.verts.new(R @ Vector((x, .0045, z))) for x, z in outl]
for k in range(len(outl)): q = (k+1) % len(outl); bm.faces.new((f0[k], f0[q], f1[q], f1[k]))
add('HudEdge', bm, 'GlassEdge', smooth=False)
bm = bmesh.new(); R2 = Matrix.Translation(P(0, .655, -.030)) @ Matrix.Rotation(HT, 4, 'X')     # arkadaki ikinci cam
o2 = [(x * .94, z * .86) for x, z in outl]; fr = [bm.verts.new(R2 @ Vector((x, -.003, z))) for x, z in o2]; bk = [bm.verts.new(R2 @ Vector((x, .003, z))) for x, z in o2]
bm.faces.new(fr); bm.faces.new(bk[::-1]); add('HudGlass2', bm, 'Glass', smooth=False)
bm = bmesh.new(); fr = [bm.verts.new(R2 @ Vector((x, -.0035, z))) for x, z in o2]; bk = [bm.verts.new(R2 @ Vector((x, .0035, z))) for x, z in o2]
for k in range(len(o2)): q = (k+1) % len(o2); bm.faces.new((fr[k], fr[q], bk[q], bk[k]))
add('HudEdge2', bm, 'GlassEdge', smooth=False)
G = lambda x, z, d=0: (lambda v: (v.x, -v.y, v.z))(R @ Vector((x, d, z)))      # cam duzleminde nokta
edge = lambda z: hw/2 - .02 + .02 * min(1, (z + hh/2) / (hh - .045))          # camin yan kenari
for sx in (1, -1):      # cami iki yandan kavrayan metal braket: tabandan camin ortasina kadar
    bm = bmesh.new(); prof = []
    for z, w, d0, d1 in ((-.172, .016, -.030, .075), (-.13, .014, -.020, .070), (-.07, .011, -.014, .062), (-.01, .009, -.011, .040), (.035, .007, -.009, .012)):
        x = edge(z) + .0005; prof.append([bm.verts.new(P(*G(sx * (x + a), z, d))) for a, d in ((0, d0), (w, d0), (w, -d1), (0, -d1))])
    for r_, q_ in zip(prof, prof[1:]):
        for k in range(4): bm.faces.new((r_[k], r_[(k+1) % 4], q_[(k+1) % 4], q_[k]))
    bm.faces.new(prof[0]); bm.faces.new(prof[-1]); add('HudBracket', bm, 'Bezel', bevel=.002)
    for z in (-.10, -.045, .012):
        x = edge(z); cyl('HudScrew', G(sx * (x - .006), z, -.0046), G(sx * (x - .006), z, -.0085), .0052, .0046, 'Metal', 12)
        cyl('HudScrew', G(sx * (x + .010), z, -.013), G(sx * (x + .010), z, .0), .004, .004, 'Metal', 8)
    box('HudFoot', (sx*.140, .535, -.180), (.034, .13, .034), 'Frame', 0, .004)
box('HudBase', (0, .560, -.182), (.270, .14, .035), 'Shield', 0, .008); cyl('HudLens', (0, .565, -.175), (0, .565, -.158), .072, .066, 'Shield', 36, None, .003)
box('HudPad', (0, .488, -.188), (.22, .02, .040), 'Bezel', 0, .006)
# ---------------------------------------------------------------- kanopi esigi, yan konsollar
for sx in (1, -1):
    bm = bmesh.new(); rr = []
    for f, x, u in ((-.4, .46, -.17), (.0, .47, -.17), (.35, .455, -.185), (.65, .42, -.205), (.95, .345, -.235), (1.25, .235, -.28), (1.5, .10, -.33)):
        rr.append([bm.verts.new(P(sx * (x + a), f, u + b)) for a, b in ((-.035, -.30), (-.035, -.012), (-.022, 0), (.028, .004), (.05, -.02), (.05, -.30))])
    for r, q in zip(rr, rr[1:]):
        for k in range(5): bm.faces.new((r[k], r[k+1], q[k+1], q[k]))
    add('Sill', bm, 'Rail')
    for f, x, u in ((.18, .447, -.163), (.34, .440, -.168), (.50, .425, -.18)): box('Latch', (sx*x, f, u), (.018, .045, .014), 'Bezel', 0, .004)
    box('Console', (sx*.375, .22, -.50), (.15, .75, .12), 'Panel', 0, .006)
    for i in range(4):
        for j in range(3): cyl('CKnob', (sx*(.335 + j*.038), .36 + i*.055, -.442), (sx*(.335 + j*.038), .36 + i*.055, -.424), .009, .0075, 'Key', 12, None, .0015)
    box('SidePanel', (sx*.408, .40, -.36), (.012, .38, .16), 'Panel', 0, .003)
# kanopi cercevesi: siyah conta + metal cita + civatalar (cam js/cockpit.js'te ayni egriden uretilir)
import math
SILL = ((-.4, .46, -.17), (.0, .47, -.17), (.35, .455, -.185), (.65, .42, -.205), (.95, .345, -.235), (1.25, .235, -.28), (1.5, .10, -.33))
def sill(f):
    i = max(1, min(len(SILL) - 2, next((k for k, s in enumerate(SILL) if s[0] > f), len(SILL) - 1) - 1)); p0, p1, p2, p3 = SILL[i-1], SILL[i], SILL[min(i+1, len(SILL)-1)], SILL[min(i+2, len(SILL)-1)]
    for k in range(len(SILL) - 1):
        if SILL[k][0] <= f <= SILL[k+1][0]: t_ = (f - SILL[k][0]) / (SILL[k+1][0] - SILL[k][0]); return tuple(SILL[k][j] + (SILL[k+1][j] - SILL[k][j]) * t_ for j in (1, 2))
for sx in (1, -1):
    for prof, m in ((((-.008, .002), (-.008, .016), (.004, .030), (.016, .030), (.020, .002)), 'Frame'), (((.000, .026), (-.003, .036), (.003, .042), (.010, .036), (.012, .026)), 'Grip')):
        bm = bmesh.new(); rr = []
        for k in range(39):
            f = -.4 + 1.9 * k / 38; x, u = sill(f); rr.append([bm.verts.new(P(sx * (x + a), f, u + b)) for a, b in prof])
        for r_, q_ in zip(rr, rr[1:]):
            for k in range(4): bm.faces.new((r_[k], r_[k+1], q_[k+1], q_[k]))
        add('CanopyRim', bm, m)
    for k in range(24):
        f = -.1 + k * .062; x, u = sill(f); cyl('RimBolt', (sx*(x - .006), f, u + .0095), (sx*(x - .0115), f, u + .0105), .0048, .0042, 'Metal', 10)
box('Canopy handle', (.415, .46, -.26), (.02, .10, .02), 'Yellow', 0, .005)
# ---------------------------------------------------------------- yan cubuk + sag el
def hand(root, x, f, u, s):
    """yumruk: s=+1 sol el, -1 sag el; kavrama ekseni yukari"""
    a = lambda nm, pts, m='Glove': blob(nm, [(x + s*p[0], f + p[1], u + p[2], p[3]) for p in pts], m, root)
    a('HPalm', [(.030, -.048, -.030, .024), (.033, -.030, -.012, .032), (.032, -.008, .008, .032), (.024, .012, .022, .024)])
    for i in range(4):
        z = .036 - i * .021; r = .0112 - .0007 * i
        a('HFing', [(.034, .010, z, r*1.12), (.026, .032, z + .001, r*1.08), (.004, .041, z, r), (-.018, .030, z - .002, r*.96), (-.024, .012, z - .003, r*.86)], 'Glove')
    a('HThumb', [(.022, -.036, .018, .0155), (.004, -.040, .038, .0135), (-.012, -.028, .050, .0118), (-.018, -.012, .054, .0105)])
    a('HWrist', [(.030, -.060, -.036, .027), (.036, -.110, -.060, .030)], 'Palm')
    a('HSleeve', [(.036, -.095, -.052, .037), (.050, -.20, -.100, .046), (.070, -.36, -.17, .056)], 'Sleeve')
ST = empty('Stick', P(-.330, .470, -.345))
def stickparts(root, x, f, u):
    for a in (cyl('SBase', (x, f, u - .06), (x, f, u - .02), .032, .022, 'Bezel', 20, root, .003), blob('SGrip', [(x, f, u - .02, .017), (x, f + .004, u + .02, .0185), (x, f + .003, u + .055, .0175), (x, f - .004, u + .085, .021), (x, f - .008, u + .100, .020)], 'Grip', root)): pass
    cyl('SHat', (x + .006, f - .022, u + .098), (x + .006, f - .030, u + .104), .0065, .0055, 'Metal', 12, root); cyl('SPickle', (x - .010, f - .020, u + .106), (x - .010, f - .026, u + .113), .005, .005, 'Red', 12, root)
    box('STrig', (x, f + .024, u + .062), (.009, .016, .024), 'Metal', 0, .003, root)
stickparts(ST, -.330, .470, -.345); hand(ST, -.330, .470, -.325, -1)
TH = empty('Throttle', P(.345, .455, -.36))
box('TArm', (.370, .455, -.42), (.018, .03, .10), 'Metal', 0, .003, TH); blob('TGrip', [(.375, .450, -.350, .020), (.345, .452, -.335, .024), (.312, .455, -.335, .022), (.295, .456, -.338, .018)], 'Grip', TH)
hand(TH, .332, .455, -.318, 1)
for o in bpy.data.objects:      # cocuklari pivotlarina gore yerinde tut
    if o.parent in (ST, TH): o.matrix_parent_inverse = Matrix.Translation(o.parent.location).inverted()

# ---------------------------------------------------------------- ayni malzemeyi birlestir, aktar
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); groups = {}
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    groups.setdefault((o.data.materials[0].name, o.parent.name if o.parent else ''), []).append(o)
for (mn, pn), os_ in groups.items():
    bm = bmesh.new()
    for o in os_:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); bm.from_mesh(me)
    if pn: bmesh.ops.translate(bm, vec=-bpy.data.objects[pn].location, verts=bm.verts)
    me = bpy.data.meshes.new(mn); bm.to_mesh(me); bm.free(); me.materials.append(bpy.data.materials[mn])
    if not me.uv_layers: pass
    n = bpy.data.objects.new((pn + '_' if pn else '') + mn, me); bpy.context.scene.collection.objects.link(n)
    if pn: n.parent = bpy.data.objects[pn]
    for o in os_: bpy.data.objects.remove(o)
print('UCGEN', sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons))
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_apply=True)
