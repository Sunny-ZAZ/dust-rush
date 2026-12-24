// Chi pesta: un corpo solo. Il piede ha un bersaglio, l'altro sta piantato, il bacino porta il peso dall'uno all'altro e le gambe si risolvono da sé.
// La suola è fatta di punti fitti: nessuno di loro può scendere sotto il terreno, né in piano né in salita
import {T,V,cl,ss,lerp,damp} from './kit.js';import {suolo} from './world.js';
const S=Math.sin,C=Math.cos,Q=()=>new T.Quaternion(),X1=V(1,0,0),Y1=V(0,1,0),wp=V(),wq=Q();
const NUDO=[[-.08],[-.03],[.05],[.13]].map(([z])=>V(0,0,z));
/** pendenza sotto un piede lungo ventitré centimetri */
export const pend=(x,z,f,l)=>{const u=suolo(x+f.x*.10,z+f.z*.10)-suolo(x-f.x*.10,z-f.z*.10),w=suolo(x+l.x*.045,z+l.z*.045)-suolo(x-l.x*.045,z-l.z*.045);return V(0,1,0).addScaledVector(f,-u/.20).addScaledVector(l,-w/.09).normalize()};
/** caviglia più bassa possibile in (x,z) con il piede girato fq: la decide il punto di suola che tocca per primo */
const quota=(H,s,x,z,fq,k)=>{const P=H.pti?.[s+'_Foot'];if(!P)return suolo(x,z)+(H.suY||.142)*k;let y=-1e9;for(const p of P){wp.copy(p).multiplyScalar(k).applyQuaternion(fq);y=Math.max(y,suolo(x+wp.x,z+wp.z)-wp.y)}return y};
const piega=(b,ax,an)=>{if(Math.abs(an)<1e-4)return;b.parent.getWorldQuaternion(wq);const q=Q().setFromAxisAngle(ax,an);b.quaternion.premultiply(wq).premultiply(q).premultiply(wq.invert());b.updateWorldMatrix(false,true)};
/** a attore · c punto a terra · r quanto è alto il piede (0–1) · PO ritocchi · r2 quanto sarà alto fra un attimo: il peso si sposta prima di staccare */
export const calca=(a,c,r,PO,r2,dt,nuovo)=>{const H=a.h,R=H.root,B=H.B,k=R.scale.x||1,h=(H.o.h||1)*k,y=a.yaw+(PO?.tw||0),f=V(S(y),0,C(y)),l=V(C(y),0,-S(y)),yq=Q().setFromAxisAngle(Y1,y),P=a.pe&&!nuovo?a.pe:(a.pe={x:0,v:0,w:null,s:null,r}),fr=a.a.fr,dd=Math.min(dt,.05);
const th=a.L1??=B.R_UpperLeg.getWorldPosition(V()).distanceTo(B.R_LowerLeg.getWorldPosition(V()))/k,sh=a.L2??=B.R_LowerLeg.getWorldPosition(V()).distanceTo(B.R_Foot.getWorldPosition(V()))/k,L=(th+sh)*k;
/* il colpo: quanto veloce arrivava il piede scende nelle ginocchia e torna su */if(r<.03&&P.r>=.03&&dd>0){const v=cl((P.r-r)/dd*.75,.5,4.6);P.v+=v;a.urto=v/3.4}P.r=r;for(let i=0;i<4;i++){P.v+=(-190*P.x-13*P.v)*dd/4;P.x+=P.v*dd/4}P.x=cl(P.x,-.3,1.1);
/* piede che pesta */const an=k*(th*(C(.3)-C(.3+.95*r))+sh*(C(.2)-C(.2-.27*r))),roll=PO?.roll||0,z=(PO?.z||0)-.07,x=PO?.x||0,A=V(c.x+f.x*z+l.x*x,0,c.z+f.z*z+l.z*x),giu=1-ss(.03,.30,r);
const piede=(s,A,pitch,g)=>{const n=pend(A.x+f.x*.05,A.z+f.z*.05,f,l),q=Q().setFromUnitVectors(Y1,n).slerp(wq.identity(),1-g).multiply(yq).multiply(Q().setFromAxisAngle(X1,-pitch)).multiply(fr[s]);A.y=quota(H,s,A.x,A.z,q,k);return q};
const qR=piede('R',A,roll,giu);A.y+=an+(PO?.h||0);
/* piede d'appoggio: sta dov'è; se il corpo si è spostato troppo rifà il passo, ma solo con l'altro a terra */const c0=V(c.x-f.x*.07,0,c.z-f.z*.07),casa=c0.clone().addScaledVector(l,.150*h+(PO?.lar||0)).addScaledVector(f,-(PO?.dietro??.13)*h);
if(!P.s)P.s=casa.clone();const di=Math.hypot(P.s.x-casa.x,P.s.z-casa.z);if(!P.pa&&di>.13&&r<.02){P.pa=1e-3;P.da=P.s.clone()}let al=0;if(P.pa){P.pa=Math.min(1,P.pa+dd/.34);const u=ss(0,1,P.pa);P.s.lerpVectors(P.da,casa,u);al=.05*S(P.pa*Math.PI);if(P.pa>=1)P.pa=0}
const D=V(P.s.x,0,P.s.z),qL=piede('L',D,al*2.5,1);D.y+=al+(PO?.h||0)*.9;
/* il peso: tutto sull'appoggio con il piede in aria, metà e metà quando preme, di più quando schiaccia forte */const su=Math.max(r,r2??r)>.03,wt=su?.06:cl(.30+.52*(PO?.av??.4),.2,.66)*(PO?.dietro>.3?.72:1);P.w=P.w==null?wt:damp(P.w,P.pa?.8:wt,su?11:13,dd);const w=P.w;
const a1=D.clone().addScaledVector(f,.050).addScaledVector(l,-.050*h),a2=A.clone().addScaledVector(f,.010).addScaledVector(l,.070*h),p=a1.lerp(a2,w);
/* il busto: indietro per bilanciare la gamba alzata, avanti con il colpo */R.rotation.set(0,y,0);R.updateMatrixWorld(true);const lift=Math.min(1,r*2.2);piega(B.C_Hips,f,-.075*lift+.05*(w-.3));piega(B.C_Spine,f,.060*lift-.04*(w-.3));const av=cl(P.x,-.3,1)*.15+.05*(1-lift)*w-.075*lift;piega(B.C_Hips,l,av*.35);piega(B.C_Spine,l,av*.65);if(B.C_Chest)piega(B.C_Chest,l,av*.3);if(B.C_Neck)piega(B.C_Neck,l,-av*.7);
const hp=B.C_Hips.getWorldPosition(V()),jl=B.L_UpperLeg.getWorldPosition(V()).sub(hp),jr=B.R_UpperLeg.getWorldPosition(V()).sub(hp),alt=(F,j,q)=>{const e=Math.hypot(p.x+j.x-F.x,p.z+j.z-F.z);return F.y+Math.sqrt(Math.max(.05,(L*q)**2-e*e))-j.y};
const tiro=.988-.010*lift;let py=alt(D,jl,tiro);const pr=alt(A,jr,.990);py=Math.min(py,pr+.5*ss(.02,.16,r));py-=(.062*cl(P.x,-.4,1.1)+.010*w)*k;P.y=P.y==null||nuovo?py:damp(P.y,py,30,dd);
R.position.x+=p.x-hp.x;R.position.z+=p.z-hp.z;R.position.y+=Math.min(P.y,py+.03)-hp.y;R.updateMatrixWorld(true);
const posa=(s,F,q)=>{a.a.gamba(s,F,1,1);const o=B[s+'_Foot'];o.quaternion.copy(o.parent.getWorldQuaternion(wq).invert().multiply(q));o.updateWorldMatrix(false,true)};posa('R',A,qR);posa('L',D,qL);a.a.gambe(dt)};
/** due persone che si danno il turno: chi aspetta tiene il piede accanto all'altro. L: [chi, da, movimento] */
export const turni=(L,chi)=>{const M=L.filter(q=>q[0]==chi||q[0]=='due').map(([,da,m])=>({da,a:da+m.fine,m}));return t=>{let q=null;for(const s of M){if(t>=s.da-.75&&t<s.da){const u=(t-s.da+.75)/.75;return{r:s.m.r(0).r*ss(.05,1,u)+.10*S(u*Math.PI),z:-.22*(1-ss(0,.9,u)),x:.0,roll:.1*S(u*Math.PI),av:.2}}if(t>=s.da&&t<s.a)return s.m.r(t-s.da);if(t>=s.a&&t<s.a+.7){const u=(t-s.a)/.7;return{r:.20*S(u*Math.PI),z:-.22*ss(.1,.95,u),roll:.10*S(u*Math.PI),av:.25}}}return{r:0,z:-.22,roll:0,av:.38+.10*S(t*.7)}}};
