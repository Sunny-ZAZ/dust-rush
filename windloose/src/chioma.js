// Chioma piena: ciocche a strati sopra la capigliatura di base, con un disegno che appartiene a una persona sola
import {T,V,TAU,cl,ss,lerp} from './kit.js';
const S=Math.sin,Co=Math.cos;
/* lunghezza oltre la nuca, quante ciocche lunghe, quante corte in alto */
const TIPI={long:[.40,30,16],dark:[.35,28,16],vivi:[.27,24,15],side:[.27,24,15],wolf:[.21,24,18],bob:[.115,22,16],twin:[.05,14,12],soft:[.035,16,20],corto:[.015,14,22]};
/* otto indoli del capello: onda, frequenza, apertura, punta (fuori +, dentro -), larghezza, disordine */
const MANI=[[.004,8,.03,.018,1.0,.25],[.016,13,.07,.010,1.05,.45],[.010,18,.10,-.016,.85,.55],[.006,9,.05,.040,.95,.40],[.022,16,.10,.006,.9,.6],[.003,7,.015,-.022,1.15,.18],[.012,11,.12,.030,.8,.85],[.026,25,.09,.0,.8,.5]];
export const mano=id=>{let h=2166136261;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
export const chioma=(o,{put,hy,ciocca,mat,blank,col,catena,cap})=>{const Q=TIPI[o.hair];if(!Q||o.chioma===0)return;let sd=mano(o.id)||1;const r=()=>(sd=(sd*48271)%2147483647)/2147483647;r();r();
const M=MANI[(mano(o.id)>>>7)%MANI.length],raccolti=!!(o.tail||o.bun||o.hair=='twin'),[on,fr,ap,pu,la,di]=M,LU=raccolti?Math.min(.05,Q[0]):Q[0]*(.86+r()*.34)*(o.braid?.75:1),lato=(r()-.5)*.9,strati=.35+r()*.35;
const m=mat({map:blank},{soft:.24,su:-.03,kind:'hair',frag:`{float t=vC.y,L=.26+.66*vC.z;diffuseColor.rgb=mix(mix(${col(o.hc[0])},${col(o.hc[1])},L),${col(o.hc[2])}*(.55+L*.65),smoothstep(.35,1.,t)*${(LU>.09?.75:.28).toFixed(2)});}`});
m.userData.senzaOmbra=1;const corti=LU<=.09,RB={bob:.019,wolf:.005,side:.002}[o.hair]||0,WB=o.hair=='bob'?1.3:1;const lunghi=LU>.09,W=[];if(lunghi)for(let i=0;i<3;i++){const a=2.2+i*(TAU-4.4)/2,c=t=>V(S(a)*(.108+.05*t),hy+.02-t*(LU+.05),-Co(a)*(.112+.05*t)+.012);W.push(catena('Vo'+i+'_',c,5))}
/* una ciocca: nasce in e0 sul cranio, lo segue fino alla nuca, poi pende con la sua onda */
const una=(a,e0,L,R,w,nl)=>{const e1=-.12,su=(e0-e1)*.115,tot=su+L,ph=r()*TAU,tw=((r()-.5)*.22+lato*.10)*(corti?.45:1),A=on*(.7+r()*.6),F=fr*(.8+r()*.4),P=pu*(.5+r())*(corti?.45:1),U=ap*(.7+r()*.6),y1=hy+.085+S(e1)*.108;
const c=t=>{const s=t*tot,g=Math.max(0,s-su),e=Math.max(e1,e0-s/.115),k=Co(e),aa=a+tw*t+(g>0?S(g*F+ph)*A*2.2/Math.max(.1,R):0),q=g/Math.max(.02,L),f=U*g+P*q*q*q+Co(g*F+ph)*A*.7*Math.min(1,g*14);return V(S(aa)*(R*k+f),g>0?y1-g:hy+.085+S(e)*(R*.94),-Co(aa)*(R*1.035*k+f)+.014)};
const g=ciocca(c,t=>w*la*Math.pow(S(Math.min(1,t*2.6+.22)*1.5708),.7)*Math.pow(1-t,.62)+.0003,{n:nl,m:4,k:.30,piatta:1});if(!lunghi||L<.09)put('C_Head',g,m);else{const i=cl(Math.round((a-2.2)/((TAU-4.4)/2)),0,2),y0=hy+.02;put((x,y)=>y>y0?['C_Head','C_Head',0]:W[i](cl((y0-y)/(LU+.05))),g,m)}};
const alto=cap!=null?Math.min(.35,(cap-.085)/.115):1.05;
/* il grosso, dietro: tre strati di lunghezza diversa, orlo mai pari */
const n=Q[1];for(let i=0;i<n;i++){const s=(i+.5+(r()-.5)*.8)/n,l=i%3,a=lerp(raccolti?1.75:1.72,TAU-(raccolti?1.75:1.72),s),sp=1-ss(2.05,1.75,Math.min(a,TAU-a)),L=Math.max(.02,LU*(1-strati*l*.5)*(.86+r()*.26)*(1+lato*.35*S(a)*-1));una(a,Math.min(alto,.72-.22*l+r()*.2),lunghi?lerp(Math.min(.11,L),L,sp):L,.1205+RB+.0035*l+r()*.004,(.0165+r()*.007)*WB,LU>.2?15:11)}
/* sopra: ciocche che partono dalla vertigine e danno volume alla calotta */
const k=Q[2];for(let i=0;i<k;i++){const a=lerp(1.35,TAU-1.35,(i+.5+(r()-.5)*di)/k);una(a,Math.min(alto,1.0-r()*.35),(raccolti?.0:.012)+r()*.05*(1+di),.1225+RB*.4+r()*.006,.014+r()*.006,9)}
/* ai lati del viso: due ciocche che incorniciano, mai uguali */
if(!o.hx&&cap==null&&o.hair!='corto')for(const q of [-1,1])for(let j=0;j<2;j++){const L=(.12+r()*.12)*(j?.72:1)*(q*lato>0?1.18:.9),ph=r()*TAU,x=.113+.004*j,z=-.062+.022*j,A=on*.55,c=t=>V(q*(x-.012*(1-t)*(1-t)+U0(t)*pu*.35+S(t*L*fr*1.3+ph)*A*t),hy+.135-t*(L+.05),z+Co(t*L*fr*1.3+ph)*A*t-.004*S(t*3));put('C_Head',ciocca(c,t=>.0115*la*Math.pow(S(Math.min(1,t*3+.25)*1.5708),.7)*Math.pow(1-t,.6)+.0003,{n:12,m:4,k:.36,piatta:1}),m)}};
const U0=t=>t*t*t;
