// Come sta seduta ciascuna: venti maniere, e a ogni persona una fila sua, con il suo tempo, la sua forza e il suo lato
import {firma} from './mosse.js';import {natura} from './indole.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
/* un salto sul posto: sale piano, ricade di colpo, il legno risponde */const balzo=(u,h)=>u<0||u>1?0:u<.5?h*ss(0,.5,u):u<.72?h*(1-Math.pow((u-.5)/.22,2.2)):-.014*Math.exp(-11*(u-.72))*C((u-.72)*38);
const G=(r,l)=>({rt:[1.5+r[0],0,.06+(r[2]||0)],rk:[-1.45+r[1],0,0],rp:[r[3]||0,0,0],lt:[1.5+l[0],0,-.06+(l[2]||0)],lk:[-1.45+l[1],0,0],lp:[l[3]||0,0,0]}),F=[0,0];
const AP={ra:[-.22,0,-1.06],rf:[0,.12,0],la:[-.22,0,1.06],lf:[0,-.12,0]},GR={ra:[.55,.10,-1.16],rf:[0,.75,0],la:[.55,-.10,1.16],lf:[0,-.75,0]};
/** d: quanto dura · y: quanto si alza · i: busto in avanti · x: di lato · g: si gira · p: posa · lib: gambe libere · c: quando batte */
export const MANIERE={
metronomo:{d:4.8,em:'sorriso',x:t=>.75*S(t*2.6),i:()=>.03,p:t=>({...AP,s:[0,0,.10*S(t*2.6)],e:[0,.06*S(t*1.3),-.18*S(t*2.6)]})},
rimbalzi:{d:4,em:'gioia',y:t=>balzo((t-.4)%.8/.8*(t>.4&&t<3.6?1:9),.075),c:[.98,1.78,2.58,3.38],p:t=>({...AP,s:[-.04,0,0],e:[-.10+.08*S(t*7.8),0,.06*S(t*3.9)]})},
tonfo:{d:5,em:'deciso',y:t=>balzo((t-.5)/1.7,.19)+balzo((t-2.7)/1.7,.24),i:t=>.42*(S(cl((t-.5)/1.2)*PI)+S(cl((t-2.7)/1.2)*PI)),c:[1.72,3.92],p:t=>({...GR,e:[.06,0,0]})},
accavalla:{d:6.5,lib:1,em:'ironico',i:()=>-.05,x:()=>.15,p:t=>{const k=ss(.3,1.3,t),b=.10*S(t*3.4);return{...G([.34*k,(.34+b)*k,-.40*k,.25*k*S(t*3.4)],[0,0]),ra:[.62,.30,-1.12],rf:[0,1.15,.1],la:[-.22,0,1.02],lf:[0,-.1,0],s:[.03,-.06,0],e:[.04,.18*S(t*.8),.06]}}},
allungata:{d:6,lib:1,em:'sollievo',i:t=>-.20*ss(.2,1.2,t),p:t=>{const k=ss(.2,1.3,t);return{...G([-.10*k,1.02*k,-.13*k,.3*k],[-.16*k,1.02*k,.05*k,.3*k]),ra:[1.75*k,.75,-.62],rf:[0,2.25*k,0],la:[1.75*k,-.75,.62],lf:[0,-2.25*k,0],s:[.10*k,0,0],e:[.12*k,.10*S(t*.7),0]}}},
altalena:{d:5.2,lib:1,em:'gioia',i:t=>.05*S(t*3.4),p:t=>({...G([.02,.42*S(t*3.4)+.14],[.02,-.42*S(t*3.4)+.14]),...AP,s:[.04,.05*S(t*3.4),0],e:[.06,.16*S(t*1.7),.10*S(t*1.7)]})},
remi:{d:5.4,em:'sforzo',i:t=>.10+.30*S(t*2.4),c:[1.96,4.58],p:t=>{const k=S(t*2.4);return{ra:[1.25+.12*k,.1,-1.0],rf:[0,.95-.75*k,0],la:[1.25+.12*k,-.1,1.0],lf:[0,-.95+.75*k,0],s:[-.04-.10*k,0,0],e:[-.02+.08*k,0,0]}}},
gomiti:{d:6,em:'noia',i:t=>.50*ss(.2,1.1,t),p:t=>({ra:[1.18,.55,-.92],rf:[0,2.05,0],la:[1.18,-.55,.92],lf:[0,-2.05,0],s:[-.12,0,0],e:[.22,.10*S(t*.9),.05*S(t*.6)]})},
batteria:{d:4.6,em:'gioia',y:t=>.010*Math.abs(S(t*6.2)),i:()=>.10,p:t=>({ra:[.62+.26*Math.max(0,S(t*12.4)),.2,-1.12],rf:[0,.95,0],la:[.62+.26*Math.max(0,-S(t*12.4)),-.2,1.12],lf:[0,-.95,0],e:[-.10+.08*S(t*12.4),0,.10*S(t*6.2)]})},
schienale:{d:6.4,em:'sollievo',i:t=>-.14*ss(.1,1,t)-.03*S(t*1.4),p:t=>({ra:[-.30,0,-.35],rf:[0,.35,0],la:[-.30,0,.35],lf:[0,-.35,0],s:[.10,0,0],e:[.20*ss(.8,1.8,t),.22*S(t*.8),0]})},
sghemba:{d:6,lib:1,em:'curioso',g:t=>.52*ss(.2,1.1,t),x:t=>.2*S(t*1.5),p:t=>({...G([.02,-.06,.06],[.02,-.06,.20]),ra:[-.30,0,-.72],rf:[0,.25,0],la:[.55,-.15,1.15],lf:[0,-.95,0],s:[0,-.18,0],e:[0,-.42+.12*S(t*1.2),.06]})},
scivola:{d:5.6,em:'ironico',x:t=>2.6*S(t/5.6*PI*2),i:()=>.06,c:[1.4,4.2],p:t=>({...AP,s:[0,0,.12*C(t/5.6*PI*2)],e:[0,.35*C(t/5.6*PI*2),0]})},
sbadiglio:{d:5.4,em:'sollievo',i:t=>-.12*S(cl(t/3.2)*PI),y:t=>balzo((t-2.4)/1.8,.11),c:[3.7],p:t=>{const k=S(cl(t/3.2)*PI);return{ra:[2.6*k,0,-1.1+.4*k],rf:[0,.6,0],la:[2.6*k,0,1.1-.4*k],lf:[0,-.6,0],s:[.16*k,0,.10*S(t*2)*k],e:[.24*k,0,0]}}},
conta:{d:5,em:'ironico',y:t=>balzo((t-.6)%1.3/1.3*(t>.6&&t<4.5?1:9),.05),c:[1.54,2.84,4.14],p:t=>({ra:[1.15,.35,-.85],rf:[0,1.55+.12*S(t*4.8),0],la:[.55,-.10,1.16],lf:[0,-.85,0],s:[-.05,0,0],e:[-.10,-.12,.10*S(t*2.4)]})},
tacchi:{d:4.4,lib:1,em:'sorriso',p:t=>({...G([.10*Math.max(0,S(t*8)),0,0,-.42*Math.max(0,S(t*8))],[.10*Math.max(0,-S(t*8)),0,0,-.42*Math.max(0,-S(t*8))]),...GR,s:[-.03,.05*S(t*8),0],e:[-.04,.10*S(t*2),.08*S(t*4)]})},
regina:{d:6,em:'dolce',i:()=>-.03,p:t=>({ra:[1.75,.35,-.72],rf:[0,1.35+.22*S(t*4.6),0],la:[.55,-.12,1.16],lf:[0,-.85,0],s:[.07,.10*S(t*.9),0],e:[.10,.30*S(t*.9),-.05]})},
ascolta:{d:5.8,em:'curioso',i:t=>.42*(ss(.2,1,t)-ss(3.1,3.7,t)),x:t=>.8*(ss(.2,1,t)-ss(3.1,3.7,t)),y:t=>balzo((t-3.4)/1.5,.13),c:[4.48],p:t=>{const k=ss(.2,1,t)*(1-ss(3,3.6,t));return{ra:[1.55*k+.3*(1-k),.55*k,-.60-.5*(1-k)],rf:[0,2.1*k+.5*(1-k),0],la:[-.20,0,1.05],lf:[0,-.15,0],s:[-.10*k,-.10*k,.10*k],e:[-.16*k,-.28*k,.26*k]}}},
giostra:{d:5.4,em:'sorriso',i:t=>.12*C(t*2.3),x:t=>.65*S(t*2.3),p:t=>({...AP,s:[0,0,.12*S(t*2.3)],e:[.06*C(t*2.3),0,.16*S(t*2.3)]})},
galoppo:{d:4.6,em:'gioia',y:t=>balzo((t-.3)%.56/.56*(t>.3&&t<4.2?1:9),.042),i:t=>.12+.05*S(t*11.2),c:[.70,1.26,1.82,2.38,2.94,3.50],p:t=>({ra:[.95+.10*S(t*11.2),.35,-1.05],rf:[0,1.30,0],la:[.95+.10*S(t*11.2),-.35,1.05],lf:[0,-1.30,0],s:[-.04,0,0],e:[.04*S(t*11.2),0,0]})},
gambesu:{d:5.2,lib:1,em:'sforzo',i:t=>-.18*ss(.2,1,t)*(1-ss(3.1,3.5,t)),y:t=>-.006*ss(.4,1,t),c:[3.5],p:t=>{const k=ss(.3,1.3,t)*(1-Math.pow(ss(3,3.5,t),2)),v=.05*S(t*14)*k;return{...G([.16*k+v,1.32*k,0,.2*k],[.16*k-v,1.32*k,0,.2*k]),...AP,s:[-.05*k,0,0],e:[-.10*k,0,0]}}}};
const N=Object.keys(MANIERE),PREF={c:['tonfo','accavalla','ascolta','schienale','conta','scivola','gambesu'],a:['rimbalzi','altalena','galoppo','batteria','gambesu','tacchi','giostra'],g:['allungata','sghemba','metronomo','regina','gomiti','sbadiglio','altalena'],s:N};
const scambia=p=>{const q={};for(const k in p){const v=p[k],n=k[0]=='r'&&k!='rs'?'l'+k[1]:k[0]=='l'&&k!='ls'?'r'+k[1]:k;q[n]=[v[0],-v[1],-v[2]]}return q};
/** la fila di chi siede: tre maniere della sua indole, tre prese altrove; tempo, ampiezza e lato sono i suoi */
export const maniere=id=>{let h=2166136261;for(const c of id+'§')h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const f=firma(id),n=natura(id),P=PREF[n]||N,out=[];for(let i=0;out.length<(n=='s'?20:3);i++){const m=P[(h+i*3)%P.length];if(!out.includes(m))out.push(m);else if(i>40)break}for(let i=0,j=h>>>7;n!='s'&&out.length<6;i++){const m=N[(j+i*7)%N.length];if(!out.includes(m))out.push(m)}
/* si alternano: una sua, una qualunque */const q=n=='s'?out:[0,3,1,4,2,5].map(i=>out[i]);const forza=n=='c'?1.22:n=='g'?.82:1.05,tempo=.86+.30*(f.ritmo-.84)/.36;return q.map((m,i)=>({n:m,M:MANIERE[m],v:tempo,k:forza*(.88+.24*(f.alt-.78)/.58),giro:(h>>>(3+i))&1}))};
const BASE={ra:[.15,0,-1.12],la:[.15,0,1.12],rf:[0,.3,0],lf:[0,-.3,0]};
/** posa e movimento a un istante. e: quanto è entrata nella maniera */
export const maniera=(q,T)=>{const t=T*q.v,M=q.M,d=M.d,e=ss(0,.55,t)*(1-ss(d-.6,d,t)),s=q.giro?-1:1;return{fine:t>=d,e,t,y:(M.y?.(t)||0)*q.k,i:(M.i?.(t)??.03)*e+.03*(1-e),x:(M.x?.(t)||0)*e*s,g:(M.g?.(t)||0)*e*s,posa:b=>{const p=q.giro?scambia(M.p(t)):M.p(t),o={...b,...G(F,F),h:[0,0,0]};for(const n in p){const a=o[n]||BASE[n]||[0,0,0];o[n]=[0,1,2].map(i=>(+a[i]||0)+((p[n][i]||0)-(+a[i]||0))*e)}// Respiro e contro-rotazione del capo senza modificare bacino o appoggi.
const fiato=.015*S(T*1.72)*e,carico=.044*e*s*cl(M.x?.(t)||0,-1,1);
for(const [n,bend,tilt] of [['s',fiato,-carico],['e',-.6*fiato,.7*carico]]){
 const v=o[n]||[0,0,0];o[n]=[(v[0]||0)+bend,v[1]||0,(v[2]||0)+tilt]
}
return o}}};
