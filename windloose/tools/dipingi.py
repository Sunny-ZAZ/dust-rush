"""python3 tools/dipingi.py PASSATE USCITA id…  : dalle quattro passate a una tavola dipinta 1600x900"""
import sys,os,json,re,zlib,math
import numpy as np,cv2
cv2.setNumThreads(1)
W,H=1600,900
D=os.path.dirname(os.path.abspath(__file__))+'/../src/'
import glob
dat='\n'.join(open(f).read() for f in sorted(glob.glob(D+'*.js')) if re.search(r"el:'\w+',w:'",open(f).read()));arm=open(D+'skills.js').read()
# le armi delle regine stanno in righe brevi: qui diventano come le altre
arm+='\n'+'\n'.join(f"{{id:'w_{k}',for:'{k}',w:'{w}',c:'{c}',m:'{m}'}}" for k,w,c,m in re.findall(r"\['(\w+)','(\w+)','[^']*','[^']*','(#\w+)','(#\w+)',",open(D+'regine.js').read()))
EL={'vento':('#6ff0cf','#0f5a55'),'gelo':('#9fdcff','#1d4a80'),'brace':('#ff8a4a','#7a2413'),'folgore':('#c08bff','#43217e'),'luce':('#ffe28a','#7d5a16'),'ombra':('#ff5f8f','#5a1034')}
# astro, orizzonte, particelle: a ognuno il suo mondo
TEMA=dict(neve='faro monti neve',notte='luna torri piume',rame='sole torri scintille',viola='luna archi note',alba='sole colli petali',vespro='finestra archi carta',menta='sole bosco foglie',lino='sole colli carta',cenere='luna bosco cenere',filo='finestra torri scintille',corallo='onde mare bolle',miele='sole colli petali',vetro='finestra archi vetri',scacco='luna archi vetri',orologio='ruota torri scintille',ragno='luna bosco cenere',drago='sole monti scintille',marea='onde mare bolle',stella='ruota monti stelle',rosa='sole archi petali',valanga='luna monti neve',sipario='finestra archi petali',lampo='ruota monti saette',valzer='finestra archi stelle',trivella='ruota monti scintille',luna='luna mare petali',inchiostro='sole monti macchie',bilancia='ruota archi stelle',ombrello='luna mare gocce',semina='sole colli foglie',dadi='ruota torri vetri',carte='finestra torri carta',tamburo='sole monti scintille',falco='sole monti piume',sapone='onde mare bolle',gesso='finestra archi cenere',ancora='onde mare gocce',lanterna='luna torri scintille',profumo='luna bosco petali',pattini='luna monti neve',radio='ruota torri note',razzo='ruota colli scintille',muro='sole torri cenere',specchio='luna archi vetri',mulino='sole colli piume',gatto='luna torri petali',funi='sole monti foglie',cura='sole bosco foglie',te='sole monti petali',origami='sole monti carta',carillon='finestra archi note',binario='luna torri scintille',fungo='luna bosco bolle',nuvola='sole colli piume',marmo='finestra archi cenere',vessilli='sole monti petali',pallone='sole colli piume',corvo='luna bosco piume',lei='ruota monti piume',lui='ruota monti piume',lente='sole bosco petali',rosalind='sole colli foglie',ottilie='sole bosco petali',nerissa='luna faro bolle',talassa='onde mare bolle',murena='onde archi saette',lune='onde mare stelle',sylvaine='luna bosco foglie',zahra='sole archi scintille',hesper='luna monti neve',vesna='ruota torri cenere')
def rgb(h):return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def lum(x):return x@np.array([.299,.587,.114],np.float32)
def bl(x,s):return cv2.GaussianBlur(x,(0,0),s)
def fbm(r,w,h,f,o=5,asp=1.0):
    a=np.zeros((h,w),np.float32);k=1;t=0
    for i in range(o):
        n=r.random((max(2,int(f*h/w*asp)+3),int(f)+3),np.float32);a+=k*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);t+=k;k*=.52;f*=2
    a/=t;return (a-a.min())/(a.max()-a.min())
def kuwa(x,R):
    """media del settore più uniforme: toglie il dettaglio da rendering e lascia pennellate"""
    acc=0;tot=0;h,w=x.shape[:2]
    for i in range(8):
        k=np.zeros((2*R+1,2*R+1),np.float32);yy,xx=np.mgrid[-R:R+1,-R:R+1];an=np.arctan2(yy,xx)-i*math.pi/4;an=np.abs((an+math.pi)%(2*math.pi)-math.pi);k[(an<math.pi/7)&(xx*xx+yy*yy<=R*R)]=1;k[R,R]=1;k/=k.sum()
        m=cv2.filter2D(x,-1,k,borderType=cv2.BORDER_REPLICATE);v=np.maximum(0,(cv2.filter2D(x*x,-1,k,borderType=cv2.BORDER_REPLICATE)-m*m)).sum(2);g=1/(1+(np.sqrt(v)*30)**6);acc=acc+m*g[...,None];tot=tot+g
    return acc/(tot[...,None]+1e-9)
def poly(m,p,c):cv2.fillPoly(m,[np.round(np.array(p)*16).astype(np.int32)],c,cv2.LINE_AA,4)
def fondo(r,el,tema,col):
    A,O,PA=tema.split();a,b=rgb(EL[el][0]),rgb(EL[el][1]);no=np.array([.018,.024,.055],np.float32)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u,v=xx/W,yy/H
    chiaro=.55 if A=='sole' else .30 if A in('onde','finestra') else .18
    al=no*.6+b*.45;ba=b*.55+a*(.35+chiaro*.5)
    if el=='luce':al=np.array([.10,.09,.22],np.float32);ba=ba*.80;a=a*.86
    X=al+(ba-al)*ss(.0,.78,v)[...,None]
    n=fbm(r,W,H,3.2);n2=fbm(r,W,H,5,asp=2.2);q=cv2.remap(fbm(r,W,H,4,6),xx+(n-.5)*420,yy+(n2-.5)*300,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    neb=ss(.42,.85,q)*(1-ss(.55,.95,v));X=X+(neb[...,None]*(a*.62+col*.18));X*=(1-.45*ss(.35,.75,n2)*(1-ss(.5,.9,v)))[...,None]
    st=np.zeros((H,W),np.float32)
    for _ in range(420):
        x,y=r.random()*W,r.random()**1.5*H*.7;cv2.circle(st,(int(x*16),int(y*16)),int(16*(.4+r.random()**5*2.2)),float(.25+.75*r.random()),-1,cv2.LINE_AA,4)
    X+=(st+bl(st,5)*1.6)[...,None]*(.55+.45*a)*(1-chiaro*.9)
    cx,cy=W*(.60+.16*r.random()),H*(.30+.10*r.random());G=np.zeros((H,W),np.float32);c16=(int(cx*16),int(cy*16))
    d=np.hypot(xx-cx,yy-cy)
    if A in('luna','sole','faro'):
        R=H*(.235+.07*r.random()) if A!='faro' else H*.05;G=ss(R+1.5,R-1.5,d)*(.62+.38*fbm(r,W,H,14)) ;X+=(np.exp(-(d/(R*1.7))**1.3)*.75)[...,None]*a*.6
        if A=='faro':
            an=np.arctan2(yy-cy,xx-cx)
            for z in(.10,2.75):G+=.60*np.exp(-(((an-z+math.pi)%(2*math.pi)-math.pi)/.085)**2)*np.exp(-d/900)
    elif A in('ruota','finestra'):
        R=H*(.36+.05*r.random());c=(int(cx*16),int(cy*16))
        for k,t in((1,7),(.90,2),(.62,4),(.28,5)):cv2.circle(G,c,int(R*k*16),.62,t,cv2.LINE_AA,4)
        N=12 if A=='ruota' else 8
        for i in range(N*(3 if A=='ruota' else 2)):
            z=i*2*math.pi/(N*(3 if A=='ruota' else 2))+.1;k0,k1=((.90,1.0) if i%3 else (.62,1.09)) if A=='ruota' else ((.28,.62) if i%2 else (.28,1.0))
            cv2.line(G,(int((cx+math.cos(z)*R*k0)*16),int((cy+math.sin(z)*R*k0)*16)),(int((cx+math.cos(z)*R*k1)*16),int((cy+math.sin(z)*R*k1)*16)),.6,3 if i%3 else 6,cv2.LINE_AA,4)
            if A=='finestra' and i%2:cv2.circle(G,(int((cx+math.cos(z)*R*.77)*16),int((cy+math.sin(z)*R*.77)*16)),int(R*.115*16),.6,3,cv2.LINE_AA,4)
        G*=.55+.45*n;G=np.maximum(G,.16*ss(R,R*.99,d)*(.5+n2));X+=(np.exp(-(d/(R*1.1))**2)*.42)[...,None]*a*.7
    else:
        for i in range(3):
            y0=H*(.18+i*.12);w=np.sin(xx/(150+i*60)+i*2.1+n*5)*26*(1+i*.4);G+=np.exp(-((yy-y0-w)/(5+i*3))**2)*.40
    X+=(G+bl(G,14)*.55)[...,None]*(a*.55+.45)*.80
    # orizzonte a tre piani: più lontano, più chiaro
    hor=H*.74
    for L in range(3):
        m=np.zeros((H,W),np.float32);y0=hor-H*(.03-.02*L);sc=(.55,.8,1.15)[L]
        if O in('monti','colli','mare','bosco') :
            am={'monti':190,'colli':70,'mare':26,'bosco':60}[O]*sc;fx=np.arange(0,W+8,8);r0=r.random(64)
            pr=np.interp(fx/W*(7+3*L),np.arange(64),r0)
            for f,k in((2.3,.5),(5.1,.25),(11,.12)):pr=pr+k*np.interp((fx/W*(7+3*L)*f)%63,np.arange(64),r0[::-1])
            if O!='monti':pr=bl(pr.astype(np.float32).reshape(1,-1),9).ravel()
            pr=(pr-pr.min())/np.ptp(pr);poly(m,[(0,H)]+[(x,y0-am*k) for x,k in zip(fx,pr)]+[(W,H)],1.)
        if O=='bosco':
            for _ in range(9+L*2):
                x=r.random()*W;h=H*(.30+.34*r.random())*sc;w=9*sc+6*r.random();ti=(r.random()-.5)*60
                poly(m,[(x-w,y0+40),(x+w,y0+40),(x+ti+w*.35,y0-h),(x+ti-w*.35,y0-h)],1.)
                for k in range(7):cv2.ellipse(m,((int((x+ti+(r.random()-.5)*130*sc)*16),int((y0-h+(r.random()-.6)*90*sc)*16))),(int((38+34*r.random())*sc*16),int((20+18*r.random())*sc*16)),0,0,360,1.,-1,cv2.LINE_AA,4)
        if O=='torri':
            for _ in range(8-L):
                x=r.random()*W;h=H*(.12+.34*r.random())*sc;w=(20+34*r.random())*sc;poly(m,[(x-w,y0+60),(x+w,y0+60),(x+w*.86,y0-h),(x-w*.86,y0-h)],1.);poly(m,[(x-w*1.1,y0-h),(x+w*1.1,y0-h),(x,y0-h-w*(1.4+2*r.random()))],1.)
                for k in range(3):cv2.circle(m,(int(x*16),int((y0-h*(.3+.25*k))*16)),int(w*.18*16),.25,-1,cv2.LINE_AA,4)
            poly(m,[(0,y0+20),(W,y0+8),(W,H),(0,H)],1.)
        if O=='archi':
            for _ in range(5-L):
                x=r.random()*W;w=(70+60*r.random())*sc;h=H*(.22+.22*r.random())*sc;t=(r.random()-.5)*.35;R=np.array([[math.cos(t),-math.sin(t)],[math.sin(t),math.cos(t)]]);o=[(-w-22*sc,60),(-w-22*sc,-h)]+[(math.cos(z)*(w+22*sc),-h+math.sin(z)*(w+22*sc)) for z in np.linspace(math.pi,2*math.pi if r.random()<.6 else 1.6*math.pi,22)];i=[(math.cos(z)*w,-h+math.sin(z)*w) for z in np.linspace(math.pi,2*math.pi if len(o)>0 else 0,22)]
                k=o[2:];fin=k[-1];ang=math.atan2(fin[1]+h,fin[0]);inn=[(math.cos(z)*w,-h+math.sin(z)*w) for z in np.linspace((ang+2*math.pi)%(2*math.pi) or 2*math.pi,math.pi,22)];pt=o+inn+[(-w,60)]
                if abs(fin[1]+h)<2:pt=o+[(w+22*sc,60),(w,60)]+inn+[(-w,60)]
                poly(m,[tuple(R@np.array(q)+np.array([x,y0])) for q in pt],1.)
            poly(m,[(0,y0+14),(W,y0+24),(W,H),(0,H)],1.)
        # lastre di pietra inclinate
        if O in('monti','archi','torri') and L==2:
            for _ in range(5):
                x=r.random()*W;w=60+90*r.random();h=90+150*r.random();t=(r.random()-.5)*90;poly(m,[(x-w,y0+90),(x-w*.6+t,y0-h),(x+w*.3+t,y0-h*(.7+.5*r.random())),(x+w,y0+90)],1.)
        c=(ba*.74+a*.14,b*.62+a*.10+no*.3,no*1.0+b*.34)[L];m=np.clip(m,0,1);tx=.5*fbm(r,W,H,16,5,.35)+.5*fbm(r,W,H,26,4,3.2);tx=ss(.30,.68,tx);m=bl(m,(1.6,.9,.5)[L]);M=m[...,None];lu=np.clip(m-np.roll(np.roll(bl(m,2),-3,1),4,0),0,1);sf=ss(.35,.9,bl(m,38));lu=lu+np.clip(1-sf,0,1)*m*.30*tx
        X=X*(1-M)+M*(c*(.55+.95*tx[...,None])+a*(.16,.14,.12)[L]*(1-ss(y0-60,y0+140,yy))[...,None])+lu[...,None]*a*(.30,.36,.50)[L]
        X+=(np.exp(-((yy-y0-20)/(70-L*12))**2)*(.22,.17,.10)[L]*(.5+n))[...,None]*a
    # specchio d'acqua con riflessi
    y0=int(H*.80);rf=cv2.flip(X[y0-(H-y0)*2:y0],0)[::2];rf=cv2.resize(rf,(W,H-y0));wv=fbm(r,W,H-y0,9,5,14)
    mx=(xx[:H-y0]+(wv-.5)*70*(.2+yy[:H-y0]/(H-y0))).astype(np.float32);rf=cv2.remap(bl(rf,2),mx,yy[:H-y0],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    k=ss(0,1,yy[:H-y0]/(H-y0))[...,None];X[y0:]=rf*(.80-.35*k)+b*.10+(ss(.60,.78,wv)*np.exp(-((xx[:H-y0]-W*.63)/330)**2)*.9)[...,None]*(a*.7+.3)
    return X,PA
def parti(r,PA,a,n,gr,davanti):
    m=np.zeros((H,W,4),np.float32)
    def P(p,c,al=1.):
        q=np.zeros((H,W),np.float32) if 0 else None;cv2.fillPoly(m,[np.round(np.array(p)*16).astype(np.int32)],(*[float(z) for z in c],al),cv2.LINE_AA,4)
    for _ in range(n):
        x=W*(.30+.70*r.random());y=H*r.random();s=gr*(.35+r.random()**2*1.5);t=r.random()*6.28;c=np.clip(a*(.75+.5*r.random())+r.random()*.35,0,1);R=lambda p:[(x+math.cos(t)*i*s-math.sin(t)*j*s,y+math.sin(t)*i*s+math.cos(t)*j*s) for i,j in p];C=(int(x*16),int(y*16));cc=(*[float(z) for z in c],1.)
        if PA in('petali','foglie'):
            f=.42 if PA=='petali' else .26;P(R([(math.cos(z)*(1.0+.15*math.cos(z)),math.sin(z)*f*(1-.4*math.cos(z))) for z in np.linspace(0,6.28,20)]),c)
        elif PA=='carta':P(R([(-.9,-.6),(.8,-.75),(.95,.45),(-.75,.62)]),np.clip(c*.4+.6,0,1));P(R([(-.9,-.6),(.8,-.75),(-.2,.1)]),c*.75)
        elif PA=='piume':
            P(R([(math.cos(z)*1.5,math.sin(z)*.24*(1.2-.5*math.cos(z))+.18*math.cos(z)**2) for z in np.linspace(0,6.28,22)]),np.clip(c*.5+.5,0,1));cv2.line(m,*[tuple(int(q*16) for q in k) for k in R([(-1.9,.2),(1.3,.16)])],cc,1,cv2.LINE_AA,4)
        elif PA=='vetri':P(R([(-.9,.1),(-.1,-.55),(.9,-.15),(.25,.5)]),c,.85);P(R([(-.9,.1),(-.1,-.55),(.1,.05)]),(1,1,1),.9)
        elif PA in('neve','cenere','stelle'):
            if PA=='stelle':P(R([(math.cos(i*math.pi/4)*(1.1 if i%2==0 else .22),math.sin(i*math.pi/4)*(1.1 if i%2==0 else .22)) for i in range(8)]),np.clip(c*.5+.5,0,1))
            else:cv2.circle(m,C,int(s*(.36 if PA=='neve' else .26)*16),(*[float(z) for z in np.clip(c*.3+.7 if PA=='neve' else c*.8,0,1)],1.),-1,cv2.LINE_AA,4)
        elif PA=='bolle':cv2.circle(m,C,int(s*.85*16),cc,2,cv2.LINE_AA,4);cv2.ellipse(m,C,(int(s*.55*16),)*2,0,200,260,(1,1,1,1),2,cv2.LINE_AA,4)
        elif PA=='note':cv2.ellipse(m,C,(int(s*.42*16),int(s*.30*16)),-20,0,360,cc,-1,cv2.LINE_AA,4);cv2.line(m,(int((x+s*.38)*16),int(y*16)),(int((x+s*.38)*16),int((y-s*1.35)*16)),cc,2,cv2.LINE_AA,4);cv2.line(m,(int((x+s*.38)*16),int((y-s*1.35)*16)),(int((x+s*.85)*16),int((y-s*.85)*16)),cc,2,cv2.LINE_AA,4)
        elif PA=='gocce':cv2.line(m,(int((x)*16),int(y*16)),(int((x-s*.5)*16),int((y+s*2)*16)),cc,1,cv2.LINE_AA,4)
        elif PA=='saette':
            q=[(x,y)]
            for i in range(5):q.append((q[-1][0]+(r.random()-.3)*s*1.6,q[-1][1]+(r.random()-.5)*s*2.2))
            cv2.polylines(m,[np.round(np.array(q)*16).astype(np.int32)],False,cc,2,cv2.LINE_AA,4)
        elif PA=='macchie':
            for k in range(6):cv2.circle(m,(int((x+(r.random()-.5)*s*2.4)*16),int((y+(r.random()-.5)*s*1.2)*16)),int(s*.5*r.random()*16),(.05,.04,.07,.9),-1,cv2.LINE_AA,4)
        else:cv2.line(m,(int(x*16),int(y*16)),(int((x+s*1.1)*16),int((y-s*.5)*16)),(*[float(z) for z in np.clip(c+.25,0,1)],1.),2,cv2.LINE_AA,4)
    return m
def sopra(X,m):A=np.clip(m[...,3:],0,1);return X*(1-A)+m[...,:3]*A
def dip(src,out,id):
    wid=None
    if re.match(r'(w_|s\d)',id):
        l=re.search(r"\{id:'"+id+r"'[^\n]*",arm)[0];wid=(re.search(r"for:'(\w+)'",l) or [0,None])[1];col=rgb(re.search(r"c:'(#\w+)'",l)[1])
        if not wid:w=re.search(r"w:'(\w+)'",l)[1];wid=re.search(r"\{id:'(\w+)',(?:(?!\{id:').)*?w:'"+w+"'",dat,re.S);wid=wid[1] if wid else 'lei'
        ch=re.search(r"\{id:'"+wid+r"'[^\n]*",dat)[0]
    else:ch=re.search(r"\{id:'"+id+r"'[^\n]*",dat)[0];g=re.search(r"gem:'(#\w+)'",ch);col=rgb(g[1]) if g else rgb('#6ff0cf')
    el=(re.search(r"el:'(\w+)'",ch) or [0,'vento'])[1];a,b=rgb(EL[el][0]),rgb(EL[el][1]);r=np.random.default_rng(zlib.crc32(id.encode()))
    te=json.load(open(f'{src}/{id}/t.json'))
    X,PA=fondo(r,el,TEMA[wid or id],col);hsv=cv2.cvtColor(np.clip(X,0,None).astype(np.float32),cv2.COLOR_RGB2HSV);tn=fbm(r,W,H,2.2,2);hsv[...,0]=(hsv[...,0]+(-18-r.random()*16+(tn-.5)*30 if el=='luce' else (r.random()-.5)*26+(tn-.5)*58))%360;hsv[...,1]*=.92;X=cv2.cvtColor(hsv,cv2.COLOR_HSV2RGB);X=kuwa(np.clip(X,0,1.6).astype(np.float32),5);X=sopra(X,parti(r,PA,a,34,11,0));X=X*.88+bl(X,16)*.12
    R=lambda k:cv2.imread(f'{src}/{id}/{k}.png',-1)[...,[2,1,0,3]].astype(np.float32)/255
    ve,pi,lu,z=R('vero'),R('piatto'),R('luce'),R('prof');al=pi[...,3];h,w=al.shape;A=al[...,None];pr=z[...,0]+z[...,1]/255;pr=np.where(al>.5,pr,1.)
    PI,VE,LU=[q[...,:3] for q in(pi,ve,lu)]
    key=np.clip(lum(LU)/(lum(PI)+.03),0,1.2);key=cv2.bilateralFilter(key.astype(np.float32),9,.25,5)
    cel=.62*ss(.16,.30,key)+.38*ss(.50,.72,key)
    # incavi: chi sta dietro a qualcosa di vicino è più scuro
    ao=np.clip((pr-bl(np.where(al>.5,pr,pr[al>.5].max()).astype(np.float32),14))*26,0,1)*al
    om=np.array([.50,.47,.72],np.float32)*.72+b*.22+.03
    f=PI*(om+(np.array([1.06,1.02,.97],np.float32)-om)*cel[...,None]);f*=(1-.35*ao)[...,None]
    hl=np.clip(lum(VE)-lum(PI)*.92,0,1);kv=.16 if te else .55;f=f*(1-kv)+VE*kv+hl[...,None]*.55
    g=lum(f)[...,None];f=np.clip(g+(f-g)*1.24,0,1.3)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32);viso=np.exp(-((np.hypot(xx-te[0]*w,yy-te[1]*h)/(h*.075))**4)) if te else np.zeros((h,w),np.float32)
    # il colore si stende fuori dal bordo, così le pennellate non prendono il nero attorno
    ff=np.where(A>.5,f,0);w_=(al>.5).astype(np.float32);e=bl(ff,6)/(bl(w_,6)[...,None]+1e-4);fe=np.where(A>.5,f,e).astype(np.float32);k=kuwa(fe,4);k2=fe*.75+kuwa(fe,2)*.25;f=k*(1-viso[...,None])+k2*viso[...,None]
    gr=fbm(r,w,h,60,4);f*=(.955+.09*gr)[...,None]
    # tratto: contorni, pieghe e cambi di colore, spessore vivo
    pz=pr.astype(np.float32);dz=np.abs(cv2.Laplacian(bl(pz,.8),cv2.CV_32F,ksize=3));dn=ss(.0045,.016,dz)
    nx,ny=cv2.Sobel(bl(pz,1.2),cv2.CV_32F,1,0),cv2.Sobel(bl(pz,1.2),cv2.CV_32F,0,1);nn=np.dstack([nx,ny])*220;nn/=np.sqrt(1+(nn**2).sum(2))[...,None];cr=np.abs(cv2.Sobel(nn[...,0],cv2.CV_32F,1,0))+np.abs(cv2.Sobel(nn[...,1],cv2.CV_32F,0,1));cr=ss(.9,2.4,cr)*.45
    pc=bl(PI,.9);ce=sum(np.hypot(cv2.Sobel(pc[...,i],cv2.CV_32F,1,0),cv2.Sobel(pc[...,i],cv2.CV_32F,0,1)) for i in range(3));ce=ss(.42,1.3,ce)*.62
    er=cv2.erode(al,np.ones((3,3)));co=np.clip(al-er,0,1);ln=np.clip(np.maximum.reduce([dn,cr*(1-viso),ce,co]),0,1);ln=bl(ln.astype(np.float32),.6)*(.72+.5*fbm(r,w,h,22,3));ln=np.clip(ln,0,1)*(1-.45*cel*.5)
    tc=np.clip(bl(fe,3)*.26+b*.10+np.array([.03,.01,.05],np.float32),0,1);f=f*(1-ln[...,None]*.9)+tc*ln[...,None]*.9
    # controluce del colore dell'elemento
    sh=np.roll(np.roll(al,-9,1),7,0);rim=bl(np.clip(al-sh,0,1).astype(np.float32),1.6)*al;f+=rim[...,None]*(a*.75+.25)*.75
    y=yy/h;f=f*(1-.30*ss(.62,1.02,y))[...,None]+a*.16*ss(.55,1.02,y)[...,None]
    f=cv2.resize(f*A,(W,H),interpolation=cv2.INTER_AREA);A=cv2.resize(bl(al,.8),(W,H),interpolation=cv2.INTER_AREA)[...,None]
    # alone dietro, riflesso sull'acqua
    X+=bl(A[...,0],46)[...,None]*a*.32;X*=1-.35*bl(np.roll(A[...,0],10,0),20)[...,None]*(1-A)
    y0=int(H*.955);n=H-y0
    X=X*(1-A)+f
    fm=parti(r,PA,a,11,22,1);
    if te:yy,xx=np.mgrid[0:H,0:W];fm*=ss(75,120,np.hypot(xx-te[0]*W,yy-te[1]*H)).astype(np.float32)[...,None]
    fm=cv2.resize(cv2.GaussianBlur(fm,(0,0),2.2),(W,H));X=sopra(X,fm)
    X+=bl(np.clip(X-.72,0,1).astype(np.float32),13)*.75
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);X*=(1-.42*ss(.45,1.05,np.hypot((xx/W-.6)*1.25,yy/H-.5)))[...,None]
    X=X/(1+np.maximum(0,X-.8)*.55);X=np.clip(X,0,1);X=X+.07*(X*X*(3-2*X)-X)*3
    X=np.clip(X+(X-bl(X.astype(np.float32),1.3))*.55,0,1);im=(np.clip(X,0,1)*255+r.random((H,W,1))-.5).clip(0,255).astype(np.uint8)[...,::-1];n='i_'+id
    cv2.imwrite(f'{out}/{n}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,84])
    # miniatura per l'elenco: viso o arma
    cx,cy=(te if te else (.63,.5));tw=520 if te else 1330;th=int(tw*.36);x0=int(np.clip(cx*W-tw*.62,0,W-tw));y0=int(np.clip(cy*H-th*.52,0,H-th));cv2.imwrite(f'{out}/{n}_m.webp',cv2.resize(im[y0:y0+th,x0:x0+tw],(420,151),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84]);print(id,end=' ',flush=True)
def sfondo(out,id):
    """solo il fondale, senza nessuno davanti: sta dietro al personaggio nella pagina dei potenziamenti. Il motivo va a sinistra, dove sta lui"""
    ch=re.search(r"\{id:'"+id+r"'[^\n]*",dat)[0];g=re.search(r"gem:'(#\w+)'",ch);col=rgb(g[1]) if g else rgb('#6ff0cf')
    el=(re.search(r"el:'(\w+)'",ch) or [0,'vento'])[1];a=rgb(EL[el][0]);r=np.random.default_rng(zlib.crc32(id.encode()))
    X,PA=fondo(r,el,TEMA[id],col);hsv=cv2.cvtColor(np.clip(X,0,None).astype(np.float32),cv2.COLOR_RGB2HSV);tn=fbm(r,W,H,2.2,2);hsv[...,0]=(hsv[...,0]+(-18-r.random()*16+(tn-.5)*30 if el=='luce' else (r.random()-.5)*26+(tn-.5)*58))%360;hsv[...,1]*=.9;X=cv2.cvtColor(hsv,cv2.COLOR_HSV2RGB);X=kuwa(np.clip(X,0,1.6).astype(np.float32),5);X=X*.86+bl(X,16)*.14;X+=bl(np.clip(X-.72,0,1).astype(np.float32),13)*.6
    X=X/(1+np.maximum(0,X-.8)*.55);X=np.clip(X,0,1)[:,::-1];im=(X*255+r.random((H,W,1))-.5).clip(0,255).astype(np.uint8)[...,::-1]
    cv2.imwrite(f'{out}/s_{id}.webp',cv2.resize(im,(1152,int(1152*H/W)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,80]);print(id,end=' ',flush=True)
if __name__=='__main__':
    os.makedirs(sys.argv[2],exist_ok=True)
    for i in sys.argv[3:]:sfondo(sys.argv[2],i) if sys.argv[1]=='sfondi' else dip(sys.argv[1],sys.argv[2],i)
