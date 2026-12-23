# python3 -I tools/gesti.py CARTELLA uscita.bin
# Riprese di attori veri dall'archivio della Carnegie Mellon (mocap.cs.cmu.edu: libero, si può copiare, modificare e ridistribuire).
# CARTELLA contiene cmu20.h5 (storage.googleapis.com/dm_control/cmu_2020_dfe3e9e0.h5) e humanoid_CMU_V2020.xml (pacchetto dm_control).
# Uscita: per ogni ripresa, 20 ossa in quaternioni a 16 bit + spostamento del bacino, già sul nostro scheletro.
import h5py,numpy as np,json,struct,sys,xml.etree.ElementTree as ET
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
S=json.load(open(sys.argv[2]))
H={};blob=[];n=0
for nome,d in S.items():
    if d.get('ciclo'):q,o,dt,l=ciclo(*d['ciclo']);H[nome]={'l':round(l,3)}
    else:q,o,dt=pezzo(*d['da'],passo=d.get('passo',2),fine=d.get('fine',0));H[nome]={}
    H[nome].update(o=n,n=len(q),dt=round(dt,4));q=q*np.array([-1,1,-1,1]);o=-o # il nostro scheletro guarda dall'altra parte
    r=np.concatenate([np.round(q*32767).reshape(len(q),80),np.round(np.clip(o,-3,3)*10000)],1).astype('<i2');blob.append(r.tobytes());n+=len(q)
j=json.dumps(H,separators=(',',':')).encode();j+=b' '*(-len(j)%4);b=struct.pack('<I',len(j))+j+b''.join(blob);open(sys.argv[3],'wb').write(b);print(len(S),'riprese',n,'fotogrammi',round(len(b)/1024),'KB',{k:v.get('l') for k,v in H.items() if 'l' in v})
