// Nuotare: dove l'acqua è più alta delle spalle si galleggia. Rana piano, stile libero col tasto dello scatto; si entra camminando, tuffandosi o cadendo dall'alto
import {V,cl,damp,ss,PHONE} from './kit.js';import {collide,hAt,PLACE,LAKE} from './world.js';import {GE} from './gesti.js';
const S=Math.sin,C=Math.cos,FONDO=1.18,giro=a=>Math.atan2(S(a),C(a)),nel=(x,z)=>Math.hypot(x-PLACE.lago[0],z-PLACE.lago[1])<63||Math.hypot(x+440,z-14)<150,q=V();
export const fonda=(x,z)=>nel(x,z)?LAKE-hAt(x,z):0;
export const nuoto=g=>{const onda=(p,r,d,a=1)=>g.FX.ring(q.set(p.x,LAKE+.02,p.z),a<1?'#6fa3b4':'#9cc8d4',r,d,.10),
spruzzi=(p,n,v,l=.3)=>{for(let i=0;i<(PHONE?n*.55:n);i++){const a=Math.random()*6.28,k=v*(.4+Math.random()*.7);g.FX.p(p.x+S(a)*l*Math.random(),LAKE+.03,p.z+C(a)*l*Math.random(),S(a)*k*.45,k,C(a)*k*.45,'#e9f8ff',.035+Math.random()*.03,.45+v*.09,1,9)}};
const N={/** si entra in acqua? */entra(m){const p=m.p;if((m.k??1)<.95||m.hp<=0||m.vy>.5||p.y>LAKE-.80&&m.gr||p.y>LAKE-.95||fonda(p.x,p.z)<FONDO)return 0;const v=m.vy;m.nu={t:0,vy:cl(v*.32,-4.2,0),ph:0,sp:Math.hypot(m.v.x,m.v.z)};m.gr=0;m.glide=0;m.plunge=0;m.push=null;m.dT=0;m.pre=0;m.salt=0;m.a.clip=null;m.ws=0;m.h.root.rotation.order='YXZ';
if(v<-3){const k=cl(-v/16,.25,1);g.audio.s('tuffo');spruzzi(p,14+34*k,2.5+4.5*k,.45);onda(p,1.6+2.6*k,.9);onda(p,.9+1.4*k,1.3);g.FX.shake=Math.max(g.FX.shake,.35*k)}else{g.audio.s('sguazzo');onda(p,1.3,.9)}
if(!g.S.nuoto){g.S.nuoto=1;g.ui.toast('Nuota','Scatto: più svelti. Salta: fuori dall’acqua','no')}return 1},
/** un balzo fuori dall'acqua, abbastanza alto da aprire le ali */balzo(m){if(m.nu.t<.25)return;m.nu=null;m.vy=m.v0=8.6;m.pie_=1;m.air=.05;m.salt=1;m.gr=0;m.v.set(S(m.yaw)*3.4,0,C(m.yaw)*3.4);m.p.y+=.15;g.audio.s('sguazzo');spruzzi(m.p,20,4.2,.35);onda(m.p,2.1,.8)},
/** un passo nell'acqua. Rende il fiato consumato, null se si tocca */
va(m,dt,ln,corre,st,stam){const n=m.nu,p=m.p;n.t+=dt;corre=corre&&stam>2&&ln>.15;
if(fonda(p.x,p.z)<FONDO-.12||!nel(p.x,p.z)){m.nu=null;m.gr=1;m.vy=0;m.air=0;m.sg_=1.2;p.y=Math.max(p.y,hAt(p.x,p.z));return null}
const vai=ln>.12?(corre?4.7:lnV(ln)):0;/* la spinta va a colpi: ogni bracciata accelera, poi si scivola */
n.cor=damp(n.cor||0,corre?1:0,5,dt);const f=vai?(corre?1.42:.98):0;n.ph+=dt*f;const u=n.ph*(corre?1.0:1/1.63*1.5)%1,colpo=vai?(corre?1+.10*S(u*12.57):.78+.44*Math.pow(Math.max(0,S((u-.30)*6.28)),1.5)):1;
if(vai){const a=giro(m.want-m.yaw);m.yaw+=a*(1-Math.exp(-4.2*dt));m.ln=damp(m.ln||0,cl(a,-1,1)*.30,5,dt)}else m.ln=damp(m.ln||0,0,5,dt);
const sp=vai*colpo;m.v.x=damp(m.v.x,S(m.yaw)*sp,vai?3.2:1.5,dt);m.v.z=damp(m.v.z,C(m.yaw)*sp,vai?3.2:1.5,dt);p.x+=m.v.x*dt;p.z+=m.v.z*dt;collide(p,.34,1.2);
const v=Math.hypot(m.v.x,m.v.z);n.di=damp(n.di||0,vai&&v>.7?1:0,vai?3.6:3,dt);/* distesa: il dorso a pelo d'acqua; ferma: fuori solo testa e spalle */
n.hip??=m.a.hipR.y*(m.h.o.h||1)*(m.h.root.scale.x||1);const vero=LAKE-n.hip*(1.285+(1.075-1.285)*n.di)+.030*S(g.T*1.7+p.x)+.018*S(g.T*2.6),k=26,at=p.y<vero-.05?5.5:6.5;n.vy+=((vero-p.y)*k-n.vy*at)*dt;p.y+=n.vy*dt;p.y=Math.max(p.y,hAt(p.x,p.z)+.02);
const di=n.di,t=n.t;st.pose=()=>{const o=di<.02?GE.posa('swim_idle',t,2):GE.fondi(GE.posa('swim_idle',t,2),GE.fondi(GE.posa('swim_fwd',n.ph*1.5,2),GE.posa('swim_2',n.ph*2,2),ss(.2,.8,n.cor)),ss(.1,.9,di));/* il viso resta fuori: sguardo avanti, non sul fondo */const e=di*(.42-.30*n.cor);if(e>.01)for(const k of ['n','e']){const a=o[k],s=S(e/2),c=C(e/2);o[k]=[a[0]*c+a[3]*s,a[1]*c+a[2]*s,a[2]*c-a[1]*s,a[3]*c-a[0]*s]}return o};st.id='nuoto';st.acqua=1;st.moc=1;st.k=16;st.air=1;st.lean=m.ln;
/* scia, anelli e gocce */n.an=(n.an||0)-dt;if(n.an<0){n.an=vai?.42:1.25;onda(q.copy(p).add(V(S(m.yaw)*.55*di,0,C(m.yaw)*.55*di)),vai?1.35:1.0,vai?1.0:1.5,vai?1:.6)}
if(vai){const c=Math.floor(n.ph*(corre?2:.92));if(c!=n.c){n.c=c;g.audio.s('sguazzo',.5);const e=c%2?1:-1,z=V(p.x+S(m.yaw)*.75+C(m.yaw)*.30*e*(corre?1:0),0,p.z+C(m.yaw)*.75-S(m.yaw)*.30*e*(corre?1:0));spruzzi(z,corre?9:5,corre?2.4:1.4,.14)}if(corre&&Math.random()<dt*26){const z=V(p.x-S(m.yaw)*.85,0,p.z-C(m.yaw)*.85);spruzzi(z,2,2.0,.16)}}
m.vy=0;m.gr=0;m.air=0;return corre?7*dt:-20*dt}};return N};const lnV=ln=>ln<.55?1.5:2.5;
