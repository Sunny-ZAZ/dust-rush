// Da dieci centimetri: le scene in cui il Traveller è minuscolo. Chi passa resta alta come sempre: siamo noi a essere piccoli.
// Copione: "== nome ; cast=chi ; mini=1", poi "* prima", "* grida", "* zitto" con le battute di ciascun ramo
import {cl,PHONE} from './kit.js';
export const KM=.06;
const mi=(a,b,la,lb,o={})=>({k:'mi',a,b:b||a,la,lb:lb||la,fov:46,...o}),PI=Math.PI;
/** un passo pesante: la terra trema, la polvere salta */
const tonfo=(x,p,f=1)=>{x.shake(.55*f);x.snd(f>1?'schianto':'tonfo');const q=x.L(p[0],0,p[1]);for(let i=0;i<(PHONE?14:30);i++){const a=i*2.4,v=(.12+Math.random()*.5)*f;x.fx.p(q.x+Math.sin(a)*.05,q.y+.012,q.z+Math.cos(a)*.05,Math.sin(a)*v,.10+Math.random()*.4*f,Math.cos(a)*v,i%3?'#8a7a5c':'#5c6a3a',.010+Math.random()*.016,.5+Math.random()*.6,.9,2.2)}};
export const minuscola=s=>{const g=s.cast[0],R={prima:[],grida:[],stivale:[],zitto:[]};let r='prima';for(const q of s.L){if(q.d){if(R[q.d])r=q.d;continue}R[r].push(q)}
const P=R.prima,G=R.grida,Z=R.zitto,B=R.stivale,[,g2,g3]=s.cast,say=q=>q?{say:[q.w,q.t],em:q.em}:{},io=o=>({at:[0,0],yaw:PI,k:KM,to:null,posa:'su',via:0,...o}),passi=(t0,n,d,z)=>[...Array(n)].map((_,i)=>[t0+i*d,x=>tonfo(x,z(i),.8)]);
const I={},S=[],add=(n,o)=>{I[n]=S.length;S.push(o)};
add('erba',{d:3.4,...say(P[0]),act:{io:io({em:'meraviglia'}),[g]:{at:[.3,-9],yaw:0,to:null,posa:'idle'}},cam:mi([.34,.045,.40],[.20,.065,.29],[0,.075,0],[0,.085,0],{fov:44})});
add('tuono',{d:2.6,...say(P[1]),act:{io:{em:'dubbio',posa:'idle'}},at:passi(.25,3,.8,()=>[.4,-.6]),cam:mi([-.13,.095,-.25],[-.11,.095,-.22],[0,.088,0],0,{fov:34})});
add('arriva',{d:3.6,...say(P[2]),act:{[g]:{at:[.05,-6.2],yaw:0,walk:[.05,-1.5],sp:1.45,to:null},io:{posa:'idle',em:'choc',guarda:g}},at:passi(.2,7,.52,i=>[i%2?.12:-.05,-5.4+i*.65]),cam:mi([.075,.052,.30],[.055,.060,.25],[.03,.42,-3],[.03,.86,-2.2],{fov:58,foc:.9})});
add('paura',{d:1.8,...say(P[3]),act:{io:{em:'paura',posa:'ferma',guarda:g}},cam:mi([.10,.090,-.22],[.085,.092,-.19],[0,.090,0],0,{fov:34})});
const sopra=(r0,r1,v)=>({w:g,r:t=>r0+(r1-r0)*cl(t*v)});
add('scelta',{scelta:[['Grida: «Quaggiù!»','grida'],...(B.length?[['Aggrappati allo stivale','stivale']]:[]),['Non dire niente','zitto']],tempo:12,act:{io:io({em:'paura',posa:'ferma',guarda:g}),[g]:{at:[0,-.5],yaw:0,to:null,posa:'idle'}},piede:{w:g,r:t=>.86-.26*cl(t/10)+.012*Math.sin(t*1.6)},cam:mi([.25,.034,.25],[.22,.036,.22],[0,.118,0],0,{fov:62}),on:x=>{x.snd('vento');x.musica(.25)}});
// ---- si fa sentire
add('grida',{d:1.7,...say(G[0]),act:{io:io({em:'grido',posa:'braccia',guarda:g})},piede:sopra(.86,.76,.5),cam:mi([.13,.070,-.24],[.11,.075,-.20],[0,.088,0],0,{fov:36})});
add('ferma',{d:2.2,...say(G[1]),act:{io:{em:'sforzo',posa:'ferma'}},piede:{w:g,r:t=>t<.18?.76-.16*(t/.18):.60+.07*Math.min(1,(t-.18)*1.4)},at:[[.18,x=>{x.shake(.35);x.snd('vento');const q=x.L(0,0,0);for(let i=0;i<26;i++){const a=i*2.4;x.fx.p(q.x+Math.sin(a)*.05,q.y+.03,q.z+Math.cos(a)*.05,Math.sin(a)*.5,.05,Math.cos(a)*.5,'#cfe6c8',.010,.7,.2,2)}}]],cam:mi([.36,.060,.24],[.33,.060,.22],[0,.110,0],0,{fov:54})});
add('china',{d:2.8,...say(G[2]),act:{[g]:{at:[.10,-1.05],yaw:0,posa:'ginocchio',to:'io'},io:{em:'choc',posa:'idle',guarda:g}},cam:mi([-.10,.060,.34],[-.08,.065,.29],[.06,.50,-.9],[.06,.60,-.9],{fov:62,foc:1.2})});
if(G[3])add('dalto',{d:2,...say(G[3]),act:{io:{em:G[3].em,posa:'idle',guarda:g}},cam:mi([.10,.62,-.52],[.08,.50,-.42],[0,.055,0],0,{fov:17})});
if(G[4])add('riso',{d:2,...say(G[4]),act:{[g]:{to:'io'}},cam:{k:'cu',w:g,s:.42,d:1.15}});
add('torna',{d:2.6,act:{io:{at:[.35,.15],yaw:PI,em:'gioia',cresce:1,posa:'esulta',to:g,guarda:null},[g]:{posa:'idle',to:'io',em:'gioia'}},at:[[.15,x=>{x.snd('ali');const p=x.L(.35,.1,.15);x.fx.ring(p,'#8ff5e0',2.2,.7);x.fx.burst(p,'#c8fff0',30,3)}]],cam:{k:'xy',a:[2.6,1.35,1.9],b:[2.3,1.4,1.6],la:[.2,1.0,-.4],lb:[.2,1.1,-.4],fov:40},fine:1});
// ---- si aggrappa ai lacci e arriva fino alle amiche di lei: ascolta, poi deve scappare fra i loro passi
if(B.length){const attesa=(p,r)=>({w:g,p,r}),amiche={[g]:{at:[.1,-2.2],yaw:0,posa:'idle',to:g2},[g2]:{at:[-1.15,-2.5],yaw:.75,posa:'idle',to:g,via:0},[g3]:{at:[1.2,-2.5],yaw:-.75,posa:'idle',to:g,via:0}};
add('stivale',{d:2.4,...say(B[0]),act:{io:io({su_:g,em:'deciso',posa:'afferra'})},piede:sopra(.80,.72,.5),at:[[.05,x=>x.snd('salto')]],cam:mi([.26,.20,.26],[.23,.21,.23],[0,.285,.03],0,{fov:54})});
add('viaggio',{d:3.6,act:{io:{su_:g,em:'entusiasta',posa:'afferra'},[g]:{at:[0,-7],yaw:0,walk:[0,-1.2],sp:1.5,posa:'idle'}},at:[...passi(.3,6,.55,i=>[.05,-6.6+i*.8]),[.1,x=>x.snd('vento')]],cam:mi([.52,.05,.46],[.44,.06,.50],[0,.045,0],0,{fov:46,segue:'io'})});
add('amiche',{d:3.4,...say(B[1]),act:{...amiche,io:io({su_:null,em:'meraviglia',posa:'idle',guarda:g2})},cam:mi([.075,.034,.36],[.06,.036,.32],[0,.72,-2.4],[0,.78,-2.4],{fov:60,foc:1.4})});
add('parla2',{d:2.6,...say(B[2]),cam:{k:'cu',w:g3,s:.4,d:1.15}});
add('parla3',{d:2.4,...say(B[3]),cam:{k:'cu',w:g,s:-.4,d:1.15}});
add('ascolta',{d:1.8,...say(B[4]),act:{io:{em:'choc',posa:'think'}},cam:mi([.095,.088,-.20],[.082,.090,-.175],[0,.088,0],0,{fov:34})});
add('fuga1',{scelta:[['Corri adesso','sbaglio'],['Aspetta il passo','passa']],tempo:9,suggerimento:'Il piede si sta muovendo',act:{...amiche,io:io({em:'paura',posa:'ferma',guarda:g,su_:null})},piede:attesa([.17,.02],t=>.80-.10*cl(t/9)+.02*Math.sin(t*2.4)),cam:mi([-.24,.036,.27],[-.21,.038,.24],[.05,.105,0],0,{fov:60})});
add('passa',{d:1.5,act:{io:{em:'sforzo',posa:'ferma'}},piede:attesa([.17,.02],t=>t<.2?.70:.70*(1-cl((t-.2)/.3)**2)),at:[[.5,x=>tonfo(x,[.17,.02],1)]],cam:mi([-.24,.036,.27],[-.22,.040,.25],[.05,.085,0],0,{fov:56})});
add('fuga2',{scelta:[['Corri adesso','libero'],['Aspetta ancora','sbaglio']],tempo:6,suggerimento:'Il piede è fermo a terra',act:{io:{em:'deciso',posa:'guardia',guarda:null}},piede:attesa([.17,.02],()=>0),cam:mi([-.20,.040,.26],[-.18,.042,.23],[.03,.080,0],0,{fov:52})});
add('libero',{d:2.3,act:{io:{walk:[-.42,.95],sp:.52,em:'sforzo'}},piede:attesa([.17,.02],()=>0),cam:mi([-.55,.060,1.25],[-.62,.065,1.35],'io','io',{fov:40})});
add('lontano',{d:2.8,...say(B[5]),fine:1,act:{...amiche,io:{at:[-1.4,2.3],yaw:.5,em:'serio',cresce:1,posa:'idle',to:null,guarda:null}},at:[[.15,x=>{x.snd('ali');x.fx.ring(x.L(-1.4,.1,2.3),'#8ff5e0',2.2,.7)}]],cam:{k:'xy',a:[-2.5,1.45,4.5],b:[-2.3,1.5,4.2],la:[-1.35,1.15,2.1],lb:[-1.35,1.2,2.1],fov:40}});
/* un passo falso, uno solo: lei non se ne accorge e lo schermo si spegne all'impatto */
add('sbaglio',{d:.62,act:{io:{em:'paura',posa:'sbalzo',guarda:g}},piede:attesa([.02,0],t=>.66*(1-cl(t/.62)**2)*.6+.27),cam:mi([.075,.075,-.19],[.065,.078,-.165],[0,.090,0],0,{fov:36})});
add('nero2',{d:.8,nero:1,act:{io:{via:1}},on:x=>{x.shake(.8);x.snd('schianto')}});
add('riprova2',{nero:1,scelta:[['Riprova','fuga1']],titolo:'Passo falso'})}
// ---- non dice niente: lei non saprà mai che c'era qualcuno
add('zitto',{d:1.5,act:{io:io({em:'paura',posa:'su',guarda:g})},piede:sopra(.86,.74,.6),cam:mi([.20,.024,.17],[.17,.024,.145],[0,.135,.01],[0,.125,.01],{fov:64}),on:x=>x.zitto()});
add('occhi',{d:1.05,act:{io:{em:'choc',posa:'ferma',guarda:g}},piede:sopra(.80,.70,.9),cam:mi([.055,.072,-.165],[.045,.076,-.14],[0,.090,0],0,{fov:34})});
add('schiaccia',{d:1.9,piede:{w:g,r:t=>t<.15?.70:.70*(1-cl((t-.15)/.34)**2)},at:[[.43,x=>{x.A.io.via=1}],[.49,x=>{tonfo(x,[0,0],2.8);x.snd('tonfo')}]],cam:mi([.40,.040,.27],[.36,.038,.24],[0,.095,0],0,{fov:54})});
add('buio',{d:.9,nero:1,act:{io:{via:1}}});
add('ignara',{d:3.4,...say(Z[0]),orma:[0,0],act:{[g]:{at:[.12,.75],yaw:.1,walk:[.6,6],sp:1.1,to:null,posa:'idle'}},at:passi(.35,4,.56,i=>[.2+i*.1,1.1+i*.75]),cam:mi([-.62,.13,-.42],[-.56,.15,-.46],[.10,.36,1.5],[.22,.62,2.6],{fov:46,foc:3.2})});
add('riprova',{nero:1,scelta:[['Riprova','scelta']],titolo:'Non ti ha visto',act:{io:{via:1}}});
/* saltare porta alla scelta, mai oltre; dopo la scelta porta alla sua conclusione */
return{mini:1,cast:{io:io(),[g]:{at:[.3,-9],yaw:0,to:null}},shots:S,I,salta:i=>i>=I.grida&&i<=I.torna||i>=I.libero&&i<=I.lontano?null:S.findIndex((q,j)=>j>=i&&q.scelta)}};
