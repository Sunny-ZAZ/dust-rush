import * as T from 'three';
// Quando si gioca con il gemello, la gemella non gliene lascia passare una: scherzi fra fratelli, leggeri e senza male.
import {cl,ss} from './kit.js';import {suolo} from './world.js';import {occhi} from './minuscolo.js';import {GIOCA,LITI} from './passanti.js';
const PI=Math.PI,KM=.06,B='bro';
/* chi ha perso: lei c'è solo se si gioca con lui e la storia non l'ha portata lontano */
export const scherza=()=>GIOCA.trav=='lui'&&!!GIOCA.vicina?.();
const piatto=k=>({at:[0,0],k,to:null,su_:{terra:1},yaw:PI,via:0,em:'choc',posa:'piatto',guarda:null,w:null});
const D=(n,i)=>{const q=LITI[n][i];return{say:[q[0],q[2]],em:q[1]}};
const mi=(a,b,la,lb,o={})=>({k:'mi',a,b,la,lb:lb||la,...o}),xy=(a,b,la,lb,o={})=>({k:'xy',a,b,la,lb:lb||la,...o});
const pof=(x,f=.5)=>{x.shake(.16*f);x.snd('tonfo');const p=x.L(0,.05,0);for(let i=0;i<14;i++){const a=i*2.4;x.fx.p(p.x+Math.sin(a)*.3,p.y,p.z+Math.cos(a)*.3,Math.sin(a)*1.2*f,.4*f,Math.cos(a)*1.2*f,'#c8b993',.05,.6,1.2,3)}};
/* tocchi leggeri col piede sul fratellino minuscolo: T sono gli istanti in cui il piede si posa */
const tocchi=T=>({w:B,p:[0,0],r:t=>.013+.24*Math.min(1,...T.map(q=>t<q?ss(q-.02,q-.55,t)||cl((q-t)/.45)**2:cl((t-q-.22)/.40)**2))}),
suoni=T=>T.map(q=>[q,x=>{x.snd('passo');x.shake(.07);x.fx.burst(x.L(0,.03,0),'#ffe9a8',8,.7)}]);
/* il suo viso, visto da sopra e di lato */const viso=xy([1.15,1.10,-.62],[1.0,1.02,-.55],[-.05,-.02,-.36],0,{fov:38});
/* si comincia sempre dai suoi occhi: la scarpa che arriva, poi il buio */const prima=add=>add(occhi(B,[0,0],1,{act:{io:{at:[0,0],k:KM,to:null,via:1,su_:null},[B]:{at:[0,-.5],yaw:0,to:null,posa:'idle',via:0,ali:0}}})),
/* e dal cielo: lei che gli piomba addosso a braccia tese, vista da terra */tuffo=(o={})=>({d:1.25,act:{io:{at:[0,0],to:null,via:1,su_:null},[B]:{su:[0,7.5,2.6],verso:[0,.95,.75],yaw:PI,to:null,posa:'picchiata',via:0,ali:0,ombra:0,em:'choc',w:null}},on:x=>x.snd('vento'),at:[[1.12,x=>x.buio(1)]],cam:{k:'xy',a:[0,.30,-.45],b:[0,.28,-.45],la:[0,5.4,2.2],lb:[0,1.9,1.0],fov:62,suolo:0},...o});
const lato=(s=1)=>mi([.50*s,.085,.30],[.44*s,.080,.27],[0,.065,0],0,{fov:50}),alto=mi([.05,.25,-.15],[.03,.20,-.11],[0,0,.005],0,{fov:46}),
lei=(o={})=>({at:[0,-.5],yaw:0,to:null,posa:'idle',via:0,w:null,...o}),
/* lui a grandezza naturale, piatto come un tappeto, e lei in piedi sopra */
sopra=(o={})=>({su:[0,.13,.05],yaw:0,to:null,posa:'fianchi',ali:0,via:0,w:null,em:'gioia',...o});
const salti=(per,h)=>(t,x)=>{const k=Math.abs(Math.sin(PI*t/per));x.A[B].p.y=x.L(0,.13+h*k,0).y;const n=Math.floor(t/per);if(n!=x.nS){x.nS=n;if(n)pof(x,.35)}};
/** piccoli: lui è minuscolo e lei lo stuzzica col piede */
export const PICCOLI=[
add=>{prima(add);add({d:2.6,...D('boop',0),act:{io:piatto(KM),[B]:lei()},orma:[0,0],piede:tocchi([1.0,1.75]),at:suoni([1.0,1.75]),cam:lato(1)});add({d:1.9,...D('boop',1),act:{io:piatto(KM)},orma:[0,0],cam:alto})},
add=>{prima(add);add({d:2.4,...D('dove',0),act:{io:piatto(KM),[B]:lei({at:[.1,-1.0],posa:'think'})},cam:xy([1.6,1.45,.9],[1.4,1.4,.8],[.05,1.0,-.75],0,{fov:40})});add({d:2.4,...D('dove',1),act:{[B]:lei()},orma:[0,0],piede:tocchi([1.1]),at:suoni([1.1]),cam:lato(-1)});add({d:1.9,...D('dove',2),act:{io:piatto(KM)},orma:[0,0],cam:alto})},
add=>{const T=[.6,1.25,1.9];prima(add);add({d:2.9,...D('conta',0),act:{io:piatto(KM),[B]:lei()},orma:[0,0],piede:tocchi(T),at:suoni(T),cam:mi([-.42,.12,.40],[-.36,.10,.36],[0,.07,0],0,{fov:52})});add({d:1.9,...D('conta',1),act:{io:piatto(KM)},orma:[0,0],cam:alto})},
add=>{prima(add);add({d:3,...D('casa',0),act:{io:piatto(KM),[B]:lei()},orma:[0,0],piede:{w:B,p:[0,0],r:t=>.013+.16*(1-ss(.2,.9,t))+.02*Math.max(0,Math.sin((t-1)*9))*(t>1?1:0)+.2*ss(2.4,2.9,t)},at:suoni([.9,1.4,2.1]),cam:lato(1)});add({d:1.9,...D('casa',1),act:{io:piatto(KM)},orma:[0,0],cam:alto})}];
/** grandi: lui è a terra per la stanchezza, e lei ne approfitta */
export const GRANDI=[
add=>{prima(add);add({d:2.8,...D('vince',0),act:{io:piatto(1),[B]:sopra()},at:[[.05,x=>pof(x)]],cam:xy([2.3,1.35,2.6],[2.0,1.3,2.3],[0,.72,0],0,{fov:46})});add({d:2,...D('vince',1),act:{io:piatto(1)},cam:viso})},
add=>{prima(add);add({d:3.1,...D('tappeto',0),act:{io:piatto(1),[B]:{at:[0,-2.2],yaw:0,walk:[0,2],sp:1.5,to:null,posa:'idle',via:0,em:'gioia'}},up:(t,x)=>{const a=x.A[B],p=x.L(0,0,0),d=Math.hypot(a.p.x-p.x,a.p.z-p.z);a.h.root.position.y+=.12*(1-ss(.85,1.15,d))},at:[[1.0,x=>pof(x,.3)],[1.5,x=>pof(x,.3)]],cam:xy([3.1,1.4,1.2],[2.9,1.3,1.4],[0,.8,-.1],[0,.8,.5],{fov:44})});add({d:2,...D('tappeto',1),act:{io:piatto(1),[B]:{posa:'idle',to:'io'}},cam:viso})},
add=>{prima(add);add({d:3.2,...D('salta',0),act:{io:piatto(1),[B]:sopra({posa:'idle'})},on:x=>{x.nS=0},up:salti(.62,.42),cam:xy([2.5,1.3,2.7],[2.2,1.25,2.5],[0,.80,0],0,{fov:52})});add({d:2,...D('salta',1),act:{io:piatto(1),[B]:sopra()},cam:viso})},
add=>{add(tuffo());add({d:.7,act:{io:piatto(1),[B]:{su:[0,5,0],verso:[0,.13,.05],yaw:0,to:null,posa:'cade',via:0,ali:0,w:null}},cam:xy([2.6,1.1,3],[2.6,1.1,3],[0,1.4,0],[0,.9,0],{fov:52}),on:x=>x.snd('vento')});add({d:2.4,...D('cade',0),act:{[B]:sopra({posa:'fianchi'})},on:x=>pof(x,1),cam:xy([2.2,1.35,2.5],[2.0,1.3,2.3],[0,.72,0],0,{fov:46})});add({d:2,...D('cade',1),act:{io:piatto(1)},cam:viso})}];
/** dopo una battaglia persa: ogni volta uno scherzo diverso, a giro fra tutti */
export const dopoSconfitta=n=>{const T=[GRANDI[0],PICCOLI[0],GRANDI[1],PICCOLI[1],GRANDI[2],PICCOLI[2],GRANDI[3],PICCOLI[3]],S=[],i=n%T.length;T[i](o=>S.push(o));S[S.length-1].fine=1;return{mini:i%2,scherzo:i,cast:{io:{...piatto(i%2?KM:1)},[B]:lei()},shots:S,I:{}}};
/** nelle scene da minuscoli: prima di «Riprova» arriva lei, ogni volta con uno scherzo diverso */
export const conSorella=(F,conta)=>{if(F.sor||!F.I||!scherza())return F;const S=F.shots,R=Object.keys(F.I).filter(k=>S[F.I[k]]?.nero&&S[F.I[k]].scelta?.[0]?.[0]=='Riprova');if(!R.length)return F;F.sor=1;F.cast={...F.cast};F.cast[B]??={at:[0,-30],yaw:0,to:null,via:1};const n0=S.length,da=[];
for(const nome of new Set(R.map(k=>F.I[k]))){const r=R.find(k=>F.I[k]==nome),va=PICCOLI.map((f,i)=>{const k='sch'+nome+'_'+i,p=S.length;f(o=>{da[S.length]=nome;S.push(o)});F.I[k]=p;const pr=S[p],on=pr.on;pr.on=x=>{if(!x.nasc){x.nasc=[];for(const w in x.A)if(w!='io'){x.nasc.push([x.A[w],w==B&&F.cast[B].at[1]==-30?1:x.A[w].via]);if(w!=B)x.A[w].via=1}}on?.(x)};S[S.length-1].poi=r;return k});
const pesca=()=>va[conta()%va.length],q=S[nome-1];if(q&&!q.poi&&!q.scelta&&!q.fine)q.poi=pesca;for(let i=0;i<n0;i++)if(typeof S[i].poi=='string'&&F.I[S[i].poi]==nome)S[i].poi=pesca;
const s=S[nome],on=s.on;s.on=x=>{for(const [a,v] of x.nasc||[])a.via=v;x.nasc=null;on?.(x)}}
const salta=F.salta;F.salta=i=>i>=n0?da[i]:salta?.(i);return F};
/** prologo: lei atterra sul morbido. Il morbido è lui */
export const ATTERRA=[
{se:scherza,...tuffo()},
{se:scherza,d:.75,act:{bro:{su:[0,6,0],verso:[0,.13,.05],yaw:0,to:null,posa:'cade',ali:0,ombra:0}},cam:xy([2.6,.9,3.1],[2.6,.9,3.1],[0,1.7,0],[0,.8,0],{fov:52}),on:x=>x.snd('vento')},
{se:scherza,d:2.6,...D('atterra',0),act:{io:piatto(1),bro:sopra({posa:'ginocchio'})},on:x=>pof(x,1.1),at:[[1.1,x=>{x.A.bro.posa='fianchi'}]],cam:xy([2.2,1.35,2.5],[2.0,1.3,2.3],[0,.72,0],0,{fov:46})},
{se:scherza,d:2,...D('atterra',1),act:{io:piatto(1)},cam:viso},
{se:scherza,d:2.9,...D('atterra',2),act:{bro:sopra({posa:'idle'})},on:x=>{x.nS=0},up:salti(.62,.30),cam:xy([-2.3,1.3,2.5],[-2.1,1.25,2.3],[0,.78,0],0,{fov:50})},
{se:scherza,d:1.4,act:{io:{su_:null,at:[0,0],yaw:PI,posa:'giace',em:'ironico',k:1},bro:{at:[-1.0,-1.3],yaw:.6,to:'io',posa:'idle',em:'risata'}},on:x=>x.snd('tesoro'),cam:xy([1.4,1.2,2.4],[1.2,1.15,2.2],[-.4,.7,-.5],0,{fov:42})}];

/** sulla panchina: lei si siede anche se ci sei tu. Gli altri, se vedono un posto occupato, tirano dritto */
/** sedersi davvero: piedi fermi a terra, il busto si piega per tenere l'equilibrio, il bacino va indietro e poi giù, l'ultimo tratto è in caduta;
le assi cedono e la rimandano su, il busto oscilla e si raddrizza. Ritorna di quanto cede il legno */
const siediti=(x,t,ox=0,T0=1.05)=>{const a=x.A[B],z0=.52,h=a.h.suY||.142;if(!a.pianta){const o=[-.085,.085].map((u,i)=>{const p=x.L(ox+u,0,z0-.02+(i?.05:0));p.y=suolo(p.x,p.z)+h;return p});a.pianta=o}
const k=cl((t-.10)/(T0-.10),0,1),dietro=ss(0,.86,k),giu=.62*Math.pow(ss(.12,1,k),1.35)+.38*Math.pow(k,3.6),q=t-T0,c=q<0?0:.022+.036*Math.exp(-4.6*q)*Math.cos(q*14.5),su=q>0?.030*Math.exp(-5.5*q)*Math.max(0,Math.sin(q*14.5-.9)):0;
const p=x.L(ox+.006*Math.sin(t*1.9),-.367*giu-(c>0?c-.022:0)+su,z0-.02-(z0)*dietro);a.p.copy(p);
/* baricentro sopra i piedi: più il bacino è indietro, più il busto va avanti; toccato il sedile torna su e passa un po' oltre */
a.inc=q<0?.86*Math.sin(Math.PI*.5*ss(0,.72,k))*(1-.10*ss(.8,1,k)):.774*Math.exp(-4.4*q)*Math.cos(q*5.6)+.03*(1-Math.exp(-3*q));
a.v.copy(x.L(0,0,-1)).sub(x.L(0,0,0)).multiplyScalar(q<0?2.2*Math.sin(Math.PI*k):0).setY(q<0?-1.6*k*k:1.2*Math.exp(-6*q));if(t>.18)a.posa='siede';return c};
export const panchina=b=>{const fl=v=>b?.flex?.(Math.max(0,v));const S=[],I={},add=(n,o)=>{I[n]=S.length;S.push(o)},H=.505,io=(x,o={})=>({su:[x,H,.02],k:KM,yaw:0,to:null,su_:null,via:0,ali:0,posa:'idle',w:null,...o}),giu={su:[0,-.367,-.02],yaw:0,to:null,posa:'siede',ali:0,w:null},largo=(o={})=>xy([1.75,1.25,2.35],[1.55,1.18,2.1],[0,.72,.1],0,{fov:42,...o}),D_=i=>D('panca',i);
add('vista',{d:2.8,...D_(0),act:{io:io(0,{em:'meraviglia',yaw:PI*.12})},cam:xy([.30,.64,.36],[.24,.62,.30],[0,.57,.02],0,{fov:40})});
/* dai suoi occhi: lei arriva, sempre più grande */add('arriva',{d:3,...D_(1),act:{io:{via:1},[B]:{at:[.35,4.8],yaw:PI,walk:[0,2.0],sp:1.15,to:null,posa:'idle',via:0}},at:[.3,.9,1.5,2.1].map(t=>[t,x=>{x.snd('passo');x.shake(.05)}]),cam:xy([0,.590,.03],[0,.585,.03],[.30,1.20,3.8],[0,1.22,2.0],{fov:42,suolo:0})});
add('scelta',{scelta:[['Spostati','lato'],['Avvisala','grida'],['Resta fermo','prima']],tempo:6,suggerimento:'Sta per sedersi',act:{io:io(0,{em:'paura',posa:'ferma'}),[B]:{at:[0,.62],yaw:0,to:null,posa:'idle',w:null,via:0}},cam:xy([-.44,.62,.20],[-.40,.61,.17],[0,.565,.02],0,{fov:44})});
add('lato',{d:1.5,act:{io:{su:[0,H,.02],verso:[.62,H,.04],yaw:PI/2,posa:'idle',em:'sforzo'}},at:[[.1,x=>x.snd('schivata')]],cam:xy([1.0,.74,.10],[1.12,.75,.12],[.1,.55,.02],[.4,.55,.02],{fov:44})});
add('accanto',{d:3.6,...D_(9),fine:1,act:{io:io(.62,{yaw:-.5,em:'sollievo'}),[B]:{su:[0,0,.50],yaw:0,to:null,posa:'idle',ali:0,w:null,em:'gioia'}},on:x=>{x.giu=0},up:(t,x)=>{/* lei si lascia cadere e l'asse lancia lui in aria: vola, ricade, rimbalza una volta */const T0=.95,c=siediti(x,t,0,T0),q=t-T0;fl(c);if(q>=0&&!x.giu){x.giu=1;x.snd('legno');x.snd('tonfo');x.shake(.08)}let j=0;if(q>0){const v=1.15,g_=4.6,d1=2*v/g_,v2=v*.36,d2=2*v2/g_;j=q<d1?v*q-g_*.5*q*q:q<d1+d2?v2*(q-d1)-g_*.5*(q-d1)**2:0;x.A.io.posa=q<d1?'sbalzo':q<d1+d2+.5?'rannicchia':'idle'}x.A.io.p.y=x.L(0,H-Math.max(0,c)*.5+j,0).y},cam:xy([1.35,.98,1.75],[1.2,.95,1.6],[.28,.78,.05],0,{fov:42})});
add('grida',{d:1.8,...D_(2),act:{io:{posa:'su',em:'grido'}},cam:xy([.26,.62,.30],[.22,.61,.26],[0,.575,.02],0,{fov:40})});
add('spostati',{d:1.9,...D_(3),act:{[B]:{em:'ironico',posa:'fianchi'}},cam:xy([.75,1.5,1.75],[.65,1.5,1.6],[0,1.38,.6],0,{fov:34})});
/* si volta, e la schiena copre il cielo */add('prima',{d:1.7,act:{io:{via:1},[B]:{at:[0,.80],yaw:PI,to:null,posa:'idle',w:null}},on:x=>x.snd('vento'),up:(t,x)=>{const a=x.A[B],k=ss(.15,.85,t);a.yaw=a.ty=x.q.yaw+PI*(1-k);const p=x.L(0,0,.80-.22*ss(.7,1.5,t));a.p.x=p.x;a.p.z=p.z},at:[[.5,x=>x.snd('passo')],[1.42,x=>x.buio(1)]],cam:xy([0,.590,.03],[0,.580,.03],[0,1.42,.80],[0,1.30,.62],{fov:58,suolo:0})});
/* il peso: si piega in avanti, scende sempre più in fretta, le assi cedono, rimbalzano e si fermano */
add('seduta',{d:2.9,act:{io:{...io(0),em:'choc',posa:'ripara'},[B]:{su:[0,0,.50],yaw:0,to:null,posa:'idle',ali:0,w:null}},on:x=>{x.giu=0;fl(0)},up:(t,x)=>{const a=x.A[B],T0=1.05,c=siediti(x,t,0,T0);fl(c);if(t>T0-.06)x.A.io.via=1;if(t>=T0&&!x.giu){x.giu=1;x.snd('legno');x.snd('tonfo');x.shake(.10);for(let i=0;i<22;i++){const u=(Math.random()-.5)*1.5,q=x.L(u,.45,(Math.random()-.5)*.4);x.fx.p(q.x,q.y,q.z,(Math.random()-.5)*.3,-.1-Math.random()*.3,(Math.random()-.5)*.3,'#d8c39a',.012+Math.random()*.014,.8+Math.random()*.6,.6,2)}}},at:[[1.27,x=>x.snd('legno')],[1.75,x=>x.snd('tesoro')]],cam:largo()});
add('comoda',{d:2.6,...D_(4),up:(t,x)=>{/* si sistema: sposta il peso da un'anca all'altra e il legno la segue */const a=x.A[B],w=ss(.2,.7,t)*(1-ss(1.5,2.2,t)),o=Math.sin((t-.2)*6.2)*w,v=.022+.007*Math.abs(o);fl(v,o*.3);const p=x.L(.020*o,-.367-(v-.022)+.008*Math.abs(o),-.02);a.p.copy(p);a.inc=.03+.07*w},act:{io:{via:1},[B]:{...giu,em:'dolce'}},cam:largo({fov:38})});
add('voce',{d:1.9,...D_(5),act:{[B]:{em:'curioso'}},cam:xy([.7,1.12,1.45],[.62,1.12,1.32],[0,1.0,.05],0,{fov:34})});
add('parla',{d:2,...D_(6),act:{[B]:{em:'sorpresa'}},cam:xy([-.7,1.12,1.45],[-.62,1.12,1.32],[0,1.0,.05],0,{fov:34})});
add('trovato',{d:2.7,...D_(7),act:{io:{...io(0),su_:{terra:1,quota:H-.008},yaw:PI,posa:'piatto',em:'choc'},[B]:{at:[.35,1.05],yaw:PI,to:null,posa:'fianchi',em:'risata',lib:0}},on:x=>{x.snd('passo');x.snd('legno')},up:t=>fl(t<1.6?.022*Math.exp(-5*t)*Math.cos(t*19):0),cam:xy([-1.5,1.6,.15],[-1.35,1.55,.18],[.15,.85,.5],0,{fov:48})});
add('sorella',{d:2,...D_(8),cam:mi([.10,H+.23,-.13],[.07,H+.19,-.10],[0,H,.02],0,{fov:46})});
add('torna',{d:2.2,fine:1,act:{io:{su_:null,k:KM,at:[-.55,1.2],yaw:PI/2,cresce:1,posa:'idle',to:B,em:'ironico',ali:0},[B]:{at:[.45,1.2],yaw:-PI/2,to:'io',posa:'idle',em:'risata'}},at:[[.12,x=>{x.snd('ali');const p=x.L(-.55,.1,1.2);x.fx.ring(p,'#8ff5e0',2.2,.7);x.fx.burst(p,'#c8fff0',26,3)}]],cam:xy([1.6,1.45,3.6],[1.4,1.42,3.3],[0,1.0,1],0,{fov:42})});
S[I.lato].poi='accanto';S[I.spostati].poi='prima';
return{mini:1,scherzo:9,cast:{io:io(0),[B]:{at:[.5,9],yaw:PI,to:null,via:1}},shots:S,I,salta:i=>i<I.scelta?I.scelta:null}};

/* il taschino di cuoio cucito sul risvolto: le gambe stanno dentro */
const taschino=(x,p,la,su,av)=>{let m=x.tsc;if(!m){const L=[[.0185,-.012],[.0235,-.004],[.0262,.012],[.0268,.030],[.0278,.050],[.0262,.050],[.0250,.030],[.0245,.006]].map(q=>new T.Vector2(...q)),bordo=new T.Mesh(new T.TorusGeometry(.0272,.0013,8,36).rotateX(PI/2).translate(0,.050,0),new T.MeshStandardMaterial({color:'#d9a441',metalness:.75,roughness:.35}));m=x.tsc=new T.Mesh(new T.LatheGeometry(L,36),new T.MeshStandardMaterial({color:'#175064',roughness:.62,side:T.DoubleSide}));m.scale.set(1.12,1,.84);m.castShadow=m.receiveShadow=true;m.add(bordo);x.A[B].h.root.parent.add(m);x.pr.push([m],[bordo])}m.visible=true;m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(la,su,av));m.position.copy(p)};
/** nello stivale: infilato nel risvolto come in un taschino, con testa e braccia fuori. Solo lei può farlo, e solo con lui */
const orlo=x=>{const R=x.A[B].h.B,p=R.R_LowerLeg.getWorldPosition(x.A.io.p.clone()),c=R.R_Foot.getWorldPosition(p.clone()),y=x.A[B].yaw,su=p.clone().sub(c).normalize(),av=p.clone().set(Math.sin(y),0,Math.cos(y));av.addScaledVector(su,-av.dot(su)).normalize();const la=su.clone().cross(av),H=c.distanceTo(p),/* fuori: il lato esterno della gamba, dove il risvolto si allarga; le gambe restano dentro e il corpo segue l'inclinazione del cuoio */fu=la.multiplyScalar(-.56).addScaledVector(av,.83).normalize(),P=(u,r)=>c.clone().addScaledVector(su,u*H).addScaledVector(fu,r),a=P(.79,.043),s2=P(.96,.062).sub(a).normalize();fu.addScaledVector(s2,-fu.dot(s2)).normalize();
/* dentro il taschino non è incollato: il busto è un pendolo smorzato che cerca di stare dritto, risente degli scossoni e sbatte contro il bordo */
const W=x.ten??={d:s2.clone(),w:s2.clone().setScalar(0),pa:a.clone(),va:s2.clone().setScalar(0),y:0,vy:0};{const dt=Math.min(.05,x.dt||0);if(dt>0){if(W.pa.distanceTo(a)>.6){W.pa.copy(a);W.va.setScalar(0);W.d.copy(s2);W.w.setScalar(0)}const va=a.clone().sub(W.pa).divideScalar(dt),ac=va.clone().sub(W.va).divideScalar(dt).clampLength(0,38);W.va.lerp(va,1-Math.exp(-30*dt));W.pa.copy(a);const n=Math.ceil(dt/.008),h=dt/n,cr=s2.clone().multiplyScalar(.42);cr.y+=.58;cr.normalize();for(let i=0;i<n;i++){W.w.addScaledVector(cr.clone().sub(W.d),150*h).addScaledVector(ac,-.62*h).multiplyScalar(Math.exp(-7.5*h));W.d.addScaledVector(W.w,h).normalize();const cs=W.d.dot(s2),lim=Math.cos(.62);if(cs<lim){/* tocca il bordo e rimbalza */const t=W.d.clone().addScaledVector(s2,-cs).normalize();W.d.copy(s2).multiplyScalar(lim).addScaledVector(t,Math.sin(.62));const v=W.w.dot(t);if(v>0)W.w.addScaledVector(t,-1.35*v)}W.vy+=(-W.y*260-ac.dot(s2)*.55)*h;W.vy*=Math.exp(-9*h);W.y=cl(W.y+W.vy*h,-.006,.020)}}}
const l2=s2.clone().cross(fu);taschino(x,a,l2,s2,fu);const D=W.d.clone(),f2=fu.clone().addScaledVector(D,-fu.dot(D)).normalize();return{p:a.clone().addScaledVector(s2,W.y),su:D,av:f2,la:D.clone().cross(f2)}};
/* un passo ogni volta che uno dei due piedi torna giù */const passoDi=x=>{const h=x.A[B].h,y=h.root.position.y;let n=0;for(const k of ['R_Foot','L_Foot']){const u=(h.B[k].matrixWorld.elements[13]-y),b='s'+k;if(u>.17)x[b]=1;else if(x[b]&&u<.13){x[b]=0;x.np++;n=1}}return n};
export const nelloStivale=(add,rel,stacca,salvo)=>{const dice=D('stivale',3);
add('stivale',{d:3,...D('stivale',0),act:{[B]:{at:[.10,-1.05],yaw:0,posa:'ginocchio',to:'io',w:null},io:{su_:null,at:[0,0],yaw:PI,em:'dubbio',posa:'idle',guarda:B,via:0}},cam:xy([1.75,1.5,.75],[1.55,1.42,.62],[.05,.80,-.62],0,{fov:44})});
add('infila',{d:1.8,...D('stivale',1),act:{[B]:{at:[0,0],yaw:0,to:null,posa:'idle',w:null},io:{posa:'bordo',em:'dubbio',guarda:null}},on:x=>{const a=x.A.io;a.su_={f:orlo};a.att=1;x.snd('tesoro')},cam:rel(B,[-.42,.34,.90],[-.34,.30,.78],[0,.04,0],{fov:32,molle:12,alta:1})});
add('orlo',{d:1.8,...D('stivale',2),cam:{k:'cu',w:B,s:.4,d:1.2}});
const V=[...LITI.tasca],vita=(x,n)=>{const q=V[(n-1)%V.length];x.dice(B,q[2],q[1])};
add('tasca',{scelta:[['Salta giù','smonta']],suggerimento:'Passi: 0',act:{io:{posa:'bordo',em:'ironico',guarda:null},[B]:{posa:'idle',to:null}},on:x=>{const a=x.A.io;a.su_={f:orlo};a.att=1;a.lungi=1;x.A[B].vita=vita;x.musica(.7);x.np=0;x.su=0;x.conta()},up:(t,x)=>{x.passeggia(x.A[B],1.35*(Math.sin(x.T*.31)>.5?1.18:1));if(passoDi(x)){x.shake(.10);x.snd('passo');x.conta()}},
/* sempre dall'alto o di lato, mai da sotto */giro:[[rel(B,[-.46,.34,.92],[-.56,.31,.86],[0,.04,0],{fov:32,molle:14,alta:1}),4.4],[rel(B,[-.10,.30,1.02],[-.24,.30,.98],[0,.04,0],{fov:32,molle:14,alta:1}),4.2],[rel(B,[-1.7,1.2,2.0],[-1.4,1.2,2.2],[0,.72,0],{fov:42,ref:B,foc:2.4,molle:5}),4.6],[rel(B,[-.62,.42,.74],[-.52,.40,.82],[0,.04,0],{fov:32,molle:14,alta:1}),4],[rel(B,[.85,1.25,2.3],[.55,1.3,2.1],[0,1.12,0],{fov:40,foc:2.2,molle:5,ref:B}),4.6],[rel(B,[-2.6,1.5,-3.6],[-2.2,1.6,-3.9],[0,.9,.6],{fov:46,foc:4,molle:4,ref:B}),4.6]]});
{const q=stacca(B,1.35),on=q.on;add('smonta',{...q,on:x=>{on(x);if(x.tsc)x.tsc.visible=false}})}add('sceso',salvo(B,{w:'io',t:dice.say[1],em:dice.em}))};

/** ti fai piccolo vicino a lei: a volte si china e ti chiede dove vuoi viaggiare */
export const passaggio=(viaSuola,rel,stacca,salvo)=>{const S=[],I={},add=(n,o)=>{I[n]=S.length;S.push(o)},ioq=o=>({at:[0,0],yaw:PI,k:KM,to:null,posa:'idle',via:0,su_:null,...o}),chino={at:[.10,-1.05],yaw:0,posa:'ginocchio',to:'io',w:null,via:0};
add('offre',{d:2.8,...D('offre',0),act:{io:ioq({em:'sorpresa',guarda:B}),[B]:chino},cam:mi([-.62,.36,.95],[-.52,.36,.82],[.05,.70,-.9],[.05,.80,-.9],{fov:50,foc:1.7})});
add('scelta',{scelta:[['Nel risvolto','stivale'],['Sulla spalla','spalla'],['Sotto la suola','suola'],['No, grazie','no']],tempo:8,suggerimento:'Dove vuoi viaggiare?',act:{io:ioq({em:'dubbio',posa:'think',guarda:B}),[B]:{...chino,em:'sorriso'}},cam:xy([1.55,1.45,.62],[1.45,1.40,.56],[.05,.78,-.62],0,{fov:44})});
nelloStivale(add,rel,stacca,salvo);
const V=LITI.tasca.filter((q,i)=>i==0||i==3),vita=(x,n)=>{const q=V[(n-1)%V.length];x.dice(B,q[2],q[1])},spal={su_:{w:B,spalla:1},posa:'siede',guarda:null,to:null,via:0};
add('spalla',{d:2.8,...D('offre',1),act:{io:{...spal,em:'sollievo'},[B]:{at:[0,0],yaw:0,to:null,posa:'idle',w:null}},on:x=>{x.A.io.att=1;x.snd('tesoro')},cam:rel(B,[.55,.10,.95],[.42,.08,.85],[0,.02,0],{fov:40,ref:'io',molle:8,alta:1})});
add('giretto',{scelta:[['Scendi','smonta2']],suggerimento:'Passi: 0',act:{io:{...spal,em:'meraviglia'},[B]:{posa:'idle',to:null}},on:x=>{const a=x.A.io;a.lungi=1;x.A[B].vita=vita;x.musica(.7);x.np=0;x.su=0;x.conta()},up:(t,x)=>{x.passeggia(x.A[B],1.35);if(passoDi(x)){x.snd('passo');x.conta()}},
giro:[[rel(B,[.34,.05,.30],[.26,.06,.34],'io',{fov:44,molle:12,alta:1}),4.4],[rel(B,[-.30,.10,-.42],[-.22,.12,-.44],[-.05,.02,.4],{fov:52,molle:12,alta:1,foc:.5}),4.6],[rel(B,[.85,1.25,2.3],[.55,1.3,2.1],[0,1.12,0],{fov:40,foc:2.2,molle:5,ref:B}),4.6],[rel(B,[-2.6,1.5,-3.6],[-2.2,1.6,-3.9],[0,.9,.6],{fov:46,foc:4,molle:4,ref:B}),4.6]]});
add('smonta2',stacca(B,1.35));{const q=D('offre',4);add('sceso2',salvo(B,{w:'io',t:q.say[1],em:q.em}))}
/* come con tutti gli altri: lo pesta per scherzo e lui resta appiccicato sotto, finché non salta via */
{const V=LITI.suola.map(q=>({w:q[0],em:q[1],t:q[2]}));viaSuola(add,B,mi,1.35,.8,1,{passi:V.slice(0,-1),fine:V.at(-1)});S[I.suola].act={...S[I.suola].act,[B]:{at:[0,-.5],yaw:0,to:null,posa:'idle',em:'risata',w:null}}}
add('no',{d:1.8,...D('offre',2),act:{io:{posa:'cross',em:'ironico',guarda:null}},cam:mi([.13,.070,-.24],[.11,.075,-.20],[0,.088,0],0,{fov:36})});
add('ciao',{d:2.4,...D('offre',3),fine:1,act:{[B]:{at:[.10,-1.05],yaw:0,to:'io',posa:'fianchi',em:'risata'}},cam:mi([-.10,.060,.34],[-.08,.065,.29],[.06,.90,-1.0],[.06,1.0,-1.0],{fov:62,foc:1.2})});
return{mini:1,scherzo:10,cast:{io:ioq({}),[B]:chino},shots:S,I,salta:i=>i<I.scelta?I.scelta:null}};
