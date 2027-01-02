// In famiglia: la resistenza (si consuma sotto le scarpe, torna dormendo) e i giochi con Aera e la mamma
import {uscita} from './uscite.js';import {T,V,PI,cl,ss,damp,posa} from './base.js';import {suono} from './suoni.js';import {passaSopra,frase} from './mosse.js';
const el=(c,h,p=document.querySelector('#ui'))=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;p.append(d);return d},caso=a=>a[Math.random()*a.length|0],mis=a=>a.map(q=>[Math.random(),q]).sort((x,y)=>x[0]-y[0]).map(q=>q[1]);
/** quanto regge: 0-100. cala() dice true quando arriva a zero */
export function resistenza(G){G.S.res??=100;const b=el('resi','<span>Resistenza</span><s><u></u></s><b></b>',G.H);let v=-1;const mostra=()=>{const n=Math.ceil(G.S.res??100);if(n==v)return;v=n;b.children[1].firstChild.style.width=n+'%';b.lastChild.textContent=n+'%';b.classList.toggle('poca',n<=25)};mostra();/* se si carica un altro salvataggio la barra lo segue */setInterval(mostra,700);
G.cala=(n,min=0)=>{G.S.res=Math.max(min,Math.min(G.S.res??100,100)-n);mostra();b.classList.add('colpo');clearTimeout(b.t_);b.t_=setTimeout(()=>b.classList.remove('colpo'),2600);return G.S.res<=0};
G.riposa=n=>{G.S.res=Math.min(100,(G.S.res??100)+n);mostra()};
/** a zero: resta spiaccicato per terra dov'e'. Niente sangue, niente fretta: ci si rialza quando si preme Rigenera */
G.stramazza=async(P,macchia)=>{const R=G.R,io=G.io;P=P?.clone()||io.pos.clone();R.stop(0);R.barra();G.basta=0;G.sguardo=null;io.em='choc';G.S.ko=(G.S.ko||0)+1;suono('squash',1.5);suono('perso');const h=el('ko',`<div><b>${caso(macchia?['Sei morto: una macchia sul pavimento!','Sei morto: di te resta una sbavatura!','Sei morto: nemmeno una frittella, una macchia!']:['Sei un adesivo!','Piatto come un francobollo!','Game over, frittella!','Spiaccicato!'])}</b><span>${G.soli?.nomeKO?'Colpa di '+(G.soli.nomeKO=='Mom'?'mamma':/woman/.test(G.soli.nomeKO)?'una passante':G.soli.nomeKO)+' · ':''}K.O. numero ${G.S.ko}${G.S.ko>1?'':' · il primo non si scorda mai'}${macchia?' · Resti qui finché non ti rigeneri':''}</span></div><button>Rigenera</button>`);let ok=0;const vai=()=>{ok=1};h.querySelector('button').onclick=vai;const kd=e=>{if(e.code=='Enter'||e.code=='Space')vai()};addEventListener('keydown',kd);const t0=G.t,a0=Math.atan2(G.camP.x-P.x,G.camP.z-P.z);/* dall'alto, vicino; quando arriva qualcuna si guarda di fianco, bassi, cosi' si vede la scarpa */const vista=w=>{const t1=G.t;G.cine(()=>{const a=w==null?a0+(G.t-t0)*.10:w+.12*Math.sin((G.t-t1)*.5),r=w==null?.215:.40,x=Math.sin(a),z=Math.cos(a);return[V(P.x+x*r,P.y+(w==null?.125:.085),P.z+z*r),V(P.x+x*.012,P.y+(w==null?.020:.030),P.z+z*.012),w==null?44:46]});G.P.taglio=1};vista();{const q=G.soli,t=q&&!R.bot&&!q.ind_&&frase(q,'k');if(t)G.aspetta(1.1).then(()=>{if(!ok)R.dillo(q,t)})}
/* *//* chi passa non sa che e' li' per terra: ogni tanto qualcuna gli cammina sopra. Solo donne adulte con le scarpe, una alla volta */const fo=G.mondo?.fo,adatta=p=>p&&p!=io&&!p.uomo&&!p.bimbo&&!p.scalzo&&!p.seduto&&p.root.visible&&p.root.parent&&Math.abs(p.pos.y-P.y)<.12,ultime=[];
const chi=()=>{const L=Object.values(R.A).filter(p=>adatta(p)&&!p.gente).map(p=>[p]);if(G.luogo.nome!='casa')for(const a of fo?.L||[])if(a.P&&!a.bimbo&&!a.c.uomo&&!a.tieni&&!a.ferma&&a.clip!='siede'&&!a.sedia&&adatta(a.P)&&!L.some(q=>q[0]==a.P))L.push([a.P,a]);return L.map(q=>[q[0].pos.distanceTo(P)+(ultime.includes(q[0])?6:0)+Math.random()*2,...q]).filter(q=>q[0]<16).sort((x,y)=>x[0]-y[0])[0]};
/* una strada libera che passa proprio li' */const strada=p=>{const v=Math.atan2(P.x-p.pos.x,P.z-p.pos.z);for(const d of[0,.4,-.4,.9,-.9,1.5,-1.5,2.3,-2.3,PI]){const w=v+d;let ok_=1;for(const s of[-1.4,-.7,.45]){const x=P.x+Math.sin(w)*s,z=P.z+Math.cos(w)*s,l=R.libero(x,z,.19);if(Math.hypot(l[0]-x,l[1]-z)>.04){ok_=0;break}}if(ok_)return w}return null};
let pross=G.t+2.6,n=0;try{while(!ok){await G.finche(()=>ok||G.t>pross||R.bot&&G.t-t0>.4,1e9);if(ok||R.bot)break;pross=G.t+4+Math.random()*4;const q=chi();if(!q)continue;const[,p,a]=q,w=strada(p);if(w==null)continue;ultime.unshift(p);ultime.length=Math.min(2,ultime.length);if(a){a.tieni=1;a.ferma=1;p.gente=a}G.basta=0;const y0=p.yaw;try{p.meta=null;n++;const gira=()=>{if(ok)G.basta=1};const lt=w+PI/2,lb=k=>{const x=P.x+Math.sin(k)*.4,z=P.z+Math.cos(k)*.4,l=R.libero(x,z,.06);return Math.hypot(l[0]-x,l[1]-z)};vista(lb(lt)<=lb(lt+PI)?lt:lt+PI);const passa=passaSopra(G,p,{piatto:1,muta:1,yaw:w,da:1.5});while(1){const r=await Promise.race([passa.then(()=>1),G.aspetta(.1).then(()=>0)]);gira();if(r)break}/* tira dritto senza accorgersene */if(!ok){const[x,z]=R.libero(p.pos.x+Math.sin(w)*.9,p.pos.z+Math.cos(w)*.9,.2);p.meta=V(x,0,z);p.va=1;p.gc='walk_female';await G.finche(()=>!p.meta||ok,1.6)}}finally{p.meta=null;p.vv=0;p.guarda=null;G.basta=0;io.em='choc';if(a){a.x=p.pos.x;a.z=p.pos.z;a.yaw=p.yaw;a.tieni=0;a.ferma=0}}if(!ok)vista();pross=G.t+3.5+Math.random()*4}G.S.pestoKO=(G.S.pestoKO||0)+n}finally{h.remove();removeEventListener('keydown',kd)}suono('stacca');suono('gomma',.8);G.S.res=60;mostra();suono('fatto');G.cuoriNo=0;io.em='sforzo'}}
/** l'occhio: un tocco e resta solo il gioco, un altro e torna tutto. Le scelte e "Basta così" non spariscono mai */
export function occhio(G){const ui=document.querySelector('#ui'),A='<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',b=document.createElement('button');b.className='occhio';b.type='button';const metti=v=>{G.pulita=v;ui.classList.toggle('pulita',v);b.innerHTML=A+(v?'':'<path d="M4 20 20 4"/>')+'</svg>';b.setAttribute('aria-label',v?'Mostra scritte e tasti':'Nascondi scritte e tasti');b.setAttribute('aria-pressed',v)};for(const n of['pointerdown','touchstart','mousedown'])b.addEventListener(n,e=>e.stopPropagation(),{passive:true});for(const n of['pointerdown','touchstart','mousedown'])b.addEventListener(n,e=>e.stopPropagation(),{passive:true});b.onclick=e=>{e.stopPropagation();suono('tasto');metti(!G.pulita);b.blur()};addEventListener('keydown',e=>{if(e.code=='KeyH'&&!e.repeat&&e.target.tagName!='INPUT'&&G.gioca_!==0)metti(!G.pulita)});metti(false);ui.append(b)}
/* ---- i giochi ---- */
const NOMI={roulette:'La roulette',altalena:'L\'altalena',singhiozzo:'Il singhiozzo',frullatore:'Il frullatore',promessa:'L\'ultima, promesso',votazione:'Ai voti',buonanotte:'La buonanotte',cancella:'La gomma da cancellare',dentifricio:'Il dentifricio',finalissima:'Il gran finale',tribunale:'Il tribunale',grazia:'La grazia (forse)',trapano:'Il trapano',mortaio:'Il mortaio',goccia:'La goccia',straccio:'Lo straccio',rincorsa:'I salti',dimenticato:'Si dimentica di te',demolizione:'La demolizione',firma:'La firma',tallone:'Il giro di tacco',picchio:'Il picchio',vite:'La vite',marcia:'La marcia',valanga:'La valanga',raffica:'La raffica',raschia:'Raschiare la suola',telefonata:'La telefonata',spegni:'Spegni la cicca',illusione:'L\'illusione',trono:'Il trono',martello:'Il martello',terremoto:'Il terremoto',pressa:'La pressa',sigillo:'La ceralacca',metronomo:'Il metronomo',slalom:'Lo slalom',ripensamento:'Il ripensamento',cometa:'La cometa',tapis:'Il tapis roulant',colonna:'La colonna',salsa:'La salsa',briciola:'La briciola',wifi:'Cerca il campo',tris:'Il tris',konami:'Il codice segreto',selfie:'Il selfie',semina:'La semina',bilancia:'La bilancia',aspira:'L\'aspirapolvere',minestrone:'Il minestrone',telecomando:'Il telecomando',dj:'La DJ',campana:'La campana',cruscotto:'Il cruscotto',ferro:'Il ferro da stiro',biscotto:'Lo stampino',tappeto:'La piega del tappeto',ninna:'La ninna nanna',incolla:'La gomma',moonwalk:'Il moonwalk',rimbalzo:'La palla che rimbalza',twist:'Il twist',uva:'Pigiare l\'uva',matterello:'Il matterello',bussa:'Toc toc',batticuore:'Il batticuore',pendolo:'Il pendolo',uncinetto:'L\'uncinetto',valzer:'Il valzer',respiro:'Il respiro'};
const SUE={aera:['tallone','roulette','altalena','singhiozzo','frullatore','promessa','votazione','buonanotte','cancella','dentifricio','finalissima','tribunale','grazia','trapano','mortaio','goccia','straccio','rincorsa','dimenticato','demolizione','firma','vite','marcia','valanga','picchio','raffica','spegni','raschia','illusione','trono','telefonata','martello','terremoto','ripensamento','cometa','tapis','briciola','slalom','wifi','tris','konami','selfie','telecomando','dj','campana','cruscotto','moonwalk','rimbalzo','twist','uva','incolla'],madre:['tallone','roulette','altalena','singhiozzo','frullatore','promessa','votazione','buonanotte','cancella','dentifricio','finalissima','tribunale','grazia','trapano','mortaio','goccia','straccio','rincorsa','dimenticato','demolizione','firma','picchio','vite','valanga','marcia','spegni','telefonata','raschia','trono','illusione','raffica','pressa','sigillo','colonna','ripensamento','briciola','salsa','semina','bilancia','aspira','minestrone','ferro','biscotto','tappeto','ninna','matterello','bussa','batticuore','pendolo','uncinetto','respiro']};
const uno=(R,k,m)=>(R.G.bastaP=0)||R.sotto(k,{mosse:[m],solo:1});
/** scegli tu lo stile, tre alla volta */
async function stile(R,k){let L=mis(SUE[k]),i=0;for(;;){const s=await R.scegli([...L.slice(i,i+3).map(m=>[NOMI[m],m]),['Altri…','+'],['Basta così','no']]);if(s=='no')return;if(s=='+'){i=i+3>=L.length?0:i+3;continue}await uno(R,k,s);if(R.bot)return}}
/** lei ne pensa una: se indovini si ferma a guardarti, se sbagli la prova su di te */
async function indovina(R,k){const G=R.G;await R.d(k=='aera'?'aera furba: I am thinking of a move. Guess right and you walk away dry.':'madre sorriso: Guess which one I am thinking of, dear. No peeking.');let p=0;for(let i=0;i<(R.bot?1:3);i++){const T=mis(SUE[k]).slice(0,3),g=caso(T),s=await R.scegli([...T.map(m=>[NOMI[m],m]),['Basta così','no']]);if(s=='no')break;if(s==g){p++;suono('fatto');await R.d(k=='aera'?'aera choc: How? How do you always know?':'madre gioia: Clever boy! You got that from me.')}else{await R.d(k=='aera'?`aera risata: Wrong! Wrong, wrong, wrong. Hold still!`:'madre dolce: Not quite, sweetheart. Close your eyes.');await uno(R,k,g)}}G.avviso(`Indovinate: ${p}`,2.5)}
/** un due tre stella: ci si muove solo quando e' voltata */
async function stella(R,k){const G=R.G,p=R.p(k),io=G.io;await R.d(k=='aera'?'aera gioia: Red light, green light! Move when I look, and you are pancake.':'madre risata: I used to be the champion of this game. Ready?');await R.piccolo();const vince=await(async()=>{const c=p.pos.clone(),a=Math.atan2(io.pos.x-c.x,io.pos.z-c.z);let q=null;for(const d of[0,.5,-.5,1,-1,1.6,-1.6]){const w=[c.x+Math.sin(a+d)*1.5,c.z+Math.cos(a+d)*1.5],l=R.libero(...w,.05),e=Math.hypot(l[0]-w[0],l[1]-w[1]);if(!q||e<q[2]-.03)q=[...l,e]}G.buio=1;await G.aspetta(.3);io.pos.set(q[0],G.luogo.suolo?.(q[0],q[1])??0,q[1]);io.yaw=Math.atan2(c.x-q[0],c.z-q[1]);G.yaw=io.yaw+PI;G.v.set(0,0,0);G.buio=0;G.modo='libero';R.stop(1);G.basta=0;const via=Math.atan2(q[0]-c.x,q[1]-c.z),y=[via+PI,via];let gua=0,t=2.2,gi=0,es=0,to=70;const pp=io.pos.clone();R.ob('Raggiungi la sua scarpa: fermo quando si gira!');p.meta=null;p.fa_=dt=>{p.yaw+=Math.atan2(Math.sin(y[gua]-p.yaw),Math.cos(y[gua]-p.yaw))*(1-Math.exp(-7*dt));p.posa(posa('idle_subtle',p.t),8,dt);p.applica();const m=io.pos.distanceTo(pp)/dt;pp.copy(io.pos);to-=dt;gi+=dt;if((t-=dt)<0){gua=1-gua;gi=0;t=gua?1.3+Math.random()*1.2:1.6+Math.random()*2;p.guarda=gua?io:null;suono(gua?'preso':'tasto')}R.barra(gua?'Ti guarda: fermo!':'Vai!',gua?1:cl(t/3),gua?'all':'');/* un attimo di tolleranza mentre si volta */if(gua&&gi>.55&&m>.035)es=2;if(Math.hypot(io.pos.x-p.pos.x,io.pos.z-p.pos.z)<.24||R.bot)es=1;if(to<0)es=3;if(G.basta)es=4};await G.finche(()=>es,1e9);p.fa_=null;p.guarda=null;R.barra();R.ob();R.stop(0);G.basta=0;return es})();if(vince==1){suono('fatto');await R.d(k=='aera'?'aera sorpresa: You touched my shoe! That does not count. Fine. It counts.':'madre gioia: You made it! Champion of the living room!')}else if(vince==2){await R.d(k=='aera'?'aera furba: You moved! I saw that. You know the rules.':'madre furba: I saw that foot, young man. Come here.');await R.sotto(k,{forte:k=='aera'})}else if(vince==3)await R.d(k=='aera'?'aera sorriso: Too slow. I am getting old over here.':'madre dolce: Dinner will be cold before you arrive, dear.')}
/** sasso carta forbice, al meglio di tre */
async function morra(R,k){const G=R.G,W={sasso:'forbice',carta:'sasso',forbice:'carta'};await R.d(k=='aera'?'aera gioia: Rock, paper, scissors. Loser goes under the shoe for one round.':'madre sorriso: Rock, paper, scissors. Loser does the dishes.');let a=0,b=0;for(let i=0;i<9&&a<2&&b<2;i++){const m=await R.scegli([['Sasso','sasso'],['Carta','carta'],['Forbice','forbice']]),l=caso(Object.keys(W));if(W[m]==l)a++;else if(W[l]==m)b++;suono(m==l?'tasto':W[m]==l?'fatto':'perso');G.avviso(`Tu ${m} · ${k=='aera'?'Aera':'Mamma'} ${l} — ${a} a ${b}`,2.2);await G.aspetta(R.bot?.02:1.5)}if(a>b)await R.d(k=='aera'?'aera choc: Best of five! Best of seven! Come back here!':'madre risata: All right, all right. I will wash, you dry.');else{await R.d(k=='aera'?'aera furba: I win! You know what that means. Shrink!':'madre furba: The kitchen is that way, champion.');if(k=='aera'&&await R.scegli([['Va bene, rimpicciolisco','si'],['Un\'altra volta','no']])=='si'){await R.piccolo();await uno(R,k,caso(SUE.aera))}else if(k!='aera')await R.ritmo('Lava i piatti a tempo',{n:12})}}
async function ballo(R,k){await R.d(k=='aera'?'aera gioia: This is my song! Get up, get up, get up!':'madre gioia: Your father and I danced to this one. Come, I will lead.');const v=await R.ritmo('Ballate insieme',{n:24,bpm:k=='aera'?124:92});await R.d(v>.6?(k=='aera'?'aera risata: You have moves! Hidden, terrible, wonderful moves.':'madre dolce: You did not step on my feet once. Unlike some people.'):(k=='aera'?'aera sorriso: That was awful. Again tomorrow?':'madre risata: Ouch! Now we are even for all those little accidents.'))}
/** la mamma ha perso un orecchino: solo chi e' piccolo lo trova */
async function orecchino(R,k){const G=R.G;await R.d('madre sorpresa: My earring! It rolled away somewhere. Could my smallest detective help?');await R.piccolo();G.modo='libero';const P=[];for(let i=0;i<3;i++)P.push(R.libero(-2+Math.random()*4,-.5+Math.random()*2.6,.05));await R.raccogli('borsa',P,'Cerca sotto i mobili');await R.d('madre gioia: You found it! What would I do without you?');G.S.soldi=(G.S.soldi||0)+5;G.avviso('+5 € · mancia della mamma',2.5)}
async function racconta(R,k){await R.d(caso(k=='aera'?['aera dolce: Remember when you hid in my rain boot for a whole afternoon? I walked to school with you.\nio sorriso: Best trip of my life.\naera risata: You came out flat as a stamp!','aera curiosa: What is it like down there? Do my shoes look scary?\nio sorriso: Like two ships coming into port.\naera gioia: Ships! I am naming them.']:['madre dolce: The first time you shrank, I looked for you for three hours.\nio sorpresa: Where was I?\nmadre risata: Under my slipper, dear. Fast asleep.','madre sorriso: Your grandmother could do it too, you know. She once sailed a teacup.\nio curiosa: Across the kitchen?\nmadre dolce: Across the harbour.']))}
async function passeggiata(R,k,zitta){const G=R.G;if(!zitta)await R.d(k=='aera'?'aera furba: All aboard! Hold on to the laces, no refunds.':'madre dolce: Hold on tight, dear. I will walk slowly.');await R.piccolo();const c=R.p(k).pos;const via=[];for(let i=1;i<=4;i++){const a=i*1.5;via.push(R.libero(cl(c.x+Math.sin(a)*1.2,-3,3),cl(c.z+Math.cos(a)*1.1,-1.5,2.8),.24))}await R.scarpa(k,via,{});}
/** la sfilata: si cambia davvero le scarpe, ognuna ha la sua suola, e il voto lo dai tu da sotto */
async function sfilata(R,k){const G=R.G,T=mis([['I texani','texani','aera furba: Cowboy boots! This carpet is not big enough for the both of us.'],['Le alte di tela','alta','aera gioia: High tops! Diamond pattern underneath. You will know it by heart.'],['Gli stivali col tacco','stivali','aera furba: Tall boots. Very serious. You are about to be very flat.'],['Le derby','derby','aera sorriso: Derby shoes, polished twice. Do not leave a smudge, smudge.'],['Le scarpe da sentiero','trail','aera gioia: Trail shoes! Made for rocks, mud and brothers.'],['Gli zoccoli','zoccoli','aera risata: Clogs! Look underneath, there are tiny hearts. See? I do care.'],['Le retro','terrazza','aera curiosa: Retro trainers, wavy sole. Want the wave?'],['Le scarpe senza lacci','slip','aera furba: Slip ons with stars on the sole. Ready to see stars?'],['I tacchi','tacchi','aera furba: Heels! I walk like a queen and wobble like a duck. Hold still, carpet.'],['Gli anfibi','parigine','aera sorriso: Combat boots. Big grip, big attitude, very tiny brother.'],['Gli stivali','botte','aera curiosa: Boots. Heavy, elegant, a little dramatic. Rate the sole!'],['Le sneaker','sneaker','aera gioia: Sneakers! Fresh out of the box. You get the first print.'],['Le sneaker lilla','leggings','aera gioia: Lilac low-tops! Flat, clean, and you noticed them immediately, right?'],['Gli stivali da pioggia','pioggia','aera risata: Rain boots! Squeaky, waterproof, completely unnecessary.'],['I sandali di casa','casa','aera sorriso: My house sandals. Comfy, cork, and surprisingly good at finding you.']]),voti=[];const fam=R.p(k)?.fam;await R.d('aera furba: Welcome to the shoe show! You are the red carpet.');while(T.length){const s=await R.scegli([...T.slice(0,3).map((q,i)=>[q[0],i]),[voti.length?'Fine sfilata':'Niente','no']]);if(s=='no'||s==null)break;const[n,v,d]=T.splice(s,1)[0],q=R.p(k),x=q.pos.x,z=q.pos.z,y=q.yaw;G.buio=1;await G.aspetta(.35);await R.metti(k,x,z,y,{abito:'aera_'+v});G.buio=0;await R.d(d);await uno(R,k,caso(['selfie','lente','timbro','twist']));if(G.bastaP){G.bastaP=0;break}const w=await R.scegli([['Dieci e lode!',10],['Sette, dai',7],['Quattro. Pizzica.',4]]);voti.push([n,w]);await R.d(w==10?'aera gioia: Ten! I am never taking these off.':w==7?'aera sorriso: Seven? Hm. I will accept seven.':'aera choc: Four? Four! Somebody here has no taste.');if(R.bot&&voti.length>1)break}if(voti.length){const m=voti.slice().sort((a,b)=>b[1]-a[1])[0];(G.S.sfilata??={})[m[0]]=m[1];G.avviso(`Vincono: ${m[0].toLowerCase()} · ${m[1]}/10`,3)}const q=R.p(k);if(q){G.buio=1;await G.aspetta(.35);await R.metti(k,q.pos.x,q.pos.z,q.yaw);G.buio=0;if(fam&&R.p(k))R.p(k).fam=1}}
/** ripeti i passi: batte i piedi in sequenza, tu la rifai. Ogni giro uno in piu' */
async function sequenza(R,k){const G=R.G,p=R.p(k);await R.d('aera furba: Watch my feet and repeat. One mistake and you become the dance floor.');await R.piccolo();const c=p.pos.clone(),f=V(Math.sin(p.yaw),0,Math.cos(p.yaw)),yaw=p.yaw;p.meta=null;p.guarda=null;let su=null,h=0;p.fa_=dt=>{h=damp(h,su?1:0,su?16:20,dt);p.yaw=yaw;p.posa(posa('idle_subtle',p.t),12,dt);p.applica();const l=su||p.ul_;if(l&&h>.01){p.B[l+'_UpperLeg'].rotateX(.55*h);p.B[l+'_LowerLeg'].rotateX(-.95*h);p.B[l+'_Foot'].rotateX(.40*h);p.root.updateMatrixWorld(true)}if(su)p.ul_=su};const cam=()=>{G.cine(()=>[V(c.x+f.x*1.15,c.y+.20,c.z+f.z*1.15),V(c.x,c.y+.15,c.z),44]);G.P.taglio=1};const batti=async l=>{su=l;await G.aspetta(R.bot?.05:.26);su=null;await G.aspetta(R.bot?.04:.12);suono('passo',1);G.scossa=.12;await G.aspetta(R.bot?.02:.22)};const S_=[];let ok=0;const m0=G.modo;G.modo='film';R.stop(1);G.basta=0;try{cam();for(let i=0;i<2;i++)S_.push(caso('LR'));while(S_.length<7&&!G.basta){S_.push(caso('LR'));R.ob('Guarda i suoi piedi…');await G.aspetta(R.bot?.02:.6);for(const l of S_){if(G.basta)break;await batti(l)}let er=0;for(let i=0;i<S_.length&&!G.basta;i++){R.ob(`Ripeti  ${i}/${S_.length}`);/* davanti a noi la sua destra sta a sinistra */const s=await R.scegli([['◀  Il piede a sinistra','R'],['Il piede a destra  ▶','L'],['Basta così','no']]);if(s=='no'){G.basta=1;break}await batti(s);if(s!=S_[i]){er=1;break}suono('tasto')}if(er||G.basta)break;ok=S_.length;suono('preso')}}finally{p.fa_=null;R.ob();G.cf=null;G.sguardo=null;G.modo=m0;G.P.taglio=1}const via=G.basta;G.basta=0;R.stop(0);G.S.passiR=Math.max(G.S.passiR||0,ok);if(via)return;if(ok>=7)await R.d('aera choc: Seven steps! Did you just out dance me?');else{suono('perso');await R.d('aera risata: Wrong foot! Dance floor time!');await uno(R,k,caso(['twist','moonwalk','tris']))}G.avviso(`Passi ricordati: ${ok}  ·  record ${G.S.passiR}`,3)}
/** il dado della sorella: sei facce, sei destini */
async function dado(R,k){const G=R.G;await R.d('aera gioia: The dice of destiny! No complaints, no refunds.');await R.piccolo();for(let i=0;i<(R.bot?1:5);i++){let n=0;for(let j=0;j<9;j++){n=1+Math.random()*6|0;R.ob('Il dado gira…  '+'⚀⚁⚂⚃⚄⚅'[n-1]);suono('tasto',.5);await G.aspetta(R.bot?.01:.07+j*.03)}R.ob();G.avviso(`È uscito il ${n}`,1.6);if(n==1){await R.d('aera furba: One! One stomp, my choice.');await uno(R,k,caso(SUE.aera))}else if(n==2){await R.d('aera choc: Two. You choose the style. Ugh, fairness.');const T=mis(SUE.aera).slice(0,3);await uno(R,k,await R.scegli(T.map(m=>[NOMI[m],m])))}else if(n==3){await R.d('aera gioia: Three! Free ride on the shoe express!');await passeggiata(R,k,1)}else if(n==4){await R.d('aera curiosa: Four. Up you go, tiny passenger.');await R.presa(k,{})}else if(n==5){await R.d('aera furba: Five! Run!');await R.schiva(k,10,'Schiva i suoi passi!',{v:1.05,attesa:.9})}else{await R.d('aera choc: Six? I owe you a snack. This dice is broken.');G.S.soldi=(G.S.soldi||0)+3;G.avviso('+3 € · merenda pagata da Aera',2.5)}G.basta=0;if(G.bastaP){G.bastaP=0;break}if(await R.scegli([['Tira ancora','si'],['Basta così','no']])=='no')break}}
/** il timer dei biscotti: conti i secondi a mente, da sotto, e dici tu quando sono pronti */
async function timer(R,k){const G=R.G,N=[6,8,10][Math.random()*3|0];await R.d('madre sorriso: The oven timer broke, so you will be my timer. Count with me, dear.');await R.piccolo();let t0=0,d=null,h=null;G.fornoOK=0;G.forno_=()=>{t0=G.t;h=el('tempo','<span></span><button>Din! Sono pronti</button>');const s=h.firstChild;h.lastChild.onclick=()=>{d??=G.t-t0;G.fornoOK=1};(async()=>{while(h?.parentNode&&!G.basta){const t=G.t-t0;s.textContent=t<3?`Biscotti pronti dopo ${N} secondi… ${Math.floor(t)+1}`:`Conta a mente fino a ${N}`;if(R.bot&&t>.5||t>N+5){d??=t;G.fornoOK=1}await G.aspetta(.05)}})()};try{await uno(R,k,'forno')}finally{h?.remove();h=null;G.forno_=null;G.fornoOK=0}if(d==null)return;const e=d-N;G.avviso(`${d.toFixed(1)} secondi su ${N}`,3);if(Math.abs(e)<.7){suono('fatto');await R.d('madre gioia: Golden and perfect! You are better than the old timer.');G.S.soldi=(G.S.soldi||0)+4;G.avviso('+4 € · biscotti perfetti',2.5)}else await R.d(e<0?'madre risata: Still raw, sweetheart! Someone was in a hurry to get out.':'madre sorpresa: Burnt! Were you comfortable under there?')}
/** la lista della spesa: la dice a voce, in inglese, e tu la ricordi */
async function lista(R,k){const G=R.G,T=[['eggs','Uova'],['flour','Farina'],['lemons','Limoni'],['basil','Basilico'],['honey','Miele'],['rice','Riso']],L=caso([[0,2,3,4],[5,1,0,2],[4,3,5,1]]),D={'0234':'madre sorriso: Listen well, dear. Eggs, lemons, basil and honey.','5102':'madre sorriso: Listen well, dear. Rice, flour, eggs and lemons.','4351':'madre sorriso: Listen well, dear. Honey, basil, rice and flour.'};await R.d(D[L.join('')]);let ok=0;for(let i=0;i<L.length;i++){R.ob(`La lista della spesa  ${i+1}/4`);const al=mis([0,1,2,3,4,5].filter(q=>q!=L[i])).slice(0,2),s=await R.scegli(mis([L[i],...al]).map(q=>[T[q][1],q]));if(s==L[i]){ok++;suono('preso')}else{suono('ciak');G.avviso('Era: '+T[L[i]][1],1.6)}}R.ob();if(ok==4){await R.d('madre gioia: Every single one! Keep the change, darling.');G.S.soldi=(G.S.soldi||0)+5;G.avviso('+5 € · resto della spesa',2.5)}else await R.d('madre risata: Good thing I also wrote it down.')}
/** sotto quale scarpa? nasconde una monetina sotto un piede, mischia, e tu indovini */
async function monetina(R,k){const G=R.G,a=k=='aera';await R.d(a?'aera furba: One coin, two shoes. Guess where it is. Guess wrong, and you are the next coin.':'madre sorriso: Watch my feet, dear. The coin is under one of them.');await R.piccolo();let p=0,n=0;for(;n<(R.bot?1:5);n++){const g=caso(['L','R']);for(let i=0;i<(R.bot?1:4);i++){R.ob('Mischia… '+'◀▶'[i%2]);suono('passetto');G.scossa=.06;await G.aspetta(R.bot?.02:.28)}R.ob();const s=await R.scegli([['Sotto la scarpa a sinistra','R'],['Sotto la scarpa a destra','L'],['Basta così','no']]);if(s=='no')break;if(s==g){p++;suono('preso');G.S.soldi=(G.S.soldi||0)+1;G.avviso('Giusto! +1 €',1.4)}else{suono('perso');await R.d(a?'aera risata: Nope! Hold still, little coin.':'madre risata: The other one, sweetheart!');await uno(R,k,caso(a?['martello','briciola','ripensamento','cometa']:['sigillo','colonna','pressa']));if(G.bastaP){G.bastaP=0;break}}}G.avviso(`Monetine trovate: ${p}`,2.4);if(p>=4)await R.d(a?'aera choc: Four? You were peeking under my sole!':'madre gioia: Nothing gets past my tiny detective.')}
/** salta la scarpa: lei fa scorrere il piede per terra e tu salti al momento giusto */
async function salta(R,k){const G=R.G,a=k=='aera';await R.d(a?'aera gioia: My shoe is the jump rope. You are the jumper. Go!':'madre risata: I will sweep my foot, you hop over. Like when you were small. Smaller.');await R.piccolo();const e=await R.tempismo(5,'Salta quando passa la scarpa',{v:a?.66:.52,l:.17,esci:1});if(e<0)return;if(e<2){suono('fatto');await R.d(a?'aera choc: Not even a scratch? Are you a flea?':'madre gioia: Look at you hop!')}else{await R.d(a?'aera furba: You tripped. Rules are rules.':'madre dolce: You tripped, dear. Well, now you are already lying down.');await uno(R,k,caso(a?['tapis','slalom','terremoto']:['salsa','briciola','sigillo']))}}
/** caccia al tesoro in salotto, grande come un granello */
async function tesoro(R,k){const G=R.G;await R.d(k=='aera'?'aera furba: I hid five coins on the floor. Find them before I get bored. I get bored fast.':'madre sorriso: I dropped my change somewhere. Keep whatever you find, dear.');await R.piccolo();G.modo='libero';const P=[];for(let i=0;i<5;i++)P.push(R.libero(-2.6+Math.random()*5.2,-1+Math.random()*3.4,.05));const ok=await R.raccogli('moneta',P,'Trova le monetine',{nascosti:1,tempo:k=='aera'?75:110,una:1});if(ok){G.S.soldi=(G.S.soldi||0)+5;G.avviso('+5 € · il tesoro del salotto',2.5);await R.d(k=='aera'?'aera choc: All five? That was my snack money!':'madre gioia: All of them! You should clean under the sofa more often.')}else if(k=='aera'){await R.d('aera risata: Time is up! And I am bored.');await uno(R,k,caso(SUE.aera))}}
/** la battaglia dei cuscini, a grandezza normale */
async function cuscini(R,k){await R.d('aera furba: Pillow fight. No mercy. Not the face. Maybe the face.');const e=await R.tempismo(6,'Para e colpisci col cuscino',{v:.62,l:.18,esci:1});if(e<0)return;await R.d(e<2?'aera choc: There are feathers in my mouth. You win.':'aera gioia: Pillow queen! Pillow queen! Bow before me!')}
/** il karaoke in salotto */
async function karaoke(R,k){await R.d(k=='aera'?'aera gioia: Karaoke! I sing, you do the terrible backing vocals.':'madre risata: I only know songs from before you were born.');const v=await R.ritmo('Karaoke a due voci',{n:28,bpm:k=='aera'?126:96});await R.d(v>.6?(k=='aera'?'aera risata: The neighbours clapped! Or hit the wall. Same thing.':'madre gioia: We should go on tour, you and I.'):(k=='aera'?'aera choc: The cat left the room.':'madre dolce: You sing with the heart, dear. Only the heart.'))}
/** in cucina con la mamma: la ricetta la dice lei, in inglese, un passo alla volta */
async function cucina(R,k){const G=R.G,L=mis([['madre sorriso: First, break two eggs into the bowl.','Rompi due uova',['Aggiungi il sale','Accendi il forno']],['madre sorriso: Now stir it slowly.','Mescola piano',['Taglia le cipolle','Lava la ciotola']],['madre curiosa: Add a pinch of salt. A pinch!','Un pizzico di sale',['Una tazza di zucchero','Un litro di latte']],['madre sorriso: Peel the potatoes, please.','Pela le patate',['Lava i pomodori','Grattugia il formaggio']],['madre sorpresa: The water is boiling. Turn it down!','Abbassa il fuoco',['Butta la pasta','Apri la finestra']]]).slice(0,4);await R.d('madre gioia: Apron on! Today you cook and I give orders.');let ok=0;for(const[d,g,S]of L){await R.d(d);const s=await R.scegli(mis([[g,1],...S.map(t=>[t,0])]));if(s){ok++;suono('preso')}else{suono('ciak');G.avviso('Era: '+g,1.6)}}if(ok>=3){G.riposa?.(25);await R.d('madre gioia: Delicious! You may even get a second portion.');G.avviso('Pranzo fatto insieme · +25% resistenza',2.5)}else await R.d('madre risata: We can always order pizza.')}
/** il menu di casa */
/* ---- a turno: due amiche, una alla volta, e intanto si parlano. Mai insieme: chi non tocca sta a guardare e commenta ---- */
const TURNI=[
['aera','madre',[
[`
aera furba: Mom! He left his socks on the stairs again.
madre seria: Again? Shoes on, dear. We take turns. You first.`,`
madre dolce: Aera, come here. Your brother says we are too nice to him.
aera choc: Too nice? Us? Oh, he is going to regret that.`,`
aera gioia: Mom, I'm bored. Can I break something?
madre serena: Not the vase, darling. Use your brother.`],
[`
aera risata: Done! He squeaked twice. Beat that, Mom.
madre furba: Twice? Amateur. Step aside and watch your mother.`,`
aera furba: He said please. I pretended to be deaf.
madre risata: That's my girl. Now let me pretend to be sorry.`,`
aera seria: He's still got a bit of hope left, Mom. In the corner there.
madre seria: Hope? In my house? Move over.`],
[`
madre serena: There. Not a squeak. That is called experience.
aera choc: No fair, you used the heel! My turn again!`,`
madre furba: I softened him up for you, darling.
aera furba: Thanks, Mom. I like them pre flattened.`,`
madre dolce: He asked if I still love him.
aera risata: And you laughed, right? Tell me you laughed!`],
[`
aera gioia: Flat as a pancake. Mom, do we keep him?
madre risata: We keep him, dear. We just keep him flat.`,`
madre sorriso: Well, I think he learned something today.
aera furba: He learned what the floor tastes like. Same time tomorrow?`,`
aera seria: Should we help him up?
madre serena: Goodness, no. Dinner is getting cold.`]]],
['bea','mirel',[
[`
bea furba: Look what I found, Mirel. It thinks it's a person.
mirel seria: How sad. You take the first step, I'll take the last word.`,`
mirel seria: Bea, he looked at my shoes without permission.
bea choc: The nerve! Let's give him a closer look.`,`
bea gioia: New game! Whoever makes him beg first wins!
mirel furba: I never lose, Bea. Start, before I get bored.`],
[`
bea risata: He cried! Did you hear that? He actually cried!
mirel furba: Sloppy work, Bea. You left some dignity on him. Let me.`,`
bea furba: I told him nobody likes him.
mirel seria: You were too kind. I'll tell him why.`,`
bea seria: My sole is dirty now. I blame him.
mirel serena: Then he'll pay for the cleaning. With interest.`],
[`
mirel serena: There. No dignity left. I checked.
bea gioia: Ooh, harsh! Move over, I want another go.`,`
mirel seria: He offered me an apology. I stepped on that, too.
bea risata: You're evil! Teach me! No, wait, watch me!`,`
mirel furba: I've had more resistance from a paper bag.
bea furba: Then let's see if he tears like one.`],
[`
bea furba: Score him, Mirel. Out of ten.
mirel seria: I don't work with numbers that small.`,`
mirel serena: Leave him there. He matches the floor.
bea risata: Finally, something he's good at!`,`
bea gioia: Best afternoon ever! What about him?
mirel seria: What about who?`]]],
['rox','juno',[
[`
rox furba: Hey Juno, want to hear my new drum?
juno gioia: Only if I get to play it too! Two minutes each!`,`
juno gioia: Rox! I need a warm up mat! A weak one!
rox risata: Look down. They don't come any weaker.`,`
rox seria: He said my band is just noise.
juno choc: Then let's make some noise with him!`],
[`
rox risata: That's the intro. You take the chorus!
juno furba: Your rhythm is fine, but you hit like a kitten. Watch!`,`
rox furba: He's begging in four four time.
juno gioia: I can get him up to double speed!`,`
rox gioia: I think I broke his spirit. It went snap!
juno risata: There's always a second snap! My turn!`],
[`
juno risata: Personal best! I felt him give up!
rox gioia: Nice! Now the solo. Nobody survives the solo.`,`
juno furba: Three sets done. He asked for water.
rox risata: Water? Give him heavy metal.`,`
juno gioia: He tried to crawl away! So slow!
rox furba: Cute. Let me cut that tour short.`],
[`
juno gioia: Great session! Same drum tomorrow?
rox risata: If he peels off the floor in time!`,`
rox serena: And that's the end of the show.
juno risata: The crowd goes wild! The loser goes flat!`,`
juno seria: Should we say well done to him?
rox furba: For what? We did all the work.`]]],
['kaya','tilde',[
[`
kaya dolce: Tilde, this dough is lumpy. It keeps complaining.
tilde gioia: A talking dough! Quick, you knead, I'll take notes!`,`
tilde gioia: Kaya! I need to know how flat a person can get!
kaya furba: Easy. Stop when you can read a newspaper through him.`,`
kaya seria: He ate my last biscuit, Tilde.
tilde choc: A crime! Science will decide the punishment!`],
[`
kaya risata: Still lumpy. Maybe it needs science.
tilde furba: Everything needs science! Hold my notebook!`,`
kaya furba: He's begging me to stop. So I added salt.
tilde risata: Salt on the sorrow! Brilliant! My turn!`,`
kaya dolce: I think he's nearly done.
tilde furba: Nearly is not a measurement! Let me finish him off!`],
[`
tilde gioia: Result! He is ninety percent flat and ten percent sorry!
kaya furba: Ninety? In my bakery that is a fail. Give him back.`,`
tilde choc: He asked me if it would be over soon!
kaya risata: And what did you say? No, don't tell me. I'll show him.`,`
tilde furba: I ran the test nine times. I only needed one.
kaya gioia: You're learning! Now watch a professional.`],
[`
kaya risata: Thin and crispy. Shall we put him in the window?
tilde risata: With a label! Do not buy, tested on shoes!`,`
tilde gioia: Conclusion! He is no use to anybody!
kaya dolce: Oh, we knew that. But it's nice to have proof.`,`
kaya serena: Sweep up the crumbs, Tilde.
tilde furba: All of them? One is waving at me.`]]],
['lena','elda',[
[`
lena gioia: Elda, you have to try this rug. It makes noises!
elda risata: At my age, dear, I step on whatever I like. After you.`,`
elda seria: Lena, this boy did not say good morning.
lena choc: Not a word? Oh, then it is going to be a bad one.`,`
lena furba: I have new shoes and nobody to ruin.
elda serena: Use him, dear. He was ruined already.`],
[`
lena furba: Comfy, right? He only begs a little.
elda seria: Begs? In my day they said thank you. Let me teach him.`,`
lena risata: He called me heartless! Me!
elda furba: Heartless is a compliment, dear. Let me earn mine.`,`
lena seria: He's getting a bit worn in the middle.
elda risata: Good. That's the part I like best.`],
[`
elda serena: See? Quiet as a mouse. A very flat mouse.
lena risata: Elda, you are ruthless! I want to be you when I grow up!`,`
elda furba: He thought old ladies were gentle.
lena gioia: Oh, his little face! Do we have time for one more lesson?`,`
elda seria: My knees hurt. His problem is bigger.
lena furba: Rest, Elda. I'll be cruel for both of us.`],
[`
lena gioia: So, would you buy him?
elda furba: At half price, dear. He's damaged.`,`
elda serena: Well, that was better than bingo.
lena risata: And he lost every single round!`,`
lena dolce: Poor thing. Do you feel sorry for him?
elda seria: I felt something once. It passed.`]]],
['sena','iris',[
[`
sena dolce: Iris, come and look. He is so small when he is scared.
iris serena: Like a beetle. You go first. I'll listen.`,`
iris seria: He picked a flower, Sena. And dropped it.
sena seria: Then he should learn how the flower felt.`,`
sena serena: I need a model who doesn't move.
iris furba: Press him for a while. They all stop moving.`],
[`
sena serena: He went quiet. I liked the part just before.
iris furba: You stopped too early. The roots were still holding on.`,`
sena dolce: I whispered that it was over. It wasn't.
iris risata: That was mean. Do I get to lie to him, too?`,`
sena seria: He keeps looking up, as if someone would come.
iris serena: Nobody comes this deep into the woods.`],
[`
iris serena: Now he is part of the ground.
sena furba: Almost. One corner of him still has hope. I'll get it.`,`
iris furba: I pulled him out like a weed, and put him back.
sena dolce: How patient of you. I'll be less patient.`,`
iris seria: He said sorry to the flower. Too late.
sena serena: Sorry is a very small word. I'll step on that one.`],
[`
sena dolce: I'll draw him like this. It won't take much ink.
iris risata: Or much paper.`,`
iris serena: Leave him for the ants.
sena furba: The ants are fussy, Iris.`,`
sena seria: I think we were too gentle.
iris furba: There is always tomorrow. He isn't going anywhere.`]]]];
/** chi aspetta il suo turno incita e prende in giro */
const TIFO={aera:['aera: Harder! He can still spell his name!','aera: Ha! Look at his face! Oh wait, you can\'t!','aera: Save some for me! I\'ve got new insults!','aera: Ten points if he squeaks!'],
madre:['madre: Put your weight on it, dear. Don\'t be shy.','madre: Mind the carpet. Never mind him.','madre: Lovely form, darling. Again.','madre: He\'s pulling that face again. Flatten it.'],
bea:['bea: Twist it! Make him remember!','bea: Oh, this is better than television!','bea: Look how pathetic! I love it!','bea: Ask him if he\'s crying!'],
mirel:['mirel: Slower. Let him think about it.','mirel: Your posture is perfect. His is not.','mirel: He looks better already. Flatter.','mirel: Don\'t stop. I\'m nearly smiling.'],
rox:['rox: Louder! Make him hit the high note!','rox: Yes! Crush the chorus!','rox: No mercy, no refunds!','rox: Stomp it like you mean it!'],
juno:['juno: Come on! One more! He can\'t count anyway!','juno: Full power! Don\'t hold back!','juno: Look at that technique! Ouch for him!','juno: Push! Push! Push him down!'],
kaya:['kaya: Roll him thinner! I can still see a shape!','kaya: Smells like defeat in here. And cinnamon.','kaya: Press the edges, he\'s trying to rise!','kaya: Oh, that one was nasty! Do it again!'],
tilde:['tilde: Add more pressure! For the data!','tilde: Fascinating! His pride went first!','tilde: Write that down! Oh, I\'m the one who writes!','tilde: He\'s making a new noise! Get another one!'],
lena:['lena: Work that heel! He loves it! No, he doesn\'t!','lena: Oh, what a sad little crunch!','lena: Try the other side, he\'s less flat there!','lena: That shoe has never looked better!'],
elda:['elda: Put your back into it, dear!','elda: I\'ve seen bread put up more of a fight.','elda: Don\'t let him talk. He\'ll only whine.','elda: Oh, I do enjoy a bit of theatre.'],
sena:['sena: Stay there. The shadow is perfect.','sena: Shh. Listen to him give up.','sena: Press a little longer. He\'s nearly quiet.','sena: He\'s fading. Beautiful.'],
iris:['iris: Deeper. Right into the soil.','iris: Leaves are braver than he is.','iris: Turn your heel. Like planting a stone.','iris: Even the crows are laughing.']};
/** senza ripetersi finche' non sono usciti tutti */
const sacco=new Map(),estrai=(k,L)=>{let r=sacco.get(k);if(!r?.length)sacco.set(k,r=mis(L.map((_,i)=>i)));return L[r.pop()]};
/* le mosse lunghe dei turni: una lunga, una lunga diversa, e una a sorpresa */const LUNGHE=['tallone','roulette','altalena','singhiozzo','frullatore','promessa','votazione','buonanotte','cancella','dentifricio','tribunale','grazia','trapano','mortaio','goccia','straccio','rincorsa','dimenticato','demolizione','firma','spegni','raffica','illusione','raschia','vite','valanga','picchio','marcia','telefonata','trono','martello','terremoto'],FINALI=['cometa','pressa','zerbino','tapis','ripensamento','twist','uva','metronomo','colonna','rimbalzo'];
/** se una delle due e' la fidanzata, comincia cosi' */
const FIDA={kaya:`
kaya furba: Tilde, meet my boyfriend. He's tiny, and he owes me an apology.
tilde gioia: A boyfriend with a flat mode? I want to see that!`,tilde:`
tilde furba: Kaya, this is my boyfriend. Today he is also my homework.
kaya risata: Poor thing! Does he know he's getting a bad grade?`,mirel:`
mirel seria: Bea, that is my boyfriend. Don't be gentle, I never am.
bea risata: You're dating that? Oh, I'm going to enjoy this.`,bea:`
bea furba: Mirel, say hi to my boyfriend. He forgot to call me last night.
mirel seria: He forgot? Then we'll help him remember.`,juno:`
juno gioia: Rox! My boyfriend says he can take anything! Shall we check?
rox furba: Anything? That's a big word for a small man.`,rox:`
rox furba: Juno, my boyfriend said my new song is too loud.
juno choc: He said what? Shoes on, Rox. This is serious!`,sena:`
sena dolce: Iris, this is my boyfriend. He moved while I was drawing him.
iris serena: Then let's help him stay still.`};
/** con chi puo' fare a turno questa persona */
export const compagna=k=>{const q=mis(TURNI.filter(t=>t[0]==k||t[1]==k))[0];return q?(q[0]==k?q[1]:q[0]):null};
export async function aTurno(R,k,altra){const G=R.G,io=G.io,q=mis(TURNI.filter(t=>t.slice(0,2).includes(k)&&t.slice(0,2).includes(altra)))[0];if(!q)return 0;const[a,b,L]=q,era=!!R.p(altra);await R.piccolo();if(!era){/* arriva a luci basse, non spunta dal nulla */const b0=G.buio;G.buio=1;await G.aspetta(.45);const p=R.p(k),y=Math.atan2(p.pos.x-io.pos.x,p.pos.z-io.pos.z)+1.5;const[x,z]=R.libero(io.pos.x+Math.sin(y)*1.0,io.pos.z+Math.cos(y)*1.0,.24);await R.metti(altra,x,z,y+PI,k=='aera'||k=='madre'?{veste:'casa'}:{});G.buio=b0||0;await G.aspetta(.2)}
if(R.p(altra)?.scalzo||R.p(k)?.scalzo){if(!era)R.togli(altra);return 0}let fine=0,n=0;try{const K=a+b,TN=4;/* chi c'entra poco lascia spazio */const largo=()=>{for(const q in R.A){const z=R.A[q];if(q==a||q==b||!z||z.sed)continue;const dx=z.pos.x-io.pos.x,dz=z.pos.z-io.pos.z,l=Math.hypot(dx,dz)||.01;if(l>1.9||z.meta)continue;let m=null,d0=l;for(let j=0;j<8;j++){const v=Math.atan2(dx,dz)+(j%2?1:-1)*(j+1>>1)*.5,[x,y]=R.libero(io.pos.x+Math.sin(v)*2.5,io.pos.z+Math.cos(v)*2.5,.26),d=Math.hypot(x-io.pos.x,y-io.pos.z);if(d>d0+.05){d0=d;m=[x,y];if(d>2)break}}if(m){z.meta=V(m[0],0,m[1]);z.va=.9;z.gc='walk_female'}}};for(let i=0;i<=TN;i++){largo();for(const w of[a,b])if(R.p(w))R.p(w).guarda=io;const fi=G.S.fid;await R.d(!i&&FIDA[fi]&&(a==fi||b==fi)?FIDA[fi]:estrai(K+(i==0?0:i==TN||fine?3:i%2?1:2),L[i==0?0:i==TN||fine?3:i%2?1:2]));if(i==TN||fine||R.bot&&i)break;const w=i%2?b:a,o=i%2?a:b,p=R.p(w),c=R.p(o);if(!p||!c)break;/* l'altra fa un passo indietro e si gode la scena */{const v=Math.atan2(c.pos.x-io.pos.x,c.pos.z-io.pos.z),[x,z]=R.libero(io.pos.x+Math.sin(v)*.95,io.pos.z+Math.cos(v)*.95,.22);if(c.pos.distanceTo(io.pos)<.85){c.meta=V(x,0,z);c.va=.8;c.gc='walk_female';await G.finche(()=>!c.meta,2.2);c.meta=null;c.vv=0}c.guarda=io;c.em='furba'}let fa=1;G.finche(()=>{if(G.basta)fine=1;return !fa},1e9);try{await R.sotto(w,{mosse:[estrai('lunga',LUNGHE),estrai('lunga',LUNGHE),estrai('finale',FINALI)],tifo:[0,1,1],tifo1:estrai('tifo'+o,TIFO[o]),tifo2:estrai('tifo'+o,TIFO[o]),solo:1,prima:0,dopo:0});n++}finally{fa=0}c.em='sorriso';if(fine){break}}}finally{if(!era&&R.p(altra)){const b0=G.buio;G.buio=1;await G.aspetta(.45);R.togli(altra);G.buio=b0||0}}return n}
/* ---- il pigiama party di Aera: verita' o scarpa. Tutte maggiorenni, in pigiama e ciabatte; tocca a una alla volta, le altre tifano ---- */
const PIG={bea:'pa',mirel:'pa',rox:'pb',juno:'pc',kaya:'pd'},PP_={arriva:{bea:['bea gioia: Pajama party! Aera, where\'s the toy you promised? Oh. It\'s smaller than in the photo.','bea furba: I brought snacks, gossip, and absolutely no kindness.'],mirel:['mirel seria: I don\'t do pajama parties. I made an exception to look down on him.','mirel furba: Silk pajamas, hard slippers. I came prepared.'],rox:['rox gioia: Who needs a playlist? We\'ve got him. He squeaks in tune!','rox furba: Midnight rules. Nobody sleeps, nobody tells, he gets flat.'],juno:['juno gioia: Sleepover! Nobody\'s sleeping! Especially not you, tiny!','juno risata: I did my stretches! Twenty minutes! Just for him!'],kaya:['kaya gioia: I baked cookies for everybody! Not for you. You\'re the plate.','kaya furba: I\'ve never squashed anything in pajamas before. So cozy!']},
chiede:{bea:['bea furba: Truth. Who\'s the prettiest girl in the room? Careful.','bea seria: Truth. When did you realize nobody likes you?'],mirel:['mirel seria: Truth. Name one thing you do well. I\'ll wait.','mirel furba: Truth. What does it feel like to be ordinary? I\'ve always wondered.'],rox:['rox furba: Truth. Did you ever sing in the shower? Aera recorded it.','rox seria: Truth. Is my band good? Think about your next word.'],juno:['juno gioia: Truth! Could you beat me at anything? Anything at all?','juno furba: Truth! How many push ups can you do? Lying counts double!'],kaya:['kaya furba: Truth. Who ate the last cupcake? I already know.','kaya dolce: Truth. Do you like my baking? Don\'t you dare blink.'],aera:['aera furba: Truth! Who\'s the best sister in the world? You have one second!','aera gioia: Truth! Who broke Mom\'s lamp? It was me, but say it was you!']},
io:['io paura: I don\'t know! You! All of you! Please, next question!','io seria: Honestly? I\'d rather not answer without a lawyer.','io imbarazzo: Can I pick a different game? Any game?','io sforzo: I tell the truth and I get squashed. I lie and I get squashed.'],
sbaglia:{bea:['bea risata: Liar! Liars get the slipper! House rules!','bea furba: Wrong answer. There was no right one, by the way.'],mirel:['mirel seria: I didn\'t listen. Shoe.','mirel furba: That was so dull that I\'m doing this twice.'],rox:['rox risata: Boo! Worst answer of the night! Stomp!','rox furba: The answer was fine. I\'m doing it anyway.'],juno:['juno risata: Bzzt! Too slow! Penalty stomp!','juno gioia: I love that answer! It means I get to jump!'],kaya:['kaya risata: Oh, that\'s so sweet, and so wrong! Roll him out!','kaya furba: Mm, half baked. Back under the heat!'],aera:['aera risata: Everybody heard that! Nobody believes him! My turn!','aera furba: As his sister, I can confirm it. He\'s lying. Shoe!']},
dopo:{bea:['bea risata: I\'m crying! Did you see his face? I want it on a pillow!'],mirel:['mirel serena: My slipper feels dirty. Otherwise, a lovely evening.'],rox:['rox gioia: Encore! Encore! Who\'s next?'],juno:['juno gioia: New record! Beat that, girls!'],kaya:['kaya risata: Flat as a cookie! Next baker, please!'],aera:['aera gioia: Best sleepover ever! Who\'s still awake to hurt his feelings?']},
inizio:['aera furba: Mom\'s out, the girls are here, and I told them you\'re the entertainment.','aera gioia: Pajama party! The game is Truth or Shoe. You always lose. That\'s the whole game.','aera risata: Girls, this is my brother. He\'s tiny, he\'s whiny, and he\'s all ours until sunrise.'],
fine:['aera furba: Okay girls, lights out. Leave him there. He makes a nice bookmark.','aera risata: Vote! Do we invite him again? Everybody? See, he\'s popular now!','aera sorriso: Good night, flat boy. Next time I\'m inviting the whole class.']};
export async function pigiamaParty(R){const G=R.G,io=G.io,ora=G.ora,p0=io.pos.clone(),ab=R.p('aera')?.abito,fam=R.p('aera')?.fam,madre=!!R.p('madre');const O=mis(['rox','juno','kaya']).slice(0,2);O.splice(Math.random()*3|0,0,caso(['bea','mirel']));const tutte=[...O,'aera'];let fine=0,n=0,viva=1;await R.piccolo();const b0=G.buio;G.buio=1;await G.aspetta(.5);
try{R.togli('madre');G.ora=22.2;const[cx,cz]=R.libero(.1,.9,.05);io.pos.set(cx,G.luogo.suolo?.(cx,cz)??0,cz);io.yaw=0;for(let i=0;i<4;i++){const a=.55+i*PI/2,[x,z]=R.libero(cx+Math.sin(a)*1.4,cz+Math.cos(a)*1.4,.24),k=tutte[i];const q=await R.metti(k,x,z,Math.atan2(cx-x,cz-z),{abito:k=='aera'?'aera_notte':PIG[k]});if(q){q.guarda=io;q.em='furba'}}/* il tempo che fuori faccia notte */await G.aspetta(1.8);G.P.taglio=1;G.buio=b0||0;await G.aspetta(.3);
G.finche(()=>{if(G.basta)fine=1;return !viva},1e9);
await R.d(estrai('pi',PP_.inizio));for(const k of O){if(fine)break;await R.d(estrai('pa'+k,PP_.arriva[k]))}
for(const k of[...mis(O),'aera']){if(fine||!R.p(k))break;const altre=tutte.filter(q=>q!=k);for(const q of tutte)if(R.p(q))R.p(q).guarda=io;const s=R.bot?'s':await R.scegli([['Verità','v'],['Scarpa','s'],['Basta così','no']]);if(s=='no'){fine=1;break}if(s=='v'){await R.d(estrai('pq'+k,PP_.chiede[k])+'\n'+estrai('pio',PP_.io));await R.d(estrai('pb'+k,PP_.sbaglia[k]))}if(fine||G.basta)break;
/* le altre fanno un passo indietro: tocca a una sola */for(const q of altre){const c=R.p(q);if(!c)continue;const dx=c.pos.x-io.pos.x,dz=c.pos.z-io.pos.z,l=Math.hypot(dx,dz)||.01;if(l<.9){const[x,z]=R.libero(io.pos.x+dx/l*1.1,io.pos.z+dz/l*1.1,.22);c.meta=V(x,0,z);c.va=.8;c.gc='walk_female'}}await G.finche(()=>altre.every(q=>!R.p(q)?.meta),1.8);for(const q of altre){const c=R.p(q);if(c){c.meta=null;c.vv=0;c.guarda=io;c.em='risata'}}
const[u,w]=mis(altre);await R.sotto(k,{mosse:[estrai('lunga',LUNGHE),estrai('lunga',LUNGHE),k=='aera'?'finalissima':estrai('finale',FINALI)],tifo:[0,1,1],tifo1:estrai('tifo'+u,TIFO[u]),tifo2:estrai('tifo'+w,TIFO[w]),solo:1,prima:0,dopo:0});n++;if(fine||R.bot)break;if(k!='aera')await R.d(caso(PP_.dopo[k]))}
if(!fine&&R.p('aera'))await R.d(estrai('pf',PP_.fine))}finally{viva=0;G.buio=1;await G.aspetta(.5);for(const k of O)R.togli(k);R.togli('aera');G.ora=ora;const a=await R.metti('aera',io.pos.x+.75,io.pos.z+.35,0,ab?{abito:ab}:{veste:'casa'});if(a){a.fam=fam;a.kF=8;a.yaw=Math.atan2(io.pos.x-a.pos.x,io.pos.z-a.pos.z)}if(madre){const q=await R.metti('madre',-2.2,-1.2,0,{veste:'casa'});if(q){q.fam=1;q.kF=9}}G.P.taglio=1;G.buio=b0||0;await G.aspetta(.2)}return n}
export async function insieme(R,k){const G=R.G,pic=G.sc<.3,a=k=='aera',L=pic?[['Scelgo io lo stile',stile],[a?'Un turno a testa con la mamma':'Un turno a testa con Aera',(R,k)=>aTurno(R,k,k=='aera'?'madre':'aera')],...(a&&G.luogo==G.LC?[['Il pigiama party',pigiamaParty]]:[]),...(G.luogo==G.LC?[[a?'Esci con lei':'Commissioni con lei',(R,k)=>uscita(R,k)]]:[]),['Sotto quale scarpa?',monetina],['Salta la scarpa',salta],['Caccia alle monetine',tesoro],...(a?[['La sfilata di scarpe',sfilata],['Ripeti i miei passi',sequenza],['Il dado del destino',dado]]:[['Il timer dei biscotti',timer],['La lista della spesa',lista]]),['Un, due, tre… stella!',stella],['Indovina la mossa',indovina],['Un giro sulla scarpa',passeggiata],...(a?[]:[['Cerca l\'orecchino',orecchino]]),['Ti ricordi quando…',racconta]]:[...(G.luogo==G.LC?[[a?'Esci con lei':'Commissioni con lei',(R,k)=>uscita(R,k)]]:[]),['Sasso, carta, forbice',morra],...(a?[['Cuscinata!',cuscini]]:[['Cuciniamo insieme',cucina]]),['Karaoke',karaoke],...(a?[['La sfilata di scarpe',sfilata],['Ripeti i miei passi',sequenza],['Il dado del destino',dado]]:[['Il timer dei biscotti',timer],['La lista della spesa',lista]]),['Balliamo',ballo],['Un, due, tre… stella!',stella],...(a?[]:[['Cerca l\'orecchino',orecchino]]),['Ti ricordi quando…',racconta]];let i=0;for(;;){const s=await R.scegli([...L.slice(i,i+3).map((q,j)=>[q[0],i+j]),['Altro…','+'],['Niente','no']]);if(s=='no')return 0;if(s=='+'){i=i+3>=L.length?0:i+3;continue}await L[s][1](R,k);return 1}}
export const SCALZO='Prima si mette le scarpe';
