// Regia automatica: da una scena del copione (battute e direttive) alle inquadrature di regia.js
import {lunga} from './lunghe.js';import {FILM} from './film.js';import {minuscola} from './minuscolo.js';
const A=Math.atan2,PI=Math.PI;
const POSE={serio:['idle','cross','talk'],deciso:['pugno','talk'],colpa:['giu'],triste:['giu','petto'],pianto:['petto','giu'],paura:['ferma','petto'],choc:['ferma','idle'],entusiasta:['talk','esulta'],gioia:['talk','fianchi'],risata:['fianchi','talk'],ironico:['fianchi','cross'],curioso:['think','talk'],pensa:['think'],dubbio:['cross','think'],dolce:['petto','talk','idle'],nostalgia:['su'],meraviglia:['su','petto'],grido:['pugno'],rabbia:['pugno'],sforzo:['pugno'],sorriso:['idle','talk'],sollievo:['petto']};
const FORTI=new Set(['pianto','choc','paura','grido','rabbia','colpa']);
export const CIELI={notte:{h:23.4,c:.4,a:1,w:1.4},sera:{h:19.2,c:.5,w:1.2},alba:{h:6.8,c:.35,w:1.2},buio:{h:22.4,c:1,d:.45,l:.6,w:2.6}};
const POSTI=[[],[[-.1,-.9]],[[.88,-.75],[-.95,-.6]],[[.05,-1.25],[1.45,-.25],[-1.45,-.15]],[[.55,-1.3],[1.6,-.1],[-1.6,0],[-.65,-1.35]]];
const CN={custode:[0,-8,7],gelido:[0,-8,7],abissale:[0,-8,7],alfiere:[1.9,-3.2,3],sentinella:[1.8,-2.8,2.3],guscio:[1.5,-2.2,1.1]};
export const monta=(s,seme=0)=>{let h=seme*7+3;const caso=n=>(h=(h*1103515245+12345)&0x7fffffff,(h>>8)%n);
const altri=s.cast||[],P={io:altri.length?[0,1.05]:[0,.6]},cast={io:{at:P.io,yaw:PI,to:altri[0]||null}},sosp=s.id=='legato'?'bro':null;altri.forEach((k,i)=>{P[k]=sosp==k?[0,-4]:POSTI[Math.min(4,altri.length)][i];cast[k]=sosp==k?{su:[0,1.5,-4],yaw:0,posa:'sospeso',to:'io',em:'triste'}:{at:P[k],yaw:A(P.io[0]-P[k][0],P.io[1]-P[k][1]),to:'io'}});if(sosp)cast.io.at=P.io=[0,1.6];
const mira=(a,b)=>A(P[b][0]-P[a][0],P[b][1]-P[a][1]);
// chi sta fra l'obiettivo e il volto?
const libera=(c,w)=>{const [wx,wz]=P[w];for(const k in P){if(k==w||c.o==k)continue;const [x,z]=P[k],dx=wx-c.p[0],dz=wz-c.p[1],l=dx*dx+dz*dz,t=Math.max(0,Math.min(1,((x-c.p[0])*dx+(z-c.p[1])*dz)/l));if(Math.hypot(c.p[0]+dx*t-x,c.p[1]+dz*t-z)<.42)return 0}return 1};
const CU=(w,yaw,a,d,sp)=>({p:[P[w][0]+Math.sin(yaw+a)*d*1.35,P[w][1]+Math.cos(yaw+a)*d*1.35],cam:{k:'cu',w,s:a,d,spinta:sp}});
const OS=(w,o,q)=>{const l=Math.hypot(P[w][0]-P[o][0],P[w][1]-P[o][1]),dx=(P[w][0]-P[o][0])/l,dz=(P[w][1]-P[o][1])/l;return{o,p:[P[o][0]-dx*.77-dz*.46*q,P[o][1]-dz*.77+dx*.46*q],cam:{k:'os',w,o,s:q}}};
const shots=[],f=s.foe,GR=/^(custode|gelido|abissale)$/.test(f),fc=f&&(GR?[0,-8]:CN[f].slice(0,2)),fh=f&&CN[f][2];let ex=[],sky=null,su=null,ult=null,pre='',luce=0,base=0;
const attr=o=>{const at=[...ex,...(o.at||[])];ex=[];const r={...o};if(at.length)r.at=at.sort((a,b)=>a[0]-b[0]);if(sky){r.sky=sky;sky=null}if(base){if(!('base' in r)){r.base=null;base=0}}if(f){const n=luce;r.up=(t,x)=>{const q=x.F[0];if(!q)return;q.st='stun';q.anim(.016,x.T);if(n){q.R.u.fl.value=Math.min(1.2,t*1.1);if(n>1&&t>1.2)q.g.scale.setScalar(q.s0*Math.max(.001,1-(t-1.2)*1.2))}};if(luce==1)luce=2}shots.push(r);return r};
const LARGHE=[()=>['xy',[3.1,1.9,3.4],[2.4,1.6,3],[0,1.15,-.2]],()=>['xy',[-3,.7,2.9],[-2.5,1.05,2.6],[0,1.25,-.3]],()=>['xy',[-.6,1.7,4.3],[-.3,1.6,3.6],[0,1.2,-.4]],()=>['xy',[2.8,.55,-2.6],[2.4,.9,-2.3],[0,1.25,.4]]];
const largo=(d=2.4,o={})=>{const [k,a,b,la]=LARGHE[caso(4)]();return attr({d,cam:{k,a,b,la,lb:la,fov:40},...o})};
// apertura
const L=s.L,titolo=L.find(q=>q.d=='titolo');let i0=0;while(L[i0]?.d=='cielo'||L[i0]?.d=='buio'){sky=CIELI[L[i0].d=='buio'?'buio':L[i0].a];i0++}
const ini=['largo','gru','vista','gusci'].includes(L[i0]?.d);if(!ini)largo(2.2);
if(f&&!GR)attr({d:2.2,cam:{k:'xy',a:[fc[0]+1.9,.8,fc[1]+fh*1.1+1.6],b:[fc[0]+1.4,1.05,fc[1]+fh*1.1+1.1],la:[fc[0],fh*.55,fc[1]],lb:[fc[0],fh*.62,fc[1]],fov:42}});
let di='io';
for(let i=i0;i<L.length;i++){const q=L[i];if(q.d){const a=q.a.split(' ');
if(q.d=='cielo')sky=CIELI[a[0]];else if(q.d=='buio')sky=CIELI.buio;
else if(q.d=='largo')largo(2.6);
else if(q.d=='gru')attr({d:3.4,cam:{k:'xy',a:[4.5,6.5,7.5],b:[2.6,1.8,3.6],la:[0,1.6,-1],lb:[0,1.2,-.2],fov:44}});
else if(q.d=='gusci')attr({d:2.1,cam:{k:'xy',a:[1.7,.35,-1.1],b:[1.35,.5,-.8],la:[.4,.5,.2],lb:[.4,.9,.4],fov:36},on:x=>x.gusci([[.55,-.25],[.2,-.5],[.95,-.35]])});
else if(q.d=='vista'){const [x,y,z]=a[0].split(',').map(Number);base=0;attr({d:3.4,base:[x,z],vista:y});base=1}
else if(q.d=='scossa')ex.push([.05,x=>{x.shake(1.1);x.snd('rottura')}],[.5,x=>x.shake(.7)]);
else if(q.d=='luce'){luce=1;ex.push([.1,x=>{const p=x.L(...(fc?[fc[0],.2,fc[1]]:[0,.2,0]));x.snd('premio');x.fx.ring(p,'#fff0c8',7,1.6,.25);x.fx.motes(p,2.2,2.6,'#ffe9b0',70,2);x.fx.beam(p,p.clone().setY(p.y+26),'#ffe9b8',.45,2.6)}])}
else if(q.d=='tace'){const w=a[0],alt=di!=w?di:Object.keys(P).find(k=>k!=w);if(alt)P[alt]&&0;attr({d:1.9,act:{[w]:{em:a[1],posa:sosp==w?'sospeso':FORTI.has(a[1])?(POSE[a[1]]||['idle'])[0]:'idle'}},cam:CU(w,alt&&P[alt]?mira(w,alt):cast[w].yaw,caso(2)?.38:-.38,1.02,.2).cam})}
continue}
if(q.w=='narra'){attr({say:['narra',q.t],cam:f?{k:'xy',a:GR?[-3,1.6,4]:[fc[0]+2.4,1.1,fc[1]+fh*.8+1.6],b:GR?[-2,1.8,1.5]:[fc[0]+1.9,1.3,fc[1]+fh*.8+1],la:[fc[0],fh*.6,fc[1]],lb:[fc[0],fh*.68,fc[1]],fov:44}:{k:'xy',a:[3,2.2,5],b:[5,5.5,9],la:[0,1.4,0],lb:[0,2.6,-2],fov:44}});continue}
// a chi parla: l'ultimo che ha parlato, o il prossimo
const w=q.w;if(!P[w]){P[w]=[-1.9,.9];cast[w]={at:P[w],yaw:A(1.9,.2),to:'io'}}let to=di!=w?di:null;to??=L.slice(i+1).find(k=>k.t&&k.w!=w&&P[k.w])?.w;to??=w=='io'?altri[0]:'io';const yaw=to&&P[to]?mira(w,to):cast[w].yaw,forte=FORTI.has(q.em),act={};
const po=sosp==w?'sospeso':(POSE[q.em]||['idle','talk'])[caso((POSE[q.em]||[0,0]).length)];act[w]={posa:po,to:to||null,...(sosp==w?{}:{yaw})};for(const k in P)if(k!=w)act[k]={to:w,posa:sosp==k?'sospeso':'idle'};
const sg=caso(2)?1:-1,op=[];const stesso=pre==w;
if(forte)op.push(CU(w,yaw,.34*sg,1,.22),CU(w,yaw,-.34*sg,1,.22),CU(w,yaw,.62*sg,1.1,.16));
else if(!stesso&&to&&P[to]&&caso(5)<3)op.push(OS(w,to,sg),OS(w,to,-sg));
op.push(CU(w,yaw,.45*sg,1.25,.1),CU(w,yaw,-.45*sg,1.3,.1),CU(w,yaw,.75*sg,1.35,.1),CU(w,yaw,-.75*sg,1.35,.1),CU(w,yaw,.1,1.1,.1));
const c=op.find(c=>libera(c,w))||op[op.length-1];const n=shots.filter(s=>s.say).length;
if(!forte&&n%6==4&&altri.length&&!sosp)largo(0,{d:0,say:[w,q.t],em:q.em,act});else attr({say:[w,q.t],em:q.em,act,cam:c.cam});
pre=w;di=w}
if(titolo){const [a,b]=titolo.a.split('|').map(s=>s.trim());attr({d:5.2,cam:{k:'xy',a:[2.4,1.7,4.4],b:[6.5,10,17],la:[0,1.3,0],lb:[0,5,-6],fov:46},at:[[.7,x=>{x.titolo(a,b);x.snd('campana')}]]})}
const film={cast,shots,foes:f?[[f,fc[0],fc[1],A(P.io[0]-fc[0],P.io[1]-fc[1])]]:[]};if(L.some(q=>q.d=='fogli'))film.fogli=1;
if(sosp)shots[0].on=x=>{x.fx.vortex(x.L(0,0,-4),'#8ff5e0',2.2,14,40,1.3);x.fx.beam(x.L(0,0,-4),x.L(0,26,-4),'#bfefff',.5,45)};return film};
/** la scena pronta per il regista; le vedute guardano un luogo vero dell'isola dal lato della scena */
export const filmDi=(s,seme,base)=>{if(FILM[s.id])return FILM[s.id];if(s.mini=='lunga')return lunga(s);if(s.mini)return minuscola(s);const F=monta(s,seme);F.auto=1;for(const q of F.shots)if(q.vista!=null){const [x,z]=q.base,y=q.vista;let dx=base[0]-x,dz=base[1]-z;const l=Math.hypot(dx,dz)||1;if(l<6){dx=.7;dz=.7}else{dx/=l;dz/=l}const D=Math.max(26,y*1.7);q.cam={k:'xy',a:[dx*D-dz*5,y*.8+3,dz*D+dx*5],b:[dx*D*.8+dz*3,y*.7+2,dz*D*.8-dx*3],la:[0,y*.45,0],lb:[0,y*.6,0],fov:46}}return F};
