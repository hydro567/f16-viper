# Turk ucaklari filosu: her ucak ayri, gercek olculerinden kodla modellenir.
# Calistir: blender -b -P filo.py -- <cikti.glb> [render klasoru]
# Eksenler f16.py ile ayni: X sol kanat, s burundan kuyruga metre, Z yukari.
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'f16.py'), encoding='utf8').read()
exec(_src.split("ROOT = empty('F16')")[0])   # malzemeler ve loft/curve/foil yardimcilari
M['White'] = mat('White', (.75, .76, .77), .4)
M['Missile'] = mat('Missile', (.62, .64, .65), .4, .1)
M['Ship'] = mat('Ship', (.30, .33, .36), .6, .2)
M['ShipDeck'] = mat('ShipDeck', (.10, .105, .11), .85)
M['Window'] = mat('Window', (.02, .03, .04), .1, .6)
M['Disc'] = mat('Disc', (.10, .10, .10), .5, 0, .16)
M['Beacon'] = mat('Beacon', (.5, .02, .02), .3, 0, 1, (1, .05, .03), 3)
M['Form'] = mat('Form', (.25, .32, .26), .4, 0, 1, (.55, 1, .6), 1.2)
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
GOVDE = None
def sakla(vf):
    global GOVDE; GOVDE = BVHTree.FromPolygons([Vector(v) for v in vf[0]], [f for f in vf[1] if len(f) <= 4])
    return vf
def yanx(s, z):
    """govdenin s, z yuksekligindeki yari genisligi"""
    h = GOVDE.ray_cast(Vector(P(5, s, z)), Vector((-1, 0, 0))) if GOVDE else (None,)
    return h[0].x if h[0] is not None else 9
def maxw(s, z):
    return max(yanx(s, z - d) for d in np.linspace(-.1, 1.4, 16) if yanx(s, z - d) < 9) if GOVDE else 9
def ustz(x, s):
    h = GOVDE.ray_cast(Vector(P(x, s, 9)), Vector((0, 0, -1))) if GOVDE else (None,)
    return h[0].z if h[0] is not None else None
D = None; ROOT = None; BODY = 'Body'

def start(name, L, S, H, ztop, rgb, s0):
    """yeni ucak: L uzunluk, S aciklik, H yan gorunus yuksekligi"""
    global D, ROOT, BODY, S0, GOVDE
    GOVDE = None
    S0 = s0; D = (S, L, H, ztop); ROOT = empty(name); BODY = 'Body_' + name
    M[BODY] = mat(BODY, rgb, .5, .2)
    ROOT['a'] = [float(x) for x in (S, L, H, ztop, s0)]

def uv(o, off, rm=None):
    S, L, H, zt = D; W = max(S, L) + 1; Hc = L + 1 + 2 * H; me = o.data; lay = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        nx, nz = (p.normal.x, p.normal.z) if rm is None else (rm[0] @ np.array(p.normal))[[0, 2]]
        for li in p.loop_indices:
            c = me.vertices[me.loops[li].vertex_index].co
            if rm is None: x, s, z = c.x + off[0], c.y + off[1] + S0, c.z + off[2]
            else: w = rm[0] @ np.array(c) + rm[1]; x, s, z = w[0], w[1] + S0, w[2]
            if abs(nx) > abs(nz) * 1.15 and abs(nx) > .3:
                px, py = (s + .5, L + 1 + zt - z) if nx > 0 else (L + .5 - s, L + 1 + H + zt - z)
            else: px, py = S / 2 + .5 - x, s + .5
            lay.data[li].uv = (px / W, 1 - py / Hc)

def part(name, vf, material=None, parent=None, pivot=None, sharp=35, recalc=True, smooth=True):
    v, f = vf; off = pivot or (0, 0, 0); material = material or BODY
    v = [(a[0] - off[0], a[1] - off[1], a[2] - off[2]) for a in v]
    o = obj(name, v, f, material, parent or ROOT, sharp=sharp, recalc=recalc, smooth=smooth); o.location = off
    if material == BODY: uv(o, off)
    return o

def sect(s, w, t, b, zc, nu, nl, n=44):
    r = []
    for a in np.linspace(0, 2 * pi, n, endpoint=False):
        c, q = cos(a), sin(a); e = 2 / (nu if q >= 0 else nl); h = (t - zc) if q >= 0 else (zc - b)
        r.append(P(w * math.copysign(abs(c) ** e, c), s, zc + h * math.copysign(abs(q) ** e, q)))
    return r

def hull(name, K, n=70, m=44, cut=None):
    """K: [(s, yarigenislik, ust, alt, orta, ust us, alt us)]"""
    cs = [curve([(k[0], k[i]) for k in K]) for i in range(1, 7)]; a, b = K[0][0], K[-1][0]
    ss = a + (b - a) * (1 - np.cos(np.linspace(0, pi / 2, 14))) * .12
    ss = list(ss) + list(np.linspace(ss[-1], b, n)[1:])
    o = part(name, sakla(loft([sect(s, *[c(s) for c in cs], m) for s in ss])))
    if cut:
        s0, s1, w, z = cut; bm = bmesh.new(); bm.from_mesh(o.data)
        def hit(q): c = q.calc_center_median(); return s0 < c.y + S0 < s1 and abs(c.x) < w and c.z > z
        bmesh.ops.delete(bm, geom=[q for q in bm.faces if hit(q)], context='FACES'); bm.to_mesh(o.data); bm.free()
    return o

def chaikin(q, k=3):
    q = [np.array(a, float) for a in q]
    for _ in range(k):
        r = [q[0]]
        for a, b in zip(q, q[1:]): r += [a * .75 + b * .25, a * .25 + b * .75]
        r.append(q[-1]); q = r
    return q

def gizli(name, K, n=150, cut=None):
    """kosesiz-gizli govde: kenarda keskin cine hatti, sirtta motor tumsekleri.
    K: [(s, ust orta z, omuz x, omuz z, cine x, cine z, alt yan x, alt yan z, taban x, taban z, alt orta z)]"""
    cs = [curve([(k[0], k[i]) for k in K]) for i in range(1, 11)]; a, b = K[0][0], K[-1][0]
    ss = a + (b - a) * (1 - np.cos(np.linspace(0, pi / 2, 16))) * .1
    ss = list(ss) + list(np.linspace(ss[-1], b, n)[1:])
    rings = []
    for s in ss:
        zt, xu, zu, xc, zc, xl, zl, xb, zbo, zb = [c(s) for c in cs]
        up = chaikin([(0, zt), (xu * .5, (zt + zu) * .5 + .02 * xu), (xu, zu), (xc, zc)])
        lo = chaikin([(xc, zc), (xl, zl), (xb, zbo), (0, zb)])
        half = up + lo[1:]
        rings.append([P(x, s, z) for x, z in half] + [P(-x, s, z) for x, z in half[-2:0:-1]])
    o = part(name, sakla(loft(rings)), sharp=28)
    if cut:
        s0, s1, w, z = cut; bm = bmesh.new(); bm.from_mesh(o.data)
        def hit(q): c = q.calc_center_median(); return s0 < c.y + S0 < s1 and abs(c.x) < w and c.z > z
        bmesh.ops.delete(bm, geom=[q for q in bm.faces if hit(q)], context='FACES'); bm.to_mesh(o.data); bm.free()
    return o

def profil(u):
    """simetrik kanat profili, en kalin yeri 1"""
    return 10 * (.2969 * math.sqrt(u) - .126 * u - .3516 * u ** 2 + .2843 * u ** 3 - .1036 * u ** 4) * .985 + .015

def dilim(st, F, n=14):
    """kanadin veter boyunca F araligini alan parca. st = [(x, z, hucum s, firar s, yarikalinlik)], F = her istasyonda (q0, q1)"""
    rings = []
    for i, (x, z, le, te, h) in enumerate(st):
        a, b = st[max(i - 1, 0)], st[min(i + 1, len(st) - 1)]; d = np.array([b[0] - a[0], b[1] - a[1]]); d /= np.linalg.norm(d); q0, q1 = F[i]
        q = q1 * (1 - np.cos(np.linspace(0, pi / 2, n))) if q0 <= 0 else np.linspace(q0, q1, n)
        pt = [(le + (te - le) * u, h * profil(u)) for u in q]
        rings.append([P(x - d[1] * k, s, z + d[0] * k) for s, k in pt + [(s, -k) for s, k in (pt[::-1] if q0 > 0 else pt[:0:-1])]])
    return loft(rings)

def surf(st, n=12):
    """kanat/kuyruk: st = [(x, z, hucum s, firar s, yarikalinlik)]"""
    return dilim(st, [(0, 1)] * len(st), n)

def hinged(name, pieces, a, b, parent=None):
    """menteseli parca: dugumun yerel X ekseni a->b mentese cizgisi, JS'te rotation.x ile doner.
    eksen kanatta hep +X (sol), dikey yuzeyde hep yukari bakar; +aci firar kenarini kaldirir"""
    a, b = np.array(a, float), np.array(b, float); X = b - a; X /= np.linalg.norm(X)
    if (abs(X[0]) >= abs(X[2]) and X[0] < 0) or (abs(X[2]) > abs(X[0]) and X[2] < 0): X = -X
    Y = np.array([0, 1., 0]) - X * X[1]; Y /= np.linalg.norm(Y); Z = np.cross(X, Y); m = (a + b) / 2; R = np.array([X, Y, Z]).T
    e = empty(name, parent or ROOT); mw = Matrix.Identity(4)
    for i in range(3):
        for j in range(3): mw[i][j] = float(R[i, j])
        mw[i][3] = float(m[i])
    e.matrix_world = mw
    for k, (vf, material) in enumerate(pieces):
        material = material or BODY; v, f = vf
        o = obj(name + 'M%d' % k, [tuple(R.T @ (np.array(p, float) - m)) for p in v], f, material, e, sharp=45)
        if material == BODY: uv(o, None, (R, m))
    return e

def spanp(st):
    d = [0.]
    for a, b in zip(st, st[1:]): d.append(d[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    return [x / d[-1] for x in d]

def stat(st, u):
    d = spanp(st); i = min(max(int(np.searchsorted(d, u, 'right')) - 1, 0), len(st) - 2); k = (u - d[i]) / max(d[i + 1] - d[i], 1e-9)
    return tuple(st[i][j] + (st[i + 1][j] - st[i][j]) * k for j in range(5))

def lifting(name, st, cs=(), whole=False, tag='', n=12):
    """tek yuzey. cs: [(ad, u0, u1, veter orani)] menteseli kumanda yuzeyleri, whole: tum yuzey doner (tam hareketli)"""
    if whole:
        ax = lambda q: P(q[0], q[2] + .42 * (q[3] - q[2]), q[1])
        return hinged(name + tag, [(surf(st, n), None)], ax(st[0]), ax(st[-1]))
    d = spanp(st); e = .004; us = set(d)
    for _, u0, u1, f in cs: us |= {u0, u0 + e, u1 - e, u1}
    def cut(u):
        for c in cs:
            if c[1] + e - 1e-9 <= u <= c[2] - e + 1e-9: return c[3]
        return 0
    us = sorted(us); part(name + tag, dilim([stat(st, u) for u in us], [(0, 1 - cut(u)) for u in us], n), sharp=40)
    for cn, u0, u1, f in cs:
        us2 = [u0 + e] + [u for u in d if u0 + e < u < u1 - e] + [u1 - e]; q = [stat(st, u) for u in us2]
        ek = lambda k: P(q[k][0], q[k][3] - f * (q[k][3] - q[k][2]), q[k][1])
        hinged(cn + tag, [(dilim(q, [(1 - f + .012 / max(a[3] - a[2], .1), 1) for a in q], 7), None)], ek(0), ek(-1))

def wings(name, st, n=12, cs=(), whole=False):
    for k, q in (('L', st), ('R', [(-x, *r) for x, *r in st])): lifting(name, q, cs, whole, k, n)

def blade(x, s, z, h, down=False):
    g = -1 if down else 1
    return surf([(x, z, s, s + h * 1.1, .014), (x, z + g * h, s + h * .75, s + h * 1.2, .007)], 5)

def detay(pitot=None, blades=(), beacon=(), form=()):
    """pitot (s, z, boy), anten bicakleri, yanip sonen kirmizi isiklar (s, z), yesil kol isiklari [(s, z, boy)]"""
    if pitot: s, z, L = pitot; part('Pitot', merge([tube(P(0, s - L, z), P(0, s + .08, z), .012, .03, 8), tube(P(0, s - L - .08, z), P(0, s - L, z), .004, .012, 6)]), 'Chrome')
    blades = [(b[0], b[1], (ustz(b[0], b[1] + .1) or 0) - .015, *b[3:]) if b[2] is None else b for b in blades]
    beacon = [(s, (ustz(0, s) or 0) + .01 if z is None else z) for s, z in beacon]
    if blades: part('Anten', merge([blade(*b) for b in blades]), 'Dark')
    for s, z in beacon: part('Beacon', revolve([(s - .09, .002), (s - .05, .036), (s + .05, .036), (s + .09, .002)], 0, z, 12), 'Beacon')
    if form:
        F = []
        for s, z, L, _ in form:
            for k in (1, -1):
                g = [[(yanx(q, zz) + .006, q, zz) for zz in (z, z + .055)] for q in np.linspace(s, s + L, 9)]
                if max(a[0] for r in g for a in r) < 8: F.append((lambda v: (v, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(8)]))([P(k * a, b, c) for r in g for a, b, c in r]))
        if F: part('Form', merge([(v, f if v[0][0] < 0 else [q[::-1] for q in f]) for v, f in F]), 'Form', smooth=False, recalc=False)

def quad(c, s, n=32, p=4.5, k=1.):
    """dort koseli yumusak kesit. c: (x,z) ic-alt, dis-alt, dis-ust, ic-ust"""
    c = np.array(c, float); m = c.mean(0); c = m + (c - m) * k; r = []
    for a in np.linspace(0, 2 * pi, n, endpoint=False):
        e = 2 / p; u = .5 + .5 * math.copysign(abs(cos(a)) ** e, cos(a)); v = .5 + .5 * math.copysign(abs(sin(a)) ** e, sin(a))
        q = c[0] * (1-u) * (1-v) + c[1] * u * (1-v) + c[2] * u * v + c[3] * (1-u) * v; r.append((q[0], s, q[1]))
    return r

def intake(name, keys, rx=0., rz=0., depth=2.2):
    """keys: [(s, 4 kose)], agiz rx/rz ile egik"""
    s0 = keys[0][0]
    cf = [[curve([(k[0], k[1][i][j]) for k in keys]) for j in (0, 1)] for i in range(4)]
    def ring(s, k=1.):
        q = quad([(c[0](s), c[1](s)) for c in cf], s, k=k); f = max(0, 1 - (s - s0) / 2.2); m = np.mean([[a[0], a[2]] for a in q], axis=0)
        return [(x, y + f * ((x - m[0]) * rx + (z - m[1]) * rz), z) for x, y, z in q]
    for sg, tag in ((1, 'L'), (-1, 'R')):
        fx = lambda r: [P(sg * x, y, z) for x, y, z in r]
        part(name + tag, loft([fx(ring(s0, .93))] + [fx(ring(s)) for s in np.linspace(s0 + .03, keys[-1][0], 34)], cap0=False), sharp=50)
        o = part(name + 'Duct' + tag, loft([fx(ring(s, .93 - .25 * (s - s0) / depth)) for s in np.linspace(s0, s0 + depth, 8)], cap0=False), 'Dark'); o.data.flip_normals()

def karin(name, keys, rz=.5, depth=2.4):
    """govde altinda tek, ortada hava girisi. keys: [(s, alt yari genislik, ust yari genislik, alt z, ust z)]; alt dudak one cikik"""
    s0 = keys[0][0]; cf = [curve([(k[0], k[i]) for k in keys]) for i in range(1, 5)]
    def ring(s, k=1.):
        wb, wt, zb, zt = [c(s) for c in cf]
        q = quad([(-wb, zb), (wb, zb), (wt, zt), (-wt, zt)], s, k=k); f = max(0, 1 - (s - s0) / 1.6); m = (zb + zt) / 2
        return [P(x, y + f * (z - m) * rz, z) for x, y, z in q]
    part(name, loft([ring(s0, .9)] + [ring(s) for s in np.linspace(s0 + .03, keys[-1][0], 30)], cap0=False), sharp=50)
    o = part(name + 'Duct', loft([ring(s, .9 - .3 * (s - s0) / depth) for s in np.linspace(s0, s0 + depth, 8)], cap0=False), 'Dark'); o.data.flip_normals()

def nozzle(x, z, s0, s1, r0, r1, n=30, tag='', saw=0.):
    pr = lambda a, r, d=0.: [P(x + r * cos(t) * (1 + .012 * (i % 2)), a + d * (i % 2), z + r * sin(t) * (1 + .012 * (i % 2))) for i, t in enumerate(np.linspace(0, 2 * pi, n, endpoint=False))]
    part('Nozzle' + tag, loft([pr(s0, r0), pr(s0 + (s1 - s0) * .45, r0 * .97), pr(s0 + (s1 - s0) * .8, (r0 + r1) * .5), pr(s1, r1, saw)], False, False), 'Nozzle', sharp=12)
    o = part('NozzleIn' + tag, loft([pr(s1 - .02, r1 * .97), pr(s1 - .3, r1 * .95), pr(s0 + .15, r0 * .8)], False, False), 'NozzleIn', sharp=12); o.data.flip_normals()
    o = part('Burner' + tag, ([P(x + r0 * .8 * cos(t), s0 + .2, z + r0 * .8 * sin(t)) for t in np.linspace(0, 2 * pi, 24, endpoint=False)], [tuple(range(24))]), 'Burner', recalc=False)
    if o.data.polygons[0].normal.y < 0: o.data.flip_normals()

def kesit_gizli(K):
    cs = [curve([(k[0], k[i]) for k in K]) for i in range(1, 11)]
    def f(s):
        zt, xu, zu, xc, zc, xl, zl, xb, zbo, zb = [c(s) for c in cs]
        return chaikin([(0, zt), (xu * .5, (zt + zu) * .5 + .02 * xu), (xu, zu), (xc, zc)], 4), chaikin([(xc, zc), (xl, zl), (xb, zbo), (0, zb)], 4), zc
    return f
def kesit_yuvarlak(K):
    cs = [curve([(k[0], k[i]) for k in K]) for i in range(1, 7)]
    def f(s):
        w, t, b, zc, nu, nl = [c(s) for c in cs]
        el = lambda a, h, n: (w * abs(cos(a)) ** (2 / n), zc + h * abs(sin(a)) ** (2 / n))
        return [el(a, t - zc, nu) for a in np.linspace(pi / 2, 0, 60)], [el(a, b - zc, nl) for a in np.linspace(0, pi / 2, 60)], zc
    return f

def govde(kf, a, b, t0, tepe, gen, esik, s0, s1, seats, n=120, us=2.3, kes=(.3,), yan=False, sharp=28, nu=30, nl=16):
    """kabin camiyla tek yuzey govde. kf: kesit fonksiyonu, tepe/gen: kabin sirtinin yukseklik ve yari genislik egrisi,
    esik: cam alt kenari egrisi. Cam bu yuzeyden kesilir, o yuzden govdeden tasamaz."""
    def yar(poly, zc, th):
        q = np.array(poly, float); ang = np.arctan2(q[:, 1] - zc, q[:, 0]); r = np.hypot(q[:, 0], q[:, 1] - zc); o = np.argsort(ang)
        return float(np.interp(th, ang[o], r[o]))
    def yarim(s, k=1.):
        up, lo, zc = kf(s); w, c = max(gen(s), .02), max(tepe(s) - zc, .02)
        can = [(w * abs(cos(q)) ** (2 / us), zc + c * abs(sin(q)) ** (2 / us)) for q in np.linspace(0, pi / 2, 60)]; R = []
        for th in np.linspace(pi / 2, 0, nu):
            r0, r1 = yar(up, zc, th), yar(can, zc, th); m = max(r0, r1); r = m + .022 * math.log(math.exp((r0 - m) / .022) + math.exp((r1 - m) / .022)) if s > t0 and r1 > r0 * .5 and w > .03 else r0
            R.append((r * cos(th) * k, zc + r * sin(th)))
        for th in np.linspace(0, -pi / 2, nl)[1:]: r = yar(lo, zc, th); R.append((r * cos(th) * k, zc + r * sin(th)))
        R[0] = (0, R[0][1]); R[-1] = (0, R[-1][1]); return R
    ss = a + (b - a) * (1 - np.cos(np.linspace(0, pi / 2, 14))) * .1; ss = list(ss) + list(np.linspace(ss[-1], b, n)[1:])
    vf = loft([(lambda h: [P(x, s, z) for x, z in h] + [P(-x, s, z) for x, z in h[-2:0:-1]])(yarim(s)) for s in ss])
    o = part('Fuselage', sakla(vf), sharp=sharp)
    # yan gorunuste esik ustundeki bolge: kesici
    q = [(s, esik(s)) for s in np.linspace(s0, s1, 40)]; poly = q + [(s1 - .0, 4), (s0, 4)]; m = len(poly)
    kesici = obj('Kesici', [P(x, s, z) for x in (-3, 3) for s, z in poly], [tuple(range(m)), tuple(range(2 * m - 1, m - 1, -1))] + [(i, i + m, (i + 1) % m + m, (i + 1) % m) for i in range(m)], 'Dark', smooth=False)
    cam = o.copy(); cam.data = o.data.copy(); bpy.context.scene.collection.objects.link(cam)
    for oo, op in ((o, 'DIFFERENCE'), (cam, 'INTERSECT')):
        md = oo.modifiers.new('k', 'BOOLEAN'); md.operation = op; md.solver = 'MANIFOLD'; md.object = kesici; md.material_mode = 'TRANSFER'
        bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(oo.evaluated_get(bpy.context.evaluated_depsgraph_get())); oo.modifiers.clear(); oo.data = me
        di = [i for i, x in enumerate(me.materials) if x and x.name == 'Dark']; bm = bmesh.new(); bm.from_mesh(me)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in di and (op == 'INTERSECT' or abs(f.normal.z) > .5)], context='FACES'); bm.to_mesh(me); bm.free()
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=radians(sharp))
    bpy.data.objects.remove(kesici)
    gv = [tuple(v.co) for v in cam.data.vertices]; gf = [tuple(p.vertices) for p in cam.data.polygons]; bpy.data.objects.remove(cam)
    if not gf: raise SystemExit('cam bos: ' + ROOT.name)
    # cerceve: esik boyunca ve kemerlerde
    sk = np.linspace(s0 + .02, s1 - .01, 46); xw = [min(yanx(s, esik(s) - .004), 1) for s in sk]
    ray = lambda k, dz, r: [tube(P(k * xw[i], sk[i], esik(sk[i]) + dz), P(k * xw[i + 1], sk[i + 1], esik(sk[i + 1]) + dz), r, n=6) for i in range(len(sk) - 1)]
    def kemer(s, r):
        h = [(x, z) for x, z in yarim(s, .994) if z > esik(s)]; h = h + [(yanx(s, esik(s) - .004) * .994, esik(s))]; h = [(-x, z) for x, z in h[:0:-1]] + h
        return [tube(P(h[i][0], s, h[i][1] - .004), P(h[i + 1][0], s, h[i + 1][1] - .004), r, n=6) for i in range(len(h) - 1)]
    fr = ray(1, .012, .02) + ray(-1, .012, .02) + kemer(s1 - .02, .024)
    for u in kes: fr += kemer(s0 + (s1 - s0) * u, .022)
    gl = ((gv, gf), 'Glass'); fr = (merge(fr), 'Dark'); zf = esik
    if yan: w = xw[20]; hinged('Canopy', [gl, fr], P(-w, s0 + .3, zf(s0 + .3)), P(-w, s1 - .1, zf(s1 - .1)))
    else: hinged('Canopy', [gl, fr], P(-1, s1 - .05, zf(s1 - .05) + .05), P(1, s1 - .05, zf(s1 - .05) + .05))
    # kabin ici: esikten asagi inen tekne, yan konsollar
    T = []
    for s, w in zip(sk, xw):
        z = esik(s); T.append([P(x * w, s, zz) for x, zz in ((-.995, z), (-.90, z - .03), (-.84, z - .20), (-.80, z - .62), (.80, z - .62), (.84, z - .20), (.90, z - .03), (.995, z))])
    o = part('Tub', loft(T, closed=False), 'Cockpit', smooth=False, recalc=False)
    if o.data.polygons[len(o.data.polygons) // 2].normal.z < 0: o.data.flip_normals()
    for i, (s, z) in enumerate(seats):
        w = float(np.interp(s, sk, xw)) * .78
        part('Konsol%d' % i, merge([box(k * w - .07, k * w + .07, s - .55, s + .25, z - .8, z - .44) for k in (1, -1)]), 'Dark', smooth=False)
        wp = float(np.interp(s - .76, sk, xw)) * .84
        part('Panel%d' % i, box(-wp, wp, s - .75, s - .6, z - .7, z - .16), 'Dark', smooth=False)
        part('Seat%d' % i, merge([box(-.2, .2, s + .16, s + .32, z - .85, z + .06), box(-.12, .12, s + .14, s + .28, z + .0, z + .13)]), 'Dark', smooth=False)
        part('Suit%d' % i, loft([sect(s + .02, .1, z - .12, z - .2, z - .16, 2, 2, 14), sect(s + .05, .26, z - .16, z - .75, z - .4, 2.4, 2.4, 14), sect(s + .2, .24, z - .18, z - .75, z - .4, 2.4, 2.4, 14)]), 'Suit')
        part('Helmet%d' % i, revolve([(s - .15 + .3 * u, .145 * math.sqrt(max(0, 1 - (2 * u - 1) ** 2))) for u in np.linspace(0, 1, 11)], 0, z, 16), 'Helmet')
        part('Visor%d' % i, revolve([(s - .165 + .13 * u, .135 * math.sqrt(max(0, 1 - (1 - u) ** 2))) for u in np.linspace(0, 1, 7)], 0, z - .01, 16), 'Visor')

def prop(name, x, s, z, R, blades, spin=.16, chord=.17, push=False):
    e = empty(name, ROOT); e.location = P(x, s, z); V = []
    for k in range(blades):
        a = 2 * pi * k / blades; rad = np.array([cos(a), 0, sin(a)]); tan = np.array([-sin(a), 0, cos(a)]); ax = np.array([0, 1., 0]); rs = []
        for q in np.linspace(.10, 1, 11):
            c = chord * R * (.55 + 2.2 * q * (1 - q)) * (1 if q < .97 else .55); tw = 1.15 - .85 * q; d = cos(tw) * tan + sin(tw) * ax; nn = -sin(tw) * tan + cos(tw) * ax
            rs.append([tuple(rad * q * R + d * (u - .4 * c) + nn * t) for u, t in foil(0, c, .012 * R * (1.6 - q), 6)])
        V.append(loft(rs))
    obj(name + 'Blades', *merge(V), 'Dark', e, sharp=40)
    sg = -1 if push else 1
    pf = [(-spin * 2.1 * sg, 0), (-spin * 1.7 * sg, spin * .5), (-spin * .9 * sg, spin * .85), (spin * .5 * sg, spin)]
    obj(name + 'Spin', *loft([[(max(r, 1e-3) * cos(t), y, max(r, 1e-3) * sin(t)) for t in np.linspace(0, 2 * pi, 20, endpoint=False)] for y, r in pf]), 'White', e)
    obj(name + 'Disc', [(R * cos(t), 0, R * sin(t)) for t in np.linspace(0, 2 * pi, 48, endpoint=False)], [tuple(range(48))], 'Disc', e)

def ball(name, x, s, z, r):
    """elektro-optik top: donen dugum, camli kure"""
    e = empty(name, ROOT); e.location = P(x, s, z); cyc = np.linspace(0, 2 * pi, 22, endpoint=False)
    obj(name + 'Top', *loft([[(r * .8 * cos(t), r * .8 * sin(t), q) for t in cyc] for q in (r * 1.5, r * .5)]), 'White', e)
    obj(name + 'Ball', *loft([[(r * sin(b) * cos(t), r * sin(b) * sin(t), r * cos(b)) for t in cyc] for b in np.linspace(.01, pi - .01, 14)]), 'White', e)
    for i, (a, b, q) in enumerate(((-.34, .1, .40), (.38, .22, .24), (.36, -.28, .2))):
        obj(name + 'Lens%d' % i, *loft([[(a * r + q * r * cos(t), -y * r, b * r + q * r * sin(t)) for t in cyc] for y in (.7, 1.02)]), 'Seeker', e)

def store(name, x, s, z, L, r, fins=True, material='Missile', pylon=0):
    piv = P(x, s + L / 2, z); e = empty(name, ROOT); e.location = piv; loc = lambda vf: ([(a[0] - piv[0], a[1] - piv[1], a[2] - piv[2]) for a in vf[0]], vf[1])
    obj(name + 'B', *loc(revolve([(s, .002), (s + r * 1.0, r * .62), (s + r * 2.6, r), (s + L, r), (s + L + .01, r * .6)], x, z, 16)), material, e)
    obj(name + 'S', *loc(revolve([(s - .004, .002), (s + r * .55, r * .42)], x, z, 12)), 'Seeker', e)
    if fins:
        F = []
        for k in range(4):
            a = pi / 4 + k * pi / 2; c, q = cos(a), sin(a)
            for le, te, ln in ((s + L * .84, s + L * .98, r * 2.3), (s + L * .42, s + L * .55, r * 1.5)):
                F.append(surf([(x + c * r * .9, z + q * r * .9, le, te, .008), (x + c * (r + ln), z + q * (r + ln), le + (te - le) * .55, te, .005)], 5))
        obj(name + 'F', *loc(merge(F)), material, e)
    if pylon: part(name + 'Pylon', surf([(x, z + r, s + L * .25, s + L * .75, .035), (x, z + r + pylon, s + L * .2, s + L * .85, .045)], 8))

def gear(name, pts, r, w=.1, kapak=0, ic=1.):
    """katlanan takim: pts = [(x, s, zust, zalt)]; kapak: takim kapagi boyu (0 = yok); ic: dikme ustunun x carpani (yana acik bacak)"""
    for i, (x, s, zt, zb) in enumerate(pts):
        e = empty(name + str(i), ROOT); piv = P(x, s, zt); e.location = piv; q = lambda a, b, c: (a - piv[0], b - S0 - piv[1], c - piv[2]); xt = x * ic
        za = zb + r; R1 = r * .20; ym = 1 if x >= 0 else -1; tek = abs(x) > .05; xs = x - ym * (w + R1 * .9) if tek else x  # ana takimda dikme tekerin ic yaninda
        kl = min((zt - za) * .55, r * 1.6)
        if kapak:
            for k in ([ym] if tek else [1, -1]):
                xx = x + k * (w + .09); a, b = s - kapak * .5, s + kapak * .5; z0, z1 = zt - .02, max(za + r * .25, zt - kapak * .75)
                V = [q(xx, a, z0), q(xx, b, z0), q(xx, b - .14, z1), q(xx, a + .14, z1)]; V += [(v[0] + k * .022, v[1], v[2]) for v in V]
                obj(name + 'D%d%s' % (i, 'L' if k > 0 else 'R'), V, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], BODY, e, sharp=30)
                obj(name + 'B%d%s' % (i, 'L' if k > 0 else 'R'), *merge([tube(q(xs, s + d, za + kl), q(xx, s + d, za + kl * 1.1), .014, n=6) for d in (-.03, .06)]), 'Gear', e)
        G = [tube(q(xt - (x - xs), s, zt + .05), q(xs, s, za + kl), R1, n=16), tube(q(xs, s, za + kl + .02), q(xs, s, za + kl - .03), R1 * 1.25, n=16),
             tube(q(xt - (x - xs), s + r * 1.5, zt), q(xs, s, za + kl + .06), R1 * .5, n=8), tube(q(xs, s + R1 * .8, za + kl), q(xs, s + r * .62, za + kl * .55), R1 * .35, n=8), tube(q(xs, s + r * .62, za + kl * .55), q(xs, s + R1 * .5, za + .03), R1 * .35, n=8)]
        if tek: G.append(tube(q(xs, s, za), q(x + ym * w * .5, s, za), R1 * .8, n=12))
        else: G += [tube(q(x - w - .03, s, za), q(x + w + .03, s, za), R1 * .55, n=10)] + [tube(q(x + k * (w + .025), s, za), q(x + k * (w + .025), s, za + r * 1.12), R1 * .5, n=8) for k in (1, -1)] + [tube(q(x - w - .04, s, za + r * 1.12), q(x + w + .04, s, za + r * 1.12), R1 * .6, n=8)]
        obj(name + 'S%d' % i, *merge(G), 'Gear', e)
        obj(name + 'P%d' % i, *tube(q(xs, s, za + kl), q(xs, s, za + (.0 if tek else r * 1.1)), R1 * .72, n=14), 'Chrome', e)
        don = lambda pr, k=36: loft([[q(x + a, s + b * cos(t), za + b * sin(t)) for t in np.linspace(0, 2 * pi, k, endpoint=False)] for a, b in pr])
        yv = [(w * .92 * math.copysign(abs(sin(a)) ** .55, sin(a)), r * (.80 + .20 * abs(cos(a)) ** .5)) for a in np.linspace(-pi / 2, pi / 2, 11)]
        obj(name + 'T%d' % i, *don([(-w * .80, r * .56), (-w * .92, r * .66)] + yv + [(w * .92, r * .66), (w * .80, r * .56)]), 'Tire', e, sharp=60)
        obj(name + 'H%d' % i, *don([(-w * .80, r * .58), (-w * .72, r * .5), (-w * .4, r * .42), (-w * .5, r * .2), (-w * .86, r * .17), (-w * .88, .002), (w * .88, .002), (w * .86, r * .17), (w * .5, r * .2), (w * .4, r * .42), (w * .72, r * .5), (w * .80, r * .58)], 24), 'Gear', e, sharp=40)

def nav(x, s, z):
    for k, m in ((1, 'NavRed'), (-1, 'NavGreen')): part(m, revolve([(s - .12, .002), (s - .05, .035), (s + .05, .035), (s + .12, .002)], k * x, z, 8), m)

def doors(name, w, s0, s1, z):
    """karin kapaklari: menteseler disarida, yuvanin ici koyu"""
    part('Bay', box(-w, w, s0, s1, z, z + .015), 'Dark', smooth=False)
    for k, t in ((1, 'L'), (-1, 'R')):
        x0, x1 = sorted((k * w, k * .01)); part(name + t, box(x0, x1, s0, s1, z - .035, z - .005), None, None, P(k * w, s0, z - .02), smooth=False)

# ================================================================ KAAN  (21 x 14 m, cift motor)
start('KAAN', 21, 14, 5, 3.6, (.36, .39, .42), 11)
KK = kesit_gizli([
    # s     ustz  omuzx omuzz  cinex cinez  altx  altz   tabx  tabz   altz
    (0,     -.17, .004, -.17,  .006, -.17,  .004, -.17,  .002, -.17,  -.17),
    (.6,    .02,  .10,  -.03,  .22,  -.15,  .15,  -.25,  .07,  -.28,  -.29),
    (2,     .33,  .30,  .22,   .56,  -.10,  .42,  -.42,  .20,  -.55,  -.57),
    (3.6,   .60,  .46,  .48,   .84,  -.03,  .64,  -.60,  .32,  -.78,  -.79),
    (5.5,   .74,  .60,  .62,   1.04, .10,   .80,  -.74,  .42,  -.92,  -.94),
    (7.5,   .86,  .80,  .76,   1.32, .24,   .95,  -.84,  .55,  -1.0,  -1.02),
    (10,    .90,  1.05, .86,   1.80, .30,   1.30, -.74,  .75,  -1.03, -1.05),
    (13,    .84,  1.10, .92,   2.02, .27,   1.42, -.70,  .85,  -1.0,  -1.01),
    (16,    .64,  1.00, .78,   1.90, .18,   1.32, -.58,  .80,  -.85,  -.86),
    (18.4,  .38,  .88,  .52,   1.45, .08,   1.10, -.44,  .70,  -.61,  -.62),
    (19.6,  .10,  .60,  .16,   .78,  0,     .64,  -.20,  .40,  -.25,  -.25)])
govde(KK, 0, 19.6, 2.4, curve([(2.4,.20),(2.95,.44),(3.5,.75),(4.2,1.04),(5,1.20),(5.8,1.25),(6.8,1.23),(8.5,1.13),(11,.99),(14,.80),(16.5,.56),(19.6,.02)]), curve([(2.4,.14),(3,.32),(3.8,.46),(5,.54),(6.5,.55),(8.5,.60),(11,.72),(14,.80),(17,.7),(19.6,.4)]),
      curve([(2.7,.44),(3.6,.53),(5,.62),(6.6,.78)]), 2.75, 6.5, [(4.75, .98)], n=110, us=2.15, kes=(.985,))
intake('Intake', [(6.9,[(.98,-.92),(1.86,-.92),(2.18,.17),(1.24,.20)]),(9,[(.92,-1.0),(2.0,-.98),(2.32,.24),(1.4,.27)]),(13,[(.8,-1.0),(1.92,-.95),(2.1,.22),(1.3,.25)]),(18.2,[(.4,-.6),(1.28,-.58),(1.4,.05),(.8,.07)])], rx=.75, rz=-.45)
wings('Lex', [(.85,.02,4.6,10,.05),(1.35,.18,6.3,12,.07),(2.2,.25,8.4,16,.08)])
wings('Wing', [(1.6,.25,7.9,17.0,.19),(2.2,.23,8.5,16.95,.15),(4.6,.12,11.2,16.1,.09),(7.0,.02,13.9,15.2,.04)], n=22, cs=[('Flap',.08,.5,.24),('Ail',.52,.95,.24)])
wings('Stab', [(1.5,.06,16.5,19.4,.09),(1.9,.06,16.8,20.0,.08),(4.5,0,19.5,20.9,.03)], whole=True)
wings('Fin', [(1.62,.45,13.9,18.3,.11),(1.75,.75,14.3,18.4,.10),(2.85,3.2,16.9,18.9,.035)], cs=[('Rud',.12,.84,.3)])
gear('GearN', [(0, 4.4, -.7, -2.3)], .31, .10, kapak=1.2); gear('GearM', [(1.5, 12.4, -.8, -2.3), (-1.5, 12.4, -.8, -2.3)], .42, .15, kapak=1.5)
detay(blades=[(0, 8.4, None, .2), (0, 11.6, -1.04, .2, True), (0, 6.2, -.94, .16, True)], beacon=[(9.6, None), (15.6, -.9)], form=[(6.2, -.2, 1.4, .95), (15.4, .45, 1.6, 1.82)])
for k, t in ((.74, 'L'), (-.74, 'R')): nozzle(k, -.05, 18.1, 20.2, .60, .47, n=40, tag=t)
# gozlem pencereleri (EO-DAS), kenarlarda ve sirtta; kanat ve dikey kuyruk uclarinda statik bosalticilar
part('EoDas', merge([revolve([(s - .14, .002), (s - .08, .06), (s + .08, .06), (s + .14, .002)], x, z, 12) for s, x, z in ((3.0, .69, -.1), (3.0, -.69, -.1), (7.4, 0, 1.2), (2.5, 0, -.55))]), 'Seeker')
te = lambda x: 16.95 + (x - 2.2) * (16.1 - 16.95) / 2.4 if x < 4.6 else 16.1 + (x - 4.6) * (15.2 - 16.1) / 2.4
part('Wick', merge([tube(P(k * x, te(x) - .02, .16 - .06 * (x - 4.6)), P(k * x, te(x) + .22, .16 - .06 * (x - 4.6)), .006, .009, 6) for x in (5.6, 6.3, 6.9) for k in (1, -1)] + [tube(P(k * 2.8, 18.85, 3.12), P(k * 2.82, 19.1, 3.14), .006, .009, 6) for k in (1, -1)]), 'Chrome')
doors('Door', .72, 9.0, 13.2, -1.055)
store('Gok', .3, 9.4, -.95, 3.6, .09); store('Gok2', -.3, 9.4, -.95, 3.6, .09)
nav(6.98, 14.5, -.08)
part('Iris', revolve([(1.9,.002),(2.05,.12),(2.4,.12),(2.5,.002)], 0, -.62, 14), 'Seeker')

# ================================================================ HURJET (13.6 x 9.5 m, tek motor, cift kisilik)
start('HURJET', 13.6, 9.5, 5, 3.7, (.50, .52, .54), 7.2)
govde(kesit_yuvarlak([(0,.01,-.20,-.22,-.21,2,2),(.5,.16,-.06,-.36,-.2,2,2),(1.6,.38,.14,-.56,-.18,2,2),(3,.50,.30,-.68,-.12,2.1,2.2),(5,.56,.44,-.76,-.1,2.2,2.5),(6.6,.62,.54,-.82,-.08,2.1,2.8),(8,.70,.60,-.84,-.05,2,2.8),(10.2,.68,.62,-.74,0,2,2.4),(12.4,.50,.50,-.50,0,2,2)]), 0, 12.4, 1.9,
      curve([(1.9,.0),(2.3,.22),(2.9,.58),(3.7,.94),(4.6,1.14),(5.3,1.19),(6.1,1.14),(7.2,.99),(8.6,.82),(10.5,.66),(12.4,.36)]), curve([(1.9,.14),(2.4,.29),(3.2,.42),(4.6,.48),(6.2,.46),(8.6,.42),(11,.36),(12.4,.26)]),
      curve([(2.2,.20),(3.2,.33),(4.6,.44),(6.2,.60)]), 2.2, 6.15, [(3.75, .72), (5.0, .92)], n=90, kes=(.30, .62), sharp=35)
intake('Intake', [(5.0,[(.60,-.72),(1.04,-.62),(1.10,.08),(.62,.16)]),(6.5,[(.5,-.80),(1.06,-.66),(1.14,.06),(.5,.2)]),(9,[(.3,-.80),(.9,-.62),(.98,.1),(.3,.3)]),(11.8,[(.15,-.52),(.46,-.42),(.5,.1),(.15,.3)])], rx=.3, rz=-.25)
wings('Lex', [(.45,.20,3.4,7,.03),(.75,.2,4.3,8,.04),(1.1,.2,5.2,9,.05)])
wings('Wing', [(.6,.2,5.1,9.9,.13),(1.1,.2,5.6,9.9,.12),(4.55,.12,8.3,9.85,.035)], cs=[('Flap',.12,.55,.26),('Ail',.58,.95,.24)])
wings('Stab', [(.42,-.15,10.4,12.6,.07),(.6,-.17,10.6,12.75,.06),(2.35,-.35,12.2,13.4,.02)], whole=True)
lifting('Fin', [(0,.45,8.5,12.5,.10),(0,.9,9.3,12.7,.085),(0,3.1,11.7,13.3,.03)], cs=[('Rud',.06,.86,.3)])
gear('GearN', [(0, 2.3, -.45, -1.75)], .24, .08, kapak=.9); gear('GearM', [(1.05, 7.7, -.5, -1.75), (-1.05, 7.7, -.5, -1.75)], .33, .11, kapak=1.0)
detay(pitot=(.02, -.21, .55), blades=[(0, 7.4, None, .16), (0, 5.2, -.76, .16, True)], beacon=[(8.6, -.84)], form=[(4.4, -.25, 1, .5), (10.4, .25, 1.2, .72)])
nozzle(0, 0, 12.0, 13.4, .47, .37)
for k, t in ((1, 'L'), (-1, 'R')): store('Rail' + t, k * 4.62, 7.9, .12, 2.9, .065); store('Pod' + t, k * 2.7, 6.9, -.42, 2.5, .11, pylon=.36)
nav(4.5, 8.6, .16)

# ================================================================ HURKUS (11.2 x 9.96 m, turboprop)
start('HURKUS', 11.2, 9.96, 4.6, 2.9, (.55, .56, .55), 5)
govde(kesit_yuvarlak([(.42,.27,.17,-.37,-.1,2,2),(.9,.36,.28,-.52,-.12,2.1,2.3),(1.8,.43,.38,-.68,-.14,2.2,2.6),(2.8,.48,.44,-.76,-.14,2.3,2.8),(4,.50,.48,-.80,-.12,2.3,2.8),(6.4,.46,.52,-.72,-.08,2.2,2.6),(8,.32,.44,-.46,0,2,2.2),(9.6,.17,.33,-.14,.1,2,2),(11,.05,.24,.04,.14,2,2)]), .42, 11, 2.1,
      curve([(2.1,.24),(2.5,.44),(3.0,.80),(3.6,1.10),(4.4,1.30),(5.2,1.35),(5.9,1.24),(6.6,1.02),(7.5,.74),(8.6,.46),(11,.1)]), curve([(2.1,.18),(2.6,.32),(3.3,.42),(4.4,.455),(5.6,.44),(6.8,.35),(8,.26),(11,.04)]),
      curve([(2.4,.40),(4.4,.46),(6.4,.56)]), 2.4, 6.3, [(3.75, .84), (5.05, 1.02)], n=90, kes=(.24, .56), yan=True, sharp=35)
wings('Wing', [(.3,-.62,3.55,6.0,.17),(.6,-.60,3.75,5.95,.16),(4.75,-.22,4.25,5.45,.07),(4.95,-.18,4.45,5.4,.04)], cs=[('Flap',.08,.55,.26),('Ail',.58,.94,.26)])
wings('Stab', [(.1,.30,9.1,10.7,.07),(2.1,.36,9.65,10.6,.03)], cs=[('Elev',.04,.96,.36)])
lifting('Fin', [(0,.25,7.2,11.0,.05),(0,.62,8.7,11.1,.07),(0,2.5,10.1,11.15,.035)], cs=[('Rud',.1,.92,.36)])
detay(blades=[(0, 7.9, None, .16), (0, 6.6, -.68, .15, True)], beacon=[(7.2, None), (5.6, -.76)])
part('Ventral', surf([(0,-.1,8.0,10.4,.03),(0,-.62,9.2,10.2,.02)]))
for k, t in ((1, 'L'), (-1, 'R')):
    part('Exhaust' + t, loft([[P(k * (x + r * cos(a) * c), s + r * cos(a) * d, z + r * sin(a) * 1.15) for a in np.linspace(0, 2 * pi, 20, endpoint=False)] for x, s, z, r, c, d in ((.28,1.15,.0,.11,.3,.95),(.42,1.28,-.01,.115,.55,.8),(.53,1.48,-.03,.115,.85,.5),(.58,1.75,-.05,.115,.97,.2),(.60,1.98,-.06,.11,1,.1),(.59,1.96,-.06,.095,1,.1),(.55,1.6,-.04,.09,.9,.4))], True, True), 'Nozzle', sharp=40)
    store('Cirit' + t, k * 2.2, 3.7, -.78, 1.5, .10, pylon=.2); store('Mam' + t, k * 3.2, 3.9, -.66, 1.0, .08, pylon=.2)
part('Chin', loft([[P(x, q, z) for x, q, z in quad([(-.16*k,-.66),(.16*k,-.66),(.2*k,-.42),(-.2*k,-.42)], s, 18)] for s, k in ((.6,.9),(.95,1.1),(1.6,.6))]))
prop('Prop', 0, .30, -.1, 1.22, 5, .24, .16)
gear('GearN', [(0, 1.5, -.5, -1.78)], .25, .08, kapak=.8); gear('GearM', [(1.5, 4.75, -.52, -1.78), (-1.5, 4.75, -.52, -1.78)], .32, .10, kapak=.8)
nav(4.94, 4.7, -.18)

# ================================================================ KIZILELMA (14.7 x 10 m, kanard-delta, insansiz)
start('KIZILELMA', 14.7, 10, 4.4, 2.7, (.27, .29, .31), 8)
gizli('Fuselage', [
    # s     ustz  omuzx omuzz  cinex cinez  altx  altz   tabx  tabz   altz
    (0,     -.11, .003, -.11,  .005, -.11,  .003, -.11,  .002, -.11,  -.11),
    (.5,    .10,  .12,  .04,   .24,  -.08,  .16,  -.20,  .07,  -.25,  -.26),
    (1.6,   .34,  .30,  .24,   .62,  -.04,  .40,  -.33,  .18,  -.46,  -.48),
    (3.2,   .58,  .42,  .49,   .94,  0,     .56,  -.42,  .24,  -.62,  -.65),
    (5,     .76,  .50,  .68,   1.14, .04,   .60,  -.46,  .28,  -.72,  -.75),
    (7.5,   .80,  .62,  .74,   1.25, .06,   .88,  -.60,  .45,  -.80,  -.82),
    (10,    .74,  .68,  .68,   1.22, .06,   .84,  -.54,  .42,  -.72,  -.74),
    (12.4,  .56,  .62,  .52,   1.02, .05,   .66,  -.38,  .36,  -.50,  -.52),
    (13.5,  .46,  .52,  .42,   .82,  .03,   .54,  -.28,  .30,  -.38,  -.40)])
intake('Intake', [(4.4,[(.46,-.78),(.80,-.72),(1.17,.0),(.62,.02)]),(5.8,[(.40,-.82),(.88,-.77),(1.27,.03),(.66,.05)]),(8,[(.36,-.82),(.92,-.74),(1.27,.05),(.6,.06)]),(10.4,[(.3,-.72),(.80,-.62),(1.19,.05),(.5,.06)]),(13,[(.2,-.42),(.5,-.34),(.82,.03),(.3,.05)])], rx=.75, rz=-.5)
wings('Canard', [(.62,.20,3.1,5.3,.05),(.95,.22,3.55,5.4,.05),(2.5,.32,5.35,6.05,.015)], whole=True)
wings('Wing', [(.8,.05,5.9,13.1,.14),(1.4,.05,6.6,13.1,.12),(3,.02,9.0,13.0,.08),(5.0,-.03,11.9,12.95,.025)], n=20, cs=[('Flap',.1,.5,.2),('Ail',.52,.94,.2)])
wings('Fin', [(.80,0,9.7,13.4,.09),(1.1,.55,10.1,13.5,.08),(2.12,2.45,12.5,14.2,.025)], cs=[('Rud',.1,.86,.3)])
detay(pitot=(.02, -.11, .5), blades=[(0, 8.8, None, .17), (0, 9.9, -.74, .17, True)], beacon=[(10.5, None)], form=[(4.6, -.1, 1.2, .95), (11.6, .1, 1.2, 1.0)])
nozzle(0, .02, 13.2, 14.5, .50, .40, n=36)
ball('Goz', 0, 2.5, -.60, .13)
part('EoDas', merge([revolve([(s - .12, .002), (s - .07, .05), (s + .07, .05), (s + .12, .002)], x, z, 12) for s, x, z in ((2.2, .5, -.02), (2.2, -.5, -.02), (6.0, 0, .76))]), 'Seeker')
doors('Door', .42, 7.6, 9.6, -.81); store('Gok', .18, 7.8, -.70, 1.7, .08); store('Gok2', -.18, 7.8, -.70, 1.7, .08)
gear('GearN', [(0, 3.5, -.55, -1.95)], .26, .09, kapak=1.0); gear('GearM', [(1.0, 9.4, -.55, -1.95), (-1.0, 9.4, -.55, -1.95)], .36, .12, kapak=1.15)
nav(4.98, 12.3, -.04)

# ================================================================ AKINCI (12.2 x 20 m, marti kanat, cift turboprop)
start('AKINCI', 12.2, 20, 5, 3.7, (.56, .58, .60), 5)
hull('Fuselage', [(0,.01,-.10,-.12,-.11,2,2),(.25,.33,.18,-.40,-.10,2,2),(.8,.55,.50,-.62,-.06,2,2.2),(1.7,.70,.88,-.78,0,1.9,2.5),(2.5,.74,1.02,-.83,0,1.9,2.8),(3.4,.74,.96,-.84,0,2,2.8),(4.6,.73,.80,-.83,0,2.2,2.8),(5.8,.70,.72,-.80,0,2.2,2.8),(7.5,.54,.58,-.56,.06,2.1,2.4),(9.4,.32,.45,-.18,.16,2,2),(11,.20,.38,.02,.22,2,2),(11.9,.08,.32,.16,.24,2,2)])
wings('Wing', [(.45,.42,3.9,5.75,.16),(1.1,.62,4.0,5.65,.15),(2.3,1.06,4.1,5.5,.14),(3.0,1.16,4.12,5.45,.13),(6,1.22,4.3,5.3,.09),(9.7,1.28,4.5,5.1,.045),(10,1.46,4.75,5.15,.02)], cs=[('Flap',.1,.48,.25),('Ail',.6,.93,.25)])
wings('Tail', [(.12,.24,10.0,11.6,.075),(.35,.24,10.12,11.62,.07),(2.75,.30,11.05,11.95,.03),(2.85,.31,11.2,11.95,.015)], cs=[('Elev',.10,.93,.34)])
lifting('Fin', [(0,.30,8.6,11.75,.05),(0,.56,9.75,11.8,.085),(0,2.95,11.05,12.05,.045),(0,3.05,11.2,12.05,.02)], cs=[('Rud',.12,.93,.36)])
part('FinCubuk', merge([tube(P(0, 10.75, 2.86), P(0, 11.2, 2.86), .012, .03, 8), tube(P(-.32, 12.0, 3.03), P(.32, 12.0, 3.03), .012, n=8), tube(P(0, 11.5, 3.0), P(0, 11.5, 3.3), .012, n=8)]), 'White')
gear('GearN', [(0, 1.6, -.7, -1.9)], .24, .08, kapak=.8); gear('GearM', [(2.45, 4.1, .66, -1.9), (-2.45, 4.1, .66, -1.9)], .36, .12)
detay(pitot=(.02, -.03, .45), blades=[(0, 6.6, None, .18), (0, 4.4, -.84, .2, True), (0, 7.2, -.6, .16, True)], beacon=[(8.2, None), (5.2, -.82)])
for k, t in ((1, 'L'), (-1, 'R')):
    x = k * 2.45
    part('Nac' + t, loft([[(a[0] + x, a[1], a[2]) for a in sect(s, w, 1.02 + h, 1.02 - d, 1.02, 2.1, 2.3, 28)] for s, w, h, d in ((2.35,.20,.20,.2),(2.6,.28,.28,.30),(3.3,.34,.32,.40),(4.4,.33,.26,.36),(5.6,.20,.12,.22),(6.5,.04,.04,.04))]))
    part('NacIn' + t, loft([[P(x + a[0], a[1], a[2]) for a in quad([(-.13,.72),(.13,.72),(.15,.84),(-.15,.84)], s, 18)] for s in (2.36, 2.8)]), 'Dark')
    part('Exh' + t, tube(P(x + k * .28, 3.3, .98), P(x + k * .44, 3.8, .94), .07, .08, 12), 'Nozzle')
    prop('Prop' + t, x, 2.25, 1.02, 1.15, 5, .2, .15)
    for j, (dx, L, r) in enumerate(((3.7, 2.3, .14), (4.9, 1.6, .10), (6.0, 1.0, .08))): store('Yuk%d%s' % (j, t), k * dx, 4.1, .74 - r, L, r, pylon=.36)
ball('Goz', 0, 2.1, -1.02, .24)
nav(9.98, 4.9, 1.44)

# ================================================================ TB2 (6.5 x 12 m, cift kuyruk kirisi, itici pervane)
start('TB2', 6.5, 12, 2.6, 1.6, (.62, .64, .65), 2.9)
hull('Fuselage', [(0,.01,-.07,-.09,-.08,2,2),(.15,.15,.02,-.19,-.08,1.9,2),(.6,.31,.18,-.30,-.05,1.8,2.1),(1.4,.43,.34,-.37,-.01,1.75,2.3),(2.2,.46,.39,-.39,.01,1.75,2.5),(3.0,.38,.37,-.33,.03,1.85,2.3),(3.6,.27,.29,-.23,.04,2,2.2),(4.02,.17,.20,-.12,.05,2,2)])
wings('Wing', [(.22,.14,1.85,3.22,.12),(.48,.155,2.08,3.14,.095),(.7,.16,2.2,3.12,.085),(1.3,.17,2.25,3.1,.08),(5.8,.28,2.5,2.98,.035),(6,.36,2.66,3.0,.015)], cs=[('Flap',.09,.5,.25),('Ail',.52,.9,.25)])
for k, t in ((1, 'L'), (-1, 'R')): part('Boom' + t, revolve([(2.5,.002),(2.7,.05),(3.1,.065),(5.6,.045),(6.4,.03),(6.45,.002)], k * 1.25, .15, 14))
wings('Tail', [(1.25,.15,5.65,6.35,.035),(.6,.66,5.75,6.35,.032),(.0,1.13,5.85,6.35,.03)], cs=[('Elev',.04,.96,.36)])
detay(beacon=[(3.0, -.38)], blades=[(0, 1.4, -.37, .12, True)])
prop('Prop', 0, 4.12, .05, .82, 2, .11, .16, push=True)
ball('Goz', 0, .95, -.46, .15)
for k, t in ((1, 'L'), (-1, 'R')):
    for j, dx in enumerate((1.85, 2.6)): store('Mam%d%s' % (j, t), k * dx, 2.05, -.02, 1.0, .08, pylon=.12)
gear('GearN', [(0, .62, -.28, -.98)], .13, .05); gear('GearM', [(.62, 2.75, -.25, -.98), (-.62, 2.75, -.25, -.98)], .16, .055, ic=.45)
part('Antenna', merge([tube(P(0, 1.9, .34), P(0, 2.1, .72), .018, .01, 8), tube(P(.12, 2.5, .34), P(.12, 2.5, .6), .03, .03, 8)]), 'White')
part('Pitot', tube(P(0, -.35, -.06), P(0, .05, -.07), .012, .016, 8), 'Chrome')
nav(5.98, 2.75, .36)

# ================================================================ ANKA-3 (7.6 x 12.5 m, ucan kanat)
start('ANKA3', 7.6, 12.5, 2, 1.1, (.24, .26, .28), 3.9)
duz = lambda k: (lambda x: float(np.mean([np.interp(abs(x + d), [a[0] for a in k], [a[1] for a in k]) for d in np.linspace(-.12, .12, 7)])))
lex = duz([(0,0),(6.0,4.95),(6.25,5.5),(6.6,6.3)]); tex = duz([(0,7.55),(2.45,4.15),(6.25,6.45),(6.6,6.66)])
hu = curve([(0,.62),(.6,.56),(1.2,.36),(2,.19),(3,.12),(6.25,.02)]); hd = curve([(0,.50),(.7,.46),(1.4,.28),(2.2,.15),(3,.10),(6.25,.02)])
# govde kanatla tek parca: ortada sirt tumsegi (motor), altta silah yuvasi kabarikligi
th = lambda u: 2.2 * u ** .72 * (1 - u) ** .95 + .012
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(max((x - a) / (b - a), 0), 1))
Bs = lambda a: math.exp(-(a / .95) ** 2.6); bu = lambda u: sm(.10, .34, u) * (1 - sm(.46, .93, u)) * (1 + .25 * sm(.34, .6, u) * (1 - sm(.6, .93, u)))
Bk = lambda a: math.exp(-(a / .85) ** 2.4); bk = lambda u: sm(.22, .38, u) * (1 - sm(.62, .82, u))
def zup(x, s):
    a = abs(x); l, t = lex(a), tex(a); u = min(max((s - l) / (t - l), 0), 1)
    return hu(a) * th(u) + .30 * Bs(a) * bu(u)
R = []
for x in np.linspace(-6.25, 6.25, 125):
    a = abs(x); l, t = lex(a), tex(a)
    uu = (1 - np.cos(np.linspace(0, pi, 36))) / 2
    up = [P(x, l + (t - l) * q, hu(a) * th(q) + .30 * Bs(a) * bu(q)) for q in uu]
    dn = [P(x, l + (t - l) * q, -(hd(a) * th(q) + .14 * Bk(a) * bk(q))) for q in uu[-2:0:-1]]
    R.append(up + dn)
part('Fuselage', loft(R), sharp=50)
# sirttaki motor kaportasi: onde tirtikli hava girisi, arkada yuvarlak lule (prototipteki gibi)
kw = curve([(1.7,.50),(2.6,.66),(3.8,.68),(5,.52),(6.1,.33)]); kt = curve([(1.7,.80),(2.5,.92),(3.4,.94),(4.6,.80),(6.1,.52)])
def kap(s, k=1., dis=True):
    w, zt = kw(s) * k, kt(s) - (1 - k) * .25; f = max(0, 1 - (s - 1.7) / .9); R = []
    for a in np.linspace(0, pi, 41):
        x = w * math.copysign(abs(cos(a)) ** .8, cos(a)); z0 = zup(x, s) - .05; z = z0 + (zt - z0) * abs(sin(a)) ** .62
        dr = abs(((abs(x) / w * 2 + .5) % 1) - .5) * 2   # testere disi agiz
        R.append(P(x, s - f * .26 * dr + f * .18 * (abs(x) / w) ** 2, z))
    return R
part('Intake', loft([kap(1.7, .95)] + [kap(s) for s in np.linspace(1.72, 6.1, 44)], cap0=False, cap1=True), sharp=45)
o = part('IntakeDuct', loft([kap(s, .95 - .12 * (s - 1.7)) for s in np.linspace(1.7, 3.2, 10)], cap0=False), 'Dark'); o.data.flip_normals()
nozzle(0, .27, 5.7, 6.75, .27, .215, n=32)
part('EoDas', merge([revolve([(s - .1, .002), (s - .06, .04), (s + .06, .04), (s + .1, .002)], x, z, 12) for s, x, z in ((1.0, 0, -.3), (4.4, .9, zup(.9, 4.4)))]), 'Seeker')
doors('Door', .45, 2.5, 4.4, -.425); store('Bomb', 0, 2.6, -.33, 1.6, .10)
for k, t in ((1, 'L'), (-1, 'R')):
    hinged('Elev' + t, [(surf([(k * x, .0, tex(x) - .55, tex(x) + .015, .03) for x in np.linspace(3.0, 5.9, 7)], 6), None)], P(k * 3.0, tex(3.0) - .55, 0), P(k * 5.9, tex(5.9) - .55, 0))
gear('GearN', [(0, 1.9, -.25, -1.3)], .18, .07, kapak=.7); gear('GearM', [(1.25, 4.5, -.1, -1.3), (-1.25, 4.5, -.1, -1.3)], .24, .08, kapak=.8)
detay(blades=[(0, 4.6, kt(4.65) - .02, .12), (0, 3.2, -.44, .13, True)], beacon=[(4.2, kt(4.2) + .01)])
ball('Goz', 0, 1.15, -.36, .15)
nav(6.2, 5.8, 0)

# ================================================================ AKSUNGUR (12.5 x 24 m, cift kiris, cift dizel)
start('AKSUNGUR', 12.5, 24, 4.6, 3, (.60, .61, .61), 5.4)
hull('Fuselage', [(0,.01,-.16,-.18,-.17,2,2),(.3,.32,.14,-.44,-.14,2,2),(1,.52,.56,-.62,-.08,2,2.2),(1.9,.61,.88,-.68,-.02,1.9,2.4),(2.8,.62,.93,-.69,0,1.9,2.6),(4,.57,.72,-.66,0,2.1,2.6),(6,.46,.60,-.46,.08,2.1,2.4),(7.6,.25,.48,-.02,.22,2,2),(8.5,.05,.40,.26,.33,2,2)])
wings('Wing', [(0,.655,4.3,5.75,.13),(2.6,.72,4.35,5.7,.125),(8,.88,4.5,5.4,.08),(11.7,.99,4.65,5.2,.04),(12,1.12,4.85,5.22,.02)], cs=[('Flap',.06,.5,.22),('Ail',.55,.93,.22)])
for k, t in ((1, 'L'), (-1, 'R')):
    x = k * 2.75
    part('Boom' + t, loft([[(a[0] + x, a[1], a[2]) for a in sect(s, w, .56 + h, .56 - d, .56, 2.1, 2.3, 28)] for s, w, h, d in ((2.75,.16,.16,.18),(2.95,.25,.23,.34),(3.7,.29,.25,.42),(4.9,.26,.2,.32),(6.2,.15,.14,.16),(9,.12,.12,.12),(12.2,.09,.1,.09),(12.4,.03,.03,.03))]))
    part('NacIn' + t, loft([[P(x + a[0], a[1], a[2]) for a in quad([(-.12,.24),(.12,.24),(.14,.36),(-.14,.36)], s, 18)] for s in (2.93, 3.3)]), 'Dark')
    lifting('Fin', [(x,.45,10.5,12.3,.07),(x,.8,10.7,12.3,.065),(x,2.45,11.4,12.45,.035)], cs=[('Rud',.1,.9,.32)], tag=t)
    prop('Prop' + t, x, 2.62, .56, 1.12, 3, .17, .15)
    for j, dx in enumerate((3.7, 4.8, 5.9)): store('Mam%d%s' % (j, t), k * dx, 4.35, .28, 1.3, .10, pylon=.36)
    store('Sono' + t, k * 1.5, 4.3, .18, 1.9, .2, False, 'Store', pylon=.34)
lifting('Stab', [(-2.75,2.35,11.5,12.4,.05),(0,2.35,11.5,12.4,.05),(2.75,2.35,11.5,12.4,.05)], cs=[('Elev',.03,.97,.36)])
gear('GearN', [(0, 1.75, -.6, -1.8)], .24, .08, kapak=.8); gear('GearM', [(2.75, 4.4, .2, -1.8), (-2.75, 4.4, .2, -1.8)], .36, .12)
detay(pitot=(.02, -.09, .4), blades=[(0, 6.0, None, .2), (0, 3.4, -.66, .2, True)], beacon=[(6.9, None), (4.6, -.64)])
ball('Goz', 0, .95, -.82, .23)
nav(11.98, 5.0, 1.1)

# ================================================================ TCG ANADOLU (sadelestirilmis): pruva -Y, guverte z=0
S0 = 0; ROOT = empty('ANADOLU'); deckw = curve([(0,9),(14,15),(30,16),(225,16),(231,15)])
def hr(s):
    w = deckw(s); bow = max(0, 1 - s / 46); wl = max(.15, w * .86 * (1 - bow ** 1.4 * .97))
    return [P(w, s, -.02), P(w, s, -1.6), P(w * .97 - bow * 2, s, -6), P(wl, s, -20), P(-wl, s, -20), P(-w * .97 + bow * 2, s, -6), P(-w, s, -1.6), P(-w, s, -.02)]
part('ShipHull', loft([hr(s) for s in [0, 3, 8, 14, 22, 32, 46, 80, 140, 200, 225, 231]]), 'Ship', smooth=False)
def deckuv(o):
    u = o.data.uv_layers.new(name='UVMap')
    for l in o.data.loops: c = o.data.vertices[l.vertex_index].co; u.data[l.index].uv = ((16 - c.x) / 32, 1 - max(0, c.y) / 231)
deck = part('ShipDeckTop', ([P(deckw(s) * x, s, 0) for s in (0, 5, 14, 30, 225, 231) for x in (-1, 1)], [(i, i + 1, i + 3, i + 2) for i in range(0, 10, 2)]), 'ShipDeck', recalc=False, smooth=False)
if deck.data.polygons[0].normal.z < 0: deck.data.flip_normals()
deckuv(deck)
def rr(s, z): w = min(14.5, deckw(max(s, 0))); return [P(1.5, s, z), P(w, s, z), P(w, s, -.5), P(1.5, s, -.5)]
deckuv(part('Ramp', loft([rr(s - 1, 5.2 * (1 - s / 44) ** 2) for s in np.linspace(0, 44, 16)]), 'ShipDeck', sharp=20))
isl = [box(-15.6,-9,92,150,0,7), box(-15,-9.6,96,146,7,11), box(-14.6,-10,98,118,11,15.5), box(-14.6,-10,128,142,11,14.5), box(-13.6,-11,103,110,15.5,23), box(-13.4,-11.2,131,137,14.5,21), box(-12.9,-11.7,105,107.5,23,30)]
part('Island', merge(isl + [tube(P(-12.3,106,30), P(-12.3,106,38), .35, .1), tube(P(-12.3,134,21), P(-12.3,134,29), .3, .1), tube(P(-16,104,27), P(-8.6,104,27), .15), tube(P(-12.3,134,20), P(-12.3,134,22.4), 1.9, 1.9, 20)]), 'Ship', smooth=False)
part('IslandWin', merge([box(-14.75,-9.85,97.8,118.2,13.2,14.4), box(-14.75,-9.85,127.8,142.2,12.6,13.6)]), 'Window', smooth=False)

# ---------------------------------------------------------------- disa aktar
bpy.context.view_layer.update()
tops = [o for o in bpy.data.objects if o.parent is None and o.type == 'EMPTY']
for r in tops: print('UCGEN', r.name, sum(len(p.vertices) - 2 for o in r.children_recursive if o.type == 'MESH' for p in o.data.polygons))
# ayni ucakta ayni malzemeli sabit parcalari birlestir (cizim sayisi azalir)
bpy.ops.object.select_all(action='DESELECT')
for r in tops:
    for e in [r] + [c for c in r.children_recursive if c.type == 'EMPTY']:
        by = {}
        for o in e.children:
            if o.type == 'MESH' and not o.name.startswith(('Door', 'Burner', 'Glass')): by.setdefault(o.data.materials[0].name, []).append(o)
        for ms in by.values():
            if len(ms) < 2: continue
            for o in ms: o.select_set(True)
            bpy.context.view_layer.objects.active = ms[0]; bpy.ops.object.join(); bpy.ops.object.select_all(action='DESELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_apply=True, export_extras=True)

if SHOT:
    import mathutils
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 12; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 760, 460
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.45, .5, .58, 1)
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = 4; lo = bpy.data.objects.new('sun', l); sc.collection.objects.link(lo); lo.rotation_euler = (.7, .3, .5)
    c = bpy.data.cameras.new('c'); c.lens = 50; c.clip_end = 2000; co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); sc.camera = co
    only = args[2].split(',') if len(args) > 2 else None
    for r in tops:
        if only and r.name not in only: continue
        for q in tops:
            for o in q.children_recursive: o.hide_render = q is not r
        ship = r.name == 'ANADOLU'; k = 190 if ship else max(r['a'][0], r['a'][1]) * 1.02
        for i, d in enumerate([(.75, -1.05, .42), (1.5, .05, .05), (0, .01, 1.75), (.6, 1.1, .5)]):
            t = mathutils.Vector((0, 110 if ship else 0, 0)); co.location = t + mathutils.Vector(d) * k; co.rotation_euler = (t - co.location).to_track_quat('-Z', 'Y').to_euler()
            sc.render.filepath = os.path.join(SHOT, f'{r.name}_{i}.png'); bpy.ops.render.render(write_still=True)
