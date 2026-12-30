// Capitoli 3, 4 e 5
import {T,V,PI,rng} from './base.js';import {suono} from './suoni.js';import {costa,LAGO} from './terreno.js';import {LU} from './luoghi.js';
export const EP345=[
{id:'e31',c:2,t:'Il chiosco',luogo:'fuori',p:[-60,640],async f(R){const G=R.G,z=costa(-60)-55;await R.scena('fuori',-60,z,0,{ora:10,tempo:'caldo',sc:1});await R.metti('juno',-58.6,z+1,-1);await R.metti('kaya',-61.3,z+1,1);
await R.d(`juno gioia: SUMMER! No books! No exams! Only sand!
kaya sorriso: And a job. We promised the kiosk owner. Three weeks, free ice cream.
io dubbio: You had me at free ice cream.`);
await R.tappe([[-48,z+18],[-30,z+22],[-14,z+12],[-26,z+2],[-50,z+4]],'Porta i gelati agli ombrelloni prima che si sciolgano',{tempo:75,r:2.6});
await R.d(`juno furba: Beach race! To the pier and back! Last one buries himself in the sand!`);
await R.tappe([[-90,z+20],[-130,z+16],[-170,z+22],[-130,z+30],[-62,z+14]],'Gara sulla spiaggia contro Juno',{tempo:60,r:3});
await R.d(`juno sorriso: You're getting fast! So. Kaya and I have been thinking.
kaya dubbio: Juno has been thinking.
juno furba: Sandcastle. A real one. And you live in it for ten minutes.
io risata: That is the best idea anyone has ever had.`);
await R.percorso(-57,z+3,2,{n:18,seme:5,mobili:1,curva:1.5,testo:'Sali in cima al castello di sabbia'});
await R.d(`io gioia: I declare this the Kingdom of Not Working!
kaya risata: Your majesty, there's a wave coming. A normal one. For us.`);
await R.raccogli('conchiglia',[[-56.4,z+3.6],[-56,z+2.6],[-57.5,z+3.8],[-57.8,z+2.5],[-55.6,z+3.2]],'Salva le conchiglie prima dell\'onda',{tempo:60});
await R.d(`juno furba: Okay, last game. It's called Lizard on a Hot Beach. I'm wearing sandals, you're the lizard.
io dubbio: I feel like this game was invented five seconds ago.
juno risata: It was! You in?`);
await R.chiede('juno',{prima:'juno: Freeze, lizard!',preme:'juno: Gotcha! Ha, the sand goes everywhere!',gira:'juno: Little twist, like putting out a campfire!',lui:'io: The lizard would like some shade! Different shade!',dopo:'juno: You left a you-shaped hole! That is amazing!'});
await R.grande();await R.d(`kaya sorriso: Look, the lighthouse just lit up. In the middle of the day.
io curiosa: The professor told me about it. There's something of my grandmother's in there.
kaya curiosa: Then what are you waiting for?`)}},
{id:'e32',c:2,t:'Il guardiano del faro',luogo:'fuori',p:[LU.faro[0],LU.faro[1]+9],async f(R){const G=R.G;await R.scena('fuori',LU.faro[0]-2,LU.faro[1]+14,PI,{ora:18.6,tempo:'caldo',sc:1});await R.metti('bruno',LU.faro[0]+.5,LU.faro[1]+11,0);
await R.d(`bruno seria: We're closed.
io dubbio: It's a lighthouse. How can it be closed?
bruno dubbio: Hm. You talk like her. Those eyes, too. You're Elda's, aren't you?
io sorpresa: I'm her grandson.
bruno dolce: Took you long enough. She left a box. But the key slipped behind the stairs years ago, and I am not a small man.
io sorriso: Mister, today is your lucky day.`);
await R.entra('Faro','Entra nel faro');await R.piccolo();await R.raccogli('chiave',[[-1.4,-1.2]],'Trova la chiave: segui acqua, fuoco, fuochissimo',{nascosti:1});
await R.d(`io gioia: Found it! It's heavier than I am!
voce dubbio: Boy? Where did you go? Hello?`);await R.metti('bruno',1.4,1.8,PI);await R.furtivo([{p:R.p('bruno'),via:[[-1.4,1],[1.2,.8],[1.2,-1],[-1.2,-1]],r:1.6,v:.45}],2.4,2.2,'Torna alla porta prima che Bruno guardi giù');await R.grande();
await R.d(`bruno sorpresa: There you are. How did you... never mind. Elda did that too. One moment gone, the next with leaves in her hair.
bruno dolce: Here. Her box. I never opened it.`);
await R.cosa('foto',G.io.pos.x+.5,null,G.io.pos.z,2);await R.d(`io sorpresa: It's a photo. Grandma, on a forest road. And a drawing of a cabin. "For whoever feels the wind next."
bruno triste: She went north, past the lake. Said she had to understand it before it took someone she loved.
io triste: She didn't leave us. She was protecting us.`);
await R.esci();await R.d(`io paura: The wind. Do you feel that? It's pulling...`);await R.involontario('vento');
const x=LU.faro[0],z=LU.faro[1]+10;await R.d(`io choc: A paper plane! From the box! Hold on!`);
const y=G.mondo.suolo(x,z);await R.viaggio('aereo',[[x,z,y+.4],[x-3,z+2,y+1.6],[x-8,z+1,y+2.2],[x-13,z-3,y+2.0],[x-18,z-4,y+2.4],[x-24,z-1,y+1.6],[x-29,z+2,y+.8],[x-33,z+2,G.mondo.suolo(x-33,z+2)+.12]],{v:1.5,passo:1.2,largo:.2,testo:'Guida il volo: su, giù e di lato'});
R.libera();await R.grande();await R.d(`io risata: I flew. I actually flew!
io curiosa: Thank you, Grandma. I think I know where we're going next.`)}},
{id:'e33',c:2,t:'Notte sulla spiaggia',luogo:'fuori',p:[-200,640],async f(R){const G=R.G,x0=-200,z=costa(-200)-45;await R.scena('fuori',x0,z,0,{ora:20.6,tempo:'caldo',sc:1});for(const [k,x,w] of[['kaya',1.2,-1.2],['juno',-1.2,1.2],['sena',.4,PI]])await R.metti(k,x0+x,z+1.3,w);
await R.d(`juno gioia: Bonfire night! Where is the wood? You had ONE job!
io dubbio: Nobody told me I had a job.
kaya risata: Everyone has a job. Yours is wood.`);
await R.raccogli('radice',[[x0-14,z-8],[x0-20,z+4],[x0+16,z-12],[x0+22,z+2],[x0+6,z-20],[x0-6,z+10]],'Raccogli la legna portata dal mare',{s:9,r:1.4});
await R.d(`sena dolce: Come and see. The moon is on the water. Would you take the picture? I never have pictures of us.
io sorriso: Say "tiny"!`);
await R.foto(R.p('juno'),'Scatta la foto degli amici: mettili al centro',{h:1.1,max:7,min:1.6});
await R.d(`juno furba: Truth or dare. Dare. You. Small. In the picnic basket.
io risata: What do I have to do in the basket?
juno furba: Steal a cookie without waking the seagulls.`);
await R.piccolo();await R.percorso(x0+2.6,z-.6,.6,{n:15,seme:91,mobili:1,testo:'Arrampicati fino ai biscotti'});await R.raccogli('briciola',[[x0+3.4,z],[x0+3.1,z+.3],[x0+2.8,z-.1],[x0+3.6,z-.3],[x0+3.0,z-.5]],'Recupera le briciole',{tempo:50});
await R.d(`mirel furba: Is this where the interesting people sit?
kaya sorpresa: Mirel? You came?
mirel dubbio: I was walking. Near a beach. At night. With marshmallows. Don't make it strange.
io sorriso: Sit down, Mirel.
mirel furba: Careful, little one. I might not look where I sit.`);
const q={x:x0+1.4,z:z+.4,ry:PI*.9,h:.42,y:G.mondo.suolo(x0+1.4,z+.4)};const c=R.cosa('borsa',q.x,q.y,q.z);c.scale.set(1.6,1.1,3);
if(await R.scegli([['Resta sul cuscino e fai finta di niente','si'],['Meglio spostarsi','no']])=='si')await R.siede('mirel',q,{prima:'mirel: Finally, a decent cushion.',sotto:'io: Mmmpf! Mm-mmpf!',sente:'mirel: Did this cushion just complain?',dopo:'mirel: Oh. It was you. I regret nothing.'});else await R.d(`mirel risata: Coward. A smart one.`);
await R.grande();for(const k of['kaya','juno','sena','mirel'])R.p(k)?.pos;await R.d(`sena dolce: When you go looking for your grandmother... can I come? I'd like to photograph the wind.
kaya sorriso: We're all coming. Obviously.
juno gioia: ROAD TRIP!
mirel dubbio: I'm only coming because my house is boring.
io dolce: I don't know what to say.
kaya dolce: Then say what time we leave.`)}},
{id:'e34',c:2,t:'On the road',luogo:'nostra',async f(R){const G=R.G;G.patente=1;await R.scena('fuori',-395,408,0,{ora:7.5,tempo:'sole',sc:1});await R.metti('madre',-393.8,409,-2);await R.metti('aera',-396.2,409,2);
await R.d(`madre dolce: Sandwiches. Blankets. A map, because phones die. And this.
io curiosa: Grandma's scarf?
madre triste: I was angry with her for twenty years. If you find anything... tell her I'm not, any more.
aera sorriso: Bring back a souvenir. Not a bug. You know what? A bug would be funny.`);
await R.auto('suv',-396,424,-PI/2,'#3f6a86');await R.guida([[-512,424],[-520,560],[-560,588],[-760,585],[-820,480],[-900,390]],'In viaggio! Prendi lo sterrato del lago',{r:12});
await R.d(`kaya gioia: Look at that lake! Stop the car! Stop the car right now!`,{cam:1});await R.guida([[-930,262]],'Fermati vicino al lago',{r:10,ferma:1});await G.scendi();
const y=LAGO.y,lx=LAGO.x,lz=LAGO.z;await R.scena('fuori',lx+LAGO.r+7,lz-6,-PI/2,{sc:1});await R.metti('kaya',null);await R.metti('juno',G.io.pos.x+1.4,G.io.pos.z+1.2,-2);
await R.d(`juno furba: See that leaf? It's basically a boat. For you.
io gioia: Captain on deck!`);await R.viaggio('foglia',[[lx+48,lz-4,y+.02],[lx+45,lz-2,y+.02],[lx+41.5,lz+1,y+.02],[lx+38,lz-1.5,y+.02],[lx+34.5,lz-4,y+.02],[lx+33,lz-8,y+.02],[lx+36,lz-11,y+.02],[lx+40,lz-11,y+.02],[lx+45,lz-9,y+.02],[lx+49,lz-7,y+.02]],{v:.95,passo:.7,largo:.2,testo:'Naviga fra i sassi: destra e sinistra'});
G.io.pos.set(lx+LAGO.r+7,G.mondo.suolo(lx+LAGO.r+7,lz-6),lz-6);await R.grande();await R.tempismo(5,'Pesca la cena con Juno',{v:.5});
await R.d(`juno gioia: Dinner! That fish was bigger than you an hour ago!
kaya sorriso: The cabin in the drawing must be in those woods. We'll sleep here and go in the morning.
io dolce: I've never been this far from home.
kaya dolce: You've never been this big, either.`);await R.foto(V(lx,y+1,lz),'Fotografa il lago al tramonto',{max:200,nosegno:1})}},
// ---- capitolo 4
{id:'e41',c:3,t:'La capanna nel bosco',luogo:'fuori',p:[LU.capanna[0],LU.capanna[1]+8],async f(R){const G=R.G,[cx,cz]=LU.capanna;await R.scena('fuori',-905,20,-2.6,{ora:9,tempo:'pioggia',sc:1});await R.metti('iris',-906.4,18,.6);
await R.d(`iris seria: Hold it. Road's muddy, and people get lost here. I'm Iris. I look after the forest.
io sorriso: We're looking for a cabin. This one, in the drawing.
iris sorpresa: Where did you get that? That's Elda's cabin. Nobody has asked about it for ten years.
iris dolce: Take my pickup. Slowly. The road doesn't forgive.`);
await R.auto('pickup',-899,26,-2.8,'#5f7a4a');await R.guida([[-912,-50],[-930,-120],[-1000,-190],[-1060,-250],[-1030,-350]],'Guida sullo sterrato bagnato fino alla capanna',{r:11,urti:7,inizio:[-899,26,-2.8]});await G.scendi();
await R.tappe([[cx+14,cz+16],[cx+6,cz+12],[cx,cz+8]],'Segui il sentiero a piedi',{});await R.entra('Capanna','Entra nella capanna');
await R.d(`io sorpresa: It's warm. Someone was here. Not long ago.
io curiosa: Her diary... the pages are everywhere.`);await R.raccogli('lettera',[[1.2,1],[-1.4,.4],[.2,-1.4],[-1.8,-1.6],[1.8,-.8],[-.4,1.9]],'Raccogli le pagine del diario',{r:.6,s:2.5});
await R.d(`io neutro: "Day one hundred. It comes when I'm frightened, when I'm cold, when I'm happy. It isn't an illness. It's a door that the wind leaves open."
io neutro: "There are mice in the wall who are better company than most mayors."
io risata: Grandma!
io curiosa: "I hid the last page where only I could go." Behind the wall, then.`);
await R.piccolo();await R.percorso(-1.2,.9,2.4,{n:20,seme:19,mobili:1,curva:1.6,testo:'Passaggio nel muro: sali fino all\'ultima pagina'});
const t=R.animale('gatto',1.6,-1.6,{seme:9});const vi=[[1.4,1.2],[-1.2,1.4],[-1.4,-1.2],[1.4,-1.4]];let k=0;await R.d(`io paura: Why does a ranger's cabin have a cat? And why is it looking at me?`);suono('miao');
await R.furtivo([{b:Object.assign(t,{regia(){const w=vi[k%4];if(Math.hypot(t.pos.x-w[0],t.pos.z-w[1])<.12)k++;return{x:w[0],z:w[1],v:.4}}}),r:1.6,ang:.5}],-.2,2.2,'Torna all\'uscita: il gatto di Iris caccia topi',{visto:'Il gatto ti ha riportato indietro per il colletto!'});
await R.d(`iris sorpresa: Ha! So it runs in the family. Your grandmother used to wave at me from that very shelf.
io sorpresa: You knew?
iris dolce: I'm the one who brought her tea. In a thimble. She went up, to the snow. To the old weather tower.`);await R.grande()}},
{id:'e42',c:3,t:'Neve',luogo:'fuori',p:[LU.rifugio[0],LU.rifugio[1]+9],async f(R){const G=R.G,[rx,rz]=LU.rifugio;await R.scena('fuori',560,-905,0,{ora:11,tempo:'freddo',sc:1});await R.metti('mirel',561.2,-904,-1);
await R.d(`mirel seria: The others are waiting at the hut. I said I'd wait for you, because somebody had to, and I lost at cards.
io sorriso: You wanted to come with me.
mirel dubbio: I will leave you in this snow.`);
await R.auto('suv',556,-898,PI,'#e8e2d4');await R.guida([[500,-985],[380,-1012],[250,-1020],[190,-1110],[290,-1150],[460,-1165],[640,-1160]],'Sali al rifugio: strada ghiacciata',{r:12,tempo:260,inizio:[556,-898,PI]});await G.scendi();
await R.metti('mirel',null);await R.d(`mirel paura: The path is gone. It's all white. I'm not scared. I'm just informing you.
io seria: The markers. We follow the markers.`);R.segui('mirel');await R.tappe([[628,-1190],[615,-1225],[604,-1262],[rx+5,rz+10]],'Segui i paletti nella bufera',{tempo:110,r:4});
await R.d(`io sforzo: It's freezing. Mirel, I think... a-a-ACHOO!`);await R.involontario('starnuto');
await R.d(`mirel choc: No! Where are you? Don't move! I could step on you!
io paura: You usually like that!
mirel triste: Not like this. Not by accident. Hold on to my boot. Hold on tight.`);
await R.scarpa('mirel',[[rx+4,rz+8],[rx+2,rz+7],[rx+1,rz+5.5]],{testo:'Reggiti allo scarpone di Mirel'});R.libera();await R.grande();await R.entra('Rifugio','Entra al caldo');await R.metti('mirel',null);
await R.d(`mirel dolce: Here. Cocoa. If you tell the others I made you cocoa, I'll deny it.
io dolce: You were worried.
mirel dubbio: I was cold.
mirel dolce: ...A little worried.
io sorriso: Why are you like that, with people?
mirel triste: Because if I'm scary first, nobody gets to leave me. It's stupid. Drink.
io dolce: I'm not leaving.
mirel furba: You can't. You'd be the size of a snowflake by the gate.`);await R.tempismo(5,'Accendi il fuoco: soffia al momento giusto');
await R.chiede('mirel',{prima:'mirel: Boots this time. Warm ones. You may thank me.',preme:'mirel: Better than a blanket, admit it.',gira:'mirel: Slowly. I am being nice.',lui:'io: It is actually... quite warm!',dopo:'mirel: Tell nobody I was gentle.'});await R.grande();
await R.d(`io curiosa: The tower must be above us. Tomorrow, if the sky clears.`)}},
{id:'e43',c:3,t:'La torre del vento',luogo:'fuori',p:[LU.torre[0],LU.torre[1]+8],async f(R){const G=R.G,[tx,tz]=LU.torre;await R.scena('fuori',LU.rifugio[0],LU.rifugio[1]+8,0,{ora:8,tempo:'freddo',sc:1});await R.metti('sena',null);
await R.d(`sena curiosa: The snow has footprints. Look. They start big... and then they get small.
io sorpresa: She's here.`);R.segui('sena');await R.tappe([[LU.rifugio[0]-30,LU.rifugio[1]-6],[(LU.rifugio[0]+tx)/2,(LU.rifugio[1]+tz)/2],[tx+12,tz+10]],'Segui le impronte nella neve',{r:4});
await R.foto(V(tx,G.mondo.suolo(tx,tz)+5,tz),'Fotografa la torre per Sena',{max:60});await R.entra('Torre','Entra nella torre');await R.d(`io curiosa: Gears. Wires. Everything is turned by the wind. And it's stuck.
sena curiosa: There's a tiny door in the machine. That was made by someone tiny.`);
await R.piccolo();await R.percorso(1.2,.8,-2.2,{n:22,seme:63,mobili:1,curva:1.7,testo:'Sali dentro la macchina del vento'});await R.tempismo(7,'Rimetti in moto gli ingranaggi',{v:.62});suono('vento');
await R.ritmo('Fai cantare la torre: segui il ritmo del vento',{n:30,bpm:92,seme:8});R.scena;await R.metti('elda',.2,-.4,0);
await R.d(`elda sorpresa: Ten years I've been trying to fix that. And you do it in one morning.
io choc: Grandma?
elda dolce: Look at you. You were this big when I left. Well. You're this big now, too.
io triste: Why didn't you come home?
elda triste: Because one day I shrank with your mother holding my hand. She was six. She looked for me for two days, in the snow. I couldn't do that to her again.
io dolce: She's not angry any more. She told me to tell you.
elda dolce: ...Then I have been hiding for nothing. How very silly of me.`);await R.grande();
await R.d(`elda seria: Listen. The wind is growing. When the tower was stopped, it had nowhere to go. It went into you.
io paura: What happens now?
elda seria: Now you learn. Or it takes you, wherever it likes.`)}},
{id:'e44',c:3,t:'Lezioni di vento',luogo:'fuori',p:[LAGO.x+72,LAGO.z],async f(R){const G=R.G,x=LAGO.x+74,z=LAGO.z;await R.scena('fuori',x,z,-PI/2,{ora:7,tempo:'sole',sc:1});await R.metti('elda',x-1.2,z+.4,PI/2);
await R.d(`elda sorriso: Lesson one. You don't push the wind. You let it finish its sentence.
io dubbio: That makes no sense.
elda risata: Good. Sense is heavy. Breathe with it.`);await R.tempismo(7,'Respira col vento',{v:.42,l:.2});
await R.d(`elda sorriso: Lesson two. Small is not weak. Run with me.`);await R.piccolo();await R.tappe([[x+.8,z+.6],[x+1.8,z+.2],[x+2.6,z+1.2],[x+1.6,z+2.0],[x+.4,z+1.6]],'Corri fra i fili d\'erba',{tempo:60,r:.12});
const fa=R.animale('cane',x+4,z+3,{seme:12});suono('bau');await R.d(`io paura: Grandma. That is a dog. A very large dog.
elda risata: That's Bruno's Pepe. He carried me home more than once. Ask him nicely!`);let g=0;fa.regia=()=>({x:G.io.pos.x+.3,z:G.io.pos.z,v:fa.pos.distanceTo(G.io.pos)>.6?1.2:.0});await G.aspetta(R.bot?.1:3);
await R.viaggio('skate',[[x+1,z+1,G.mondo.suolo(x+1,z+1)+.02],[x+4,z+3,G.mondo.suolo(x+4,z+3)+.03],[x+8,z+3,G.mondo.suolo(x+8,z+3)+.03],[x+12,z,G.mondo.suolo(x+12,z)+.03],[x+15,z+2,G.mondo.suolo(x+15,z+2)+.03]].map(p=>p),{v:.9,passo:.8,testo:'Lezione tre: lasciati portare, destra e sinistra'});
G.io.pos.set(x,G.mondo.suolo(x,z),z);await R.d(`elda seria: Lesson four. The hardest one. Trust. When you're small, you put yourself in someone's hands. Or under their shoes.
elda furba: In my day we wore clogs. Far worse.
io risata: You too?
elda risata: Your great-aunt Rosa used me as a doorstop for a whole Christmas! Come. Shall we see what you're made of? Only if you like.`);
await R.chiede('elda',{prima:'elda: These old shoes have crossed three mountains.',preme:'elda: Breathe out. Let the wind hold you.',gira:'elda: And do not fight the turn. Good!',lui:'io: I am letting it finish its sentence!',dopo:'elda: Light as a feather. You have the gift, all right.'});await R.grande();
await R.d(`elda dolce: Take me home, will you? I have twenty years of dinners to apologise for.`);await R.auto('suv',-932,262,.9,'#3f6a86');await R.guida([[-900,390],[-820,480],[-760,585],[-560,588],[-520,470],[-416,462],[-396,424]],'Riporta la nonna a casa',{r:12});await G.scendi();
await R.scena('casa',-.6,1.2,-PI/2,{sc:1,ora:20});await R.metti('madre',.8,1.2,-PI/2);await R.metti('elda',-1.8,1.0,PI/2);await R.metti('aera',.6,.3,-1);
await R.d(`madre choc: Mamma?
elda triste: Hello, my little star. I'm so late.
madre triste: You're... you're home. That's not late. That's home.
aera triste: I'm not crying. He's crying.
io dolce: We're all crying, Aera.`)}},
// ---- capitolo 5
{id:'e51',c:4,t:'Il vento impazzito',luogo:'nostra',async f(R){const G=R.G;await R.scena('fuori',-52,70,PI,{ora:16,tempo:'pioggia',sc:1});await R.metti('kaya',-51,69,-1);
await R.d(`kaya paura: Do you see the sky? It's turning. Like a whirlpool.
io paura: It's the wind. It's looking for me. I can feel it in my teeth.`);suono('vento');await R.involontario('vento');
await R.d(`kaya choc: Not again! Where are you? There are people everywhere!
io seria: Kaya, get the others! I'll go through the park!`);await R.togli('kaya');
await R.metti('lena',-49,64,0);await R.schiva('lena',35,'Attraversa la folla: schiva i passi',{v:1.2,attesa:.7});await R.d(`lena sorpresa: Is that... a little person? Did I almost step on you?
io sforzo: Almost! Very almost!
lena paura: I'm so sorry! Can I take you somewhere?
io sorriso: To the university. As fast as you can!`);
await R.scarpa('lena',[[-50,56],[-52,50],[-56,46],[-60,40]],{testo:'Reggiti a Lena mentre corre!',v:1.6});await R.scena('Università di Porto Vento',null,0,0,{});R.libera();await R.grande();await R.metti('prof',.4,.4,0);await R.metti('elda',-.8,.4,.4);
await R.d(`prof sorpresa: Elda Vento. You owe me a library book.
elda risata: Forty years, and that's the first thing you say to me!
prof seria: The wind is circling the city. Four points. If we open all four at the same time, it will pass through. If not...
elda seria: If not, it takes the boy. And maybe the street with him.
io seria: Then we open all four. I have a car, and very good friends.`);
await R.esci();const p=G.io.pos;await R.auto('sportiva',p.x+2,-117,PI/2,'#7e1f22');await R.guida([[-156,-117],[-52,-120],[52,0],[156,84],[156,210],[52,294],[-52,378],[-156,336],[-260,210]],'Corri ad aprire i passaggi del vento',{r:12,tempo:210,inizio:[-250,-117,PI/2]});await G.scendi();
await R.metti('juno',null);await R.d(`juno gioia: East side's open! Sena's got the tower! Mirel is shouting at a cloud!
io risata: Is it working?
juno risata: The cloud looks scared!
io seria: One left. The one at sea. The lighthouse.`)}},
{id:'e52',c:4,t:'Di chi ti fidi',luogo:'fuori',p:[LU.faro[0]-4,LU.faro[1]+20],async f(R){const G=R.G,[fx,fz]=LU.faro;await R.scena('fuori',fx-6,fz+18,PI,{ora:19.4,tempo:'pioggia',sc:1});for(const [k,x,z] of[['kaya',-1.4,-1],['mirel',0,-1.6],['juno',1.4,-1],['aera',2.2,.2]])await R.metti(k,fx-6+x,fz+18+z,0);
await R.d(`aera seria: Mom told me everything. You're not doing this without me.
io dolce: It could be dangerous.
aera furba: I've been stepping on you since September. I'm the dangerous one.
kaya seria: The passage is at the top. But the stairs collapsed. Somebody small has to go up inside the wall.
io seria: And somebody big has to hold the door against the wind. If it slams, I'm trapped.
mirel seria: So. Choose. Who holds the door?`);
const c=await R.scegli([['Mi fido di Aera','aera'],['Mi fido di Kaya','kaya'],['Mi fido di Mirel','mirel'],['Mi fido di Juno','juno']]);R.sc('fiducia',c);
const F={aera:`aera dolce: You idiot. Of course it's me. Go. I've got you.`,kaya:`kaya dolce: I won't let go. Not for anything. Go!`,mirel:`mirel sorpresa: Me? You choose me?
mirel dolce: ...Nobody ever chose me. Go. This door is not moving.`,juno:`juno gioia: These arms? This door doesn't stand a chance! GO!`};await R.d(F[c]);
await R.entra('Faro','Entra nel faro');await R.metti(c,0,2.4,0);await R.piccolo();await R.percorso(-1.0,.6,1.8,{n:26,seme:88,mobili:1,curva:1.8,testo:'Sali dentro il muro del faro'});await R.tempismo(8,'Tieni aperto il passaggio',{v:.7,l:.15});
await R.d(`io sforzo: It's opening! Hold on down there!`);await R.ritmo('Lascia finire la frase al vento',{n:40,bpm:118,seme:31});suono('vento');
const T_={aera:`aera sforzo: Are you done? My arms are falling off!
io gioia: It's open! It's going out to sea!`,kaya:`kaya sforzo: Still here! Still holding!
io gioia: You did it, Kaya! It's going out to sea!`,mirel:`mirel sforzo: I told this door who's in charge!
io gioia: It listened! It's going out to sea!`,juno:`juno sforzo: Best! Workout! Ever!
io gioia: You can let go, Juno! It's going out to sea!`};await R.d(T_[c]);await R.grande();G.cie.metti('sole');await R.esci();
await R.d(`io dolce: Listen. It's quiet.
io sorpresa: But it's still here. Not in the sky. In me. And it isn't angry any more.`)}},
{id:'e53',c:4,t:'Passi grandi',luogo:'nostra',async f(R){const G=R.G,S=G.S.scelte;await R.scena('casa',-1,1.3,PI/2,{ora:11,tempo:'sole',sc:1});await R.metti('madre',.6,1.6,-PI/2);await R.metti('elda',.8,.6,-1.3);await R.metti('aera',.2,2.3,-2);
await R.d(`madre sorriso: One year. One whole year since that coin.
elda dolce: And you control it better than I ever did.
io dubbio: Mostly. I still sneeze.
aera furba: For old times' sake? One last boop, before you become all wise?`);
await R.chiede('aera',{prima:'aera: Same spot as the first time. I remember.',preme:'aera: Boop. Got you.',gira:'aera: And the twist. A classic.',lui:'io: I am going to miss this. Do not tell anyone.',dopo:'aera: Still flat as a sticker. Still my favourite brother.'});await R.grande();
await R.d(`io seria: I had a dream. A desert. Red dust, and a wind that never stops. Someone was calling.
elda seria: The far lands. The wind comes from there. I always wondered.
madre triste: You're going, aren't you?
io dolce: Not today. But soon.
madre dolce: Then today we eat together. Go and call your friends. All of them.`);
await R.esci();const L=[['kaya','panificio'],['juno','palestra'],['sena','Biblioteca Universitaria'],['mirel','abiti']];for(const [k,u] of L){await R.entra(u,'Invita '+{kaya:'Kaya al forno',juno:'Juno in palestra',sena:'Sena in biblioteca',mirel:'Mirel al negozio di abiti'}[k]);await R.metti(k,null);await R.d({kaya:`kaya gioia: Dinner? I'll bring the bread. All of the bread.`,juno:`juno gioia: Food AND friends? I'm already running!`,sena:`sena dolce: I'll bring the album. I made one for you.`,mirel:`mirel dubbio: A family dinner. Me. Are you sure?
io sorriso: Very sure.
mirel dolce: ...What does one wear to that?`}[k])}
await R.scena('casa',-1,1.3,PI/2,{ora:19.8,sc:1});let i=0;for(const k of['madre','elda','aera','kaya','juno','sena','mirel']){const a=-1.1+i*.36;await R.metti(k,-1+Math.sin(PI/2+a)*1.75,1.3+Math.cos(PI/2+a)*1.55,PI/2+a+PI);i++}
await R.d(`juno gioia: To the smallest big person I know!
kaya dolce: To the biggest small one.
sena dolce: Hold still, everybody. This one I will show.`);await R.foto(R.p('kaya'),'L\'ultima foto: tutti insieme',{h:1.1,max:6,min:.8});
const f=S.fiducia||'aera';await R.d({aera:`aera dolce: Wherever you go, you call me. Every week. Or I come and find you, and you know what I do when I find you.`,kaya:`kaya dolce: I'll keep your loaf warm. Come back before it's stale.`,mirel:`mirel dolce: You trusted me with a door. I'd hold a hundred more. Don't tell anyone I said that.`,juno:`juno dolce: Race you to the end of the world. You get a head start.`}[f]);
await R.togli();await R.scena('fuori',LU.faro[0]-8,LU.faro[1]+20,PI/2,{ora:6.6,tempo:'sole',sc:1});await R.metti('elda',LU.faro[0]-6.6,LU.faro[1]+20.4,-PI/2);await R.d(`elda dolce: They won't call you by your name out there. People who follow the wind get a new one.
io curiosa: What will they call me?
elda sorriso: What they called me. Traveller.
io dolce: Traveller. I like how it sounds.
elda dolce: Small steps, my love. That's how every long road begins.`);
R.segno();await R.arriva(LU.faro[0]-24,LU.faro[1]+26,'Fai il primo passo',{r:2});G.finale?.()}}
];
