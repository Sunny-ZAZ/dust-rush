# python3 -I tools/gesti.py CARTELLA uscita.bin
# Riprese di attori veri dall'archivio della Carnegie Mellon (mocap.cs.cmu.edu: libero, si può copiare, modificare e ridistribuire).
# CARTELLA contiene cmu20.h5 (storage.googleapis.com/dm_control/cmu_2020_dfe3e9e0.h5) e humanoid_CMU_V2020.xml (pacchetto dm_control).
# Uscita: per ogni ripresa, 20 ossa in quaternioni a 16 bit + spostamento del bacino, già sul nostro scheletro.
import h5py,numpy as np,json,struct,sys,xml.etree.ElementTree as ET
S0=json.load(open(sys.argv[2]))
D=sys.argv[1]+'/';T=ET.parse(D+'humanoid_CMU_V2020.xml').getroot().find('worldbody');B=[b.get('name') for b in T.iter('body')];I={n:i for i,n in enumerate(B)};F=h5py.File(D+'cmu20.h5','r')
def q2m(q):
    w,x,y,z=[q[...,i] for i in range(4)];return np.stack([np.stack([1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],-1),np.stack([2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],-1),np.stack([2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)],-1)],-2)
def m2q(M):
    K=np.zeros(M.shape[:-2]+(4,4));m=lambda i,j:M[...,i,j]
    K[...,0,0]=m(0,0)-m(1,1)-m(2,2);K[...,1,1]=m(1,1)-m(0,0)-m(2,2);K[...,2,2]=m(2,2)-m(0,0)-m(1,1);K[...,3,3]=m(0,0)+m(1,1)+m(2,2)
    K[...,0,1]=K[...,1,0]=m(0,1)+m(1,0);K[...,0,2]=K[...,2,0]=m(0,2)+m(2,0);K[...,1,2]=K[...,2,1]=m(1,2)+m(2,1);K[...,0,3]=K[...,3,0]=m(2,1)-m(1,2);K[...,1,3]=K[...,3,1]=m(0,2)-m(2,0);K[...,2,3]=K[...,3,2]=m(1,0)-m(0,1)
    return np.linalg.eigh(K)[1][...,-1] # x,y,z,w
W={}
def scendi(b,P,R):
    p=np.array([float(x) for x in b.get('pos','0 0 0').split()]);q=np.array([float(x) for x in b.get('quat','1 0 0 0').split()]);q/=np.linalg.norm(q);G=R@q2m(q);p=P+R@p;W[b.get('name')]=(p,G)
    for c in b.findall('body'):scendi(c,p,G)
for b in T.findall('body'):scendi(b,np.zeros(3),np.eye(3))
X=np.array([[0,1,0],[0,0,1],[1,0,0]],float);RP=np.array([W[n][0] for n in B]);RQ=np.array([W[n][1] for n in B])
def ali(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+a@b)
O=[('h','root','','',0),('s','lowerback','h','',0),('c','upperback','s','',0),('u','thorax','c','',0),('n','lowerneck','u','',0),('e','head','n','',0),('ls','lclavicle','u','',0),('la','lhumerus','ls','lradius',(1,0,0)),('lf','lradius','la','lhand',(1,0,0)),('lm','lhand','lf','',0),('rs','rclavicle','u','',0),('ra','rhumerus','rs','rradius',(-1,0,0)),('rf','rradius','ra','rhand',(-1,0,0)),('rm','rhand','rf','',0),('lt','lfemur','h','ltibia',(0,-1,0)),('lk','ltibia','lt','lfoot',(0,-1,0)),('lp','lfoot','lk','',0),('rt','rfemur','h','rtibia',(0,-1,0)),('rk','rtibia','rt','rfoot',(0,-1,0)),('rp','rfoot','rk','',0)]
AL={o[0]:ali(np.array(o[4],float),RP[I[o[3]]]-RP[I[o[1]]]) if o[3] else np.eye(3) for o in O};AL['lm']=AL['lf'];AL['rm']=AL['rf']
J=[i for i in range(31) if i!=16]
def leggi(k):
    g=F['CMU_'+k]['walkers/walker_0'];r=lambda n,w:np.array(g[n]).T.reshape(-1,w[0],w[1]) if len(w)==2 else 0
    P=np.concatenate([r('position',(1,3)),r('body_positions',(31,3))[:,J]],1)@X.T;Q=np.concatenate([r('quaternion',(1,4)),r('body_quaternions',(31,4))[:,J]],1);Q/=np.linalg.norm(Q,axis=-1,keepdims=True);R=q2m(Q)
    return P,{o[0]:X@(R[:,I[o[1]]]@RQ[I[o[1]]].T)@AL[o[0]] for o in O}
def ry(a):
    c,s=np.cos(a),np.sin(a);z=0*c;u=1+z;return np.stack([np.stack([c,z,s],-1),np.stack([z,u,z],-1),np.stack([-s,z,c],-1)],-2)
def liscia(q):
    for i in range(1,len(q)):
        if (q[i]*q[i-1]).sum()<0:q[i]=-q[i]
    return q
def locali(G):return np.stack([liscia(m2q(np.swapaxes(G[o[2]],-1,-2)@G[o[0]] if o[2] else G[o[0]])) for o in O],1)
def verso(G):
    f=G['h'][:,:,2]+G['u'][:,:,2];return np.arctan2(f[:,0],f[:,2])
def slerp(a,b,t):
    d=(a*b).sum(-1,keepdims=True);b=np.where(d<0,-b,b);r=a*(1-t)+b*t;return r/np.linalg.norm(r,axis=-1,keepdims=True)
def pezzo(k,a,b,passo=2,fine=0):
    P,G=leggi(k);i,j=int(a/.03),min(len(P),int(b/.03));v=np.unwrap(verso(G)[i:j]);y=v[-10:].mean() if fine else v.mean();R=ry(np.full(j-i,-y));G={n:R@g[i:j] for n,g in G.items()};
    # da fermi i piedi stanno larghi almeno un palmo: le nostre anche sono più strette di quelle degli attori
    if not fine:
        L=np.einsum('ij,njk->nik',np.eye(3),R@np.zeros((j-i,3,3))) if 0 else None
        d=np.array([(r@(P[f,I['lfoot']]-P[f,I['rfoot']]))[0] for f,r in zip(range(i,j),R)]);m=np.median(d);a_=np.clip((.25-m)/2/.86,0,.2);rz=lambda a:np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1.]])
        for l,sg in (('l',1),('r',-1)):
            for b_ in ('t','k'):G[l+b_]=rz(sg*a_)@G[l+b_]
        # il viso resta all'altezza di chi ascolta: si toglie l'inclinazione media (gli attori leggevano a terra), non il movimento
        p=np.arcsin(np.clip(G['e'][:,1,2],-1,1));d=-.02+.6*(p-p.mean())-p;rx=lambda a:np.stack([np.stack([1+0*a,0*a,0*a],-1),np.stack([0*a,np.cos(a),-np.sin(a)],-1),np.stack([0*a,np.sin(a),np.cos(a)],-1)],-2)
        G['n']=G['n']@rx(-d*.45);G['e']=G['e']@rx(-d)
    q=locali(G)
    ft=(P[i:j,I['lfoot']]+P[i:j,I['rfoot']])/2;c=ft[-10:].mean(0) if fine else np.median(ft,0);o=((P[i:j,0]-c)[:,None]@np.swapaxes(R,-1,-2))[:,0]
    # leggera pulizia del tremolio dei marcatori
    w=np.array([1,2,3,2,1.])/9;q=np.stack([np.stack([np.convolve(np.pad(q[:,n,c],2,mode='edge'),w,'valid') for c in range(4)],-1) for n in range(20)],1);q/=np.linalg.norm(q,axis=-1,keepdims=True)
    return q[::passo],o[::passo,[0,2]],.03*passo
def ciclo(k,a,T,n=40):
    P,G=leggi(k);d=P[-1,0]-P[0,0];y=np.arctan2(d[0],d[2]);R=ry(np.full(len(P),-y));G={m:R@g for m,g in G.items()};q=locali(G);x=((P-P[:1,:1])@ry(np.array(-y)).T);u=[]
    for i in range(n):
        t=i/n;f=a+t*T;s=lambda f:slerp(q[int(f)],q[min(int(f)+1,len(q)-1)],f%1);w=max(0,(t-.72)/.28);w=w*w*(3-2*w);z=s(f);u.append(slerp(z,s(max(0,f-T)),w) if w else z)
    u=np.array(u);rt=q2m(np.concatenate([u[:,17,3:],u[:,17,:3]],-1));h=q2m(np.concatenate([u[:,0,3:],u[:,0,:3]],-1));av=-(h@rt)[:,2,1] # quanto la coscia destra è avanti
    c=np.fft.fft(av)[1];ph=int(round(np.angle(c)/(2*np.pi)*n));u=np.roll(u,ph,0);u=np.stack([liscia(np.array(u[:,m])) for m in range(20)],1)
    seg=x[a:a+T,0];return u,np.zeros((n,2)),.03*T/n,float(np.linalg.norm((P[a+T,0]-P[a,0])[[0,2]]))
# ---- Mesh2Motion (github.com/Mesh2Motion/mesh2motion-app: animazioni CC0, dominio pubblico): stessa resa, da file glb
M2=(sys.argv[4] if len(sys.argv)>4 else '.')+'/'
OM=[('h','pelvis','','',0),('s','spine_01','h','',0),('c','spine_02','s','',0),('u','spine_03','c','',0),('n','neck_01','u','',0),('e','head','n','',0),('ls','clavicle_l','u','',0),('la','upperarm_l','ls','lowerarm_l',(1,0,0)),('lf','lowerarm_l','la','hand_l',(1,0,0)),('lm','hand_l','lf','',0),('rs','clavicle_r','u','',0),('ra','upperarm_r','rs','lowerarm_r',(-1,0,0)),('rf','lowerarm_r','ra','hand_r',(-1,0,0)),('rm','hand_r','rf','',0),('lt','thigh_l','h','calf_l',(0,-1,0)),('lk','calf_l','lt','foot_l',(0,-1,0)),('lp','foot_l','lk','',0),('rt','thigh_r','h','calf_r',(0,-1,0)),('rk','calf_r','rt','foot_r',(0,-1,0)),('rp','foot_r','rk','',0)]
def glb(p):
    b=open(p,'rb').read();l=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+l]);B=b[28+l:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];ty={5126:'<f4',5123:'<u2',5122:'<i2',5121:'u1',5120:'i1'}[a['componentType']];n={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']];sz=np.dtype(ty).itemsize*n;o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or sz
        r=np.array([np.frombuffer(B,ty,n,o+k*st) for k in range(a['count'])],float)
        return r/{'<i2':32767,'<u2':65535,'u1':255,'i1':127}[ty] if a.get('normalized') else r
    return j,acc
def mondo(j,L):
    pa={c:i for i,n in enumerate(j['nodes']) for c in n.get('children',[])};W={}
    def w(i):
        if i in W:return W[i]
        t,q=L[i];M=q2m(q[...,[3,0,1,2]])
        if i in pa:P,G=w(pa[i]);W[i]=(P+(G@t[...,None])[...,0],G@M)
        else:W[i]=(t,M)
        return W[i]
    return {n['name']:w(i) for i,n in enumerate(j['nodes']) if 'name' in n}
def fermi(j,N):return {i:(np.tile(np.array(n.get('translation',[0,0,0]),float),(N,1)),np.tile(np.array(n.get('rotation',[0,0,0,1]),float),(N,1))) for i,n in enumerate(j['nodes'])}
if any('glb' in d for d in S0.values()):
    j,_=glb(M2+'model.glb');R0={k:(p[0],m[0]) for k,(p,m) in mondo(j,fermi(j,1)).items()}
    ALM={o[0]:ali(np.array(o[4],float),R0[o[3]][0]-R0[o[1]][0]) if o[3] else np.eye(3) for o in OM};ALM['lm']=ALM['lf'];ALM['rm']=ALM['rf'];HM=R0['pelvis'][0][1]-min(R0['foot_l'][0][1],R0['foot_r'][0][1])
def libreria(n,fps=30,ciclo=0,**_):
    j,acc=glb(M2+'animations/'+n+'.glb');A=j['animations'][0];ch=[(c['target'],acc(A['samplers'][c['sampler']]['input'])[:,0],acc(A['samplers'][c['sampler']]['output'])) for c in A['channels']];D=max(t[-1] for _,t,_ in ch);N=max(2,int(round(D*fps))+(0 if ciclo else 1));tt=np.arange(N)*(D/(N if ciclo else N-1));L=fermi(j,N)
    for tg,t,v in ch:
        i=np.clip(np.searchsorted(t,tt,'right')-1,0,max(0,len(t)-2));k=np.clip((tt-t[i])/np.maximum(1e-6,(t[np.minimum(i+1,len(t)-1)]-t[i])),0,1)[:,None];a=v[i];b=v[np.minimum(i+1,len(t)-1)]
        if tg['path']=='rotation':L[tg['node']]=(L[tg['node']][0],slerp(a,b,k))
        elif tg['path']=='translation':L[tg['node']]=(a*(1-k)+b*k,L[tg['node']][1])
    Wn=mondo(j,L);G={o[0]:Wn[o[1]][1]@R0[o[1]][1].T@ALM[o[0]] for o in OM};q=np.stack([liscia(m2q(np.swapaxes(G[o[2]],-1,-2)@G[o[0]] if o[2] else G[o[0]])) for o in OM],1)
    P=Wn['pelvis'][0];fl,fr=Wn['foot_l'][0],Wn['foot_r'][0];c=np.median((fl+fr)/2,0);base=min(R0['foot_l'][0][1],R0['foot_r'][0][1]);k=1.08/HM/1.08
    o=np.stack([(P[:,0]-c[0]),(P[:,2]-c[2])],1);hy=(P[:,1]-base)/HM
    if ciclo:
        o=o*0;av=-(G['h'][:,:,1]*G['rt'][:,:,2]).sum(-1);cc=np.fft.fft(av)[1];ph=int(round(np.angle(cc)/(2*np.pi)*N));q=np.roll(q,ph,0);hy=np.roll(hy,ph)
        # quanto si avanza in un ciclo: la velocità del piede a terra, all'indietro
        v=[];
        for F in (fl,fr):
            dz=np.diff(np.concatenate([F,F[:1]]),axis=0)[:,2];g=F[:,1]<F[:,1].min()+.03;v+=list(-dz[g])
        l=float(np.median(v)*N) if v else 1.4
        return q,o,D/N,abs(l),hy
    return q,o,D/(N-1),None,hy
S=S0
H={};blob=[];n=0;W0=83
for nome,d in S.items():
    hy=None
    if 'glb' in d:
        q,o,dt,l,hy=libreria(d['glb'],**d);H[nome]={}
        if l:H[nome]['l']=d.get('passo') or round(l,3)
        if d.get('alto'):H[nome]['y']=1
    elif d.get('ciclo'):q,o,dt,l=ciclo(*d['ciclo']);H[nome]={'l':round(l,3)}
    else:q,o,dt=pezzo(*d['da'],passo=d.get('passo',2),fine=d.get('fine',0));H[nome]={}
    H[nome].update(o=n,n=len(q),dt=round(dt,4));q=q*np.array([-1,1,-1,1]);o=-o # il nostro scheletro guarda dall'altra parte
    r=np.concatenate([np.round(q*32767).reshape(len(q),80),np.round(np.clip(o,-3,3)*10000),np.round(np.clip(hy if hy is not None else np.ones(len(q)),-1,3)*10000)[:,None]],1).astype('<i2');blob.append(r.tobytes());n+=len(q)
j=json.dumps(H,separators=(',',':')).encode();j+=b' '*(-len(j)%4);b=struct.pack('<I',len(j))+j+b''.join(blob);open(sys.argv[3],'wb').write(b);print(len(S),'riprese',n,'fotogrammi',round(len(b)/1024),'KB',{k:v.get('l') for k,v in H.items() if 'l' in v})
