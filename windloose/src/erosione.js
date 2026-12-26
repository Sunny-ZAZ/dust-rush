// Erosione dell'acqua: gocce che cadono, scendono seguendo il pendio, scavano dove corrono e posano la terra dove rallentano
import {rng,ss} from './kit.js';
const MAX=1.7;
/** cambia le altezze sul posto; ritorna quanta acqua è passata in ogni punto (0..1): lì l'erba si dirada */
export const erodi=async(H,N,CELL,HALF,{hAt,solids,PLACE,libero,respira})=>{const R=N+1,D=new Float32Array(R*R),F=new Float32Array(R*R),L=new Float32Array(R*R),r=rng(9091);
/* dove si può scavare: 0 vicino a strade, case, oggetti, luoghi della storia, acqua; il vuoto resta fuori */
for(let j=2;j<N-1;j++){if(j%64==0)await respira(39);for(let i=2;i<N-1;i++){const k=j*R+i,h=H[k];if(h<1.2||h>400)continue;const s=Math.hypot(H[k+1]-H[k-1],H[k+R]-H[k-R])/(2*CELL);/* sul piano non si scava: si cammina e si combatte */const p=ss(.16,.42,s);if(p<.01)continue;const x=i*CELL-HALF,z=j*CELL-HALF;L[k]=p*libero(x,z)*ss(1.2,4,h)}}
const buca=(x,z,a,b)=>{const q=Math.ceil(b/CELL),ci=Math.round((x+HALF)/CELL),cj=Math.round((z+HALF)/CELL);for(let j=Math.max(0,cj-q);j<=Math.min(N,cj+q);j++)for(let i=Math.max(0,ci-q);i<=Math.min(N,ci+q);i++){const d=Math.hypot(i*CELL-HALF-x,j*CELL-HALF-z);if(d<b)L[j*R+i]*=ss(a,b,d)}};
for(const c of solids)buca(c.x,c.z,c.r+1,c.r+(c.r<1.2?3.2:5));for(const n in PLACE)buca(PLACE[n][0],PLACE[n][1],14,30);
const at=(x,y)=>{const i=x|0,j=y|0,a=x-i,b=y-j,k=j*R+i,A=H[k]+D[k],B=H[k+1]+D[k+1],C=H[k+R]+D[k+R],E=H[k+R+1]+D[k+R+1];return[A*(1-a)*(1-b)+B*a*(1-b)+C*(1-a)*b+E*a*b,(B-A)*(1-b)+(E-C)*b,(C-A)*(1-a)+(E-B)*a]};
/* la terra si toglie e si posa su quattro punti attorno, mai oltre il limite */const metti=(x,y,q)=>{const i=x|0,j=y|0,a=x-i,b=y-j,k=j*R+i;for(const [o,w] of [[k,(1-a)*(1-b)],[k+1,a*(1-b)],[k+R,(1-a)*b],[k+R+1,a*b]]){const v=D[o]+q*w*L[o];D[o]=v<-MAX?-MAX:v>MAX*.6?MAX*.6:v}};
const G=46000;for(let g=0;g<G;g++){if(g%6000==5999)await respira(39);let x=2+r()*(N-5),y=2+r()*(N-5);if(L[(y|0)*R+(x|0)]<.02)continue;let vx=0,vy=0,v=1,w=1,s=0;let [h,gx,gy]=at(x,y);
for(let t=0;t<34;t++){vx=vx*.12-gx*.88;vy=vy*.12-gy*.88;const l=Math.hypot(vx,vy);if(l<1e-4)break;vx/=l;vy/=l;const nx=x+vx,ny=y+vy;if(nx<2||ny<2||nx>N-2||ny>N-2)break;const [h2,g2,g3]=at(nx,ny),dh=h2-h,c=Math.max(-dh,.02)*v*w*4.2;F[(y|0)*R+(x|0)]+=w;
if(s>c||dh>0){const q=dh>0?Math.min(dh,s):(s-c)*.28;s-=q;metti(x,y,q)}else{const q=Math.min((c-s)*.26,-dh);s+=q;metti(x,y,-q)}v=Math.sqrt(Math.max(.01,v*v-dh*2.2));if(v>4)v=4;w*=.965;x=nx;y=ny;h=h2;gx=g2;gy=g3}}
/* una passata di spazzola: niente denti da un quadretto */const Q=new Float32Array(R*R);for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=j*R+i;if(L[k]>.001)Q[k]=(D[k]*4+(D[k-1]+D[k+1]+D[k-R]+D[k+R])*2+D[k-R-1]+D[k-R+1]+D[k+R-1]+D[k+R+1])/16*ss(0,.25,L[k])}
for(let k=0;k<R*R;k++){const q=Q[k];if(q)H[k]+=q;F[k]=q<-.12?Math.min(1,ss(.12,.9,-q)*(.4+.6*ss(3,18,F[k]))):0}return F};
