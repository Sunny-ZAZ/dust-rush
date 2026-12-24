#!/usr/bin/env python3
"""Texture del mondo, da fotografie vere di pubblico dominio (Poly Haven e ambientCG, CC0).
uso: tex2.py CARTELLA_FOTO USCITA [nome...]   Le foto non servono al gioco: stanno fuori dal progetto."""
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
F,OUT=sys.argv[1],sys.argv[2];chi=sys.argv[3:];N=2048
def foto(d,k='diff',n=N):
    f=f'{F}/{d}_2k_jpg/{d}_{k}_2k.jpg'
    if not os.path.exists(f):f=f'{F}/{d}_2K-JPG/{d}_2K_{ {"diff":"Color","nor":"Normal"}.get(k,k)}.jpg'
    return np.asarray(Image.open(f).convert('RGB').resize((n,n),Image.LANCZOS),np.float32)/255
lin=lambda c:c**2.2
srgb=lambda c:np.clip(c,0,1)**(1/2.2)
lum=lambda c:c@np.array([.30,.59,.11],np.float32)
def rumore(p,ott,seme,n=N):
    r=np.random.default_rng(seme);s=np.zeros((n,n),np.float32);a=1;t=0
    for o in range(ott):
        q=p*2**o
        if q>n//2:break
        g=r.random((q,q)).astype(np.float32);g=np.pad(g,2,mode='wrap');z=nd.zoom(g,n/q,order=3,mode='nearest',grid_mode=True);m=int(round(2*n/q));s+=a*z[m:m+n,m:m+n];t+=a;a*=.5
    return s/t
def sfuma(h,s):return nd.gaussian_filter(h,s,mode='wrap')
def normale(h,f):
    x=(np.roll(h,1,1)-np.roll(h,-1,1))*f;y=(np.roll(h,1,0)-np.roll(h,-1,0))*f;l=1/np.sqrt(x*x+y*y+1);return np.stack([x*l,y*l,l],-1)
def unisci(a,b):
    v=np.stack([a[...,0]+b[...,0],a[...,1]+b[...,1],a[...,2]*b[...,2]],-1);return v/np.linalg.norm(v,axis=-1,keepdims=True)
def nfoto(d,verso=1):
    v=foto(d,'nor')*2-1;v[...,1]*=verso;return v/np.maximum(1e-4,np.linalg.norm(v,axis=-1,keepdims=True))
def media(c,m,sat=1):
    """porta la foto alla luminosità media voluta (lineare), senza toccarne il disegno"""
    l=lum(c)[...,None];c=l+(c-l)*sat;return c*(m/lum(c).mean())
def piatta(c,s=180):
    """toglie le chiazze larghe: ripetendosi si vedrebbero"""
    l=lum(c);b=sfuma(l,s);return c*(l.mean()/np.maximum(b,1e-3))[...,None]
def salva(nome,c,n,grande=2048,piccola=1024,q=86):
    os.makedirs(OUT,exist_ok=True);a=Image.fromarray((srgb(c)*255).astype(np.uint8));b=Image.fromarray(((n*.5+.5).clip(0,1)*255).astype(np.uint8))
    for s,z in (('',grande),('_s',piccola)):
        a.resize((z,z),Image.LANCZOS).save(f'{OUT}/{nome}{s}.webp',quality=q,method=5);b.resize((z,z),Image.LANCZOS).save(f'{OUT}/{nome}_n{s}.webp',quality=q-4,method=5)
    print(nome,'media',lum(c).mean().round(3),flush=True)
def ritagli(src,ids,n,r,sc=1):
    """ogni pietra prende un pezzo di foto suo, girato a caso"""
    Y,X=np.mgrid[0:N,0:N];ox,oy=r.integers(0,N,n),r.integers(0,N,n);fx,fy=r.choice([-1,1],n),r.choice([-1,1],n);sw=r.random(n)<.5
    x=(X*fx[ids]*sc+ox[ids]).astype(int)%N;y=(Y*fy[ids]*sc+oy[ids]).astype(int)%N;x,y=np.where(sw[ids],y,x),np.where(sw[ids],x,y);return y,x
def ss(a,b,v):
    v=np.clip((v-a)/(b-a),0,1);return v*v*(3-2*v)
def muro():
    r=np.random.default_rng(5);Y,X=np.mgrid[0:N,0:N].astype(np.float32);wx=(rumore(9,5,1)-.5)*46;wy=(rumore(9,5,2)-.5)*40;x=(X+wx)%N;y=(Y+wy)%N
    alt=r.uniform(.72,1.35,9);bordi=np.concatenate([[0],np.cumsum(alt)/alt.sum()*N]);ids=np.zeros((N,N),int);d=np.zeros((N,N),np.float32);k=0
    for i in range(9):
        a,b=bordi[i],bordi[i+1];m=(y>=a)&(y<b);n=r.integers(6,9);w=r.uniform(.6,1.5,n);cx=np.concatenate([[0],np.cumsum(w)/w.sum()*N]);off=r.uniform(0,N);u=(x-off)%N;j=np.clip(np.searchsorted(cx,u,side='right')-1,0,n-1);x0,x1=cx[j],cx[j+1]
        hw,hh=(x1-x0)/2,(b-a)/2;R=34.;qx=np.abs(u-(x0+x1)/2)-hw+R;qy=np.abs(y-(a+b)/2)-hh+R;sd=np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-R
        d=np.where(m,-sd,d);ids=np.where(m,k+j,ids);k+=n
    d-=(rumore(60,4,3)-.5)*9;A=lin(foto('rock_05'));B=lin(foto('mossy_rock'));C=lin(foto('sandstone_cracks'));yy,xx=ritagli(A,ids,k,r);a=media(piatta(A),.34,.38)[yy,xx];b=media(piatta(B),.34,.22)[yy,xx];c=media(piatta(C),.40,.42)[yy,xx];t=r.random(k)[ids][...,None]
    p=np.where(t<.45,a,np.where(t<.72,b,c));tono=r.uniform(.70,1.22,k)[ids][...,None];tinta=np.array([[1.05,1,.90],[.97,1,1.03],[1.10,.99,.84],[1,1,.94]],np.float32)[r.integers(0,4,k)[ids]];p=p*tono*tinta
    malta=media(lin(foto('forrest_ground_03')),.30,.45)*np.array([1.04,1,.92],np.float32);f=ss(6,20,d);bordo=ss(4,46,d);sp=(.80+.20*bordo)[...,None];col=malta*(.70+.30*ss(-4,10,d))[...,None]*(1-f[...,None])+p*sp*f[...,None]
    lic=ss(.60,.72,rumore(7,6,8))*ss(.45,.60,rumore(40,4,9));col=col*(1-.5*lic[...,None])+.5*lic[...,None]*col*np.array([.82,1.05,.55],np.float32)*1.1
    det=lum(p);h=f*(18+6*bordo+r.uniform(-3,3,k)[ids])+f*(det-sfuma(det,14))*26+(1-f)*lum(malta)*7;salva('muro',media(col,.36),normale(sfuma(h,.8),.34))
def lastre():
    r=np.random.default_rng(11);n=52;P=r.random((n,2))*N
    def torre(P):return np.concatenate([P+np.array([i,j])*N for i in(-1,0,1) for j in(-1,0,1)])
    Y,X=np.mgrid[0:N,0:N].astype(np.float32);g=np.stack([X[::16,::16].ravel(),Y[::16,::16].ravel()],-1)
    for _ in range(5):
        i=cKDTree(torre(P)).query(g)[1];b=torre(P);nc=np.array([g[i==4*n+j].mean(0) if (i==4*n+j).any() else P[j] for j in range(n)]);P=nc%N
    W=np.stack([X+(rumore(12,5,1)-.5)*44,Y+(rumore(12,5,2)-.5)*44],-1).reshape(-1,2);T=torre(P);dd,ii=cKDTree(T).query(W,k=3);a,b=T[ii[:,0]],T[ii[:,1]];c=T[ii[:,2]]
    def sep(a,b):
        m=(a+b)/2;v=b-a;return ((m-W)*v).sum(1)/np.linalg.norm(v,axis=1)
    d1,d2=sep(a,b),sep(a,c);kk=16.;d=-kk*np.log(np.exp(-np.clip(d1/kk,-9,40))+np.exp(-np.clip(d2/kk,-9,40)));d=d.reshape(N,N).astype(np.float32);ids=(ii[:,0]%n).reshape(N,N);d-=(rumore(50,4,3)-.5)*10
    A=lin(foto('rock_05'));C=lin(foto('sandstone_cracks'));yy,xx=ritagli(A,ids,n,r);a=media(piatta(A),.33,.30)[yy,xx];c=media(piatta(C),.38,.35)[yy,xx];t=r.random(n)[ids][...,None];p=np.where(t<.55,a,c)*r.uniform(.74,1.20,n)[ids][...,None]
    terra=media(lin(foto('forrest_ground_03')),.17,.9);erba=media(lin(foto('aerial_grass_rock')),.15,1.0);g=ss(.47,.60,rumore(10,5,7))[...,None];giu=terra*(1-g)+erba*np.array([.85,1,.7],np.float32)*g
    f=ss(7,20,d);bo=ss(5,60,d);liscio=ss(.35,.75,rumore(6,4,5));p=p*(.84+.16*bo+.10*liscio)[...,None];col=giu*(.6+.4*ss(-6,8,d))[...,None]*(1-f[...,None])+p*f[...,None];det=lum(p);h=f*(15+7*bo)+f*(det-sfuma(det,12))*20*(1.1-.6*liscio)+(1-f)*lum(giu)*16;salva('lastre',media(col,.31),normale(sfuma(h,.8),.34))
def tegole():
    r=np.random.default_rng(3);R,K=12,9;Y,X=np.mgrid[0:N,0:N].astype(np.float32);x=(X+(rumore(20,4,1)-.5)*10)%N;H,L=N/R,N/K;A=lin(foto('rock_05'));C=lin(foto('sandstone_cracks'));best=np.full((N,N),-1e9,np.float32);ids=np.zeros((N,N),int);bz=np.zeros((N,N),np.float32)
    for sopra in (1,0):# ogni fila copre la testa di quella sotto
        ri=np.floor(Y/H).astype(int)+sopra-1;off=(ri%2)*.5;u=(x/L-off)%K;j=np.floor(u).astype(int);cu=u-j-.5;jit=r.uniform(-.05,.05,(R*K));i=(ri%R)*K+j%K;v=(Y/H-ri)+jit[i];# 0 in testa, 1.x in punta
        punta=1.30-.34*np.clip(np.abs(cu)*2,0,1)**2.4;lato=.5-np.abs(cu);sd=np.minimum((punta-v)*H,lato*L*1.0);dentro=(sd>0)&(v>=0);z=6+16*v+5*np.cos(cu*np.pi)
        z=np.where(dentro,z+(1 if sopra else 0)*0+np.minimum(sd,9)*.9,-1e9);m=z>best;best=np.where(m,z,best);ids=np.where(m,i,ids);bz=np.where(m,sd,bz)
    best=np.where(best<-1e8,0,best);n=R*K;yy,xx=ritagli(A,ids,n,r);p=np.where(r.random(n)[ids][...,None]<.6,media(piatta(A),.5,.30)[yy,xx],media(piatta(C),.56,.25)[yy,xx])*r.uniform(.62,1.22,n)[ids][...,None]
    om=np.minimum(1,.55+.45*ss(0,16,best-nd.minimum_filter(sfuma(best,2),1)+8));ombra=ss(-14,2,best-sfuma(best,10))*.55+.45;m=ss(.60,.74,rumore(6,6,8))[...,None];col=p*(ombra*om*(.72+.28*ss(0,8,bz)))[...,None];col=col*(1-.45*m)+col*np.array([.62,.95,.42],np.float32)*.9*.45*m;det=lum(p);h=best+(det-sfuma(det,10))*9;salva('tegole',media(col,.46),normale(sfuma(h,.9),.42),1024,512)
V={}
def prova(d):
    import os
    f=f'{F}/{d}_2k_jpg/{d}_disp_2k.jpg'
    if not os.path.exists(f):return 1
    h=np.asarray(Image.open(f).convert('L'),np.float32)/255;h=nd.zoom(h,N/h.shape[0],order=1) if h.shape[0]!=N else h;h=sfuma(h,2);g=foto(d,'nor')[...,1];g=sfuma(g,2);y=np.roll(h,1,0)-np.roll(h,-1,0);x=np.roll(h,1,1)-np.roll(h,-1,1);r=foto(d,'nor')[...,0];cy=np.corrcoef(y.ravel()[::7],g.ravel()[::7])[0,1];cx=np.corrcoef(x.ravel()[::7],sfuma(r,2).ravel()[::7])[0,1];print(d,'x',cx.round(2),'y',cy.round(2),flush=True);return 1 if cy>0 else -1
def semplice(nome,d,m,sat=1,p=180,g=2048,s=1024,verso=None,tinta=None):
    v=prova(d) if verso is None else verso;c=media(piatta(lin(foto(d)),p) if p else lin(foto(d)),m,sat)
    if tinta is not None:c=c*np.array(tinta,np.float32);c*=m/lum(c).mean()
    salva(nome,c,nfoto(d,v),g,s)
def intonaco():
    c=lin(foto('sandstone_cracks'));p=piatta(c,120);l=lum(p);q=(l/l.mean())**.45;m=.80+.32*rumore(5,6,21)+.10*(rumore(40,5,22)-.5);col=q[...,None]*np.array([1,.965,.90],np.float32)*(m)[...,None];n=nfoto('sandstone_cracks',-1)*np.array([.45,.45,1],np.float32);salva('intonaco',media(col,.62),n/np.linalg.norm(n,axis=-1,keepdims=True),1024,512)
def legno():
    c=piatta(lin(foto('Wood027')),120);l=lum(c);q=(l/l.mean())**.7;f=rumore(8,5,31);col=media(c,.34,.30)*(q*(.82+.36*f))[...,None];n=nfoto('Wood027',VERSO)*np.array([1.6,1.6,1],np.float32);salva('legno',media(col,.32),n/np.linalg.norm(n,axis=-1,keepdims=True),1024,512)
def tessuto():
    c=lin(foto('Fabric026'));l=lum(c);q=l/l.mean();n=nfoto('Fabric026',VERSO);salva('tessuto',media(np.repeat(q[...,None],3,-1),.55),n,512,512)
Q={'tessuto':tessuto,'muro':muro,'lastre':lastre,'tegole':tegole,'intonaco':intonaco,'legno':legno,'roccia':lambda:semplice('roccia','mossy_rock',.30,.42),'arenaria':lambda:semplice('arenaria','sandstone_cracks',.40,.9),'terra':lambda:semplice('terra','forrest_ground_03',.25,1.0,verso=VERSO),'erba':lambda:semplice('erba','aerial_grass_rock',.16,1.0,verso=VERSO),'corteccia':lambda:semplice('corteccia','bark_brown_02',.24,.8,260,1024,512),'assi':lambda:semplice('assi','brown_planks_04',.30,.9,0,1024,512,verso=VERSO),'pavimento':lambda:semplice('pavimento','WoodFloor041',.24,1,0,1024,512,verso=VERSO)}
VERSO=prova('rock_05')
for k in (chi or Q):Q[k]()
