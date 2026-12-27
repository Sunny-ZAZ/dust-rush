// Le altre scene da minuscoli della storia: ognuna ha la sua forma. Nel copione: "== nome ; cast=… ; mini=tipo" e "* ramo" con le sue battute
import {T,cl,ss,PHONE} from './kit.js';import {suolo} from './world.js';import {attento} from './passanti.js';import {KM,PASSO,appiccica,accorto,sorella,mi,tonfo,posa,calpesta,rel,GIRO,sullaSuola,stacca,salvo,viaSuola,bestia} from './minuscolo.js';
const PI=Math.PI,io=o=>({at:[0,0],yaw:PI,k:KM,to:null,posa:'idle',via:0,su_:null,...o}),dice=q=>q?{say:[q.w,q.t],em:q.em}:{};
const rami=s=>{const R={};let r=R.prima=[];for(const q of s.L){if(q.d){r=R[q.d]=[];continue}r.push(q)}return n=>R[n]||[]};
const film=()=>{const S=[],I={};return{S,I,add:(n,o)=>{I[n]=S.length;S.push(o)}}};
/* saltare porta alla prossima scelta; oltre l'ultima chiude la scena */
const esce=(F,cast,altro={})=>({mini:1,cast,shots:F.S,I:F.I,salta:i=>{/* si segue il filo della storia, inquadratura per inquadratura: in ordine d'elenco dopo una risposta giusta verrebbe il Riprova, e si girerebbe in tondo */let j=i;for(let n=0;j>=0&&j<F.S.length&&!F.S[j].scelta;n++){const q=F.S[j];j=q.fine||n>200?-1:q.poi!=null?(typeof q.poi=='number'?q.poi:F.I[q.poi]??-1):j+1}if(j>=F.S.length)j=-1;return j>=0&&!(altro.libere||[]).some(([a,b])=>i>=F.I[a]&&i<=F.I[b])?j:null},...altro});
const riprova=(F,n,da,t='Non ti ha visto')=>F.add(n,{nero:1,scelta:[['Riprova',da]],titolo:t,act:{io:{via:1}}});
const cresci=(q,o={})=>({d:2.8,...dice(q),act:{io:{at:[0,0],yaw:0,em:q?.em||'gioia',cresce:1,posa:'idle',to:null,guarda:null,su_:null,via:0,...o.io},...o.act},at:[[.15,x=>{x.snd('ali');const p=x.A.io.p.clone();p.y+=.1;x.fx.ring(p,'#8ff5e0',2.2,.7);x.fx.burst(p,'#c8fff0',26,3)}]],cam:o.cam||{k:'xy',a:[.95,1.42,2.35],b:[.75,1.45,2.0],la:[-.05,1.28,0],lb:[-.05,1.32,0],fov:36}});
const mat=o=>new T.MeshStandardMaterial(o);
export const TIPI={
/* 3 — tre persone in fila attraversano il sentiero: tre passi, tre scelte svelte */
corsa(s){const R=rami(s),P=R('prima'),C=s.cast,F=film(),{add}=F;
add('campo',{d:3.2,...dice(P[0]),act:{io:io({em:'deciso',posa:'ginocchio'})},cam:mi([.30,.05,.36],[.20,.06,.27],[0,.06,0],[0,.075,0],{fov:44})});
add('fila',{d:3.6,...dice(P[1]),act:{io:{posa:'idle',em:'choc',guarda:C[0]},...Object.fromEntries(C.map((c,i)=>[c,{at:[(i-1)*.62,-6.4-i*.7],yaw:0,walk:[(i-1)*.62,-2-i*.7],sp:1.4,to:null,via:0}]))},at:[...Array(6)].map((_,i)=>[.2+i*.5,x=>tonfo(x,[i%2?.3:-.3,-5+i*.6],.8)]),cam:mi([.07,.05,.30],[.05,.058,.25],[0,.5,-3.2],[0,.85,-2.6],{fov:62,foc:1})});
add('cuore',{d:1.7,...dice(P[2]),act:{io:{em:'paura',posa:'ferma'}},cam:mi([.10,.090,-.22],[.085,.092,-.19],[0,.090,0],0,{fov:34})});
C.forEach((c,i)=>{const L=[1,-1,1][i],n='c'+i,via={};for(const k of C)if(k!=c)via[k]={via:1};const p=[.13*L,.02],dopo=i<2?'scelta'+(i+1):'fuori',giusto=L>0?0:1,q=[['A sinistra',giusto?'colpo'+i:'passa'+i],['A destra',giusto?'passa'+i:'colpo'+i]];
/* la telecamera guarda verso chi arriva: la sua destra è +x */
add('scelta'+i,{scelta:i==1?[...q,['Resta sotto la suola','suola'],['Resta fermo','colpo'+i]]:[...q,['Resta fermo','colpo'+i]],tempo:[7,6,5][i],suggerimento:['Primo passo','Secondo passo','Ultimo passo'][i],act:{io:io({em:'paura',posa:'ferma',guarda:c}),[c]:{at:[.13*L,-.5],yaw:0,to:null,posa:'idle',via:0},...via},piede:{w:c,p,r:t=>.84-.20*cl(t/6)+.012*Math.sin(t*2)},cam:mi([.02,.050,.40],[.015,.052,.36],[.05*L,.125,0],0,{fov:64}),on:x=>{x.snd('vento');x.musica(.35)}});
add('passa'+i,{d:1.75,...dice(R('passa')[i]),act:{io:{walk:[-.22*L,-.10],sp:.62,em:'sforzo'}},piede:{w:c,p,r:PASSO(.52,.62,0)},at:[[.04,x=>x.snd('schivata')],[.52,x=>x.snd('passo')],[.62,x=>posa(x,p,1.1)]],cam:mi([-.05*L,.040,.44],[-.10*L,.046,.38],[-.06*L,.075,0],0,{fov:56}),poi:dopo});
/* Kit e il gemello guardano dove camminano: chi sbaglia con loro viene visto, non pestato */if(attento(c)){accorto(add,c,mi,L,p,i,0,dopo);F.I['colpo'+i]=F.I['nota'+i];return}
calpesta(add,c,mi,L,1,p,i);if(c=='bro'){F.I['colpo'+i]=F.I['ombra'+i];sorella(add,c,mi,p,i,0,dopo);return}
add('via'+i,{d:2,orma:p,...dice(R('via')[0]),act:{[c]:{at:[.13*L,.8],yaw:0,walk:[.2*L,6],sp:1.4,to:null,posa:'idle'}},at:[.3,.85].map(t=>[t,x=>tonfo(x,p,.6)]),cam:mi([-.55*L,.12,-.42],[-.50*L,.14,-.46],[.1*L,.36,1.5],[.2*L,.6,2.6],{fov:48,foc:3})});riprova(F,'riprova'+i,'scelta'+i);F.I['colpo'+i]=F.I['ombra'+i]});
add('fuori',{...cresci(R('fine')[0],{act:Object.fromEntries(C.map((c,i)=>[c,{at:[(i-1)*.8-.2,2.3+i*.3],yaw:PI,walk:null,to:'io',posa:'idle',via:0}])),cam:{k:'xy',a:[1.5,1.5,-2.3],b:[1.3,1.5,-2.0],la:[0,1.25,.6],lb:[0,1.25,.6],fov:42},io:{yaw:0,guarda:null}})});
R('fine').slice(1).forEach((q,i,A)=>add('fine'+i,{d:2.2,...dice(q),fine:i==A.length-1,cam:{k:'cu',w:q.w,s:i%2?-.4:.4,d:1.2}}));
viaSuola(add,C[1],mi,1.25,1,-1,{passi:R('suola'),fine:R('sceso')[0]});for(const k of C)if(k!=C[1])F.S[F.I.suola].act[k]={via:1};F.S[F.I.suola].act[C[1]]={at:[0,-.5],yaw:0};
return esce(F,{io:io(),...Object.fromEntries(C.map((c,i)=>[c,{at:[(i-1)*.62,-7],yaw:0,to:null}]))},{libere:[['stacca','salvo'],['fuori','fine'+(R('fine').length-2)]]})},
/* 5 — una sfera di vetro rotola giù e lei le corre dietro */
biglia(s){const R=rami(s),P=R('prima'),g=s.cast[0],F=film(),{add}=F,r=.115;let sf=null,B=null;
const rotola=(zf,xf)=>(t,x)=>{const z=zf(t),p=x.L(xf?xf(t):0,0,z);p.y=suolo(p.x,p.z)+r;for(const m of B){m.visible=true;m.position.copy(p);m.rotation.set(z/r,0,0);m.rotation.y=x.q.yaw;m.rotation.order='YXZ'}if((x.rb=(x.rb||0)+x.dt)>.16){x.rb=0;x.shake(.10);x.fx.p(p.x,p.y-r+.01,p.z,(Math.random()-.5)*.4,.18,(Math.random()-.5)*.4,'#bfe8dc',.012,.5,.6,2)}};
const corre=z0=>({at:[.05,z0],yaw:0,walk:[.05,z0+9],sp:3.1,to:null,posa:'idle',via:0});
add('vetro',{d:3.2,...dice(P[0]),act:{io:io({at:[.02,.22],yaw:PI,em:'meraviglia'}),[g]:{at:[.2,-6],yaw:0,to:null,via:1}},up:rotola(()=>-.03),cam:mi([.34,.10,.50],[.26,.10,.42],[0,.09,.08],0,{fov:44})});
add('tocca',{d:2.4,...dice(P[1]),act:{io:{em:'dubbio',posa:'think'}},up:rotola(t=>-.03+.02*Math.sin(t*3)*cl(t-1)),cam:mi([-.17,.10,.07],[-.15,.10,.09],[0,.095,.2],0,{fov:38})});
add('parte',{d:2.3,...dice(P[2]),act:{io:{at:[0,.55],yaw:0,em:'choc',walk:[0,2.6],sp:1.0},[g]:{...corre(-7),via:0}},at:[[.1,x=>{x.snd('tonfo');x.musica(.9)}]],up:rotola(t=>-.03+.72*t),cam:{...rel('io',[.10,.055,.42],[.07,.06,.38],'io',{fov:58}),lb:[0,.10,-.05]}});
add('scelta',{scelta:[['Buttati di lato','lato'],['Resta sotto la suola','suola'],['Corri dritto','dritto']],tempo:7,act:{io:io({yaw:0,em:'paura',posa:'ferma'}),[g]:{at:[0,-1.0],yaw:0,to:null,posa:'idle',via:0}},piede:{w:g,p:[0,-.12],r:t=>.80-.06*cl(t/6)},up:rotola(t=>-.36+.05*ss(0,6,t),()=>-.20),cam:mi([.10,.045,.46],[.08,.048,.42],[-.05,.13,-.05],0,{fov:64}),on:x=>{x.snd('vento');x.musica(.3)}});
add('lato',{d:2.1,...dice(R('lato')[0]),act:{io:{walk:[.30,.06],sp:.75,em:'sforzo'}},piede:{w:g,r:PASSO(.62,.70,0)},at:[[.05,x=>x.snd('schivata')],[.62,x=>x.snd('passo')],[.72,x=>posa(x,[0,0],1.2)]],up:rotola(t=>-.31+1.5*t*t,()=>-.20),cam:mi([.16,.045,.62],[.20,.05,.56],[.10,.085,0],0,{fov:54})});
add('presa',{...cresci(R('lato')[1],{io:{at:[.5,0],yaw:0,to:g},act:{[g]:{at:[-.35,1.5],yaw:PI,to:'io',posa:'ginocchio',via:0}},cam:{k:'xy',a:[2.9,1.35,1.5],b:[2.6,1.4,1.4],la:[.1,.9,.75],lb:[.1,.95,.75],fov:42}}),up:rotola(()=>1.05,()=>-.3)});
add('trova',{d:2.4,...dice(R('lato')[2]),fine:1,act:{[g]:{posa:'idle'}},up:rotola(()=>1.05,()=>-.3),cam:{k:'cu',w:g,s:.4,d:1.2}});
add('dritto',{d:.9,act:{io:{at:[0,-.10],yaw:0,walk:[0,0],sp:.3,em:'paura'}},piede:{w:g,r:t=>.80-.04*t},up:rotola(t=>-.31+.6*t,()=>-.20),cam:mi([.05,.07,.30],[.04,.07,.26],[0,.09,-.1],0,{fov:44})});
calpesta(add,g,mi,1);const nas=rotola(t=>3+t);for(const n of ['ombra','schiaccia','piatto']){const u=F.S[F.I[n]].up;F.S[F.I[n]].up=(t,x)=>{nas(t,x);u?.(t,x)}}
add('ignara',{d:2.6,...dice(R('ignara')[0]),orma:[0,0],act:{[g]:corre(.8)},up:rotola(t=>2.4+3.2*t),at:[.2,.55,.9].map(t=>[t,x=>tonfo(x,[.1,1.5+t*3],.8)]),cam:mi([-.62,.13,-.42],[-.56,.15,-.46],[.1,.36,1.5],[.2,.6,2.6],{fov:46,foc:3})});
riprova(F,'riprova','scelta');
viaSuola(add,g,mi,1.35,.9,1,{passi:R('suola'),fine:R('sceso')[0]});for(const n of ['suola','preme','solleva']){const u=F.S[F.I[n]].up;F.S[F.I[n]].up=(t,x)=>{nas(t,x);u?.(t,x)}}
return esce(F,{io:io(),[g]:{at:[.2,-6],yaw:0,to:null}},{libere:[['lato','trova'],['stacca','salvo']],oggetti(){sf=new T.Mesh(new T.SphereGeometry(r,PHONE?36:56,PHONE?24:36),mat({color:'#cfeee6',roughness:.04,metalness:.1,transparent:true,opacity:.34}));const k=new T.Mesh(new T.TorusKnotGeometry(r*.40,r*.10,PHONE?90:150,10,2,3),mat({color:'#f2b66a',roughness:.25,emissive:'#a04a18',emissiveIntensity:.7}));sf.castShadow=true;B=[sf,k];sf.renderOrder=2;for(const m of B)m.visible=false;return[[sf],[k]]}})},
/* 6 — lei sa che ci sei: la riva vista dalla sua spalla */
spalla(s){const R=rami(s),P=R('prima'),g=s.cast[0],F=film(),{add}=F;
add('erba',{d:3,...dice(P[0]),act:{io:io({em:'meraviglia',guarda:g}),[g]:{at:[.08,-1.15],yaw:0,posa:'ginocchio',to:'io',via:0}},cam:mi([-.10,.060,.36],[-.08,.065,.30],[.05,.46,-1],[.05,.60,-1],{fov:62,foc:1.2})});
add('invito',{d:2.6,...dice(P[1]),cam:{k:'cu',w:g,s:.42,d:1.2}});
add('scelta',{scelta:[['Sali sulla spalla','sale'],['Resta sotto la suola','suola'],['Non rispondere','muto']],tempo:12,act:{io:io({em:'dubbio',posa:'ferma',guarda:g}),[g]:{at:[.08,-1.15],yaw:0,posa:'ginocchio',to:'io'}},cam:mi([.26,.040,.34],[.23,.042,.30],[.03,.30,-.6],0,{fov:60,foc:.9})});
const sp=1.15,sta=(t,x)=>x.passeggia(x.A[g],sp),su={io:{su_:{w:g,spalla:1},em:'meraviglia',posa:'siede',guarda:null,to:null}},vista=[[rel(g,[.34,.05,.30],[.26,.06,.34],'io',{fov:44,molle:12,alta:1}),4.4],[rel(g,[-.30,.10,-.42],[-.22,.12,-.44],[-.05,.02,.4],{fov:52,molle:12,alta:1,foc:.5}),4.6],[rel(g,[1.5,.2,1.7],[1.2,.25,1.8],[-.12,-.18,0],{fov:36,molle:9,alta:1,foc:2.2}),4.2]];
R('sale').forEach((q,i,A)=>add(i?'giro'+i:'sale',{d:3.6,...dice(q),...(i==A.length-1?{scelta:[['Scendi','scende']],suggerimento:'Guardati intorno'}:{}),act:{...su,...(i?{}:{[g]:{at:[0,0],yaw:0,posa:'idle',to:null}})},on:x=>{x.A.io.lungi=1;x.musica(1);if(!i)x.snd('ali')},up:sta,giro:[...vista.slice(i%3),...vista.slice(0,i%3)]}));
add('scende',{d:1.3,act:{[g]:{to:null}},on:x=>{const a=x.A.io,y=x.A[g].yaw;x.via=y;x.qui(x.A[g].p,y);x.A[g].w=null;a.su_=null;const p=x.L(.55,0,.75);a.p.copy(p);a.p.y=suolo(p.x,p.z);a.yaw=a.ty=y+PI;a.h.root.rotation.set(0,a.yaw,0);a.posa='idle'},cam:{k:'cu',w:g,s:-.4,d:1.25}});
add('terra',{...cresci(R('fine')[0]),act:null,on:x=>{const a=x.A.io;a.kt=1;a.guarda=null;a.to=g;x.A[g].to='io';a.em='gioia'},up:null,cam:{k:'cu',w:'io',s:.45,d:1.6}});
R('fine').slice(1).forEach((q,i,A)=>add('fine'+i,{d:2.2,...dice(q),fine:i==A.length-1,cam:{k:'cu',w:q.w,s:i%2?-.4:.4,d:1.2}}));
add('muto',{d:2.4,...dice(R('muto')[0]),act:{[g]:{at:[0,-.62],yaw:0,posa:'idle',to:null}},cam:mi([.20,.028,.22],[.18,.028,.19],[0,.6,-.6],[0,.8,-.6],{fov:66,foc:1})});
calpesta(add,g,mi,-1);
add('ignara',{d:2.8,...dice(R('muto')[1]),orma:[0,0],act:{[g]:{at:[.12,.75],yaw:.1,walk:[.6,6],sp:1.15,to:null,posa:'idle'}},at:[.3,1,1.7].map((t,i)=>[t,x=>tonfo(x,[.2,1.2+i*.8],.7)]),cam:mi([.62,.13,-.42],[.56,.15,-.46],[.1,.36,1.5],[.2,.6,2.6],{fov:46,foc:3})});
riprova(F,'riprova','scelta');viaSuola(add,g,mi,sp,.9,-1,{passi:R('suola'),fine:R('sceso')[0]});
return esce(F,{io:io(),[g]:{at:[.08,-1.15],yaw:0,to:null}},{libere:[['terra','fine'+(R('fine').length-2)],['scende','scende'],['stacca','salvo']]})},
/* 8 — clandestino: la ladra non vuole dire dov'è il nascondiglio, e ce lo porta lei */
spia(s){const R=rami(s),P=R('prima'),g=s.cast[0],F=film(),{add}=F,sp=1.3,G=R('giro');
add('ombra0',{d:3,...dice(P[0]),act:{[g]:{at:[0,-1.6],yaw:PI*.9,to:null,posa:'idle',via:0},io:io({em:'serio',guarda:g})},cam:mi([.20,.05,.42],[.12,.055,.36],[0,.75,-1.4],[0,1.1,-1.4],{fov:60,foc:1.6})});
add('pensa',{d:2,...dice(P[1]),act:{io:{em:'deciso',posa:'think'}},cam:mi([.10,.090,-.22],[.085,.092,-.19],[0,.090,0],0,{fov:34})});
add('scelta',{scelta:[['Resta sotto la suola','suola'],['Reggiti ai lacci','lacci'],['Resta fermo','ombra']],tempo:9,suggerimento:'Sta per andarsene',act:{io:io({em:'deciso',posa:'guardia',guarda:g}),[g]:{at:[0,-.5],yaw:0,to:null,posa:'idle'}},piede:{w:g,r:t=>.80-.10*cl(t/8)+.01*Math.sin(t*2)},cam:mi([-.25,.034,.25],[-.22,.036,.22],[0,.118,0],0,{fov:62}),on:x=>{x.snd('vento');x.musica(.3)}});
calpesta(add,g,mi,-1);
add('ignara',{d:2.6,...dice(R('ignara')[0]),orma:[0,0],act:{[g]:{at:[.12,.75],yaw:.1,walk:[.6,7],sp:1.35,to:null,posa:'idle'}},cam:mi([.62,.13,-.42],[.56,.15,-.46],[.1,.36,1.5],[.2,.6,2.6],{fov:46,foc:3})});
riprova(F,'riprova','scelta','Se n’è andata senza di te');
const passo=sullaSuola(g,sp,.7),monta=(n,su,pz)=>{add(n,{d:1.5,act:{io:{em:'deciso',posa:'braccia',guarda:g}},piede:{w:g,p:[0,.062],r:PASSO(.62,.60,0)},at:[[.05,x=>x.snd('salto')],[.40,x=>{const a=x.A.io;x.modo=su;a.su_=su?{w:g,suola:1}:g;a.att=0;a.posa=su?'colla':'afferra'}],[.62,x=>x.snd('passo')],[.74,x=>posa(x,[0,.06],.8)]],cam:mi([-.40,.036,.20],[-.35,.030,.16],[0,.080,.02],[0,.035,.02],{fov:50}),poi:'giro0'})};
appiccica(add,g,mi,-1,.8,R('sente')[0],'giro0');monta('lacci',0);
const cap=x=>{const a=x.A.io;a.su_=x.modo?{w:g,suola:1}:g;a.att=1;a.lungi=1;a.posa=x.modo?'piatto':'afferra'};
G.forEach((q,i)=>add('giro'+i,{d:4.2,...dice(q),act:{io:{em:['choc','curioso','triste'][i%3],guarda:null},[g]:{posa:'idle',to:null}},on:x=>{if(!i)x.modo=x.A.io.su_?.suola?1:0;cap(x);x.musica(.6)},up:passo,giro:[...GIRO(g).slice(i),...GIRO(g).slice(0,i)]}));
/* scendere al momento giusto: quando rallenta */
add('attimo',{scelta:[['Staccati adesso','via'],['Aspetta ancora un po’','ancora']],suggerimento:'Sta rallentando',act:{io:{em:'serio'}},on:cap,up:sullaSuola(g,.75,.6),giro:GIRO(g)});
add('ancora',{d:4.4,...dice(R('ancora')[0]),on:cap,up:sullaSuola(g,.9,.6),giro:GIRO(g).slice(2),poi:'attimo'});
add('via',stacca(g,.75));add('nascosto',{d:3,...dice(R('fine')[0]),on:x=>{const a=x.A.io;if(a.cad){a.cad=null;a.lib=0;a.p.y=suolo(a.p.x,a.p.z)}a.posa='ginocchio';a.em='meraviglia';a.guarda=null;x.A[g].w=null},cam:rel('io',[.30,.06,.36],[.24,.065,.30],'io',{fov:44})});
add('salvo',{...salvo(g,R('fine')[1],(t,x)=>x.passeggia(x.A[g],.9))});
return esce(F,{io:io(),[g]:{at:[0,-1.6],yaw:PI,to:null}},{libere:[['via','salvo']]})},
/* 9 — la marcia degli Immoti: si passa sotto, a tempo col tamburo */
marcia(s){const R=rami(s),P=R('prima'),c=s.cast[0];const F=bestia('sentinella',{fine:R('sceso')[0],altri:[['sentinella',-2.6,-7,0],['sentinella',2.8,-8,0]],
prima:[['terra0',o=>({d:3.4,...dice(P[0]),act:{io:o({em:'paura',guarda:null}),[c]:{at:[1.3,1.0],yaw:PI,to:null,posa:'idle',via:0}},at:[0,1,2].map(i=>[.3+i*1.0,x=>{tonfo(x,[(i-1)*2,-6],1.1)}]),up:fondo,cam:mi([.10,.05,.36],[.07,.06,.30],[0,.7,-5],[0,1.1,-5],{fov:60,foc:4})})],['tempo',o=>({d:2.8,...dice(P[1]),up:fondo,cam:{k:'cu',w:c,s:.4,d:1.3}})],['conta',o=>({d:2,...dice(P[2]),act:{io:{em:'deciso',posa:'guardia'},[c]:{via:1}},up:fondo,cam:mi([.10,.090,-.22],[.085,.092,-.19],[0,.090,0],0,{fov:34})})]],
dopo:vaga=>({...cresci(R('fine')[0],{io:{at:[0,.6],yaw:PI},act:{[c]:{at:[.9,1.3],yaw:PI,to:'io',via:0}},cam:{k:'xy',a:[-1.7,1.5,3.2],b:[-1.5,1.5,2.9],la:[.4,1.15,.4],lb:[.4,1.2,.4],fov:44}}),fine:1,up:(t,x)=>{for(const f of x.F)f.g.visible=false}})});
/* le altre due marciano ai lati, sempre allo stesso passo */
function fondo(t,x){x.F.forEach((f,i)=>{const p=x.L([0,-2.6,2.8][i],0,[-6,-7,-8][i]+x.T*.42);f.g.visible=true;f.p.set(p.x,suolo(p.x,p.z),p.z);f.g.rotation.y=x.q.yaw;f.sp=.9;f.anim(x.dt,x.T+i*.1)})}
for(const n of ['arriva','scelta','ignara']){const q=F.shots[F.I[n]],u=q.up;q.up=(t,x)=>{const a=x.F[0];u(t,x);x.F.slice(1).forEach((f,i)=>{const p=x.L([-2.6,2.8][i],0,-4.6+t*(n=='scelta'?.1:.6));f.g.visible=true;f.p.set(p.x,suolo(p.x,p.z),p.z);f.g.rotation.y=x.q.yaw;f.sp=.9;f.anim(x.dt,x.T+i*.1)})}}
F.shots[F.I.scelta].suggerimento='Senti il tamburo: il passo sta arrivando';F.shots[F.I.riprova].titolo='Fuori tempo';F.shots[F.I.scelta].at=[0,.9,1.8,2.7,3.6,4.5].map(t=>[t,x=>x.snd('passo')]);return F},
/* 10 — il cancello di vento fa passare solo le cose piccole: lei corre, noi si salta */
cancello(s){const R=rami(s),P=R('prima'),g=s.cast[0],F=film(),{add}=F,Z=13,B=[];
add('muro',{d:3.2,...dice(P[0]),act:{io:io({at:[.5,.6],em:'serio',guarda:null,yaw:0}),[g]:{at:[-.3,0],yaw:0,to:null,posa:'idle',via:0}},cam:{k:'xy',a:[1.8,.35,-3.2],b:[1.4,.5,-2.7],la:[0,1.3,Z*.5],lb:[0,1.4,Z*.6],fov:50}});
add('idea',{d:2.4,...dice(P[1]),act:{io:{em:'deciso',yaw:0}},cam:mi([.62,.085,.84],[.60,.088,.80],[.5,.088,.6],0,{fov:34})});
add('pronta',{d:2.4,...dice(P[2]),act:{[g]:{to:'io'}},cam:{k:'cu',w:g,s:.42,d:1.2}});
add('scelta',{scelta:[['Reggiti ai lacci','lacci'],['Resta sotto la suola','suola'],['Resta fermo','ombra']],tempo:10,suggerimento:'Sta per scattare',act:{io:io({em:'deciso',posa:'guardia',guarda:g}),[g]:{at:[0,-.5],yaw:0,to:null,posa:'idle'}},piede:{w:g,r:t=>.78-.08*cl(t/9)+.012*Math.sin(t*6)},cam:mi([.25,.034,.25],[.22,.036,.22],[0,.118,0],0,{fov:62}),on:x=>{x.snd('vento');x.musica(.4)}});
calpesta(add,g,mi,1,.9);
add('ignara',{d:2.6,...dice(R('ignara')[0]),orma:[0,0],act:{[g]:{at:[.1,.9],yaw:0,walk:[.1,9],sp:4.6,to:null,posa:'idle'}},cam:mi([-.62,.13,-.42],[-.56,.15,-.46],[.1,.36,1.8],[.2,.6,3],{fov:46,foc:3})});
riprova(F,'riprova','scelta');
const su=x=>{const a=x.A.io;a.su_=x.modo?{w:g,suola:1}:g;a.att=1;a.lungi=1;a.posa=x.modo?'piatto':'afferra';a.em='sforzo';a.guarda=null},polv=(t,x)=>{if(x.passo()){x.shake(.35);x.snd('passo')}if((x.rb=(x.rb||0)+x.dt)>.05){x.rb=0;const p=x.A.io.p;x.fx.p(p.x+(Math.random()-.5)*.5,p.y+Math.random()*.3,p.z+(Math.random()-.5)*.5,0,.1,0,'#d8fff2',.012,.4,0,1)}};
appiccica(add,g,mi,1,.8,R('sente')[0],'corre1');
for(const [n,m] of [['lacci',0]])add(n,{d:1.3,act:{io:{em:'deciso',posa:'braccia',guarda:g}},piede:{w:g,p:[0,.062],r:PASSO(.62,.60,0)},at:[[.05,x=>x.snd('salto')],[.40,x=>{x.modo=m;su(x)}],[.62,x=>x.snd('passo')],[.74,x=>posa(x,[0,.06],.8)]],cam:mi([.40,.036,.20],[.35,.030,.16],[0,.080,.02],[0,.035,.02],{fov:50}),poi:'corre1'});
const C=[[rel(g,[.62,.10,-.35],[.56,.12,-.50],[0,.06,.2],{fov:56,molle:16,foc:.7}),9]],C2=[[rel(g,[-.50,.09,.55],[-.44,.10,.50],'io',{fov:54,molle:16}),9]];
const corsa=(z0,z1,sp)=>({[g]:{at:[0,z0],yaw:0,walk:[0,z1],sp,to:null,posa:'idle',via:0}});
add('corre1',{scelta:[['Salta adesso','presto'],['Aspetta','corre2']],tempo:3.4,suggerimento:'Il cancello è ancora lontano',...dice(R('corre')[0]),act:{...corsa(.2,Z-1,2.3)},on:x=>{x.np=0;if(x.A.io.su_)x.modo=x.A.io.su_.suola?1:0;su(x);x.musica(1);x.snd('vento')},up:polv,giro:C});
add('corre2',{scelta:[['Salta adesso','vola'],['Aspetta ancora','tardi']],tempo:2.9,suggerimento:'Il cancello è qui',...dice(R('corre')[1]),act:{...corsa(Z-7.2,Z-.5,2.1)},on:x=>{su(x);x.snd('vento')},up:polv,giro:C2});
const lancio=(z,vy,vz)=>x=>{const a=x.A.io;a.att=0;a.su_=null;a.lungi=0;a.h.root.rotation.set(0,x.q.yaw,0);a.yaw=a.ty=x.q.yaw;const p=x.L(.05,.16,z);a.p.copy(p);a.p.y=suolo(p.x,p.z)+.16;a.lib=1;const v=x.L(0,0,1).sub(x.L(0,0,0));a.cad=[v.x*vz,vy,v.z*vz];x.snd('salto')},vola=(t,x)=>{const a=x.A.io,c=a.cad;if(!c)return;const d=x.dt;c[1]-=2.4*d;a.p.x+=c[0]*d;a.p.z+=c[2]*d;a.p.y+=c[1]*d;const y=suolo(a.p.x,a.p.z);if(a.p.y<=y){a.p.y=y;a.lib=0;a.cad=null;a.posa='ginocchio';x.snd('passo')}};
add('presto',{d:2.2,act:{io:{posa:'sbalzo',em:'paura'},[g]:{at:[0,Z-5.4],yaw:0,walk:[0,Z],sp:2.3}},on:lancio(Z-6.2,.5,1.0),up:vola,cam:mi([.42,.06,Z-4.9],[.40,.06,Z-4.7],'io','io',{fov:48})});
riprova(F,'riprova1','corre1','Troppo presto');
add('vola',{d:2.3,...dice(R('vola')[0]),act:{io:{posa:'sbalzo',em:'deciso'},[g]:{at:[.1,Z-1.4],yaw:0,walk:[.1,Z-.7],sp:1.2}},on:lancio(Z-1.0,1.05,1.5),at:[[.55,x=>{x.snd('ali');x.shake(.3);const p=x.L(0,.3,Z);p.y=x.A.io.p.y;x.fx.ring(p,'#aef7e6',1.2,.5);x.fx.burst(p,'#d8fff4',24,1.6,.05)}]],up:vola,cam:mi([.75,.16,Z+.25],[.70,.14,Z+.75],'io','io',{fov:46})});
add('dentro',{...cresci(R('fine')[0],{io:{at:[0,Z+1.6],yaw:PI,to:g},act:{[g]:{at:[0,Z-1.1],yaw:0,walk:null,to:'io',posa:'idle',via:0}},cam:{k:'cu',w:'io',s:-.5,d:2.1}})});
R('fine').slice(1).forEach((q,i,A)=>add('fine'+i,{d:2.2,...dice(q),fine:i==A.length-1,cam:{k:'cu',w:q.w,s:i%2?-.4:.4,d:1.25}}));
add('tardi',{d:2,...dice(R('tardi')[0]),act:{io:{via:1},[g]:{at:[0,Z-1.8],yaw:0,walk:[0,Z-.65],sp:2,posa:'idle'}},at:[[.55,x=>{x.shake(.7);x.snd('schianto');const p=x.L(0,1,Z);x.fx.ring(p,'#aef7e6',2.4,.5);x.fx.burst(p,'#d8fff4',40,3)}],[.62,x=>{const a=x.A[g];a.w=null;a.posa='sbalzo'}]],cam:rel(g,[2.4,1.1,-1.7],[2.2,1.1,-1.5],[0,.95,0],{fov:46,ref:g})});
riprova(F,'riprova2','corre2','Troppo tardi');
return esce(F,{io:io({at:[.5,.6]}),[g]:{at:[-.3,0],yaw:0,to:null}},{libere:[['vola','fine'+(R('fine').length-2)]],oggetti(X){const O=[];for(let i=0;i<(PHONE?16:26);i++){const m=new T.Mesh(new T.TorusGeometry(3.2+.5*Math.sin(i*2.1),.018+.05*((i*7)%5)/5,5,40,1.3+(i%4)*.35),new T.MeshBasicMaterial({color:i%3?'#bff6e8':'#ffffff',transparent:true,opacity:.34+.07*(i%4),depthWrite:false}));m.frustumCulled=false;O.push([m,t=>{const q=F.quadro;if(!q)return;m.visible=!(X.i>=F.I.dentro&&X.i<F.I.tardi);const p=q.L(0,0,Z+3.4);m.position.set(p.x,suolo(p.x,p.z)+.1+i*(PHONE?.30:.19)+.06*Math.sin(t*2+i),p.z);m.rotation.set(PI/2,0,t*(1.3+(i%5)*.25)+i*1.9)}])}F.quadro=X.q0;return O}})}};
