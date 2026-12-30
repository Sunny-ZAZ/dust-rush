"""56 -> 57: grafica (nuvole, prato, terreno lontano, luce), fisica di erba, stoffa e terra, fluidita'. Nessuna funzione cambia.
   python3 -I ritocchi57.py DENTRO FUORI"""
import sys
s=open(sys.argv[1],encoding='utf8').read()
def c(a,b,n=1):
    global s
    k=s.count(a)
    if k!=n: sys.exit('atteso %d, trovato %d: %s'%(n,k,a[:90]))
    s=s.replace(a,b)
# ---- NUVOLE: lobi tondi invece di creste, bordi morbidi, pancia in ombra che prende il colore del cielo
c('s+=a*(1.-abs(n3(p)*2.-1.));p=p.zxy*2.03','s+=a*sqrt(.012+pow(n3(p)*2.-1.,2.));p=p.zxy*2.03')
c('float den=bl(cq)-.55;float D=ed-n.y+den*.34;float cv=smoothstep(0.,.045,D);',
  'float den=bl(cq)-.40;float D=ed-n.y+den*.46;float cv=smoothstep(0.,.075,D);cv*=.97;')
c('float D2=ed-n.y-.045+(bl(cq+L3*s0)-.55)*.34;float li=clamp(.52+(D-D2)*8.5-.85*smoothstep(.0,.36,D),0.,1.);li=li*li*(3.-2.*li);vec3 cc=mix(shd*vec3(.74,.82,.96),lit*.80,li)',
  'float D2=ed-n.y-.045+(bl(cq+L3*s0)-.40)*.46;float li=clamp(.60+(D-D2)*4.6-.62*smoothstep(.02,.42,D),0.,1.);li=li*li*(3.-2.*li);vec3 om=mix(shd,z1,.34)*vec3(.86,.91,1.);vec3 cc=mix(om,mix(lit,vec3(dot(lit,vec3(.333))),.22)*.84,li)')
# ---- LUCE: piu' cielo nelle ombre, che restano leggibili
c('*xe(1.22,1,Je)*(1+.62*Je','*xe(1.29,1.05,Je)*(1+.62*Je')
# ---- PRATO: radici meno nere, punte piu' chiare, da lontano il filo prende la tinta del terreno (niente puntini)
c('Ye?.0125:.0105','Ye?.0150:.0118')
c('vA=pr*.62;vB=(pr*vec3(1.42,1.46,1.10)+vec3(.030,.040,.004))*(1.+smoothstep(.55,.95,vg)*.28*vy);',
  'float lo=smoothstep(7.,16.,dd),to=.86+.30*fract(of.w*7.31+of.z*3.7);vA=pr*mix(.74,1.02,lo);vB=(pr*mix(vec3(1.50,1.58,1.16)*to,vec3(1.20,1.22,1.04),lo)+vec3(.030,.042,.006)*(1.-lo*.6))*(1.+smoothstep(.50,.95,vg)*.40*vy);')
c('smoothstep(.74,.92,vr)*smoothstep(.45,.95,vy)*.75)','smoothstep(.80,.96,vr)*smoothstep(.45,.95,vy)*.55)')
# ---- TERRENO: cespi e ciuffi anche dove l'erba vera non arriva, con il loro rilievo
c('eg=mix(eg,eg*vec3(.45,1.02,1.75),mk.z*.8);\n',
  'eg=mix(eg,eg*vec3(.45,1.02,1.75),mk.z*.8);float cs0=fb(q*1.35+vec2(3.,9.)),cs1=fb(q*.46+17.);{float ce=(cs0-.5)*1.15+(cs1-.5)*.85;eg*=1.+ce*mix(.42,.58,far);eg=mix(eg,eg*vec3(1.16,1.08,.72),smoothstep(.52,.78,cs1)*.28);}\n')
c('vec3 wg=normalize(n+vec3(ng.x,0.,-ng.y)*.75*(1.-far*.7))',
  'vec2 cg=vec2(cs0-fb(q*1.35+vec2(3.42,9.)),cs0-fb(q*1.35+vec2(3.,9.42)))*smoothstep(.25,.6,mk.y);vec3 wg=normalize(n+vec3(ng.x,0.,-ng.y)*.75*(1.-far*.7)+vec3(cg.x,0.,cg.y)*mix(.7,.95,far))')
# ---- CHIOME: le carte di foglie viste di taglio facevano strisce: li' si diradano, e i ciuffi restano tondi
c('vec4 lt=texture2D(map,vMapUv);diffuseColor.a*=lt.a;/* le chiome','vec4 lt=texture2D(map,vMapUv);{vec3 gx=dFdx(vViewPosition),gy=dFdy(vViewPosition),gf=cross(gx,gy);float fc=abs(dot(gf,normalize(vViewPosition)))/max(length(gf),1e-9);lt.a*=smoothstep(.10,.46,fc)*1.12;}diffuseColor.a*=min(lt.a,1.);/* le chiome')
c('*(.62+.48*lt.r)*mix(.62,1.08,ly);','*(.66+.50*lt.r)*mix(.66,1.10,ly);')
# ---- CRESTE: monti e dirupi lontani tengono un gradino di forma in piu', cosi' il profilo non e' a scalini
c('St=Math.min(3,et+(Ye&&lt>34?1:0));','St=Math.min(3,et+(Ye&&lt>34?1:0));St==3&&lt<230&&(He.wr??=wlRipido(He.gs[0]))&&(St=2);')
# ---- COLORE: ombre piu' aperte e fresche, contrasto piu' dolce, foschia che stacca i piani
c('cst:{value:.52}','cst:{value:.40}')
c('omb:{value:new b.Vector3(-.02,-.004,.03)}','omb:{value:new b.Vector3(-.004,.007,.033)}')
c('f*(.34+.42*s*s*s)','f*(.47+.36*s*s*s)')
# bordi fra terra e prato: netti e frastagliati, non sfumati; la terra nuda ha chiazze e zolle
c('vec3 c=mix(tr,eg,smoothstep(.25,.6,mk.y+(v2-.5)*.5));','tr*=1.+(cs0-.5)*.62+(cs1-.5)*.55;vec3 c=mix(tr,eg,smoothstep(.35,.51,mk.y+(v2-.5)*.45+(cs0-.5)*.55));')
# ---- impronte nel prato: dove si passa l'erba resta piegata nel verso del passo e si rialza con calma
c('for(let Rt of W.im.value)Rt.w<5&&(Rt.w+=ft)}','for(let Rt of W.im.value)Rt.w<5&&(Rt.w+=ft);wlScia.su(ft,W.pl.value,W.pk.value)};wlScia.T=b;wlScia.D=Ye?34:54;W.tS={value:wlScia.t};0')
c('uniform vec4 im[3];\n','uniform vec4 im[3];uniform sampler2D tS;\n')
c('transformed+=vec3(c.x,hm.x-.03,c.y);','if(pk>.8){vec4 sk=texture2D(tS,c/${wlScia.D}.);float pz=sk.b;if(pz>.01){vec2 dz=sk.rg*2.-1.;float os=pz*(1.-pz)*sin(gT*10.+c.x*3.+c.y*2.)*.55;transformed.xz+=dz*uv.y*ht*(pz*.85+os);transformed.y*=1.-pz*.46;}}transformed+=vec3(c.x,hm.x-.03,c.y);')
c('a.vede=Cz.intersectsSphere(kb),a.h.vista?.(a.vede))}','a.vede=Cz.intersectsSphere(kb),a.h.vista?.(a.vede),a.vede&&i>.5&&wlScia.passa(a,n.position))}')
# ---- STOFFA e CAPELLI: stesso vento dell'erba, a raffiche; la molla della gonna a passi fissi: uguale a 30, 60 o 90 immagini
c('this.sv.addScaledVector(W0.copy(ni).sub(this.sw),e*70).multiplyScalar(Math.exp(-9*e)),this.sw.addScaledVector(this.sv,e)',
  'wlMolla(this,ni,e,o,a,It)')
c('a.molle.up(e,It.wind.value*.9,o.vel)','a.molle.up(e,It.wind.value*.9*(o.acqua?1:wlRaf(a.root.position,It.gT?.value??It.t.value)),o.vel)')
# ---- TERRA: le zolle seguono il pendio, rotolano e si fermano
c('h.v.y>-.28?h.f=1:(h.v.y*=-.32,h.v.x*=.5,h.v.z*=.5,h.w.multiplyScalar(.5))',
  'wlZolla(h,Wt)')
# ---- FLUIDITA' dell'erba: i fili ora sono piu' larghi, lontano ne bastano meno
c('for(let kt of Rt.gs)kt.instanceCount=$e*ft|0','for(let kt of Rt.gs)kt.instanceCount=$e*ft*(kt===Rt.gs[1]?.80:1)|0')
# ---- FLUIDITA' dei pezzi nuovi: si preparano uno per fotogramma, non tre insieme (a sipario chiuso si va di fretta come prima)
import re
m=re.search(r'([A-Za-z0-9_$]+)\.tutto\?999:3',s)
c(m.group(0),m.group(1)+'.tutto?999:'+m.group(1)+'.fretta?3:1')
# ---- FLUIDITA': da qualche passo in la' i personaggi usano la forma leggera, con un margine perche' non lampeggi
c('a.h.lod?.(a.p.distanceToSquared(e)>(Ye?Ga>2?25:49:225)?1:0)','{let d=a.p.distanceToSquared(e),m=Ye?Ga>2?16:28:196;a.wl_=d>m*(a.wl_?.85:1)?1:0;a.h.lod?.(a.wl_)}')
c('["guscio","sentinella","medusa","alfiere"]){let r=','["guscio","sentinella","medusa","alfiere","colosso"]){let r=')
pre='''
/* scia nel prato: un quadretto di memoria (verso e quanto e' schiacciata) che segue chi cammina; lo legge ogni filo */
var wlScia=(()=>{const N=64,A=new Uint8Array(N*N*4),P=new Float32Array(N*N);for(let i=0;i<N*N;i++)A[i*4]=A[i*4+1]=128;let vivo=0;const Q={D:34,A,N,get t(){if(!Q._t){const t=Q._t=new Q.T.DataTexture(A,N,N);t.wrapS=t.wrapT=Q.T.RepeatWrapping;t.magFilter=t.minFilter=Q.T.LinearFilter;t.needsUpdate=true}return Q._t},
segna(x,z,dx,dz,R=.62){const p=Q.D/N,i0=Math.floor((x-R)/p),i1=Math.ceil((x+R)/p),j0=Math.floor((z-R)/p),j1=Math.ceil((z+R)/p);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X=(i+.5)*p-x,Z=(j+.5)*p-z,d=Math.hypot(X,Z),k=Math.min(1,Math.max(0,1.25-d/R));if(k<=0)continue;const o=((j%N+N)%N)*N+(i%N+N)%N;if(k<P[o]*.8)continue;P[o]=Math.max(P[o],k*.92);let a=X/(d+.05)*.55+dx,b=Z/(d+.05)*.55+dz;const l=Math.max(1,Math.hypot(a,b));A[o*4]=128+a/l*127;A[o*4+1]=128+b/l*127}vivo=1},
passa(n,p){const u=n.wlp;if(!u){n.wlp=[p.x,p.z];return}const a=p.x-u[0],b=p.z-u[1],d=Math.hypot(a,b);if(d<.22)return;u[0]=p.x;u[1]=p.z;if(d<3)Q.segna(p.x,p.z,a/d*.8,b/d*.8)},
io:{},su(dt,p,pk){if(pk>.8)Q.passa(Q.io,p);if(!vivo||!(dt>0))return;let v=0;const k=Math.exp(-dt*.55),g=dt*.10;for(let i=0;i<N*N;i++){let q=P[i];if(q<=0)continue;q=Math.max(0,q*k-g);P[i]=q;A[i*4+2]=q*255;v=1}vivo=v;Q._t&&(Q._t.needsUpdate=true)}};return Q})(),
/* la raffica: un'onda che attraversa la valle, la stessa per tutti quelli che ci stanno dentro */
wlRaf=(p,t)=>{const a=Math.sin(t*.62-p.x*.055-p.z*.03+Math.sin(t*.23+p.z*.02));return .62+.95*Math.pow(.5+.5*a,2.2)},
wlMolla=(S,m,dt,st,H,G)=>{if(!st.acqua&&H.root.scale.x>.5){const r=(wlRaf(H.root.position,G.gT?.value??G.t.value)-.62)*(G.wind.value||0)*.075,y=H.root.rotation.y,c=Math.cos(y),s=Math.sin(y);m.x+=r*(c-.4*s);m.z+=r*(s+.4*c)}const n=Math.max(1,Math.ceil(Math.min(dt,.1)*120)),h=Math.min(dt,.1)/n,e=Math.exp(-9*h),v=S.sv,w=S.sw;for(let i=0;i<n;i++){v.x=(v.x+(m.x-w.x)*70*h)*e;v.y=(v.y+(m.y-w.y)*70*h)*e;v.z=(v.z+(m.z-w.z)*70*h)*e;w.x+=v.x*h;w.y+=v.y*h;w.z+=v.z*h}},
/* un riquadro di terreno mosso: si vede il profilo */
wlRipido=g=>{const a=g.attributes.position.array;let m=1e9,M=-1e9;if(!a.length)return 0;for(let i=1;i<a.length;i+=3){if(a[i]<m)m=a[i];if(a[i]>M)M=a[i]}return M-m>19?1:0},
/* una briciola di terra tocca: rimbalza secondo il pendio, poi rotola giu' finche' l'attrito la ferma */
wlZolla=(h,al)=>{const e=.03,p=h.p,gx=(al(p.x+e,p.z)-al(p.x-e,p.z))/(2*e),gz=(al(p.x,p.z+e)-al(p.x,p.z-e))/(2*e),L=1/Math.hypot(gx,1,gz),nx=-gx*L,ny=L,nz=-gz*L,v=h.v,k=v.x*nx+v.y*ny+v.z*nz;if(k<0){v.x-=1.30*k*nx;v.y-=1.30*k*ny;v.z-=1.30*k*nz}v.x*=.66;v.z*=.66;h.w.x+=v.z*14;h.w.z-=v.x*14;h.w.multiplyScalar(.6);if(Math.hypot(v.x,v.z)<.09&&Math.abs(v.y)<.24)h.f=1};
'''
i=s.index('/* tiene in memoria solo');s=s[:i]+pre.lstrip()+s[i:]
c('t.v>56&&','t.v>57&&',2);c('VERSIONE:56','VERSIONE:57')
open(sys.argv[2],'w',encoding='utf8').write(s)
