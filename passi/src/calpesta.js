// Il calpestamento: chi schiaccia resta dritto, sposta il peso, guarda sotto; il piede segue una curva continua e non attraversa mai chi c'e' sotto
import {T,V,cl,lerp,damp,ss,PI,posa} from './base.js';
const m4=new T.Matrix4();
export class Piede{constructor(p,lato='R'){if(p.bimbo)throw Error('solo adulti');this.p=p;this.l=lato;this.h=0;this.inc=0;this.tor=0;this.k=0;this.kv=0;this.peso=.2;this.vh=this.vi=this.vt=this.vp=0;this.gesto='idle_subtle';this.dev=V();this.t=0;/* mete */this.M={h:0,inc:0,tor:0,peso:.2,vel:7}}
/** mette la persona in modo che la suola cada proprio su P */
piazza(P,yaw){this.P=P.clone();this.yaw=yaw;const p=this.p,f=V(Math.sin(yaw),0,Math.cos(yaw)),d=V(f.z,0,-f.x),x=this.l=='L'?1:-1,a=p.B[this.l+'_UpperLeg'].userData.a.x;const sx=Math.abs(a)*p.scala*1.05;this.largo=sx;/* sul davanti del corpo la gamba destra sta a −d */p.pos.copy(P).addScaledVector(f,-.235*p.scala).addScaledVector(d,-x*sx);p.pos.y=P.y;p.yaw=yaw;this.f=f;this.d=d;this.x=x;const o=x*-1;this.fermo=p.pos.clone().addScaledVector(d,o*sx*1.02).addScaledVector(f,-.045)}
/** la caviglia che porta il centro della suola in P ad altezza h */
caviglia(h,inc,tor,P=this.P){const p=this.p,q=p.piatto(this.yaw,inc,tor),c=V(0,-p.caviglia(),-.088*p.scala).applyQuaternion(q);return{a:P.clone().add(this.dev).add(V(0,h,0)).sub(c),q}}
passo(dt){const M=this.M,p=this.p;this.t+=dt;/* molle critiche: partono e arrivano dolci */const mol=(k,v,w)=>{const a=w*w*(M[k]-this[k])-2*w*this[v];this[v]=(this[v]||0)+a*dt;this[k]+=this[v]*dt};const n=Math.max(1,Math.ceil(dt*120));const D=dt;dt=D/n;for(let i=0;i<n;i++){mol('h','vh',M.vel);mol('inc','vi',M.vel*.9);mol('tor','vt',M.vel*.8);mol('peso','vp',5)}dt=D;if(this.h<(M.min??0)){this.h=M.min??0;this.vh=Math.max(0,this.vh)}
p.posa(posa(this.gesto,this.t),6,dt);const S=p.scala,su=ss(0,.12,this.h),lat=this.x*-1*lerp(.062,.018,cl(this.peso))*lerp(.75,1,su);/* il peso va sulla gamba d'appoggio, il busto resta in colonna */p.anc??=V();const giu=.010+.012*su+.010*cl(this.peso);p.applica({libero:1,anca:V()});const B=p.B,h=B.C_Hips;h.position.x+=lat*-1;h.position.y+=p.alza-giu;h.position.z+=.0;/* bacino quasi in piano */q0.setFromEuler(e0.set(-.03,0,this.x*.02*su));h.quaternion.slerp(q0,.8);p.root.updateMatrixWorld(true);
const a=this.fermo.clone();a.y=p.caviglia()+this.P.y;p.gamba(this.x>0?'R':'L',a,this.f.clone().addScaledVector(this.d,this.x*-.10),p.piatto(this.yaw,0,this.x*-.10));const c=this.caviglia(this.h,this.inc,this.tor);p.gamba(this.l,c.a,this.f.clone().addScaledVector(this.d,this.x*.08),c.q)}
/** quota della suola sopra un punto */
sotto(){return this.h}}
const q0=new T.Quaternion(),e0=new T.Euler();
