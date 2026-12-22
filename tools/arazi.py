"""arazi.mjs çıktısını oyunun okuduğu resimlere çevirir (assets/arazi). Kaya ve toprak dokuları da burada üretilir."""
import numpy as np,sys,os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,zoom
d=sys.argv[1];o=os.path.join(os.path.dirname(__file__),'..','assets','arazi');os.makedirs(o,exist_ok=True)
N=1024;h=np.fromfile(d+'/h.f32','<f4').reshape(N,N);f=np.fromfile(d+'/f.f32','<f4').reshape(N,N)
R=np.random.default_rng(4)
def fb(n,p,g=.55,okt=9,rid=False):
    s=np.zeros((n,n));a=1;t=0
    for k in range(okt):
        q=p*2**k
        if q>n:break
        z=R.random((q,q));z=np.pad(z,2,mode='wrap')
        z=zoom(z,n/q,order=3,mode='grid-wrap',grid_mode=True);e=round(2*n/q);z=z[e:e+n,e:e+n]
        z=np.clip(z,0,1)
        if rid:z=1-abs(z*2-1)
        s+=z*a;t+=a;a*=g
    s/=t;return (s-s.min())/(s.max()-s.min())
# ızgara yönlerini kır: hafif bük, sonra kaya pürüzü ekle
from scipy.ndimage import map_coordinates as mc
y,x=np.mgrid[:N,:N].astype(float);c=[y+(fb(N,24,.6)-.5)*22,x+(fb(N,24,.6)-.5)*22]
h=mc(h,c,order=3,mode='grid-wrap');f=mc(f,c,order=1,mode='grid-wrap')
lo,hi=np.percentile(h,[.3,99.97]);h=np.clip((h-lo)/(hi-lo),0,1)
g=np.gradient(gf(h,2,mode='wrap')*73);eg=np.clip(np.hypot(*g)*1.6,0,1)
h=h+(fb(N,40,.62,rid=True)-.5)*.05*eg+(fb(N,90,.6)-.5)*.022*(.25+eg);h=h-gf(h,1.2,mode='wrap')*0
h=np.clip((h-h.min())/(h.max()-h.min()),0,1)
v=(h*65535).astype(np.uint16)
A=h*73 # hücre birimi
ao=np.zeros_like(A);D=[(np.cos(a),np.sin(a)) for a in np.linspace(0,2*np.pi,12,endpoint=False)]
for x,y in D:
    m=np.zeros_like(A)
    for r in (2,4,8,14,24):m=np.maximum(m,(np.roll(A,(-round(y*r),-round(x*r)),(0,1))-A)/r)
    ao+=1-np.sin(np.arctan(m))
ao=gf(ao/12,.7,mode='wrap')
Image.fromarray(np.dstack([v>>8,v&255,(np.clip(ao,0,1)*255)]).astype(np.uint8)).save(o+'/yukseklik.png',optimize=True)
ak=np.log1p(gf(f,.9,mode='wrap'));ak=np.clip((ak-np.percentile(ak,55))/(np.percentile(ak,99.7)-np.percentile(ak,55)),0,1)
ro=np.argsort(np.argsort(fb(N,9,.6).ravel())).reshape(N,N)/N**2
Image.fromarray((np.dstack([ak,ro,fb(N,5,.62)])*255).astype(np.uint8)).save(o+'/maske.webp',quality=88)
n=512
from scipy.spatial import cKDTree
def cat(k):
    p=R.random((k,2))*n;P=np.concatenate([p+[i*n,j*n] for i in(-1,0,1) for j in(-1,0,1)]);y,x=np.mgrid[:n,:n]
    w1,w2=(fb(n,6)-.5)*60,(fb(n,6)-.5)*60
    e=cKDTree(P).query(np.dstack([x+w1,y*.62+w2+0*y]) if 0 else np.dstack([x+w1,y+w2]),k=2)[0];return e[...,1]-e[...,0],e[...,0]
c1,b1=cat(46);c2,_=cat(260)
kaya=.55*fb(n,4,.62,rid=True)+.25*fb(n,9,.7)+.30*np.clip(c1/14,0,1)*.8+.16*np.clip(c2/6,0,1)
zem=.6*fb(n,8,.78)+.4*fb(n,40,.8)
def yaz(z,ad,k):
    z=(z-z.min())/(z.max()-z.min());z=np.clip((z-z.mean())/z.std()*.19+.5,0,1);dx=(np.roll(z,-1,1)-np.roll(z,1,1))*k;dy=(np.roll(z,-1,0)-np.roll(z,1,0))*k
    l=np.sqrt(dx*dx+dy*dy+1);Image.fromarray((np.dstack([z,.5-dx/l*.5,.5-dy/l*.5])*255).astype(np.uint8)).save(f'{o}/{ad}.webp',quality=90)
yaz(kaya,'kaya',5);yaz(zem,'zemin',3)
# önizleme
g=np.gradient(A);n3=np.dstack([-g[1],-g[0],np.ones_like(A)]);n3/=np.linalg.norm(n3,axis=2,keepdims=True)
s=np.clip(n3@np.array([-.6,-.5,.62]),0,1)*.8*ao+.2*ao
im=np.dstack([s,s*(1-.0*ak),s])*255;im[...,2]=np.clip(im[...,2]+ak*60,0,255)
Image.fromarray(im.astype(np.uint8)).save(d+'/onizleme.png')
k=np.hstack([np.array(Image.open(f'{o}/{a}.webp').convert('RGB')) for a in('kaya','zemin')]);Image.fromarray(k).save(d+'/doku.png')
