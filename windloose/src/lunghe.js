// Le scene lunghe della storia: nessuna scelta, si guarda e basta. Arriva, si vede la suola dagli occhi di chi è piccolo, poi il numero intero, scritto per quella persona e quel momento.
// Nel copione: "== nome ; cast=lei[,chi guarda] ; mini=lunga ; apre=… ; chiude=… ; giro=n" con * prima, * colpi, * via, * fine (e prima2, colpi2, via2 se a farlo non può essere la sorella)
import {KM,mi,tonfo,smuove,stelle,calpesta} from './minuscolo.js';import {natura} from './indole.js';import {fila,scaletta,corpo} from './atti.js';import {scherza} from './gemella.js';
const PI=Math.PI,dice=q=>q?{say:[q.w,q.t],em:q.em}:{},dura=q=>q.t.length/13+1.1;
const GUARDA={c:['@idle_foldarms','unghie','@clapping','dito'],s:['@idle_foldarms','muscoli','@clapping','no'],a:['evviva','@clapping','conta','@cheer_two_arms'],g:['mento','@confused','spalle','no']};
export const lunga=s=>{const R={};let r=R.prima=[];for(const q of s.L){if(q.d){r=R[q.d]=[];continue}r.push(q)}
const suo=s.cast[0]!='bro'||scherza(),z=n=>R[!suo&&R[n+'2']?n+'2':n]||[],g=suo?s.cast[0]:s.cast[1],b=suo&&s.cast[0]!='bro'?s.cast[1]:null,S=[],I={},add=(n,o)=>{I[n]=S.length;S.push(o)};
let h=0;for(const c of s.id)h=h*31+c.charCodeAt(0)|0;const L=h&1?1:-1,n=natura(g),giro=+s.giro||1,A=scaletta(g,n,'provoca',giro,s.apre,s.chiude),B=scaletta(g,n,'spinge',giro,s.apre,s.chiude),D=z('colpi'),serve=D.reduce((t,q)=>t+dura(q)+.8,1.6);
/* tanti pezzi quanti ne servono per dire tutto, mai meno di diciotto secondi */
const testa=[A[0],A[1],A[2]],coda=A.slice(-2),altri=[B[1],A[3],B[2],B[3]].filter(q=>q&&!testa.includes(q)&&!coda.includes(q));let m;for(;;){m=fila(g,[...testa,...coda],.36);if(m.fine>=Math.max(18,serve)||!altri.length)break;testa.push(altri.shift())}
const P=z('prima'),io={at:[0,0],yaw:PI,k:KM,to:null,posa:'idle',via:0,su_:null},accanto=b?{[b]:{at:[-.85*L,-.55],yaw:.75*L,to:null,posa:'idle',via:1}}:{};
add('campo',{d:Math.max(3.4,P[0]?dura(P[0]):0),...dice(P[0]),act:{io:{...io,em:P[0]?.em||'deciso',posa:'ginocchio'},[g]:{at:[0,-.62],yaw:0,to:null,posa:'idle',via:1},...accanto},cam:mi([.30*L,.05,.38],[.20*L,.06,.28],[0,.06,0],[0,.075,0],{fov:44})});
/* eccola: sempre in piedi, da dov'è davvero, senza entrate */
P.slice(1).forEach((q,i)=>add('prima'+i,{d:Math.max(2.4,dura(q)),...dice(q),act:{[g]:{at:[0,-.62],yaw:0,to:'io',posa:'idle',via:0,walk:null},...(b?{[b]:{via:0,to:'io'}}:{}),io:{posa:'ferma',guarda:g,em:'paura'}},...(i?{}:{on:x=>{x.snd('vento');x.musica(.3)}}),cam:q.w=='io'?mi([.10*L,.085,-.24],[.08*L,.088,-.20],[0,.088,0],0,{fov:36}):{k:'cu',w:q.w,s:i%2?-.42:.42,d:1.3}}));
const X={b:mi([.27*L,.13,.40],[.21*L,.11,.35],[0,.045,0],[0,.035,0],{fov:50}),i:{k:'xy',a:[-1.95*L,1.34,2.2],b:[-1.75*L,1.3,2.0],la:[b?-.25*L:0,.98,-.15],fov:44},v:{k:'cu',w:g,s:.5*L,d:1.25},a:{k:'xy',a:[1.35*L,2.35,2.0],b:[1.15*L,2.25,1.8],la:[b?-.2*L:0,.80,-.1],fov:46},p:{k:'xy',a:[2.5*L,1.24,.45],b:[2.3*L,1.24,.75],la:[b?-.2*L:0,.96,-.15],fov:44}},rasente=mi([-.36*L,.09,.40],[-.30*L,.085,.34],[0,.05,.01],0,{fov:50});
/* due inquadrature per atto quando dura: prima lei, poi il piede */
const vie=[];m.A.forEach((q,i)=>{const d=q.a-q.t,c=X[q.cam]||X.i;if(d>4.2)vie.push([c,d*.55],[q.cam=='b'?X.i:i%2?X.b:rasente,d*.45]);else vie.push([c,d])});vie[vie.length-1][1]+=1;
const forza={c:1.35,s:1.1,a:1,g:.75}[n],U={...m,d:m.fine+.6,forza,u:n=='c'?'rabbia':'calmo',gesto:null,em:D[0]?.em,r:t=>{const q=m.in(t);return{...m.r(t)}}};
calpesta(add,g,mi,L,1,[0,0],'',U);const Z=S[I.schiaccia],T1=m.c[0][0];
Z.piede.r=t=>{const q=m.in(t),k=m.r(t),tg=t-q.t,o=typeof k=='number'?{r:k}:{...k};o.su=corpo(q.su,tg,BASE);o.mor=4+20*Math.min(1,tg/.7);return o};
Z.act={...Z.act,...(b?{[b]:{at:[-.85*L,-.55],yaw:.75*L,to:null,via:0,em:'risata',posa:(t,B_)=>{const G=GUARDA[natura(b)],i=t/4.4|0;return corpo(G[(i+giro)%4],t%4.4,B_)}}}:{})};
const su=Z.up;Z.on=(o=>x=>{o(x);x.nl=0;x.tl=T1+.7;x.na=-1;x.muta=1})(Z.on);Z.up=(t,x)=>{x.zitti=x.T+.1;su(t,x);if(x.piat&&t%7<1.8)stelle(x,[0,.05]);const i=m.A.indexOf(m.in(t));if(i!=x.na){x.na=i;if(m.A[i].em)x.A[g].em=m.A[i].em}if(t>x.tl&&x.nl<D.length){const q=D[x.nl++];x.dice(q.w,q.t,q.em,1);x.tl=t+dura(q)+.8}};
Z.giro=vie;Z.cam=vie[0][0];
/* se ne va, e lui resta lì */
const W=z('via');W.forEach((q,i)=>add('via'+i,{d:Math.max(2.8,dura(q)),...dice(q),orma:[0,0],act:i?{}:{[g]:{at:[.10*L,-.35],yaw:0,to:null,posa:'idle',em:q.em},...(b?{[b]:{posa:'idle',to:g}}:{})},cam:i%2?X.i:{k:'cu',w:q.w=='io'?g:q.w,s:-.45*L,d:1.35}}));
const lascia=S.findIndex((_,i)=>i==I.piatto);{const q=S[lascia];S.splice(lascia,1);for(const k in I)if(I[k]>lascia)I[k]--;I.piatto=S.length;q.act={...q.act,[g]:{at:[.45*L,.9],yaw:.12*L,walk:[1.1*L,7],sp:1.15,to:null,posa:'idle'},...(b?{[b]:{at:[-.7*L,.6],yaw:.05,walk:[.3*L,7],sp:1.12,to:null,posa:'idle'}}:{})};q.at=[...(q.at||[]),...[.3,.85,1.4].map((t,i)=>[t,x=>tonfo(x,[.6*L,1.3+i*.6],.6)])].sort((a,c)=>a[0]-c[0]);const f=z('fine')[0];Object.assign(q,{d:Math.max(3,f?dura(f):0),...dice(f)});S.push(q)}
const F=z('fine').slice(1);add('su',{d:Math.max(2.8,F[0]?dura(F[0]):0),...dice(F[0]),act:{io:{at:[0,0],yaw:0,em:F[0]?.em||'gioia',cresce:1,posa:'idle',to:null,guarda:null,su_:null,via:0},[g]:{via:1},...(b?{[b]:{via:1}}:{})},at:[[.15,x=>{x.snd('ali');const p=x.A.io.p.clone();p.y+=.1;x.fx.ring(p,'#8ff5e0',2.2,.7);x.fx.burst(p,'#c8fff0',26,3)}]],cam:{k:'xy',a:[.95,1.42,2.35],b:[.75,1.45,2.0],la:[-.05,1.28,0],lb:[-.05,1.32,0],fov:36}});
F.slice(1).forEach((q,i)=>add('fine'+i,{d:Math.max(2.2,dura(q)),...dice(q),cam:{k:'cu',w:'io',s:i%2?-.4:.4,d:1.2}}));S[S.length-1].fine=1;
return{mini:1,lunga:1,cast:{io,[g]:{at:[0,-.62],yaw:0,to:null},...accanto},shots:S,I,durata:S.reduce((t,q)=>t+q.d,0),salta:()=>null}};
const BASE={ra:[.12,0,-1.18],la:[.12,0,1.18],rf:[0,.25,0],lf:[0,-.25,0]};
