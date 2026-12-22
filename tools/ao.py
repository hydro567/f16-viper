"""Köşe gölgesi: her köşe için yarım küreye ışın atar, ne kadar kapalı olduğunu bulur (Blender içinde çalışır).
Hesap:  blender -b -P tools/ao.py -- assets/filo.glb KAAN,TB2 cikti.json
Yazma:  py tools/ao.py yaz assets/filo.glb cikti1.json cikti2.json ...   (modele _OCC özniteliği ekler)"""
import sys,json,struct,base64
import numpy as np
def oku(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+n]),bytearray(b[28+n:])
T={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32};K={'SCALAR':1,'VEC2':2,'VEC3':3}
def al(j,b,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];d=np.dtype(T[a['componentType']]);k=K[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or d.itemsize*k
    r=np.frombuffer(bytes(b[o:o+st*(a['count']-1)+d.itemsize*k]),np.uint8);ix=np.arange(a['count'])[:,None]*st+np.arange(d.itemsize*k);return r[ix].copy().view(d).reshape(a['count'],k)
def yaz(f,js):
    j,b=oku(f)
    for p in js:
        for key,v in json.load(open(p)).items():
            m,q=map(int,key.split('_'));d=base64.b64decode(v)
            while len(b)%4:b.append(0)
            j['bufferViews'].append({'buffer':0,'byteOffset':len(b),'byteLength':len(d),'target':34962});b+=d
            j['accessors'].append({'bufferView':len(j['bufferViews'])-1,'componentType':5121,'normalized':True,'count':len(d),'type':'SCALAR'})
            j['meshes'][m]['primitives'][q]['attributes']['_OCC']=len(j['accessors'])-1
    while len(b)%4:b.append(0)
    j['buffers'][0]['byteLength']=len(b);s=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode()
    s+=b' '*(-len(s)%4);open(f,'wb').write(struct.pack('<III',0x46546C67,2,28+len(s)+len(b))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(b),0x004E4942)+bytes(b));print(f,len(b))
def hesap(f,adlar,cikti):
    import re
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    j,b=oku(f);N=j['nodes'];sonuc={}
    def mat(n):
        if 'matrix' in n:return np.array(n['matrix']).reshape(4,4).T
        t=n.get('translation',[0,0,0]);x,y,z,w=n.get('rotation',[0,0,0,1]);s=n.get('scale',[1,1,1]);M=np.eye(4)
        M[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])*np.array(s);M[:3,3]=t;return M
    rng=np.random.default_rng(5);n=44;u=(np.arange(n)+.5)/n;ph=np.arange(n)*2.39996;D=np.stack([np.sqrt(u)*np.cos(ph),np.sqrt(u)*np.sin(ph),np.sqrt(1-u)],1)
    for ad in adlar:
        kok=next(n for n in N if n.get('name')==ad);P=[]
        def gez(i,M,et):
            nd=N[i];M=M@mat(nd);nm=nd.get('name','');et=et|({'g'} if nm.startswith('Gear') else set())|({'y'} if re.match('Bombs|Tanks|Stores|Mam|Yuk',nm) else set())
            if 'mesh' in nd:
                for q,p in enumerate(j['meshes'][nd['mesh']]['primitives']):
                    mt=j['materials'][p['material']];ms=mt['name']
                    v=al(j,b,p['attributes']['POSITION']).astype(float);e={**nd.get('extras',{}),**j['meshes'][nd['mesh']].get('extras',{})};v*=e.get('s',1);nr=al(j,b,p['attributes']['NORMAL']).astype(float);ix=al(j,b,p['indices']).reshape(-1,3)
                    v=v@M[:3,:3].T+M[:3,3];nr=nr@np.linalg.inv(M[:3,:3]);nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9);P.append((nd['mesh'],q,ms,et,v,nr,ix.astype(int)))
            for c in nd.get('children',[]):gez(c,M,et)
        for c in kok.get('children',[]):gez(c,mat(kok),set())
        def agac(sec):
            V=[];F=[];o=0
            for p in P:
                if sec(p):V.append(p[4]);F.append(p[6]+o);o+=len(p[4])
            V=np.concatenate(V);F=np.concatenate(F);return BVHTree.FromPolygons(V.tolist(),F.tolist(),all_triangles=True)
        yok=re.compile('Glass|Disc|Nav|Beacon|Form|Burner')
        A=agac(lambda p:not yok.match(p[2]) and not p[3]);H=agac(lambda p:not yok.match(p[2]));top=0
        for mi,q,ms,et,v,nr,ix in P:
            if yok.match(ms):continue
            t=H if et else A;R=1.6;val=np.zeros(len(v));ic=np.zeros(len(v),bool)
            anahtar=np.round(np.concatenate([v*500,nr*8],1)).astype(int);_,ilk,ters=np.unique(anahtar,axis=0,return_index=True,return_inverse=True);ters=ters.ravel();sv=np.zeros(len(ilk));si=np.zeros(len(ilk),bool)
            for a,i in enumerate(ilk):
                z=nr[i];x=np.cross(z,[0,1,0] if abs(z[1])<.9 else [1,0,0]);x/=np.linalg.norm(x);y=np.cross(z,x);dd=D[:,:1]*x+D[:,1:2]*y+D[:,2:]*z;o=Vector(v[i]+z*.012);oc=ar=0
                for d in dd.tolist():
                    _,hn,_,ds=t.ray_cast(o,d,R)
                    if ds is not None:
                        if hn[0]*d[0]+hn[1]*d[1]+hn[2]*d[2]>0:ar+=1
                        oc+=1-(ds/R)**1.2 if ds>0 else 1
                sv[a]=oc/n;si[a]=ar>n*.42
            val=sv[ters];ic=si[ters]
            # gövdenin içinde kalan köşeler komşusundan değer alır, yoksa kanat dibi kapkara olur
            for _ in range(12):
                if not ic.any() or ic.all():break
                s=np.zeros(len(v));c=np.zeros(len(v))
                for a_,b_ in((0,1),(1,2),(2,0),(1,0),(2,1),(0,2)):
                    ok=~ic[ix[:,a_]];np.add.at(s,ix[ok,b_],val[ix[ok,a_]]);np.add.at(c,ix[ok,b_],1)
                yn=ic&(c>0);val[yn]=s[yn]/c[yn];ic=ic&~yn
            val[ic]=.5;sonuc[f'{mi}_{q}']=base64.b64encode((np.clip(val,0,.92)*255).astype(np.uint8).tobytes()).decode();top+=len(v)
        print('AO',ad,top,flush=True)
    json.dump(sonuc,open(cikti,'w'))
if sys.argv[1:2]==['yaz']:yaz(sys.argv[2],sys.argv[3:])
elif '--' in sys.argv:
    a=sys.argv[sys.argv.index('--')+1:];hesap(a[0],a[1].split(','),a[2])
