# La sartoria: corpi, volti, capelli, vestiti e scarpe. Gira in Blender (bpy) e scrive pub/p/ID.bin
# uso: python persone.py CARTELLA_MODELLI USCITA id...
import bpy,bmesh,sys,math,json,struct,os,gzip
import numpy as np
from mathutils.kdtree import KDTree
D,OUT=sys.argv[1:3];CHI=sys.argv[3:]
rnd=np.random.RandomState(7)
def ss(a,b,x):
    x=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return x*x*(3-2*x)
def lerp(a,b,t):return a+(b-a)*t
CACHE={}
def carica(f):
    """pezzi per materiale, in coordinate glTF; pesi per nome d'osso"""
    if f in CACHE:return CACHE[f]
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=D+'/'+f+'.glb')
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];J={};P={}
    n=lambda s:s.replace('J_Bip_','')
    for b in arm.data.bones:
        h=arm.matrix_world@b.head_local;J[n(b.name)]=np.array([h.x,h.z,-h.y]);P[n(b.name)]=n(b.parent.name) if b.parent else None
    R={}
    for o in bpy.data.objects:
        if o.type!='MESH' or o.name.startswith('Ico'):continue
        me=o.data;M=np.array(o.matrix_world);co=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)@M[:3,:3].T+M[:3,3]
        co=np.stack([co[:,0],co[:,2],-co[:,1]],1);gn=[n(g.name) for g in o.vertex_groups]
        w=[{gn[g.group]:g.weight for g in v.groups if g.weight>.003} for v in me.vertices]
        sk={}
        if me.shape_keys:
            for k in me.shape_keys.key_blocks[1:]:
                a=np.empty(len(co)*3);k.data.foreach_get('co',a);a=a.reshape(-1,3)@M[:3,:3].T+M[:3,3];a=np.stack([a[:,0],a[:,2],-a[:,1]],1)-co
                if np.abs(a).max()>1e-4:sk[k.name]=a
        uv=me.uv_layers[0].data;me.calc_loop_triangles()
        for mi,m in enumerate(me.materials):
            F=[];U=[]
            for t in me.loop_triangles:
                if t.material_index==mi:F.append(list(t.vertices));U.append([[uv[l].uv.x,1-uv[l].uv.y] for l in t.loops])
            if not F:continue
            im=None
            if m and m.use_nodes:
                for q in m.node_tree.nodes:
                    if q.type=='TEX_IMAGE' and q.image:im=q.image;break
            R[m.name]=dict(V=co,F=np.array(F),U=np.array(U),w=w,sk=sk,im=f+'_'+im.name if im else None)
            if im:
                p=f'{OUT}/_{f}_{im.name}.png'
                if not os.path.exists(p):im.filepath_raw=p;im.file_format='PNG';im.save()
    CACHE[f]=(R,J,P);return CACHE[f]
OSSA='C_Hips C_Spine C_Chest C_UpperChest C_Neck C_Head L_Shoulder L_UpperArm L_LowerArm L_Hand R_Shoulder R_UpperArm R_LowerArm R_Hand L_UpperLeg L_LowerLeg L_Foot L_ToeBase R_UpperLeg R_LowerLeg R_Foot R_ToeBase'.split()+[s+'_'+d+str(i) for s in 'LR' for d in ('Thumb','Index','Middle','Ring','Little') for i in (1,2,3)]
def umano(b,P):
    while b and b not in OSSA:b=P.get(b)
    return b or 'C_Hips'
def pesi(w,P,tieni=()):
    out=[]
    for d in w:
        q={}
        for b,x in d.items():
            b=b if b in tieni else umano(b,P);q[b]=q.get(b,0)+x
        s=sum(q.values()) or 1;out.append({b:x/s for b,x in q.items()} or {'C_Hips':1})
    return out
def scheletro(J,o):
    """le ossa di una persona vera: gambe piu' lunghe, testa piu' piccola, spalle e bacino suoi"""
    N={};P0=J
    def v(b):return P0[b].copy()
    leg,arm,tor,sp,ba=o['gamba'],o['braccio'],o['busto'],o['spalle'],o['bacino']
    hip=v('C_Hips');foot=v('L_Foot')[1];y=lambda q:foot+(q-foot)*leg
    for s in 'LR':
        for b in ('UpperLeg','LowerLeg'):
            p=v(s+'_'+b);p[1]=y(p[1]);p[0]*=lerp(1,ba,1 if b=='UpperLeg' else .8);N[s+'_'+b]=p
        d=N[s+'_LowerLeg'][0]-P0[s+'_LowerLeg'][0]
        for b in ('Foot','ToeBase'):p=v(s+'_'+b);p[0]+=d;N[s+'_'+b]=p
    dy=y(hip[1])-hip[1];N['C_Hips']=hip+[0,dy,0]
    T=lambda p:np.array([p[0],hip[1]+dy+(p[1]-hip[1])*tor,p[2]])
    for b in ('C_Spine','C_Chest','C_UpperChest','C_Neck'):N[b]=T(v(b))
    N['C_Head']=N['C_Neck']+(v('C_Head')-v('C_Neck'))*o['collo']
    for s in 'LR':
        p=T(v(s+'_Shoulder'));p[0]*=sp;N[s+'_Shoulder']=p;q=T(v(s+'_UpperArm'));q[0]*=sp;N[s+'_UpperArm']=q
        for b in OSSA:
            if b.startswith(s+'_') and b[2:] in('LowerArm','Hand'):N[b]=q+(v(b)-v(s+'_UpperArm'))*arm
        for b in OSSA:
            if b[0]==s and b[-1] in '123':N[b]=N[s+'_Hand']+(v(b)-v(s+'_Hand'))*o['mani']
    return N
LUNGO={'UpperLeg':'LowerLeg','LowerLeg':'Foot','UpperArm':'LowerArm','LowerArm':'Hand'}
def warp(V,w,J,N,o,testa=None):
    out=np.zeros_like(V);S={}
    for b in OSSA:
        r=o['grosso'];k=b[2:]
        if b=='C_Head':s=np.ones(3)*(testa or o['testa'])
        elif k in LUNGO:
            c=b[:2]+LUNGO[k];a=abs(J[c]-J[b]);n=abs(N[c]-N[b]);ax=1 if 'Leg' in k else 0;s=np.ones(3)*r*o.get('arti',1);s[ax]=n[ax]/a[ax]
        elif k in('Hand',) or b[-1] in '123':s=np.ones(3)*o['mani']
        elif k in('Foot','ToeBase'):s=np.ones(3)*o['piedi'];s[1]=1
        elif k=='Shoulder':s=np.array([o['spalle'],o['busto'],r])
        elif b=='C_Neck':s=np.array([r*o.get('collog',1),o['collo'],r*o.get('collog',1)])
        else:
            q={'C_Hips':o['bacino'],'C_Spine':o['vita'],'C_Chest':lerp(o['vita'],o['spalle'],.55),'C_UpperChest':o['spalle']}[b];s=np.array([q,o['busto'],r*lerp(1,q,.5)])
        S[b]=s
    for i,d in enumerate(w):
        p=np.zeros(3)
        for b,x in d.items():
            h=umano(b,PAR);p+=x*(N[h]+S[h]*(V[i]-J[h]))
        out[i]=p
    return out
def normali(V,F):
    n=np.zeros_like(V);a=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for k in range(3):np.add.at(n,F[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
def salda(V,F,w,tol=1e-5):
    k=np.round(V/tol).astype(np.int64);_,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();F=inv[F]
    ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2]);return V[i],F[ok],[w[j] for j in i],ok
def compatta(V,F,w):
    u,inv=np.unique(F,return_inverse=True);return V[u],inv.reshape(-1,3),[w[j] for j in u]
def suddividi(V,F,w,giri=1):
    for _ in range(giri):
        E={};V=list(V);w=list(w);G=[]
        def m(a,b):
            k=(min(a,b),max(a,b))
            if k not in E:
                E[k]=len(V);V.append((V[a]+V[b])/2);d={}
                for q in(w[a],w[b]):
                    for x,y in q.items():d[x]=d.get(x,0)+y/2
                w.append(d)
            return E[k]
        for a,b,c in F:
            x,y,z=m(a,b),m(b,c),m(c,a);G+=[[a,x,z],[x,b,y],[z,y,c],[x,y,z]]
        V=np.array(V);F=np.array(G)
    return V,F,w
def vicini(n,F):
    A=[set() for _ in range(n)]
    for a,b,c in F:A[a]|={b,c};A[b]|={a,c};A[c]|={a,b}
    return A
def bordi(F):
    c={}
    for t in F:
        for a,b in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])):c[(a,b)]=1
    return [e for e in c if (e[1],e[0]) not in c]
def liscia(V,F,giri,k=.5,fermi=None,peso=None):
    n=len(V);I=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);I=np.unique(np.sort(I,1),axis=0);g=np.bincount(I.ravel(),minlength=n).astype(float);B=np.zeros(n,bool)
    be=np.array(bordi(F)) if len(F) else np.zeros((0,2),int)
    if len(be):B[be.ravel()]=1
    V=V.copy();p=np.ones(n) if peso is None else peso
    for _ in range(giri):
        s=np.zeros_like(V);np.add.at(s,I[:,0],V[I[:,1]]);np.add.at(s,I[:,1],V[I[:,0]]);m=s/np.maximum(g,1)[:,None]
        if len(be):
            sb=np.zeros_like(V);gb=np.zeros(n);np.add.at(sb,be[:,0],V[be[:,1]]);np.add.at(sb,be[:,1],V[be[:,0]]);np.add.at(gb,be.ravel(),1);m[B]=(sb/np.maximum(gb,1)[:,None])[B]
        V+=(m-V)*(k*p)[:,None]
    return V
def orlo(V,F,w,sp=.004,alto=.0):
    """lo spessore della stoffa: il bordo gira all'interno"""
    b=bordi(F);n=normali(V,F);N={};V=list(V);w=list(w);G=list(map(list,F))
    def q(i,k):
        if (i,k) not in N:N[(i,k)]=len(V);V.append(V[i]+(n[i]*(.0012,-sp)[k-1]));w.append(w[i])
        return N[(i,k)]
    for a,c in b:
        A,C,A2,C2=q(a,1),q(c,1),q(a,2),q(c,2);G+=[[c,a,A],[c,A,C],[C,A,A2],[C,A2,C2]]
    return np.array(V),np.array(G),w
def pieghe(V,n,forza,scala,seme=0,dir=(1,.35,1)):
    r=np.random.RandomState(seme);h=np.zeros(len(V))
    for i in range(7):
        d=r.normal(size=3)*np.array(dir);d/=np.linalg.norm(d);f=scala*(1+.5*i);h+=np.abs(np.sin(V@d*f+r.rand()*6+1.4*np.sin(V@r.normal(size=3)*f*.35)))/(1+.6*i)
    return n*((h-h.mean())*forza)[:,None]
class Persona:
    def __init__(s,o):
        global PAR
        s.o=o;R,J,PAR=carica('female');s.J=J;s.N=scheletro(J,o);s.M=[];s.R=R;s.molle=[]
        b=R['F00_002_02_Body_00_SKIN'];V,F,w=compatta(b['V'],b['F'],pesi(b['w'],PAR));s.pw=w;s.pU=b
        s.V=warp(V,w,J,s.N,o);s.F=F;s.u,inv=np.unique(b['F'],return_inverse=True)
        s.piatto(o.get('petto',.8))
        # copia saldata per cucire
        s.cV,s.cF,s.cw,_=salda(s.V,s.F,s.pw,2e-4);s.kd=KDTree(len(s.cV));[s.kd.insert(p,i) for i,p in enumerate(s.cV)];s.kd.balance();s.uscite=np.zeros(len(s.V),bool)
        s.asse={}
        for q in 'LR':
            for k,c in LUNGO.items():s.asse[q+'_'+k]=(s.N[q+'_'+k],s.N[q+'_'+c])
        s.suola=s.o.get('_alza',0)
    def piatto(s,k):
        """busto disteso: il davanti e' una curva dolce dalle spalle alla vita"""
        s.V=s.disteso(s.V,s.pw,1)
    def disteso(s,V,W,k,giu=0):
        V=V.copy();N=s.N;y0=N['C_Hips'][1]+.02;y1=N['C_Neck'][1]-.015;g=s.o['grosso'];cz=lerp(N['C_Spine'][2],N['C_UpperChest'][2],.5);X=abs(N['L_UpperArm'][0])+.02
        for i,d in enumerate(W):
            b=sum(d.get(q,0) for q in('C_Spine','C_Chest','C_UpperChest','L_Shoulder','R_Shoulder'))+.6*d.get('C_Hips',0)+.8*(d.get('L_UpperArm',0)+d.get('R_UpperArm',0))
            x,y,z=V[i]
            if b<.15 or not y0<y<y1+.03 or z>cz or abs(x)>X+.03:continue
            t=(y-y0)/(y1-y0);dep=np.interp(t,[0,.25,.5,.72,.9,1.05],s.o.get('davanti',[.088,.084,.094,.100,.080,.050]))*g+giu;a=np.interp(t,[0,.3,.6,.85,1],[.150,.140,.158,.172,.16])*lerp(s.o['bacino'],s.o['spalle'],t);q=min(1,abs(x)/a);tz=cz-dep*max(0,1-q**2.6)**(1/2.2)
            f=min(1,b*1.4)*float(ss(0,.10,t))*(1-float(ss(.98,1.1,t)))*(1-float(ss(.80,1.0,q)));V[i,2]=lerp(z,tz,f*k)
        return V
    def pesa(s,V,k=5):
        out=[]
        for p in V:
            d={};t=0
            for _,i,q in s.kd.find_n(p,k):
                x=1/(q+.004)**2;t+=x
                for b,y in s.cw[i].items():d[b]=d.get(b,0)+x*y
            out.append({b:y/t for b,y in d.items()})
        return out
    def add(s,mat,col,V,F,w,U=None,**k):s.M.append(dict(mat=mat,col=col,V=np.asarray(V,float),F=np.asarray(F,int),w=w,U=U,**k))
    def dom(s,w):return max(w,key=w.get)
    def capo(s,tieni,off,liscio=6,mat='maglia',col='#888',giri=1,pg=(.002,38),orl=.004,seme=1,forma=None,**k):
        """un capo: la parte di corpo scelta, allargata, distesa, con pieghe e orlo"""
        V,F,w=s.cV,s.cF,s.cw;c=V[F].mean(1);W=[s.dom(w[t[0]]) for t in F];sel=np.array([tieni(p,b) for p,b in zip(c,W)]);G=F[sel];V,G,w=compatta(V,G,w)
        V,G,w=suddividi(V,G,w,giri);n0=normali(V,G);n=liscia(n0,G,8);n/=np.linalg.norm(n,axis=1)[:,None]
        d=np.array([off(p,s.dom(q)) for p,q in zip(V,w)]);V=V+n*d[:,None];V=liscia(V,G,liscio,.5)
        s.Gt=G
        if forma is not None:V=forma(V,w)
        n=normali(V,G);V=V+pieghe(V,n,*pg,seme);s.prima=anelli(G);s.primaV=V.copy()
        V,G,w=orlo(V,G,w,orl);s.add(mat,col,V,G,w,**k);return V,G,w
    def tubo(s,mat,col,P,r,w=None,k=7,chiuso=False,piatto=1):
        P=np.asarray(P,float);n=len(P);V=[];F=[]
        up=np.array([0,1,.01])
        for i in range(n):
            t=P[(i+1)%n if chiuso else min(n-1,i+1)]-P[(i-1)%n if chiuso else max(0,i-1)];t/=np.linalg.norm(t)+1e-9;a=np.cross(t,up);a/=np.linalg.norm(a)+1e-9;b=np.cross(a,t);rr=r if np.isscalar(r) else r[i]
            for j in range(k):q=2*math.pi*j/k;V.append(P[i]+a*math.cos(q)*rr+b*math.sin(q)*rr*piatto)
        for i in range(n if chiuso else n-1):
            for j in range(k):
                a,b=i*k+j,i*k+(j+1)%k;c,d=((i+1)%n)*k+j,((i+1)%n)*k+(j+1)%k;F+=[[a,b,c],[b,d,c]]
        if not chiuso:
            for i0,sg in((0,1),((n-1)*k,0)):
                for j in range(1,k-1):F.append([i0,i0+j+1,i0+j] if sg else [i0,i0+j,i0+j+1])
        V=np.array(V);s.add(mat,col,V,F,w if isinstance(w,list) else [w]*len(V) if w else s.pesa(V))
    # ---- volto e capelli
    def testa(s):
        o=s.o;R,J,P=carica(o['volto']);N=s.N;d=J['C_Head'];k=o['testa']
        for m,a in R.items():
            if '_Face' not in m and 'Eye' not in m:continue
            V,F,w=a['V'],a['F'],a['w'];u,inv=np.unique(F,return_inverse=True);F=inv.reshape(-1,3);X=V[u];W=pesi([w[i] for i in u],P)
            # il collo segue il corpo
            Y=np.zeros_like(X);S=np.array([k*o.get('viso',1),k,k])
            for i,q in enumerate(W):
                h=q.get('C_Head',0);n=1-h;Y[i]=h*(N['C_Head']+S*(X[i]-d))+n*(N['C_Neck']+np.array([o['grosso']*o.get('collog',1),o['collo'],o['grosso']*o.get('collog',1)])*(X[i]-J['C_Neck']))
            sk={n:q[u]*S for n,q in a['sk'].items() if np.abs(q[u]).max()>2e-4}
            kind='occhio' if 'Iris' in m else 'bianco' if 'White' in m else 'luce' if 'Highlight' in m else 'ciglia' if ('lash' in m or 'line' in m) else 'sopra' if 'Brow' in m else 'bocca' if 'Mouth' in m else 'viso'
            s.add(kind,o['pelle'] if kind=='viso' else o['occhi'] if kind=='occhio' else '#ffffff',Y,F,W,a['U'],sk=sk,tx=a['im'])
        for h,arg in o['capelli']:
            R,J2,P=carica(h);a=[v for m,v in R.items() if 'HAIR' in m or 'Hair' in m]
            for a in a:
                V,F,w=a['V'],a['F'],a['w'];U=a['U'];c=V[F].mean(1);g=c-J2['C_Head'];sel=arg.get('via');
                if sel:ok=~sel(g);F=F[ok];U=U[ok]
                u,inv=np.unique(F,return_inverse=True);F=inv.reshape(-1,3);X=V[u];T=sorted({b for i in u for b in w[i] if b.startswith('Hair')})
                S=np.array([k*o.get('viso',1),k,k])*arg.get('sc',1.0);f=lambda p:N['C_Head']+S*(p-J2['C_Head'])+np.array(arg.get('d',(0,0,0)))
                ten=arg.get('molle',1);tieni=set(T) if ten else ()
                if ten:
                    for b in sorted({x for b in T for x in [b]}):
                        # catene complete fino alla testa
                        q=b
                        while q and q.startswith('Hair'):tieni.add(q);q=P[q]
                    for b in tieni:s.molle.append((b,P[b] if P[b] in tieni else 'C_Head',f(J2[b])))
                Y=f(X);y=(X-J2['C_Head'])[:,1];s.add('capelli',o['chioma'],Y,F,pesi([w[i] for i in u],P,tieni),U,tx=a['im'],alt=y)
    # ---- scarpe
    def scarpa(s,tipo,c):
        o=s.o;T=SCARPE[tipo];sp=T['suola'];tac=T.get('tacco',0)
        for q,l in(('L',1),('R',-1)):
            fb,an=q+'_Foot',s.N[q+'_Foot'];Q=np.array([p for p,w in zip(s.V,s.pw) if (w.get(fb,0)+w.get(q+'_ToeBase',0))>.45 and p[1]<an[1]+.01]);y0=Q[:,1].min();z1,z0=Q[:,2].max(),Q[:,2].min()   # z1 tallone, z0 punta (−z)
            L=z1-z0;pl,lar=T.get('punta',.012),T.get('largo',.004);A,Bz=z1+T.get('dietro',.006),z0-pl;n=72
            cx0=np.median(Q[:,0]);fuori=np.sign(cx0)
            def largo(f):
                z=z1+(z0-z1)*np.clip(f,.03,.97);b=Q[(np.abs(Q[:,2]-z)<L*.05)&(Q[:,1]<y0+.035)];return b[:,0].min(),b[:,0].max()
            FS=np.linspace(0,1,15);LX=np.array([largo(f) for f in FS])
            for _ in range(2):LX[1:-1]=(LX[:-2]+2*LX[1:-1]+LX[2:])/4
            W=(LX[:,1]-LX[:,0]).max()
            tz=T.get('tondo',2.5)
            def orl_(f,l_,e=0):
                xa,xb=np.interp(f,FS,LX[:,0]),np.interp(f,FS,LX[:,1]);m=(xa+xb)/2;h=max((xb-xa)/2,W*np.interp(f,[0,.1,.35,.5,.75,1],[.33,.36,.35,.40,.49,.42]))+lar+e
                t=1.0
                if f<.16:t=(1-((.16-f)/.16)**2.3)**(1/2.3)
                if f>.66:t=(max(0,1-((f-.66)/.34)**tz))**(1/tz)
                m+=T.get('appunta',0)*-fuori*W*ss(.6,1,f);return m+l_*h*t
            def contorno(a,e=0):
                f=.5-.5*math.cos(a);l_=1 if math.sin(a)>=0 else -1;x=orl_(f,l_,e);z=A+e+(Bz-e-(A+e))*f;return x,z,f
            # quanto e' alto il fondo del piede: tacco e punta che risale
            alza=lambda f:tac*(1-ss(.18,.62,f))+T.get('risale',.006)*ss(.80,1,f)
            g=y0-0.0005;colS=c.get('suola','#f2eee6')
            wz=lambda z:ss(an[2]-L*.42,an[2]-L*.56,z)
            def pw(V,gamba=False):
                r=[]
                for p in V:
                    t=float(wz(p[2]))*(1 if p[1]<an[1] else 0);h=float(ss(an[1]+.015,an[1]+.075,p[1])) if gamba else 0
                    r.append({k:v for k,v in {q+'_ToeBase':t*(1-h),q+'_Foot':(1-t)*(1-h),q+'_LowerLeg':h}.items() if v>.004})
                return r
            # fianco e bordo della suola
            K=[(-sp,-.0015),(-sp+.0015,.0012),(-sp*.55,.0022),(-sp*.2,.0020),(.0035,.0012),(.0045,-.002)];V=[];F=[]
            for i in range(n):
                a=2*math.pi*i/n
                for h,e in K:x,z,f=contorno(a,e+T.get('bordo',0));V.append([x,g+h+alza(f)*(1 if h>-sp*.6 or not tac else ss(.30,.52,f)*0+ (0 if f<.27 else 1)),z])
            k=len(K)
            for i in range(n):
                for j in range(k-1):a_,b_=i*k+j,((i+1)%n)*k+j;F+=[[a_,b_,a_+1],[b_,b_+1,a_+1]]
            V=np.array(V);F=np.array(F);s.add('gomma',colS,V,F,pw(V))
            # battistrada: disegno in rilievo, ben visibile da sotto
            nu,nv=88,30;V=[];H=[]
            for i in range(nu+1):
                f=.004+.992*i/nu;xa,xb=orl_(f,-1,-.0012),orl_(f,1,-.0012);z=A+(Bz-A)*f
                for j in range(nv+1):
                    v=j/nv;x=xa+(xb-xa)*v;b=min(v,1-v)*(xb-xa);bz=min(f,1-f)*L;h=DISEGNO[T['disegno']](f*L*1000,(v-.5)*(xb-xa)*1000,f)
                    h=max(h,1-ss(.003,.0055,min(b,bz*1.2)));arco=T.get('arco',.004)*math.exp(-((f-.40)/.13)**2)
                    V.append([x,g-sp-.0012+(1-h)*T.get('solco',.0032)+arco+(alza(f) if not tac else (0 if f<.27 else alza(f))),z]);H.append(h)
            F=[]
            for i in range(nu):
                for j in range(nv):a_=i*(nv+1)+j;b_=a_+nv+1;F+=[[a_,a_+1,b_],[a_+1,b_+1,b_]]
            V=np.array(V);s.add('suola',c.get('sotto',colS),V,F,pw(V),alt=np.array(H))
            if T.get('aperta'):
                # il piede si vede: soletta e fasce tese sulla pelle
                V=[];n2=48
                for i in range(n2):x,z,f=contorno(2*math.pi*i/n2,-.0015);V.append([x,g+.0046+alza(f),z])
                V.append([np.mean([p[0] for p in V]),g+.0036,(A+Bz)/2]);s.add('pelle_cucita',c.get('soletta','#c9a27a'),V,[[i,(i+1)%n2,n2] for i in range(n2)],pw(np.array(V)))
                for (f0,f1,inc) in T['fasce']:
                    z=lambda p:(p[2]-A)/(Bz-A)+inc*(p[0]-cx0)*fuori
                    cV,cF,cw=s.cV,s.cF,s.cw;ce=cV[cF].mean(1);nn=normali(cV,cF);G=np.array([f0-.03<z(p)<f1+.03 and p[0]*fuori>0 and p[1]<an[1]+.05 and p[1]>y0+.004 for p in ce]);
                    if not G.any():continue
                    V,G2,w=compatta(cV,cF[G],cw);V,G2,w=suddividi(V,G2,w,2);n_=liscia(normali(V,G2),G2,6);V=liscia(V+n_*.0045,G2,10);ce=V[G2].mean(1);G2=G2[[f0<z(p)<f1 for p in ce]];V,G2,w=compatta(V,G2,w);V=liscia(V,G2,3);V,G2,w=orlo(V,G2,w,.0035);s.add(c.get('mat','cuoio'),c['tomaia'],V,G2,w)
                continue
            # tomaia: dal collo (o gambale) alla suola, lungo il collo del piede
            alto=T['alto'];B=np.array([p for p,w in zip(s.V,s.pw) if (w.get(q+'_LowerLeg',0)+w.get(fb,0))>.5 and p[0]*fuori>0])
            def gamba(y):
                e=.012
                while (np.abs(B[:,1]-y)<e).sum()<10 and e<.09:e+=.006
                b=B[np.abs(B[:,1]-y)<e];return (b[:,0].min()+b[:,0].max())/2,(b[:,0].max()-b[:,0].min())/2,(b[:,2].min()+b[:,2].max())/2,(b[:,2].max()-b[:,2].min())/2
            yc=y0+min(alto,.098);G0=gamba(max(yc,y0+.075));gon=T.get('gonfio',.006);nv=26;V=[];n=72
            for j in range(nv+1):
                v=j/nv
                for i in range(n):
                    a=2*math.pi*i/n;x1,z_,f=contorno(a,-.0004);y1=g+.003+alza(f);ca,sa=math.cos(a),math.sin(a);av=float(ss(.12,.95,f));sc=T.get('scollo',0)
                    x0=G0[0]+sa*(G0[1]+gon);zc=G0[2]+ca*(G0[3]+gon)-sc*av*L*.16;y00=yc+alza(.2)-sc*av*.035+T.get('linguetta',0)*av*av
                    H=y00-y1;mx=(x1-G0[0]);h=T.get('punta_h',.050)*lerp(1,.86,av)
                    P0=np.array([x0,y00,zc]);P3=np.array([x1,y1,z_]);P1=np.array([x0+(x1-x0)*.05,y00-H*lerp(.42,.93,av),lerp(zc,zc+(z_-zc)*.42,av)]);P2=np.array([x1+(G0[0]-x1)*lerp(-.02,.03,av),y1+h,z_+lerp(.004,-.002,av)])
                    u=1-v;V.append(P0*u**3+P1*3*u*u*v+P2*3*u*v*v+P3*v**3)
            F=[]
            for j in range(nv):
                for i in range(n):a_,b_=j*n+i,j*n+(i+1)%n;F+=[[a_,a_+n,b_],[b_,a_+n,b_+n]]
            V=np.array(V);F=np.array(F)
            if normali(V,F)[int(nv*.7)*n+n//4]@np.array([1,0,0])<0:F=F[:,::-1]
            nn=normali(V,F);V+=pieghe(V,nn,T.get('grinze',.0007),70,3)*np.clip(ss(.1,.4,np.repeat(np.arange(nv+1)/nv,n))*(1-ss(.75,1,np.repeat(np.arange(nv+1)/nv,n))),0,1)[:,None]
            S=V.copy()
            V2,F2,w2=orlo(V,F,pw(V,1),.004);s.add(c.get('mat','cuoio'),c['tomaia'],V2,F2,w2)
            at=lambda j,i:S[int(round(np.clip(j,0,nv)))*n+int(round(i))%n]
            nS=normali(S,F);no=lambda j,i:nS[int(round(np.clip(j,0,nv)))*n+int(round(i))%n]
            pu=lambda j,i,e:at(j,i)+no(j,i)*e
            if alto>.10:
                V=[];m=n;ys=np.linspace(yc-.012,y0+alto,18);r0=None
                for j,y in enumerate(ys):
                    G1=gamba(y);t=j/(len(ys)-1);e=lerp(gon,T.get('largoG',.014),t)
                    for i in range(m):a=2*math.pi*i/m;V.append([G1[0]+math.sin(a)*(G1[1]+e),y,G1[2]+math.cos(a)*(G1[3]+e)])
                F=[]
                for j in range(len(ys)-1):
                    for i in range(m):a_,b_=j*m+i,j*m+(i+1)%m;F+=[[a_,b_,a_+m],[b_,b_+m,a_+m]]
                V=np.array(V);F=np.array(F)
                if normali(V,F)[m*4+m//4]@np.array([1,0,0])<0:F=F[:,::-1]
                V+=pieghe(V,normali(V,F),.0022,46,5)*(1-ss(.5,1,np.repeat(np.linspace(0,1,len(ys)),m)))[:,None];V,F,w=orlo(V,F,pw(V,1),.005);s.add(c.get('mat','cuoio'),c['tomaia'],V,F,w)
            if T.get('lacci'):
                nl=6 if alto<.12 else 5
                for r in range(nl):
                    j=lerp(3.5,13.5,r/(nl-1));w_=lerp(5.0,4.2,r/(nl-1))
                    for sg in(1,-1):s.tubo('laccio',c.get('lacci','#ffffff'),[pu(j+(1.1*(t-.5)*sg),n/2-w_+2*w_*t,.0022+.0022*math.sin(t*math.pi)) for t in np.linspace(0,1,9)],.0017,k=5,piatto=.7,w={fb:1})
                    for e in(-1,1):p=pu(j,n/2+e*(w_+.3),.0008);s.tubo('metallo','#c9ccd2',[p+np.array([math.cos(b)*.0024,math.sin(b)*.0016,math.sin(b)*.002]) for b in np.linspace(0,6.283,9)[:-1]],.0007,w={fb:1},k=4,chiuso=True)
                for e in(-1,1):s.tubo('laccio',c.get('lacci','#ffffff'),[pu(2.6,n/2,.005)+np.array([e*(.021*math.sin(t*3.0)),.006*math.sin(t*3.1)-.004*t,-.010*t]) for t in np.linspace(0,1,10)],.0017,k=5,w={fb:1})
            for (j0,j1,i0,i1,co,ma) in T.get('toppe',[]):
                # pezzi cuciti sopra: puntale, tallone, fascia di lato
                V=[];a_,b_=12,16
                for r in range(a_+1):
                    for t in range(b_+1):
                        i=lerp(i0,i1,t/b_)*n;jj=lerp(j0,j1,r/a_) if not callable(j0) else 0;e=.0016*min(1,4*min(r/a_,1-r/a_)+.15,4*min(t/b_,1-t/b_)+.15);lo=int(math.floor(jj));fr=jj-lo;V.append((pu(lo,math.floor(i),e)*(1-i%1)+pu(lo,math.floor(i)+1,e)*(i%1))*(1-fr)+(pu(min(nv,lo+1),math.floor(i),e)*(1-i%1)+pu(min(nv,lo+1),math.floor(i)+1,e)*(i%1))*fr)
                F=[]
                for r in range(a_):
                    for t in range(b_):x=r*(b_+1)+t;F+=[[x,x+b_+1,x+1],[x+1,x+b_+1,x+b_+2]]
                V=np.array(V);F=np.array(F)
                if (normali(V,F)*np.array([no(lerp(j0,j1,.5),lerp(i0,i1,.5)*n)]*len(V))).sum()<0:F=F[:,::-1]
                s.add(ma,c.get(co,'#888'),V,F,pw(V,1))
            if T.get('pelo'):
                s.tubo('pelo',c.get('pelo','#fff'),[pu(0,i,.004) for i in range(0,n,2)],.0105,k=8,chiuso=True,w=None)
    # ---- scrittura
    def scrivi(s,id):
        o=s.o;N=s.N;ossa=[b for b in OSSA];par={}
        P={'C_Hips':-1};
        for b in OSSA[1:]:P[b]=umano(PAR[b],PAR)
        L=[(b,P[b],N[b]) for b in OSSA];nomi=set(OSSA);mm=[];visti=set()
        for b,p,q in s.molle:
            if b not in visti:visti.add(b);mm.append((b,p,q))
        while mm:
            for t in list(mm):
                if t[1] in nomi:L.append(t);nomi.add(t[0]);mm.remove(t)
        ix={b:i for i,(b,_,_) in enumerate(L)};giu_=min(m['V'][:,1].min() for m in s.M);H=dict(id=id,ossa=[[b,-1 if p==-1 else ix[p],[round(float(x),5) for x in q]] for b,p,q in L],mesh=[],alza=float(-giu_),alto=float(max(m['V'][:,1].max() for m in s.M)));B=bytearray()
        def put(a):
            while len(B)%4:B.append(0)
            r=len(B);B.extend(a.tobytes());return r
        gr={}
        for m in s.M:
            if m.get('sk') or m['U'] is not None:gr[id_(m)]=[m]
            else:gr.setdefault((m['mat'],m['col'],m.get('alt') is not None),[]).append(m)
        for g in gr.values():
            VV=[];FF=[];WW=[];UU=[];NN=[];AA=[];off=0;SK={}
            for m in g:
                V,F=m['V'],m['F'];n=normali(*(lambda a:(a[0],a[1]))((V,F)))
                # normali continue anche sulle cuciture dei modelli
                k=np.round(V/2e-5).astype(np.int64);_,inv=np.unique(k,axis=0,return_inverse=True);inv=inv.ravel()
                if m['U'] is not None:
                    a=np.zeros((inv.max()+1,3));np.add.at(a,inv,n);n=a[inv];n/=np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
                if m['mat']=='viso':
                    c=N['C_Head']+np.array([0,.085*o['testa'],.02]);r=(V-c)/np.array([1,1.18,1]);r/=np.linalg.norm(r,axis=1)[:,None];h=np.array([q.get('C_Head',0) for q in m['w']])[:,None]*ss(N['C_Head'][2]+.01,N['C_Head'][2]-.05,V[:,2])[:,None]*.62;n=n*(1-h)+r*h;n/=np.linalg.norm(n,axis=1)[:,None]
                if m['mat']=='capelli':
                    c=N['C_Head']+np.array([0,.07,.0]);r=V-c;r/=np.linalg.norm(r,axis=1)[:,None]+1e-9;n=n*.45+r*.55;n/=np.linalg.norm(n,axis=1)[:,None]
                if m['U'] is not None:
                    U=m['U'];key={};nV=[];nF=[]
                    for t,u in zip(F,U):
                        r=[]
                        for i,q in zip(t,u):
                            kk=(int(i),round(float(q[0]),5),round(float(q[1]),5))
                            if kk not in key:key[kk]=len(nV);nV.append(kk)
                            r.append(key[kk])
                        nF.append(r)
                    ii=np.array([q[0] for q in nV]);U=np.array([q[1:] for q in nV]);V=V[ii];n=n[ii];w=[m['w'][i] for i in ii];F=np.array(nF);al=m['alt'][ii] if m.get('alt') is not None else None
                    for kn,q in (m.get('sk') or {}).items():SK[kn]=q[ii]
                else:U=np.zeros((len(V),2));w=m['w'];al=m.get('alt')
                VV.append(V);FF.append(F+off);WW+=w;UU.append(U);NN.append(n);AA.append(al if al is not None else np.zeros(len(V)));off+=len(V)
            V=np.concatenate(VV);F=np.concatenate(FF);U=np.concatenate(UU);n=np.concatenate(NN);A=np.concatenate(AA);S=np.zeros((len(V),4),np.uint8);Wt=np.zeros((len(V),4),np.uint8)
            for i,q in enumerate(WW):
                t=sorted(q.items(),key=lambda x:-x[1])[:4];z=sum(x[1] for x in t);r=[int(round(x[1]/z*255)) for x in t];r[0]+=255-sum(r)
                for j,(b,_) in enumerate(t):S[i,j]=ix[b];Wt[i,j]=r[j]
            m=g[0];e=dict(mat=m['mat'],col=m['col'],n=len(V),i=int(F.size),tx=m.get('tx'),p=put(V.astype('<f4')),nn=put((np.c_[n,np.zeros(len(n))]*127).astype(np.int8)),s=put(S),w=put(Wt),f=put(F.astype('<u2' if len(V)<65536 else '<u4')))
            if m['U'] is not None:e['u']=put(U.astype('<f4'))
            if m.get('alt') is not None:e['a']=put(A.astype('<f4'))
            if SK:e['sk']={k:put(v.astype('<f4')) for k,v in SK.items()}
            H['mesh'].append(e)
        j=json.dumps(H,separators=(',',':')).encode();j+=b' '*((-len(j))%4);d=struct.pack('<I',len(j))+j+bytes(B);open(f'{OUT}/{id}.bin','wb').write(gzip.compress(d,9))
        print(id,'tri',sum(e['i'] for e in H['mesh'])//3,'KB',os.path.getsize(f'{OUT}/{id}.bin')//1024,'alto',round(H['alto'],2),'ossa',len(L))
    def pelle(s,vista):
        """solo la pelle che si vede: sotto i vestiti non c'e' corpo"""
        b=s.pU;F=s.F;c=s.V[F].mean(1);W=[s.dom(s.pw[t[0]]) for t in F];ok=np.array([bool(vista(p,q)) for p,q in zip(c,W)])
        u,inv=np.unique(F[ok],return_inverse=True);s.add('pelle',s.o['pelle'],s.V[u],inv.reshape(-1,3),[s.pw[i] for i in u],b['U'][ok],tx=b['im'])
def id_(m):return id(m)
tri=lambda x:abs((x%1)-.5)*2
DISEGNO={'zig':lambda z,x,f:float(ss(.30,.42,tri((z+3.2*abs(((x/9)%2)-1)*2)/8.2))),
'carro':lambda z,x,f:float(ss(.26,.34,tri(z/15+(.5 if abs(x)<9 else 0)))*(ss(1.6,2.6,abs(abs(x)-9)))) if not .30<f<.44 else float(ss(.2,.3,tri(z/6))*.6),
'cerchi':lambda z,x,f:float(ss(.28,.40,tri(math.hypot(x,z-(L_*.74))/7.0))) if f>.52 else float(ss(.28,.40,tri(math.hypot(x,z-L_*.13)/7.0))) if f<.3 else .55,
'onde':lambda z,x,f:float(ss(.30,.45,tri((z+2.4*math.sin(x/5.5))/7.5))),
'punti':lambda z,x,f:float(1-ss(1.5,2.1,math.hypot((x+(3.5 if int(z//7)%2 else 0))%7-3.5,z%7-3.5))),
'liscia':lambda z,x,f:1.0 if not .52<f<.86 else float(ss(.2,.4,tri(z/5)))*.35+.65}
L_=235.
SCARPE={'sneaker':dict(suola=.026,disegno='zig',alto=.086,lacci=1,bordo=.0035,punta=.014,punta_h=.046,gonfio=.009,linguetta=.016,toppe=[(19.5,25.2,.36,.64,'punta','cuoio'),(5,21,-.09,.09,'tallone','cuoio'),(12,22,.20,.31,'fascia','cuoio'),(12,22,.69,.80,'fascia','cuoio')]),
'stivaletto':dict(suola=.030,disegno='carro',alto=.185,lacci=1,bordo=.004,punta=.012,punta_h=.052,gonfio=.010,solco=.006,largoG=.013,toppe=[(19.5,25.2,.36,.64,'punta','cuoio')]),
'pantofola':dict(suola=.018,disegno='punti',alto=.060,scollo=.9,bordo=.006,punta=.016,punta_h=.056,gonfio=.010,pelo=1,tondo=2.9,solco=.002,arco=.001),
'ballerina':dict(suola=.009,disegno='liscia',alto=.052,scollo=1.35,punta=.010,punta_h=.034,gonfio=.003,arco=.006,solco=.0012),
'mocassino':dict(suola=.016,disegno='onde',alto=.062,scollo=.7,punta=.012,punta_h=.040,gonfio=.005,arco=.005,solco=.002),
'sandalo':dict(suola=.022,disegno='cerchi',aperta=1,alto=0,bordo=.004,punta=.010,fasce=[(.68,.80,.6),(.44,.55,-.5)]),
'ciabatta':dict(suola=.020,disegno='onde',aperta=1,alto=0,bordo=.006,punta=.012,fasce=[(.50,.80,.4)])}
DONNA=dict(gamba=1.05,braccio=1.03,busto=1.03,spalle=1.02,bacino=1.04,vita=1.02,collo=1.05,grosso=1.03,mani=1.0,piedi=1.0,testa=.93,petto=.55,volto='female',pelle='#ffffff')
UOMO=dict(gamba=1.14,braccio=1.12,busto=1.14,spalle=1.20,bacino=1.02,vita=1.16,collo=1.10,collog=1.22,grosso=1.13,arti=1.04,mani=1.14,piedi=1.14,testa=.97,petto=.12,volto='maleface',pelle='#ffffff')
def pantaloni(s,col,mat='denim',taglio=.011,fondo=.058,lung=None,seme=2):
    N=s.N;vita=N['C_Hips'][1]+.075;ca=N['L_Foot'][1]+(-.004 if lung is None else lung);kn=N['L_LowerLeg'][1]
    def forma(V,w):
        V=V.copy();hy=N['C_Hips'][1];g_=s.o['grosso'];cz0=N['C_Hips'][2]
        for i in range(len(V)):
            x,y,z=V[i]
            if z<cz0 and hy-.17<y and abs(x)<.15:lim=cz0-np.interp(y,[hy-.17,hy-.08,hy+.02,hy+.09],[.058,.068,.080,.086])*g_*(1-.30*(abs(x)/.15)**2);V[i,2]=max(z,lim)
        for q in ('LR' if fondo else ''):
            a,b=N[q+'_LowerLeg'],N[q+'_Foot']
            for i,d in enumerate(w):
                g=d.get(q+'_LowerLeg',0)+d.get(q+'_Foot',0)+d.get(q+'_UpperLeg',0)
                if g<.02:continue
                u=N[q+'_UpperLeg'];y=V[i,1]
                if y>a[1]:
                    t=(y-a[1])/(u[1]-a[1])
                    if t>.62:continue
                    cx=lerp(a[0],u[0],t);cz=lerp(a[2],u[2],t);x,z=V[i,0]-cx,V[i,2]-cz;r=math.hypot(x,z)+1e-6;R=lerp(fondo*1.10,fondo*1.30,t)*s.o['grosso'];k=lerp(1,max(r,R)/r if t>.12 else lerp(R,max(r,R),t/.12)/r,min(1,g)*(1-float(ss(.30,.62,t))));V[i,0]=cx+x*k;V[i,2]=cz+z*k;continue
                t=np.clip((a[1]-V[i,1])/(a[1]-b[1]),0,1);cx=lerp(a[0],b[0],t);cz=lerp(a[2]+.004,b[2]+.006,t);x,z=V[i,0]-cx,V[i,2]-cz;r=math.hypot(x,z)+1e-6;R=fondo*s.o['grosso']*lerp(1.10,1,t);k=lerp(1,R/r,min(1,g));V[i,0]=cx+x*k;V[i,2]=cz+z*k
        return liscia(V,s.Gt,3,.5)
    s.capo(lambda p,b:p[1]<vita and p[1]>ca and ('Leg' in b or b in('C_Hips','C_Spine') or 'Foot' in b) and 'Arm' not in b,lambda p,b:taglio*(1.0 if p[1]<N['C_Hips'][1] else .75),5,mat,col,1,(.0016,34),.004,seme,forma)
    s.fine_pant=ca
def maglia(s,col,mat='felpa',largo=.018,manica='lunga',orlo_y=-.02,collo=.012,seme=3,cap=False,polso=True,sotto=0):
    N=s.N;hem=N['C_Hips'][1]+orlo_y;xs=abs(N['L_LowerArm'][0]) if manica=='corta' else abs(N['L_Hand'][0])-.012;xs=lerp(abs(N['L_UpperArm'][0]),xs,.62) if manica=='corta' else xs
    ny=N['C_Neck'][1]+collo
    def tieni(p,b):
        if 'Leg' in b:return p[1]>hem
        if p[1]<hem and abs(p[0])<.25:return False
        if abs(p[0])>xs:return False
        if sotto and (abs(p[0])>sotto*lerp(.80,1,float(ss(N['C_Spine'][1]+.05,N['C_UpperChest'][1],p[1]))) or p[2]>N['C_UpperChest'][2]+.01 and p[1]<ny-.05):return False
        k=ny-.022*float(ss(N['C_Neck'][2]+.02,N['C_Neck'][2]-.05,p[2]));return not(p[1]>k and abs(p[0])<.085)
    def off(p,b):
        d=largo
        if 'LowerArm' in b:d=largo*lerp(.95,.55 if manica=='lunga' and polso else 1,float(ss(abs(N['L_LowerArm'][0]),xs,abs(p[0]))))
        d*=1-.65*float(ss(N['C_UpperChest'][1]+.09,ny,p[1]))*(abs(p[0])<.12)
        return d
    def forma(V,w):
        # il davanti scende dritto dal petto: la stoffa non segue ogni curva
        V=V.copy();y1=N['C_UpperChest'][1];zf=min(V[np.abs(V[:,0])<.1][:,2]);t=(np.abs(V[:,0])<.17)&(V[:,1]<y1)
        V=s.disteso(V,w,.92,largo+.004)
        x=np.abs(V[:,0]);m=(V[:,1]<y1-.05)&(x<.24);la=np.array([lerp(.150*s.o['spalle'],.152*s.o['bacino']+.01,float(ss(y1,hem,y))) for y in V[:,1]]);m=m&(not sotto);V[m,0]*=(1+.35*np.clip(la[m]/np.maximum(x[m],.03)-1,0,.35)*ss(.05,.12,x[m]));return V
    V,F,w=s.capo(tieni,off,9,mat,col,1,(.0024,24),.0045,seme,forma)
    return dict(hem=hem,xs=xs,ny=ny,V=V)
def costa(s,g,col,mat='costina',polsi=True):
    """orli a coste: fondo e polsi"""
    V=g['V'];N=s.N
    def anello(sel,ax,r):
        P=V[sel];c=P.mean(0);A=sorted(P,key=lambda p:math.atan2(*( (p[2]-c[2],p[0]-c[0]) if ax==1 else (p[2]-c[2],p[1]-c[1]))));A=np.array(A);k=36;Q=np.array([A[int(i*len(A)/k):max(int(i*len(A)/k)+1,int((i+1)*len(A)/k))].mean(0) for i in range(k)]);Q=(np.roll(Q,1,0)+2*Q+np.roll(Q,-1,0))/4;return Q
    y=V[:,1];Q=anello((y<g['hem']+.012)&(np.abs(V[:,0])<.26),1,0);c=Q.mean(0)
    def banda(Q,dirz,h,rest=.94):
        c=Q.mean(0);k=len(Q);R=[];L=5
        for j in range(L+1):
            t=j/L;e=.0035*math.sin(t*math.pi);sc=lerp(1,rest,math.sin(t*math.pi/2));P=c+(Q-c)*sc;P=P+dirz*h*(t-.12);d=P-P.mean(0);d/=np.linalg.norm(d,axis=1)[:,None];R.append(P+d*e)
        X=np.concatenate(R);F=[]
        for j in range(L):
            for i in range(k):a,b=j*k+i,j*k+(i+1)%k;F+=[[a,b,a+k],[b,b+k,a+k]]
        F=np.array(F);d=X-np.tile(c,(len(X),1));
        if (normali(X,F)*d).sum()<0:F=F[:,::-1]
        X,F,w=orlo(X,F,[None]*len(X),.004);s.add(mat,col,X,F,s.pesa(X))
    banda(Q,np.array([0,-1,0]),.045)
    if polsi:
        for l in(1,-1):
            x=V[:,0]*l;Q=anello(x>g['xs']-.010,0,0);banda(Q,np.array([l,0,0]),.038,.90)
def cappuccio(s,col,mat='felpa'):
    N=s.N;c=N['C_Neck']+np.array([0,.012,.03]);V=[];n,m=30,10;g=s.o['grosso']
    for j in range(m+1):
        v=j/m
        for i in range(n+1):
            a=lerp(-2.45,2.45,i/n);b=math.cos(a/2.45*math.pi/2);r=lerp(.062,.094,math.sin(v*math.pi/2))*g+.018*b*v;y=.016+.030*math.sin(v*math.pi)*(.4+.6*b)-.085*v*v*b-.028*v*(1-b)-.045*(1-b)**2;V.append(c+np.array([math.sin(a)*r*1.08,y,math.cos(a)*r*1.0+.028*v*b-.01]))
    F=[]
    for j in range(m):
        for i in range(n):x=j*(n+1)+i;F+=[[x,x+1,x+n+1],[x+1,x+n+2,x+n+1]]
    V=np.array(V);F=np.array(F)
    if (normali(V,F)[:,1]).mean()<0:F=F[:,::-1]
    V+=pieghe(V,normali(V,F),.003,30,9);V,F,w=orlo(V,F,[None]*len(V),.006);s.add(mat,col,V,F,[{'C_UpperChest':.72,'C_Neck':.28}]*len(V))
    for l in(-1,1):s.tubo('laccio','#f3ede2',[c+np.array([l*(.036+.004*t),-.045-.13*t,-.098*g-.020*math.sin(t*1.5)]) for t in np.linspace(0,1,9)],.0024,w={'C_UpperChest':1},k=6)
def colletto(s,g,col,mat='costina',r=.056,h=.013):
    N=s.N;c=N['C_Neck']+np.array([0,.002,.004]);k=s.o['grosso']*lerp(1,s.o.get('collog',1),.6);P=[c+np.array([math.sin(a)*r*k,.006+.018*math.cos(a),math.cos(a)*r*.98*k]) for a in np.linspace(0,2*math.pi,41)[:-1]];s.tubo(mat,col,P,h/2,k=8,chiuso=True,piatto=1.5,w={'C_UpperChest':.6,'C_Neck':.4})
via_long=None
def anelli(F):
    """i bordi aperti, uno per uno, in fila"""
    nx={a:b for a,b in bordi(F)};R=[]
    while nx:
        a=next(iter(nx));L=[a];b=nx.pop(a)
        while b in nx and b!=L[0]:L.append(b);b=nx.pop(b)
        if b!=L[0]:L.append(b)
        if len(L)>5:R.append(L)
    return R
def giacca(s,col,oro,mat='tela',manica='corta',giu=.0,apri=.030,largo=.026,fod='#8a3a22',seme=11):
    """la giacca del Viaggiatore: aperta davanti, collo alto, filo d'oro su tutti i bordi"""
    N=s.N;hem=N['C_Hips'][1]+giu;xe=abs(N['L_LowerArm'][0]);xu=abs(N['L_UpperArm'][0]);xs=lerp(xu,xe,.80) if manica=='corta' else abs(N['L_Hand'][0])-.03;ny=N['C_Neck'][1]+.004;zc=N['C_UpperChest'][2];y1=N['C_UpperChest'][1]
    def ap(y):return apri*lerp(1.25,1.0,float(ss(hem,y1,y)))+.020*float(ss(hem+.16,hem,y))+.012*float(ss(y1,ny,y))
    def tieni(p,b):
        if 'Leg' in b:return p[1]>hem
        if p[1]<hem and abs(p[0])<.25 or abs(p[0])>xs:return False
        if p[2]<zc and abs(p[0])<ap(p[1]):return False
        return not(p[1]>ny-.020*float(ss(N['C_Neck'][2]+.02,N['C_Neck'][2]-.05,p[2])) and abs(p[0])<.088)
    def forma(V,w):
        V=s.disteso(V,w,.92,largo+.005);B=(V[:,2]<zc)&(V[:,1]<ny)
        for i in np.where(B&(np.abs(V[:,0])<.075))[0]:
            a=ap(V[i,1]);x=abs(V[i,0])
            if x<a+.022:V[i,0]=np.sign(V[i,0])*lerp(a,x,float(ss(a-.004,a+.022,x)))
        # svasa appena sul fondo
        t=ss(hem+.17,hem,V[:,1])*(np.abs(V[:,0])<.26);c=N['C_Hips'];V[:,0]+=(V[:,0]-c[0])*t*.10;V[:,2]+=(V[:,2]-c[2])*t*.14;return V
    def off(p,b):
        d=largo
        if 'UpperArm' in b:d=largo*lerp(.62,1.0,float(ss(xu,xs,abs(p[0]))))
        if 'LowerArm' in b:d=largo*lerp(.8,1.15,float(ss(xe,xs,abs(p[0]))))
        return d*(1-.5*float(ss(y1+.08,ny,p[1]))*(abs(p[0])<.12))
    n0=len(s.M);V,F,w=s.capo(tieni,off,7,mat,col,1,(.0026,22),.005,seme,forma)
    # i bordi, prima dell'orlo: si ritrovano nella stoffa gia' cucita
    m=s.M[-1];cV,cF,cw=s.cV,s.cF,s.cw
    s.ultimo=dict(hem=hem,xs=xs,ny=ny,V=V,ap=ap)
    for L in s.prima:
        P=s.primaV[L];
        for _ in range(3):P=(np.roll(P,1,0)+2*P+np.roll(P,-1,0))/4
        s.tubo('oro',oro,P,.0026,k=6,chiuso=True)
    # collo alto, aperto davanti
    k=s.o['grosso']*lerp(1,s.o.get('collog',1),.7);c=N['C_Neck']+np.array([0,-.012,.006]);n,q=40,8;V=[]
    for j_ in range(q+1):
        v=j_/q
        for i_ in range(n+1):
            a=lerp(-2.52,2.52,i_/n);f=abs(a)/2.52;r=lerp(.066,.079,v**1.4)*k;h=.056*v*lerp(1.05,.86,f**3);av=float(ss(.55,1,f));V.append(c+np.array([math.sin(a)*r*(1.06+.05*v*av),h-.020*av*(1-v)*1.0+.006*math.sin(f*3),math.cos(a)*r*1.0-.012*av*v]))
    F=np.array([t for j_ in range(q) for i_ in range(n) for x in [j_*(n+1)+i_] for t in ([x,x+1,x+n+1],[x+1,x+n+2,x+n+1])]);V=np.array(V)
    if (normali(V,F)*(V-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    b=[{'C_UpperChest':.62,'C_Neck':.38}];cima=[V[q*(n+1)+i_] for i_ in range(n+1)];lato=[V[j_*(n+1)] for j_ in range(q+1)]+cima+[V[j_*(n+1)+n] for j_ in range(q,-1,-1)];V2,F2,w2=orlo(V,F,b*len(V),.005);s.add(mat,col,V2,F2,w2);s.tubo('oro',oro,lato,.0026,k=6,w=b[0])
    return s.ultimo
def spilla(s,p,r,pietra='#35c6b8',w=None,n=np.array([0,0,-1.])):
    """la rosa dei venti: cerchio d'oro, raggi e pietra"""
    up=np.array([0,1.,0]);x=np.cross(up,n);x/=np.linalg.norm(x);up=np.cross(n,x);P=lambda a,q,h=0:p+(x*math.cos(a)+up*math.sin(a))*q+n*h
    s.tubo('oro','#d9a441',[P(a,r) for a in np.linspace(0,6.2832,29)[:-1]],r*.15,k=7,chiuso=True,w=w)
    for i in range(8):a=i*math.pi/4;s.tubo('oro','#e6b955',[P(a,r*q,r*.10) for q in(.2,.5,.95 if i%2==0 else .7)],[r*.12,r*.09,r*.02],k=5,w=w)
    V=[];F=[];m=16
    for j_ in range(6):
        for i_ in range(m):q=j_/5*math.pi/2;V.append(P(i_/m*6.2832,r*.36*math.cos(q),r*.10+r*.26*math.sin(q)))
    for j_ in range(5):
        for i_ in range(m):a,b=j_*m+i_,j_*m+(i_+1)%m;F+=[[a,b,a+m],[b,b+m,a+m]]
    V=np.array(V);F=np.array(F)
    if (normali(V,F)@n).mean()<0:F=F[:,::-1]
    s.add('gemma',pietra,V,F,[w]*len(V) if w else s.pesa(V))
def cintura(s,y,col='#5a3324',h=.036,fuori=.017,mat='cuoio',V0=None):
    """fascia di cuoio in vita, con la bussola d'oro"""
    N=s.N;V=V0 if V0 is not None else s.V;m=(np.abs(V[:,1]-y)<.014)&(np.abs(V[:,0])<.25);P=V[m];c=P.mean(0);k=48;Q=[]
    A=np.arctan2(P[:,0]-c[0],-(P[:,2]-c[2]));R=np.hypot(P[:,0]-c[0],P[:,2]-c[2])
    for i in range(k):
        a=-math.pi+2*math.pi*i/k;d=np.abs((A-a+math.pi)%(2*math.pi)-math.pi);Q.append(R[d<.22].max() if (d<.22).any() else np.median(R))
    Q=np.array(Q)
    for _ in range(5):Q=(np.roll(Q,1)+2*Q+np.roll(Q,-1))/4
    X=[];prof=[(-1,-.001),(-1,.004),(-.8,.006),(0,.0068),(.8,.006),(1,.004),(1,-.001)]
    pt=lambda i,t,e:np.array([c[0]+math.sin(-math.pi+2*math.pi*i/k)*(Q[i%k]+fuori+e),y+t*h/2,c[2]-math.cos(-math.pi+2*math.pi*i/k)*(Q[i%k]+fuori+e)])
    for i in range(k):
        for t,e in prof:X.append(pt(i,t,e))
    q=len(prof);F=[]
    for i in range(k):
        for j_ in range(q-1):a,b=i*q+j_,((i+1)%k)*q+j_;F+=[[a,b,a+1],[b,b+1,a+1]]
    X=np.array(X);F=np.array(F)
    if (normali(X,F)*(X-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    s.add(mat,col,X,F,s.pesa(X))
    for t in(-.72,.72):s.tubo('oro','#c9963c',[pt(i,t,.0066) for i in range(k)],.0011,k=4,chiuso=True)
    spilla(s,pt(k//2,0,.011),h*.60,w={'C_Hips':.5,'C_Spine':.5})
def catena(s,a,b,giu,n=17):
    s.tubo('oro','#d9a441',[a+(b-a)*t+np.array([0,-giu*4*t*(1-t),-.004]) for t in np.linspace(0,1,n)],.0012,k=5,w={'C_UpperChest':1})
def gonna(s,y0,lung,col,mat='tela',pieghe_=0,largo=.10,oro=None,w0=.012,V0=None,seme=5):
    """dalla vita in giu'; segue le cosce. Sotto c'e' sempre un pantaloncino"""
    N=s.N;P=s.V[(np.abs(s.V[:,1]-y0)<.014)&(np.abs(s.V[:,0])<.24)];c=P.mean(0);hz=N['C_Hips'];hb=s.V[(np.abs(s.V[:,1]-hz[1]+.03)<.02)&(np.abs(s.V[:,0])<.24)];cb=hb.mean(0);n=144;m=26
    rag=lambda P,c:((P[:,0].max()-P[:,0].min())/2,(P[:,2].max()-P[:,2].min())/2);a0,b0=rag(P,c);a1,b1=rag(hb,cb);yh=hz[1]-.03;V=[];W=[]
    for j in range(m+1):
        t=j/m;y=y0-lung*t;u=float(ss(y0,yh,y));q=max(0,(yh-y)/max(.01,lung-(y0-yh)));A=lerp(a0,a1,u)+w0+largo*q**.85;B=lerp(b0,b1,u)+w0+largo*.92*q**.85;C=lerp(c,cb,u)
        for i in range(n):
            a=2*math.pi*i/n;e=0
            if pieghe_:k=(a/(2*math.pi)*pieghe_)%1;e=(.010+.012*q)*(ss(0,.78,k)-ss(.80,1,k)-.5)*float(ss(.02,.25,t))*2
            else:e=.007*q*math.sin(a*7+1)+.005*q*math.sin(a*11+3*t)
            V.append([C[0]+math.sin(a)*(A+e),y+.004*math.sin(a*5)*q,C[2]+math.cos(a)*(B+e)]);g=float(ss(yh+.02,yh-.16,y))*.80;l=float(ss(-.55,.55,math.sin(a)*(1 if N['L_UpperLeg'][0]>0 else -1)));W.append({'C_Hips':1-g,'L_UpperLeg':g*l,'R_UpperLeg':g*(1-l)})
    F=[]
    for j in range(m):
        for i in range(n):a,b=j*n+i,j*n+(i+1)%n;F+=[[a,b,a+n],[b,b+n,a+n]]
    V=np.array(V);F=np.array(F)
    if (normali(V,F)*(V-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    fo=V[m*n:].copy();V,F,W=orlo(V,F,W,.004);s.add(mat,col,V,F,W)
    if oro:fw=W[m*n:(m+1)*n];s.tubo('oro',oro,fo+[0,.012,0],.0022,k=5,chiuso=True,w=[q for q in fw for _ in range(5)])
    pantaloni(s,'#23252e','maglia',taglio=.005,fondo=0,lung=N['C_Hips'][1]-lung*.72-(N['C_Hips'][1]-y0)-N['L_Foot'][1],seme=8);s.fine_pant=N['C_Hips'][1]-lung*.62
def calze(s,col,alto,mat='maglia'):
    N=s.N;yb=s.V[:,1].min()+.05;s.capo(lambda p,b:p[1]<alto and p[1]>yb and('Leg' in b or 'Foot' in b),lambda p,b:.0028,2,mat,col,1,(.0004,60),.0025);s.calza=alto
def cravatta(s,g,col,oro=None):
    N=s.N;v=g['V'];z=lambda y:v[(np.abs(v[:,0])<.022)&(np.abs(v[:,1]-y)<.02)][:,2].min()-.006;y0=g['ny']-.012;V=[];F=[];P=[(0,.011),(.020,.015),(.028,.010),(.10,.017),(.21,.024),(.245,.0)]
    for d,l in P:
        for x in(-1,-.3,.3,1):V.append([x*l,y0-d,z(y0-d)-(.006 if d<.03 else .002)-.003*(1-x*x)])
    for i in range(len(P)-1):
        for j in range(3):a=i*4+j;F+=[[a,a+1,a+4],[a+1,a+5,a+4]]
    V=np.array(V);F=np.array(F)
    if normali(V,F)[:,2].mean()>0:F=F[:,::-1]
    V,F,w=suddividi(V,F,[{'C_UpperChest':1}]*len(V),2);V,F,w=orlo(V,F,w,.004);s.add('tela',col,V,F,s.pesa(V))
VISO_LEI=dict(volto='female',occhi='#3fb8b0',chioma='#7d3a78')
def pantaloncini(s,col,mat='denim'):pantaloni(s,col,mat,taglio=.016,fondo=0,lung=s.N['L_LowerLeg'][1]+.13-s.N['L_Foot'][1])
def base(o,capelli):s=Persona(dict(o,capelli=capelli));s.testa();return s
AERA_=dict(DONNA,volto='female',occhi='#3fb8b0',chioma='#7d3a78');LUNGHI=[('h_long',dict(molle=1))]
def sorella(casa=0):
    s=Persona(dict(DONNA,**VISO_LEI,capelli=[('h_long',dict(molle=1))]));s.testa()
    pantaloni(s,'#34384c','denim',taglio=.008,fondo=.050);g=maglia(s,'#f3ead8',manica='corta',mat='maglia',largo=.013,orlo_y=.03,sotto=.088);colletto(s,g,'#f3ead8',h=.022)
    c=s.N['C_UpperChest'];q=giacca(s,'#1f6f78','#d9a441',giu=.085,manica='corta',apri=.034);cintura(s,s.N['C_Hips'][1]+.070,V0=g['V'],fuori=.004)
    f=lambda x,y:np.array([x,y,g['V'][(np.abs(g['V'][:,0]-x)<.02)&(np.abs(g['V'][:,1]-y)<.02)][:,2].min()-.010]);spilla(s,f(0,g['ny']-.040),.013,w={'C_UpperChest':1});return s,g
def finisci(s,g,id,scarpa,c):
    N=s.N;T=SCARPE[scarpa];ap=T.get('aperta');s.scarpa(scarpa,c);ah=N['L_Foot'][1];y0=s.V[:,1].min();s.o['_alza']=T['suola']+.0012
    s.pelle(lambda p,b:(('Hand' in b or b[-1] in '123' or 'Arm' in b) and abs(p[0])>g['xs']-.035) or ((b in('C_Neck','C_Head','C_UpperChest') or 'Shoulder' in b) and p[1]>g['ny']-.045 and abs(p[0])<.11) or (('Leg' in b or 'Foot' in b or 'Toe' in b) and p[1]<s.fine_pant+.03 and p[1]>getattr(s,'calza',-9)-.02 and (ap or p[1]>y0+min(.045,T['alto']*.6))))
    s.scrivi(id)
CORTI=('h_corto',dict(molle=1))
STIVALE=dict(tomaia='#5a3126',suola='#2e211c',sotto='#8a5a3c',punta='#4a271e',lacci='#d9a441',mat='cuoio')
def fai(id):
    if id=='aera':s,g=sorella();finisci(s,g,id,'stivaletto',STIVALE)
    if id=='aera_sneaker':s,g=sorella();finisci(s,g,id,'sneaker',dict(tomaia='#f6f1e6',suola='#fbf8f0',sotto='#d98a5a',punta='#ffffff',tallone='#1f6f78',fascia='#1f6f78',lacci='#d9a441',mat='tela'))
    if id=='aera_casa':s,g=sorella();finisci(s,g,id,'pantofola',dict(tomaia='#1f6f78',suola='#f3e6d8',sotto='#d7a982',pelo='#fff6ec',mat='felpa'))
    if id=='aeron':
        s=Persona(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78',capelli=[CORTI]));s.testa();pantaloni(s,'#262b38','tela',fondo=.062);g=maglia(s,'#f3ead8',manica='corta',mat='maglia',largo=.012,orlo_y=.02,sotto=.105);colletto(s,g,'#f3ead8',h=.020)
        giacca(s,'#1c5f6b','#d9a441',giu=.02,manica='corta',apri=.038);cintura(s,s.N['C_Hips'][1]+.035,V0=g['V'],fuori=.004);v=g['V'];spilla(s,np.array([0,g['ny']-.045,v[(np.abs(v[:,0])<.02)&(np.abs(v[:,1]-g['ny']+.045)<.02)][:,2].min()-.010]),.014,w={'C_UpperChest':1})
        finisci(s,g,id,'sneaker',dict(tomaia='#5a3126',suola='#f3ead8',sotto='#c9a27a',punta='#6b3d2e',tallone='#1c5f6b',fascia='#1c5f6b',lacci='#f3ead8',mat='cuoio'))
    if id=='aera_uni':
        s=base(AERA_,LUNGHI);g=maglia(s,'#f6f3ea',mat='maglia',largo=.012,orlo_y=.03,sotto=.088);colletto(s,g,'#f6f3ea',h=.020);cravatta(s,g,'#8a3a22');giacca(s,'#1f4a5c','#d9a441',giu=.03,manica='lunga',apri=.036,largo=.020);gonna(s,s.N['C_Hips'][1]+.075,.44,'#34506a',pieghe_=20,largo=.045,oro='#d9a441');calze(s,'#22303c',s.N['L_LowerLeg'][1]-.07);finisci(s,g,id,'mocassino',dict(tomaia='#4a271e',suola='#241a18',sotto='#7a5236'))
    if id=='aera_estate':
        s=base(AERA_,LUNGHI);g=maglia(s,'#f6ead6',manica='corta',mat='tela',largo=.013,orlo_y=.05);colletto(s,g,'#f6ead6',h=.012);gonna(s,s.N['C_Hips'][1]+.080,.46,'#2f7f8c',largo=.075,oro='#d9a441');cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.026);finisci(s,g,id,'sandalo',dict(tomaia='#8a5232',suola='#c9a27a',sotto='#a06a44',soletta='#c9a27a'))
    if id=='aeron_uni':
        s=base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);pantaloni(s,'#3a4250','tela',fondo=.062);g=maglia(s,'#f6f3ea',mat='maglia',largo=.011,orlo_y=.02,sotto=.105);colletto(s,g,'#f6f3ea',h=.018);cravatta(s,g,'#8a3a22');giacca(s,'#1f4a5c','#d9a441',giu=.0,manica='lunga',apri=.040,largo=.020);finisci(s,g,id,'mocassino',dict(tomaia='#4a271e',suola='#241a18',sotto='#7a5236'))
    if id=='amica':
        s=base(dict(DONNA,volto='fc_rubin',occhi='#c98a3a',chioma='#b5652f',gamba=1.07),[('h_vivi',dict(molle=1))]);pantaloncini(s,'#6f8fb4');g=maglia(s,'#c9483c',manica='corta',mat='maglia',largo=.022,orlo_y=.01);colletto(s,g,'#f6ead6',h=.012);finisci(s,g,id,'sneaker',dict(tomaia='#f6f1e6',suola='#ffffff',sotto='#e2574c',punta='#ffffff',tallone='#d9574a',fascia='#f2b84a',lacci='#ffffff',mat='tela'))
    if id=='studentessa':
        s=base(dict(DONNA,volto='fc_dark',occhi='#7a5ac0',chioma='#2c2a3c',gamba=1.09),[('h_side',dict(molle=1))]);g=maglia(s,'#f1ece2',mat='maglia',largo=.012,orlo_y=.03,sotto=.095);colletto(s,g,'#f1ece2',h=.020);giacca(s,'#5a3550','#cfd2d8',mat='lana',giu=-.02,manica='lunga',apri=.040,largo=.022);gonna(s,s.N['C_Hips'][1]+.075,.47,'#2c2f3a',largo=.05);calze(s,'#1d1f28',s.N['L_LowerLeg'][1]-.05);finisci(s,g,id,'stivaletto',dict(tomaia='#26242c',suola='#17161a',sotto='#2c2a30',punta='#1f1d24',lacci='#cfd2d8',mat='cuoio'))
    if id=='madre':
        s=Persona(dict(DONNA,volto='fc_shibu',testa=.90,bacino=1.10,vita=1.10,spalle=1.05,busto=1.05,occhi='#5a9a86',chioma='#5c2f56',capelli=[('h_bob',dict(molle=1))]));s.testa();pantaloni(s,'#4a3b3a','tela',fondo=.062,taglio=.012);g=maglia(s,'#f1e6d2',mat='maglia',largo=.013,orlo_y=.02,sotto=.110);colletto(s,g,'#f1e6d2',h=.024)
        giacca(s,'#8c4038','#d9a441',mat='lana',giu=-.05,manica='lunga',apri=.045,largo=.024);cintura(s,s.N['C_Hips'][1]+.055,V0=g['V'],fuori=.004,h=.026);finisci(s,g,id,'mocassino',dict(tomaia='#7a4a30',suola='#3a2a22',sotto='#8a6242'))
for c in CHI:fai(c)
