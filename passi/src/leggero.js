// Tutto quello che tiene fluido il gioco: la citta' si prepara di nascosto mentre si e' in casa, le ombre disegnano solo cio' che serve, la qualita' segue il telefono
import {T,V,PHONE,PI} from './base.js';import {AMB} from './materia.js';
/** gradini della qualita': dal piu' ricco al piu' leggero. lato: misura dell'immagine, erba, om: ogni quanti fotogrammi l'ombra vicina, lon: quella lontana, gente, vic: persone intere accanto, ao */
export const LIV=PHONE?[{lato:1,erba:.8,om:1,lon:6,gente:1,vic:3},{lato:1,erba:.6,om:2,lon:8,gente:1,vic:3},{lato:.86,erba:.45,om:2,lon:10,gente:.8,vic:2},{lato:.74,erba:.32,om:2,lon:12,gente:.6,vic:2},{lato:.64,erba:.2,om:3,lon:16,gente:.42,vic:1}]
:[{lato:1,erba:1,om:1,lon:4,gente:1,vic:6},{lato:1,erba:.75,om:1,lon:6,gente:1,vic:5},{lato:.9,erba:.55,om:2,lon:8,gente:.8,vic:4},{lato:.8,erba:.4,om:2,lon:10,gente:.6,vic:3},{lato:.7,erba:.25,om:3,lon:12,gente:.42,vic:2}];
/** misura il ritmo a finestre brevi e sale o scende un gradino; casa e fuori hanno ciascuno il loro */
export class Ritmo{constructor(G,GRA){this.G=G;this.GRA=GRA;this.m={};this.k='d';this.st=this.di('d');this.zero()}
di(k){return this.m[k]??={ris:PHONE?(k=='f'?.64:.7):.9,liv:PHONE&&k=='f'?1:0,tetto:99999,su:0}}
zero(){this.t=0;this.n=0;this.q=0;this.salta=20}
/* passando da dentro a fuori si riprende da dove si era */
posto(k){if(k==this.k)return;this.k=k;this.st=this.di(k);this.zero();this.applica()}
get l(){return LIV[this.st.liv]}
applica(){const G=this.G,m=G.mondo;G.ris=this.st.ris;G.misura();if(m){m.fo.fat=this.l.gente;m.prato.m.geometry.instanceCount=Math.round(m.prato.N*this.l.erba)}}
passo(ms){if(ms>400){this.zero();return}if(this.salta-->0)return;this.t+=ms;this.n++;this.q+=ms*ms;if(this.t<700||this.n<8)return;const a=this.t/this.n,sd=Math.sqrt(Math.max(0,this.q/this.n-a*a)),s=this.st,Q=this.GRA[this.G.S?.opt?.gra]||this.GRA.cons;this.t=this.n=this.q=0;
/* risparmio energetico: il telefono disegna 30 volte al secondo qualunque cosa si faccia, allora non serve togliere qualita' */if(Math.abs(a-33.35)<.7&&sd<2.6){if(++this.fissi>=4&&!this.trenta){this.trenta=1;s.liv=this.prima?.liv??s.liv;s.ris=this.prima?.ris??s.ris;this.applica();return}}else{this.fissi=0;if(a<30)this.trenta=0}
const giu=this.trenta?37:19.4,su=this.trenta?34.2:17.4,v=s.ris*100+(9-s.liv)*1000,r0=s.ris,l0=s.liv;if(a>giu&&s.pre&&s.dopo-->0){/* l'ultimo passo in su era di troppo: si torna li' e ci si resta */s.tetto=v;s.att=0;s.su=0;s.ris=s.pre.ris;s.liv=s.pre.liv;s.pre=null}else if(a>giu){s.pre=null;this.prima??={ris:s.ris,liv:s.liv};s.tetto=Math.min(s.tetto,v);s.su=0;const f=a/giu;if(s.ris>Q.min+.005){s.ris=Math.max(Q.min,s.ris-(f>1.6?.16:f>1.25?.1:.05));if(f>1.5&&s.liv<LIV.length-1)s.liv++}else if(s.liv<LIV.length-1)s.liv+=f>1.9&&s.liv<LIV.length-2?2:1}
else if(a<su&&++s.su>=5){s.su=0;let R=s.ris,L=s.liv;if(L>0)L--;else R=Math.min(Q.max,R+.05);/* dove ha gia' rallentato non ci riprova subito */if(R*100+(9-L)*1000<s.tetto-.5){if(R!=s.ris||L!=s.liv){s.pre={ris:s.ris,liv:s.liv};s.dopo=4}s.ris=R;s.liv=L}else if((s.att=(s.att||0)+1)>24){s.att=0;s.tetto=99999}}
s.ris=Math.min(Q.max,Math.max(Q.min,s.ris));if(s.ris!=r0||s.liv!=l0){this.salta=10;this.applica()}}}
Ritmo.prototype.fissi=0;
/* --- ombre: due mappe. In quella vicina entra cio' che sta entro 45 metri, in quella lontana solo palazzi e alberi */
const lont=c=>c.right>100;
/** oggetti piccoli (persone, arredi): niente ombra lontana. n: quante copie sono vicine, le copie sono in ordine di distanza */
export function ombraVicina(m,copie){if(m.isInstancedMesh){m.onBeforeShadow=(r,o,c,s)=>{o._n=o.count;o.count=lont(s)?0:Math.min(o.count,copie?copie():o.count)};m.onAfterShadow=(r,o)=>{o.count=o._n}}else{m.onBeforeShadow=(r,o,c,s,g)=>{if(lont(s)){g._d=g.drawRange.count;g.drawRange.count=0}};m.onAfterShadow=(r,o,c,s,g)=>{if(g._d!==undefined){g.drawRange.count=g._d;g._d=undefined}}}}
/** alberi: vicino solo quelli vicini, lontano tutti */
export function ombraAlbero(m,copie){m.onBeforeShadow=(r,o,c,s)=>{o._n=o.count;if(!lont(s))o.count=Math.min(o.count,copie())};m.onAfterShadow=(r,o)=>{o.count=o._n}}
export const ombraPersona=P=>P.root.traverse(m=>{if(m.isMesh&&m.castShadow&&!m._ov){m._ov=1;ombraVicina(m)}});
/* --- preparare il mondo prima di uscire */
const attimo=()=>new Promise(r=>document.hidden?setTimeout(r,16):requestAnimationFrame(()=>r()));
/** shader, immagini e forme della citta' arrivano alla scheda grafica un poco per volta, mentre si e' ancora in casa. pr(0..1) */
export async function scalda(G,pr=()=>{}){const r=G.r,M=G.mondo,s=M.s,cam=new T.PerspectiveCamera(52,2,.12,4500),porta=V(-395.1,.12,405.7),respira=async()=>{await attimo();/* se si sta gia' giocando si va piu' piano */if(!['titolo'].includes(G.modo)&&!G.fretta)await attimo()};
/* il mondo crede per un attimo che siamo sulla porta */const finto=f=>{if(G.luogo==M)return;const p=G.io.pos.clone(),c=G.cam.position.clone(),sc=G.sc;G.io.pos.copy(porta);G.cam.position.set(-395.1,1.8,403);G.sc=1;M.muto=1;try{f()}finally{G.io.pos.copy(p);G.cam.position.copy(c);G.sc=sc;M.muto=0}};
cam.position.set(-395.1,1.8,403);cam.lookAt(-395,1.4,415);cam.updateMatrixWorld();cam.updateProjectionMatrix();
finto(()=>{M.luce(0,1);M.pa.primo=0});for(let i=0;i<26;i++){finto(()=>M.passo(.05));pr(.02+i*.004);await respira()}
/* shader: uno per volta, nel formato giusto, e li si aspetta senza fermare niente */const pezzi=[],vis=new Set();s.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine)pezzi.push(m)});G.io.root.traverse(m=>{if(m.isMesh)pezzi.push(m)});for(const m of pezzi)for(const k of[].concat(m.material))vis.add(k);
const visti=new Set();let t=performance.now(),i=0;for(const m of pezzi){i++;const c=[].concat(m.material).map(k=>k.uuid).join()+m.receiveShadow+!!m.isInstancedMesh+!!m.isSkinnedMesh+!!m.instanceColor;if(visti.has(c))continue;visti.add(c);const rt=r.getRenderTarget();r.setRenderTarget(G.P.S);try{r.compile(m,cam,s)}catch{}r.setRenderTarget(rt);if(performance.now()-t>(G.fretta?24:7)){pr(.12+.28*i/pezzi.length);await respira();t=performance.now()}}
for(let k=0;k<500&&r.info.programs.some(p=>!p.isReady());k++){pr(.40+Math.min(.12,k*.001));await respira()}
/* immagini */const im=new Set();for(const k of vis){const u=r.properties?.get(k)?.uniforms;for(const v of[...Object.values(k),...Object.values(u||{}).map(q=>q?.value)])if(v?.isTexture&&!v.isRenderTargetTexture&&(v.image?.complete!==false)&&v.image)im.add(v)}i=0;for(const x of im){try{r.initTexture(x)}catch{}i++;if(performance.now()-t>(G.fretta?24:6)){pr(.52+.12*i/im.size);await respira();t=performance.now()}}
/* forme e ombre: si disegnano a gruppi in un'immagine minuscola che nessuno vede */const rt=new T.WebGLRenderTarget(16,8,{type:T.HalfFloatType}),B=31,L=[];s.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine)L.push(m)});cam.layers.set(B);const luci=[];s.traverse(l=>{if(l.isLight)luci.push(l)});
for(let a=0;a<L.length;){if(G.luogo==M)break;const n=G.fretta?16:4,D=L.slice(a,a+n).filter(m=>m.parent),st=D.map(m=>[m.visible,m.frustumCulled]);D.forEach(m=>{m.visible=true;m.frustumCulled=false;m.layers.enable(B)});luci.forEach(l=>l.layers.enable(B));for(const l of M.L)l.shadow.needsUpdate=true;const v0=r.getRenderTarget(),ac=r.info.autoReset;r.setRenderTarget(rt);const ab=AMB.on.value;AMB.on.value=0;try{r.render(s,cam)}catch(e){console.warn(e)}AMB.on.value=ab;r.setRenderTarget(v0);r.info.autoReset=ac;D.forEach((m,q)=>{[m.visible,m.frustumCulled]=st[q];m.layers.disable(B)});luci.forEach(l=>l.layers.disable(B));a+=n;pr(.64+.36*Math.min(1,a/L.length));await respira()}
rt.dispose();G.caldo=1;pr(1)}
