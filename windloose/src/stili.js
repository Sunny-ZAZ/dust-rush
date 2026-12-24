// Come calpesta ciascuno: il gesto, la forza, l'umore del momento e che cosa dice. Tutto da cartone animato: chi è sotto diventa una figurina e poi torna su
import {SCHEDE,BANDA,BURLONE,SPIETATE} from './gente.js';import {SPARTITI} from './spartiti.js';import {BRACCIA,piede,firma} from './mosse.js';import {EXTRA} from './gente2.js';export {EXTRA};
const S=Math.sin,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
/** che tempo fa, che ore sono, se si è appena combattuto: chi passa ne risente. vuole: umore imposto (prove) */
export const STATO={piove:0,notte:0,lotta:0,vuole:null};
/* carattere: rabbia e gioia di partenza (0..1) */
const INDOLE={zanna:[.7,.2],spina:[.6,.4],fuliggine:[.35,.1],lama:[.35,.6],drago:[.3,.45],razzo:[.25,.6],lampo:[.3,.4],neve:[.1,.1],rosa:[.3,.2],scacco:[.35,.15],ragno:[.75,0],corvo:[.6,.2],trivella:[.3,.2],rame:[.25,.35],bilancia:[.3,.1],valanga:[.2,.2],notte:[.15,.25],marmo:[.35,.1],orologio:[.4,.1],vetro:[.1,.25],alba:[.05,.6],tamburo:[.1,.6],cenere:[.2,.35],vespro:[.1,.25],nadir:[.15,.3],marea:[.2,.4],lanterna:[.05,.35],corallo:[.05,.5]};
export const CATTIVI=new Set(['ragno','corvo',...BANDA]);
export const umore=g=>{if(STATO.vuole)return STATO.vuole;const [r,a]=INDOLE[g]||[.15,.3],R=cl(r+STATO.piove*.25+STATO.lotta*.25,0,.92),G=Math.max(0,a-STATO.piove*.2),q=Math.random();return q<R?'rabbia':q<R+G*(1-R)?'gioia':STATO.notte&&q>.75?'stanco':'calmo'};
/** quanto pesa l'umore sul passo */
export const FORZA={rabbia:1.6,gioia:1,calmo:1,stanco:.75};
/* coda: dopo il contatto il peso passa sopra e il piede riparte di punta */
const coda=(t,PASSO,v=1)=>PASSO(0,.6)(t*v+1e-4),cade=(t,a,b,h)=>h*(1-Math.pow(cl((t-a)/(b-a)),2.4)),su=(t,a,b,h)=>h*ss(a,b,t);
/* gira: la pianta ruota sul posto col peso sopra */const gira=(t,a,b,n=2,k=.34)=>{const u=cl((t-a)/(b-a));return u<=0||u>=1?0:k*S(u*Math.PI*2*n)*S(u*Math.PI)};
/** [durata, contatti [istante, forza], piede(t)] */
export const MODI={
passo:P=>({d:2.75,c:[[.5,1]],r:P(.5,.58)}),
/* carica in alto e giù di colpo, poi gira il piede */
pestone:P=>({d:3.5,c:[[.72,1.7]],r:t=>t<.72?{r:t<.5?.62+su(t,0,.42,.34):cade(t,.5,.72,.96),z:-.06*(1-ss(.4,.72,t)),roll:.10*(1-ss(.5,.72,t)),av:0,ira:1}:t<1.75?{r:0,z:0,roll:0,av:.45,tw:gira(t,.85,1.7,2.5,.36),ira:1}:coda(t-1.6,P,1.1)}),
/* due volte, la seconda più forte */
doppia:P=>({d:3.4,c:[[.42,.9],[1.12,1.35]],r:t=>t<.42?{r:cade(t,.05,.42,.52),z:0,roll:.06,av:0}:t<.62?{r:0,z:0,roll:0,av:.3}:t<1.12?{r:t<.88?su(t,.62,.86,.36):cade(t,.88,1.12,.36),z:0,roll:0,av:.1}:coda(t-1.12,P)}),
/* il piede gira sul posto, come per spegnere qualcosa */
gira:P=>({d:3.4,c:[[.5,1.05]],r:t=>t<.5?P(.5,.55)(t):t<1.8?{r:0,z:.008*S(t*6),roll:0,av:.45,tw:gira(t,.65,1.75,3,.30)}:coda(t-1.68,P)}),
/* in punta di piedi */
punta:P=>({d:3,c:[[.85,.45]],r:t=>t<.85?{r:cade(t,.0,.85,.50),z:-.10*(1-ss(0,.8,t)),roll:-.36*ss(.1,.6,t),av:.5}:t<1.45?{r:0,z:0,roll:-.36+.26*ss(.85,1.3,t),av:.6}:coda(t-1.0,P,1.05)}),
/* ci si ferma sopra e non se ne va più */
sosta:P=>({d:4.1,c:[[.55,.95]],r:t=>t<.55?P(.55,.55)(t):t<2.6?{r:0,z:0,roll:.05*S((t-.6)*2.4),av:.5+.12*S((t-.6)*2.4),tw:.10*S((t-.6)*1.7)}:coda(t-2.45,P)}),
/* di corsa */
fretta:P=>({d:1.9,c:[[.32,1.15]],r:t=>t<.32?{r:cade(t,0,.32,.50),z:-.20*(1-t/.32),roll:.26*(1-t/.32),av:0}:coda(t-.32,P,1.9)}),
/* lento e pesante */
macigno:P=>({d:3.9,c:[[.95,1.5]],r:t=>t<.95?{r:.62+su(t,0,.5,.16)-(t>.5?.78*Math.pow((t-.5)/.45,2.2):0),z:-.12*(1-ss(.2,.95,t)),roll:.16*(1-ss(.5,.95,t)),av:0}:coda(t-.95,P,.72)}),
/* a tempo: bum, bum, pausa, bum */
ritmo:P=>({d:3.7,c:[[.4,.7],[.8,.7],[1.6,1.3]],r:t=>t<.4?{r:cade(t,.05,.4,.4),z:0,roll:0,av:0}:t<.8?{r:.22*S((t-.4)/.4*Math.PI),z:0,roll:0,av:.2}:t<1.1?{r:0,z:0,roll:0,av:.3}:t<1.6?{r:t<1.36?su(t,1.1,1.34,.44):cade(t,1.36,1.6,.44),z:0,roll:0,av:.1}:coda(t-1.6,P)}),
/* saltelli */
salta:P=>({d:3.4,c:[[.45,.9],[.95,1],[1.45,1.1]],r:t=>{if(t<.45)return{r:cade(t,.0,.45,.5),z:0,roll:0,av:0};for(const a of [.45,.95])if(t<a+.5){const u=(t-a-.08)/.42;return{r:u<=0?0:.34*4*u*(1-u)*.8,z:0,roll:-.12*S(Math.max(0,u)*Math.PI),av:.35,lie:1}}return coda(t-1.45,P)}}),
/* prima il tacco, poi la pianta, piano */
tacco:P=>({d:3.4,c:[[.55,.7],[1.25,.8]],r:t=>t<.55?{r:cade(t,0,.55,.54),z:-.10*(1-ss(0,.5,t)),roll:.46*ss(0,.4,t),av:0}:t<1.25?{r:0,z:0,roll:.46*(1-Math.pow((t-.55)/.7,3)),av:.1+.2*(t-.55)}:coda(t-1.1,P,.95)}),
/* struscia il piede in avanti, come sullo zerbino */
struscia:P=>({d:3.4,c:[[.45,.9]],r:t=>t<.45?P(.45,.5)(t):t<1.7?{r:0,z:.045*S((t-.45)*10)*(1-ss(1.4,1.7,t)),roll:.05*S((t-.45)*10),av:.4}:coda(t-1.58,P)})};
/** [modo di sempre, forza, gesto dopo: calmo, frase calma, frase arrabbiata, frase allegra] */
export const STILI={
cenere:['tacco',.95,'controlla','Hm? Did I drop a biscuit?','Who leaves things on the path? Honestly!','Crunchy! That’s how a crust should sound.'],
marmo:['gira',1,'tamburella','Dust. Always dust.','Flatter! No, flatter. There.','Now that is a relief. A very low relief.'],
valanga:['macigno',1.35,'stira','Ground’s soft here.','Enough! I’ve had enough of today!','Ha! Felt that one in my knees.'],
trivella:['pestone',1.4,'strofina','Good footing. Well packed.','Bugs in my shaft? Not today!','One good stomp and she’s level!'],
vetro:['punta',.6,'controlla','Careful. Careful. What was that?','Ten hours of work, and it cracked! Cracked!','Oh, it went flat! Like a proper little pane!'],
alba:['salta',.7,'giravolta','La, la, oops, la.','That was my best song, and nobody listened!','Hop, and hop, and hop! What a springy bit of grass!'],
vespro:['sosta',.85,'legge','Now, this is a good place to stop and read.','Somebody tore out the last page! The last page!','Oh, what a lovely ending!'],
orologio:['fretta',1.05,'guarda','No time, no time.','Late! And now this!','Exactly on time! To the second!'],
rame:['doppia',1.25,'strofina','Hm. That didn’t ring at all.','Flat! Every bell this week, flat!','Ha! Nice low note, that.'],
notte:['punta',.55,'sbircia','Shh. Nobody heard that.','Empty! The whole safe was empty!','Lightest feet on the island.'],
bilancia:['sosta',.95,'tamburella','The case is closed.','Guilty! Guilty as well! All of them, guilty!','Perfect balance. How satisfying.'],
nadir:['passo',1,'mappa','That was not on the map.','North, they said! Turn at the tree, they said!','X marks the spot!'],
marea:['macigno',1.25,'cannocchiale','Bit of a swell underfoot.','Sunk! My best boat, sunk!','Land! Good solid land!'],
tamburo:['ritmo',1.1,'tamburo','Boom, boom. And boom.','Wrong! Off the beat! Again!','That’s the groove! Right there!'],
lanterna:['gira',.8,'lume','Was that a spark? Better put it out.','Who blew them all out? Every last one!','There. All safe and dark.'],
corallo:['salta',.65,'giravolta','Splash. Oh. No puddle.','They drained my pond! My pond!','Puddle! Puddle! Puddle!'],
ragno:['pestone',1.7,'fila','Something small. Not any more.','I do not step around things. Things step around me.','Such a delicate little crunch.'],
corvo:['pestone',1.6,'ghigna','Did it have a name? Pity.','Out of my way! All of you, out of my way!','The crows will laugh at that for a week.'],
bro:['doppia',.9,'controlla']};
for(const k of BURLONE)INDOLE[k]=[.05,.75];
for(const k in SCHEDE){const v=SCHEDE[k];if(v[8])STILI[k]=['passo',v[9],null,...v.slice(11,14)]}
/** lo spartito di chi pesta; l'umore lo cambia: con la rabbia più colpi e più in fretta, con la gioia un saltello, da stanchi piano. Le peggiori vanno avanti una ventina di secondi, e mai due volte uguale */
export const spartito=(k,u='calmo')=>{const P=SPARTITI[k];if(!P)return null;let L=P[0].split(' ');if(SPIETATE.has(k)){const [a,...b]=L;for(let i=1,n=0;piede(L.join(' '),{io:firma(k)}).fine<18.5&&n<6;n++,i++)L=L.concat(i%2?b.slice().reverse():b,i%2?['l.6',a]:[a])}
if(u=='rabbia')L=['S1.3',...L];else if(u=='gioia'&&!CATTIVI.has(k))L=[...L,'h1'];return{str:L.join(' '),v:u=='rabbia'?1.15:u=='stanco'?.85:1,braccia:u=='rabbia'?'pugni':P[1],gesti:P[2].split(' ')}};
/** la scelta di questa volta: piede, forza, gesto, frase, faccia */
export const stile=(g,PASSO,u=umore(g))=>{const [,f,,c,r,a]=STILI[g]||['passo',1,null],Q=spartito(g,u)||{str:'S1',v:1,braccia:'giu',gesti:null},M=piede(Q.str,{v:Q.v,io:firma(g)}),br=BRACCIA[Q.braccia],coda=PASSO(0,.6);
return{u,d:M.fine+2.25,c:M.c,gr:M.gr,fine:M.fine,r:t=>t<M.fine?{...M.r(t),su:br(t)}:{...coda(t-M.fine+1e-4),...(t<M.fine+1.4?{su:br(t)}:{})},forza:f*FORZA[u],gesto:Q.gesti?'g_'+g:null,frase:u=='rabbia'?r:u=='gioia'?a:c,em:{rabbia:'rabbia',gioia:'gioia',stanco:'sollievo',calmo:CATTIVI.has(g)?'ironico':'dubbio'}[u]}};
