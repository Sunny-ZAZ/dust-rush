// Le feste: quattro episodi della storia e quattro feste che tornano ogni anno
import {T,V,PI} from './base.js';import {suono} from './suoni.js';import {costa} from './terreno.js';import {CAST} from './regia.js';import {BATT,GENTE_,livello} from './legami.js';
const PZ=[-52,126];
/** chi viene alla festa di casa: la fidanzata, o l'amicizia piu' forte */
const ospite=R=>{const S=R.G.S;return S.fid||Object.keys(GENTE_).sort((a,b)=>(S.am[b]||0)-(S.am[a]||0))[0]};
const invita=async(R,x=1.0,z=2.2)=>{const k=ospite(R);await R.metti(k,x,z,-2.2);await R.d(BATT[k].fes);R.G.amico(k,6);return k};
const cielo=async(R,x,z,t=9)=>{const G=R.G;G.fuochiP=V(x,G.mondo.suolo(x,z),z);G.fuochi(1);await G.aspetta(R.bot?.1:t)};
export const EPF={
eh:{id:'eh',c:1,t:'Dolcetto o brivido',luogo:'nostra',async f(R){const G=R.G;await R.scena('casa',-.6,1.2,PI/2,{ora:18.5,tempo:'sole',sc:1});await R.metti('madre',1.5,1.3,-PI/2);await R.metti('aera',.7,2.2,-2.3);
await R.d(`aera gioia: Happy Halloween! I'm a witch. A real one, today it's official.
madre risata: And I am a tired mother. It's very realistic.
io sorriso: What's the plan?
aera furba: Pumpkins, candy, scaring people. In this order.`);await R.tempismo(6,'Intaglia la zucca: un colpo preciso alla volta');
await R.d(`madre dolce: Look at that smile! Better than the bakery's.
aera choc: The candy bowl is empty! Who ate everything?
io dubbio: Define everything.
aera furba: You're coming with me. The whole square gives candy tonight.`);
await R.scena('fuori',PZ[0]+13,PZ[1]+15,PI,{ora:20.2,tempo:'sole',sc:1});await R.metti('aera',null);R.segui('aera');await R.raccogli('caramella',[[-34,140],[-52,143],[-70,136],[-72,120],[-60,109],[-42,109],[-33,122]],'Dolcetti nella piazza addobbata',{s:6});
await R.d(`io gioia: Seven! I am the king of sugar!
aera sorriso: Look at the big pumpkin. It's as tall as our kitchen.
io paura: Aera... the wind. It smells like cinnamon. I think I'm going to...`);await R.involontario('starnuto');await R.metti('aera',null);
await R.d(`aera risata: Of course. On Halloween. You are the scariest thing in this square and nobody can see you.
aera curiosa: Wait. Somebody is coming. Quick, look like a decoration!`);await R.metti('bea',G.io.pos.x+1.2,G.io.pos.z+1.0,-2.4);await R.metti('rox',G.io.pos.x+1.6,G.io.pos.z-.4,-1.8);
await R.presa('rox',{giochi:['dondola','lente'],em:'curiosa',prima:'rox: Hey, look. A tiny Halloween toy.',preso:'rox: It is so detailed. Creepy.',lui:'io: Boo.',dondola:'bea: It said boo. Rox. The toy said boo!',lente:'rox: Oh, hi, crumb. Great costume.',dopo:'rox: Okay, you win. That really scared Bea.'});
await R.d(`bea paura: I was not scared! I was surprised. Loudly.
aera gioia: My brother is the best ghost in Porto Vento!
io furba: I didn't even need a sheet.`);G.S.am.rox=(G.S.am.rox||0)+4;R.libera();await R.grande();
await R.scena('casa',-.6,1.2,PI/2,{ora:22,sc:1});await R.metti('madre',1.2,1.4,-PI/2);await R.metti('aera',.5,2.2,-2.3);await R.d(`madre curiosa: So? How was it?
io gioia: I scared two bullies. At five centimetres tall.
madre dolce: That's my boy. Now share the candy. That's the real rule of Halloween.`)}},
en:{id:'en',c:1,t:'Natale in famiglia',luogo:'nostra',async f(R){const G=R.G;await R.scena('casa',.2,1.6,PI/2,{ora:16,tempo:'freddo',sc:1});await R.metti('madre',1.6,1.6,-PI/2);await R.metti('aera',1.0,2.6,-2.3);
await R.d(`madre gioia: Christmas Eve! The oven is on, it's snowing, and nobody is fighting. Yet.
aera seria: The star is crooked.
io dubbio: The star isn't crooked. The tree is crooked.
aera furba: Then somebody small should go up there and fix it.`);
await R.percorso(3.0,2.0,1.0,{n:24,seme:91,mobili:1,curva:1.5,testo:'Sali fra i pacchi fino alla cima'});await R.tempismo(6,'Raddrizza la stella');await R.d(`io gioia: The view from up here is incredible! I can see the lasagne!
madre risata: Do not jump into the lasagne!`,{cam:1});await R.grande();
await R.d(`aera curiosa: Did you buy the presents?
io paura: The... presents.
aera choc: It's four in the afternoon! On Christmas Eve!`);
await R.scena('fuori',PZ[0]+16,PZ[1]+16,PI,{ora:17.4,tempo:'freddo',sc:1});await R.raccogli('regalo',[[-34,142],[-66,141],[-74,124],[-58,108],[-36,112]],'Trova i regali al mercatino della piazza',{s:1});
const k=ospite(R);await R.metti(k,null);await R.d(`io dolce: I hoped I would meet you here. Merry Christmas.`);await R.d(BATT[k].dono);G.amico(k,8);await R.d(`io sorriso: Dinner is at eight. My mother cooks for an army. Come.`);
await R.scena('casa',.2,1.4,PI/2,{ora:20.2,tempo:'freddo',sc:1});await R.metti('madre',1.6,1.7,-PI/2);await R.metti('aera',.9,2.5,-2.3);await invita(R,-.7,2.4);
await R.d(`madre dolce: Everybody has a plate? Good. I want to say something.
madre dolce: This year I found out my son can fit in a teacup. And I found out that it doesn't change anything.
aera dolce: It changes where I put my feet.
io dolce: Merry Christmas, everybody.`);
const c=await R.scegli([['Apri il regalo di Aera','a'],['Apri il regalo della mamma','m']]);await R.d(c=='a'?`aera gioia: Open it, open it!
io sorpresa: A matchbox... with a mattress, a pillow and a blanket.
aera dolce: For the nights when the wind plays tricks. I sewed it myself. Badly.`:`madre dolce: It's a small thing. Literally.
io sorpresa: A scarf. Six centimetres long. Did you knit this with toothpicks?
madre risata: It took me two months. Wear it when you're small.`);
await R.vicini('madre','abbraccio',{prima:'madre: Merry Christmas, my little one.'});await R.metti('aera',null);await R.foto(R.p('aera'),'La foto di Natale',{h:1.1,max:6,min:.8});await R.d(`aera furba: Midnight. New day. Can I step on my present now?
io risata: I am not your present!`)}},
ec:{id:'ec',c:1,t:'Tre, due, uno',luogo:'fuori',p:[PZ[0]+13,PZ[1]+16],async f(R){const G=R.G;await R.scena('fuori',PZ[0]+13,PZ[1]+16,PI,{ora:23.2,tempo:'sole',sc:1});await R.metti('juno',-40,140,-2.4);await R.metti('kaya',-37.6,140.4,2.6);
await R.d(`juno gioia: Forty minutes to midnight! Who has the sparklers?
kaya paura: I thought you had the sparklers.
io sospiro: I'll find them.`.replace('sospiro','risata'));await R.raccogli('stella',[[-30,142],[-52,144],[-74,134],[-70,112],[-48,108],[-34,116]],'Trova le stelline prima di mezzanotte',{s:7,tempo:120});
await R.metti('kaya',null);await R.ritmo('Tutta la piazza balla',{n:34,bpm:120,seme:51});await R.d(`juno gioia: Two minutes! Quick, everybody, one wish!
kaya dolce: I wish we stay like this. All of us. Exactly like this.
io dolce: I wish nobody steps on me tomorrow.
juno risata: That one won't come true.`);
G.ora=23.97;const s=G.scorre;G.scorre=0;await R.tempismo(3,'Tre... due... uno...',{v:.45});G.scorre=s;G.vaiAl(Math.max(G.S.giorno_,365+0),.02);suono('campana');await R.d(`juno gioia: HAPPY NEW YEAR!`,{cam:1});G.modo='film';const x=-40,z=100;G.cine(()=>[G.io.pos.clone().add(V(1.0,1.5,3.4)),G.io.pos.clone().add(V(-1,7.5,-14)),60]);await cielo(R,x,z-40,11);G.cf=null;G.P.taglio=1;
const k=G.S.fid;if(k){await R.metti(k,null);await R.vicini(k,'bacio',{chi:'lei',prima:BATT[k].bacl})}else{await R.metti('kaya',null);await R.vicini('kaya','abbraccio',{prima:'kaya: Happy New Year, my friend.'})}
await R.d(`io dolce: A new year. I wonder how big it's going to be.`,{cam:1});G.fuochi(0)}},
ev:{id:'ev',c:1,t:'Il biglietto',luogo:'nostra',async f(R){const G=R.G,S=G.S;await R.scena('casa',-1,1.2,PI/2,{ora:15,tempo:'sole',sc:1});await R.metti('aera',.3,1.5,-PI/2);
await R.d(`aera furba: Valentine's Day! There is a card under the door. For you. No name.
io choc: For me? Give it!
aera risata: It fell behind the sofa when I was reading it. I mean, when I was not reading it.`);
await R.piccolo();await R.raccogli('lettera',[[-1.9,-2.0],[-.6,-2.1],[.2,-1.7]],'Cerca i pezzi del biglietto sotto il divano',{nascosti:1});await R.grande();
await R.d(`io sorpresa: "You are easy to miss and impossible to forget."
aera dolce: Okay, that's really cute. Who wrote it?
io dubbio: I don't know. But I know who I hope it was.`);
if(S.fid){const k=S.fid;await R.d(`aera sorriso: Then go! Bring flowers. And be normal size, at least at the start.`);await R.scena('fuori',PZ[0]+12,PZ[1]+15,PI,{ora:18,tempo:'sole',sc:1});await R.metti(k,null);await R.d(BATT[k].ciao);R.mano(k,1);await R.arriva(-66,142,'Passeggiate sotto i cuori della piazza',{r:3});R.mano(k,0);await R.d(BATT[k].parla);await R.vicini(k,'lento',{dura:7});await G.coccole(k);await R.d(BATT[k].fine);return}
const L=['kaya','mirel','juno','sena','tilde','bea','rox'].filter(k=>(S.am[k]||0)>0||['kaya','mirel','juno','sena'].includes(k)).sort((a,b)=>(S.am[b]||0)-(S.am[a]||0)).slice(0,4);
const k=await R.scegli([...L.map(k=>[CAST[k].nome,k]),['Nessuna: oggi sto con gli amici','no']]);
await R.scena('fuori',PZ[0]+12,PZ[1]+15,PI,{ora:18,tempo:'sole',sc:1});
if(k=='no'){await R.metti('kaya',null);await R.metti('juno',null);await R.d(`juno gioia: The anti-Valentine club! Three members! Pizza?
kaya risata: I brought heart-shaped bread. Don't tell anyone, it was on sale.
io gioia: Best Valentine ever.`);await R.ritmo('Karaoke in piazza',{n:28,bpm:108,seme:14});G.amico('kaya',6);G.amico('juno',6);return}
await R.raccogli('fiore',[[-32,142],[-52,144],[-72,132],[-66,110],[-40,109]],'Raccogli un mazzo di fiori',{s:5});await R.metti(k,null);await R.d(BATT[k].ciao);G.amico(k,Math.max(8,28-(S.am[k]||0)));await R.d(`io paura: I practised a speech. I forgot all of it.
io dolce: So I'll say the short version. I like you.`);await G.dichiara(k);await R.vicini(k,'lento',{dura:6});await G.coccole(k);await R.d(BATT[k].fine)}}};
const casaFesta=async(R,ora,tempo)=>{await R.scena('casa',-.2,1.4,PI/2,{ora,tempo,sc:1});await R.metti('madre',1.5,1.5,-PI/2);await R.metti('aera',.8,2.5,-2.3)};
export const SECF=[
{id:'f1',tipo:'feste',festa:'carnevale',cap:0,t:'Coriandoli',luogo:'fuori',p:[PZ[0]+13,PZ[1]+16],async f(R){await R.metti('aera',null);await R.d(`aera gioia: Carnival! Today everybody is somebody else.
io furba: And I can be the smallest person in the parade.`);await R.raccogli('stella',[[-34,142],[-52,144],[-74,130],[-64,109],[-40,110]],'Prendi i premi della parata',{s:7});await R.ritmo('La parata balla',{n:32,bpm:124,seme:61});await R.piccolo();await R.schiva('aera',35,'La parata passa: resta fra i piedi senza farti prendere',{v:1.0,attesa:.9});await R.grande();await R.d(`aera risata: You have confetti in your ears.
io gioia: At that size, each one was a dinner plate!`)}},
{id:'f2',tipo:'feste',festa:'compleanno',cap:0,t:'Diciannove candeline',luogo:'nostra',async f(R){await casaFesta(R,19,'sole');await R.d(`madre dolce: Nineteen! I remember when you were this small.
aera risata: He was this small on Tuesday.
io risata: Very funny.`);await invita(R,-.7,2.4);await R.tempismo(9,'Soffia le candeline, una alla volta');await R.d(`aera gioia: Did you make a wish?
io dolce: I didn't need to. Everybody is already here.`);await R.vicini('madre','abbraccio',{prima:'madre: Happy birthday, my love.'});R.G.sblocca('giacca','viola')}},
{id:'f3',tipo:'feste',festa:'pasqua',cap:0,t:'Caccia alle uova',luogo:'nostra',async f(R){await casaFesta(R,10.5,'sole');await R.d(`aera furba: I hid eight chocolate eggs. Some of them where only you can go.
madre sorriso: And one I already ate. So, seven.`);await R.piccolo();await R.raccogli('uovo',[[-1.6,-2.2],[-.4,-2.4],[1.8,.8],[3.2,.1],[-4.2,-.2],[-3.9,2.4],[1.2,3.0]],'Trova le uova nascoste per casa',{nascosti:1});await R.grande();await invita(R,-.7,2.4);await R.d(`io gioia: Seven eggs! One of them was bigger than me!
madre risata: Then you eat that one last.`)}},
{id:'f4',tipo:'feste',festa:'estate',cap:0,t:'Lanterne sul mare',luogo:'fuori',p:[-150,Math.round(costa(-150)-24)],async f(R){const G=R.G,z=costa(-150)-24;await R.scena('fuori',-150,z,0,{ora:21.2,tempo:'caldo',sc:1});await R.metti('madre',-148.6,z+1,-1);await R.metti('aera',-151.4,z+1,1);await R.d(`madre dolce: Midsummer night. We used to come here when you two were little.
aera sorriso: We light a lantern and we say thank you to somebody. Out loud. That's the rule.`);const k=ospite(R);await R.metti(k,null);await R.d(BATT[k].ciao);await R.tempismo(6,'Accendi le lanterne');await R.d(`io dolce: Thank you all. For looking where you walk.
aera dolce: Thank you for coming back up every time.`);G.modo='film';G.cine(()=>[G.io.pos.clone().add(V(1,1.5,-3.4)),G.io.pos.clone().add(V(-1,8,16)),60]);await cielo(R,-150,z+75,10);G.cf=null;G.P.taglio=1;if(G.S.fid)await R.vicini(k,'lento',{dura:6});else await R.vicini('aera','abbraccio',{prima:'aera: Best summer ever, little brother.'});G.amico(k,8);G.fuochi(0)}}];
