import "./anime.js";import * as T from 'three';T.DefaultLoadingManager.setURLModifier(u=>window.WLN?.(u)??u);import {gunzipSync} from 'three/addons/libs/fflate.module.js';
export {T};export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const PHONE=/iPhone|iPad|Android/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&innerWidth<1100)||/[?&]tel/.test(location.search);
export const giraVerso=(a,b,m)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return a+cl(d,-m,m)};
const fatti=new Map();export const prendi=u=>{if(!fatti.has(u))fatti.set(u,fetch(u).then(async r=>{if(!r.ok)throw Error(u);const b=new Uint8Array(await r.arrayBuffer());const d=b[0]==31&&b[1]==139?gunzipSync(b):b;return d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength)}).catch(e=>{fatti.delete(u);throw e}));return fatti.get(u)};
/* gesti di attori veri (Carnegie Mellon, libero) */
import {ritto,cammino,falcata,FERMI,sopra} from './postura.js';/* passo e postura calcolati: nome -> [durata, metri, funzione della fase] */const CALC={idle_subtle:[9,0,(t)=>ritto(t)],walk_female:[1.04,falcata(0),(t,u)=>cammino(u,1)],walk_relaxed:[1.10,falcata(0),(t,u)=>cammino(u,0)],jog:[.66,2.7,(t,u)=>corre(u,0)],scatta:[.54,3.9,(t,u)=>corre(u,1)]};
const K='h s c u n e ls la lf lm rs ra rf rm lt lk lp rt rk rp'.split(' '),W=83;let D,H;
export const gesti=async()=>{const b=await prendi('a/gesti.bin'),n=new DataView(b).getUint32(0,true);H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));D=new Int16Array(b,4+n)};
export const clip=()=>H;
export const dura=n=>CALC[n]?.[0]??H[n].n*H[n].dt;
/* metri percorsi in un giro, misurati sulla suola che tocca terra */const VERO={walk_formal:1.267,walk_happy:1.356,walk_cautious:.715,walk_large:1.012,texting_walk:.873,walk_carry:1.229,drunk_walk:1.054,m2walk:1.265,walk_injured:.983};
export const passo=n=>CALC[n]?.[1]||VERO[n]||H[n].l||1.25;
const mix=(o,A,B,u)=>{let s=0;for(let i=0;i<4;i++)s+=A[i]*B[i];const g=s<0?-1:1;let l=0;for(let i=0;i<4;i++){o[i]=A[i]*(1-u)+B[i]*u*g;l+=o[i]*o[i]}l=1/Math.sqrt(l);for(let i=0;i<4;i++)o[i]*=l;return o};
/** posa al tempo t: modo 0 ferma alla fine, 1 avanti e indietro, 2 in tondo */
export const posa=(n,t,modo=2)=>{const q=CALC[n];if(q)return q[2](t,t/q[0]);const o=grezza(n,t,modo);return FERMI.has(n)?sopra(o,t):o};
export const grezza=(n,t,modo=2)=>{const h=H[n],N=h.n;let f=t/h.dt;if(modo==2)f=(f%N+N)%N;else if(modo==1){const m=2*(N-1);f=(f%m+m)%m;if(f>N-1)f=m-f}else f=cl(f,0,N-1.001);const i=f|0,j=modo==2?(i+1)%N:Math.min(N-1,i+1),u=f-i,a=(h.o+i)*W,b=(h.o+j)*W,o={};for(let k=0;k<20;k++)o[K[k]]=mix([0,0,0,0],D.subarray(a+k*4,a+k*4+4),D.subarray(b+k*4,b+k*4+4),u);return o};
export const fondi=(p,q,u)=>{if(u<=0)return p;if(u>=1)return q;const o={};for(const k of K)o[k]=mix([0,0,0,0],p[k],q[k],u);if(p.x||q.x)o.x=[0,1,2,3].map(i=>lerp(p.x?.[i]||0,q.x?.[i]||0,u));return o};
export const giraX=(q,x)=>{const s=Math.sin(x/2),c=Math.cos(x/2),[a,b,d,w]=q.length==4?q:[0,0,0,1];return[a*c+w*s,b*c+d*s,d*c-b*s,w*c-a*s]};
export const giraZ=(q,x)=>{const s=Math.sin(x/2),c=Math.cos(x/2),[a,b,d,w]=q.length==4?q:[0,0,0,1];return[a*c+b*s,b*c-a*s,d*c+w*s,w*c-d*s]};
/** la corsa: movimenti di atleti veri, messi in fase fra loro e sommati. u 0..1 (piede destro avanti a .06); w 0 corsetta, 1 scatto */
const gira=(q,x)=>{const s=Math.sin(x/2),c=Math.cos(x/2),[a,b,d,w]=q;return[w*s+a*c,b*c+d*s,d*c-b*s,w*c-a*s]};
export const corre=(u,w=0)=>{const g=(n,o)=>grezza(n,(u+o)*dura(n)),f=g('run_female',.51),p=w<1?fondi(g('scatto',.004),f,.55):0,q=w>0?fondi(g('run_anime',.479),f,.42):0,o=w<=0?p:w>=1?q:fondi(p,q,w);/* il busto si inclina tutto insieme, senza gobba; lo sguardo resta avanti */o.s=gira(o.s,lerp(-.05,.02,w));o.u=gira(o.u,lerp(0,.10,w));o.e=gira(o.e,lerp(.03,.10,w));/* fra un appoggio e l'altro si vola */o.x=[0,lerp(.035,.065,w)*Math.max(0,Math.cos(TAU*2*(u-.035)))**1.3,0,0];return o};
export const OS={h:'C_Hips',s:'C_Spine',c:'C_Chest',u:'C_UpperChest',n:'C_Neck',e:'C_Head',rs:'R_Shoulder',ls:'L_Shoulder',ra:'R_UpperArm',rf:'R_LowerArm',rm:'R_Hand',la:'L_UpperArm',lf:'L_LowerArm',lm:'L_Hand',rt:'R_UpperLeg',rk:'R_LowerLeg',rp:'R_Foot',lt:'L_UpperLeg',lk:'L_LowerLeg',lp:'L_Foot'};
