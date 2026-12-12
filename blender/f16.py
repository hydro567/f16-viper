# F-16C parametrik model. Calistir: blender -b -P f16.py -- <cikti.glb> [render klasoru]
# Eksenler: X = sol kanat (+), Y = burundan kuyruga (s - 7.5), Z = yukari. glTF'de burun +Z'ye bakar.
import bpy, bmesh, sys, os, math
import numpy as np
from math import pi, sin, cos, radians

args = sys.argv[sys.argv.index('--') + 1:]
OUT = args[0]
SHOT = args[1] if len(args) > 1 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
S0 = 7.5
GROUND = -1.92

# ---------------------------------------------------------------- malzemeler
def mat(name, color, rough=.5, metal=0., alpha=1., emit=None, es=1.):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Alpha'].default_value = alpha
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = es
    return m

M = dict(
    Body=mat('Body', (.33, .36, .39), .48, .25),
    Glass=mat('Glass', (.10, .08, .04), .05, .3, .42),
    Dark=mat('Dark', (.012, .013, .015), .75),
    Cockpit=mat('Cockpit', (.05, .055, .06), .7),
    Nozzle=mat('Nozzle', (.16, .15, .145), .38, .95),
    NozzleIn=mat('NozzleIn', (.06, .05, .045), .6, .8),
    Burner=mat('Burner', (.05, .03, .02), .6, 0, 1, (1, .35, .08), .0),
    Gear=mat('Gear', (.72, .73, .72), .4, .2),
    Chrome=mat('Chrome', (.8, .8, .8), .12, 1),
    Tire=mat('Tire', (.015, .015, .016), .85),
    Store=mat('Store', (.40, .42, .43), .5, .15),
    Bomb=mat('Bomb', (.10, .115, .075), .6, .1),
    Band=mat('Band', (.65, .45, .04), .5),
    Seeker=mat('Seeker', (.02, .02, .025), .08, .6),
    Helmet=mat('Helmet', (.45, .46, .46), .3),
    Visor=mat('Visor', (.01, .01, .012), .04, .8),
    Suit=mat('Suit', (.07, .085, .05), .9),
    NavRed=mat('NavRed', (.5, .02, .02), .3, 0, 1, (1, .03, .02), 3),
    NavGreen=mat('NavGreen', (.02, .4, .1), .3, 0, 1, (.03, 1, .2), 3),
    NavWhite=mat('NavWhite', (.8, .8, .8), .3, 0, 1, (1, .95, .85), 3),
)

# ---------------------------------------------------------------- yardimcilar
def P(x, s, z):
    return (x, s - S0, z)

def obj(name, verts, faces, material, parent=None, sharp=32, smooth=True, recalc=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(map(float, v)) for v in verts], [], faces)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6)
    if recalc: bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    me.materials.append(M[material])
    if smooth:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        me.set_sharp_from_angle(angle=radians(sharp))
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o

def empty(name, parent=None):
    o = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o

def loft(rings, cap0=True, cap1=True, closed=True):
    n = len(rings[0]); v = [p for r in rings for p in r]; f = []
    for i in range(len(rings) - 1):
        for j in range(n if closed else n - 1):
            a, b = i * n + j, i * n + (j + 1) % n
            f.append((a, b, b + n, a + n))
    if cap0: f.append(tuple(range(n))[::-1])
    if cap1: f.append(tuple((len(rings) - 1) * n + j for j in range(n)))
    return v, f

def merge(parts):
    V, F = [], []
    for v, f in parts:
        o = len(V); V += list(v); F += [tuple(i + o for i in q) for q in f]
    return V, F

def curve(keys):
    """monotona yakin yumusak interpolasyon"""
    k = np.array(keys, float); x, y = k[:, 0], k[:, 1]
    d = np.diff(y) / np.diff(x); m = np.zeros(len(x)); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1):
        if d[i-1] * d[i] > 0:
            a, b = x[i] - x[i-1], x[i+1] - x[i]
            m[i] = (a + b) * 3 / ((2*b + a) / d[i-1] + (b + 2*a) / d[i])
    def f(t):
        t = min(max(t, x[0]), x[-1]); i = min(np.searchsorted(x, t, 'right') - 1, len(x) - 2)
        h = x[i+1] - x[i]; u = (t - x[i]) / h
        return float((1+2*u)*(1-u)**2*y[i] + u*(1-u)**2*h*m[i] + u*u*(3-2*u)*y[i+1] + u*u*(u-1)*h*m[i+1])
    return f

def tube(a, b, r0, r1=None, n=14):
    a, b = np.array(a, float), np.array(b, float); r1 = r0 if r1 is None else r1
    d = (b - a) / np.linalg.norm(b - a)
    u = np.cross(d, [0, 0, 1] if abs(d[2]) < .9 else [1, 0, 0]); u /= np.linalg.norm(u); w = np.cross(d, u)
    ring = lambda c, r: [tuple(c + r * (cos(t) * u + sin(t) * w)) for t in np.linspace(0, 2*pi, n, endpoint=False)]
    return loft([ring(a, r0), ring(b, r1)])

def revolve(profile, x, z, n=28):
    """profile: [(s, r)] ; govde ekseni boyunca donel cisim"""
    return loft([[P(x + max(r, 1e-4) * cos(t), s, z + max(r, 1e-4) * sin(t)) for t in np.linspace(0, 2*pi, n, endpoint=False)] for s, r in profile])

def box(x0, x1, s0, s1, z0, z1):
    v = [P(x, s, z) for x in (x0, x1) for s in (s0, s1) for z in (z0, z1)]
    return v, [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]

def foil(le, te, half, n=12):
    """kanat kesiti (u, t): hucumdan firara"""
    u = (1 - np.cos(np.linspace(0, pi, n))) / 2
    t = half * (2.6 * np.sqrt(u) * (1 - u) ** .9 * .75 + .02)
    up = [(le + (te - le) * a, b) for a, b in zip(u, t)]
    return up + [(a, -b) for a, b in up[-2:0:-1]]

def panel(stations, half_fn=None):
    """stations: [(ekstrusyon noktasi fn(s,t)->P , le, te, yarikalinlik)]"""
    return loft([[fn(s, t) for s, t in foil(le, te, h)] for fn, le, te, h in stations])

# ---------------------------------------------------------------- atlas UV (4000x5200, 200 px/m)
def atlas(o):
    me = o.data; uv = me.uv_layers.new(name='UVMap'); mw = o.matrix_world
    for p in me.polygons:
        nx, nz = p.normal.x, p.normal.z
        for li in p.loop_indices:
            c = me.vertices[me.loops[li].vertex_index].co; s = c.y + S0
            if abs(nx) > abs(nz) * 1.15 and abs(nx) > .35:
                if nx > 0: px, py = (s + 1) * 200, 3200 + (3.6 - c.z) * 200
                else:      px, py = (15 - s) * 200, 4200 + (3.6 - c.z) * 200
            elif nz >= 0: px, py = (5 - c.x) * 200, (s + 1) * 200
            else:         px, py = 2000 + (5 + c.x) * 200, (s + 1) * 200
            uv.data[li].uv = (px / 4000, 1 - py / 5200)

ROOT = empty('F16')

# ---------------------------------------------------------------- govde
W  = curve([(0,.012),(.25,.115),(.6,.225),(1.1,.34),(1.7,.445),(2.4,.525),(3.2,.575),(4.2,.61),(5.2,.64),(6.2,.70),(7.2,.77),(8.5,.83),(9.8,.87),(11,.80),(12,.71),(13.25,.585)])
T  = curve([(0,-.108),(.25,-.01),(.6,.085),(1.1,.19),(1.7,.295),(2.4,.40),(2.9,.46),(3.6,.50),(4.8,.56),(5.3,.74),(5.8,.90),(6.4,.93),(7.4,.90),(8.5,.85),(10,.79),(11.5,.71),(13.25,.585)])
B  = curve([(0,-.132),(.25,-.225),(.6,-.315),(1.1,-.41),(1.7,-.495),(2.4,-.56),(3.2,-.605),(4.6,-.63),(5.4,-.66),(6.4,-.80),(7.4,-.96),(8.5,-1.03),(9.8,-1.02),(11,-.92),(12,-.77),(13.25,-.585)])
E  = curve([(3.3,.50),(3.7,.64),(4.3,.80),(5.0,.95),(5.8,1.07),(6.6,1.16),(7.2,1.22),(8,1.22),(11,1.2),(11.9,1.1),(13.25,1.02)])   # strake / omuz kenari
NE = curve([(0,2),(2.5,2.05),(5,2.25),(8,2.5),(11,2.4),(13.25,2)])
TE = curve([(3.3,.005),(5,.012),(7,.03),(9,.075),(11,.085),(13.25,.10)])
ZC = curve([(0,-.12),(1.2,-.1),(3.4,0),(13.25,0)])

def body_ring(s, nq=17):
    w, t, b, n, zc = W(s), T(s), B(s), NE(s), ZC(s)
    q = [(pi/2) * (i / (nq-1)) ** 1.7 for i in range(nq)]
    ang = q + [pi - a for a in q[-2::-1]] + [pi + a for a in q[1:]] + [2*pi - a for a in q[-2:0:-1]]
    mid, e, te = (t + b) / 2 * .55 + zc * .45, E(s), TE(s); strake = s > 3.3
    out = []
    for a in ang:
        ca, sa = cos(a), sin(a); r = np.concatenate([np.linspace(0, 2.0, 1600)])
        x, z = np.abs(r * ca), zc + r * sa
        h = np.where(z > mid, t - mid, mid - b)
        k = ((x / w) ** n + (np.abs(z - mid) / h) ** n) ** (1 / n)
        d = (k - 1) * min(w, (t - b) / 2)
        if strake:
            th = te + (.24 - te) * np.clip(1 - x / e, 0, 1) ** 1.5 * min(1, (s - 3.3) / 2.5)
            d2 = np.maximum(np.abs(z) - th, x - e)
            kk = .11 * min(1, (s - 3.3) / 1.2) + 1e-4
            hh = np.clip(.5 + .5 * (d2 - d) / kk, 0, 1)
            blend = np.where(x < e - .02, kk * hh * (1 - hh), 0)
            d = d2 * (1 - hh) + d * hh - blend
        i = int(np.argmax(d > 0)); i = max(i, 1)
        rr = r[i-1] + (r[i] - r[i-1]) * (0 - d[i-1]) / (d[i] - d[i-1] + 1e-12)
        out.append(P(rr * ca, s, zc + rr * sa))
    return out

ss = list(np.concatenate([[0, .03, .08, .16], np.linspace(.28, 13.25, 120)]))
v, f = loft([body_ring(s) for s in ss])
body = obj('Fuselage', v, f, 'Body', ROOT, sharp=38)
# kokpit acikligi
bm = bmesh.new(); bm.from_mesh(body.data)
kill = [q for q in bm.faces if 3.42 < q.calc_center_median().y + S0 < 5.15 and abs(q.calc_center_median().x) < .37 and q.calc_center_median().z > .2]
bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(body.data); bm.free()
atlas(body)

# ---------------------------------------------------------------- hava aligi
IW = curve([(4.55,.60),(5.5,.66),(7,.72),(9.3,.62)]); IT = curve([(4.55,-.69),(6,-.66),(9.3,-.6)])
IB = curve([(4.55,-1.27),(5.3,-1.33),(6.5,-1.30),(8,-1.16),(9.3,-.98)])
def intake_ring(s, sc=1., n=44, rake=True):
    w, t, b = IW(s) * sc, IT(s), IB(s); c = (t + b) / 2; h = (t - b) / 2 * (1 - (1 - sc) * 1.7); out = []
    for a in np.linspace(0, 2*pi, n, endpoint=False):
        ca, sa = cos(a), sin(a); e = 2 / 2.7
        x = w * math.copysign(abs(ca) ** e, ca); z = h * math.copysign(abs(sa) ** e, sa)
        k = max(0, 1 - (s - 4.55) / 2.5)
        ds = -z * .30 * k if rake else 0           # agiz hafif egik
        out.append(P(x, s + ds, c + z + .15 * (x / w) ** 2 * k))
    return out
sts = np.linspace(4.55, 9.3, 26)
outer = [intake_ring(s) for s in sts]
lip = [intake_ring(4.53, .985), intake_ring(4.55, .955)]
v, f = loft([lip[1], lip[0]] + outer, cap0=False)
o = obj('Intake', v, f, 'Body', ROOT, recalc=False)
bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); atlas(o)
v, f = loft([intake_ring(s, .955 - (s - 4.55) * .05) for s in np.linspace(4.55, 7, 10)], cap0=False)
o = obj('IntakeDuct', v, [q[::-1] for q in f], 'Dark', ROOT, recalc=False)
for s_ in (1,):
    v, f = loft([[P(x, s, z) for x, s, z in ((-.26*k, 4.75 + .55*(1-k), -.60), (.26*k, 4.75 + .55*(1-k), -.60), (.26*k, 4.75 + .55*(1-k), -.80), (-.26*k, 4.75 + .55*(1-k), -.80))] for k in (.02, 1)] + [[P(x, 7, z) for x, z in ((-.3,-.6),(.3,-.6),(.3,-.8),(-.3,-.8))]])
    obj('Diverter', v, f, 'Body', ROOT, smooth=False); atlas(bpy.data.objects['Diverter'])

# ---------------------------------------------------------------- kanatlar
def wing(sx):
    st = []
    for x in np.linspace(.75, 4.72, 14):
        le, te = 10.12 - (4.72 - x) * .839, 11.12 + (4.72 - x) * .015
        st.append((lambda s, t, x=x: P(sx * x, s, t), le, te, .04 * (te - le) * .5 + .006))
    v, f = panel(st); o = obj('Wing_' + ('L' if sx > 0 else 'R'), v, f, 'Body', ROOT, sharp=40); atlas(o)
    # uc rayi
    v, f = merge([box(sx*4.72 - .05, sx*4.72 + .05, 9.55, 11.35, -.055, .055), tube(P(sx*4.72, 9.55, 0), P(sx*4.72, 9.2, 0), .055, .01)])
    obj('Rail_' + ('L' if sx > 0 else 'R'), v, f, 'Store', ROOT, smooth=False)
for sx in (1, -1): wing(sx)

def stab(sx):
    piv = empty('StabPivot_' + ('L' if sx > 0 else 'R'), ROOT); piv.location = P(sx * 1.0, 13.0, 0)
    st = []
    for k in np.linspace(0, 1, 8):
        x = 1.0 + 1.82 * k; le, te = 11.95 + 1.5 * k, 14.15 + .2 * k
        if k == 1: le += .06
        st.append((lambda s, t, x=x, k=k: P(sx * x, s, t - .30 * k), le, te, .035 * (te - le) * .5 + .006))
    v, f = panel(st); o = obj('Stab_' + ('L' if sx > 0 else 'R'), v, f, 'Body', None, sharp=40); atlas(o)
    o.parent = piv; o.matrix_parent_inverse = __import__('mathutils').Matrix.Translation(piv.location).inverted()
for sx in (1, -1): stab(sx)

# omuz raflari + hava frenleri
for sx in (1, -1):
    rr = []
    for s, hz, x0, x1 in ((11.6,.06,.55,1.06),(12.4,.13,.5,1.06),(13.2,.16,.48,1.05),(13.75,.13,.56,1.03),(14.05,.04,.60,1.0)):
        rr.append([P(sx*x, s, z) for x, z in ((x0,-hz),(x1-.05,-hz*.8),(x1,0),(x1-.05,hz*.8),(x0,hz))])
    v, f = loft(rr); o = obj('Shelf', v, f, 'Body', ROOT, sharp=30); atlas(o)

# ---------------------------------------------------------------- dikey kuyruk
st = []
for k in np.linspace(0, 1, 12):
    z = .70 + 2.35 * k; le, te = 9.75 + 2.6 * k, 13.35 + .32 * k
    if k > .97: le += .07
    st.append((lambda s, t, z=z: P(t, s, z), le, te, .045 * (te - le) * .5 + .008))
v, f = panel(st); o = obj('Fin', v, f, 'Body', ROOT, sharp=40); atlas(o)
st = []   # sirt dolgusu
for k in np.linspace(0, 1, 6):
    z = .72 + .55 * k; st.append((lambda s, t, z=z: P(t, s, z), 8.5 + 1.87 * k, 11.5, .07 * (1 - k) + .035))
v, f = panel(st); o = obj('FinRoot', v, f, 'Body', ROOT, sharp=40); atlas(o)
rr = []   # kuyruk koku kutusu
for s, w_, z1 in ((10.6,.02,.78),(11.4,.11,.94),(12.6,.145,.98),(13.6,.14,.96),(14.2,.10,.90),(14.3,.06,.86)):
    rr.append([P(x, s, z) for x, z in ((-w_,.5),(w_,.5),(w_,z1-.05),(w_*.6,z1),(-w_*.6,z1),(-w_,z1-.05))])
v, f = loft(rr); o = obj('FinBase', v, f, 'Body', ROOT, sharp=50); atlas(o)
for sx in (1, -1):   # karin kanatciklari
    st = []
    for k in np.linspace(0, 1, 4):
        st.append((lambda s, t, k=k: P(sx * (.50 + .17 * k) + t, s, -.72 - .62 * k), 10.7 + .62 * k, 12.25 - .1 * k, .022))
    v, f = panel(st); o = obj('Ventral', v, f, 'Body', ROOT, sharp=40); atlas(o)

# ---------------------------------------------------------------- egzoz
N = 96
def noz(s, r, g):
    out = []
    for i in range(N):
        a = 2*pi*i/N; k = r - (g if i % 4 == 0 else 0)
        out.append(P(k * cos(a), s, k * sin(a)))
    return out
v, f = loft([noz(13.22,.585,0), noz(13.34,.60,0), noz(13.36,.575,.012), noz(13.62,.575,.016), noz(13.64,.56,.02), noz(14.0,.515,.024), noz(14.38,.43,.022), noz(14.38,.405,.02), noz(14.0,.46,.012), noz(13.5,.50,.0), noz(12.6,.46,0)], False, False)
obj('Nozzle', v, f, 'Nozzle', ROOT, sharp=28, recalc=False)
bm = bmesh.new(); bm.from_mesh(bpy.data.objects['Nozzle'].data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(bpy.data.objects['Nozzle'].data); bm.free()
parts = [revolve([(12.62, .47), (12.6, .47)], 0, 0)]
for r in (.14, .27, .39):
    ring = [[P((r + .016*cos(b)) * cos(a), 12.75 + .016*sin(b), (r + .016*cos(b)) * sin(a)) for b in np.linspace(0, 2*pi, 6, endpoint=False)] for a in np.linspace(0, 2*pi, 33)]
    parts.append(loft(ring, False, False))
for a in np.linspace(0, 2*pi, 12, endpoint=False): parts.append(tube(P(.06*cos(a), 12.72, .06*sin(a)), P(.46*cos(a), 12.72, .46*sin(a)), .010, n=6))
parts.append(revolve([(13.0, .0), (12.85, .07), (12.6, .10)], 0, 0))
v, f = merge(parts); obj('Burner', v, f, 'Burner', ROOT)

# ---------------------------------------------------------------- kanopi + kokpit
CW = curve([(2.78,.02),(3.0,.20),(3.4,.335),(4.0,.415),(4.7,.43),(5.3,.41),(5.95,.33)])
CH = curve([(2.78,.0),(3.0,.135),(3.4,.36),(3.9,.585),(4.4,.685),(4.9,.665),(5.4,.54),(5.95,.33)])
CZ = curve([(2.78,.45),(3.4,.485),(4.4,.53),(5.3,.60),(5.95,.62)])
def can(s, k=1., n=25, a0=-.18):
    return [P(CW(s)*k*cos(a), s, CZ(s) + CH(s)*k*sin(a)) for a in np.linspace(a0, pi - a0, n)]
v, f = loft([can(s) for s in np.linspace(2.78, 5.22, 30)], False, False, closed=False)
obj('Canopy', v, f, 'Glass', ROOT, recalc=False)
v, f = loft([can(s) for s in np.linspace(5.30, 5.95, 10)], False, False, closed=False)
obj('CanopyAft', v, f, 'Glass', ROOT, recalc=False)
v, f = merge([loft([can(s, k) for s, k in ((5.21,1.0),(5.21,1.018),(5.31,1.018),(5.31,1.0))], False, False, closed=False)])
o = obj('CanopyFrame', v, f, 'Body', ROOT); atlas(o)
def sill(sx):
    rr = []
    for s in np.linspace(2.82, 5.95, 26):
        x, z = CW(s) * cos(-.18), CZ(s) + CH(s) * sin(-.18)
        rr.append([P(sx*(x+a), s, z+b) for a, b in ((-.02,-.05),(.022,-.05),(.022,.035),(-.012,.045))])
    return loft(rr)
v, f = merge([sill(1), sill(-1)]); o = obj('CanopySill', v, f, 'Body', ROOT); atlas(o)
v, f = merge([box(-.37,.37,3.45,5.2,.02,.05), box(-.37,-.35,3.75,5.2,.02,.50), box(.35,.37,3.75,5.2,.02,.50), box(-.37,.37,5.15,5.2,.02,.62), box(-.33,.33,3.42,3.45,.02,.50),
    box(-.35,-.21,3.8,5.0,.05,.44), box(.21,.35,3.8,5.0,.05,.44), box(-.24,.24,3.36,3.74,.30,.64), box(-.09,.09,3.40,3.68,.64,.72)])
obj('CockpitTub', v, f, 'Cockpit', ROOT, smooth=False)
def lean(pts, piv=(4.35, .15), a=radians(30)):
    out = []
    for x, y, z in pts:
        ds, dz = y + S0 - piv[0], z - piv[1]; out.append(P(x, piv[0] + ds*cos(a) + dz*sin(a), piv[1] - ds*sin(a) + dz*cos(a)))
    return out
sb = merge([box(-.19,.19,4.35,4.47,.15,.90), box(-.15,.15,4.33,4.45,.90,1.04)]); v = lean(sb[0]) ; f = sb[1]
v, f = merge([(v, f), box(-.19,.19,3.95,4.45,.10,.24)]); obj('Seat', v, f, 'Cockpit', ROOT, smooth=False)
def ball(c, r, n=18, m=12):
    return loft([[P(c[0] + r[0]*sin(b)*cos(a), c[1] + r[1]*sin(b)*sin(a), c[2] + r[2]*cos(b)) for a in np.linspace(0, 2*pi, n, endpoint=False)] for b in np.linspace(.02, pi-.02, m)])
v, f = merge([ball((0,4.42,.48),(.20,.15,.27)), tube(P(.2,4.4,.62),P(.28,4.1,.40),.06,.05), tube(P(-.2,4.4,.62),P(-.28,4.1,.40),.06,.05), tube(P(.28,4.1,.40),P(.26,3.8,.44),.05,.04), tube(P(-.28,4.1,.40),P(-.26,3.8,.44),.05,.04)]); obj('Pilot', v, f, 'Suit', ROOT)
v, f = ball((0,4.44,.90),(.125,.145,.145)); obj('Helmet', v, f, 'Helmet', ROOT)
v, f = merge([ball((0,4.385,.915),(.112,.11,.085))]); obj('Visor', v, f, 'Visor', ROOT)
v, f = merge([ball((0,4.33,.83),(.055,.06,.06))]); obj('Mask', v, f, 'Dark', ROOT)
v, f = loft([[P(x, s, z) for x, z, s in ((-.10,.72,3.60),(.10,.72,3.60),(.085,.94,3.74),(-.085,.94,3.74))], [P(x, s + .006, z) for x, z, s in ((-.10,.72,3.60),(.10,.72,3.60),(.085,.94,3.74),(-.085,.94,3.74))]]); obj('HUD', v, f, 'Glass', ROOT, smooth=False)

# ---------------------------------------------------------------- kucuk detaylar
zt = -.12
v, f = merge([tube(P(0,.05,zt), P(0,-.30,zt), .024, .016), tube(P(0,-.30,zt), P(0,-.62,zt), .012, .006)]); obj('Pitot', v, f, 'Gear', ROOT)
parts = []
for x in (-.11, -.037, .037, .11):           # IFF "bird slicer" antenleri
    z = T(2.42) - .03; parts.append(loft([[P(x-.006,2.32,z),P(x+.006,2.32,z),P(x+.006,2.52,z),P(x-.006,2.52,z)], [P(x-.003,2.44,z+.13),P(x+.003,2.44,z+.13),P(x+.003,2.52,z+.13),P(x-.003,2.52,z+.13)]]))
parts.append(loft([[P(-.01,7.2,.88),P(.01,7.2,.88),P(.01,7.55,.88),P(-.01,7.55,.88)], [P(-.005,7.42,1.10),P(.005,7.42,1.10),P(.005,7.58,1.10),P(-.005,7.58,1.10)]]))
parts.append(loft([[P(-.01,5.0,-1.27),P(.01,5.0,-1.27),P(.01,5.28,-1.29),P(-.01,5.28,-1.29)], [P(-.005,5.18,-1.47),P(.005,5.18,-1.47),P(.005,5.31,-1.47),P(-.005,5.31,-1.47)]]))
for sx in (1,-1): parts.append(tube(P(sx*.36,1.25,-.08), P(sx*.47,1.22,-.08), .02, .012))
v, f = merge(parts); obj('Antennas', v, f, 'Store', ROOT, smooth=False)
v, f = merge([tube(P(.56,5.2,.30), P(.60,4.55,.28), .05, .03)]); obj('GunPort', v, f, 'Dark', ROOT)
for nm, m_, pt in (('NavL','NavRed',(4.78,10.0,0)),('NavR','NavGreen',(-4.78,10.0,0)),('NavT','NavWhite',(0,13.68,2.98)),('NavI1','NavRed',(.66,5.1,-.98)),('NavI2','NavGreen',(-.66,5.1,-.98))):
    v, f = ball(pt, (.03,.06,.03), 8, 6); obj(nm, v, f, m_, ROOT)

# ---------------------------------------------------------------- muhimmat
def fins(s0, s1, span0, span1, r, x, z, rot=pi/4, sweep=.6, t=.006):
    ps = []
    for i in range(4):
        a = rot + i*pi/2; c, d = cos(a), sin(a); nx, nz = -d*t, c*t
        q = lambda rad, s, g: P(x + rad*c + g*nx, s, z + rad*d + g*nz)
        ps.append(loft([[q(r*.8,s0,-1),q(r*.8,s0,1),q(r*.8,s1,1),q(r*.8,s1,-1)], [q(span1,s0+(s1-s0)*sweep,-.5),q(span1,s0+(s1-s0)*sweep,.5),q(span1,s1,.5),q(span1,s1,-.5)]]))
    return merge(ps)
def missile(name, x, z, s0, L, r, kind, parent):
    e = empty(name, parent)
    n0 = .55 if kind == 'AMRAAM' else .22
    prof = [(s0 + n0*u, r * (1 - (1-u)**2) ** .75) for u in np.linspace(0, 1, 10)] + [(s0 + L*.99, r), (s0 + L, r*.8)]
    v, f = revolve(prof, x, z, 22)
    ff = fins(s0+L*.50, s0+L*.60, 0, r+.13, r, x, z, sweep=.85) if kind == 'AMRAAM' else fins(s0+L*.10, s0+L*.16, 0, r+.10, r, x, z, sweep=.6)
    f2 = fins(s0+L*.90, s0+L*.985, 0, r+.17, r, x, z, sweep=.55)
    vv, fv = merge([(v, f), ff, f2]); obj(name + '_b', vv, fv, 'Store', e, sharp=30)
    v, f = merge([revolve([(s0+L*k, r+.002), (s0+L*k+.05, r+.002)], x, z, 22) for k in (.32, .70)]); obj(name + '_band', v, f, 'Band', e)
    if kind != 'AMRAAM': v, f = ball((x, s0+.05, z), (r*.82, .09, r*.82)); obj(name + '_s', v, f, 'Seeker', e)
def pylon(x, z0, z1, s0, s1, parent):
    v, f = loft([[P(x-.03*k,s0+.0,z0),P(x+.03*k,s0,z0),P(x+.055*k,s0+.35,z0),P(x+.05*k,s1,z0),P(x-.05*k,s1,z0),P(x-.055*k,s0+.35,z0)] for k in (1,)] + [[P(x-.03,s0+.30,z1),P(x+.03,s0+.30,z1),P(x+.05,s0+.55,z1),P(x+.045,s1-.1,z1),P(x-.045,s1-.1,z1),P(x-.05,s0+.55,z1)]])
    obj('Pylon', v, f, 'Store', parent, sharp=30)
STO = empty('Stores', ROOT)
for sx, n in ((1,'L'),(-1,'R')):
    missile('Amraam_'+n, sx*4.86, 0, 8.35, 3.66, .089, 'AMRAAM', STO)
    x = sx*3.98; pylon(x, 0, -.22, 9.65, 10.9, STO); missile('Sidewinder_'+n, x, -.31, 8.65, 3.02, .064, 'AIM9', STO)

def bomb(name, x, z, s0, parent):
    e = empty(name, parent)
    prof = [(s0+a, b) for a, b in ((0,.02),(.03,.06),(.12,.075),(.35,.135),(.7,.195),(1.1,.226),(1.7,.229),(2.2,.222),(2.75,.19),(2.8,.17),(3.45,.12),(3.6,.10))]
    vv, fv = merge([revolve(prof, x, z, 26), fins(s0+2.95, s0+3.5, 0, .32, .15, x, z, sweep=.45, t=.01), fins(s0+.95, s0+2.0, 0, .262, .226, x, z, rot=pi/4, sweep=.15, t=.008)])
    obj(name + '_b', vv, fv, 'Bomb', e, sharp=30)
    v, f = merge([revolve([(s0+.50,.170),(s0+.55,.180)], x, z, 26), revolve([(s0+.62,.190),(s0+.67,.198)], x, z, 26)]); obj(name + '_band', v, f, 'Band', e)
    return e
BMB = empty('Bombs', ROOT); TNK = empty('Tanks', ROOT)
for sx, n in ((1,'L'),(-1,'R')):
    pylon(sx*3.02, 0, -.32, 8.95, 10.8, BMB); bomb('JDAM_'+n, sx*3.02, -.56, 8.05, BMB)
    pylon(sx*1.83, 0, -.36, 8.1, 10.7, TNK)
    x, z = sx*1.83, -.69; s0, L = 6.75, 5.3
    prof = [(s0 + L*u, .335 * (max(0, sin(pi * min(1, u/.36) / 2)) ** .72 if u < .36 else (1 if u < .56 else cos(pi/2 * ((u-.56)/.445)) ** .8))) for u in np.linspace(0, 1, 40)]
    ff = fins(s0+L*.86, s0+L*.985, 0, .36, .12, x, z, rot=0, sweep=.45)
    v, f = merge([revolve(prof, x, z, 30), ff]); obj('Tank_'+n, v, f, 'Store', TNK, sharp=30)

# ---------------------------------------------------------------- inis takimi
GEAR = empty('Gear', ROOT)
def wheel(name, x, s, r, w):
    z = GROUND + r
    prof = [(-w/2*.55, r*.55), (-w/2, r*.62), (-w/2, r*.9), (-w/2*.7, r), (w/2*.7, r), (w/2, r*.9), (w/2, r*.62), (w/2*.55, r*.55)]
    rg = lambda pr, n=36: loft([[P(x+d, s + q*cos(a), z + q*sin(a)) for a in np.linspace(0, 2*pi, n, endpoint=False)] for d, q in pr])
    v, f = rg(prof); obj(name, v, f, 'Tire', GEAR, sharp=35)
    v, f = rg([(-w/2*.62, r*.12),(-w/2*.7, r*.3),(-w/2*.5, r*.5),(-w/2*.6, r*.57),(w/2*.6, r*.57),(w/2*.5, r*.5),(w/2*.7, r*.3),(w/2*.62, r*.12)]); obj(name + '_hub', v, f, 'Gear', GEAR, sharp=35)
    return z
zn = wheel('WheelN', 0, 5.55, .235, .15)
v, f = merge([tube(P(0,5.35,-1.15), P(0,5.50,zn+.28), .052), tube(P(-.11,5.50,zn+.26), P(.11,5.50,zn+.26), .035), tube(P(.11,5.50,zn+.27), P(.11,5.55,zn), .024), tube(P(-.11,5.50,zn+.27), P(-.11,5.55,zn), .024), tube(P(0,5.40,-1.28), P(0,6.0,-1.2), .03), tube(P(-.13,5.55,zn), P(.13,5.55,zn), .02)]); obj('StrutN', v, f, 'Gear', GEAR)
v, f = tube(P(0,5.46,-1.36), P(0,5.50,zn+.28), .030); obj('OleoN', v, f, 'Chrome', GEAR)
v, f = merge([loft([[P(.17,5.15,-1.28),P(.185,5.15,-1.28),P(.185,6.1,-1.27),P(.17,6.1,-1.27)], [P(.30,5.2,-1.62),P(.312,5.2,-1.62),P(.312,6.0,-1.62),P(.30,6.0,-1.62)]])]); o = obj('DoorN', v, f, 'Body', GEAR, smooth=False); atlas(o)
v, f = ball((0,5.36,-1.45), (.075,.05,.075)); obj('LandingLight', v, f, 'NavWhite', GEAR)
for sx in (1, -1):
    zm = wheel('WheelM', sx*1.18, 9.05, .335, .215)
    v, f = merge([tube(P(sx*.50,9.0,-.85), P(sx*1.04,9.05,zm), .062), tube(P(sx*.45,8.2,-.95), P(sx*1.0,9.03,zm+.1), .038), tube(P(sx*.42,9.6,-.95), P(sx*.90,9.05,zm+.28), .030), tube(P(sx*.98,9.05,zm), P(sx*1.20,9.05,zm), .055), tube(P(sx*.25,9.02,-1.0), P(sx*.80,9.04,zm+.36), .03)]); obj('StrutM', v, f, 'Gear', GEAR)
    v, f = loft([[P(sx*.60,8.2,-.93),P(sx*.615,8.2,-.93),P(sx*.615,9.9,-.93),P(sx*.60,9.9,-.93)], [P(sx*.98,8.35,-1.30),P(sx*.99,8.35,-1.30),P(sx*.99,9.75,-1.30),P(sx*.98,9.75,-1.30)]]); o = obj('DoorM', v, f, 'Body', GEAR, smooth=False); atlas(o)

# ---------------------------------------------------------------- disa aktar
bpy.context.view_layer.update()
tri = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons)
print('UCGEN', tri)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_apply=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(__file__))[0] + '.blend')

if SHOT:
    import mathutils
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 1000, 600
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .4, .5, 1)
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = 4; l.angle = .05; lo = bpy.data.objects.new('sun', l); sc.collection.objects.link(lo); lo.rotation_euler = (.7, .3, .5)
    c = bpy.data.cameras.new('c'); c.lens = 50; co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); sc.camera = co
    for i, (pos, tgt) in enumerate([((9,-14,4),(0,-.5,0)), ((20,0,.8),(0,0,.5)), ((.01,0,26),(0,0,0)), ((4,-12,-2.2),(0,-2,-.3)), ((-8,13,4),(0,2,.3)), ((3.5,-6.5,2.2),(0,-3.6,.4))]):
        co.location = pos; co.rotation_euler = (mathutils.Vector(tgt) - mathutils.Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
        if i == 2: co.rotation_euler = (0, 0, 0)
        sc.render.filepath = os.path.join(SHOT, f'f{i}.png'); bpy.ops.render.render(write_still=True)
