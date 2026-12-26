// Erosione dell'acqua: gocce che cadono, scendono seguendo il pendio, scavano dove corrono e posano la terra dove rallentano
import {rng,ss} from './kit.js';
const MAX=2.8;
/** cambia le altezze sul posto; ritorna quanta acqua è passata in ogni punto (0..1): lì l'erba si dirada */
export const erodi=async(H,N,CELL,HALF,{hAt,solids,PLACE,PUNTI,libero,respira})=>{const t0=performance.now(),R=N+1,D=new Float32Array(R*R),F=new Float32Array(R*R),L=new Float32Array(R*R),r=rng(9091);
/* dove si può scavare: 0 vicino a strade, case, oggetti, luoghi della storia, acqua; il vuoto resta fuori */
/* strade e piazze si guardano una volta ogni quattro punti, e vale il più prudente */const M=(N>>1)+2,Z=new Float32Array(M*M).fill(-1),lib=(a,b)=>{const k=b*M+a;if(Z[k]<0)Z[k]=libero(a*2*CELL-HALF,b*2*CELL-HALF);return Z[k]};
for(let j=2;j<N-1;j++){if(j%64==0)await respira(39);for(let i=2;i<N-1;i++){const k=j*R+i,h=H[k];if(h<1.2||h>400)continue;const s=Math.hypot(H[k+1]-H[k-1],H[k+R]-H[k-R])/(2*CELL);/* sul piano non si scava: si cammina e si combatte */const p=ss(.10,.26,s);if(p<.01)continue;const a=i>>1,b=j>>1;L[k]=p*ss(1.2,4,h)*(i&1||j&1?Math.min(lib(a,b),lib(a+1,b),lib(a,b+1),lib(a+1,b+1)):lib(a,b))}}
const buca=(x,z,a,b)=>{const q=Math.ceil(b/CELL),ci=Math.round((x+HALF)/CELL),cj=Math.round((z+HALF)/CELL);for(let j=Math.max(0,cj-q);j<=Math.min(N,cj+q);j++)for(let i=Math.max(0,ci-q);i<=Math.min(N,ci+q);i++){const d=Math.hypot(i*CELL-HALF-x,j*CELL-HALF-z);if(d<b)L[j*R+i]*=ss(a,b,d)}};
for(const c of solids)buca(c.x,c.z,c.r+1,c.r+(c.r<1.2?3.2:5));for(const n in PLACE)buca(PLACE[n][0],PLACE[n][1],14,30);for(const [x,z,q] of PUNTI)buca(x,z,q,q+7);/* il rifugio sulle Vette */buca(-112,-224,16,28);const t1=performance.now();
/* qui si passa milioni di volte: niente oggetti nuovi, solo numeri */const E=new Float32Array(R*R);for(let k=0;k<R*R;k++)E[k]=H[k];let h=0,gx=0,gy=0;
const at=(x,y)=>{const i=x|0,j=y|0,a=x-i,b=y-j,k=j*R+i,A=E[k],B=E[k+1],C=E[k+R],G=E[k+R+1];h=A*(1-a)*(1-b)+B*a*(1-b)+C*(1-a)*b+G*a*b;gx=(B-A)*(1-b)+(G-C)*b;gy=(C-A)*(1-a)+(G-B)*a};
/* la terra si toglie e si posa su quattro punti attorno, mai oltre il limite */const uno=(o,q)=>{let v=D[o]+q*L[o];v=v<-MAX?-MAX:v>MAX*.6?MAX*.6:v;D[o]=v;E[o]=H[o]+v},metti=(x,y,q)=>{const i=x|0,j=y|0,a=x-i,b=y-j,k=j*R+i;uno(k,q*(1-a)*(1-b));uno(k+1,q*a*(1-b));uno(k+R,q*(1-a)*b);uno(k+R+1,q*a*b)};
for(let g=0;g<64000;g++){if(g%15000==14999)await respira(39);let x=2+r()*(N-5),y=2+r()*(N-5);if(L[(y|0)*R+(x|0)]<.02)continue;let vx=0,vy=0,v=1,w=1,s=0;at(x,y);
for(let t=0;t<42;t++){vx=vx*.12-gx*.88;vy=vy*.12-gy*.88;const l=Math.sqrt(vx*vx+vy*vy);if(l<1e-4)break;vx/=l;vy/=l;const nx=x+vx,ny=y+vy;if(nx<2||ny<2||nx>N-2||ny>N-2)break;const h0=h;at(nx,ny);const dh=h-h0,c=Math.max(-dh,.02)*v*w*7;F[(y|0)*R+(x|0)]+=w;
if(s>c||dh>0){const q=dh>0?Math.min(dh,s):(s-c)*.2;s-=q;metti(x,y,q)}else{const q=Math.min((c-s)*.38,-dh);s+=q;metti(x,y,-q)}v=Math.sqrt(Math.max(.01,v*v-dh*2.2));if(v>4)v=4;w*=.965;x=nx;y=ny}}
/* una passata di spazzola: niente denti da un quadretto */const Q=new Float32Array(R*R);for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=j*R+i;if(L[k]>.001)Q[k]=(D[k]*4+(D[k-1]+D[k+1]+D[k-R]+D[k+R])*2+D[k-R-1]+D[k-R+1]+D[k+R-1]+D[k+R+1])/16*ss(0,.25,L[k])}
for(let k=0;k<R*R;k++){const q=Q[k];if(q)H[k]+=q;F[k]=q<-.12?Math.min(1,ss(.12,.9,-q)*(.4+.6*ss(3,18,F[k]))):0}let m=0,c=0;for(const q of Q){if(q<-.25)c++;if(q<m)m=q}erodi.info=[Math.round(t1-t0),Math.round(performance.now()-t1),+m.toFixed(2),c];return F};
