# La sartoria: corpi, volti, capelli, vestiti e scarpe. Gira in Blender (bpy) e scrive pub/p/ID.bin
# uso: python persone.py CARTELLA_MODELLI USCITA id...
import bpy,bmesh,sys,math,json,struct,os,gzip
import numpy as np
from mathutils.kdtree import KDTree
from mathutils.bvhtree import BVHTree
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
def albero(V,F):return BVHTree.FromPolygons([tuple(p) for p in V],[tuple(int(i) for i in f) for f in F])
def dista(T,p,R=.04):
    a=T.find_nearest(tuple(p),R)
    if a[0] is None:return None
    q=np.array(a[0]);n=np.array(a[1]);return float((np.asarray(p)-q)@n),q,n,a[2]
def sposta(V,T,m,fuori=1,R=.03,ok=None):
    """nessuno strato attraversa l'altro: fuori=1 lo porta sopra, -1 sotto la superficie T"""
    V=V.copy();c=0
    for i in range(len(V)):
        if ok is not None and not ok[i]:continue
        for _ in range(2):
            d=dista(T,V[i],R)
            if d is None:break
            k=d[0]*fuori
            if k>=m:break
            V[i]+=d[2]*fuori*(m-k);c+=1
    return V,c
def taglia(V,F,f,c,sopra=True):
    """taglia la maglia lungo la linea f=c: bordi puliti, non a scalini"""
    g=(f-c) if sopra else (c-f);P=[tuple(x) for x in V];A=list(f);E={};G=[]
    def m(a,b):
        k=(min(a,b),max(a,b))
        if k not in E:t=g[k[0]]/(g[k[0]]-g[k[1]]);E[k]=len(P);P.append(tuple(np.array(V[k[0]])*(1-t)+np.array(V[k[1]])*t));A.append(f[k[0]]*(1-t)+f[k[1]]*t)
        return E[k]
    for t in F:
        s_=[g[i]>0 for i in t]
        if all(s_):G.append(list(t))
        elif any(s_):
            q=[]
            for j in range(3):
                a,b=t[j],t[(j+1)%3]
                if g[a]>0:q.append(a)
                if (g[a]>0)!=(g[b]>0):q.append(m(a,b))
            G+=[[q[0],q[j],q[j+1]] for j in range(1,len(q)-1)]
    return np.array(P),np.array(G,int).reshape(-1,3),np.array(A),[(v) for v in E.values()]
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
# chi mostra il piede: sandali, calze, scalzi
CORRE='';PIANI=set('aera_casa madre_ciabatte aeron_ciabatte aera_pigiama madre_pigiama aeron_pigiama aera_spiaggia madre_spiaggia aeron_spiaggia aera_estate madre_estate g_f2 g_f6 g_m5 g_sc g_uc g_gl g_mk'.split())
# anche dentro le scarpe da ginnastica il piede sta piatto: basse e slanciate, non a zoccolo
PIANI|=set('aera_notte g_pa g_pb g_pc g_pd aera_corazza madre_corazza g_gq aera_calcio aera_plateau aera_loafer madre_plateau madre_loafer g_gr g_gs g_gt aera_cinghie madre_cinghie g_gw aera_blocco madre_blocco g_gu aera_zoccoli madre_zoccoli aera_sabot madre_sabot aera_baggy madre_baggy aeron_baggy aera_largo2 aeron_largo2 aera_skate aeron_skate g_ha g_hb g_hm g_hn aera_campana madre_campana aeron_campana aera_balletto madre_balletto aera_capri madre_capri aera_retro madre_retro aeron_retro aera_ginnica madre_ginnica g_gj g_gk g_gm g_mn aera_jorts madre_jorts aeron_jorts aera_gonnina g_gn g_go g_mo'.split())
PIANI|=set('g_z2 g_z3 g_z5 g_z6 g_za g_ya g_yb aera_moto aera_neve aera_altissima madre_moto madre_gattina madre_calza '.split()+['g_i'+c for c in'abcdefghijklmnopqrstuvwx']+['g_j'+c for c in'abcdef'])
PIANI|=set('aera_alta aera_derby aera_trail aera_terrazza aera_slip madre_derby madre_trail madre_terrazza aeron_alta aeron_derby aeron_trail aeron_terrazza aeron_slip g_m6 g_sd aera_parigine aera_anfibi madre_anfibi aeron_anfibi g_gd g_gf g_mh aera_imbuto aera_midi aeron aeron_imbuto g_f1 g_f7 g_fa g_fb g_m9 g_ud madre_imbuto madre_midi aeron_college g_gh g_mi g_ue madre_leggings g_b1 g_b2 g_b3 g_b4 g_m6 aera_felpa aera_sport aeron_cargo aeron_sport g_f4 g_fc g_m1 g_m8 aera_sneaker aera_strati aeron_largo amica g_f9 g_m2 g_m7 aera_ciabatte aera_leggings aeron_corsa g_ga g_mj'.split())
class Persona:
    def __init__(s,o):
        global PAR
        s.o=o;R,J,PAR=carica('female');s.J=J;s.N=scheletro(J,o);s.M=[];s.sup=[];s.R=R;s.molle=[]
        b=R['F00_002_02_Body_00_SKIN'];V,F,w=compatta(b['V'],b['F'],pesi(b['w'],PAR));s.pw=w;s.pU=b
        s.V=s.gambe(warp(V,w,J,s.N,o),w);s.F=F;s.u,inv=np.unique(b['F'],return_inverse=True)
        s.piatto(o.get('petto',.8));s.solleva(o.get('tacco',0));s.spiana() if CORRE in PIANI else None
        # copia saldata per cucire
        s.cV,s.cF,s.cw,_=salda(s.V,s.F,s.pw,2e-4);s.kd=KDTree(len(s.cV));[s.kd.insert(p,i) for i,p in enumerate(s.cV)];s.kd.balance();s.uscite=np.zeros(len(s.V),bool)
        s.asse={}
        for q in 'LR':
            for k,c in LUNGO.items():s.asse[q+'_'+k]=(s.N[q+'_'+k],s.N[q+'_'+c])
        s.suola=s.o.get('_alza',0)
    def spiana(s):
        """piede nudo, in calze o nel sandalo: tallone e avampiede alla stessa altezza, appena un arco in mezzo"""
        K=([.33,.42,.50,.58,.68,.78,1],[0,.0050,.0120,.0175,.0215,.0232,.0232])
        for q in 'LR':
            k=np.array([d.get(q+'_Foot',0)+d.get(q+'_ToeBase',0) for d in s.pw]);an=s.N[q+'_Foot'];g=(k>.45)&(s.V[:,1]<an[1]+.01);z1,z0=s.V[g][:,2].max(),s.V[g][:,2].min()
            s.V[:,1]+=np.interp((z1-s.V[:,2])/(z1-z0),*K)*np.clip(k*1.15,0,1)
            for b in list(s.N):
                if b.startswith(q+'_Toe'):s.N[b]=np.array(s.N[b],float)+[0,float(np.interp((z1-s.N[b][2])/(z1-z0),*K)),0]
    def solleva(s,h):
        """piede da tacco: la caviglia resta, la pianta scende verso la punta"""
        if not h:return
        # il piede inclinato copre meno terreno: l'avampiede si accorcia, se no col tacco risulta troppo lungo
        kz=s.o['_corto']=max(.77,1-2.7*h)
        for q in 'LR':
            az=s.N[q+'_Foot'][2];k=np.array([d.get(q+'_Foot',0)+d.get(q+'_ToeBase',0) for d in s.pw]);z=s.V[:,2];s.V[:,2]=np.where(z<az,z+(az-z)*(1-kz)*np.clip(k*1.15,0,1),z)
            for b in list(s.N):
                if b.startswith(q+'_Toe'):n_=np.array(s.N[b],float);n_[2]=az-(az-n_[2])*kz;s.N[b]=n_
            k=np.array([d.get(q+'_Foot',0)+d.get(q+'_ToeBase',0) for d in s.pw]);an=s.N[q+'_Foot'];g=(k>.45)&(s.V[:,1]<an[1]+.01);z1,z0=s.V[g][:,2].max(),s.V[g][:,2].min();f=(z1-s.V[:,2])/(z1-z0)
            s.V[:,1]-=h*ss(.18,.62,f)*np.clip(k*1.15,0,1)
            for b in list(s.N):
                if b.startswith(q+'_Toe'):s.N[b]=np.array([s.N[b][0],s.N[b][1]-h*float(ss(.18,.62,(z1-s.N[b][2])/(z1-z0))),s.N[b][2]])
    def gambe(s,V,W):
        """cosce e polpacci veri: pieni in alto, stretti al ginocchio e alla caviglia; cambiano con sesso, eta' e corporatura"""
        V=V.copy();N=s.N;co,po=s.o.get('cosce',.0),s.o.get('polpacci',.0)
        for i,d in enumerate(W):
            for q in 'LR':
                g=sum(d.get(q+'_'+b,0) for b in('UpperLeg','LowerLeg'))
                if g<.03:continue
                a,b,c=N[q+'_UpperLeg'],N[q+'_LowerLeg'],N[q+'_Foot'];y=V[i,1];lato=np.sign(a[0])
                if y>b[1]:t=(a[1]-y)/(a[1]-b[1]);A=lerp(a,b,np.clip(t,0,1));k=co*float(np.interp(t,[-.25,0,.12,.35,.65,.88,1.05],[.25,.75,.95,1,.62,.12,0]))
                else:t=(b[1]-y)/(b[1]-c[1]);A=lerp(b,c,np.clip(t,0,1));k=po*float(np.interp(t,[0,.10,.28,.45,.70,.88,1],[0,.45,1,.85,.25,-.12,-.10]))
                x,z=V[i,0]-A[0],V[i,2]-A[2];dietro=1+.55*float(ss(-.01,.05,z)) if y<=b[1] else 1+.12*float(ss(-.02,.05,z));fuori=1+.18*float(ss(0,.06,x*lato)) if y>b[1] else 1
                V[i,0]=A[0]+x*(1+k*g*fuori);V[i,2]=A[2]+z*(1+k*g*dietro)
                if V[i,0]*lato<.003 and g>.5:V[i,0]=lato*.003
        return V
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
    def punti(s,col,ps,r,w,pw=None):
        """punti di filo: bastoncini triangolari"""
        V=[];F=[]
        for a,b in ps:
            t=b-a;l=np.linalg.norm(t)
            if l<1e-6:continue
            t/=l;u=np.cross(t,[.3,1,.2]);u/=np.linalg.norm(u);v=np.cross(t,u);k=len(V)
            for p in(a,b):
                for q in range(3):V.append(p+(u*math.cos(q*2.094)+v*math.sin(q*2.094))*r)
            for q in range(3):x,y=k+q,k+(q+1)%3;F+=[[x,y,x+3],[y,y+3,x+3]]
        if V:V=np.array(V);s.add('cucito',col,V,F,pw(V,1) if pw else [w]*len(V))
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
    def capo(s,tieni,off,liscio=6,mat='maglia',col='#888',giri=1,pg=(.002,38),orl=.004,seme=1,forma=None,dritto=None,**k):
        """un capo: la parte di corpo scelta, allargata, distesa, con pieghe e orlo"""
        V,F,w=s.cV,s.cF,s.cw;c=V[F].mean(1);W=[s.dom(w[t[0]]) for t in F];sel=np.array([tieni(p,b) for p,b in zip(c,W)]);G=F[sel];V,G,w=compatta(V,G,w)
        V,G,w=suddividi(V,G,w,giri);n0=normali(V,G);n=liscia(n0,G,8);n/=np.linalg.norm(n,axis=1)[:,None]
        d=np.array([off(p,s.dom(q)) for p,q in zip(V,w)]);V=V+n*d[:,None];V=liscia(V,G,liscio,.5)
        s.Gt=G
        if forma is not None:V=forma(V,w)
        n=normali(V,G);V=V+pieghe(V,n,*pg,seme);s.prima=anelli(G);s.primaV=V.copy()
        if dritto is not None:   # bordo tagliato dritto
            for dr in(dritto if isinstance(dritto,tuple) else (dritto,)):n_=len(V);P,G,_,_=taglia(V,G,V[:,1],abs(dr),dr<0);w=list(w)+s.pesa(P[n_:]);V,G,w=compatta(P,G,w)
        s.sup.append(dict(i=len(s.M),V=V.copy(),F=G.copy(),tipo=''));V,G,w=orlo(V,G,w,orl);s.add(mat,col,V,G,w,**k);return V,G,w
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
        s.calzature=[];s.tipo=tipo;piede=albero(s.cV,s.cF);o=s.o;T=SCARPE[tipo];sp=T['suola'];tac=T.get('tacco',0)
        for q,l in(('L',1),('R',-1)):
            fb,an=q+'_Foot',s.N[q+'_Foot'];Q=np.array([p for p,w in zip(s.V,s.pw) if (w.get(fb,0)+w.get(q+'_ToeBase',0))>.45 and p[1]<an[1]+.01]);y0=Q[:,1].min();z1,z0=Q[:,2].max(),Q[:,2].min()   # z1 tallone, z0 punta (−z)
            L=z1-z0;pl,lar=T.get('punta',.012),T.get('largo',.004);A,Bz=z1+T.get('dietro',.006),z0-pl;n=72
            cx0=np.median(Q[:,0]);fuori=np.sign(cx0)
            def largo(f):
                z=z1+(z0-z1)*np.clip(f,.03,.97);b=Q[(np.abs(Q[:,2]-z)<L*.05)&(Q[:,1]<y0+.035+tac*(1-float(ss(.18,.62,f))))];return b[:,0].min(),b[:,0].max()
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
            alza=lambda f:tac*(1-ss(.18,.62,f))+T.get('risale',.006)*ss(.80,1,f);arcoS=lambda f:T.get('tacchetto',0)*float(ss(.27,.295,f)*(1-ss(.46,.60,f)));den=lambda i:T.get('denti',0)*(1 if (i%4)<2 else 0)
            st_=T.get('stretto',1)
            def stringi(x,z,f):
                # il tacco si assottiglia scendendo, resta sotto il calcagno
                if not tac or f>=.27 or st_==1:return x,z
                zc=A+(Bz-A)*.115;return cx0+(x-cx0)*st_,zc+(z-zc)*st_
            g=y0-0.0005;colS=c.get('suola','#f2eee6')
            wz=lambda z,an=an,L=L:ss(an[2]-L*.42,an[2]-L*.56,z)
            def pw(V,gamba=False,q=q,fb=fb,an=an,wz=wz):
                r=[]
                for p in V:
                    t=float(wz(p[2]))*(1 if p[1]<an[1] else 0);h=float(ss(an[1]+.015,an[1]+.075,p[1])) if gamba else 0
                    r.append({k:v for k,v in {q+'_ToeBase':t*(1-h),q+'_Foot':(1-t)*(1-h),q+'_LowerLeg':h}.items() if v>.004})
                return r
            # fianco e bordo della suola
            bo_=T.get('bordo',0);K=[(-sp+.0002,-.0034-bo_),(-sp,-.0015),(-sp+.0015,.0012),*([(-sp*.605,.0004)] if T.get('filo') else []),(-sp*.55,.0022),(-sp*.2,.0020),(.0035,.0012),(.0045,-.002),(.0040,-.0075-bo_)];cp_=T.get('campo',0);K=[(-sp+cp_+.0002,-.0034-bo_),(-sp+cp_,-.0015),(-sp+cp_+.0012,.0008),(-(sp-cp_)*.55,.0016),(-(sp-cp_)*.2,.0016),(.0035,.0012),(.0045,-.002),(.0040,-.0075-bo_)] if cp_ else K;V=[];F=[];arcoB=lambda f:T.get('arco',.004)*math.exp(-((f-.40)/.13)**2)
            # il primo e l'ultimo giro rientrano sotto il battistrada e sotto la tomaia: il bordo e' chiuso, non si vede attraverso
            for i in range(n):
                a=2*math.pi*i/n
                for j_,(h,e) in enumerate(K):x,z,f=contorno(a,e+bo_-(den(i) if h<-sp*.5 and j_ else 0));x,z=stringi(x,z,f) if h<-sp*.6 else (x,z);V.append([x,g+h+(max(0,arcoB(f)-(arcoS(f)))+.0002 if j_==0 else 0)+(arcoS(f) if h<-sp*.8 else arcoS(f)*.45 if h<-sp*.4 else 0)+alza(f)*(1 if h>-sp*.6 or not tac else ss(.30,.52,f)*0+ (.60 if f<.27 and abs(h+sp*.605)<1e-7 else 0 if f<.27 else 1)),z])
            k=len(K)
            for i in range(n):
                for j in range(k-1):a_,b_=i*k+j,((i+1)%n)*k+j;F+=[[a_,b_,a_+1],[b_,b_+1,a_+1]]
            V=np.array(V);F=np.array(F);s.add('gomma',colS,V,F,pw(V))
            # battistrada: disegno in rilievo, ben visibile da sotto
            nu,nv=(124,44) if T.get('campo') else (88,30);V=[];H=[]
            for i in range(nu+1):
                f=.004+.992*i/nu;xa,xb=orl_(f,-1,-.0012),orl_(f,1,-.0012);z=A+(Bz-A)*f
                for j in range(nv+1):
                    v=j/nv;x=xa+(xb-xa)*v;b=min(v,1-v)*(xb-xa);bz=min(f,1-f)*L;h=DISEGNO[T['disegno']](f*L*1000,(v-.5)*(xb-xa)*1000,f)
                    bo2=float(ss(.003,.0055,min(b,bz*1.2)));h=h*bo2 if T.get('campo') else max(h,1-bo2);arco=T.get('arco',.004)*math.exp(-((f-.40)/.13)**2)
                    x,z_=stringi(x,z,f);V.append([x,g-sp-.0012+(1-h)*T.get('solco',.0032)+max(arco,arcoS(f))+(alza(f) if not tac else (0 if f<.27 else alza(f))),z_]);H.append(h)
            F=[]
            for i in range(nu):
                for j in range(nv):a_=i*(nv+1)+j;b_=a_+nv+1;F+=[[a_,a_+1,b_],[a_+1,b_+1,b_]]
            V=np.array(V);s.add('suola',c.get('sotto',colS),V,F,pw(V),alt=np.array(H))
            if T.get('aperta'):
                # il piede si vede: soletta e fasce tese sulla pelle
                V=[];n2=48
                for i in range(n2):x,z,f=contorno(2*math.pi*i/n2,max(-.0015,bo_-.0030));V.append([x,g+.0046+alza(f),z])
                V.append([np.mean([p[0] for p in V]),g+.0036,(A+Bz)/2]);s.add('pelle_cucita',c.get('soletta','#c9a27a'),V,[[i,(i+1)%n2,n2] for i in range(n2)],pw(np.array(V)))
                for (f0,f1,inc) in T['fasce']:
                    z=lambda p:(p[2]-A)/(Bz-A)+inc*(p[0]-cx0)*fuori
                    cV,cF,cw=s.cV,s.cF,s.cw;ce=cV[cF].mean(1);nn=normali(cV,cF);G=np.array([f0-.03<z(p)<f1+.03 and p[0]*fuori>0 and p[1]<an[1]+.05 and p[1]>y0+.004 for p in ce]);
                    if not G.any():continue
                    V,G2,w=compatta(cV,cF[G],cw);V,G2,w=suddividi(V,G2,w,2);n_=liscia(normali(V,G2),G2,6);V=liscia(V+n_*.0045,G2,10);zz=np.array([z(p) for p in V]);n0=len(V);V,G2,_,_=taglia(V,G2,np.minimum(zz-f0,f1-zz)*L,0);w=list(w)+s.pesa(V[n0:]);V,G2,w=compatta(V,G2,w);V=filo_(V,G2,6);V=liscia(V,G2,2);nb=normali(V,G2);Vb=V.copy()
                    V,G2,w=orlo(V,G2,w,.0035);s.add(c.get('mat','cuoio'),c['tomaia'],V,G2,w)
                    if T.get('fibbie') and len(V):
                        # la fibbia sta sul fianco esterno, in piano sulla fascia
                        hb=np.array([z(p) for p in Vb]);la=(Vb[:,0]-cx0)*fuori;q_=np.abs(hb-(f0+f1)/2)*L+np.abs(Vb[:,1]-(y0+.55*(Vb[:,1].max()-y0)))+(la<.006)*1;p_=Vb[int(np.argmin(q_))];d_=np.linalg.norm(Vb-p_,axis=1);n_=nb[d_<.012].mean(0);n_/=np.linalg.norm(n_);u_=np.cross(n_,[0,0,1.]);u_/=np.linalg.norm(u_);v_=np.cross(n_,u_);K_=KDTree(len(Vb));[K_.insert(q9,i9) for i9,q9 in enumerate(Vb)];K_.balance();R_=[]
                        for t in np.linspace(0,2*math.pi,21)[:-1]:
                            e9=np.array([np.sign(math.cos(t))*abs(math.cos(t))**.6*.0062,np.sign(math.sin(t))*abs(math.sin(t))**.6*.0082]);p9=p_+u_*e9[0]+v_*e9[1];k9=K_.find(tuple(p9))[1];R_.append(p9+n_*(float((Vb[k9]-p9)@n_)+.0024))
                        s.tubo('metallo',c.get('oro','#d9b45a'),R_,.0011,k=6,chiuso=True,w={fb:1});s.tubo('metallo',c.get('oro','#d9b45a'),[lerp(R_[5],R_[15],t)+n_*.0006 for t in np.linspace(0,1,5)],.0008,k=5,w={fb:1})
                # cinturini veri: nastri tesi sulla pelle. (f da un lato, f dall'altro, larghezza, rialzo); alla caviglia girano tutt'intorno (altezza, larghezza, pendenza)
                def nastro(R_,chiuso,larga,su,W_):
                    P=np.array([a_ for a_,_ in R_]);N_=np.array([b_ for _,b_ in R_])
                    for _ in range(5):
                        if chiuso:P=(np.roll(P,1,0)+2*P+np.roll(P,-1,0))/4;N_=(np.roll(N_,1,0)+2*N_+np.roll(N_,-1,0))/4
                        else:P[1:-1]=(P[:-2]+2*P[1:-1]+P[2:])/4;N_[1:-1]=(N_[:-2]+2*N_[1:-1]+N_[2:])/4
                    N_/=np.linalg.norm(N_,axis=1)[:,None];T_=np.roll(P,-1,0)-np.roll(P,1,0) if chiuso else np.gradient(P,axis=0);T_/=np.linalg.norm(T_,axis=1)[:,None];B_=np.cross(T_,N_);B_/=np.linalg.norm(B_,axis=1)[:,None];m=len(P)
                    pr=[(-1,.0),(-.97,.0013),(-.80,.0021),(0,.0024),(.80,.0021),(.97,.0013),(1,.0)];V=[];F=[]
                    for i in range(m):
                        for u_,e_ in pr:V.append(P[i]+B_[i]*u_*larga/2+N_[i]*(su+e_))
                    K_=len(pr)
                    for i in range(m if chiuso else m-1):
                        for j in range(K_-1):a_,b_=i*K_+j,((i+1)%m)*K_+j;F+=[[a_,b_,a_+1],[b_,b_+1,a_+1]]
                    V=np.array(V);F=np.array(F);nn=normali(V,F)
                    if (nn*np.repeat(N_,K_,0)).sum()<0:F=F[:,::-1]
                    s.add(c.get('mat','cuoio'),c['tomaia'],V,F,W_(V));return P,N_,B_
                for (fa,fb_,larga,su) in T.get('nastri',()):
                    R_=[]
                    for t in np.linspace(-1,1,45):
                        f=lerp(fa,fb_,(t+1)/2);z=A+(Bz-A)*f;xa,xb=orl_(f,-1,-.0030),orl_(f,1,-.0030);yb=g+.0040+alza(f);cx=(xa+xb)/2;th=t*math.pi/2;d_=np.array([math.sin(th),math.cos(th)*1.0,0]);o_=np.array([cx,yb+.010,z])
                        h_=piede.ray_cast(tuple(o_),tuple(d_),.12)
                        if h_[0] is None:continue
                        e_=np.array([xa if t<0 else xb,yb,z]);q_=np.array(h_[0]);q_[2]=z;k_=float(ss(.80,1,abs(t)));R_.append((q_*(1-k_)+e_*k_,d_))
                    if len(R_)>20:nastro(R_,False,larga,su,pw)
                for (h_y,larga,pe) in T.get('giri',()):
                    R_=[];yc_=an[1]+h_y;zc_=an[2]
                    for t in range(56):
                        th=2*math.pi*t/56;d_=np.array([math.sin(th),-pe*math.cos(th),math.cos(th)]);h_=piede.ray_cast((an[0],yc_,zc_),tuple(d_/np.linalg.norm(d_)),.12)
                        if h_[0] is not None:R_.append((np.array(h_[0]),np.array([math.sin(th),0,math.cos(th)])))
                    if len(R_)<40:continue
                    P,N_,B_=nastro(R_,True,larga,.0004,lambda V:s.pesa(V));i9=int(np.argmax(P[:,0]*fuori));p_,n_=P[i9],N_[i9];u_=np.cross(n_,[0,1.,0]);u_/=np.linalg.norm(u_);v_=np.cross(u_,n_);wf=s.pesa(np.array([p_]))[0]
                    s.tubo('metallo',c.get('oro','#d9b45a'),[p_+n_*.0036+u_*np.sign(math.cos(t))*abs(math.cos(t))**.6*.0056+v_*np.sign(math.sin(t))*abs(math.sin(t))**.6*(larga/2+.0018) for t in np.linspace(0,2*math.pi,21)[:-1]],.0009,k=6,chiuso=True,w=wf)
                s.calzature.append((q,None,None,None,pw,.03,True));continue
            # tomaia: dal collo (o gambale) alla suola, lungo il collo del piede
            alto=T['alto'];B=np.array([p for p,w in zip(s.V,s.pw) if (w.get(q+'_LowerLeg',0)+w.get(fb,0))>.5 and p[0]*fuori>0])
            def gamba(y):
                e=.012
                while (np.abs(B[:,1]-y)<e).sum()<10 and e<.09:e+=.006
                b=B[np.abs(B[:,1]-y)<e];return (b[:,0].min()+b[:,0].max())/2,(b[:,0].max()-b[:,0].min())/2,(b[:,2].min()+b[:,2].max())/2,(b[:,2].max()-b[:,2].min())/2
            yc=y0+min(alto,.098);G0=gamba(max(yc,y0+.075)+tac);gon=T.get('gonfio',.006);nv=26;V=[];n=72
            for j in range(nv+1):
                v=j/nv
                for i in range(n):
                    a=2*math.pi*i/n;x1,z_,f=contorno(a,-.0004);y1=g+(-.0035 if T.get('taglio') and tac else .003)+alza(f);ca,sa=math.cos(a),math.sin(a);av=float(ss(.12,.95,f));sc=T.get('scollo',0)
                    x0=G0[0]+sa*(G0[1]+gon);zc=G0[2]+ca*(G0[3]+gon)-sc*av*L*.16;y00=yc+tac-sc*av*(.035+tac*.8)+T.get('linguetta',0)*av*av+T.get('sella',0)*(ca*ca-.62-.25*max(0,-ca)*0)*(1 if ca>0 else .3+.7*sa*sa)
                    H=y00-y1;mx=(x1-G0[0]);pi=T.get('pieno',0);h=T.get('punta_h',.050)*lerp(1,.86,av)+pi*.020*av
                    P0=np.array([x0,y00,zc]);P3=np.array([x1,y1,z_]);P1=np.array([x0+(x1-x0)*.05,y00-H*lerp(.42,.93-.30*pi,av),lerp(zc,zc+(z_-zc)*.42,av)]);P2=np.array([x1+(G0[0]-x1)*lerp(-.02,.03,av),y1+h,z_+lerp(.004,-.002,av)])
                    u=1-v;V.append(P0*u**3+P1*3*u*u*v+P2*3*u*v*v+P3*v**3)
            F=[]
            for j in range(nv):
                for i in range(n):a_,b_=j*n+i,j*n+(i+1)%n;F+=[[a_,a_+n,b_],[b_,a_+n,b_+n]]
            V=np.array(V);F=np.array(F)
            if normali(V,F)[int(nv*.7)*n+n//4]@np.array([1,0,0])<0:F=F[:,::-1]
            nn=normali(V,F);V+=pieghe(V,nn,T.get('grinze',.0007),70,3)*np.clip(ss(.1,.4,np.repeat(np.arange(nv+1)/nv,n))*(1-ss(.75,1,np.repeat(np.arange(nv+1)/nv,n))),0,1)[:,None]
            # la tomaia abbraccia il piede (e la calza): mai dentro
            mm=.0062 if getattr(s,'calza',None) else .0034
            for giro in range(4):
                V,_=sposta(V,piede,mm,1,.03)
                if giro<3:
                    X=liscia(V,F,2,.5);X[:n]=(np.roll(V[:n],1,0)+2*V[:n]+np.roll(V[:n],-1,0))/4;X[-n:]=V[-n:];V=X
            if T.get('lacci') or T.get('stringa'):
                # ultima lisciata: niente ammaccature sulla punta
                X=liscia(V,F,5,.5);X[:n]=V[:n];X[-n:]=V[-n:];V,_=sposta(X,piede,.0016,1,.03);X=liscia(V,F,1,.5);X[:n]=V[:n];X[-n:]=V[-n:];V=X
            S=V.copy();s.calzature.append((q,albero(S,F),F,S,pw,alto,False));V1,F1=V,F
            if T.get('taglio'):
                # scarpa scollata: la tomaia si taglia netta lungo una curva, alta al tallone, bassa di lato, chiusa sulla punta
                def campo(P):
                    f_=(A-P[:,2])/(A-Bz);h_=P[:,1]-(y0+np.array([alza(float(x)) for x in f_]));lt=np.abs(P[:,0]-np.interp(f_,FS,LX.mean(1)))/(W*.5);tk=T['taglio'];l_=np.interp(f_,[0,.10,.30,.52,.66],[tk[0],tk[0]*.96,tk[1],tk[1]*.92,tk[1]]);fp=tk[2]+.10*np.clip(lt,0,1.1)**2*-1
                    return np.maximum(l_-h_,(f_-fp)*.235)
                V1,F1,_,_=taglia(V,F,campo(V),0);V1=filo_(V1,F1,14);V1=liscia(V1,F1,2,.4);V1=filo_(V1,F1,10)
                V1,filo9=scollatura(V1,F1,campo,piede,mm)
                # il lembo di sotto resta nascosto dentro la suola: non buca l'arco ne' il tacco
                V1[:,1]=np.maximum(V1[:,1],[g+alza(float(np.clip((A-z_)/(A-Bz),0,1)))-.0022 for z_ in V1[:,2]])
                def dentro_(V_):
                    for p_ in V_:
                        f_=float(np.clip((A-p_[2])/(A-Bz),.02,.98));h_=p_[1]-(g+alza(f_))
                        if h_<.014 and .12<f_<.80:
                            e_=-.0012+max(0,h_-.0035)*.9;xa_,xb_=sorted((orl_(f_,-1,e_),orl_(f_,1,e_)));p_[0]=min(max(p_[0],xa_),xb_);p_[1]=max(p_[1],g+alza(f_)-.0022)
                dentro_(V1)
                s.calzature[-1]=(q,albero(V1,F1),np.where(campo(V1[F1].mean(1))>.004,72*7,0)[:,None],V1,pw,alto,False)
            V2,F2,w2=orlo(V1,F1,pw(V1,1),.004);T.get('taglio') and dentro_(V2);s.add(c.get('mat','cuoio'),c['tomaia'],V2,F2,w2)
            if T.get('taglio'):s.tubo(c.get('mat','cuoio'),c['tomaia'],filo9,.0012,k=7,chiuso=True,w=[x_ for x_ in pw(filo9,1) for _ in range(7)])
            at=lambda j,i:S[int(round(np.clip(j,0,nv)))*n+int(round(i))%n]
            nS=normali(S,F);no=lambda j,i:nS[int(round(np.clip(j,0,nv)))*n+int(round(i))%n]
            pu=lambda j,i,e:at(j,i)+no(j,i)*e
            if alto>.10:
                V=[];m=n;ys=np.linspace(yc-.012+tac,y0+alto+tac,18);GG=np.array([gamba(y) for y in ys])
                for _ in range(3):GG[1:-1]=np.maximum(GG[1:-1]*[1,.985,1,.985],(GG[:-2]+2*GG[1:-1]+GG[2:])/4) if 0 else (GG[:-2]+2*GG[1:-1]+GG[2:])/4
                for j,y in enumerate(ys):
                    G1=GG[j];t=j/(len(ys)-1);e=lerp(gon,T.get('largoG',.014),t)
                    for i in range(m):a=2*math.pi*i/m;V.append([G1[0]+math.sin(a)*(G1[1]+e),y,G1[2]+math.cos(a)*(G1[3]+e)])
                F=[]
                for j in range(len(ys)-1):
                    for i in range(m):a_,b_=j*m+i,j*m+(i+1)%m;F+=[[a_,b_,a_+m],[b_,b_+m,a_+m]]
                V=np.array(V);F=np.array(F)
                if normali(V,F)[m*4+m//4]@np.array([1,0,0])<0:F=F[:,::-1]
                V+=pieghe(V,normali(V,F),T.get('grinzeG',.0022),46,5)*(1-ss(.5,1,np.repeat(np.linspace(0,1,len(ys)),m)))[:,None];s.cima_=[V[-m+i] for i in range(0,m,2)];s.calzature[-1]=(q,albero(np.concatenate([S,V]),np.concatenate([s.calzature[-1][2],F+len(S)])),np.concatenate([s.calzature[-1][2],F+len(S)]),S,pw,alto,False);V,F,w=orlo(V,F,pw(V,1),.005);s.add(c.get('mat','cuoio'),c['tomaia'],V,F,w)
            if T.get('stringa') and alto>.10:
                # allacciatura vera su tutto il gambale: due strisce coi passalacci, linguetta e lacci incrociati
                At=s.calzature[-1][1];cl=c.get('fascia',c['tomaia']);ma=c.get('mat','cuoio');x9=float(s.cima_[len(s.cima_)//2][0]);yb,yt=yc-.020,y0+alto-.012
                def dav_(x,y,e):
                    h_=At.ray_cast((x,y,an[2]-.32),(0,0,1),.6)
                    if h_[0] is None:return None
                    n9=np.array(h_[1]);n9=n9 if n9[2]<0 else -n9;return np.array(h_[0])+n9*e
                def cen(y):t=float(np.clip((y-yb)/(yt-yb),0,1));return lerp(float(np.interp(.72,FS,LX.mean(1)))*.35+x9*.65,x9,t)
                def nastro(xa,xb,na,nb,e,col):
                    V=[];F9=[]
                    for a_ in range(na+1):
                        y=lerp(yb,yt,a_/na)
                        for b_ in range(nb+1):
                            v=b_/nb;b9=min(1,min(v,1-v)*5,(1-a_/na)*12);q9=dav_(cen(y)+lerp(xa(y),xb(y),v),y,.0002+e*b9 if b9>0 else -.0006)
                            if q9 is None:return
                            V.append(q9)
                    for a_ in range(na):
                        for b_ in range(nb):x=a_*(nb+1)+b_;F9+=[[x,x+nb+1,x+1],[x+1,x+nb+1,x+nb+2]]
                    V=np.array(V);F9=np.array(F9)
                    if normali(V,F9)[:,2].sum()>0:F9=F9[:,::-1]
                    s.add(ma,col,V,F9,pw(V,1))
                nr=22;nastro(lambda y:-.012,lambda y:.012,nr,6,.0010,c.get('lingua',c['tomaia']))
                for sg in(1,-1):nastro(lambda y:sg*.0085,lambda y:sg*.0245,nr,6,.0026,cl)
                R9=np.arange(yb+.012,yt-.004,.0195)
                for i9,y in enumerate(R9):
                    for sg in(1,-1):
                        q9=dav_(cen(y)+sg*.0130,y,.0030)
                        if q9 is not None:s.tubo('metallo',c.get('occhielli','#c9ccd2'),[q9+np.array([math.cos(b)*.0026,math.sin(b)*.0026,-.0002]) for b in np.linspace(0,6.283,9)[:-1]],.0008,k=4,chiuso=True,w={q+'_LowerLeg':1} if y>an[1]+.05 else {k:v for k,v in pw([q9],1)[0].items()})
                        if i9+1<len(R9):
                            P9=[dav_(cen(lerp(y,R9[i9+1],t))+sg*lerp(-.0130,.0130,t),lerp(y,R9[i9+1],t),.0042+.0012*math.sin(t*math.pi)+(.0008 if sg>0 else 0)) for t in np.linspace(0,1,8)]
                            if all(x is not None for x in P9):s.tubo('laccio',c.get('lacci','#ffffff'),P9,.0016,k=5,piatto=.7,w=pw([P9[4]],1)[0])
                y=float(R9[-1]);q9=dav_(cen(y),y,.0055)
                if q9 is not None:
                    w9=pw([q9],1)[0]
                    for sg in(1,-1):
                        s.tubo('laccio',c.get('lacci','#ffffff'),[q9+np.array([sg*.017*math.sin(t*math.pi),.007*math.sin(t*2*math.pi)-.003*t,-.0035*math.sin(t*math.pi)]) for t in np.linspace(0,1,12)],.0016,k=5,w=w9)
                        s.tubo('laccio',c.get('lacci','#ffffff'),[q9+np.array([sg*.011*t,-.026*t,-.002*math.sin(t*3)]) for t in np.linspace(0,1,8)],.0015,k=5,w=w9)
                # linguella dietro, per infilarli
                p9=np.array(s.cima_[0]);p9=max((np.array(v) for v in s.cima_),key=lambda v:v[2]);s.tubo(ma,cl,[p9+np.array([0,.018*math.sin(t*math.pi)-.012,.004+.004*math.sin(t*math.pi)]) for t in np.linspace(0,1,9)],.0028,k=6,w={q+'_LowerLeg':1})
            if T.get('lacci'):
                nl=6 if alto<.12 else 5
                for r in range(nl):
                    j=lerp(3.5,13.5,r/(nl-1));w_=lerp(5.0,4.2,r/(nl-1))
                    for sg in(1,-1):s.tubo('laccio',c.get('lacci','#ffffff'),[pu(j+(1.1*(t-.5)*sg),n/2-w_+2*w_*t,.0022+.0022*math.sin(t*math.pi)) for t in np.linspace(0,1,9)],.0017,k=5,piatto=.7,w={fb:1})
                    for e in(-1,1):p=pu(j,n/2+e*(w_+.3),.0008);s.tubo('metallo','#c9ccd2',[p+np.array([math.cos(b)*.0024,math.sin(b)*.0016,math.sin(b)*.002]) for b in np.linspace(0,6.283,9)[:-1]],.0007,w={fb:1},k=4,chiuso=True)
                for e in(() if T.get('stringa') else (-1,1)):s.tubo('laccio',c.get('lacci','#ffffff'),[pu(2.6,n/2,.005)+np.array([e*(.021*math.sin(t*3.0)),.006*math.sin(t*3.1)-.004*t,-.010*t]) for t in np.linspace(0,1,10)],.0017,k=5,w={fb:1})
            # ---- pezzi sagomati, tagliati sulla forma vera e cuciti
            jj=np.repeat(np.arange(nv+1),n);FF=(A-S[:,2])/(A-Bz);yy=S[:,1]-g;cx=np.interp(FF,FS,LX.mean(1));lx=(S[:,0]-cx)*fuori;ax=np.abs(lx);Lm=L+pl;fr=lambda j:(A-at(j,n/2)[2])/(A-Bz)
            dav=dict(F=FF,y=yy,x=lx,ax=ax,L=Lm,f0=fr(13.6),f1=fr(1.6),v=jj/nv,alto=yc-y0,ss=ss)
            def pezza(m,col,mat,e=.0016,cuci=None,base=.0003,filo=.0031,bordo=.0012):
                f=m(**dav);f=np.where(jj>=nv-0,np.minimum(f,f),f)
                P,G,a,_=taglia(S,F,f,0)
                if not len(G):return
                nn=np.array([nS[0]]*len(P));
                kt=[s_ for s_ in range(len(S))];nn[:len(S)]=nS;K_=KDTree(len(S));[K_.insert(p_,i_) for i_,p_ in enumerate(S)];K_.balance()
                for i_ in range(len(S),len(P)):
                    t_=np.zeros(3)
                    for _,k_,d_ in K_.find_n(tuple(P[i_]),3):t_+=nS[k_]/(d_+1e-5)
                    nn[i_]=t_/np.linalg.norm(t_)
                P2,G2,a2,_=taglia(P,G,a,bordo);P3,G3,a3,_=taglia(P,G,a,bordo,False)
                for PP_,GG_,aa in((P2,G2,a2),(P3,G3,a3)):
                    if not len(GG_):continue
                    n_=np.zeros_like(PP_);n_[:len(nn)]=nn
                    for i_ in range(len(nn),len(PP_)):
                        k_=K_.find(tuple(PP_[i_]))[1];n_[i_]=nS[k_]
                    X=PP_+n_*(base+e*np.clip(aa/bordo,0,1))[:,None];u_,iv=np.unique(GG_,return_inverse=True);s.add(mat,col,X[u_],iv.reshape(-1,3),pw(X[u_],1))
                if cuci:
                    ps=[]
                    for t_ in F:
                        z_=[]
                        for a_,b_ in((0,1),(1,2),(2,0)):
                            u1,u2=f[t_[a_]]-filo,f[t_[b_]]-filo
                            if (u1>0)!=(u2>0):w_=u1/(u1-u2);z_.append((S[t_[a_]]*(1-w_)+S[t_[b_]]*w_)+nS[t_[a_]]*(base+e+.0003))
                        if len(z_)==2 and np.linalg.norm(z_[0]-z_[1])>.0011:c_=(z_[0]+z_[1])/2;ps.append([c_+(z_[0]-c_)*.72,c_+(z_[1]-c_)*.72])
                    s.punti(cuci,ps,.00036,{fb:1},pw)
            C=lambda k,d='#ffffff':c.get(k,d)
            for z_ in T.get('pezze',[]):
                m,col,mat,kw=z_;pezza(m,C(col,c['tomaia']),c.get('mat_'+col,mat),**dict(kw,cuci=C(kw['cuci'],kw['cuci']) if kw.get('cuci') else None))
            if T.get('tratti'):
                # il nostro segno: due strisce inclinate, cucite sul fianco
                Al=albero(S,F)
                for lato in(1,-1):
                    for F0,wd in((.335,.0092),(.415,.0066)):
                        V=[];nu_,nv_=14,6;ok=True
                        for a_ in range(nu_+1):
                            t=a_/nu_;y_=.0125+.0300*t;Fc=F0-.085*t+.018*math.sin(t*math.pi);wd_=wd*(.80+.20*t)
                            for b_ in range(nv_+1):
                                v=b_/nv_;z_=A+(Bz-A)*Fc+(.5-v)*wd_;cx_=float(np.interp(Fc,FS,LX.mean(1)));h_=Al.ray_cast((cx_+lato*.11,g+y_,z_),(-lato,0,0),.2)
                                if h_[0] is None:ok=False;break
                                n9=np.array(h_[1]);n9=n9 if n9[0]*lato>0 else -n9;b9=min(1,min(v,1-v)*5,min(t,1-t)*12);V.append(np.array(h_[0])+n9*(.0004+.0016*b9 if b9>0 else -.0004))
                            if not ok:break
                        if not ok:continue
                        F9=[]
                        for a_ in range(nu_):
                            for b_ in range(nv_):x=a_*(nv_+1)+b_;F9+=[[x,x+nv_+1,x+1],[x+1,x+nv_+1,x+nv_+2]]
                        V=np.array(V);F9=np.array(F9)
                        if (normali(V,F9)[:,0]*lato).sum()<0:F9=F9[:,::-1]
                        s.add('pelle_liscia',C('segno',c['tomaia']),V,F9,pw(V,1))
            if T.get('fori'):
                f0=dav['f0'];
                for r_ in range(5):
                    for t in range(-3,4):
                        ff=lerp(f0+.045,.925,r_/4);k_=int(np.argmin((FF-ff)**2*(L**2)+(lx-t*.0056)**2+(yy<.02)*1));p=S[k_]
                        if abs(t)>3-r_*.35:continue
                        s.tubo('gomma','#4a4744',[p+nS[k_]*.0001,p+nS[k_]*.0007],.0011,k=6,w={fb:.3,q+'_ToeBase':.7})
            if T.get('collo'):
                s.tubo(c.get('mat_collo','pelle_liscia'),C('collo',c['tomaia']),(lambda K:[K[i] for i in range(0,len(K))])([(S[i]+nS[i]*T['collo']*.25) for i in range(0,n,2)]) if alto<=.10 else s.cima_,T['collo'],k=8,chiuso=True,w={q+'_LowerLeg':1} if alto>.10 else {fb:1})
            if T.get('cuci_suola'):
                ps=[]
                for i in range(120):
                    x0_,z0_,f_=contorno(2*math.pi*i/120,T.get('bordo',0)+.0021);x1_,z1_,_=contorno(2*math.pi*(i+.62)/120,T.get('bordo',0)+.0021);ps.append([np.array([x0_,g-sp*.16+alza(f_),z0_]),np.array([x1_,g-sp*.16+alza(f_),z1_])])
                s.punti(C('filo',colS),ps,.0005,{fb:1},pw)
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
            if T.get('cinturino'):
                # il cinturino passa sul collo del piede e si chiude con una fibbia
                for fz in T['cinturino']:
                    R=[]
                    for x in np.linspace(cx0-.045,cx0+.045,25):
                        z=A+(Bz-A)*fz-.012*max(0,1-((x-cx0)/.034)**2);h_=piede.ray_cast((x,an[1]+.045,z),(0,-1,0))
                        if h_[0] is not None and y0+alza(fz)+.010<h_[0][1]<an[1]-.004:R.append(np.array(h_[0])+np.array([0,.0050,-.0030]))
                    if len(R)<5:continue
                    for _ in range(4):R=[R[0]]+[(R[i-1]+2*R[i]+R[i+1])/4+np.array([0,.0004,0]) for i in range(1,len(R)-1)]+[R[-1]]
                    a_,b_=R[0],R[-1];R=[a_+np.array([-.0022,-.013,0])]+R[::2]+[b_+np.array([.0022,-.013,0])]
                    for e_ in(-.0034,0,.0034):s.tubo(c.get('mat','cuoio'),c['tomaia'],[p_+np.array([0,0,e_]) for p_ in R],.0026,k=6,w={fb:1})
                    p_=R[-2] if fuori>0 else R[1];s.tubo('metallo',c.get('oro','#d9b45a'),[p_+np.array([fuori*.0035,math.sin(t)*.0062-.002,math.cos(t)*.0075]) for t in np.linspace(0,2*math.pi,13)[:-1]],.0011,k=5,chiuso=True,w={fb:1})
            if T.get('pelo'):
                s.tubo('pelo',c.get('pelo','#fff'),[pu(0,i,.004) for i in range(0,n,2)],.0105,k=8,chiuso=True,w={fb:1})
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
        ix={b:i for i,(b,_,_) in enumerate(L)};giu_=min(m['V'][:,1].min() for m in s.M);H=dict(id=id,ossa=[[b,-1 if p==-1 else ix[p],[round(float(x),5) for x in q]] for b,p,q in L],mesh=[],alza=float(-giu_),alto=float(max(m['V'][:,1].max() for m in s.M)),slot=o.get('slot'),eta=o.get('eta','adulto'),uomo=bool(o.get('uomo')),**({'corto':round(o['_corto'],3)} if '_corto' in o else {}));B=bytearray()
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
    def strati(s):
        """controllo finale: chi sta sotto resta sotto"""
        S={}
        for q in s.sup:S.setdefault(q['tipo'],[]).append(q)
        alb={k:[albero(q['V'],q['F']) for q in v] for k,v in S.items()};n=0
        for sotto,sopra,m in(('pant','maglia',.004),('pant','giacca',.004),('pant','gonna',.004),('maglia','giacca',.0045),('maglia','gonna',.003),('calza','pant',.003),('calza','gonna',.005)):
            for q in S.get(sotto,[]):
                for T in alb.get(sopra,[]):
                    if sotto=='maglia' and sopra=='gonna' and S['maglia'][0]['V'][:,1].min()<s.N['C_Hips'][1]+.035:continue
                    M=s.M[q['i']];y=M['V'][:,1];ok=y<S['gonna'][0]['V'][:,1].max()-.004 if sopra=='gonna' else None;M['V'],c=sposta(M['V'],T,m,-1,.030,ok);n+=c
        # la scarpa e il piede
        y0=s.V[:,1].min();an=s.N['L_Foot'][1]
        for l,T,Fs,V_,pw,alto,aperta in s.calzature:
            for q in S.get('pant',[]):
                M=s.M[q['i']];V=M['V'];g=1 if l=='L' else -1;ok=(V[:,1]<y0+alto+.05)&(V[:,0]*np.sign(s.N[l+'_Foot'][0])>0)
                if aperta:continue
                dentro=not s.o.get('polsini') and s.tipo in('anfibione','scarponcino','stivale','gomma','stivaletto')
                if dentro:
                    # infilato nello stivale: si stringe sulla gamba e finisce dentro
                    c=0;top=y0+alto;lt=np.sign(s.N[l+'_Foot'][0]);sk=s.cV[(s.cV[:,0]*lt>0)&(s.cV[:,1]<top+.14)];V=V.copy()
                    if q is S['pant'][0]:
                        n_=len(V);sx=np.where(V[:,0]*lt>0,V[:,1],9.);P,G,_,_=taglia(V,M['F'],sx,top-.045);w2=list(M['w'])+[{l+'_LowerLeg':1}]*(len(P)-n_);V,G,w2=compatta(P,G,w2);M['F'],M['w']=G,w2
                    for i in np.where((V[:,1]<top+.10)&(V[:,0]*lt>0))[0]:
                        b=sk[np.abs(sk[:,1]-V[i,1])<.012]
                        if len(b)<6:continue
                        cx_,cz_=(b[:,0].min()+b[:,0].max())/2,(b[:,2].min()+b[:,2].max())/2;x,z=V[i,0]-cx_,V[i,2]-cz_;r=math.hypot(x,z)+1e-6;an_=np.arctan2(b[:,0]-cx_,b[:,2]-cz_);da=np.abs((an_-math.atan2(x,z)+math.pi)%(2*math.pi)-math.pi);j_=np.argsort(da)[:3];R=np.hypot(b[j_,0]-cx_,b[j_,2]-cz_).max()+.0055;t=1-float(ss(top+.004,top+.10,V[i,1]));k=lerp(1,min(1,R/r),t);V[i,0]=cx_+x*k;V[i,2]=cz_+z*k;c+=1
                    M['V']=V;W=pw(V,1)
                    for i in np.where((V[:,1]<top)&(V[:,0]*lt>0))[0]:M['w'][i]=W[i]
                else:M['V'],c=sposta(V,T,.004,1,.02,ok)
                n+=c
            for M in s.M:
                if M['mat']=='pelle' or any(q['tipo']=='calza' and s.M[q['i']] is M for q in s.sup):
                    V=M['V'];ok=(V[:,1]<an+.075)&(V[:,0]*np.sign(s.N[l+'_Foot'][0])>0)
                    if not ok.any():continue
                    W=pw(V,1)
                    for i in np.where(ok)[0]:M['w'][i]=W[i]
                    if aperta:continue
                    # quello che la scarpa copre non serve; quello vicino al bordo sta sotto
                    D=np.full(len(V),9.);I=np.zeros(len(V))
                    for i in np.where(ok)[0]:
                        d=dista(T,V[i],.045)
                        if d:D[i]=d[0];I[i]=Fs[d[3]][0]//72
                    via=(D<-.0005)&(I>=4)|((V[:,1]<y0+(.012 if SCARPE[s.tipo].get('taglio') else .022))&ok)
                    if alto>.10:via&=V[:,1]<y0+alto+s.o.get('tacco',0)-.014
                    M['F']=M['F'][~via[M['F']].any(1)] if M['U'] is None else M['F'];
                    if M['U'] is not None:
                        b=~via[M['F']].all(1);M['F']=M['F'][b];M['U']=M['U'][b]
                    M['V'],c=sposta(V,T,.0022,-1,.012,ok&(I<9));n+=c
        print('  strati separati:',n)
    def unghie(s):
        """unghie con lo smalto: cinque gusci lucidi adagiati sulle dita, misurati sul modello"""
        if s.o.get('uomo') or s.o.get('eta')=='bimbo' or s.o.get('volto')=='maleface':return
        T=albero(s.V,s.F);kz=s.o.get('_corto',1);col='#b3122a' if s.o.get('volto')=='fc_shibu' else '#f6f3ee'
        DITA=[(516,532,76,23,124),(421,414,52,15,112),(328,320,46,35,118),(238,227,38,81,152),(158,147,31,138,200)]  # centro in punta, centro alla radice, larghezza, punta, radice
        for q in 'LR':
            an=s.N[q+'_Foot'];k=np.array([d.get(q+'_Foot',0)+d.get(q+'_ToeBase',0) for d in s.pw]);P=s.V[(k>.45)&(s.V[:,1]<an[1]+.01)];xa,xb=P[:,0].min()-.002,P[:,0].max()+.002;m=(xb-xa)/700;z0=P[:,2].min();dentro=-np.sign(an[0])
            for c0,c1,w_,y0,y1 in DITA:
                nu,nv=10,10;X=np.zeros((nv+1,nu+1));Z=X.copy();Y=X.copy();U_=X.copy();V_=X.copy()
                for j in range(nv+1):
                    v=j/nv;r=(1-max(0,(.34-v)/.34)**2.4*.62)*(1-max(0,(v-.60)/.40)**2.6*.66)
                    for i in range(nu+1):
                        u=2*i/nu-1;px=lerp(c0,c1,v)+u*r*w_/2;X[j,i]=(xa+px*m) if dentro>0 else (xb-px*m);Z[j,i]=z0+((y0+(y1-y0)*(v-.06*u*u*(1 if v>.5 else -1)))*m-.002)*kz;U_[j,i]=u;V_[j,i]=v
                        h=T.ray_cast((X[j,i],an[1]+.03,Z[j,i]),(0,-1,0));Y[j,i]=h[0][1] if h[0] is not None else np.nan
                ok=~np.isnan(Y)&(Y>np.nanmax(Y)-.012)
                if ok.sum()<40:print('unghia?',q,c0,ok.sum());continue
                B=np.stack([np.ones_like(U_),U_,V_,U_*U_,V_*V_,U_*V_],-1);g=np.linalg.lstsq(B[ok],Y[ok],rcond=None)[0];L=B@g;su=np.percentile((Y-L)[ok],88);bo=(np.abs(U_)>.99)|(V_<.01)|(V_>.99)
                Y2=np.where(bo,np.fmin(np.where(ok,Y,L),L+su)-.0007,L+max(su,0)+.00035+.00045*(1-U_**2)*(1-(2*V_-1)**4))
                V=np.stack([X,Y2,Z],-1).reshape(-1,3);F=[]
                for j in range(nv):
                    for i in range(nu):a=j*(nu+1)+i;b=a+nu+1;F+=[[a,b,a+1],[b,b+1,a+1]]
                F=np.array(F)
                if normali(V,F)[:,1].mean()<0:F=F[:,::-1]
                s.add('smalto',col,V,F,[{q+'_ToeBase':1.}]*len(V))
    def pelle(s,vista):
        """solo la pelle che si vede: sotto i vestiti non c'e' corpo"""
        b=s.pU;F=s.F;c=s.V[F].mean(1);W=[s.dom(s.pw[t[0]]) for t in F];ok=np.array([bool(vista(p,q)) and not(getattr(s,'gin',None) and 'Leg' in q and abs(p[1]-s.gin)<.055) for p,q in zip(c,W)])
        u,inv=np.unique(F[ok],return_inverse=True);s.add('pelle',s.o['pelle'],s.V[u],inv.reshape(-1,3),[s.pw[i] for i in u],b['U'][ok],tx=b['im'])
def id_(m):return id(m)
tri=lambda x:abs((x%1)-.5)*2
def cella_(z,x,p):
    j=math.floor(z/p);return z-(j+.5)*p,(x+(p/2 if j%2 else 0))%p-p/2
def esa_(z,x,p=10.5):
    q=min(((z-a*p*.866)**2+(x-(b+.5*(a%2))*p)**2,a,b) for a in range(int(z/p/.866)-1,int(z/p/.866)+3) for b in range(int(x/p)-2,int(x/p)+3));a,b=q[1:];u,v=abs(z-a*p*.866),abs(x-(b+.5*(a%2))*p);return float(1-ss(p*.40,p*.46,max(v,v*.5+u*.866)))
def stella_(z,x,p=17.):
    u,v=cella_(z,x,p);r=math.hypot(u,v);a=math.atan2(v,u)%(2*math.pi/5);a=abs(a-math.pi/5);R=3.1/max(.2,math.cos(a-math.pi/5)*.0+1-.52*math.cos(a)**6*0) ;R=3.0+4.4*(a/(math.pi/5))**1.3;return float(1-ss(R-.5,R+.5,r))
def cuore_(z,x,p=17.):
    u,v=cella_(z,x,p);u=-u/5.6-.05;v=v/5.6;q=(u*u+v*v-.72)**3-1.0*v*v*u**3;return float(1-ss(-.02,.10,q))
DISEGNO={'zig':lambda z,x,f:float(ss(.30,.42,tri((z+3.2*abs(((x/9)%2)-1)*2)/8.2))),
'carro':lambda z,x,f:float(ss(.26,.34,tri(z/15+(.5 if abs(x)<9 else 0)))*(ss(1.6,2.6,abs(abs(x)-9)))) if not .30<f<.44 else float(ss(.2,.3,tri(z/6))*.6),
'cerchi':lambda z,x,f:float(ss(.28,.40,tri(math.hypot(x,z-(L_*.74))/7.0))) if f>.52 else float(ss(.28,.40,tri(math.hypot(x,z-L_*.13)/7.0))) if f<.3 else .55,
'onde':lambda z,x,f:float(ss(.30,.45,tri((z+2.4*math.sin(x/5.5))/7.5))),
'punti':lambda z,x,f:float(1-ss(1.5,2.1,math.hypot((x+(3.5 if int(z//7)%2 else 0))%7-3.5,z%7-3.5))),
'rombi':lambda z,x,f:float(max(ss(.16,.30,tri((z+x)/9.5))*ss(.16,.30,tri((z-x)/9.5)),0)) if not .33<f<.42 else 1.0,
'esagoni':lambda z,x,f:esa_(z,x),
'stelle':lambda z,x,f:stella_(z,x),
'cuori':lambda z,x,f:cuore_(z,x),
'soffi':lambda z,x,f:float(ss(.26,.42,tri((z+9*math.sin(x/11+z/60)+.018*x*x)/10.5))),
'borchie':lambda z,x,f:float(1-ss(3.1,4.1,math.hypot((x+(8 if int(z//17)%2 else 0))%16-8,z%17-8.5))),
'lame':lambda z,x,f:float(1-ss(.75,1.05,math.hypot(((x+(11 if int(z//26)%2 else 0))%22-11+.35*(z%26-13)*(1 if x>0 else -1))/3.6,(z%26-13)/9.5))),
'ferri':lambda z,x,f:float(1-ss(4.6,5.8,math.hypot(abs(x)-(21 if f>.5 else 15),(z%33)-16))) if not .36<f<.52 else 0.0,
'spina':lambda z,x,f:float(ss(.26,.40,tri((z+1.0*abs((x%22)-11))/7.0))),
'liscia':lambda z,x,f:1.0 if not .52<f<.86 else float(ss(.2,.4,tri(z/5)))*.35+.65}
L_=235.
# forme dei pezzi: distanza dal bordo, in metri (F dal tallone alla punta, y altezza, x di lato)
M_=np.minimum
def linguetta(F,y,x,ax,L,f0,f1,**k):return M_(.0125-ax,M_((f0+.02-F)*L,(F-f1+.30)*L))
def laccia(w=.027,giu=0):
    return lambda F,y,x,ax,L,f0,f1,**k:M_(M_(ax-.0098,w+.010*k['ss'](f0,f1,F)-ax),M_(M_((f0+.012-F)*L,(F-f1+.22)*L),y-.022))
def fascione(h0=.021,h1=.034,da=.50):   # gira attorno alla punta
    return lambda F,y,x,ax,L,**k:M_(h0+(h1-h0)*k['ss'](.80,1.0,F)-y,(F-da)*L+(.020-y)*.9)
def tallone(a=.25,b=.9,h=9):return lambda F,y,x,ax,L,**k:M_((a-F)*L-(y-.02)*b+0*x,h-y)
def linguella(F,y,x,ax,L,alto,**k):return M_(.0115-ax,M_((.2-F)*L,y-.022))     # striscia dietro
def fianco(F,y,x,ax,L,f0,f1,**k):return M_(M_((.52-F)*L+(y-.02)*.6,(F-.12)*L),.046-y)
def vento(k0=0,sp=.0062):   # il nostro marchio: un soffio di vento che si assottiglia
    def m(F,y,x,ax,L,**k):
        t=np.clip((F-.27)/.40,0,1);c=.041-k0*.0125-.021*t**1.5+.006*np.sin(t*math.pi);w=sp*np.sin(np.clip(t,0,1)**.55*math.pi)**.8;return np.where((F>.27)&(F<.67)&(ax>.018),w-np.abs(y-c),-1)
    return m
def fianco2(F,y,x,ax,L,**k):return M_(M_((.56-F)*L+(y-.015)*.5,(F-.10)*L),.036-y)
def puntaU(F,y,x,ax,L,f0,**k):return M_((F-f0-.035)*L-ax*ax*7,y-.0245)      # inserto a U sulla punta
def punta_dritta(F,y,x,ax,L,f0,**k):return (F-f0-.050)*L+ax*.10
def puntale(da=.80,c=.35):return lambda F,y,x,ax,L,**k:(F-da)*L-ax*c*.0+ax*ax*4
SCARPE={'sneaker':dict(suola=.019,disegno='zig',alto=.064,sella=.009,lacci=1,bordo=.0028,punta=.021,dietro=.008,punta_h=.034,gonfio=.007,linguetta=.020,collo=.0046,cuci_suola=1,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(fascione(.019,.026,.58),'punta','cuoio',dict(e=.0014,cuci='filo')),(laccia(),'fascia','cuoio',dict(e=.0016,cuci='filo')),(tallone(.22),'tallone','cuoio',dict(e=.0016,cuci='filo'))]),
# bassa in camoscio, suola di gomma color caramello, due soffi sul fianco
'campus':dict(suola=.018,disegno='punti',alto=.063,sella=.009,lacci=1,bordo=.0028,punta=.021,dietro=.008,punta_h=.034,gonfio=.006,linguetta=.020,collo=.0046,cuci_suola=1,solco=.0026,pezze=[(linguetta,'lingua','camoscio',dict(e=.0008)),(punta_dritta,'punta','camoscio',dict(e=.0011,cuci='filo')),(laccia(.025),'fascia','camoscio',dict(e=.0015,cuci='filo')),(tallone(.20,.7),'tallone','pelle_liscia',dict(e=.0014,cuci='filo')),(vento(-.45,.0044),'segno','pelle_liscia',dict(e=.0012)),(vento(.75,.0044),'segno','pelle_liscia',dict(e=.0012))]),
# tutta in pelle, suola alta, punta traforata, fascioni sovrapposti
'forza':dict(tratti=1,suola=.0225,disegno='cerchi',alto=.066,bordo=.0030,punta_h=.036,fori=1,solco=.0026,lacci=1,punta=.021,dietro=.009,largo=.003,tondo=2.25,gonfio=.0062,linguetta=.024,sella=.011,collo=.0046,cuci_suola=1,risale=.007,pezze=[(linguetta,'lingua','tela',dict(e=.0010)),(fianco2,'fianco','pelle_liscia',dict(e=.0010,cuci='filo')),(fascione(.017,.027,.50),'punta','pelle_liscia',dict(e=.0018,cuci='filo')),(laccia(.023),'fascia','pelle_liscia',dict(e=.0019,cuci='filo')),(tallone(.23,.35,.040),'tallone','pelle_liscia',dict(e=.0018,cuci='filo')),(linguella,'segno','pelle_liscia',dict(e=.0024))]),
# due colori a blocchi
'dunk':dict(tratti=1,suola=.0195,disegno='zig',alto=.065,bordo=.0026,punta_h=.034,fori=1,solco=.0024,lacci=1,punta=.021,dietro=.009,largo=.003,tondo=2.25,gonfio=.0062,linguetta=.024,sella=.011,collo=.0046,cuci_suola=1,risale=.007,pezze=[(linguetta,'lingua','tela',dict(e=.0010)),(fascione(.013,.025,.56),'punta','pelle_liscia',dict(e=.0016,cuci='filo')),(laccia(.021),'fascia','pelle_liscia',dict(e=.0017,cuci='filo')),(tallone(.21,.55),'tallone','pelle_liscia',dict(e=.0016,cuci='filo'))]),
# scarponcino color grano: camoscio, collo imbottito, carrarmato
'scarponcino':dict(suola=.034,disegno='carro',alto=.158,lacci=1,bordo=.0052,punta=.015,punta_h=.054,gonfio=.010,solco=.0075,denti=.0030,largoG=.017,collo=.0110,cuci_suola=1,tacchetto=.007,pezze=[(linguetta,'lingua','camoscio',dict(e=.0008)),(puntaU,'tomaia','camoscio',dict(e=.0014,cuci='filo')),(laccia(.030),'fascia','camoscio',dict(e=.0017,cuci='filo')),(tallone(.27,.35),'tallone','camoscio',dict(e=.0016,cuci='filo'))]),
# stivale nero classico, liscio, tacco basso
'stivale':dict(suola=.024,disegno='liscia',alto=.315,bordo=.0032,punta=.018,punta_h=.040,gonfio=.007,largoG=.022,grinze=.0010,tacchetto=.013,cuci_suola=1,collo=.0036,tondo=2.2,risale=.005,pezze=[(tallone(.17,.25),'tomaia','lucida',dict(e=.0012,cuci='filo')),(linguella,'tomaia','lucida',dict(e=.0018))]),
'chelsea':dict(suola=.026,disegno='liscia',alto=.140,bordo=.0034,punta=.016,punta_h=.042,gonfio=.006,largoG=.006,grinze=.0006,tacchetto=.012,cuci_suola=1,pezze=[(tallone(.17,.25),'tomaia','lucida',dict(e=.0012,cuci='filo'))]),
'stivaletto':dict(suola=.032,disegno='carro',alto=.175,lacci=1,bordo=.0045,punta=.013,punta_h=.052,gonfio=.010,solco=.006,denti=.0024,largoG=.014,collo=.0070,cuci_suola=1,tacchetto=.007,pezze=[(linguetta,'lingua','cuoio',dict(e=.0008)),(punta_dritta,'punta','cuoio',dict(e=.0015,cuci='filo')),(laccia(.030),'fascia','cuoio',dict(e=.0017,cuci='filo')),(tallone(.26,.35),'tallone','cuoio',dict(e=.0016,cuci='filo'))]),
# da ballo: zeppa e stivaletto lucido
'zeppa':dict(suola=.046,disegno='liscia',alto=.128,bordo=.0030,punta=.015,punta_h=.044,gonfio=.006,largoG=.006,grinze=.0005,tacchetto=.016,cuci_suola=1,risale=.007,pezze=[(tallone(.17,.25),'tomaia','lucida',dict(e=.0012,cuci='filo'))]),
'pantofola':dict(suola=.018,disegno='punti',alto=.060,scollo=.9,bordo=.006,punta=.016,punta_h=.056,gonfio=.010,pelo=1,tondo=2.9,solco=.002,arco=.001),
'ballerina':dict(taglio=(.050,.026,.70),suola=.009,disegno='liscia',alto=.078,punta=.010,punta_h=.034,gonfio=.003,arco=.006,solco=.0012),
'mocassino':dict(suola=.016,disegno='onde',alto=.062,scollo=.7,punta=.012,punta_h=.040,gonfio=.005,arco=.005,solco=.002),
'sandalo':dict(suola=.018,disegno='cerchi',aperta=1,alto=0,bordo=.004,punta=.010,fasce=[(.68,.79,.35),(.50,.60,-.25)]),
'gomma':dict(suola=.026,disegno='carro',alto=.270,bordo=.004,punta=.012,punta_h=.054,gonfio=.012,solco=.005,largoG=.034,grinze=.0002),
# 2026: suole alte, corsa retro', anfibi, tacchi veri, sandali da casa
'runner':dict(suola=.025,disegno='onde',alto=.066,sella=.009,lacci=1,bordo=.0028,punta=.021,dietro=.008,punta_h=.034,gonfio=.007,linguetta=.020,collo=.0046,cuci_suola=1,solco=.0042,denti=.0012,risale=.010,pezze=[(linguetta,'lingua','tela',dict(e=.0010)),(fascione(.013,.024,.55),'punta','camoscio',dict(e=.0016,cuci='filo')),(laccia(.024),'fascia','camoscio',dict(e=.0017,cuci='filo')),(vento(-.55,.0036),'segno','lucida',dict(e=.0020)),(vento(.05,.0036),'segno','lucida',dict(e=.0020)),(vento(.65,.0036),'segno','lucida',dict(e=.0020)),(tallone(.24,.55),'tallone','lucida',dict(e=.0017,cuci='filo'))]),
'anfibio':dict(suola=.027,alto=.185,disegno='carro',lacci=1,bordo=.0040,punta=.019,dietro=.007,tondo=2.3,punta_h=.054,gonfio=.007,solco=.0060,denti=.0014,largoG=.0085,collo=.0046,cuci_suola=1,tacchetto=.007,stringa=1,grinzeG=.0008,pezze=[(linguetta,'lingua','lucida',dict(e=.0008)),(laccia(.024),'fascia','lucida',dict(e=.0016,cuci='filo')),(tallone(.22,.35),'tallone','lucida',dict(e=.0016,cuci='filo'))]),
# stivali anfibi: stringati fino a meta' polpaccio
'anfibione':dict(suola=.027,alto=.295,disegno='carro',lacci=1,bordo=.0040,punta=.019,dietro=.007,tondo=2.3,punta_h=.054,gonfio=.007,solco=.0060,denti=.0014,largoG=.0085,collo=.0046,cuci_suola=1,tacchetto=.007,stringa=1,grinzeG=.0008,pezze=[(linguetta,'lingua','lucida',dict(e=.0008)),(laccia(.024),'fascia','lucida',dict(e=.0016,cuci='filo')),(tallone(.22,.35),'tallone','lucida',dict(e=.0016,cuci='filo'))]),
'maryjane':dict(suola=.020,tacco=.040,stretto=.86,disegno='liscia',alto=.078,taglio=(.050,.027,.70),bordo=.0014,punta=.012,punta_h=.036,gonfio=.003,solco=.0014,tondo=2.4,cinturino=[.50]),
'decollete':dict(suola=.010,tacco=.055,stretto=.58,disegno='liscia',alto=.078,taglio=(.050,.022,.74),punta=.022,punta_h=.030,gonfio=.0025,solco=.0010,tondo=1.95),
# tacco a spillo e anfibi corazzati: le scarpe delle piu' cattive
'spillo':dict(filo=1,suola=.009,tacco=.078,stretto=.30,disegno='liscia',alto=.078,taglio=(.050,.022,.76),punta=.026,punta_h=.029,gonfio=.0025,solco=.0010,tondo=1.85),
'corazza':dict(suola=.040,alto=.300,disegno='carro',lacci=1,bordo=.0050,punta=.020,dietro=.008,tondo=2.4,punta_h=.056,gonfio=.0140,solco=.0085,denti=.0032,largoG=.0170,collo=.0046,cuci_suola=1,tacchetto=.012,stringa=1,grinzeG=.0008,pezze=[(linguetta,'lingua','lucida',dict(e=.0008)),(laccia(.024),'fascia','lucida',dict(e=.0016,cuci='filo')),(tallone(.24,.35),'tallone','metallo',dict(e=.0018))]),
'tronchetto':dict(suola=.016,tacco=.050,stretto=.78,disegno='liscia',alto=.120,bordo=.0014,punta=.018,punta_h=.038,gonfio=.005,largoG=.006,grinze=.0006,solco=.0014,tondo=2.1,pezze=[(tallone(.17,.25),'tomaia','lucida',dict(e=.0012,cuci='filo'))]),
'birk':dict(suola=.023,disegno='onde',aperta=1,alto=0,bordo=.006,punta=.013,solco=.0030,fibbie=1,fasce=[(.455,.575,.10),(.635,.765,-.10)]),
'nuvola':dict(suola=.040,disegno='cerchi',aperta=1,alto=0,bordo=.008,punta=.015,solco=.0034,fasce=[(.43,.74,.05)]),
'ciabatta':dict(suola=.020,disegno='onde',aperta=1,alto=0,bordo=.006,punta=.012,fasce=[(.50,.80,.4)])}
# 2027: alte di tela, texani, stivali col tacco, derby, da sentiero, zoccoli, sabot, da terrazza, senza lacci
SCARPE.update(
alta=dict(suola=.0195,disegno='rombi',alto=.128,lacci=1,bordo=.0030,punta=.019,dietro=.008,punta_h=.036,gonfio=.006,linguetta=.014,collo=.0042,largoG=.004,cuci_suola=1,solco=.0026,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(laccia(.022),'fascia','tela',dict(e=.0015,cuci='filo')),(linguella,'segno','pelle_liscia',dict(e=.0016,cuci='filo'))]),
texano=dict(suola=.013,tacco=.034,stretto=.84,disegno='liscia',alto=.285,bordo=.0030,punta=.024,punta_h=.036,gonfio=.005,largoG=.022,grinze=.0008,cuci_suola=1,collo=.0036,tondo=1.95,risale=.008,solco=.0014,pezze=[(tallone(.20,.25),'tallone','cuoio',dict(e=.0013,cuci='filo')),(linguella,'segno','cuoio',dict(e=.0018,cuci='filo'))]),
stivalone=dict(suola=.013,tacco=.050,stretto=.74,disegno='liscia',alto=.345,bordo=.0014,punta=.018,punta_h=.036,gonfio=.005,largoG=.018,grinze=.0010,collo=.0034,tondo=2.1,solco=.0014,pezze=[(tallone(.17,.25),'tomaia','lucida',dict(e=.0012,cuci='filo')),(linguella,'tomaia','lucida',dict(e=.0016))]),
derby=dict(suola=.026,disegno='carro',alto=.068,sella=.008,lacci=1,bordo=.0042,punta=.017,dietro=.007,punta_h=.038,gonfio=.006,linguetta=.014,collo=.0040,cuci_suola=1,tacchetto=.008,solco=.0052,tondo=2.3,pezze=[(linguetta,'lingua','lucida',dict(e=.0008)),(punta_dritta,'punta','lucida',dict(e=.0011,cuci='filo')),(laccia(.026),'fascia','lucida',dict(e=.0016,cuci='filo')),(tallone(.20,.6),'tallone','lucida',dict(e=.0014,cuci='filo'))]),
trail=dict(suola=.027,disegno='esagoni',alto=.072,sella=.009,lacci=1,bordo=.0034,punta=.020,dietro=.009,punta_h=.036,gonfio=.007,linguetta=.020,collo=.0060,cuci_suola=1,solco=.0052,denti=.0016,risale=.011,pezze=[(linguetta,'lingua','tela',dict(e=.0010)),(fascione(.022,.034,.46),'punta','gomma',dict(e=.0016)),(laccia(.022),'fascia','camoscio',dict(e=.0017,cuci='filo')),(tallone(.23,.45),'tallone','gomma',dict(e=.0018)),(vento(.30,.0060),'segno','lucida',dict(e=.0018))]),
terrazza=dict(suola=.0165,disegno='soffi',alto=.060,sella=.008,lacci=1,bordo=.0024,punta=.020,dietro=.007,punta_h=.031,gonfio=.005,linguetta=.018,collo=.0040,cuci_suola=1,solco=.0024,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(puntaU,'punta','camoscio',dict(e=.0010,cuci='filo')),(laccia(.023),'fascia','pelle_liscia',dict(e=.0013,cuci='filo')),(tallone(.17,.8),'tallone','pelle_liscia',dict(e=.0014,cuci='filo')),(vento(0,.0062),'segno','pelle_liscia',dict(e=.0014))]),
senzalacci=dict(suola=.019,disegno='stelle',alto=.062,scollo=.5,bordo=.0030,punta=.019,dietro=.007,punta_h=.036,gonfio=.006,collo=.0042,cuci_suola=1,solco=.0028,pezze=[(fascione(.017,.026,.62),'punta','pelle_liscia',dict(e=.0013,cuci='filo')),(tallone(.17,.6),'tallone','pelle_liscia',dict(e=.0013,cuci='filo'))]),
# 2028: tacchetti da calcio, stivali con la zeppa altissima, mocassini carrarmato, sandali col tacco a blocco
calcio=dict(suola=.021,disegno='borchie',alto=.064,sella=.009,lacci=1,bordo=.0016,punta=.019,dietro=.007,punta_h=.032,gonfio=.005,linguetta=.018,collo=.0042,cuci_suola=1,solco=.0125,tondo=2.15,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(laccia(.022),'fascia','pelle_liscia',dict(e=.0013,cuci='filo')),(linguella,'segno','pelle_liscia',dict(e=.0014,cuci='filo')),(tallone(.20,.6),'tallone','lucida',dict(e=.0016,cuci='filo'))]),
plateau=dict(suola=.062,disegno='carro',alto=.330,lacci=1,bordo=.0040,punta=.019,dietro=.008,tondo=2.4,punta_h=.056,gonfio=.0115,solco=.0090,denti=.0030,largoG=.0150,collo=.0046,cuci_suola=1,tacchetto=.020,stringa=1,grinzeG=.0008,pezze=[(linguetta,'lingua','lucida',dict(e=.0008)),(laccia(.024),'fascia','lucida',dict(e=.0016,cuci='filo')),(tallone(.24,.35),'tallone','lucida',dict(e=.0018,cuci='filo'))]),
loafer=dict(suola=.038,disegno='carro',alto=.064,scollo=.7,bordo=.0046,punta=.016,punta_h=.044,gonfio=.006,tacchetto=.013,solco=.0078,denti=.0026,cuci_suola=1,tondo=2.3,pezze=[(puntaU,'punta','lucida',dict(e=.0011,cuci='filo'))]),
blocco=dict(suola=.016,tacco=.060,stretto=.82,disegno='liscia',aperta=1,alto=0,bordo=.0022,punta=.007,solco=.0012,tondo=2.1,fasce=[(.43,.51,.04),(.575,.70,-.05)]),
# sandali col tacco, tutti cinturini: due davanti, due incroci sul collo del piede, tre giri alla caviglia
cinghie=dict(suola=.011,tacco=.070,stretto=.46,disegno='liscia',aperta=1,alto=0,bordo=.0016,punta=.007,solco=.0010,tondo=2.05,fasce=[],nastri=[(.690,.690,.0080,.0012),(.630,.630,.0080,.0010),(.600,.470,.0070,.0006),(.470,.600,.0070,.0026),(.520,.380,.0070,.0006),(.380,.520,.0070,.0026)],giri=[(.004,.0080,.22),(.026,.0080,0),(.046,.0080,0)]),
zoccolo=dict(suola=.024,tacco=.030,stretto=.90,disegno='cuori',aperta=1,alto=0,bordo=.0040,punta=.009,solco=.0024,fasce=[(.50,.80,.06)]),
mule=dict(suola=.011,tacco=.045,stretto=.66,disegno='liscia',aperta=1,alto=0,bordo=.0016,punta=.007,solco=.0010,tondo=2.1,fasce=[(.56,.76,.05)]))
# 2029: la bassa e affusolata di oggi, la ballerina-sneaker coi due cinturini, il sabot da ginnastica
SCARPE.update(
retro=dict(suola=.0140,disegno='esagoni',alto=.056,sella=.007,lacci=1,bordo=.0016,punta=.022,dietro=.007,punta_h=.029,gonfio=.0045,linguetta=.018,collo=.0036,cuci_suola=1,solco=.0018,tondo=2.02,risale=.006,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(puntaU,'punta','camoscio',dict(e=.0011,cuci='filo')),(laccia(.021),'fascia','pelle_liscia',dict(e=.0012,cuci='filo')),(linguella,'segno','pelle_liscia',dict(e=.0013,cuci='filo')),(tallone(.17,.7),'tallone','camoscio',dict(e=.0013,cuci='filo'))]),
balletto=dict(suola=.0130,disegno='soffi',alto=.078,taglio=(.050,.028,.70),bordo=.0018,punta=.014,punta_h=.036,gonfio=.0058,arco=.002,solco=.0016,tondo=2.25,cuci_suola=1,cinturino=[.49,.605]),
ginnica=dict(suola=.0185,disegno='zig',aperta=1,alto=0,bordo=.0030,punta=.012,solco=.0026,fasce=[(.40,.82,.06)]))
# 2030: una scarpa per ogni giocatrice. Pallavolo (gomma chiara, leggere), basket (alte, imbottite), calcio (tacchetti tondi, lame, ferri)
SCARPE.update(
volo=dict(suola=.0200,disegno='spina',alto=.062,sella=.008,lacci=1,bordo=.0026,punta=.020,dietro=.007,punta_h=.033,gonfio=.0055,linguetta=.018,collo=.0044,cuci_suola=1,solco=.0026,risale=.009,tondo=2.2,pezze=[(linguetta,'lingua','tela',dict(e=.0009)),(fascione(.018,.036,.60),'punta','gomma',dict(e=.0015)),(laccia(.020),'fascia','pelle_liscia',dict(e=.0013,cuci='filo')),(vento(.1,.0060),'segno','lucida',dict(e=.0016)),(tallone(.22,.7),'tallone','pelle_liscia',dict(e=.0015,cuci='filo'))]),
voloalta=dict(suola=.0200,disegno='cerchi',alto=.104,lacci=1,bordo=.0026,punta=.019,dietro=.007,punta_h=.034,gonfio=.006,linguetta=.016,collo=.0052,largoG=.005,cuci_suola=1,solco=.0026,risale=.008,pezze=[(linguetta,'lingua','tela',dict(e=.0009)),(laccia(.023),'fascia','pelle_liscia',dict(e=.0015,cuci='filo')),]),
indoor=dict(suola=.0160,disegno='esagoni',alto=.056,sella=.007,lacci=1,bordo=.0018,punta=.021,dietro=.007,punta_h=.030,gonfio=.0048,linguetta=.020,collo=.0038,cuci_suola=1,solco=.0022,tondo=2.1,risale=.006,pezze=[(linguetta,'lingua','tela',dict(e=.0008)),(linguella,'segno','lucida',dict(e=.0013)),(vento(.65,.0042),'segno','lucida',dict(e=.0016)),(vento(-.35,.0042),'segno','lucida',dict(e=.0016))]),
parquet=dict(tratti=1,suola=.0225,disegno='spina',alto=.138,lacci=1,bordo=.0030,punta=.021,dietro=.009,punta_h=.037,largo=.003,tondo=2.25,gonfio=.0070,linguetta=.022,collo=.0070,largoG=.006,cuci_suola=1,fori=1,solco=.0030,risale=.008,pezze=[(linguetta,'lingua','tela',dict(e=.0010)),(laccia(.023),'fascia','pelle_liscia',dict(e=.0017,cuci='filo')),(vento(.1,.0070),'segno','lucida',dict(e=.0021))]),
mezza=dict(suola=.0215,disegno='stelle',alto=.108,lacci=1,bordo=.0028,punta=.020,dietro=.008,punta_h=.035,tondo=2.2,gonfio=.0062,linguetta=.020,collo=.0062,largoG=.005,cuci_suola=1,solco=.0028,risale=.009,pezze=[(linguetta,'lingua','tela',dict(e=.0009)),(laccia(.023),'fascia','camoscio',dict(e=.0015,cuci='filo')),(vento(-.2,.0044),'segno','lucida',dict(e=.0019)),(vento(.4,.0044),'segno','lucida',dict(e=.0019))]),
tondi=dict(SCARPE['calcio'],suola=.0215,solco=.0136,campo=.0120),
calzino=dict(suola=.0215,disegno='lame',alto=.150,bordo=.0014,punta=.020,dietro=.006,punta_h=.031,gonfio=.0036,collo=.0030,largoG=.001,cuci_suola=1,solco=.0136,campo=.0120,tondo=2.05,pezze=[(vento(.1,.0090),'segno','lucida',dict(e=.0011)),]),
lama=dict(suola=.0215,disegno='lame',alto=.060,sella=.008,lacci=1,bordo=.0014,punta=.021,dietro=.006,punta_h=.030,gonfio=.0042,linguetta=.014,collo=.0036,cuci_suola=1,solco=.0136,campo=.0120,tondo=2.05,pezze=[(linguetta,'lingua','tela',dict(e=.0007)),(vento(-.3,.0050),'segno','lucida',dict(e=.0012)),(vento(.35,.0050),'segno','lucida',dict(e=.0012)),(tallone(.19,.7),'tallone','lucida',dict(e=.0014,cuci='filo'))]),
ferri=dict(suola=.0235,disegno='ferri',alto=.068,sella=.009,lacci=1,bordo=.0018,punta=.019,dietro=.008,punta_h=.033,gonfio=.0054,linguetta=.026,collo=.0046,cuci_suola=1,solco=.0154,campo=.0138,tondo=2.2,pezze=[(linguetta,'lingua','pelle_liscia',dict(e=.0010)),(laccia(.024),'fascia','lucida',dict(e=.0015,cuci='filo')),(tallone(.24,.5),'tallone','lucida',dict(e=.0018,cuci='filo'))]))
# 2031: quindici modelli nuovi, dalla scarpa da papa' al doposci
_d=lambda b,**k:dict(SCARPE[b],**k)
SCARPE.update(
paparina=_d('runner',suola=.036,gonfio=.0115,solco=.0062,risale=.013,bordo=.0040,tondo=2.35,collo=.0070,disegno='esagoni'),
larga=_d('campus',suola=.022,gonfio=.0125,collo=.0110,linguetta=.032,tondo=2.45,punta=.023,disegno='rombi'),
spugna=dict(suola=.030,disegno='punti',aperta=1,alto=0,bordo=.0070,punta=.016,solco=.0030,tondo=2.6,fasce=[(.44,.86,.03)],giri=[(-.030,.0120,.10)]),
pescatora=dict(suola=.026,disegno='carro',aperta=1,alto=0,bordo=.0046,punta=.011,solco=.0052,fibbie=1,fasce=[(.44,.52,.0),(.555,.635,.0),(.67,.75,.0),(.785,.86,.0)],giri=[(.006,.0090,.10)]),
altissima=dict(suola=.056,disegno='onde',aperta=1,alto=0,bordo=.0060,punta=.012,solco=.0050,fasce=[(.46,.56,.06),(.62,.77,-.05)],giri=[(.010,.0100,.10)]),
gattina=_d('decollete',tacco=.032,stretto=.50,tondo=1.85),
bambola=_d('maryjane',suola=.046,tacco=.030,stretto=.92,disegno='carro',solco=.0070,cinturino=[.47,.585],tondo=2.45,bordo=.0036),
motociclista=_d('chelsea',pieno=1,suola=.034,alto=.150,disegno='carro',solco=.0070,denti=.0024,tacchetto=.014,largoG=.006,grinze=.0010,tondo=2.3),
texanino=_d('texano',pieno=.45,alto=.155,tacco=.038,largoG=.010),
doposci=_d('stivaletto',pieno=1,suola=.044,alto=.225,gonfio=.0190,largoG=.030,collo=.0140,solco=.0070,tondo=2.6,disegno='esagoni',grinze=.0016),
pozzanghera=_d('gomma',pieno=.8,alto=.135,suola=.030,largoG=.010,disegno='rombi'),
corda=dict(suola=.026,disegno='onde',alto=.060,scollo=.8,punta=.013,punta_h=.036,gonfio=.004,arco=.002,solco=.0036,bordo=.0030,tondo=2.35),
calzastivale=_d('stivalone',pieno=.35,alto=.170,tacco=.062,stretto=.50,largoG=.006,tondo=1.95,grinze=.0005),
sentiero=_d('trail',alto=.140,largoG=.008,collo=.0095,suola=.030,tacchetto=.006,disegno='carro'),
razzo=_d('volo',suola=.040,risale=.016,gonfio=.0050,punta=.022,tondo=2.1,disegno='spina'))
def CAMPO(a,b,s_='#f3efe6',u='#c08a52',m='tela'):return dict(tomaia=a,suola=s_,sotto=u,mat=m,punta=b,fascia=b,tallone=b,segno=b,lingua=a,collo=a,mat_collo='tela',lacci='#f6f3ec',filo='#ffffff')
def TACCH(a,b,u='#e9e4d6',s_='#17181c',m='pelle_liscia'):return dict(tomaia=a,suola=s_,sotto=u,mat=m,punta=b,fascia=a,tallone=b,segno=b,lingua=a,collo=a,mat_collo='tela',lacci=b,filo=b)
def RETRO(a,b,c_='#c08a52',l=None):return dict(tomaia=a,suola=c_,sotto=c_,mat='tela',punta=b,fascia=b,tallone=b,segno=l or '#f6f3ec',lingua=a,collo=a,mat_collo='tela',lacci=l or '#f6f3ec',filo='#efe6d6')
def BALL(a,s_='#f3efe6',m='raso'):return dict(tomaia=a,suola=s_,sotto='#b9865a',mat=m,filo=a)
def ALTA(a,b='#f6f3ec'):return dict(tomaia=a,suola='#f6f3ec',sotto='#b5713f',mat='tela',punta=b,fascia=a,segno=b,lingua=a,collo=a,mat_collo='tela',lacci=b,filo=b)
def TEX(a,b=None):b=b or a;return dict(tomaia=a,suola='#3a271d',sotto='#8a6248',mat='cuoio',punta=b,tallone=b,segno=b,collo=b,filo='#ecd6a4')
def DERB(a='#1b181b',f='#d8b04a'):return dict(tomaia=a,suola='#17151a',sotto='#3a3532',mat='lucida',punta=a,fascia=a,tallone=a,lingua=a,collo=a,lacci=a,filo=f)
def TRAIL(a,b,c_='#26272c'):return dict(tomaia=a,suola=c_,sotto=b,mat='tela',punta=c_,fascia=b,tallone=c_,segno=b,lingua=a,collo=a,mat_collo='tela',lacci=b,filo='#e8e0d0')
def TERR(a,b):return dict(tomaia=a,suola='#b9793f',sotto='#a5672f',mat='pelle_liscia',punta=b,fascia=a,tallone=b,segno=b,lingua=a,collo=a,mat_collo='pelle_liscia',lacci='#f6f3ec',filo='#efe6d6')
def SLIP(a,b='#f6f3ec'):return dict(tomaia=a,suola='#f6f3ec',sotto=a,mat='tela',punta=b,tallone=b,collo=b,filo=a)
def CALC(a,b):return dict(tomaia=a,suola='#17181c',sotto='#e9e4d6',mat='pelle_liscia',fascia=a,tallone='#17181c',segno=b,lingua=a,collo='#17181c',mat_collo='tela',lacci=b,filo=b)
def PLAT(a='#17151a',c_='#121114'):return dict(tomaia=a,suola=c_,sotto='#3a3532',mat='lucida',punta=a,fascia=a,tallone=a,lingua=a,collo=a,lacci='#e9e2d4',filo='#e9e2d4')
def LOAF(a='#17151a'):return dict(tomaia=a,suola='#15131a',sotto='#3a3532',mat='lucida',punta=a,collo=a,filo='#d8b04a')
def LEGNO(a,m='cuoio'):return dict(tomaia=a,suola='#c49360',sotto='#a87443',soletta='#d9b48a',mat=m)
def RUN(a,b,s_='#f3efe6'):return dict(tomaia=a,suola=s_,sotto='#8a5a3c',mat='tela',punta=b,fascia=b,tallone=b,segno=b,lingua=a,collo=a,mat_collo='tela',lacci=a,filo='#ffffff')
def VERN(a,b='#1a171b',m='lucida'):return dict(filo='#c9a27a',tomaia=a,suola=b,sotto='#8a6248',mat=m)
def BIRK(a,m='camoscio'):return dict(tomaia=a,suola='#c79a68',sotto='#4a3b32',soletta='#d9b48a',mat=m)
def leggings(s,col,mat='maglia',giu=-.030):
    """aderenti ma coprenti, dalla vita alla caviglia: sopra va sempre qualcosa di lungo"""
    N=s.N;vita=N['C_Hips'][1]+.075;ca=N['L_Foot'][1]+giu;s.capo(lambda p,b:p[1]<vita and p[1]>ca-.03 and('Leg' in b or b in('C_Hips','C_Spine') or 'Foot' in b) and 'Arm' not in b,lambda p,b:.0042 if p[1]<N['L_UpperLeg'][1] else .0075,5,mat,col,1,(.0005,50),.0028,3,dritto=-ca);s.fine_pant=ca;s.sup[-1]['tipo']='calza'
def tunica(s,col,mat,collo_=.030,cap=0,lung=.27):
    """maglione lungo che cade dritto fino a meta' coscia, come un vestitino di lana"""
    y=s.N['C_Hips'][1]+.075;g=maglia(s,col,mat=mat,largo=.024,orlo_y=.045);gonna(s,y+.004,lung,col,mat=mat,largo=.030,w0=.027,corti=False)
    if cap:cappuccio(s,col)
    else:colletto(s,g,col,h=collo_)
    return g
def collant(s,col,mat='maglia'):
    """collant coprenti: tutta la gamba e il piede, fin sotto la gonna"""
    calze(s,col,s.N['L_UpperLeg'][1]-.14,mat,1)
NERI=dict(tomaia='#17161a',suola='#100f12',sotto='#3a3438',mat='lucida',filo='#2c2a30',collo='#17161a')
def CORA(a='#1b1a1f',m='#b9bcc4',f='#c9ccd4'):return dict(tomaia=a,suola='#121115',sotto='#2c2829',mat='lucida',filo=f,collo=a,lingua=a,fascia=a,punta=m,tallone=m,lacci=f)
def ANFI(a='#1b1a1f',f='#d8b04a',l='#17161a'):return dict(tomaia=a,suola='#141317',sotto='#33302f',mat='lucida',filo=f,collo=a,lingua=a,fascia=a,punta=a,tallone=a,lacci=l)
GRANO=dict(tomaia='#c88b45',suola='#8a5a34',sotto='#6a452c',mat='camoscio',lingua='#b87c3a',collo='#4a2f22',lacci='#d8b25a',filo='#f0d9a0',mat_collo='pelle_liscia')
def CAMPUS(a,b='#f6f3ec',s_='#c98a4e'):return dict(tomaia=a,suola=s_ if s_ else b,sotto='#b87840',mat='camoscio',segno=b,tallone=b,lingua=a,punta=a,fascia=a,collo=a,mat_collo='camoscio',lacci=b,filo='#e8e0d0')
def FORZA(a='#f7f5f0',b='#f7f5f0',s_='#f7f5f0'):return dict(tomaia=a,suola=s_,sotto=b if b!=a else '#e4dfd4',mat='pelle_liscia',punta=a,fianco=a,fascia=a,tallone=a,segno=b,lingua=a,collo=a,lacci=a,filo='#c4bcae')
def DUNK(a,b='#f7f5f0'):return dict(tomaia=b,suola='#fbf9f4',sotto=a,mat='pelle_liscia',punta=a,fascia=a,tallone=a,segno=a,lingua=b,collo=a,lacci=a,filo='#ffffff')
DONNA=dict(gamba=1.05,braccio=1.03,busto=1.03,spalle=1.02,bacino=1.04,vita=1.02,collo=1.05,grosso=1.03,mani=1.0,piedi=1.0,testa=.93,cosce=.19,polpacci=.15,petto=.55,volto='female',pelle='#ffffff')
UOMO=dict(gamba=1.14,braccio=1.12,busto=1.14,spalle=1.20,bacino=1.02,vita=1.16,collo=1.10,collog=1.22,grosso=1.13,arti=1.04,mani=1.14,piedi=1.14,testa=.97,cosce=.12,polpacci=.17,petto=.12,volto='maleface',pelle='#ffffff')
def pantaloni(s,col,mat='denim',taglio=.011,fondo=.058,lung=None,seme=2,barile=0,tasche=0):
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
                    cx=lerp(a[0],u[0],t);cz=lerp(a[2],u[2],t);x,z=V[i,0]-cx,V[i,2]-cz;r=math.hypot(x,z)+1e-6;R=lerp(fondo*1.10,fondo*1.30,t)*s.o['grosso']*(1+barile*(1-float(ss(.05,.55,t))));k=lerp(1,max(r,R)/r if t>.12 else lerp(R,max(r,R),t/.12)/r,min(1,g)*(1-float(ss(.30,.62,t))));V[i,0]=cx+x*k;V[i,2]=cz+z*k;continue
                t=np.clip((a[1]-V[i,1])/(a[1]-b[1]),0,1);cx=lerp(a[0],b[0],t);cz=lerp(a[2]+.004,b[2]+.006,t);x,z=V[i,0]-cx,V[i,2]-cz;r=math.hypot(x,z)+1e-6;R=fondo*s.o['grosso']*lerp(1.10,1,t)*(1+barile*(1-float(ss(.0,.95,t))));k=lerp(1,R/r,min(1,g));V[i,0]=cx+x*k;V[i,2]=cz+z*k
        return liscia(V,s.Gt,3,.5)
    s.capo(lambda p,b:p[1]<vita and p[1]>ca-(.03 if lung is not None and fondo==0 else 0) and ('Leg' in b or b in('C_Hips','C_Spine') or 'Foot' in b) and 'Arm' not in b,lambda p,b:taglio*(1.0 if p[1]<N['C_Hips'][1] else .75),5,mat,col,1,(.0016,34),.004,seme,forma,dritto=-ca if lung is not None and fondo==0 else None)
    s.fine_pant=ca;s.sup[-1]['tipo']='pant'
    if tasche:   # tasconi sulla coscia, con la patta
        V=s.sup[-1]['V'];ya=lerp(kn,N['C_Hips'][1],.30);yb=lerp(kn,N['C_Hips'][1],.62)
        for q,l in (('L',1),('R',-1)):
            sg=np.sign(N[q+'_UpperLeg'][0]);T=albero(s.sup[-1]['V'],s.sup[-1]['F'])
            for y0,y1,e in((ya,yb-.045,.010),(yb-.052,yb,.0145)):
                P=[];n,m=10,8;ok=True
                for j in range(m+1):
                    for i in range(n+1):
                        u=i/n*2-1;v=j/m*2-1;y=lerp(y0,y1,j/m);cz=lerp(N[q+'_LowerLeg'][2],N[q+'_UpperLeg'][2],(y-kn)/(N[q+'_UpperLeg'][1]-kn));h=T.ray_cast((sg*.5,y,cz+u*.066),(-sg,0,0))
                        if h[0] is None:ok=False;break
                        b=min(1,(1-abs(u)**8)*(1-abs(v)**8)*1.6);P.append([h[0][0]+sg*lerp(-.002,e,b),y,cz+u*.066])
                    if not ok:break
                if not ok:continue
                P=np.array(P);F=np.array([t for j in range(m) for i in range(n) for x in [j*(n+1)+i] for t in ([x,x+1,x+n+1],[x+1,x+n+2,x+n+1])])
                if (normali(P,F)[:,0]*sg).sum()<0:F=F[:,::-1]
                s.add(mat,col,P,F,s.pesa(P))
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
    s.sup[-1]['tipo']='maglia';return dict(hem=hem,xs=xs,ny=ny,V=V)
def costa(s,g,col,mat='costina',polsi=True,fondo=True):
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
        if dirz[1]<0:   # l'orlo resta sempre fuori dai pantaloni
            for u in [u for u in s.sup if u['tipo']=='pant']:
                T=albero(u['V'],u['F']);D=np.zeros((L+1,k))
                for q in range(len(X)):
                    d=np.array([X[q,0]-c[0],0,X[q,2]-c[2]]);r=np.linalg.norm(d);d/=r;h=T.ray_cast(tuple(np.array([c[0],X[q,1],c[2]])+d*.45),tuple(-d))
                    if h[0] is not None:D[q//k,q%k]=max(0,math.hypot(h[0][0]-c[0],h[0][2]-c[2])+.0065-r)
                for _ in range(2):D=np.maximum(D,(np.roll(D,1,1)+np.roll(D,-1,1))/2)
                D=np.maximum.accumulate(D[::-1],0)[::-1]*np.linspace(.85,1,L+1)[:,None]
                for q in range(len(X)):
                    d=np.array([X[q,0]-c[0],0,X[q,2]-c[2]]);X[q]+=d/np.linalg.norm(d)*D[q//k,q%k]
        for j in range(L):
            for i in range(k):a,b=j*k+i,j*k+(i+1)%k;F+=[[a,b,a+k],[b,b+k,a+k]]
        F=np.array(F);d=X-np.tile(c,(len(X),1));
        if (normali(X,F)*d).sum()<0:F=F[:,::-1]
        X,F,w=orlo(X,F,[None]*len(X),.004);s.add(mat,col,X,F,s.pesa(X))
    if fondo:banda(Q,np.array([0,-1,0]),.045,.99)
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
def scollatura(V,F,campo,piede,mm):
    """il bordo delle decollete' aderisce al piede con una curva morbida; il fondo resta cucito alla suola"""
    An=[r for r in anelli(F) if len(r)>=30];c0=campo(V);su=min(An,key=lambda r:np.abs(c0[r]).mean());giu=np.array([i for r in anelli(F) if r is not su for i in r if c0[i]>.004],int);V=V.copy();V0=V.copy()
    k=1-ss(.002,.026,c0)
    if len(giu):      # vicino alla suola non si muove niente
        kd=KDTree(len(giu))
        for j,i in enumerate(giu):kd.insert(tuple(V0[i]),j)
        kd.balance();vic=np.array([kd.find(tuple(p))[2] for p in V0])
    else:vic=np.full(len(V),1.)
    lib=ss(.001,.010,vic);D=np.zeros_like(V)
    for i in range(len(V)):
        if k[i]*lib[i]<.02:continue
        d=dista(piede,V[i],.03)
        if d is not None:D[i]=(d[1]+d[2]*mm*.62-V[i])*k[i];D[i,1]*=.15
    V=V+liscia(D,F,4,.5)*lib[:,None];P=V[su];Q=np.vstack([P,P[:1]]);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];t=np.linspace(0,l[-1],161)[:-1];C=np.array([np.interp(t,l,Q[:,j]) for j in range(3)]).T
    for _ in range(14):C=C*.5+(np.roll(C,1,0)+np.roll(C,-1,0))*.25
    C,_=sposta(C,piede,mm*.6,1,.03)
    for _ in range(6):C=C*.5+(np.roll(C,1,0)+np.roll(C,-1,0))*.25
    V[su]=np.array([np.interp(l[:-1],np.r_[t,l[-1]],np.r_[C[:,j],C[:1,j]]) for j in range(3)]).T;bo=V[su].copy()
    for _ in range(5):V=V+(liscia(V,F,1,.5)-V)*(lib*np.clip(k*1.6,0,1))[:,None];V[su]=bo
    X,_=sposta(V,piede,mm*.6,1,.03);V=V+(X-V)*lib[:,None];V[su]=bo
    fe=set(su);usa=np.unique(F)      # niente puntine: nessun punto della tomaia supera il filo della scollatura
    for i in usa:
        if i in fe:continue
        dd=np.linalg.norm(C-V[i],axis=1);j=int(np.argmin(dd));m=len(C)
        if dd[j]>.014:continue
        # fuori dal filo lo decide la perpendicolare alla curva, non l'altezza: sull'arco ripido del tacco la curva sale
        t_=C[(j+2)%m]-C[j-2];t_/=np.linalg.norm(t_)+1e-9;n_=np.array([0,1.,0])-t_*t_[1];n_/=np.linalg.norm(n_)+1e-9;e_=float((V[i]-C[j])@n_)
        if e_>-.0012:V[i]=V[i]-n_*(e_+.0014)
    return V,C
def filo_(V,F,giri):
    """liscia solo i bordi aperti, lungo il loro filo: niente seghetto"""
    V=V.copy()
    for R in anelli(F):
        for _ in range(giri):V[R]=V[R]*.5+(np.roll(V[R],1,0)+np.roll(V[R],-1,0))*.25
    return V
def anelli(F):
    """i bordi aperti, uno per uno, in fila"""
    nx={a:b for a,b in bordi(F)};R=[]
    while nx:
        a=next(iter(nx));L=[a];b=nx.pop(a)
        while b in nx and b!=L[0]:L.append(b);b=nx.pop(b)
        if b!=L[0]:L.append(b)
        if len(L)>5:R.append(L)
    return R
def giacca(s,col,oro,mat='tela',manica='corta',giu=.0,apri=.030,largo=.026,fod='#8a3a22',seme=11,mod=0):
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
    m=s.M[-1];cV,cF,cw=s.cV,s.cF,s.cw;s.sup[-1]['tipo']='giacca'
    s.ultimo=dict(hem=hem,xs=xs,ny=ny,V=V,ap=ap)
    for L in s.prima:
        P=s.primaV[L];
        for _ in range(3):P=(np.roll(P,1,0)+2*P+np.roll(P,-1,0))/4
        s.tubo(*((mat,col,P,.0017) if mod else ('oro',oro,P,.0026)),k=6,chiuso=True)
    # collo alto, aperto davanti
    k=s.o['grosso']*lerp(1,s.o.get('collog',1),.7);c=N['C_Neck']+np.array([0,-.012,.006]);n,q=40,8;V=[]
    for j_ in range(q+1):
        v=j_/q
        for i_ in range(n+1):
            a=lerp(-2.52,2.52,i_/n);f=abs(a)/2.52;r=lerp(.066,.079,v**1.4)*k;h=.056*v*lerp(1.05,.86,f**3);
            if mod:r=(.066+.024*float(ss(.40,1,v)))*k;h=.006+.040*math.sin(v*2.05)+.010*v*(1-f)   # colletto da camicia, ripiegato
            av=float(ss(.55,1,f));V.append(c+np.array([math.sin(a)*r*(1.06+.05*v*av),h-.020*av*(1-v)*1.0+.006*math.sin(f*3),math.cos(a)*r*1.0-.012*av*v]))
    F=np.array([t for j_ in range(q) for i_ in range(n) for x in [j_*(n+1)+i_] for t in ([x,x+1,x+n+1],[x+1,x+n+2,x+n+1])]);V=np.array(V)
    if (normali(V,F)*(V-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    b=[{'C_UpperChest':.62,'C_Neck':.38}];cima=[V[q*(n+1)+i_] for i_ in range(n+1)];lato=[V[j_*(n+1)] for j_ in range(q+1)]+cima+[V[j_*(n+1)+n] for j_ in range(q,-1,-1)];V2,F2,w2=orlo(V,F,b*len(V),.005);s.add(mat,col,V2,F2,w2)
    if not mod:s.tubo('oro',oro,lato,.0026,k=6,w=b[0])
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
def gonna(s,y0,lung,col,mat='tela',pieghe_=0,largo=.10,oro=None,w0=.012,V0=None,seme=5,corti=True,segue=.96):
    """dalla vita in giu'; segue le cosce. Sotto c'e' sempre un pantaloncino"""
    N=s.N;P=s.V[(np.abs(s.V[:,1]-y0)<.014)&(np.abs(s.V[:,0])<.24)];c=P.mean(0);hz=N['C_Hips'];hb=s.V[(np.abs(s.V[:,1]-hz[1]+.03)<.02)&(np.abs(s.V[:,0])<.24)];cb=hb.mean(0);n=144;m=26
    rag=lambda P,c:((P[:,0].max()-P[:,0].min())/2,(P[:,2].max()-P[:,2].min())/2);a0,b0=rag(P,c);a1,b1=rag(hb,cb);yh=hz[1]-.03;V=[];W=[]
    for j in range(m+1):
        t=j/m;y=y0-lung*t;u=float(ss(y0,yh,y));q=max(0,(yh-y)/max(.01,lung-(y0-yh)));A=lerp(a0,a1,u)+w0+largo*q**.85;B=lerp(b0,b1,u)+w0+largo*.92*q**.85;C=lerp(c,cb,u)
        for i in range(n):
            a=2*math.pi*i/n;e=0
            if pieghe_:k=(a/(2*math.pi)*pieghe_)%1;e=(.010+.012*q)*(ss(0,.78,k)-ss(.80,1,k)-.5)*float(ss(.02,.25,t))*2
            else:e=.007*q*math.sin(a*7+1)+.005*q*math.sin(a*11+3*t)
            V.append([C[0]+math.sin(a)*(A+e),y+.004*math.sin(a*5)*q,C[2]+math.cos(a)*(B+e)]);g=float(ss(yh+.02,yh-.16,y))*segue;l=float(ss(-.55*(1.6-.75*segue),.55*(1.6-.75*segue),math.sin(a)*(1 if N['L_UpperLeg'][0]>0 else -1)));W.append({'C_Hips':1-g,'L_UpperLeg':g*l,'R_UpperLeg':g*(1-l)})
    F=[]
    for j in range(m):
        for i in range(n):a,b=j*n+i,j*n+(i+1)%n;F+=[[a,b,a+n],[b,b+n,a+n]]
    V=np.array(V);F=np.array(F)
    # la stoffa segue la coscia che ha sotto, punto per punto; fra le gambe si tende
    O_=['C_Spine','C_Hips','L_UpperLeg','R_UpperLeg','L_LowerLeg','R_LowerLeg'];X=np.zeros((len(V),6))
    for i,d in enumerate(s.pesa(V,6)):
        for b,y in d.items():
            b=b.replace('_Foot','_LowerLeg').replace('_ToeBase','_LowerLeg')
            if b in O_:X[i,O_.index(b)]+=y
        if X[i].sum()<.05:X[i]=[W[i].get(b,0) for b in O_]
    for q in(4,5):X[:,q-2]+=X[:,q]*.55;X[:,q]*=.45
    X/=X.sum(1)[:,None];X=X.reshape(m+1,n,6)
    for _ in range(7):
        Y=(np.roll(X,1,1)+np.roll(X,-1,1))*.5;Z=X.copy();Z[1:-1]=(X[:-2]+X[2:])*.5;X=X*.4+Y*.4+Z*.2
    W=[{b:float(y) for b,y in zip(O_,x) if y>.004} for x in X.reshape(-1,6)]
    if (normali(V,F)*(V-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    fo=V[m*n:].copy();s.sup.append(dict(i=len(s.M),V=V.copy(),F=F.copy(),tipo='gonna'));V,F,W=orlo(V,F,W,.004);s.add(mat,col,V,F,W)
    if oro:fw=W[m*n:(m+1)*n];s.tubo('oro',oro,fo+[0,.012,0],.0022,k=5,chiuso=True,w=[q for q in fw for _ in range(5)])
    if not corti:return
    pantaloni(s,'#23252e','maglia',taglio=.005,fondo=0,lung=N['C_Hips'][1]-lung*.72-(N['C_Hips'][1]-y0)-N['L_Foot'][1],seme=8);s.fine_pant=N['C_Hips'][1]-lung*.62
def calze(s,col,alto,mat='maglia',intero=0):
    N=s.N;yb=s.V[:,1].min()+(-1 if intero else .05);s.capo(lambda p,b:p[1]<alto+.03 and p[1]>yb and('Leg' in b or 'Foot' in b or intero and 'Toe' in b),lambda p,b:.0028,2,mat,col,1,(.0004,60),.0025,dritto=alto);s.calza=alto;s.sup[-1]['tipo']='calza'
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
def baggy(s,col,mat='denim',largo=1.0,cade=1.0,tasche=0,gamba=None):
    """pantaloni larghi di oggi: gamba dritta e ampia che cade sulla scarpa, dietro quasi fino a terra, davanti si appoggia sulle stringhe e fa le pieghe"""
    N=s.N;G_=s.o['grosso'];pantaloni(s,col,mat,taglio=.016,fondo=gamba or .090*largo,lung=.050,barile=0 if gamba else .10,tasche=tasche);a=next(x for x in s.sup[::-1] if x.get('tipo')=='pant');V=np.array(a['V']);F=np.array(a['F']);y0=s.V[:,1].min();hem=V[:,1].min()
    M_=s.M[a['i']]
    for i,d in enumerate(M_['w']):    # vicino all'orlo segue solo lo stinco: con la caviglia piegata non spunta da sotto
        if M_['V'][i,1]<hem+.10:
            for q in 'LR':
                f=d.pop(q+'_Foot',0)+d.pop(q+'_ToeBase',0)
                if f:d[q+'_LowerLeg']=d.get(q+'_LowerLeg',0)+f
    for q in 'LR':
        an,kn=N[q+'_Foot'],N[q+'_LowerLeg'];sg=np.sign(an[0]);An=[r for r in anelli(F) if len(r)>12 and V[r][:,1].mean()<hem+.06 and V[r][:,0].mean()*sg>0]
        if not An:continue
        r=max(An,key=len);P=V[r];m=72;c0=P.mean(0);an_=np.arctan2(P[:,0]-c0[0],P[:,2]-c0[2]);o_=np.argsort(an_);an_=an_[o_];P=P[o_];T_=np.linspace(-math.pi,math.pi,m+1)[:-1]
        top=np.array([[np.interp(t,an_,P[:,k],period=2*math.pi) for k in range(3)] for t in T_]);n=22;W=[];rx,rz=.078*largo*G_,.104*largo*G_;cz=an[2]-.020
        for j in range(n+1):
            u=j/n
            for i,t in enumerate(T_):
                ca,sa=math.cos(t),math.sin(t);dav=ss(-.25,1,-ca)                      # -z e' davanti
                fin=np.array([an[0]+sa*rx,y0+(.004+.046*dav)*cade+.0025*math.sin(3*t+1.3),cz+ca*rz]);p_=lerp(top[i],fin,u);k=ss(0,.5,u);p_[0]=lerp(top[i][0],fin[0],k);p_[2]=lerp(top[i][2],fin[2],k)
                # le pieghe che si ammassano sopra la scarpa: piu' forti davanti
                e=(.0036+.0042*dav)*math.sin(math.pi*min(1,u*1.05))*math.sin(u*15.5+1.1*math.sin(t*2+sg)+.7*math.sin(t*3))+.0022*math.sin(t*5+u*4)*u;p_[0]+=sa*e;p_[2]+=ca*e;W.append(p_)
        W=np.array(W);H=[]
        for i in range(m*3):t=T_[i%m];W[i,0]+=math.sin(t)*.0016;W[i,2]+=math.cos(t)*.0016
        for j in range(n):
            for i in range(m):x,y=j*m+i,j*m+(i+1)%m;H+=[[x,x+m,y],[y,x+m,y+m]]
        H=np.array(H);nn=normali(W,H)
        if (nn[:,0]*(W[:,0]-an[0])).sum()<0:H=H[:,::-1]
        w=[]
        for p_ in W:k=.45*float(ss(an[1]+.03,y0+.02,p_[1]));w.append({q+'_LowerLeg':1-k,q+'_Foot':k} if k>.004 else {q+'_LowerLeg':1.})
        W,H,w=orlo(W,H,w,.0045);s.add(mat,col,W,H,w)
def campana(s,col,mat='denim',gamba=.062,largo=.76):
    """stretti sulla coscia, si aprono dal ginocchio in giu' e cadono sulla scarpa"""
    baggy(s,col,mat,largo=largo,gamba=gamba)
def numero(s,g,n,col,dietro=0,h=.115,y1=None):
    """il numero stampato sulla maglia: ogni cifra un pezzo solo, angoli smussati, steso sulla stoffa liscia"""
    v=g['V'];N=s.N;y1=y1 or N['C_UpperChest'][1]+(.02 if dietro else -.035);w=h*.56;SEG={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg'}
    C,Q,k=18,36,6;se=1 if dietro else -1;P=v[v[:,2]*se>N['C_Chest'][2]*se]
    R_={'a':(0,C,0,k),'g':(0,C,(Q-k)//2,(Q+k)//2),'d':(0,C,Q-k,Q),'f':(0,k,0,Q//2+k//2),'b':(C-k,C,0,Q//2+k//2),'e':(0,k,Q//2-k//2,Q),'c':(C-k,C,Q//2-k//2,Q)}
    st=[w*(.45 if c=='1' else 1) for c in n];L=sum(st)+(len(n)-1)*w*.22
    def z(x,y):
        d=(P[:,0]-x)**2+(P[:,1]-y)**2;e=np.exp(-d/(2*.011**2))*(d<.033**2)
        m=float((P[:,2]*e).sum()/max(e.sum(),1e-12));q=P[d<max(.012**2,np.partition(d,4)[4]),2]*se
        return max(m*se,float(q.max())-.001)*se+se*.0120
    px=-L/2
    for i,c in enumerate(n):
        M=np.zeros((Q,C),bool)
        for q in SEG[c]:a,b,u,t=R_[q];M[u:t,a:b]=1
        if c=='1':M=M[:,C-k-2:].copy();M[:,:2]=0;M[3:8,0:2]=1
        nq=M.shape[1];cx,cy=w/C,h/Q;ID={};V=[];F=[]
        def vt(a,b):
            if (a,b) not in ID:
                ID[a,b]=len(V);x=(px+a*cx)*se;y=y1-b*cy;V.append([x,y,0])
            return ID[a,b]
        # angoli esterni smussati
        for b in range(Q):
            for a in range(nq):
                if not M[b,a]:continue
                o,e_,f,g_=vt(a,b),vt(a+1,b),vt(a,b+1),vt(a+1,b+1)
                su=b==0 or not M[b-1,a];gi=b==Q-1 or not M[b+1,a];si=a==0 or not M[b,a-1];de=a==nq-1 or not M[b,a+1]
                if su and si:F+=[[e_,g_,f]]
                elif su and de:F+=[[o,g_,f]]
                elif gi and si:F+=[[o,e_,g_]]
                elif gi and de:F+=[[o,e_,f]]
                else:F+=[[o,e_,f],[e_,g_,f]]
        F=np.array(F);us=np.unique(F);mp=-np.ones(len(V),int);mp[us]=range(len(us));V=np.array(V)[us];F=mp[F]
        Z=np.array([z(x,y) for x,y,_ in V])
        for _ in range(6):# la stampa e' liscia anche dove la stoffa ha le grinze
            T=Z.copy();k_=np.ones(len(Z))
            for a,b in np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]):T[a]+=Z[b];T[b]+=Z[a];k_[a]+=1;k_[b]+=1
            T/=k_;Z=np.maximum(T*se,Z*se-.0006)*se
        V[:,2]=Z
        if normali(V,F)[:,2].mean()*se<0:F=F[:,::-1]
        V,F,w_=orlo(V,F,[{'C_UpperChest':1}]*len(V),.004);s.add('tela',col,V,F,s.pesa(V));px+=st[i]+w*.22
def ginocchiere(s,col):
    """fascia imbottita attorno al ginocchio"""
    k=s.gin=s.N['L_LowerLeg'][1];s.capo(lambda p,b:abs(p[1]-k)<.11 and 'Leg' in b,lambda p,b:.004+.010*max(0,1-((p[1]-k)/.06)**2)*(1.25 if p[2]<s.N['L_LowerLeg'][2] else .6),3,'costina',col,1,(.0006,70),.003,dritto=(k+.075,-(k-.075)))
def bermuda(s,col,mat='denim'):pantaloni(s,col,mat,taglio=.019,fondo=0,lung=s.N['L_LowerLeg'][1]-.005-s.N['L_Foot'][1])
def capri(s,col,mat='maglia'):pantaloni(s,col,mat,taglio=.009,fondo=0,lung=s.N['L_LowerLeg'][1]-.15-s.N['L_Foot'][1])
def serafino(s,col,mat='costina',largo=.010,giu=.01,bot='#efe6d6'):
    """maglia a coste con l'abbottonatura corta davanti"""
    g=maglia(s,col,mat=mat,largo=largo,orlo_y=giu);colletto(s,g,col,h=.011);v=g['V'];z=lambda y:v[(np.abs(v[:,0])<.022)&(np.abs(v[:,1]-y)<.016)][:,2].min();w={'C_UpperChest':1}
    for l in(-.011,.011):s.tubo('costina',col,[np.array([l,y,z(y)-.0015]) for y in np.linspace(g['ny']-.020,g['ny']-.115,9)],.0016,k=6,w=w)
    for d in(.036,.062,.088):
        y=g['ny']-d;c=np.array([0,y,z(y)-.0024]);s.tubo('plastica',bot,[c+np.array([math.sin(a)*.0028,math.cos(a)*.0028,0]) for a in np.linspace(0,2*math.pi,13)[:-1]],.0019,k=6,chiuso=True,w=w)
    return g
def pantaloncini(s,col,mat='denim'):pantaloni(s,col,mat,taglio=.016,fondo=0,lung=s.N['L_LowerLeg'][1]+.13-s.N['L_Foot'][1])
def base(o,capelli):s=Persona(dict(o,capelli=capelli));s.testa();return s
AERA_=dict(DONNA,volto='female',occhi='#3fb8b0',chioma='#7d3a78');LUNGHI=[('h_long',dict(molle=1))]
def sorella(casa=0):
    s=Persona(dict(DONNA,**VISO_LEI,capelli=[('h_long',dict(molle=1))]));s.testa()
    pantaloni(s,'#3d4a68','denim',taglio=.012,fondo=.066,barile=.16);g=maglia(s,'#f3ead8',manica='corta',mat='maglia',largo=.013,orlo_y=.03,sotto=.088);colletto(s,g,'#f3ead8',h=.022)
    c=s.N['C_UpperChest'];q=giacca(s,'#1f6f78','#d9a441',giu=.045,manica='lunga',apri=.036,largo=.028,mod=1);cintura(s,s.N['C_Hips'][1]+.070,V0=g['V'],fuori=.004)
    return s,g
def imbuto(s,g,col,mat='tela',h=.058,zip_='#c9ccd2'):
    """collo a imbuto con la zip fino in fondo"""
    N=s.N;k=s.o['grosso']*lerp(1,s.o.get('collog',1),.7);c=N['C_Neck']+np.array([0,-.014,.004]);n,q=44,7;V=[];f=lambda a,v:c+np.array([math.sin(a)*lerp(.068,.077,v)*k*1.04,h*v*lerp(.90,1.08,(1+math.cos(a))/2)+.003*math.sin(3*a)*v,math.cos(a)*lerp(.068,.078,v)*k-.006*v*(math.cos(a)<0)])
    for j in range(q+1):
        for i in range(n+1):V.append(f(lerp(-math.pi,math.pi,i/n),j/q))
    F=np.array([t for j in range(q) for i in range(n) for x in [j*(n+1)+i] for t in ([x,x+1,x+n+1],[x+1,x+n+2,x+n+1])]);V=np.array(V)
    if (normali(V,F)*(V-c)*[1,0,1]).sum()<0:F=F[:,::-1]
    b={'C_UpperChest':.62,'C_Neck':.38};V,F,w=orlo(V,F,[b]*len(V),.0055);s.add(mat,col,V,F,w)
    s.tubo('metallo',zip_,[f(math.pi,v)+np.array([0,0,-.0035]) for v in np.linspace(.05,.94,8)],.0021,w=b,k=6);v=g['V'];P=[]
    for y in np.linspace(g['ny']-.012,g['hem']+.012,26):
        m=v[(np.abs(v[:,0])<.022)&(np.abs(v[:,1]-y)<.016)]
        if len(m):P.append([0,y,m[:,2].min()-.0022])
    P=np.array(P)
    for _ in range(3):P[1:-1,2]=np.minimum(P[1:-1,2],(P[:-2,2]+P[2:,2])/2)
    P[:,0]=0
    s.tubo('metallo',zip_,P,.0021,k=6)
def zippata(s,col,mat='tela',giu=.035,largo=.030,zip_='#c9ccd2',coste=1):
    g=maglia(s,col,mat=mat,largo=largo,orlo_y=giu);coste and costa(s,g,col);imbuto(s,g,col,mat,zip_=zip_);return g
def strati2(s,sotto,sopra,giu=-.03,largo=.026):
    """maglietta larga sopra una maglia a manica lunga"""
    g=maglia(s,sotto,mat='maglia',largo=.008,orlo_y=.01);colletto(s,g,sotto,h=.018);costa(s,g,sotto,fondo=False);t=maglia(s,sopra,manica='corta',mat='maglia',largo=largo,orlo_y=giu,seme=6);colletto(s,t,sopra,h=.010,r=.062);return g
def finisci(s,g,id,scarpa,c=None):
    N=s.N
    if scarpa in('scalzo','calze'):
        # in casa con le calze, in spiaggia a piedi nudi: niente suola, il piede poggia a terra
        s.calzature=[];s.tipo=scarpa;s.o['_alza']=.0012;nudo=scarpa=='scalzo'
        s.pelle(lambda p,b:(('Hand' in b or b[-1] in '123' or 'Arm' in b) and abs(p[0])>g['xs']-.035) or ((b in('C_Neck','C_Head','C_UpperChest') or 'Shoulder' in b) and p[1]>g['ny']-.045 and abs(p[0])<.11) or (('Leg' in b or 'Foot' in b or 'Toe' in b) and p[1]<s.fine_pant+.03 and (nudo or p[1]>s.calza-.02)))
        if nudo:s.unghie()
        s.strati();s.scrivi(id);return
    c.setdefault('filo','#c9a27a');T=SCARPE[scarpa];ap=T.get('aperta');s.scarpa(scarpa,c);ap=ap or T.get('taglio');ah=N['L_Foot'][1];y0=s.V[:,1].min();s.o['_alza']=T['suola']+.0012
    s.pelle(lambda p,b:(('Hand' in b or b[-1] in '123' or 'Arm' in b) and abs(p[0])>g['xs']-.035) or ((b in('C_Neck','C_Head','C_UpperChest') or 'Shoulder' in b) and p[1]>g['ny']-.045 and abs(p[0])<.11) or (('Leg' in b or 'Foot' in b or 'Toe' in b) and p[1]<s.fine_pant+.03 and p[1]>getattr(s,'calza',-9)-.02 and (ap or p[1]>y0+min(.045,T['alto']*.6))))
    if T.get('aperta') and not hasattr(s,'calza'):s.unghie()
    s.strati();s.scrivi(id)
CORTI=('h_corto',dict(molle=1))
STIVALE=dict(tomaia='#5a3126',suola='#2e211c',sotto='#8a5a3c',punta='#4a271e',lacci='#d9a441',mat='cuoio')
MAMMA=dict(DONNA,cosce=.23,volto='fc_shibu',testa=.90,bacino=1.10,vita=1.10,spalle=1.05,busto=1.05,occhi='#5a9a86',chioma='#5c2f56')
def fai(id):
    if id=='aera':s,g=sorella();finisci(s,g,id,'scarponcino',GRANO)
    if id=='aera_sneaker':s,g=sorella();finisci(s,g,id,'dunk',DUNK('#1f6f78'))
    if id=='aera_casa':s,g=sorella();finisci(s,g,id,'birk',BIRK('#2f6f78'))
    if id=='aeron':
        s=Persona(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78',capelli=[CORTI]));s.testa();pantaloni(s,'#2c3550','denim',taglio=.015,fondo=.084);g=maglia(s,'#f3ead8',manica='corta',mat='maglia',largo=.009,orlo_y=-.01,sotto=.092);colletto(s,g,'#f3ead8',h=.020)
        giacca(s,'#1c5f6b','#d9a441',giu=.03,manica='lunga',apri=.042,largo=.030,mod=1)
        finisci(s,g,id,'campus',CAMPUS('#1c5f6b'))
    if id=='aera_uni':
        s=base(AERA_,LUNGHI);g=maglia(s,'#f6f3ea',mat='maglia',largo=.012,orlo_y=.03,sotto=.088);colletto(s,g,'#f6f3ea',h=.020);cravatta(s,g,'#8a3a22');giacca(s,'#1f4a5c','#d9a441',giu=.03,manica='lunga',apri=.036,largo=.020);gonna(s,s.N['C_Hips'][1]+.075,.44,'#34506a',pieghe_=20,largo=.045,w0=.019,oro='#d9a441');calze(s,'#22303c',s.N['L_LowerLeg'][1]-.07);finisci(s,g,id,'mocassino',dict(tomaia='#4a271e',suola='#241a18',sotto='#7a5236'))
    if id=='aera_estate':
        s=base(AERA_,LUNGHI);g=maglia(s,'#f6ead6',manica='corta',mat='tela',largo=.013,orlo_y=.05);colletto(s,g,'#f6ead6',h=.012);gonna(s,s.N['C_Hips'][1]+.080,.46,'#2f7f8c',largo=.070,w0=.019,oro='#d9a441');cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.026);finisci(s,g,id,'sandalo',dict(tomaia='#8a5232',suola='#c9a27a',sotto='#a06a44',soletta='#c9a27a'))
    if id=='aeron_uni':
        s=base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);pantaloni(s,'#3a4250','tela',fondo=.062);g=maglia(s,'#f6f3ea',mat='maglia',largo=.011,orlo_y=.02,sotto=.105);colletto(s,g,'#f6f3ea',h=.018);cravatta(s,g,'#8a3a22');giacca(s,'#1f4a5c','#d9a441',giu=.0,manica='lunga',apri=.040,largo=.020);finisci(s,g,id,'mocassino',dict(tomaia='#4a271e',suola='#241a18',sotto='#7a5236'))
    if id=='amica':
        s=base(dict(DONNA,volto='fc_rubin',occhi='#c98a3a',chioma='#b5652f',gamba=1.07),[('h_vivi',dict(molle=1))]);pantaloncini(s,'#6f8fb4');g=maglia(s,'#c9483c',manica='corta',mat='maglia',largo=.022,orlo_y=.01);colletto(s,g,'#f6ead6',h=.012);finisci(s,g,id,'dunk',DUNK('#d9574a'))
    # guardaroba secondo il tempo: pioggia, freddo, caldo, mezza stagione
    GO=lambda c:('gomma',dict(tomaia=c,suola='#f1e7d6',sotto='#c9a27a',mat='gomma'))
    if id in('aera_pioggia','aera_freddo','madre_pioggia','madre_freddo','aeron_pioggia','aeron_freddo'):
        w,t=id.split('_');s=base(AERA_,LUNGHI) if w=='aera' else base(MAMMA,[('h_bob',dict(molle=1))]) if w=='madre' else base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI])
        pantaloni(s,{'aera':'#34384c','madre':'#4a3b3a','aeron':'#262b38'}[w],'denim' if w=='aera' else 'tela',taglio=.006 if w!='aeron' else .009,**(dict(fondo=.043,lung=.095) if t=='pioggia' else dict(fondo=.050 if w!='aeron' else .060)))
        if t=='pioggia':g=cappotto(s,{'aera':'#e0a83a','madre':'#35606a','aeron':'#1c5f6b'}[w],'tela',.30,1,'#d8d4c8');sc=GO({'aera':'#1f6f78','madre':'#8c4038','aeron':'#3a2e2a'}[w])
        else:g=cappotto(s,{'aera':'#2a6f76','madre':'#a8623f','aeron':'#3a4250'}[w],'lana',.36);sciarpa(s,{'aera':'#e9dcc0','madre':'#e9dcc0','aeron':'#c9843a'}[w]);sc=('scarponcino',GRANO) if w!='madre' else ('chelsea',NERI)
        finisci(s,g,id,*sc)
    if id=='aera_felpa':
        s=base(AERA_,LUNGHI);pantaloni(s,'#5a7396','denim',taglio=.015,fondo=.080);g=maglia(s,'#d98a5a',mat='felpa',largo=.024,orlo_y=.0);costa(s,g,'#d98a5a');cappuccio(s,'#d98a5a');finisci(s,g,id,'forza',FORZA())
    if id=='madre_casa':
        s=base(dict(MAMMA,tacco=.055),[('h_bob',dict(molle=1))]);pantaloni(s,'#6a5560','tela',taglio=.012,fondo=.062,lung=.030);g=maglia(s,'#e6d3b4',mat='lana',largo=.020,orlo_y=-.02);colletto(s,g,'#e6d3b4',h=.016);finisci(s,g,id,'decollete',VERN('#8c4038'))
    if id=='madre_estate':
        s=base(MAMMA,[('h_bob',dict(molle=1))]);g=maglia(s,'#c8674a',manica='corta',mat='tela',largo=.014,orlo_y=.05);colletto(s,g,'#c8674a',h=.012);gonna(s,s.N['C_Hips'][1]+.080,.52,'#c8674a',largo=.060,w0=.017);cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.026);finisci(s,g,id,'ciabatta',dict(tomaia='#7a4a30',suola='#e6d3b4',sotto='#a06a44',soletta='#e6d3b4'))
    # altri vestiti: casa, sera, spiaggia, sport, uscite
    if '_' in id and id.split('_')[1] in('pigiama','spiaggia','denim','sport','vestito','ciabatte','notte','lana','camicia','jeans'):
        w,t=id.split('_');lui=w=='aeron';s=base(AERA_,LUNGHI) if w=='aera' else base(MAMMA,[('h_bob',dict(molle=1))]) if w=='madre' else base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);hy=s.N['C_Hips'][1]
        if t=='pigiama':
            c={'aera':('#d9a6b4','#8f7fb0','#f1e6d2'),'madre':('#a9bcd0','#5f7391','#e6d3b4'),'aeron':('#7fa69a','#3a4f5c','#d9d2c4')}[w];g=maglia(s,c[0],mat='maglia',largo=.022,orlo_y=-.03);pantaloni(s,c[1],'maglia',taglio=.014,fondo=.064);colletto(s,g,c[0],h=.012);calze(s,c[2],s.N['L_Foot'][1]+.10,intero=1);finisci(s,g,id,'calze')
        if t=='notte':
            g=maglia(s,'#b7a3d6',mat='maglia',largo=.024,orlo_y=-.05);costa(s,g,'#b7a3d6');pantaloni(s,'#4f5a86','maglia',taglio=.016,fondo=.070);colletto(s,g,'#b7a3d6',h=.014);finisci(s,g,id,'birk',BIRK('#e59aae','camoscio'))
        if t=='spiaggia':
            a,b_={'aera':('#f0c860','#3f7f98'),'madre':('#e9e0cc','#8c5a48'),'aeron':('#e9e3d6','#2f6f86')}[w];pantaloncini(s,b_,'tela');g=tee(s,a,-.02,.022);finisci(s,g,id,'scalzo')
        if t in('denim','jeans'):
            pantaloni(s,'#2f3a52','denim',taglio=.014,fondo=.074 if not lui else .080);g=maglia(s,'#f1ece2',mat='maglia',largo=.011,orlo_y=.02,sotto=.100 if lui else .088);colletto(s,g,'#f1ece2',h=.016);giacca(s,'#5f82a8','#c9ccd2',mat='denim',giu=.02,manica='lunga',apri=.038,largo=.021,mod=1);finisci(s,g,id,*(('stivaletto',dict(tomaia='#5a3126',suola='#2a2422',sotto='#6a4a34',punta='#4a271e',lacci='#c9a27a',mat='cuoio')) if lui else ('chelsea',NERI)))
        if t=='sport':
            c={'aera':'#7a5aa0','aeron':'#c9583f','madre':'#5f8a5a'}[w];pantaloni(s,'#2a2d38','tela',taglio=.009,fondo=.054 if not lui else .064);g=felpa(s,c,cap=0);finisci(s,g,id,'forza',FORZA('#f7f5f0',c))
        if t=='ciabatte':
            c={'aera':'#5fa39a','madre':'#c98a5a','aeron':'#4a5f7a'}[w];pantaloni(s,'#4a4f5c','felpa',taglio=.014,fondo=.062);g=felpa(s,c,cap=0);finisci(s,g,id,*(('nuvola',dict(tomaia='#3a4a5a',suola='#4a5f7a',sotto='#2f3c4c',soletta='#5a708c',mat='gomma')) if lui else ('forza',FORZA('#fbf8f2','#e59aae')) if w=='aera' else ('birk',BIRK('#a8623f','cuoio'))))
        if t=='vestito':
            c={'aera':'#b5485a','madre':'#4a6a5a'}[w];g=maglia(s,c,manica='corta',mat='tela',largo=.013,orlo_y=.05);colletto(s,g,'#f6ead6',h=.012);gonna(s,hy+.080,.50,c,largo=.070,w0=.019);cintura(s,hy+.080,V0=g['V'],fuori=.004,h=.024,col='#3a2a26');finisci(s,g,id,'ballerina',dict(tomaia='#2c2628',suola='#2a2422',sotto='#a07a54',mat='lucida'))
        if t=='lana':
            pantaloni(s,'#5a4a44','tela',taglio=.014,fondo=.070,barile=.14);g=maglia(s,'#7a8f6a',mat='lana',largo=.024,orlo_y=-.02);colletto(s,g,'#7a8f6a',h=.028);finisci(s,g,id,'stivaletto',dict(tomaia='#8a5a3c',suola='#2a2422',sotto='#6a4a34',punta='#7a4a30',lacci='#e6d3b4',mat='cuoio'))
        if t=='camicia':
            pantaloni(s,'#5a5f52' if lui else '#3a3f4c','tela',taglio=.014,fondo=.078);g=maglia(s,'#d9e2e6' if lui else '#c9d6e0',mat='tela',largo=.017,orlo_y=-.01);colletto(s,g,'#eef2f4',h=.018);finisci(s,g,id,'mocassino' if lui else 'ballerina',dict(tomaia='#6a3f2a',suola='#2a2422',sotto='#7a5236',mat='cuoio'))
    # 2026: larghi, a botte, a strati, colli a imbuto, gonne midi
    if '_' in id and id.split('_')[1] in('largo','cargo','midi','imbuto','botte','strati'):
        w,t=id.split('_');lui=w=='aeron';s=base(AERA_,LUNGHI) if w=='aera' else base(MAMMA,[('h_bob',dict(molle=1))]) if w=='madre' else base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);hy=s.N['C_Hips'][1]
        if t in('largo','strati'):pantaloni(s,'#6f8bb0' if lui else '#2b3654','denim',taglio=.016,fondo=.088 if lui else .080);g=strati2(s,'#efe8da' if lui else '#e9dfc8','#4d5a3e' if lui else '#7a3040');finisci(s,g,id,'dunk',DUNK('#5a4636' if lui else '#7a3040'))
        if t=='cargo':pantaloni(s,'#5c5f45','tela',taglio=.016,fondo=.082,tasche=1);g=zippata(s,'#4a352a','tela');finisci(s,g,id,'forza',FORZA('#f7f5f0','#4a352a'))
        if t=='imbuto':pantaloni(s,'#5f7ba3','denim',taglio=.015,fondo=.082);g=zippata(s,'#6b2f3c' if w=='aera' else '#5a5a40','tela');finisci(s,g,id,'campus',CAMPUS('#4a3328'))
        if t=='midi':g=maglia(s,'#7a5238' if w=='aera' else '#6b7050',mat='lana',largo=.034,orlo_y=.03);costa(s,g,'#7a5238' if w=='aera' else '#6b7050');colletto(s,g,'#7a5238' if w=='aera' else '#6b7050',h=.016);gonna(s,hy+.064,.634,'#eadfc6' if w=='aera' else '#3b2e2a',largo=.040,w0=.016);finisci(s,g,id,'campus',CAMPUS('#8c3a3a' if w=='aera' else '#2c2628'))
        if t=='botte':pantaloni(s,'#3f4c6b','denim',taglio=.014,fondo=.068,barile=.24);g=maglia(s,'#e9dfc8',mat='lana',largo=.020,orlo_y=.01);costa(s,g,'#e9dfc8');colletto(s,g,'#e9dfc8',h=.026);finisci(s,g,id,'mocassino',dict(tomaia='#4a2a20',suola='#241a18',sotto='#7a5236'))
    if '_' in id and id.split('_')[1] in('leggings','collant','parigine','tacchi','college','corsa','anfibi'):
        w,t=id.split('_');lui=w=='aeron';h=0 if lui else {'collant':.040 if w=='aera' else .050,'tacchi':.055}.get(t,0);s=base(dict(AERA_,tacco=h),LUNGHI) if w=='aera' else base(dict(MAMMA,tacco=h),[('h_bob',dict(molle=1))]) if w=='madre' else base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);hy=s.N['C_Hips'][1]
        if t=='anfibi':
            if lui:s.o['polsini']=1;pantaloni(s,'#4a4f42','tela',taglio=.014,fondo=.077,tasche=1,lung=.180);g=maglia(s,'#efe8da',mat='maglia',largo=.011,orlo_y=.02,sotto=.105);colletto(s,g,'#efe8da',h=.016);giacca(s,'#26262c','#c9ccd2',mat='pelle_liscia',giu=.0,manica='lunga',apri=.040,largo=.021,mod=1);finisci(s,g,id,'anfibione',ANFI());return
            if w=='aera':collant(s,'#22222b');g=maglia(s,'#efe8da',mat='maglia',largo=.013,orlo_y=.03,sotto=.095);colletto(s,g,'#efe8da',h=.016);giacca(s,'#26262c','#cfd2d8',mat='pelle_liscia',giu=-.02,manica='lunga',apri=.040,largo=.024,mod=1);gonna(s,hy+.070,.46,'#6d2f3c',mat='lana',largo=.05);finisci(s,g,id,'anfibione',ANFI('#1b1a1f','#d8b04a'));return
            leggings(s,'#2a2628');g=tunica(s,'#b9a58c','lana',.034,lung=.30);finisci(s,g,id,'anfibione',ANFI('#5a3324','#e0c08a','#3a241a'));return
        if t=='leggings':
            leggings(s,'#22232b' if w=='aera' else '#3a2f3a');c={'aera':'#e8b7c4','madre':'#d9c7a6'}[w]
            if w=='aera':g=tunica(s,c,'felpa',cap=1);finisci(s,g,id,'dunk',DUNK('#8f7fc0'))
            else:g=tunica(s,c,'lana',.036,lung=.30);finisci(s,g,id,'runner',RUN('#e9e0cc','#8c5a48'))
        if t=='collant':
            if w=='aera':g=maglia(s,'#f3ead8',mat='lana',largo=.014,orlo_y=.05);colletto(s,g,'#f3ead8',h=.026);gonna(s,hy+.075,.45,'#6b2f3c',pieghe_=20,largo=.050,w0=.019);collant(s,'#26222b');finisci(s,g,id,'maryjane',VERN('#6b1f2c'))
            else:g=maglia(s,'#35505a',mat='lana',largo=.016,orlo_y=.05);colletto(s,g,'#35505a',h=.030);gonna(s,hy+.080,.52,'#35505a',mat='lana',largo=.062,w0=.020);cintura(s,hy+.080,V0=g['V'],fuori=.004,h=.026,col='#6a3f2a');collant(s,'#2a262c');finisci(s,g,id,'tronchetto',VERN('#4a2a20','#241a18','cuoio'))
        if t=='parigine':
            g=maglia(s,'#4f6f8f',mat='felpa',largo=.034,orlo_y=.01);costa(s,g,'#4f6f8f');colletto(s,g,'#4f6f8f',h=.016);gonna(s,hy+.064,.44,'#8a6a4a',mat='camoscio',largo=.045,w0=.016);calze(s,'#efe6d6',s.N['L_LowerLeg'][1]+.055,'costina');finisci(s,g,id,'anfibio',ANFI(l='#efe6d6'))
        if t=='tacchi':
            c={'aera':('#23212a','#f3ead8','#b9a3d0'),'madre':('#3a3f4c','#efe4d6','#8c4038')}[w];pantaloni(s,c[0],'raso',taglio=.013,fondo=.070,lung=.012);g=maglia(s,c[1],mat='raso',largo=.013,orlo_y=.03,sotto=.090);colletto(s,g,c[1],h=.016);giacca(s,c[2],'#d9b45a',mat='tela',giu=-.05,manica='lunga',apri=.040,largo=.024,mod=1);finisci(s,g,id,'decollete',VERN(c[2] if w=='madre' else '#17161a'))
        if t=='college':
            pantaloni(s,'#d8cdb6','tela',taglio=.016,fondo=.088);g=maglia(s,'#fbf8f2',manica='corta',mat='maglia',largo=.008,orlo_y=.01,sotto=.092);colletto(s,g,'#fbf8f2',h=.014);giacca(s,'#2f5a4a','#efe6d6',mat='lana',giu=.0,manica='lunga',apri=.042,largo=.030,mod=1);finisci(s,g,id,'runner',RUN('#efe8da','#2f5a4a'))
        if t=='corsa':
            pantaloni(s,'#2a2d38','tela',taglio=.013,fondo=.070,tasche=1);g=zippata(s,'#8fa6bd','tela');finisci(s,g,id,'dunk',DUNK('#23252c'))
    # 2027: le scarpe nuove, ognuna col suo vestito
    if '_' in id and id.split('_')[1] in('texani','alta','stivali','derby','trail','zoccoli','sabot','terrazza','slip','spillo','corazza','calcio','plateau','loafer','blocco','cinghie','baggy','largo2','skate','campana','balletto','capri','retro','ginnica','jorts','gonnina','moto','neve','altissima','gattina','calza'):
        w,t=id.split('_');lui=w=='aeron';A_=w=='aera';h=0 if lui else {'texani':.034,'stivali':.050,'zoccoli':.030,'sabot':.045,'spillo':.078,'blocco':.060,'cinghie':.070,'gattina':.032,'calza':.062}.get(t,0);s=base(dict(AERA_,tacco=h),LUNGHI) if A_ else base(dict(MAMMA,tacco=h),[('h_bob',dict(molle=1))]) if w=='madre' else base(dict(UOMO,occhi='#3fb8b0',chioma='#7d3a78'),[CORTI]);hy=s.N['C_Hips'][1]
        if t=='texani':
            g=maglia(s,'#f3ead8' if A_ else '#8c5a3c',mat='maglia' if A_ else 'lana',largo=.014,orlo_y=.05);colletto(s,g,'#f3ead8' if A_ else '#8c5a3c',h=.020 if A_ else .028);gonna(s,hy+.075,.47 if A_ else .56,'#4f6f98' if A_ else '#e3d3b6',mat='denim' if A_ else 'tela',largo=.050,w0=.018);cintura(s,hy+.080,V0=g['V'],fuori=.004,h=.028,col='#6a3f2a')
            if A_:giacca(s,'#9a5f3a','#d9b45a',mat='camoscio',giu=-.02,manica='lunga',apri=.042,largo=.024,mod=1)
            calze(s,'#efe6d6',s.N['L_LowerLeg'][1]-.06);finisci(s,g,id,'texano',TEX('#a8683a','#7f4726') if A_ else TEX('#5c3424','#46261a'))
        if t=='calcio':
            pantaloni(s,'#1f2733','tela',taglio=.013,fondo=.058,tasche=1);g=zippata(s,'#d8e04a','tela');finisci(s,g,id,'calcio',CALC('#e8402f','#f7f4ec'))
        if t=='plateau':
            leggings(s,'#1b1a20' if A_ else '#2a2328')
            if A_:g=maglia(s,'#5a3f7a',mat='lana',largo=.030,orlo_y=-.12);costa(s,g,'#5a3f7a');colletto(s,g,'#5a3f7a',h=.024)
            else:g=tunica(s,'#6b2f3c','lana',.034,lung=.30)
            finisci(s,g,id,'plateau',PLAT() if A_ else PLAT('#4a1f28','#1b181d'))
        if t=='moto':
            if A_:pantaloni(s,'#23242c','denim',taglio=.010,fondo=.052);g=tee(s,'#8f2f3c',.03,.014);giacca(s,'#1d1b20','#cfd2d8',mat='pelle_liscia',giu=-.01,manica='lunga',apri=.040,largo=.026,mod=1)
            else:g=maglia(s,'#2f4a44',mat='lana',largo=.018,orlo_y=.03);colletto(s,g,'#2f4a44',h=.040);gonna(s,hy+.078,.56,'#3a2e2a',mat='lana',largo=.050,w0=.018);collant(s,'#241f26')
            finisci(s,g,id,'motociclista',VERN('#17151a','#17151a','cuoio') if A_ else VERN('#4a2a20','#17151a','cuoio'))
        if t=='neve':
            leggings(s,'#2b2c36');g=cappotto(s,'#c9583f','tela',.10,1,'#efe8da');finisci(s,g,id,'doposci',dict(tomaia='#efe8da',suola='#2a2422',sotto='#6a4a34',punta='#efe8da',lacci='#c9583f',mat='tela'))
        if t=='altissima':
            pantaloni(s,'#ece4d4','raso',taglio=.015,fondo=.072,tasche=1);g=tee(s,'#3f6f8a',.04,.013);finisci(s,g,id,'altissima',BIRK('#2a2628','cuoio'))
        if t=='gattina':
            pantaloni(s,'#2c2f3a','lana',taglio=.014,fondo=.076,lung=.008);g=maglia(s,'#b9493f',mat='raso',largo=.014,orlo_y=.04);colletto(s,g,'#b9493f',h=.020);finisci(s,g,id,'gattina',VERN('#1b181d'))
        if t=='calza':
            g=maglia(s,'#4a3a52',mat='costina',largo=.012,orlo_y=.05);gonna(s,hy+.078,.56,'#2a2a30',mat='camoscio',largo=.040,w0=.016);collant(s,'#221f27');finisci(s,g,id,'calzastivale',VERN('#1b181d','#17151a','cuoio'))
        if t=='loafer':
            pantaloni(s,'#8a8377' if A_ else '#3c4452','tela',taglio=.014,fondo=.072,lung=.030);g=maglia(s,'#2f5a5f' if A_ else '#d9c3a0',mat='lana',largo=.022,orlo_y=-.01);costa(s,g,'#2f5a5f' if A_ else '#d9c3a0');colletto(s,g,'#2f5a5f' if A_ else '#d9c3a0',h=.020);finisci(s,g,id,'loafer',LOAF() if A_ else LOAF('#5c2a24'))
        if t=='blocco':
            pantaloni(s,'#ece4d4' if A_ else '#3a4a3f','raso',taglio=.014,fondo=.084,lung=.012);g=maglia(s,'#c9583f' if A_ else '#efe4cf',manica='corta',mat='raso',largo=.016,orlo_y=.02);colletto(s,g,'#c9583f' if A_ else '#efe4cf',h=.012);finisci(s,g,id,'blocco',dict(tomaia='#1b181d' if A_ else '#b5713f',suola='#2a2026',sotto='#a07a54',soletta='#e6d3b4',mat='lucida'))
        if t=='baggy':
            baggy(s,{'aera':'#7f9cbc','madre':'#4d5f7d','aeron':'#39465e'}[w]);g=felpa(s,'#e8d9c0',.02) if A_ else maglia(s,'#f3ead8',mat='maglia',largo=.022,orlo_y=.0) if w=='madre' else felpa(s,'#c9583f',.0);colletto(s,g,'#f3ead8',h=.014) if w=='madre' else None;finisci(s,g,id,*(('dunk',DUNK('#3f6f86')) if A_ else ('campus',CAMPUS('#6a4a3c')) if w=='madre' else ('sneaker',SN('#f3efe6'))))
        if t=='campana':
            campana(s,{'aera':'#5f7fa6','madre':'#2f3c56','aeron':'#4a4f5c'}[w]);c={'aera':'#f0e4cc','madre':'#8f3f46','aeron':'#4f6a5c'}[w];g=serafino(s,c,giu=.055 if not lui else .0,largo=.010 if not lui else .016);finisci(s,g,id,'retro',{'aera':RETRO('#b8323a','#8f2029'),'madre':RETRO('#d8c8ac','#a98a64'),'aeron':RETRO('#f3efe6','#2f5a4a')}[w])
        if t=='balletto':
            if A_:baggy(s,'#9aa0a8','felpa',largo=.94);g=strati2(s,'#e9a9b8','#3a3d48',.0,.022);finisci(s,g,id,'balletto',BALL('#e7b6c0'))
            else:pantaloni(s,'#d9cdb8','tela',taglio=.016,fondo=.092,lung=.020);g=serafino(s,'#3f5a4a',giu=.03,largo=.014);finisci(s,g,id,'balletto',BALL('#1d1a20','#1d1a20','pelle_liscia'))
        if t=='jorts':
            if A_:pantaloncini(s,'#6f8fb5');g=tee(s,'#f3efe6',.0,.024);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.07);finisci(s,g,id,'retro',RETRO('#2f5a4a','#234538'))
            elif lui:bermuda(s,'#5a6f8f');g=tee(s,'#c9583f',-.02,.024);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.10);finisci(s,g,id,'retro',RETRO('#f3efe6','#4a4f5c'))
            else:bermuda(s,'#d9cdb8','tela');g=serafino(s,'#4f6a8a',giu=.03,largo=.014);finisci(s,g,id,'ginnica',dict(tomaia='#8a5a3c',suola='#f3efe6',sotto='#b5713f',soletta='#d9cdb8',mat='camoscio'))
        if t=='gonnina':
            g=felpa(s,'#7a86a8',.045);gonna(s,hy+.052,.317,'#e9e1d0',pieghe_=22,largo=.050,w0=.009);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.12);finisci(s,g,id,'balletto' if 0 else 'retro',RETRO('#e7b6c0','#c98a9a'))
        if t=='capri':
            capri(s,'#1d1b22' if A_ else '#3a3240');g=zippata(s,'#b8323a' if A_ else '#e6dcc8','tela',giu=.03,largo=.022);finisci(s,g,id,'balletto',BALL('#1d1a20','#f3efe6','pelle_liscia') if A_ else BALL('#c9b08a','#f3efe6','camoscio'))
        if t=='retro':
            if A_:baggy(s,'#23242b','denim',largo=.96);g=strati2(s,'#f3efe6','#5b7f5a',.0,.024);finisci(s,g,id,'retro',RETRO('#1c1b20','#1c1b20','#1c1b20','#1c1b20'))
            elif lui:baggy(s,'#6a7f9c','denim',largo=.98);g=zippata(s,'#1f4a6a','tela',giu=.0,zip_='#f3efe6');finisci(s,g,id,'retro',RETRO('#1f4a6a','#163a54'))
            else:pantaloni(s,'#54606e','tela',taglio=.014,fondo=.076);g=zippata(s,'#c98a4a','tela',giu=.02,largo=.022);finisci(s,g,id,'retro',RETRO('#1c1b20','#1c1b20','#1c1b20','#1c1b20'))
        if t=='ginnica':
            capri(s,'#7c8a6a' if A_ else '#4d5f7d','tela');g=tee(s,'#f6f0e2' if A_ else '#e8b9a0',.02,.016);finisci(s,g,id,'ginnica',dict(tomaia='#f3efe6' if A_ else '#3a4a5c',suola='#f3efe6',sotto='#b5713f',soletta='#d9cdb8',mat='camoscio'))
        if t=='largo2':
            baggy(s,'#26272e' if A_ else '#8a7a62','tela',tasche=1);g=tee(s,'#f3efe6' if A_ else '#4f6a5c',.0,.022);finisci(s,g,id,*(('forza',FORZA('#f7f5f0','#c2557a')) if A_ else ('dunk',DUNK('#2f5a4a'))))
        if t=='skate':
            baggy(s,'#b9a888' if A_ else '#5a5e68','tela',largo=1.06,tasche=1);g=zippata(s,'#5a3f7a' if A_ else '#2f3f5c','tela');finisci(s,g,id,*(('campus',CAMPUS('#23252c')) if A_ else ('dunk',DUNK('#b5433f'))))
        if t=='cinghie':
            pantaloni(s,'#2b2a33' if A_ else '#e6dccb','raso',taglio=.013,fondo=.066,lung=.085);g=maglia(s,'#3f6f86' if A_ else '#3a3f5c',manica='corta' if A_ else 'lunga',mat='raso',largo=.015,orlo_y=.02);colletto(s,g,'#3f6f86' if A_ else '#3a3f5c',h=.012);finisci(s,g,id,'cinghie',dict(tomaia='#17151a' if A_ else '#a8433f',suola='#1b181d',sotto='#a07a54',soletta='#e6d3b4',mat='lucida'))
        if t=='spillo':
            pantaloni(s,'#1d1b20' if A_ else '#2c2430','raso',taglio=.013,fondo=.066,lung=.012);g=maglia(s,'#efe6d6' if A_ else '#a8433f',mat='raso',largo=.013,orlo_y=.03,sotto=.090);colletto(s,g,'#efe6d6' if A_ else '#a8433f',h=.020);giacca(s,'#7a1f35' if A_ else '#2c2430','#d9b45a',mat='lana',giu=-.10,manica='lunga',apri=.040,largo=.026,mod=1);finisci(s,g,id,'spillo',VERN('#17161a') if A_ else VERN('#9c1f2c'))
        if t=='corazza':
            leggings(s,'#1d1c22')
            if A_:g=maglia(s,'#8c2f3a',mat='lana',largo=.030,orlo_y=-.12);costa(s,g,'#8c2f3a');colletto(s,g,'#8c2f3a',h=.024)
            else:g=tunica(s,'#4a5248','lana',.034,lung=.30)
            finisci(s,g,id,'corazza',CORA() if A_ else CORA('#3a2420','#c9a24a','#d9b45a'))
        if t=='alta':
            pantaloni(s,'#d9cdb4' if lui else '#3b4a6b','tela' if lui else 'denim',taglio=.014,fondo=.070,lung=.050);g=zippata(s,'#8c3f38','tela') if lui else felpa(s,'#8fb09a',.02);finisci(s,g,id,'alta',ALTA('#23252c') if lui else ALTA('#b5433f'))
        if t=='stivali':
            if A_:leggings(s,'#1f1e26');g=tunica(s,'#3c4a5c','lana',.034,lung=.30)
            else:g=maglia(s,'#efe4d6',mat='raso',largo=.014,orlo_y=.04);colletto(s,g,'#efe4d6',h=.022);gonna(s,hy+.078,.56,'#5a2f3a',mat='lana',largo=.050,w0=.018);collant(s,'#2a262c')
            finisci(s,g,id,'stivalone',VERN('#1b181d') if A_ else VERN('#4a2a20','#241a18','cuoio'))
        if t=='derby':
            if lui:pantaloni(s,'#33363f','tela',taglio=.014,fondo=.076,lung=.016);g=maglia(s,'#4f6a5c',mat='lana',largo=.022,orlo_y=-.01);costa(s,g,'#4f6a5c');colletto(s,g,'#4f6a5c',h=.018)
            elif A_:g=maglia(s,'#f6f3ea',mat='tela',largo=.016,orlo_y=.04);colletto(s,g,'#f6f3ea',h=.020);gonna(s,hy+.075,.45,'#3c4638',pieghe_=20,largo=.050,w0=.019);calze(s,'#f3efe6',s.N['L_LowerLeg'][1]-.09,'costina')
            else:pantaloni(s,'#6b6257','tela',taglio=.013,fondo=.070,lung=.020);g=maglia(s,'#b8654a',mat='lana',largo=.022,orlo_y=.0);costa(s,g,'#b8654a');colletto(s,g,'#b8654a',h=.026)
            finisci(s,g,id,'derby',DERB('#6b1f2c') if w=='madre' else DERB())
        if t=='trail':
            pantaloni(s,'#4a4f45' if lui else '#2c3340','tela',taglio=.013,fondo=.062,tasche=1);g=zippata(s,{'aera':'#e0a04a','madre':'#6f8f86','aeron':'#3f6f8c'}[w],'tela');finisci(s,g,id,'trail',{'aera':TRAIL('#d9d4c8','#e08a3a'),'madre':TRAIL('#8fa39a','#3f6f66'),'aeron':TRAIL('#6a7078','#d9574a')}[w])
        if t=='zoccoli':
            pantaloni(s,'#6f8bb0' if A_ else '#d8ccb4','denim' if A_ else 'tela',taglio=.014,fondo=.082,lung=.020);g=maglia(s,'#d98f86' if A_ else '#4f6a7a',manica='corta',mat='maglia',largo=.016,orlo_y=.02);colletto(s,g,'#d98f86' if A_ else '#4f6a7a',h=.012);finisci(s,g,id,'zoccolo',LEGNO('#3a2a24' if A_ else '#8c4a34'))
        if t=='sabot':
            g=maglia(s,'#7f9a7a' if A_ else '#2f3f5c',manica='corta',mat='raso',largo=.014,orlo_y=.05);colletto(s,g,'#7f9a7a' if A_ else '#2f3f5c',h=.012);gonna(s,hy+.080,.58,'#7f9a7a' if A_ else '#2f3f5c',mat='raso',largo=.058,w0=.018);cintura(s,hy+.080,V0=g['V'],fuori=.004,h=.022,col='#8a5a3c');finisci(s,g,id,'mule',dict(tomaia='#d9b48a' if A_ else '#1b181d',suola='#3a2a22',sotto='#a07a54',soletta='#e6d3b4',mat='lucida'))
        if t=='terrazza':
            pantaloni(s,'#8fa3bd' if A_ else '#7a7062','denim' if A_ else 'tela',taglio=.015,fondo=.084);g=strati2(s,'#f3efe6','#2f5a4a') if not lui else tee(s,'#e9dfc8',-.02,.020,'#2f5a4a');finisci(s,g,id,'terrazza',TERR('#f6f3ec','#2f6a4f') if A_ else TERR('#2c4a7a','#f0c860') if lui else TERR('#f6f3ec','#8c3a3a'))
        if t=='slip':
            pantaloni(s,'#c9bda4' if lui else '#4a5a7a','tela',taglio=.015,fondo=.080);g=maglia(s,'#3f4f6a' if lui else '#f0d9a0',mat='tela',largo=.018,orlo_y=-.01);colletto(s,g,'#efe8da',h=.018);finisci(s,g,id,'senzalacci',SLIP('#23252c' if lui else '#c9574a'))
        return
    if id=='studentessa':
        s=base(dict(DONNA,volto='fc_dark',occhi='#7a5ac0',chioma='#2c2a3c',gamba=1.09),[('h_side',dict(molle=1))]);g=maglia(s,'#f1ece2',mat='maglia',largo=.012,orlo_y=.03,sotto=.095);colletto(s,g,'#f1ece2',h=.020);giacca(s,'#5a3550','#cfd2d8',mat='lana',giu=-.02,manica='lunga',apri=.040,largo=.022,mod=1);gonna(s,s.N['C_Hips'][1]+.075,.47,'#2c2f3a',largo=.05);calze(s,'#1d1f28',s.N['L_LowerLeg'][1]-.05);finisci(s,g,id,'stivale',NERI)
    if id=='madre':
        s=Persona(dict(DONNA,volto='fc_shibu',testa=.90,bacino=1.10,vita=1.10,spalle=1.05,busto=1.05,occhi='#5a9a86',chioma='#5c2f56',capelli=[('h_bob',dict(molle=1))]));s.testa();pantaloni(s,'#4a3b3a','tela',fondo=.074,taglio=.013);g=maglia(s,'#f1e6d2',mat='maglia',largo=.013,orlo_y=.02,sotto=.092);colletto(s,g,'#f1e6d2',h=.024)
        giacca(s,'#8c4038','#d9a441',mat='lana',giu=-.05,manica='lunga',apri=.045,largo=.024,mod=1);cintura(s,s.N['C_Hips'][1]+.055,V0=g['V'],fuori=.004,h=.026);finisci(s,g,id,'mocassino',dict(tomaia='#7a4a30',suola='#3a2a22',sotto='#8a6242'))

# ---- la gente: corpi base; il gioco ne ricava centinaia cambiando altezza, corporatura, pelle, capelli e colori
def cappotto(s,col,mat='lana',lung=.36,cap=0,bottoni='#3a2a22',seme=9):
    """chiuso davanti, fino a meta' coscia; con cap=1 e' un impermeabile col cappuccio"""
    N=s.N;y=N['C_Hips'][1]+.075;dr=s.o.get('uomo') or s.o.get('eta')=='bimbo' or s.o['volto']=='maleface';g=maglia(s,col,mat=mat,largo=.029,orlo_y=.045,seme=seme)
    if dr:gonna(s,y-.012,.185,col,mat=mat,largo=.004,w0=.031,corti=False)
    else:gonna(s,y+.004,lung+.04,col,mat=mat,largo=.018,w0=.026,corti=False);dr or cintura(s,y,V0=g['V'],fuori=.010,h=.030,col=bottoni if not cap else col,mat='cuoio' if not cap else mat)
    if cap:cappuccio(s,col,mat)
    else:colletto(s,g,col,mat,h=.030,r=.062)
    v=g['V']
    for i in range(4):
        q=g['ny']-.06-.062*i;f=v[(np.abs(v[:,0]-.012)<.02)&(np.abs(v[:,1]-q)<.02)]
        if len(f):z=f[:,2].min()-.003;s.tubo('metallo' if cap else 'cuoio',bottoni,[[.012+math.cos(a)*.0065,q+math.sin(a)*.0065,z] for a in np.linspace(0,2*math.pi,13)[:-1]],.0032,k=6,chiuso=True)
    return g
def sciarpa(s,col):
    N=s.N;c=N['C_Neck'];k=s.o['grosso']
    for h,R,rr in((.014,.076,.021),(.040,.070,.019)):s.tubo('lana',col,[[c[0]+math.sin(a)*R*k,c[1]+h+.012*math.cos(a)+.004*math.sin(3*a),c[2]-.004-math.cos(a)*R*k*.95] for a in np.linspace(0,2*math.pi,41)[:-1]],rr*k,k=12,chiuso=True,w={'C_Neck':.6,'C_UpperChest':.4})
def occhiali(s,col='#2a2628',tondo=1.0):
    k=s.o['testa'];o=[m for m in s.M if m['mat']=='occhio'][0]['V'];y=o[:,1].mean()-.002*k;R=.0215*k
    for g in(1,-1):
        q=o[np.sign(o[:,0])==g];cx=q[:,0].mean();z=q[:,2].min()-.013*k;P=[[cx+math.cos(a)*R*1.12,y+math.sin(a)*R*tondo,z+.004*k*(abs(math.cos(a))>.6)*(math.cos(a)*g>0)] for a in np.linspace(0,2*math.pi,25)[:-1]];s.tubo('metallo',col,P,.0011*k,k=6,chiuso=True,w={'C_Head':1})
        x=cx+g*R*1.12;s.tubo('metallo',col,[[x,y+.004*k,z+.004*k],[x+g*.012*k,y+.005*k,z+.030*k],[x+g*.016*k,y+.004*k,z+.075*k]],.0010*k,k=5,w={'C_Head':1})
    s.tubo('metallo',col,[[t*.012*k,y+.004*k+.003*k*(1-t*t),z] for t in(-1,-.5,0,.5,1)],.0011*k,k=6,w={'C_Head':1})
RAG=dict(DONNA,eta='giovane');RAM=dict(UOMO,eta='giovane',uomo=1);SIG=dict(DONNA,cosce=.24,polpacci=.16,eta='mezza',testa=.90,bacino=1.12,vita=1.14,spalle=1.05,busto=1.05,grosso=1.08);SIM=dict(UOMO,cosce=.13,polpacci=.15,eta='mezza',uomo=1,testa=.95,vita=1.30,bacino=1.12,grosso=1.20)
NON=dict(SIG,eta='anziano',gamba=.99,busto=1.0,vita=1.20,chioma='#d8d4d0');NOM=dict(SIM,eta='anziano',gamba=1.07,chioma='#d2cfca')
# bambini: testa grande, gambe corte, corpo dritto (si cuciono grandi e il gioco li riduce)
BIM=dict(DONNA,cosce=.03,polpacci=.04,eta='bimbo',gamba=.90,braccio=.93,busto=.98,spalle=.92,bacino=.93,vita=1.08,collo=.92,grosso=1.02,mani=1.02,piedi=1.02,testa=1.07,viso=1.02,davanti=[.086,.084,.084,.083,.074,.050]);BIG=dict(BIM,gamba=.96,testa=.99,grosso=.98,vita=1.04)
SN=lambda c,b='#f6f3ec',p=None:dict(tomaia=c,suola=b,sotto='#c98a5a',punta=p or b,tallone=c,fascia=p or b,lingua=c,collo=c,mat_collo='tela',lacci=b,filo=c,mat='tela')
def felpa(s,col,giu=-.02,cap=1):
    g=maglia(s,col,mat='felpa',largo=.024,orlo_y=giu);costa(s,g,col)
    if cap:cappuccio(s,col)
    else:colletto(s,g,col,h=.016)
    return g
def tee(s,col,giu=-.02,largo=.018,b=None):g=maglia(s,col,manica='corta',mat='maglia',largo=largo,orlo_y=giu);colletto(s,g,b or col,h=.011);return g
def gente(id):
    tempo=id[4:] if id[4:] in('p','i') else '';ID=id;id=id[:4]
    M=[('h_%s'%{'f1':'bob','f2':'long','f3':'dark','f4':'side','f5':'long','m1':'corto','m2':'corto','m3':'soft','m4':'corto','sa':'bob','sb':'side','ua':'corto','ub':'soft','na':'bob','no':'corto','b1':'bob','b2':'corto','b3':'long','b4':'soft','f6':'side','f7':'bob','f8':'dark','m5':'soft','m6':'corto','f9':'long','fa':'dark','fb':'bob','fc':'side','m7':'soft','m8':'corto','m9':'corto','sd':'bob','ud':'corto','sc':'bob','uc':'corto','fg':'long','fh':'side','fj':'dark','ga':'dark','gb':'bob','gc':'side','gd':'long','ge':'dark','gf':'side','gh':'bob','gi':'long','gl':'dark','mi':'soft','mj':'corto','mk':'corto','se':'side','sf':'bob','ue':'soft','mg':'corto','mh':'soft','gp':'dark','gq':'long','ha':'long','hb':'bob','hm':'soft','hn':'corto','gj':'long','gk':'bob','gn':'dark','go':'long','mo':'corto','gm':'dark','mn':'soft','gr':'bob','gs':'dark','gt':'long','gu':'side','gw':'dark','pa':'dark','pb':'long','pc':'bob','pd':'side','va':'dark','vb':'long','vc':'bob','vd':'side','ka':'side','kb':'dark','kc':'bob','kd':'long','ca':'dark','cb':'side','cc':'bob','cd':'long','za':'long','z2':'dark','z3':'bob','z4':'long','z5':'side','z6':'dark','ya':'long','yb':'long','ia':'dark','ib':'long','ic':'bob','id':'side','ie':'side','if':'dark','ig':'long','ih':'bob','ii':'bob','ij':'side','ik':'dark','il':'long','im':'long','in':'bob','io':'side','ip':'dark','iq':'dark','ir':'long','is':'bob','it':'side','iu':'side','iv':'bob','iw':'side','ix':'long','ja':'corto','jb':'soft','jc':'corto','jd':'soft','je':'corto','jf':'soft'}[id[2:]],dict(molle=1))];k=id[2:]
    A,B,C,S_='#4a7f9c','#39404f','#8c4038','#e9e3d6'
    O=lambda o,volto,**q:base(dict(o,volto=volto,occhi='#5a8a7a',chioma=o.get('chioma','#5a3a2c'),**q),M)
    if tempo:
        s=O({'f':RAG,'m':RAM,'s':SIG,'u':SIM,'b':BIM}[k[0]],{'f1':'fc_shibu','f3':'fc_dark','b1':'female','b2':'fc_shibu','sa':'fc_shibu'}.get(k,'maleface'),**({'uomo':0} if k[0]=='b' else {}));pantaloni(s,B,'denim',taglio=.007,**(dict(fondo=.043,lung=.095) if tempo=='p' else dict(fondo=.052 if k[0]=='f' else .060)));g=cappotto(s,A,'tela' if tempo=='p' else 'lana',.30,1 if tempo=='p' else 0,'#d8d4c8' if tempo=='p' else '#3a2a22')
        if tempo=='i':sciarpa(s,'#efe8da')
        z=('gomma',dict(tomaia=S_,suola='#efe7d6',sotto='#b98a5a',mat='gomma')) if tempo=='p' else ('stivaletto',dict(tomaia=S_,suola='#2a2422',sotto='#6a4a34',punta=S_,lacci='#3a2a22',mat='cuoio'))
        s.o['slot']=dict(sopra=A,sotto=B,scarpa=S_,luce='#efe8da');finisci(s,g,ID,*z);return
    if k=='f1':s=O(RAG,'fc_shibu');pantaloni(s,B,'denim',taglio=.013,fondo=.072);g=tee(s,A,.02,.022);z='campus',CAMPUS(S_)
    if k=='f2':s=O(RAG,'fc_rubin');g=tee(s,A,.05,.013);gonna(s,s.N['C_Hips'][1]+.080,.47,A,largo=.070,w0=.019);cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.022);z='sandalo',dict(tomaia=S_,suola='#c9a27a',sotto='#a06a44',soletta='#c9a27a')
    if k=='f3':s=O(RAG,'fc_dark');g=maglia(s,A,mat='maglia',largo=.013,orlo_y=.03);colletto(s,g,A,h=.030);gonna(s,s.N['C_Hips'][1]+.075,.48,B,pieghe_=20,largo=.045,w0=.019);calze(s,'#262833',s.N['L_LowerLeg'][1]-.05);z='stivale',NERI
    if k=='f4':s=O(RAG,'female');pantaloncini(s,B);g=felpa(s,A);z='forza',FORZA('#f7f5f0',S_)
    if k=='f5':s=O(RAG,'fc_rubin',gamba=1.08) if 0 else O(dict(RAG,gamba=1.08),'fc_dark');pantaloni(s,B,'tela',taglio=.012,fondo=.075);g=maglia(s,S_+'' if 0 else '#efe8da',mat='maglia',largo=.012,orlo_y=.03,sotto=.090);colletto(s,g,'#efe8da',h=.018);giacca(s,A,'#c9ccd2',mat='denim',giu=.05,manica='lunga',apri=.036,largo=.021,mod=1);z='chelsea',NERI
    if k=='m1':s=O(RAM,'maleface');pantaloni(s,B,'denim',taglio=.015,fondo=.080);g=felpa(s,A);z='forza',FORZA('#f7f5f0',S_)
    if k=='m2':s=O(RAM,'maleface');pantaloncini(s,B,'tela');g=tee(s,A);z='dunk',DUNK(S_)
    if k=='m3':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.014,fondo=.076);g=maglia(s,'#efe8da',mat='maglia',largo=.011,orlo_y=.02,sotto=.105);colletto(s,g,'#efe8da',h=.016);giacca(s,A,'#c9ccd2',mat='denim',giu=.0,manica='lunga',apri=.040,largo=.021,mod=1);z='scarponcino',GRANO
    if k=='m4':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.014,fondo=.076);g=tee(s,A,b='#efe8da');occhiali(s);z='mocassino',dict(tomaia=S_,suola='#2a2422',sotto='#7a5236')
    if k=='sa':s=O(SIG,'fc_shibu');pantaloni(s,B,'tela',fondo=.064,taglio=.012);g=maglia(s,'#efe8da',mat='maglia',largo=.013,orlo_y=.02,sotto=.110);colletto(s,g,'#efe8da',h=.020);giacca(s,A,A,mat='lana',giu=-.05,manica='lunga',apri=.045,largo=.024,mod=1);occhiali(s,'#6a3a2c');z='mocassino',dict(tomaia=S_,suola='#3a2a22',sotto='#8a6242')
    if k=='sb':s=O(SIG,'fc_shibu');g=maglia(s,A,mat='lana',largo=.032,orlo_y=.03);colletto(s,g,A,h=.020);gonna(s,s.N['C_Hips'][1]+.070,.54,B,largo=.05,w0=.011);calze(s,'#4a3b3a',s.N['L_LowerLeg'][1]-.06);z='ballerina',dict(tomaia=S_,suola='#2a2422',sotto='#a07a54',mat='cuoio')
    if k=='ua':s=O(SIM,'maleface');pantaloni(s,B,'tela',fondo=.066);g=maglia(s,A,mat='tela',largo=.016,orlo_y=-.01);colletto(s,g,A,h=.022);cintura(s,s.N['C_Hips'][1]+.02,V0=g['V'],fuori=.004) if 0 else None;occhiali(s);z='mocassino',dict(tomaia=S_,suola='#2a2422',sotto='#7a5236')
    if k=='ub':s=O(SIM,'maleface');pantaloni(s,B,'denim',fondo=.068);g=maglia(s,'#efe8da',mat='maglia',largo=.013,orlo_y=.02,sotto=.115);colletto(s,g,'#efe8da',h=.018);giacca(s,A,'#5a3324',mat='tela',giu=-.05,manica='lunga',apri=.045,largo=.026,mod=1);z='stivaletto',dict(tomaia=S_,suola='#2a2422',sotto='#6a4a34',punta=S_,lacci='#3a2a22',mat='cuoio')
    if k=='na':s=O(NON,'fc_shibu');g=maglia(s,A,mat='lana',largo=.033,orlo_y=.02);colletto(s,g,A,h=.020);gonna(s,s.N['C_Hips'][1]+.065,.59,B,largo=.05,w0=.011);calze(s,'#6a5a50',s.N['L_LowerLeg'][1]-.06);occhiali(s,'#8a6a3a');z='mocassino',dict(tomaia=S_,suola='#3a2a22',sotto='#8a6242')
    if k=='no':s=O(NOM,'maleface');pantaloni(s,B,'tela',fondo=.068);g=maglia(s,'#efe8da',mat='maglia',largo=.013,orlo_y=.02,sotto=.115);colletto(s,g,'#efe8da',h=.022);giacca(s,A,A,mat='lana',giu=-.04,manica='lunga',apri=.045,largo=.024,mod=1);occhiali(s,'#6a5a3a');z='mocassino',dict(tomaia=S_,suola='#3a2a22',sotto='#8a6242')
    if k=='f6':s=O(RAG,'fc_rubin');pantaloncini(s,B,'tela');g=tee(s,A,-.02,.022);z=('scalzo',)
    if k=='m5':s=O(RAM,'maleface');pantaloncini(s,B,'tela');g=tee(s,A,-.03,.024);z=('scalzo',)
    if k=='sc':s=O(SIG,'fc_shibu');g=tee(s,A,.05,.015);gonna(s,s.N['C_Hips'][1]+.080,.56,A,largo=.065,w0=.018);z=('scalzo',)
    if k=='uc':s=O(SIM,'maleface');pantaloncini(s,B,'tela');g=maglia(s,A,manica='corta',mat='tela',largo=.024,orlo_y=-.03);colletto(s,g,A,h=.016);z=('scalzo',)
    if k=='f7':s=O(RAG,'fc_shibu');g=maglia(s,A,mat='felpa',largo=.032,orlo_y=.03);colletto(s,g,A,h=.014);gonna(s,s.N['C_Hips'][1]+.070,.62,B,pieghe_=16,largo=.055,w0=.010);z='campus',CAMPUS(S_)
    if k=='f8':s=O(RAG,'female');pantaloni(s,B,'tela',taglio=.014,fondo=.070);g=maglia(s,A,mat='tela',largo=.016,orlo_y=-.01);colletto(s,g,'#efe8da',h=.018);occhiali(s,'#3a2a2a');z='ballerina',dict(tomaia=S_,suola='#2a2422',sotto='#a07a54',mat='cuoio')
    if k=='m6':s=O(RAM,'maleface');pantaloni(s,B,'denim',taglio=.013,fondo=.066);g=maglia(s,A,mat='lana',largo=.022,orlo_y=-.02);costa(s,g,A);colletto(s,g,A,h=.018);z='trail',TRAIL('#d9d4c8',S_)
    L_='#efe8da'
    if k=='f9':s=O(RAG,'fc_dark');pantaloni(s,B,'denim',taglio=.016,fondo=.084);g=strati2(s,L_,A,.0);z='dunk',DUNK(S_)
    if k=='fa':s=O(RAG,'fc_shibu');pantaloni(s,B,'denim',taglio=.014,fondo=.068,barile=.24);g=zippata(s,A);z='alta',ALTA(S_)
    if k=='fb':s=O(RAG,'fc_rubin');g=maglia(s,A,mat='lana',largo=.034,orlo_y=.03);costa(s,g,A);colletto(s,g,A,h=.016);gonna(s,s.N['C_Hips'][1]+.064,.654,B,largo=.040,w0=.016);z='terrazza',TERR('#f6f3ec',S_)
    if k=='fc':s=O(RAG,'female');pantaloni(s,B,'tela',taglio=.016,fondo=.086,tasche=1);g=felpa(s,A,.03);z='forza',FORZA('#f7f5f0',S_)
    if k=='m7':s=O(RAM,'maleface');pantaloni(s,B,'denim',taglio=.016,fondo=.090);g=strati2(s,L_,A);z='dunk',DUNK(S_)
    if k=='m8':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.016,fondo=.086,tasche=1);g=zippata(s,A);z='forza',FORZA('#f7f5f0',S_)
    if k=='m9':s=O(RAM,'maleface');pantaloni(s,B,'denim',taglio=.015,fondo=.084);g=maglia(s,L_,manica='corta',mat='maglia',largo=.009,orlo_y=-.02,sotto=.092);colletto(s,g,L_,h=.014);giacca(s,A,A,mat='tela',giu=.02,manica='lunga',apri=.042,largo=.034,mod=1);occhiali(s);z='campus',CAMPUS(S_)
    if k=='sd':s=O(SIG,'fc_shibu');pantaloni(s,B,'tela',taglio=.014,fondo=.076,barile=.16);g=maglia(s,A,mat='lana',largo=.022,orlo_y=.0);costa(s,g,A);colletto(s,g,A,h=.026);z='derby',DERB(S_)
    if k=='ud':s=O(SIM,'maleface');pantaloni(s,B,'tela',taglio=.014,fondo=.082);g=zippata(s,A,giu=.0);z='senzalacci',SLIP(S_)
    # da discoteca: paillettes, raso, zeppe e scarpe lucide
    LU=lambda c:dict(tomaia=c,suola='#17151a',sotto='#3a3438',mat='lucida',filo=c,collo=c)
    if k=='fg':s=O(RAG,'fc_rubin');g=maglia(s,A,manica='corta',mat='paillettes',largo=.010,orlo_y=.05);colletto(s,g,A,h=.012);gonna(s,s.N['C_Hips'][1]+.080,.45,A,mat='paillettes',largo=.055,w0=.017);cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.024,col='#17151a');calze(s,'#1d1a22',s.N['L_LowerLeg'][1]-.05);z='zeppa',LU(S_)
    if k=='fh':s=O(RAG,'fc_shibu');pantaloni(s,B,'raso',taglio=.015,fondo=.094);g=maglia(s,A,mat='paillettes',largo=.013,orlo_y=.045);colletto(s,g,A,h=.030);cintura(s,s.N['C_Hips'][1]+.070,V0=g['V'],fuori=.005,h=.026,col='#c9a24a');z='zeppa',LU(S_)
    if k=='fj':s=O(dict(RAG,gamba=1.08),'fc_dark');pantaloni(s,B,'raso',taglio=.012,fondo=.076);g=maglia(s,'#efe8da',mat='raso',largo=.012,orlo_y=.03,sotto=.090);colletto(s,g,'#efe8da',h=.018);giacca(s,A,'#cfd3dc',mat='paillettes',giu=.04,manica='lunga',apri=.038,largo=.021,mod=1);z='chelsea',LU(S_)
    # 2031: trenta abiti nuovi, di tutti i giorni
    def G_(sk=.45,largo=.05,pie=0,mat='tela',dy=.075,w=.016,**q):gonna(s,s.N['C_Hips'][1]+dy,sk,B,mat=mat,pieghe_=pie,largo=largo,w0=w,**q)
    if k=='ia':s=O(dict(RAG,gamba=1.02),'fc_dark');baggy(s,B);g=tee(s,A,.05,.012);z='paparina',RUN(S_,'#c9ccd2')
    if k=='ib':s=O(RAG,'fc_shibu');baggy(s,B,'denim',tasche=1);g=felpa(s,A,.045);z='larga',CAMPUS(S_)
    if k=='ic':s=O(RAG,'fc_rubin');pantaloni(s,B,'tela',taglio=.016,fondo=.080,lung=.030);g=maglia(s,A,manica='corta',mat='tela',largo=.026,orlo_y=.02);colletto(s,g,A,h=.022);z='pescatora',BIRK(S_,'cuoio')
    if k=='id':s=O(RAG,'fc_shibu');g=tee(s,A,.05,.013);G_(.62,.06,0,'denim');z='spugna',dict(tomaia=S_,suola=S_,sotto=S_,soletta=S_,mat='gomma')
    if k=='ie':s=O(dict(RAG,gamba=1.03),'fc_dark');leggings(s,'#1f2027');g=zippata(s,A,'tela',giu=.02,largo=.026);z='razzo',RUN(S_,'#e8563a')
    if k=='if':s=O(dict(RAG,tacco=.032),'fc_dark');pantaloni(s,B,'lana',taglio=.014,fondo=.076,lung=.008);g=maglia(s,A,mat='lana',largo=.012,orlo_y=.05);colletto(s,g,A,h=.046);z='gattina',VERN(S_)
    if k=='ig':s=O(dict(RAG,tacco=.030),'fc_shibu');g=maglia(s,A,mat='lana',largo=.020,orlo_y=.045);costa(s,g,A);G_(.44,.050,18);collant(s,'#2a2630');z='bambola',VERN(S_)
    if k=='ih':s=O(dict(RAG,gamba=1.04),'fc_dark');pantaloni(s,B,'denim',taglio=.010,fondo=.052);g=maglia(s,L_,mat='maglia',largo=.013,orlo_y=.02,sotto=.095);colletto(s,g,L_,h=.016);giacca(s,A,'#cfd2d8',mat='pelle_liscia',giu=-.01,manica='lunga',apri=.040,largo=.026,mod=1);z='motociclista',VERN(S_,'#17151a','cuoio')
    if k=='ii':s=O(dict(RAG,tacco=.038),'fc_rubin');g=serafino(s,A,giu=.05);G_(.50,.055,0,'denim');cintura(s,s.N['C_Hips'][1]+.075,V0=g['V'],fuori=.004,h=.026);z='texanino',TEX(S_)
    if k=='ij':s=O(RAG,'fc_shibu');leggings(s,'#2b2c36');g=cappotto(s,A,'tela',.10,1,'#e9e4d6');z='doposci',dict(tomaia=S_,suola='#2a2422',sotto='#6a4a34',punta=S_,lacci='#efe8da',mat='tela')
    if k=='ik':s=O(RAG,'fc_dark');baggy(s,B,'tela',largo=.92);g=cappotto(s,A,'tela',.22,1,'#d8d4c8');z='pozzanghera',dict(tomaia=S_,suola='#efe7d6',sotto='#b98a5a',mat='gomma')
    if k=='il':s=O(RAG,'fc_rubin');g=maglia(s,L_,manica='corta',mat='tela',largo=.016,orlo_y=.05);G_(.60,.070);z='corda',dict(tomaia=S_,suola='#d2ad78',sotto='#8a6248',mat='tela')
    if k=='im':s=O(dict(RAG,tacco=.062),'fc_dark');g=maglia(s,A,mat='costina',largo=.011,orlo_y=.05);G_(.52,.035,0,'camoscio');collant(s,'#221f27');z='calzastivale',VERN(S_,'#17151a','cuoio')
    if k=='in':s=O(RAG,'female');pantaloni(s,B,'tela',taglio=.013,fondo=.056,tasche=1);g=felpa(s,A,.02);z='sentiero',TRAIL(S_,'#d98a3a')
    if k=='ya':s=O(dict(RAG,gamba=1.05,spalle=1.04),'fc_dark');pantaloni(s,B,'lana',taglio=.014,fondo=.076,lung=.008);g=maglia(s,L_,mat='costina',largo=.010,orlo_y=.05);colletto(s,g,L_,h=.050);giacca(s,A,'#cfd2d8',mat='lana',giu=-.02,manica='lunga',apri=.050,largo=.030,mod=1);z='loafer',LU(S_)
    if k=='yb':s=O(dict(RAG,gamba=1.05,spalle=1.04),'fc_dark');pantaloni(s,B,'tela',taglio=.014,fondo=.072);g=maglia(s,A,mat='lana',largo=.022,orlo_y=.02);colletto(s,g,A,h=.030);z='loafer',LU(S_)
    # abiti del Multiverso, da donne adulte: cappotti, blazer, maglieria, calze nere. Niente divise scolastiche
    NE='#25222b'
    if k=='z2':s=O(dict(RAG,gamba=1.05),'fc_rubin');hy=s.N['C_Hips'][1];gonna(s,hy+.064,.66,B,mat='lana',largo=.05,w0=.014);collant(s,NE);g=cappotto(s,A,'lana',.30,0,'#d8c08a');sciarpa(s,L_);z='tronchetto',VERN(S_,'#241a18','cuoio')
    if k=='z3':s=O(dict(RAG,gamba=1.05),'fc_shibu');hy=s.N['C_Hips'][1];g=maglia(s,L_,mat='costina',largo=.010,orlo_y=.03,sotto=.095);colletto(s,g,L_,h=.045);gonna(s,hy+.075,.66,B,mat='lana',largo=.055,w0=.014);giacca(s,A,'#e9dcc0',mat='lana',giu=-.06,manica='lunga',apri=.055,largo=.034,mod=1);collant(s,NE);z='mocassino',VERN(S_)
    if k=='z4':s=O(dict(RAG,gamba=1.05,tacco=.040),'fc_dark');hy=s.N['C_Hips'][1];g=maglia(s,A,mat='raso',largo=.014,orlo_y=.05);colletto(s,g,A,h=.022);gonna(s,hy+.085,.68,B,largo=.070,w0=.016);cintura(s,hy+.085,V0=g['V'],fuori=.004,h=.030,col='#2a2422');collant(s,NE);z='maryjane',VERN(S_)
    if k=='z5':s=O(dict(RAG,gamba=1.05),'fc_rubin');hy=s.N['C_Hips'][1];g=maglia(s,A,mat='lana',largo=.030,orlo_y=.02);costa(s,g,A);colletto(s,g,A,h=.050);gonna(s,hy+.064,.45,B,mat='camoscio',pieghe_=0,largo=.045,w0=.016);collant(s,NE);z='anfibione',ANFI('#26222a','#d8b04a')
    if k=='z6':s=O(dict(RAG,gamba=1.05),'female');hy=s.N['C_Hips'][1];pantaloni(s,B,'lana',taglio=.016,fondo=.082,lung=.006);g=maglia(s,L_,mat='raso',largo=.011,orlo_y=.04);colletto(s,g,L_,h=.018);giacca(s,A,'#cfd2d8',mat='lana',giu=-.03,manica='lunga',apri=.045,largo=.026,mod=1);z='loafer',LU(S_)
    if k=='za':s=O(dict(RAG,gamba=1.05,tacco=.030,collog=.94),'female');g=maglia(s,A,mat='costina',largo=.008,orlo_y=.05);colletto(s,g,A,h=.052);gonna(s,s.N['C_Hips'][1]+.085,.44,A,mat='costina',largo=.006,w0=.012);calze(s,B,s.N['L_LowerLeg'][1]+.085,'maglia',1);z='maryjane',VERN(S_,'#d8d2bc')
    if k=='io':s=O(dict(RAG,tacco=.0),'fc_shibu');pantaloni(s,B,'tela',taglio=.014,fondo=.078,lung=.006);g=tee(s,A,.05,.012);z='altissima',BIRK(S_,'cuoio')
    if k=='ip':s=O(dict(RAG,gamba=1.03),'fc_dark');campana(s,B);g=strati2(s,L_,A,.03,.020);z='larga',CAMPUS(S_)
    if k=='iq':s=O(RAG,'fc_rubin');capri(s,B,'denim');g=maglia(s,A,mat='tela',largo=.022,orlo_y=.01);colletto(s,g,A,h=.022);z='corda',dict(tomaia=S_,suola='#d2ad78',sotto='#8a6248',mat='tela')
    if k=='ir':s=O(RAG,'fc_shibu');bermuda(s,B,'denim');g=tee(s,A,.0,.024);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.10);z='paparina',RUN('#f3efe6',S_)
    if k=='is':s=O(dict(RAG,tacco=.032),'fc_dark');pantaloni(s,B,'raso',taglio=.014,fondo=.080,lung=.010);g=maglia(s,L_,mat='raso',largo=.013,orlo_y=.03,sotto=.090);colletto(s,g,L_,h=.016);giacca(s,A,'#3a2a22',mat='lana',giu=-.02,manica='lunga',apri=.040,largo=.028,mod=1);z='gattina',VERN(S_)
    if k=='it':s=O(RAG,'fc_shibu');baggy(s,B,'felpa',largo=.96);g=zippata(s,A,'felpa',giu=.02,largo=.026);z='spugna',dict(tomaia=S_,suola=S_,sotto=S_,soletta=S_,mat='gomma')
    if k=='iu':s=O(dict(RAG,gamba=1.02),'fc_rubin');g=maglia(s,A,mat='lana',largo=.030,orlo_y=.02);costa(s,g,A);colletto(s,g,A,h=.040);G_(.58,.050,24,'lana');z='motociclista',VERN(S_,'#17151a','cuoio')
    # Petra, la vigile; Olga, le pulizie; Zoe, sempre in diretta; Dora, del negozio di scarpe
    if k=='iv':s=O(RAG,'fc_dark');pantaloni(s,B,'tela',taglio=.010,fondo=.056);g=maglia(s,A,mat='tela',largo=.015,orlo_y=.02);colletto(s,g,A,h=.024);cravatta(s,g,'#1c2230');cintura(s,s.N['C_Hips'][1]+.060,'#f3efe6',V0=g['V'],fuori=.005,h=.034);z='motociclista',VERN(S_,'#17151a','lucida')
    if k=='iw':s=O(RAG,'fc_rubin');pantaloni(s,B,'tela',taglio=.015,fondo=.064);g=tunica(s,A,'tela',.018,lung=.24);cintura(s,s.N['C_Hips'][1]+.095,'#f3efe6',V0=g['V'],fuori=.006,h=.026);z='pozzanghera',dict(tomaia=S_,suola='#efe7d6',sotto='#b98a5a',mat='gomma')
    if k=='ix':s=O(dict(RAG,gamba=1.05),'fc_shibu');pantaloni(s,B,'raso',taglio=.015,fondo=.072,tasche=1);g=zippata(s,A,'paillettes',giu=.03,largo=.026);z='altissima',BIRK(S_,'lucida')
    if k=='ja':s=O(RAM,'maleface');baggy(s,B);g=tee(s,A,.0,.024);z='paparina',RUN(S_,'#c9ccd2')
    if k=='jb':s=O(RAM,'maleface');baggy(s,B,'tela',tasche=1);g=felpa(s,A,.0);z='larga',CAMPUS(S_)
    if k=='jc':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.014,fondo=.072);g=maglia(s,A,manica='corta',mat='tela',largo=.022,orlo_y=-.01);colletto(s,g,A,h=.024);z='corda',dict(tomaia=S_,suola='#d2ad78',sotto='#8a6248',mat='tela')
    if k=='jd':s=O(RAM,'maleface');pantaloni(s,B,'denim',taglio=.012,fondo=.066);g=cappotto(s,A,'tela',.10,1,'#e9e4d6');z='sentiero',TRAIL(S_,'#d98a3a')
    if k=='je':s=O(RAM,'maleface');bermuda(s,B,'tela');g=tee(s,A,-.01,.024);z='pescatora',BIRK(S_,'cuoio')
    if k=='jf':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.012,fondo=.060,tasche=1);g=zippata(s,A,'tela',giu=.0,largo=.028);z='razzo',RUN(S_,'#e8563a')
    if k=='ga':s=O(RAG,'fc_dark');leggings(s,'#22232b');g=tunica(s,A,'felpa',cap=1);z='dunk',DUNK(S_)
    if k=='gb':s=O(dict(RAG,tacco=.040),'fc_shibu');g=maglia(s,A,mat='lana',largo=.014,orlo_y=.05);colletto(s,g,A,h=.026);gonna(s,s.N['C_Hips'][1]+.075,.46,B,pieghe_=20,largo=.050,w0=.019);collant(s,'#26222b');z='maryjane',VERN(S_)
    if k=='gc':s=O(dict(RAG,tacco=.050),'female');pantaloni(s,B,'denim',taglio=.014,fondo=.078,lung=.010);g=zippata(s,A,'tela');z='tronchetto',VERN(S_,'#241a18','cuoio')
    if k=='gd':s=O(dict(RAG,gamba=1.08),'fc_dark');g=maglia(s,A,mat='felpa',largo=.034,orlo_y=.01);costa(s,g,A);colletto(s,g,A,h=.016);gonna(s,s.N['C_Hips'][1]+.064,.45,B,mat='camoscio',largo=.045,w0=.016);collant(s,'#24232c');z='anfibione',ANFI(S_ if S_ else '#1b1a1f')
    if k=='ge':s=O(dict(RAG,tacco=.055),'fc_dark');pantaloni(s,B,'raso',taglio=.013,fondo=.070,lung=.012);g=maglia(s,L_,mat='raso',largo=.013,orlo_y=.03,sotto=.090);colletto(s,g,L_,h=.016);giacca(s,A,'#d9b45a',mat='tela',giu=-.05,manica='lunga',apri=.040,largo=.024,mod=1);z='decollete',VERN(S_)
    if k=='gf':s=O(RAG,'female');pantaloni(s,B,'tela',taglio=.012,fondo=.062,tasche=1);g=felpa(s,A,.03);z='trail',TRAIL('#8f958c',S_)
    if k=='gh':s=O(RAG,'fc_shibu');leggings(s,'#3a2f3a');g=tunica(s,A,'lana',.036,lung=.30);z='runner',RUN('#efe8da',S_)
    if k=='gi':s=O(dict(RAG,gamba=1.05,tacco=.055),'fc_dark');g=maglia(s,A,mat='lana',largo=.014,orlo_y=.05);colletto(s,g,A,h=.016);gonna(s,s.N['C_Hips'][1]+.075,.58,B,mat='raso',largo=.045,w0=.018);collant(s,'#3a2f33');z='decollete',VERN(S_)
    if k=='gl':s=O(RAG,'fc_rubin');pantaloni(s,B,'denim',taglio=.014,fondo=.074,lung=.045);g=tee(s,A,.02,.018);z='birk',BIRK(S_,'cuoio')
    if k=='mk':s=O(RAM,'maleface');pantaloncini(s,B,'tela');g=tee(s,A,-.02,.020);z='birk',BIRK(S_,'cuoio')
    if k=='se':s=O(dict(SIG,tacco=.050),'fc_shibu');g=maglia(s,A,mat='lana',largo=.016,orlo_y=.05);colletto(s,g,A,h=.030);gonna(s,s.N['C_Hips'][1]+.080,.54,A,mat='lana',largo=.062,w0=.020);cintura(s,s.N['C_Hips'][1]+.080,V0=g['V'],fuori=.004,h=.026,col='#6a3f2a');collant(s,'#2a262c');z='tronchetto',VERN(S_,'#241a18','cuoio')
    if k=='sf':s=O(dict(SIG,tacco=.055),'fc_shibu');pantaloni(s,B,'tela',taglio=.013,fondo=.068,lung=.012);g=maglia(s,L_,mat='raso',largo=.013,orlo_y=.03,sotto=.100);colletto(s,g,L_,h=.018);giacca(s,A,A,mat='lana',giu=-.05,manica='lunga',apri=.045,largo=.024,mod=1);z='decollete',VERN(S_)
    if k=='ue':s=O(SIM,'maleface');pantaloni(s,B,'tela',taglio=.014,fondo=.074);g=zippata(s,A,'tela',giu=.0);z='runner',RUN('#efe8da',S_)
    if k=='mi':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.016,fondo=.088);g=maglia(s,'#efe8da',manica='corta',mat='maglia',largo=.008,orlo_y=.01,sotto=.092);colletto(s,g,'#efe8da',h=.014);giacca(s,A,'#efe6d6',mat='lana',giu=.0,manica='lunga',apri=.042,largo=.030,mod=1);z='runner',RUN('#efe8da',S_)
    if k=='mj':s=O(RAM,'maleface');pantaloni(s,B,'tela',taglio=.013,fondo=.072,tasche=1);g=zippata(s,A,'tela');z='forza',FORZA('#f7f5f0',S_)
    if k=='mg':s=O(RAM,'maleface');pantaloni(s,B,'raso',taglio=.014,fondo=.074);g=maglia(s,A,mat='raso',largo=.020,orlo_y=-.01);colletto(s,g,A,h=.024);z='mocassino',LU(S_)
    if k=='mh':s=O(RAM,'maleface');pantaloni(s,B,'raso',taglio=.014,fondo=.078);g=maglia(s,'#17151a',manica='corta',mat='maglia',largo=.009,orlo_y=-.0,sotto=.092);colletto(s,g,'#17151a',h=.014);giacca(s,A,'#cfd3dc',mat='paillettes',giu=.0,manica='lunga',apri=.042,largo=.030,mod=1);z='anfibio',ANFI()
    if k=='b1':s=O(BIM,'female');pantaloni(s,B,'denim',fondo=.062,taglio=.013);g=felpa(s,A);z='sneaker',SN(S_)
    if k in('pa','pb','pc','pd'):
        # pigiama party: maglia morbida, pantaloni larghi, ciabatte chiuse o a due fasce
        s=O(dict(RAG),{'pa':'fc_dark','pb':'fc_dark','pc':'fc_shibu','pd':'female'}[k]);pantaloni(s,B,'raso' if k=='pa' else 'maglia',taglio=.016,fondo=.072);g=maglia(s,A,mat='raso' if k=='pa' else 'maglia',largo=.024,orlo_y=-.05);costa(s,g,A) if k!='pa' else None;colletto(s,g,A,h=.014);z=('birk',BIRK('#3a2f38','cuoio')) if k in('pa','pb') else ('forza',FORZA('#fbf8f2','#8fb0a0' if k=='pc' else '#e0b070'))
    if k=='ha':s=O(dict(RAG,gamba=1.02),'fc_dark');baggy(s,B);g=felpa(s,A,.02);z='dunk',DUNK(S_)
    if k=='hb':s=O(RAG,'fc_shibu');baggy(s,B,'tela',tasche=1);g=tee(s,A,.0,.022);z='campus',CAMPUS(S_)
    if k=='hm':s=O(RAM,'maleface');baggy(s,B);g=felpa(s,A);z='sneaker',SN(S_)
    if k=='hn':s=O(RAM,'maleface');baggy(s,B,'tela',tasche=1);g=zippata(s,A,'tela');z='dunk',DUNK(S_)
    if k=='gj':s=O(dict(RAG,gamba=1.04),'fc_dark');campana(s,B);g=serafino(s,A,giu=.055);z='retro',RETRO(S_,S_)
    if k=='gk':s=O(RAG,'fc_shibu');baggy(s,B,'felpa',largo=.94);g=strati2(s,L_,A,.0,.022);z='balletto',BALL(S_)
    if k=='gn':s=O(RAG,'fc_dark');pantaloncini(s,B);g=tee(s,A,.0,.024);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.09);z='retro',RETRO(S_,S_)
    if k=='go':s=O(dict(RAG,gamba=1.03),'fc_shibu');g=zippata(s,A,'tela',giu=.045,largo=.022);gonna(s,s.N['C_Hips'][1]+.052,.327,B,pieghe_=22,largo=.050,w0=.009);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.12);z='retro',RETRO(S_,S_)
    if k=='mo':s=O(RAM,'maleface');bermuda(s,B);g=tee(s,A,-.02,.026);calze(s,'#f6f3ec',s.N['L_Foot'][1]+.10);z='retro',RETRO(S_,S_)
    if k=='gm':s=O(dict(RAG,gamba=1.02),'female');capri(s,B);g=zippata(s,A,'tela',giu=.03,largo=.022);z='balletto',BALL(S_,'#f3efe6','pelle_liscia')
    if k=='mn':s=O(RAM,'maleface');baggy(s,B,largo=.98);g=strati2(s,L_,A,.0,.026);z='retro',RETRO(S_,S_)
    if k=='gr':s=O(dict(RAG,gamba=1.03),'fc_dark');pantaloni(s,B,'tela',taglio=.013,fondo=.058,tasche=1);g=zippata(s,A,'tela');z='calcio',CALC(S_,'#f7f4ec')
    if k=='gs':s=O(dict(RAG,gamba=1.05),'fc_dark');leggings(s,'#1b1a20');g=tunica(s,A,'lana',.036,lung=.30);z='plateau',PLAT()
    if k=='gt':s=O(RAG,'fc_shibu');pantaloni(s,B,'tela',taglio=.014,fondo=.072,lung=.030);g=maglia(s,A,mat='lana',largo=.022,orlo_y=-.01);costa(s,g,A);colletto(s,g,A,h=.020);z='loafer',LOAF(S_)
    if k=='gu':s=O(dict(RAG,tacco=.060),'fc_rubin');pantaloni(s,B,'raso',taglio=.014,fondo=.084,lung=.012);g=maglia(s,A,manica='corta',mat='raso',largo=.016,orlo_y=.02);colletto(s,g,A,h=.012);z='blocco',dict(tomaia=S_,suola='#2a2026',sotto='#a07a54',soletta='#e6d3b4',mat='lucida')
    if k=='gw':s=O(dict(RAG,tacco=.070),'fc_dark');pantaloni(s,B,'raso',taglio=.013,fondo=.066,lung=.085);g=maglia(s,L_,mat='raso',largo=.014,orlo_y=.03,sotto=.090);colletto(s,g,L_,h=.018);giacca(s,A,'#d9b45a',mat='lana',giu=-.10,manica='lunga',apri=.040,largo=.026,mod=1);z='cinghie',dict(tomaia=S_,suola='#1b181d',sotto='#a07a54',soletta='#e6d3b4',mat='lucida')
    if k=='gp':s=O(dict(RAG,tacco=.078),'fc_dark');pantaloni(s,B,'raso',taglio=.013,fondo=.066,lung=.012);g=maglia(s,L_,mat='raso',largo=.013,orlo_y=.03,sotto=.090);colletto(s,g,L_,h=.020);giacca(s,A,'#d9b45a',mat='lana',giu=-.10,manica='lunga',apri=.040,largo=.026,mod=1);z='spillo',VERN(S_)
    if k=='gq':s=O(dict(RAG,gamba=1.06),'fc_dark');pantaloni(s,B,'tela',taglio=.012,fondo=.056,tasche=1);g=maglia(s,L_,mat='maglia',largo=.013,orlo_y=.02,sotto=.095);colletto(s,g,L_,h=.016);giacca(s,A,'#cfd2d8',mat='pelle_liscia',giu=-.02,manica='lunga',apri=.040,largo=.024,mod=1);z='corazza',CORA()
    DIV={'va':('volley','fc_dark',1.04,'7',('volo',CAMPO(S_,L_))),'vb':('volley','fc_shibu',1.06,'12',('voloalta',CAMPO(S_,'#23262e',u='#d8c9a8'))),'vc':('volley','fc_shibu',1.02,'5',('runner',RUN(S_,L_))),'vd':('volley','fc_dark',1.04,'10',('indoor',CAMPO(S_,'#f6f3ec','#c08a52'))),
        'ka':('basket','fc_dark',1.05,'23',('parquet',CAMPO(S_,'#f3efe6',u='#d9573a',m='pelle_liscia'))),'kb':('basket','female',1.06,'9',('alta',ALTA(S_,L_))),'kc':('basket','fc_shibu',1.0,'4',('dunk',DUNK(S_))),'kd':('basket','fc_shibu',1.03,'31',('mezza',CAMPO(S_,'#8fa6bd',u='#8fa6bd'))),
        'ca':('calcio','fc_dark',1.06,'10',('tondi',CALC(S_,'#f6f3ec'))),'cb':('calcio','fc_rubin',1.04,'9',('calzino',TACCH(S_,'#17181c','#17181c'))),'cc':('calcio','fc_shibu',1.02,'1',('lama',TACCH(S_,'#f6f3ec','#f6f3ec'))),'cd':('calcio','female',1.08,'6',('ferri',TACCH(S_,'#8d1f2a','#c9ccd2')))}
    if k in DIV:
        sp,vo,ga,nu,z=DIV[k];s=O(dict(RAG,gamba=ga),vo);an=s.N['L_Foot'][1]
        if sp=='basket':bermuda(s,B,'maglia');g=tee(s,A,-.05,.026,L_);calze(s,'#f6f3ec',an+.14)
        elif sp=='volley':pantaloncini(s,B,'maglia');g=tee(s,A,-.045,.016,L_);ginocchiere(s,L_);calze(s,'#f6f3ec',an+.11)
        else:pantaloncini(s,B,'maglia');g=tee(s,A,-.045,.020,L_);calze(s,A,s.N['L_LowerLeg'][1]-.045)
        numero(s,g,nu,L_);numero(s,g,nu,L_,1,.16)
    if k=='b2':s=O(BIM,'fc_shibu',uomo=0);pantaloni(s,B,'tela',fondo=.064,taglio=.014);g=tee(s,A,-.03,.022,'#efe8da');z='sneaker',SN(S_)
    if k=='b3':s=O(BIG,'female');pantaloni(s,B,'tela',fondo=.060,taglio=.012);g=maglia(s,A,mat='maglia',largo=.022,orlo_y=-.05);colletto(s,g,A,h=.014);z='sneaker',SN(S_)
    if k=='b4':s=O(BIG,'fc_shibu');pantaloni(s,B,'denim',fondo=.064,taglio=.013);g=felpa(s,A);z='sneaker',SN(S_)
    s.o['slot']=dict(sopra=A,sotto=B,scarpa=S_,luce='#efe8da');finisci(s,g,id,*z)
for c in CHI:
    CORRE=c;(gente if c.startswith('g_') else fai)(c)
