// Capitoli 1 e 2. Testi e voci in inglese, obiettivi in italiano
import {T,V,PI,rng} from './base.js';import {prologo} from './storia.js';import {suono} from './suoni.js';import {costa} from './terreno.js';
const casa=(R,x,z,y,o)=>R.scena('casa',x,z,y,o);
export const CAP=['Piccolo segreto','Primo anno','Estate','Le tracce del vento','Passi grandi'];
export const EP12=[
{id:'e11',c:0,t:'La moneta',luogo:'nostra',async f(R){const G=R.G;G.ora=10;await prologo(G,R.bot?{presto:.1,bot:1}:{});
R.A.madre=G.mamma;G.mamma.chi='madre';G.mamma.abito='madre_casa';G.lei.root.visible=false;const a=G.lei.pos;await R.metti('aera',a.x,a.z,G.lei.yaw);
await R.d(`aera choc: Nothing! Find out nothing! We were just... looking for a coin.
io paura: Right. A coin. Very small coin.
madre dubbio: Mm-hm. Lunch in ten minutes. And whoever left their things all over my floor is picking them up.
aera furba: You heard her, little brother. And you're the one with the superpower.`);
R.ob('Premi R per rimpicciolirti e tornare grande quando vuoi');await R.piccolo();
await R.raccogli('bottone',[[1.4,.3],[-.6,1.9],[-2.3,.4],[2.4,1.7],[-1.2,-.7],[.4,-1.6]],'Ritrova i bottoni di mamma sul pavimento',{});
await R.d(`aera sorriso: Not bad! You see every little thing from down there.
io sorriso: I see every crumb too. Nobody has ever cleaned under that sofa.
aera furba: There's one more button. It fell on the pile of books. Think you can climb it?`);
await R.percorso(-1.7,2.3,1.6,{n:12,seme:11,testo:'Scala i libri di Aera'});
await R.d(`io gioia: I did it! I'm the king of the library!
aera risata: Your majesty, you're the size of a peanut.
madre dubbio: Kids? Who are you talking to, Aera?
aera choc: The... radio, Mom!`);
await R.grande();await R.d(`madre dolce: Eat something, both of you. And tomorrow it's going to be cold. Wear your scarf, or you'll catch something.
io dubbio: I never catch anything, Mom.
aera furba: Famous last words.`)}},
{id:'e12',c:0,t:'Mamma lo scopre',luogo:'nostra',async f(R){const G=R.G;await casa(R,1.6,1.3,PI,{ora:9,tempo:'freddo',sc:1});await R.metti('aera',.3,.6,.8);
await R.d(`aera dubbio: You look terrible. Is your nose always that red?
io triste: It's nothing. Just a little... a little...
io sforzo: ACHOO!`);await R.involontario('starnuto');
await R.d(`io choc: What? No! I didn't want to! It just happened!
aera choc: You sneezed yourself small?
io paura: And it won't work. I can't get big again!
aera seria: Hide. Mom is coming, and she is vacuum-cleaning today.`);
await R.metti('madre',-3.6,1.3,PI/2);const m=R.p('madre');await R.furtivo([{p:m,via:[[-1.6,1.6],[1.2,1.4],[1.6,-.6],[-1.2,-.6]],r:1.7,v:.55}],-3.2,-2.6,'Raggiungi la cucina senza farti vedere da mamma');
await R.d(`io sollievo: Okay. The kitchen. If I stay behind the table leg, nobody will ever...
madre choc: What in the world. Is that... is that my SON?
io paura: Hi, Mom. I can explain.
madre choc: You're smaller than a clothes peg!
aera dolce: It's okay, Mom! He does it all the time. It doesn't hurt him. He's like rubber.
madre dubbio: All the time? How long has this been going on?
io triste: Since yesterday. I was afraid you'd worry.
madre dolce: Of course I worry. I'm your mother. But you're you, whatever your size.`);
await R.d(`madre curiosa: Your sister said you're like rubber. What does she mean, exactly?
aera furba: I may have... stepped on him. A little. He thought it was funny!
madre dubbio: Aera! And you, was it really fine?
io sorriso: It's like a heavy pillow. I pop back up. Honestly, Mom.
madre curiosa: Hm. I would like to understand it. I'd never do it without asking. May I try, very gently? You can say no.`);
await R.presa('madre',{giochi:['palmo'],em:'dolce',prima:'madre: Come up here first. Slowly.',preso:'madre: I am holding you like a raspberry.',lui:'io: I can see the whole kitchen from here!',palmo:'madre: You were small once before, you know. But never this small.',dopo:'madre: Down we go. Mind the crumbs.'});
const n=await R.chiede('madre',{prima:'madre: Tell me if it is too much, all right?',preme:'madre: Goodness. You are so soft!',gira:'madre: And a tiny turn, like putting out a match.',lui:'io: Still fine down here!',dopo:'madre: Up you go. Oh, look at you, all flat!'});
await R.d(n?`madre risata: Well! I have squashed grapes for twenty years, and none of them ever waved at me.
io sorriso: Told you. Rubber.`:`madre dolce: Then no. Thank you for telling me honestly. That matters more than anything.
io sorriso: Thanks, Mom.`);
await R.d(`madre seria: Now, rules. One: nobody outside this house hears about this. Two: you never do it near the stove. Three: you tell me when something changes.
io dubbio: Something did change. I sneezed, and it happened by itself.
madre dolce: Then we start with hot soup. Help me find what I need, down there. I dropped my herbs.`);
await R.raccogli('radice',[[-3.4,-2.0],[-2.2,-1.5],[-1.4,-2.4],[-.4,-1.4],[-2.9,-.6]],'Trova le radici cadute sotto i mobili',{nascosti:1});
R.libera();await R.d(`io sorpresa: I feel it. It's like the wind letting go. I think I can grow again.`);await R.grande();
await R.tempismo(5,'Aiuta mamma: mescola al momento giusto');
await R.d(`madre sorriso: You cook like your grandmother. She couldn't sit still either.
io curiosa: Grandma Elda? You never talk about her.
madre triste: Another day, sweetheart. Eat while it's hot.`)}},
{id:'e13',c:0,t:'Il gatto dei vicini',luogo:'nostra',async f(R){const G=R.G;await casa(R,.4,1.2,PI,{ora:10.5,tempo:'sole',sc:1});await R.metti('aera',1.4,.5,-1);
await R.d(`aera sorriso: It stopped snowing in your nose? Good. I need a favour. A small one.
io dubbio: When you say small, you mean small small.
aera furba: My ring rolled out of the window and into the garden. I can't find it. But you could.
io sorriso: Fine. But you owe me an ice cream.`);
await R.esci('Esci in giardino');await R.metti('aera',-394,407.3,PI);await R.d(`aera curiosa: It must be in the grass over there. Watch out for Biscotto.
io dubbio: Who is Biscotto?
aera furba: The neighbour's cat. He's adorable. When you're bigger than him.`);
await R.piccolo();const c=R.animale('gatto',-391.5,410.6,{seme:4});let k=0;const vi=[[-393.2,409.2],[-391,410.8],[-393.6,411.4],[-396,409.6]];c.regia=()=>({x:vi[k%4][0],z:vi[k%4][1],v:.35});
await R.furtivo([{b:c,via:vi,r:1.5,ang:.5}],-392.4,411.8,'Attraversa il giardino senza farti vedere dal gatto',{visto:'Biscotto ti ha annusato! Torna indietro'});
await R.raccogli('stella',[[-392.0,412.1],[-391.6,411.6],[-392.8,412.4]],'Cerca fra l\'erba qualcosa che brilla',{nascosti:1});
await R.d(`io gioia: Got it! Aera, I've got the ring! It fits me like a hula hoop!`);suono('miao');
await R.d(`io paura: Oh no. Nice kitty. Good kitty.
aera choc: Run! Run to the door!`);c.regia=()=>({x:G.io.pos.x,z:G.io.pos.z,v:c.pos.distanceTo(G.io.pos)>.5?.62:.18});
await R.guida([[-393.2,410.6],[-394.4,409.2],[-394.9,407.6]],'Scappa!',{piedi:1,r:.16,tempo:38,inizio:0});c.regia=()=>({x:-390,z:413,v:.6});
await R.d(`io sforzo: Never. Again.
aera risata: He only wanted to play! You should have seen your little legs.
aera dolce: Thank you, really. Mom gave me that ring. It was Grandma's.
io curiosa: Grandma again. Why does nobody talk about her?
aera triste: I don't know. She left when we were tiny. Well. Regular tiny.`);
await R.grande();await R.d(`aera sorriso: Come on. Ice cream. I always pay my debts.`);R.segui('aera');await R.entra('gelateria','Vai in gelateria con Aera');
const g=await R.metti('aera',null);await R.scegli([['Prendo il cioccolato','a'],['Prendo la fragola','b'],['Quello che costa di più','c']]);
await R.d(`aera furba: You know, one scoop would last you a year if you ate it small.
io gioia: That is the smartest thing you have ever said.
aera sorriso: So... first day of university next week. Are you ready to hide this from two thousand people?
io dubbio: No. Not even a little.
aera risata: Ha! A little!`)}},
{id:'e14',c:0,t:'Prove generali',luogo:'nostra',async f(R){const G=R.G;await casa(R,-1,1.3,PI/2,{ora:15,tempo:'sole',sc:1});await R.metti('aera',.3,1.5,-PI/2);await R.metti('madre',.5,.4,-1.2);
await R.d(`madre seria: Before university, we train. If it happens by accident, you must know what to do.
aera gioia: I made a course! With my old toys. And I am the danger.
io paura: Why do you look so happy about that?`);
await R.percorso(2.6,2.6,-1.7,{n:16,seme:23,mobili:1,testo:'Percorso di Aera: attento alle scatole che si muovono'});
await R.d(`aera furba: Not bad. Level two: people walk without looking. Dodge my feet!
io dubbio: Gently, right?
aera sorriso: You can always say stop. But it wouldn't be training.`);
await R.schiva('aera',40,'Schiva i passi di Aera');
await R.d(`aera gioia: You're quick! Okay, one last thing. If someone does step on you, stay calm. Want to practise?`);
await R.chiede('aera',{prima:'aera: Ready? Stay loose, like a leaf.',preme:'aera: Squish. How is it?',gira:'aera: And if they twist, just roll with it.',lui:'io: I am a leaf. I am a very flat leaf.',dopo:'aera: Perfect. You survived your terrible sister.'});
await R.d(`aera gioia: And now, the flying lesson! Some people don't step. Some people grab.`);await R.presa('aera',{giochi:['aereo','gira'],em:'gioia',prima:'aera: Two fingers, one brother!',preso:'io: Aera! Not by the collar!',lui:'aera: You weigh less than a grape.',aereo:'aera: Neeeeow! Flight one to the sofa!',gira:'aera: And the famous spin!',dopo:'aera: Thank you for flying with me.'});
await R.d(`madre dolce: I have something for you too. A phone case. Your sister sewed a small pocket inside, in case you need a ride.
io dolce: You two made me a tiny pocket?
aera sorriso: Don't cry on it. You'd drown.`);await R.grande();
await R.d(`madre triste: One more thing. When the wind changes, listen to it. My mother used to say that.
io curiosa: What does it mean?
madre dolce: I never found out. Good night, love.`)}},
// ---- capitolo 2
{id:'e21',c:1,t:'Primo giorno',luogo:'atrio',async f(R){const G=R.G;await R.scena('fuori',-395,407,0,{ora:8.2,tempo:'sole',sc:1,uni:1});await R.d(`voce neutro: Good morning, Porto Vento! Clear sky, light wind from the south, and two thousand students late for class.`,{cam:1});
await R.entra('Università di Porto Vento','Vai all\'università');await R.metti('kaya',.6,1,0,{uni:1});
await R.d(`kaya sorriso: Hey! You look exactly as lost as I am.
io sorriso: Is it that obvious?
kaya risata: You walked past that sign three times. I'm Kaya. Literature. I also smell like bread, sorry, my parents own a bakery.
io gioia: That's the best smell anyone has ever apologised for.
kaya gioia: Ha! Okay, we're friends now. Come on, Professor Adler eats latecomers.`);
R.segui('kaya');await R.entra('Facoltà di Lettere','Trova l\'aula con Kaya');await R.metti('prof',0,-2.2,0);await R.metti('kaya',1.2,1.0,PI);
await R.d(`prof seria: Sit. Welcome to the History of Voyages. Who can tell me why people travel?`);
const n=await R.quiz([['Prof. Adler: “Perché l\'uomo viaggia?”','Per scoprire','Per dormire','Per sbaglio'],['“Cosa usavano i marinai per orientarsi?”','Le stelle','I gabbiani','Il telefono'],['“Che cos\'è una rosa dei venti?”','Un disegno con le direzioni','Un fiore di mare','Una tempesta']]);
await R.d(n>1?`prof sorriso: Good. Someone actually opened a book this summer.`:`prof dubbio: I see we have work to do.`);
await R.d(`prof curiosa: There is an old legend here, in Porto Vento. The Loose Wind. A wind that loosens things. Knots, doors, even people.
io sorpresa: People? What do you mean, people?
prof furba: Read chapter nine, and you'll tell me.`);
await R.metti('mirel',-1.2,1.4,PI/2);await R.d(`mirel seria: You're in my seat.
io dubbio: It doesn't have a name on it.
mirel furba: It has now. I'm Mirel. Remember it, new boy. I don't like repeating myself.
kaya dubbio: Ignore her. She's like that with everyone.`);
await R.entra('Mensa','Pranzo: raggiungi la mensa');await R.metti('juno',1,1.2,PI);await R.metti('kaya',.1,1.3,PI);
await R.d(`juno gioia: KAYA! Who's this? Is he fast? Does he play anything?
kaya risata: Juno, breathe. This is Juno. She does every sport that exists, and some that don't.
juno furba: We're short of hands today. The canteen lady is ill. Bet you can't carry five trays without spilling.
io sorriso: Bet I can.`);
await R.servi(5,'Aiuta in mensa');await R.d(`juno gioia: Ha! You're all right! Come and see us train at the sports hall, any day.
io sorriso: I will.
io dubbio: First day, and nobody noticed anything. Maybe this is going to be easy.`)}},
{id:'e22',c:1,t:'Capitolo nove',luogo:'biblioteca',async f(R){const G=R.G;await R.scena('Biblioteca Universitaria',null,0,0,{ora:17,tempo:'pioggia',sc:1,uni:1});await R.metti('sena',.4,.4,0);
await R.d(`sena sorpresa: Oh! Sorry. I didn't... people don't usually come here when it rains.
io sorriso: I'm looking for a book. Chapter nine. The Loose Wind.
sena curiosa: The old atlas? It's on the top shelf. The ladder is broken. I'm Sena, by the way. I take pictures. Mostly of things nobody looks at.
io dubbio: What if I could get up there without a ladder?
sena dubbio: How?
io paura: Um. Could you maybe look at the rain for a minute?`);
await R.metti('sena',3,2.2,0);const L=G.luogo.I;await R.percorso(-1.0,-.4,2.2,{n:18,seme:41,mobili:1,curva:1.4,testo:'Scala la pila di libri fino all\'atlante'});
await R.raccogli('lettera',[[-.2,-.2],[.5,-.8],[-.9,-1.3],[1.0,.1]],'Una busta è caduta dall\'atlante: raccogli i pezzi',{nascosti:1});
await R.d(`io sorpresa: There's handwriting in here. "E. The wind took me again today. I was as small as a thimble, and I was not afraid."
io choc: E... Elda? Grandma?`);
await R.d(`io paura: Footsteps. I should grow back... why isn't it working?`);G.bloccaT='Troppa agitazione: il potere non risponde';G.bT.classList.add('no');
await R.metti('mirel',-3,2.4,1.6);await R.furtivo([{p:R.p('mirel'),via:[[-2,1.6],[1.4,1.4],[1.6,-.4],[-1.4,-.4]],r:2,v:.6}],2.6,2.0,'Raggiungi Sena senza farti vedere da Mirel');
await R.d(`sena choc: Oh. Oh wow. You're... you're really little.
io paura: Please don't scream.
sena dolce: I never scream. Climb on, quick. Mirel is coming.`);
await R.scarpa('sena',[[1.6,2.4],[0,2.8],[-1.6,2.2],[-.4,1.4]],{testo:'Reggiti alla scarpa di Sena (A / D)'});
R.libera();await R.grande();await R.d(`sena dolce: So that's how you reached the shelf.
io triste: You can't tell anyone. Please.
sena sorriso: I take pictures of things nobody looks at. It doesn't mean I show them. Your secret is safe with me.
io dolce: Thank you, Sena.
sena curiosa: And that letter? Whoever E is, she sounds like you.`)}},
{id:'e22b',c:1,t:'Le regine del corridoio',luogo:'atrio',async f(R){const G=R.G;await R.scena('Università di Porto Vento',null,0,0,{ora:11,tempo:'sole',sc:1,uni:1});await R.metti('bea',.7,1.2,-2.6);await R.metti('rox',-.6,1.0,2.6);
await R.d(`bea furba: Look, Rox. The boy who walks past signs. Second year rules, darling: we sit by the window, and you carry the trays.
io dubbio: Is that written somewhere?
rox furba: It's written on my boots. Want to read them?
io sforzo: No, thank you. I just... oh no. Not now. Ah... ah...`);
await R.involontario('starnuto');
await R.d(`rox choc: Where did he go?
bea sorpresa: He was right here. Wait. What is that? On the floor.
bea gioia: Oh, this is the best day of my life.`);
await R.presa('bea',{giochi:['dondola','lente','aereo'],em:'furba',via:[[1.4,-.6],[-.8,-1.2]],prima:'bea: Come to Bea, little crumb.',preso:'io: Hey! Careful with the jacket!',lui:'bea: Two fingers! He fits in two fingers!',dondola:'bea: Tick, tock, tick, tock.',lente:'bea: He even has tiny eyebrows. Look at them go!',aereo:'bea: Ladies and gentlemen, this is your captain speaking!',porta:'bea: Come on, Rox, let us show him the campus.',dopo:'rox: My turn. My turn!'});
await R.d(`rox furba: Here's my game. It's called: the floor is Rox.
io paura: I already don't like it.
bea risata: Don't be a baby. She's only stepping. Mostly.`);
await R.schiva('rox',35,'Il gioco di Rox: non farti prendere',{v:1.25,attesa:.8});
const s=await R.chiede('rox',{prima:'rox: Stand still, crumb. It is tradition.',preme:'rox: Oh! It is like stepping on a marshmallow.',gira:'rox: And a twist, for the second years!',lui:'io: Is this... on the curriculum?',dopo:'rox: He popped back! Bea, he popped back!'});
await R.metti('tilde',2.0,1.6,-2);
await R.d(`tilde seria: Excuse me. That is my research specimen, and you are contaminating it.
bea dubbio: Your what?
tilde seria: Section four of the lab rules. Untrained people who touch it must fill in eleven forms. Each.
rox paura: Eleven?
bea sospiro: Ugh. Fine. Nerd. Keep your crumb.`.replace('sospiro','triste'));
await R.metti('bea',null);await R.metti('rox',null);
await R.presa('tilde',{giochi:['palmo','lente'],em:'dolce',prima:'tilde: May I? I have very steady hands.',preso:'tilde: Thumb and index, no pressure. Like a stamp.',lui:'io: You are much better at this.',palmo:'tilde: There. A palm is more stable than two fingers.',lente:'tilde: Four point nine centimetres. Fascinating. Sorry. Hello.',via:[[-1.2,-.4]],porta:'tilde: The lab is quiet at this hour. Hold on to my thumb.',dopo:'tilde: Specimen delivered.'});
await R.d(`io sorriso: There are no eleven forms, are there?
tilde furba: There are fourteen. I didn't want to scare them.
io risata: I'm the History guy. You just saved my life.
tilde dolce: I'm Tilde. Physics, and a little of everything. I won't tell anyone. But I have two hundred questions.`);
await R.percorso(1.6,-1.6,1.2,{n:17,seme:52,mobili:1,testo:'Esperimento di Tilde: arriva in cima alla pila di quaderni'});
R.libera();await R.d(`io sollievo: The wind let go. Stand back, please.`);await R.grande();
await R.metti('bea',1.0,1.0,-2.4);await R.d(`bea dubbio: You. Crumb. I lost my exam notes under the lockers, and nobody has arms that thin.
io furba: Nobody except a crumb?
bea triste: I might have been a little... much. Before.
io sorriso: A little. Ask me nicely.
bea seria: ...Please.`);
await R.piccolo();await R.raccogli('lettera',[[-1.6,-1.8],[-.8,-2.2],[.4,-2.0],[1.4,-1.7]],'Recupera gli appunti di Bea sotto gli armadietti',{nascosti:1});await R.grande();
await R.d(`bea sorpresa: All of them. You actually did it.
bea dolce: Fine. You can sit by the window. On Tuesdays.
tilde risata: That is the nicest thing she has ever said. I'm writing down the date.`);R.sc('bea',s?2:1)}},
{id:'e23',c:1,t:'Foglio rosa',luogo:'fuori',p:[-52,455],async f(R){const G=R.G;G.patente=1;await R.scena('fuori',-52,452,0,{ora:10,tempo:'sole',sc:1});await R.metti('theo',-50.6,453,-PI/2);
await R.d(`theo sorriso: You must be Aera's brother. I'm Theo. I teach people to drive without crying. Mostly me, not crying.
io dubbio: Is it that bad?
theo risata: Last week a girl parked on a fountain. You'll be fine.`);
const st=[-47.5,508,PI/2];await R.auto('utilitaria',-47.5,509,PI/2,'#e0a83a',{});
await R.guida([[-20,508],[-4,480],[-4,430],[-40,424],[-96,424],[-101,470]],'Lezione 1: guida con calma, senza urtare',{inizio:st,urti:4,r:8});
await R.d(`theo gioia: Smooth! Okay, now the fun part. Out of town. Feel the road, don't fight it.`,{cam:1});
await R.guida([[-104,504],[0,540],[0,585],[-150,588],[-300,588],[-450,588],[-600,590]],'Lezione 2: la costiera. Arriva prima del tempo',{inizio:st,tempo:120,r:11});
await R.d(`theo sorriso: Now stop exactly where I tell you. The examiner loves this.`,{cam:1});
await R.guida([[-690,586],[-560,588],[-450,588]],'Esame: fermati dentro ogni segnale',{inizio:[-600,590,PI/2],ferma:1,r:5});await G.scendi();await R.metti('theo',null);
await R.d(`theo gioia: Congratulations! You have a licence, and I still have all my hair.
io gioia: I passed? I really passed?
theo sorriso: Take the little yellow one. It was going to be scrapped anyway. She likes you.
io risata: My first car! She is horrible! I love her!`);
await R.auto('utilitaria',G.io.pos.x+2.5,588,-PI/2,'#e0a83a');await R.guida([[-520,560],[-520,470],[-416,462],[-410,424],[-396,424]],'Porta la macchina a casa',{r:9});await G.scendi();await R.metti('aera',null);
await R.d(`aera choc: What is THAT?
io gioia: Freedom, dear sister. Four wheels of freedom.
aera risata: It has three and a half wheels. Move over, I'm choosing the music.`)}},
{id:'e24',c:1,t:'La festa',luogo:'giochi',async f(R){const G=R.G;await R.scena('giochi',null,0,0,{ora:21,tempo:'sole',sc:1});await R.metti('juno',.6,.8,0);await R.metti('kaya',-.5,.8,0);
await R.d(`juno gioia: You came! Dance machine, right now. Loser buys the drinks.
kaya risata: She hasn't lost since school. Good luck.`);
const p=await R.ritmo('Sfida di ballo contro Juno',{n:36,bpm:112,seme:12});await R.d(p>.6?`juno choc: What? You beat me? NOBODY beats me!
io gioia: I train on very small floors.`:`juno risata: Ha! Still the queen! But you have rhythm, I'll give you that.`);
await R.metti('mirel',1.4,-.2,-1);await R.d(`mirel furba: How sweet. The new boy dances. I've been watching you. You disappear a lot.
io paura: I... have a small bladder.
mirel dubbio: Hm. Small. Yes. That's the word I was thinking of.`);
await R.d(`io paura: My heart is beating too fast. Not now. Not here!`);await R.involontario('paura');
await R.d(`io choc: Everyone is dancing! And I'm on the dance floor!`);await R.schiva('juno',45,'Pista da ballo: schiva i passi',{attesa:.72});
await R.d(`mirel furba: Well, well, well. I knew I saw something fall.
io paura: Mirel. I can explain.
mirel furba: No need. This is far better than an explanation. You called it "your seat", didn't you? On the first day.
io dubbio: You called it that!
mirel risata: Details. Let's make a deal, little one. You let me step on you, once, properly. And I forget what I saw.
io seria: And if I say no?
mirel sorriso: Then I forget it anyway. I'm mean, not a monster. But I'd be terribly disappointed.`);
await R.chiede('mirel',{prima:'mirel: Hold still. I want to do this right.',preme:'mirel: There. Where you belong.',gira:'mirel: And grind. Like a cigarette I never smoked.',lui:'io: You are enjoying this way too much!',dopo:'mirel: Not even a scratch? Fascinating.'});
await R.d(`mirel curiosa: You're interesting. I hate it when people are interesting.
juno choc: Is that... is that HIM? He's a pocket person!
kaya choc: Oh my goodness. Are you okay down there?
io sorriso: So much for my secret.
kaya dolce: It's still a secret. There are just more of us in it.`);R.libera();await R.grande()}},
{id:'e25',c:1,t:'L\'esame',luogo:'aula',async f(R){const G=R.G;await R.scena('Biblioteca Universitaria',null,0,0,{ora:9,tempo:'freddo',sc:1,uni:1});await R.metti('kaya',.6,.6,0);await R.metti('sena',-.6,.8,0);
await R.d(`kaya paura: The exam is in one hour, and I cannot remember a single date.
sena sorriso: Then we test each other. Quickly.`);
await R.quiz([['Kaya: “Come si chiama il vento della leggenda?”','Il Vento Sciolto','La Bora','Lo Zefiro'],['Sena: “Cosa scioglie, secondo l\'atlante?”','I nodi, le porte e le persone','Il ghiaccio','Le promesse'],['Kaya: “Dove nasce, secondo la leggenda?”','In una torre fra i monti','Sul fondo del lago','Dentro una conchiglia']]);
await R.d(`kaya choc: My notes! I left them at the bakery! All of them!
io seria: I have a car, and forty minutes. Go to class. I'll be back.`);
await R.entra('panificio','Corri al forno della famiglia di Kaya');await R.raccogli('lettera',[[1,1.4],[-1.2,.6],[.4,-.4],[-1.6,1.8]],'Raccogli gli appunti di Kaya',{r:.7,s:3});await R.esci();
const p=R.porta('Facoltà di Lettere');await R.arriva(p.px,p.pz+2,'Riporta gli appunti in aula prima dell\'esame',{r:4});await R.entra('Facoltà di Lettere');await R.metti('prof',0,-2.2,0);
await R.d(`prof seria: You are four seconds late. Sit.
io dubbio: Four seconds. Fine.
io sforzo: Oh no. It's cold in here. It's so cold. A... a...`);await R.involontario('starnuto');
await R.d(`io choc: In the middle of an exam! And my pen is as tall as a tree!`);
await R.percorso(1.0,1.0,2.6,{n:14,seme:77,mobili:1,testo:'Raggiungi il foglio in cima ai libri'});await R.tempismo(6,'Scrivi le risposte spingendo la penna',{v:.6});
await R.schiva('prof',30,'La professoressa passeggia fra i banchi: schivala',{v:.8,attesa:1});R.libera();await R.grande();
await R.d(`prof furba: Curious. Your answers are excellent. Your handwriting is... microscopic.
io paura: I was trying to save paper, Professor.
prof dolce: I knew someone who wrote like that. A long time ago. Elda Vento. Do you know that name?
io choc: She's my grandmother.
prof sorpresa: Then you should go to the sea this summer. The lighthouse keeper has something that belongs to her.`);
await R.d(`io curiosa: The lighthouse. Grandma. The wind. It's all the same story.`)}}
];
