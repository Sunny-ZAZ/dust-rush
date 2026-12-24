// Gesti di attori veri (archivio della Carnegie Mellon, libero): tools/gesti.py li porta sul nostro scheletro
import {modello,lerp} from './kit.js';
const K='h s c u n e ls la lf lm rs ra rf rm lt lk lp rt rk rp'.split(' '),W=83;let D=null,H=null,P=null;
export const GE={get ok(){return!!D},ha:n=>!!H?.[n],dura:n=>H[n].n*H[n].dt,passo:n=>H[n].l,carica:()=>P??=modello('a/gesti.bin').then(b=>{const n=new DataView(b).getUint32(0,true);H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));D=new Int16Array(b,4+n)}).catch(e=>{P=null;console.warn('gesti '+e.message)}),
/** posa al tempo t: modo 0 si ferma alla fine · 1 avanti e indietro · 2 in tondo */
posa(n,t,modo=0){const h=H[n],N=h.n;let f=t/h.dt;if(modo==2){f=(f%N+N)%N}else if(modo==1){const m=2*(N-1);f=(f%m+m)%m;if(f>N-1)f=m-f}else f=Math.max(0,Math.min(N-1.001,f));const i=f|0,j=modo==2?(i+1)%N:Math.min(N-1,i+1),u=f-i,a=(h.o+i)*W,b=(h.o+j)*W,o={};for(let k=0;k<20;k++){const A=a+k*4,B=b+k*4;o[K[k]]=mix(D[A],D[A+1],D[A+2],D[A+3],D[B],D[B+1],D[B+2],D[B+3],u)}o._o=[lerp(D[a+80],D[b+80],u)/1e4,lerp(D[a+81],D[b+81],u)/1e4,h.y?lerp(D[a+82],D[b+82],u)/1e4:0];return o},
fondi(p,q,u){if(u<=0)return p;if(u>=1)return q;const o={};for(const k of K){const a=p[k],b=q[k];o[k]=mix(a[0],a[1],a[2],a[3],b[0],b[1],b[2],b[3],u)}o._o=[lerp(p._o[0],q._o[0],u),lerp(p._o[1],q._o[1],u),p._o[2]&&q._o[2]?lerp(p._o[2],q._o[2],u):0];return o}};
const mix=(a,b,c,d,x,y,z,w,u)=>{const s=a*x+b*y+c*z+d*w<0?-u:u,v=1-u,X=a*v+x*s,Y=b*v+y*s,Z=c*v+z*s,Q=d*v+w*s,l=1/Math.sqrt(X*X+Y*Y+Z*Z+Q*Q);return[X*l,Y*l,Z*l,Q*l]};
