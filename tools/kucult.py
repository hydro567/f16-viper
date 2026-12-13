"""GLB küçültücü: konumları 16 bit, normalleri 8 bit, UV'leri 16 bit saklar. Kullanım: py kucult.py girdi.glb cikti.glb  (js/kucuk.js geri açar)"""
import json,struct,sys
import numpy as np
d=open(sys.argv[1],'rb').read();n=struct.unpack('<I',d[12:16])[0];J=json.loads(d[20:20+n]);B=d[28+n:]
T={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};C={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def get(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);c=C[a['type']];assert 'byteStride' not in v
    return np.frombuffer(B,T[a['componentType']],a['count']*c,o).reshape(-1,c)
out=bytearray();acc=[];bv=[];done={}
def put(arr,ct,typ,extra=None,target=34962):
    while len(out)%4:out.append(0)
    bv.append(dict(buffer=0,byteOffset=len(out),byteLength=arr.nbytes,target=target));out.extend(arr.tobytes())
    acc.append(dict(bufferView=len(bv)-1,componentType=ct,count=len(arr),type=typ,**(extra or {})));return len(acc)-1
for m in J['meshes']:
    for p in m['primitives']:
        A=p['attributes'];P=get(A['POSITION']);s=float(np.abs(P).max())/32767 or 1;q=np.round(P/s).astype('<i2')
        N=get(A['NORMAL']);U=get(A['TEXCOORD_0']) if 'TEXCOORD_0' in A else None
        new={'POSITION':put(q,5122,'VEC3',dict(min=q.min(0).tolist(),max=q.max(0).tolist())),'NORMAL':put(np.round(N*127).astype('i1'),5120,'VEC3')}
        ex={'s':s}
        if U is not None:
            lo=U.min(0);r=np.maximum(U.max(0)-lo,1e-9);ex['uv']=[*map(float,lo),*map(float,r)];new['TEXCOORD_0']=put(np.round((U-lo)/r*65535).astype('<u2'),5123,'VEC2')
        I=get(p['indices']).ravel();I=I.astype('<u2') if I.max()<65535 else I.astype('<u4');p['indices']=put(I.reshape(-1,1),5123 if I.dtype==np.dtype('<u2') else 5125,'SCALAR',target=34963)
        p['attributes']=new;p['extras']=ex
J['accessors'],J['bufferViews'],J['buffers']=acc,bv,[dict(byteLength=len(out))]
j=json.dumps(J,separators=(',',':')).encode();j+=b' '*(-len(j)%4);out+=b'\0'*(-len(out)%4)
open(sys.argv[2],'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(out))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(out),0x004E4942)+out)
import gzip;print(sys.argv[2],len(d),'->',28+len(j)+len(out),'gzip',len(gzip.compress(bytes(out))))
