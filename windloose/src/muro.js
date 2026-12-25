// Correre in su per una parete: rocce, dirupi e case. Si entra di corsa o saltandoci contro, in cima si scavalca il bordo, col salto ci si stacca
import {V,cl,ss,damp,PHONE} from './kit.js';import {collide,hAt,nAt} from './world.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,a1=V(),a2=V(),nn=V(),giro=a=>Math.atan2(S(a),C(a));
/* che cosa c'è davanti, a d metri: quanto spinge indietro e quanto è alto */
const davanti=(p,yaw,d,su=0,lato=0)=>{a1.set(p.x+S(yaw)*d+C(yaw)*lato,p.y+su,p.z+C(yaw)*d-S(yaw)*lato);const x=a1.x,z=a1.z,fl=collide(a1,.08,1.2),nx=a1.x-x,nz=a1.z-z,sp=Math.hypot(nx,nz);return{pieno:sp>.03||fl>p.y+su+.55,fl,sp,nx,nz}};
const POSE={/* appesa: le mani tengono, un ginocchio puntato */ferma:t=>({h:[.04+.01*S(t*1.8),0,0],s:[-.10,0,0],c:[-.06+.015*S(t*1.8),0,0],n:[.10,0,0],e:[.28,.14*S(t*.7),0],ra:[2.35,.15,-.50],rf:[0,.95,0],la:[2.62,-.12,.42],lf:[0,-.62,0],rt:[1.35,0,.16],rk:[-1.70,0,0],rp:[.35,0,0],lt:[.42,0,-.10],lk:[-.72,0,0],lp:[.45,0,0]}),
/* sul bordo: spinge con le braccia, porta su un ginocchio e si rialza */cima:k=>{const a=ss(0,.45,k),b=ss(.40,1,k),m=(x,y,z)=>x+(y-x)*a+(z-y)*b;return{h:[m(-.05,-.75,0),0,0],s:[m(-.1,-.35,0),0,0],c:[m(0,-.15,0),0,0],e:[m(.4,.45,.05),0,0],ra:[m(2.4,.45,-.05),.1,m(-.5,-.95,-1.2)],rf:[0,m(.9,.45,.25),0],la:[m(2.4,.45,-.05),-.1,m(.5,.95,1.2)],lf:[0,m(-.9,-.45,-.25),0],rt:[m(.6,1.95,.10),0,.08],rk:[m(-.9,-1.9,-.1),0,0],lt:[m(.3,.10,-.05),0,-.06],lk:[m(-.4,-.75,-.05),0,0]}}};
/* un pendio dove non si sta in piedi: si continua a salire */const ripido=(x,z,f)=>Math.abs(f-hAt(x,z))<.08&&nAt(x,z,a1).y<.64;
export const muro=g=>{const M={/** sta entrando in una parete? ln: quanto si spinge, corre: scatto premuto */
entra(m,dt,ln,corre,stam,lotta){const p=m.p;if(ln<.6||stam<14||m.lock>.05||m.hp<=0||m.pre||m.plunge||(m.k??1)<.95||p.y>120||m.dT>.1&&m.gr||Math.abs(giro(m.want-m.yaw))>.7){m.mt=0;return 0}
const aria=!m.gr&&(m.air||0)>.10&&!m.glide;if(!(aria||m.gr&&corre&&!lotta||m.glide&&corre)){m.mt=0;return 0}
const y=m.want,rip=l=>{const x=p.x+S(y)*.55+C(y)*l,z=p.z+C(y)*.55-S(y)*l,h=hAt(x,z);return h>p.y+.5&&ripido(x,z,h)},R=m.gr&&rip(0),no=(d,su,l)=>!davanti(p,y,d,su,l).pieno;if(!R&&no(.44)){m.mt=0;return 0}if(no(.46,0,.34)&&!(R&&rip(.34))||no(.46,0,-.34)&&!(R&&rip(-.34))){m.mt=0;return 0}
if((m.mt=(m.mt||0)+dt)<(m.gr?.15:.02))return 0;m.mt=0;
/* un muretto: si scavalca e basta */if(no(.50,1.25)){const c=this.bordo(m,y,1.6);if(c){m.mur={t:0,cima:c,k:0,ti:0};this.via(m,y);return 1}if(!R)return 0}
if(!R&&no(.55,1.7)&&!this.bordo(m,y,2.3))return 0;m.mur={t:0,ti:m.muT?.4:0,vy:m.gr?4.6:cl(m.vy,1,5)};this.via(m,y);g.audio.s('salto');if(!g.S.muro){g.S.muro=1;g.ui.toast('Corri sulla parete','Premi Salta per staccarti','no')}return 1},
via(m,y){m.yaw=y;m.gr=0;m.glide=0;m.v.set(0,0,0);m.vy=0;m.a.clip=null;m.salt=1;m.v0=0;m.dT=0;m.push=null;m.h.root.rotation.order='YXZ'},
/** dove si appoggiano i piedi oltre il bordo, se c'è posto */
bordo(m,y,su=1){const p=m.p;for(const d of [.62,.85,1.1]){a2.set(p.x+S(y)*d,p.y+su,p.z+C(y)*d);const x=a2.x,z=a2.z,f=collide(a2,.30,1.5);if(Math.hypot(a2.x-x,a2.z-z)<.12&&f>p.y-.35&&f<p.y+su+.3&&!ripido(a2.x,a2.z,f))return[a2.x,f,a2.z]}return null},
stacca(m){const y=m.yaw;m.mur=null;m.yaw=m.want=y+PI;m.v.set(-S(y)*6.2,0,-C(y)*6.2);m.v0=m.vy=6.4;m.gr=0;m.air=.12;m.salt=1;m.pie_=1;m.muL=.35;g.audio.s('salto');for(let i=0;i<(PHONE?6:12);i++)g.FX.p(m.p.x+S(y)*.3,m.p.y+.2+Math.random()*.4,m.p.z+C(y)*.3,-S(y)*(1+Math.random())+(Math.random()-.5),Math.random(),-C(y)*(1+Math.random())+(Math.random()-.5),'#d8cdb0',.05,.5,3,2)},
/** un passo sulla parete; rende quanto fiato consuma, oppure null se è finita */
su(m,dt,ln,st,stam){const w=m.mur,p=m.p;w.t+=dt;
if(w.cima){/* scavalca */w.k=Math.min(1,w.k+dt/.44);w.da??=p.clone();const c=w.cima,k=w.k,h=ss(.28,1,k),v=ss(0,.62,k);p.set(w.da.x+(c[0]-w.da.x)*h,w.da.y+(c[1]-w.da.y)*v,w.da.z+(c[2]-w.da.z)*h);w.ti=damp(w.ti,0,12,dt);st.pose=()=>POSE.cima(k);st.id='cima';st.k=20;st.air=1;if(k>=1){m.mur=null;m.gr=1;m.vy=0;m.v.set(S(m.yaw)*2.4,0,C(m.yaw)*2.4);m.air=0;m.salt=0;m.urto=.5;m.mt=-.22;g.audio.s('passo');return null}return 0}
const a=giro(m.want-m.yaw),c=ln>.15?C(a)*ln:0,s=ln>.15?S(a)*ln:0,su=c>.25,giu=c<-.35;w.vy=damp(w.vy||0,su?5.3*(.55+.45*ln):giu?-3.6:0,su?7:10,dt);p.y+=w.vy*dt;
/* aderisce: avanza finché c'è posto */const f=Math.min(.14,3.5*dt);a2.set(p.x+S(m.yaw)*f,p.y,p.z+C(m.yaw)*f);{const x=a2.x,z=a2.z,F=collide(a2,.30,1.5);if(Math.hypot(a2.x-x,a2.z-z)<.015&&F<=p.y+.04){p.x=x;p.z=z}}
/* di lato: l'asse destro sullo schermo */p.x+=C(m.yaw)*s*2.6*dt;p.z-=S(m.yaw)*s*2.6*dt;const F=collide(p,.30,1.5);if(F>p.y)p.y=F;
/* si gira verso la parete vera */const q=davanti(p,m.yaw,.52);if(q.sp>.03)nn.set(q.nx,0,q.nz);else nAt(p.x+S(m.yaw)*.3,p.z+C(m.yaw)*.3,nn);if(Math.hypot(nn.x,nn.z)>.02){const d=giro(Math.atan2(-nn.x,-nn.z)-m.yaw);if(Math.abs(d)<1.3){const e=d*(1-Math.exp(-6*dt));m.yaw+=e}}
/* in cima? */const er=p.x+S(m.yaw)*.6,es=p.z+C(m.yaw)*.6;if(!q.pieno&&!(hAt(er,es)>p.y-.6&&ripido(er,es,hAt(er,es)))){const b=this.bordo(m,m.yaw,1);if(b){w.cima=b;w.k=0;return 0}if((w.vuoto=(w.vuoto||0)+dt)>.18){m.mur=null;m.vy=Math.max(0,w.vy*.5);m.air=.2;m.muL=.4;return null}}else w.vuoto=0;
/* giù fino a terra */if(giu&&p.y-F<.06||stam<=0){m.mur=null;m.vy=0;m.v.set(-S(m.yaw)*1.2,0,-C(m.yaw)*1.2);m.air=.2;m.muL=.6;return null}
m.v.set(0,0,0);m.vy=0;const mo=Math.hypot(w.vy,s*2.6);w.ti=damp(w.ti,su?.92:.10,su?8:9,dt);m.ln=damp(m.ln||0,cl(s,-1,1)*.3,6,dt);
if(mo>.9){st.mode='run';st.speed=cl(mo*1.05,2.6,6.6);st.air=1;const n=Math.floor(w.t*5.4);if(n!=w.n){w.n=n;g.audio.s('passo');for(let i=0;i<(PHONE?2:4);i++)g.FX.p(p.x+S(m.yaw)*.28,p.y+.1,p.z+C(m.yaw)*.28,-S(m.yaw)*.8+(Math.random()-.5),-.4-Math.random(),-C(m.yaw)*.8+(Math.random()-.5),g.W.nk>.5?'#eef6ff':'#cfc3a4',.045,.5,3,1.5)}}else{st.pose=POSE.ferma;st.id='appesa';st.k=9;st.air=1}st.lean=m.ln;return(su?11:giu?2:5)*dt},
/** l'inclinazione del corpo, sempre morbida */piega(m,dt){const r=m.h.root.rotation;m.muL=Math.max(0,(m.muL||0)-dt);const t=m.mur?m.mur.ti:0;m.muT=m.mur?t:damp(m.muT||0,0,11,dt);if(Math.abs(m.muT)<.002)m.muT=0;if(m.muT||r.x&&!g.steso)r.x=-m.muT}};return M};
