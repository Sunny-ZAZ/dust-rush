// Pettinature anime: si ripiega la chioma cucita (onde, capelli su una spalla, frangia di lato) prima che le ciocche diventino corde
import {ss,lerp,cl,PI} from './base.js';
/* onda: ampiezza; spalla: 0 o lato su cui cadono i capelli; frangia: quanto scivola di lato */
export const PIEGHE={g_za:{onda:.013,spalla:-1,frangia:.5,lato:1}};
export function piega(id,H){const o=PIEGHE[id.slice(0,4)];if(!o)return;const N=H.ossa.find(a=>a[0]=='C_Neck')[2],T_=H.ossa.find(a=>a[0]=='C_Head')[2],cy=T_[1]+.085,ye=H.volto?.ye??T_[1]+.055;H.mesh.forEach((e,i)=>{if(e.mat!='capelli')return;const g=H.G[i],p=g.attributes.position;for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k);const dz=z-T_[2],r=Math.hypot(x,dz),f=Math.atan2(x,dz);
/* la frangia scende in diagonale, piu' lunga dal lato dove va */if(o.frangia&&Math.abs(f)>2.05&&y>ye-.03&&y<cy+.06&&dz<-.05){const w=ss(cy+.055,ye+.005,y)*ss(2.05,2.5,Math.abs(f)),u=cl(x*o.lato/.07+.5);x+=o.lato*o.frangia*.055*w;y+=lerp(.020,-.014,u)*w*w;z-=.004*w}
if(o.spalla){const t=ss(N[1]+.045,N[1]-.10,y),d=f*o.spalla;if(t>0&&d<2.5){const a=lerp(d,2.22+d*.30,t),q=lerp(r,.152+.022*Math.cos(d*1.3),t);x=Math.sin(a*o.spalla)*q;z=T_[2]+Math.cos(a)*q;}}
if(o.onda){const t=ss(ye-.02,N[1]-.12,y),fa=y*34+f*.8,s=Math.sin(fa);x+=s*o.onda*t;z+=Math.cos(fa)*o.onda*.6*t}
p.setXYZ(k,x,y,z)}})}
/** occhi da anime: piu' grandi e soprattutto piu' alti. La stessa deformazione su pelle, ciglia, iride e smorfie, cosi' nulla si scolla */
export function occhioni(id,H){const F=H.volto;if(!F||F.kx)return;const uo=/^(aeron|g_m|g_u|g_no)/.test(id),b=/^g_b/.test(id),kx=uo?1.06:b?1.10:1.13,ky=uo?1.12:b?1.22:1.30,ox=Math.abs(F.occ[0][0]),oy=F.ye;F.kx=kx;F.ky=ky;const W=(x,y)=>1-ss(.55,1.35,Math.hypot((Math.abs(x)-ox)/.028,(y-oy)/.026));
H.mesh.forEach((e,i)=>{if(!['viso','occhio','bianco','ciglia','sopra','luce'].includes(e.mat))return;const g=H.G[i],p=g.attributes.position,M=g.morphAttributes.position||[];for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k);if(p.getZ(k)>.02)continue;const w=e.mat=='occhio'||e.mat=='luce'||e.mat=='bianco'?1:W(x,y);if(!w)continue;const s=x<0?-1:1,a=lerp(1,kx,w),b=lerp(1,ky,w);p.setXY(k,s*ox+(x-s*ox)*a,oy+(y-oy)*b);for(const m of M)m.setXY(k,m.getX(k)*a,m.getY(k)*b)}})}

