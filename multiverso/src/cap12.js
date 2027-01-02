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
await R.raccogli('bottone',[[1.4,.3],[-.6,1.9],[-1.2,-.7],[.4,-1.6]].sort(()=>Math.random()-.5).slice(0,3),'Ritrova i bottoni di mamma sul pavimento',{});
await R.d(`aera sorriso: Not bad! You see every little thing from down there.
io sorriso: I see every crumb too. Nobody has ever cleaned under that sofa.
aera furba: Ten minutes to lunch. The whole living room is your playground. What do we try first?`);
await R.d(`aera paura: Careful! Mom is crossing the room, and she never looks down!`);
{const k=await R.passi('madre',{t:'Mamma attraversa il salotto'});await R.d(k?`aera sollievo: That was close! She missed you by a crumb!
madre dubbio: What are you two whispering about?`:`madre dubbio: Did I just step on a grape?
aera risata: No, Mom! That was... a very soft bit of carpet!
io sforzo: I am fine. I am a carpet.`)}
await R.dispetto('aera');await R.libere(2,'Provate il potere come volete',[
['Sfida Aera: prova a prendermi!',async()=>{await R.d(`aera furba: You against my shoes? Oh, little brother. You are on.`);const k=await R.passi('aera',{apposta:1,s:18,t:'Aera ci prova apposta'});await R.d(k?`aera sforzo: Stand still! How are you so fast?
io gioia: Small legs, big ideas!`:`aera gioia: Got you! One point for the shoes.
io risata: Rematch. After I am round again.`)}],
['Scala la torre di libri',async()=>{await R.percorso(-1.7,2.3,1.6,{n:10,seme:11,testo:'Scala i libri di Aera'});await R.d(`io gioia: I did it! I'm the king of the library!
aera risata: Your majesty, you're the size of a peanut.`)}],
['Vola su un aeroplano di carta',async()=>{await R.viaggio('aereo',[[.4,1.1,1.3],[-.6,1.4,1.5],[-1.8,1.2,1.35],[-2.7,1.5,1.1],[-3.2,1.7,.5],[-3.4,1.8,.06]],{v:.8,passo:.7,largo:.16,testo:'Guida il volo: su, giù e di lato'});await R.d(`io gioia: I flew! I actually flew across the living room!
aera choc: You almost landed in the soup, pilot.`)}],
['Corri con lo skateboard giocattolo',async()=>{await R.viaggio('skate',[[.6,1.6,.004],[-.3,1.9,.004],[-1.2,1.6,.004],[-2.1,1.9,.004],[-2.9,1.65,.004],[-3.6,1.8,.004]],{v:.95,passo:.5,largo:.12});await R.d(`aera risata: New family record! And no helmet, as usual.
io furba: Helmets do not come in my size.`)}],
['Fai uno scherzo ad Aera',async()=>{await R.d(`aera dubbio: Wait. Where did you go?`);const er=await R.tempismo(3,'Slega il laccio senza farti sentire',{v:.6});await R.d(er?`aera furba: I can feel you down there, you little pest.
io paura: It was the wind!`:`aera choc: My laces! Both of them? How did you even do that?
io gioia: Tiny hands. Big talent.`)}],
['Balla sui tasti della radio',async()=>{const k=await R.ritmo('Salta da un tasto all\'altro',{n:16,bpm:108});await R.d(k>.6?`aera gioia: That is a real song! You are playing it with your feet!`:`aera risata: That was not music. That was an accident.`)}]]);
await R.d(`madre dubbio: Kids? Who are you talking to, Aera?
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
const modo=await R.scegli([['Di soppiatto, dietro ai mobili','f'],['Dall\'alto, sui libri','l'],['Di corsa, sullo skateboard','s']]);
if(modo=='l')await R.percorso(-1.7,2.3,1.6,{n:12,seme:31,mobili:1,testo:'Passa sopra al pavimento: niente briciole, niente aspirapolvere'});
if(modo=='s')await R.viaggio('skate',[[.6,1.7,.004],[-.3,1.95,.004],[-1.2,1.6,.004],[-2.1,1.95,.004],[-2.9,1.65,.004],[-3.6,1.8,.004]],{v:1.1,passo:.45,largo:.12});
await R.metti('madre',modo=='f'?-3.6:-2.6,modo=='f'?1.3:-.4,PI/2);const m=R.p('madre');if(modo=='f')await R.furtivo([{p:m,via:[[-1.6,1.6],[1.2,1.4],[1.6,-.6],[-1.2,-.6]],r:1.7,v:.55}],-3.2,-2.6,'Raggiungi la cucina senza farti vedere da mamma');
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
await R.libere(2,'Aiuta mamma con la zuppa',[
['Cerca le radici sotto i mobili',async()=>{await R.raccogli('radice',[[-3.4,-2.0],[-2.2,-1.5],[-1.4,-2.4],[-.4,-1.4],[-2.9,-.6]].sort(()=>Math.random()-.5).slice(0,3),'Trova le radici cadute sotto i mobili',{nascosti:1})}],
['Assaggia e indovina cosa manca',async()=>{const v=[['È troppo dolce. Cosa aggiungi?','Un pizzico di sale','Altro zucchero','Una moneta'],['Ha poco profumo. Cosa ci vuole?','Il rosmarino','Il sapone','La sabbia'],['È troppo densa. Cosa serve?','Un po\' d\'acqua','Altra farina','Un cucchiaio in più'],['Pizzica troppo! Come si rimedia?','Un goccio di latte','Altro peperoncino','Ghiaccio nel piatto']].sort(()=>Math.random()-.5).slice(0,2),n=await R.quiz(v);await R.d(n>1?`madre sorpresa: You have a real palate. A microscopic one, but real.`:`madre risata: Let us keep you away from the salt, shall we?`)}],
['Sbuccia i piselli a tempo',async()=>{await R.ritmo('Un pisello a ogni battito',{n:16,bpm:100});await R.d(`madre sorriso: One pea is as big as your head, and you still won.
io sforzo: That last one fought back.`)}],
['Apparecchia fra i piedi di Aera',async()=>{const k=await R.passi('aera',{t:'Aera porta i piatti e non vede il pavimento'});await R.d(k?`io gioia: Three plates, zero squashed brothers!
aera sorpresa: You were under there the whole time?`:`aera choc: Oh no! Was that you? I thought it was a bread roll!
io sforzo: Common mistake.`)}],
['Fai il postino fra mamma e Aera',async()=>{await R.tappe([[-2.4,.9],[-.8,1.4],[.4,.9]],'Consegna il biglietto ad Aera',{r:.22});await R.d(`aera curiosa: A letter? It says: come and set the table. Signed, Mom.
aera triste: I liked you more before you had a job.`)}]]);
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
await R.piccolo();{const k=await R.passi('aera',{t:'Aera cerca nell\'erba e non ti vede'});await R.d(k?`io sollievo: Hey! Up there! Look where you walk!
aera risata: Sorry! The grass is taller than you!`:`aera sorpresa: Wait, was that a mushroom?
io sforzo: It was me. Again.
aera choc: Sorry! Really! That one was an accident!`)}const md=await R.scegli([['Passa di nascosto','f'],['Distrailo con un filo d\'erba','d'],['Fattelo amico','a']]);const c=R.animale('gatto',-391.5,410.6,{seme:4});if(md=='d'){await R.tempismo(3,'Muovi il filo d\'erba al momento giusto',{v:.6});await R.d(`io furba: Look at the grass, Biscotto. Very interesting grass.`)}if(md=='a'){await R.ritmo('Fai le fusa con lui',{n:12,bpm:88});await R.d(`io dolce: See? I am a friend. A very small, not edible friend.`)}let k=0;const vi=[[-393.2,409.2],[-391,410.8],[-393.6,411.4],[-396,409.6]];c.regia=()=>({x:vi[k%4][0],z:vi[k%4][1],v:.35});
await R.furtivo([{b:c,via:vi,r:md=='f'?1.5:.8,ang:md=='f'?.5:.35}],-392.4,411.8,'Attraversa il giardino senza farti vedere dal gatto',{visto:'Biscotto ti ha annusato! Torna indietro'});
await R.raccogli('stella',[[-392.0,412.1],[-391.6,411.6],[-392.8,412.4]],'Cerca fra l\'erba qualcosa che brilla',{nascosti:1});
await R.dispetto('aera');await R.d(`io gioia: Got it! Aera, I've got the ring! It fits me like a hula hoop!`);suono('miao');
await R.d(`io paura: Oh no. Nice kitty. Good kitty.
aera choc: Run! Run to the door!`);c.regia=()=>({x:G.io.pos.x,z:G.io.pos.z,v:c.pos.distanceTo(G.io.pos)>.5?.62:.18});
if(await R.scegli([['Scappa a piedi!','p'],['Salta sullo skateboard!','s']])=='s'){const y=(x,z)=>G.mondo.suolo(x,z)+.03;await R.viaggio('skate',[[-392.4,411.8],[-393.2,410.6],[-394.0,409.6],[-394.6,408.6],[-394.9,407.6]].map(([x,z])=>[x,z,y(x,z)]),{v:1.0,passo:.55,largo:.14})}else await R.guida([[-393.2,410.6],[-394.4,409.2],[-394.9,407.6]],'Scappa!',{piedi:1,r:.16,tempo:38,inizio:0});c.regia=()=>({x:-390,z:413,v:.6});
await R.d(`io sforzo: Never. Again.
aera risata: He only wanted to play! You should have seen your little legs.
aera dolce: Thank you, really. Mom gave me that ring. It was Grandma's.
io curiosa: Grandma again. Why does nobody talk about her?
aera triste: I don't know. She left when we were tiny. Well. Regular tiny.`);
await R.grande();await R.d(`aera sorriso: Come on. Ice cream. I always pay my debts.`);R.segui('aera');if(await R.scegli([['Camminate con calma','c'],['Gara: chi arriva ultimo paga!','g']])=='g'){const t=G.t,o=R.porta('gelateria');await R.entra('gelateria','Corri in gelateria! (tieni premuto Corri)');await R.d(G.t-t<20+Math.hypot(o.px+395,o.pz-407)/4.6?`aera sforzo: Okay. Okay! You win. My legs are longer, this makes no sense.`:`aera gioia: First! You pay, slowpoke!`)}else await R.entra('gelateria','Vai in gelateria con Aera');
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
await R.piccolo();await R.libere(2,'Scegli le prove del corso',[
['Le scatole che si muovono',()=>R.percorso(2.6,2.6,-1.7,{n:13,seme:23,mobili:1,testo:'Percorso di Aera: attento alle scatole che si muovono'})],
['Mamma pensa ad altro',async()=>{const k=await R.passi('madre',{s:16,t:'Mamma cammina e pensa ad altro'});await R.d(k?`madre sorpresa: Were you there? I did not see you at all. That is exactly the problem.`:`madre choc: Oh, sweetheart! I was thinking about the laundry!
io sorriso: It happens. That is why we practise.`)}],
['Il pilota di aeroplani',async()=>{await R.viaggio('aereo',[[.4,1.1,1.2],[-.6,1.4,1.6],[-1.8,1.1,1.2],[-2.8,1.6,1.4],[-3.4,1.8,.1]],{v:1.0,passo:.55,largo:.18,testo:'Guida il volo: su, giù e di lato'});await R.d(`aera gioia: Landing approved! Nobody lost an eyebrow!`)}],
['Restare immobile come un giocattolo',async()=>{const er=await R.tempismo(4,'Mamma guarda: resta fermo al momento giusto',{v:.65});await R.d(er<2?`madre dubbio: Aera, this doll looks exactly like your brother.
aera risata: See? Perfect disguise!`:`madre risata: The doll just blinked at me.`)}],
['Nascondino con mamma',async()=>{await R.furtivo([{p:R.p('madre'),via:[[-1.6,1.6],[1.2,1.4],[1.6,-.6],[-1.2,-.6]],r:1.6,v:.6}],-3.2,-2.6,'Arriva in cucina senza farti vedere');await R.d(`madre sorpresa: How did you get past me? I raised you, I know all your tricks!`)}],
['Chiedere aiuto con i segnali',async()=>{const k=await R.ritmo('Batti il segnale di soccorso',{n:12,bpm:92});await R.d(k>.6?`aera sorriso: Loud and clear. If I hear that, I come running.`:`aera dubbio: I think you just ordered a pizza.`)}]]);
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
await R.d(`kaya gioia: We have an hour before lunch, and the clubs are looking for new people. Come on, let's try something!`);
await R.libere(2,'Prova i club dell\'università',[
['Club di pallacanestro',async()=>{let n=0;for(let i=0;i<4;i++)if(!await R.tempismo(1,`Tiro ${i+1} di 4`,{v:.8+i*.1}))n++;await R.d(n>2?`kaya gioia: Look at you! The whole team is staring!`:`kaya risata: You hit the clock. Twice. I respect that.`)}],
['Coro',async()=>{const k=await R.ritmo('Canta a tempo',{n:18,bpm:96});await R.d(k>.6?`kaya sorpresa: You can sing? You really can sing!`:`kaya risata: Maybe we mime the next one.`)}],
['Club di fotografia',async()=>{await R.foto(R.p('kaya'),'Fai un ritratto a Kaya',{max:6,min:.8,h:1.2});await R.d(`kaya sorriso: Oh, I like this one. I look like I know what I am doing.`)}],
['Esplora l\'atrio da piccolo',async()=>{await R.d(`io furba: Nobody is looking. Five minutes, tiny size. What could go wrong?`);const k=await R.passi('kaya',{s:16,t:'Kaya ti cerca e non guarda in basso'});await R.d(k?`kaya dubbio: Where did he go? He was right here.
io sollievo: Too close. Way too close.`:`kaya dubbio: Ew. Did I step on a gummy bear?
io sforzo: First day of university. First shoe of university.`);await R.grande();await R.d(`kaya sorpresa: There you are! Were you behind that plant?`)}],
['Quiz lampo di storia',async()=>{const n=await R.quiz([['Chi disegnava le coste per i marinai?','Il cartografo','Il fornaio','Il giardiniere'],['Cosa segna l\'ago di una bussola?','Il nord','L\'ora','La pioggia'],['Come si chiama il diario di una nave?','Giornale di bordo','Libro di cucina','Album di foto']].sort(()=>Math.random()-.5).slice(0,2));await R.d(n>1?`kaya gioia: We won a pen! My first academic prize!`:`kaya risata: Well, now we know what we have to study.`)}],
['Distribuisci volantini con Kaya',async()=>{await R.raccogli('lettera',[[-1.6,1.2],[1.8,.4],[.2,2.2],[-1.0,-.8]],'Il vento ha sparso i volantini: raccoglili',{s:4});await R.d(`kaya gioia: Saved! The poetry club owes you its life. All three of them.`)}]]);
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
await R.metti('sena',3,2.2,0);const L=G.luogo.I;const sa=await R.scegli([['Scala la pila di libri','l'],['Vola su un foglio piegato','v']]);if(sa=='l')await R.percorso(-1.0,-.4,2.2,{n:16,seme:41,mobili:1,curva:1.4,testo:'Scala la pila di libri fino all\'atlante'});else{await R.piccolo();await R.viaggio('aereo',[[1.6,2.0,.3],[.8,1.7,.9],[-.2,1.9,1.4],[-1.0,1.5,1.7],[-1.4,.9,1.5],[-1.0,.3,.9],[-.4,0,.06]],{v:.85,passo:.6,largo:.16,testo:'Guida il volo: su, giù e di lato'})}
await R.raccogli('lettera',[[-.2,-.2],[.5,-.8],[-.9,-1.3],[1.0,.1]],'Una busta è caduta dall\'atlante: raccogli i pezzi',{nascosti:1});
await R.d(`io sorpresa: There's handwriting in here. "E. The wind took me again today. I was as small as a thimble, and I was not afraid."
io choc: E... Elda? Grandma?`);
await R.d(`io paura: Footsteps. I should grow back... why isn't it working?`);G.bloccaT='Troppa agitazione: il potere non risponde';G.bT.classList.add('no');
await R.metti('mirel',-3,2.4,1.6);await R.furtivo([{p:R.p('mirel'),via:[[-2,1.6],[1.4,1.4],[1.6,-.4],[-1.4,-.4]],r:2,v:.6}],2.6,2.0,'Raggiungi Sena senza farti vedere da Mirel');
{const k=await R.passi('mirel',{t:'Mirel passa di corsa fra gli scaffali'});await R.d(k?`mirel dubbio: Strange. I could swear I heard someone breathing.`:`mirel dubbio: Ugh. Chewing gum in a library. Disgusting.
io sforzo: I am not chewing gum.`)}
await R.d(`sena choc: Oh. Oh wow. You're... you're really little.
io paura: Please don't scream.
sena dolce: I never scream. Climb on, quick. Mirel is coming.`);
await R.scarpa('sena',[[1.6,2.4],[0,2.8],[-1.6,2.2],[-.4,1.4]],{testo:'Reggiti alla scarpa di Sena: destra e sinistra'});
R.libera();await R.grande();await R.d(`sena dolce: So that's how you reached the shelf.
io triste: You can't tell anyone. Please.
sena sorriso: I take pictures of things nobody looks at. It doesn't mean I show them. Your secret is safe with me.
io dolce: Thank you, Sena.
sena curiosa: And that letter? Whoever E is, she sounds like you.`)}},
{id:'e22b',c:1,t:'Le regine del corridoio',luogo:'atrio',async f(R){const G=R.G;await R.scena('Università di Porto Vento',null,0,0,{ora:11,tempo:'sole',sc:1,uni:1});await R.metti('bea',.7,1.2,-2.6);await R.metti('rox',-.6,1.0,2.6);
await R.d(`bea furba: Look, Rox. The boy who walks past signs. Second year rules, darling: we sit by the window, and you carry the trays.
io dubbio: Is that written somewhere?
rox furba: It's written on my boots. Want to read them?`);
{const s=await R.scegli([['Rispondi con una battuta','b'],['Proponi una sfida','s'],['Ignorale','i']]);if(s=='b')await R.d(`io furba: I would, but I left my very long reading glasses at home.
rox risata: Bea, he is funny. Can we keep him?`);else if(s=='s'){await R.d(`io sorriso: Let us settle it. One game. If I win, you carry the trays.`);const e=await R.ritmo('Sfida di ballo nel corridoio',{n:18,bpm:112});await R.d(e>.6?`bea choc: He won. Nobody saw that. Nobody!
rox sorpresa: Everybody saw that.`:`bea furba: Adorable. Terrible, but adorable.`)}else await R.d(`bea sorpresa: Did he just walk past me? People do not walk past me.`)}
await R.d(`io sforzo: Sorry, I just... oh no. Not now. Ah... ah...`);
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
const st=[-47.5,508,PI/2],lun=[-150,584.5,-PI/2];await R.auto('utilitaria',-47.5,509,PI/2,'#e0a83a',{});
/* ogni lezione riparte dal suo punto, a macchina ferma */
const via=async q=>{G.buio=1;await G.aspetta(.35);const a=G.auto;if(a){a.pos.set(q[0],G.mondo.suolo(q[0],q[1]),q[1]);a.yaw=q[2];a.v=0;a.vl=0;a.y0=undefined}G.P.taglio=1;await G.aspetta(.15);G.buio=0},ferma=()=>{if(G.auto)G.auto.v=0};let punti=0;
await R.d(`theo curiosa: First rule: the student chooses. Two lessons, then the exam. What scares you most?`,{cam:1});
await R.libere(2,'Scegli le lezioni di guida',[
['Un giro tranquillo in città',async()=>{await via(st);if(await R.guida([[-20,508],[1,503],[3.5,476],[3.5,424],[-20,416.5],[-90,416.5],[-107.5,421],[-107.5,470]],'Guida con calma, senza urtare',{inizio:st,urti:4,r:8}))punti++;ferma();await R.d(R.botte?`theo dubbio: We touched something. Let's call it a hug.`:`theo gioia: Smooth! Not one scratch. Who are you?`,{cam:1})}],
['La costiera contro il tempo',async()=>{await via([-60,588-3.5,-PI/2]);if(await R.guida([[-150,588],[-300,588],[-450,588],[-600,590]],'La costiera: arriva prima del tempo',{inizio:[-60,584.5,-PI/2],tempo:75,r:11}))punti++;ferma();await R.d(R.resto>.35?`theo choc: That was fast. My hat is still back there!
io risata: You weren't wearing a hat.`:`theo sorriso: Feel the road, don't fight it. You're getting there.`,{cam:1})}],
['Lo slalom fra le bandierine',async()=>{await via(lun);if(await R.guida([[-185,583],[-215,588.5],[-245,583],[-275,588.5],[-305,583],[-335,586]],'Slalom: passa a zigzag nei segnali',{inizio:lun,r:2.6,tempo:70}))punti++;ferma();await R.d(`theo risata: Left, right, left, right! My breakfast is dancing!
io gioia: Again?
theo paura: No. Please, no.`,{cam:1})}],
['Il parcheggio perfetto',async()=>{await via([-600,590,PI/2]);if(await R.guida([[-560,588],[-520,588],[-480,588]],'Fermati dentro ogni segnale',{inizio:[-600,590,PI/2],ferma:1,r:4.5}))punti++;await R.d(`theo gioia: Beautiful. You could park a piano like that.`,{cam:1})}],
['I cartelli, a raffica',async()=>{ferma();const n=await R.quiz([['Triangolo rosso con il bordo in giù: cosa fai?','Dai la precedenza','Acceleri','Suoni il clacson'],['Semaforo giallo, e fai in tempo a fermarti. Cosa fai?','Ti fermi','Acceleri','Chiudi gli occhi'],['Un pedone è sulle strisce. Cosa fai?','Lo lasci passare','Gli giri intorno','Lo saluti e passi'],['Piove forte. Cosa cambi?','Vai più piano','Vai più veloce','Spegni i fari'],['Ti senti stanco al volante. Cosa fai?','Ti fermi a riposare','Alzi la musica','Guidi più in fretta']].sort(()=>Math.random()-.5).slice(0,3));if(n>1)punti++;await R.d(n>1?`theo sorpresa: You actually read the book? Nobody reads the book!`:`theo dubbio: We will look at the pictures again. Slowly.`,{cam:1})}],
['Partenze a tempo, col motore',async()=>{ferma();const e=await R.tempismo(4,'Lascia la frizione al punto giusto',{v:.6});if(e<2)punti++;await R.d(e<2?`theo gioia: Like butter! I didn't even spill my coffee.`:`theo risata: That was not a car. That was a kangaroo.`,{cam:1})}]]);
await R.d(`theo sorriso: Exam time! You choose the road. The examiner is me, with a serious face.`,{cam:1});
const es=await R.scegli([['Esame in città','c'],['Esame sul lungomare','m']]);if(es=='c'){await via(st);await R.guida([[-14,507],[3.5,470],[3.5,428]],'Esame: fermati dentro ogni segnale',{inizio:st,ferma:1,r:6})}else{await via([-600,590,PI/2]);await R.guida([[-530,588],[-450,588]],'Esame: fermati dentro ogni segnale',{inizio:[-600,590,PI/2],ferma:1,r:5})}
ferma();await G.scendi();await R.metti('theo',null);
await R.d(`theo gioia: Congratulations! You have a licence, and I still have all my hair.
io gioia: I passed? I really passed?
theo sorriso: Take the little yellow one. It was going to be scrapped anyway. She likes you.
io risata: My first car! She is horrible! I love her!`);
if(punti>1){G.S.soldi=(G.S.soldi||0)+10;G.avviso('Lezioni superate: Theo ti rende 10 €',3)}
{const casa=await R.scegli([['Porti la macchina a casa','c'],['Le fai prima vedere il mare','m'],['Provi ad arrivare in un lampo','t']]),q=es=='c'?[[-101,416.5],[-250,416.5],[-396,416.5]]:[[-520,585],[-516.5,555],[-516.5,500],[-516.5,421],[-496,423.5],[-396,423.5]],p=es=='c'?[-10,416.5,-PI/2]:[-462,584.5,-PI/2];await R.auto('utilitaria',p[0],p[1],p[2],'#e0a83a');
if(casa=='m'){await R.guida([[-560,588],[-690,586]],'Giro panoramico sul lungomare',{r:11});ferma();await R.d(`io dolce: Look at that, little one. That's the sea. You and me are going everywhere.`);await via([-600,590,PI/2]);await R.guida([[-520,585],[-516.5,555],[-516.5,500],[-516.5,421],[-496,423.5],[-396,423.5]],'E adesso a casa',{r:10})}
else await R.guida(q,'Porta la macchina a casa',{r:9,...(casa=='t'?{tempo:es=='c'?60:75,inizio:p}:{})});}
ferma();await G.scendi();await R.scena('fuori',-395,409.5,0,{ora:18,sc:1});await R.metti('aera',-393.6,411,-2.4);
await R.d(`aera choc: What is THAT?
io gioia: Freedom, dear sister. Four wheels of freedom.
aera risata: It has three and a half wheels. And something just fell off. In the grass.
io dubbio: I'll find it. I have a very good view from down there.`);
await R.piccolo();await R.raccogli('bottone',[[-394.4,410.2],[-393.4,409.4],[-395.4,410.8]],'Trova le viti perse nell\'erba',{nascosti:1});
{const c=await R.scegli([['Avverti Aera che sei lì sotto','a'],['Zitto zitto, torni indietro','z'],['La sfidi: scommetto che non mi prendi!','s']]);
if(c=='a')await R.d(`io paura: Aera! Down here! Watch the shoes!
aera sorriso: I see you, I see you. For once.`);
else{const k=await R.passi('aera',c=='s'?{apposta:1,s:16,t:'Aera accetta la sfida'}:{t:'Aera gira intorno alla macchina e non guarda'});
await R.d(c=='s'?(k?`aera sforzo: You drive like a snail and run like a rabbit!
io gioia: Licensed on both!`:`aera gioia: Parked! Perfectly parked! Under my shoe!
io sforzo: Theo would be proud.`):(k?`io sollievo: That was my third near miss today. And I was only driving for two of them.`:`aera choc: Oh! Was that the missing screw?
io sforzo: No. The screw is fine. I'm the one who is flat.`))}}
await R.grande();await R.d(`aera gioia: Fine, she's lovely. Move over, I'm choosing the music.`)}},
{id:'e24',c:1,t:'La festa',luogo:'giochi',async f(R){const G=R.G;await R.scena('giochi',null,0,0,{ora:21,tempo:'sole',sc:1});await R.metti('juno',.6,3.2,0);await R.metti('kaya',-.5,2.9,0);let bravo=0;
await R.d(`juno gioia: You came! The whole arcade is ours tonight. What do we play first?
kaya risata: Choose well. She takes games very seriously.`);
await R.libere(2,'La serata è vostra: scegliete voi',[
['Sfida di ballo contro Juno',async()=>{const p=await R.ritmo('Sfida di ballo contro Juno',{n:26,bpm:112,seme:12});if(p>.6)bravo++;await R.d(p>.6?`juno choc: What? You beat me? NOBODY beats me!
io gioia: I train on very small floors.`:`juno risata: Ha! Still the queen! But you have rhythm, I'll give you that.`)}],
['La gru dei peluche',async()=>{const e=await R.tempismo(3,'Ferma la gru sopra al peluche',{v:.75,l:.14});if(e<2)bravo++;await R.d(e<2?`kaya gioia: You got the whale! I have wanted that whale for three years!
io sorriso: Then she's yours.`:`kaya risata: The machine ate your coins and laughed at you.`)}],
['Una canzone con Kaya',async()=>{const p=await R.ritmo('Karaoke: canta a tempo con Kaya',{n:20,bpm:92});if(p>.6)bravo++;await R.d(p>.6?`juno sorpresa: People are clapping. Real people!`:`juno risata: I have heard cats fight with more melody. I loved it.`)}],
['La foto ricordo',async()=>{await R.foto(R.p('juno'),'Fai una foto a Juno in posa',{max:6,min:.8,h:1.3});await R.d(`juno furba: Did you get my good side?
kaya risata: Both sides are loud, Juno.`)}],
['Quiz della sala giochi',async()=>{const n=await R.quiz([['Quante caramelle ci sono in due sacchetti da dodici?','Ventiquattro','Venti','Ventidue'],['Cosa ha i denti ma non morde?','Il pettine','Lo squalo','Il cane'],['Quale cresce più la usi?','La memoria','La candela','Il sapone'],['Cosa sale e non scende mai?','L\'età','L\'ascensore','La marea'],['Cosa si rompe se lo nomini?','Il silenzio','Il vetro','Il ghiaccio']].sort(()=>Math.random()-.5).slice(0,3));if(n>1)bravo++;await R.d(n>1?`kaya sorpresa: He is good! He's on my team forever!`:`juno risata: At least we lost together!`)}],
['Porti da bere a tutti',async()=>{await R.servi(3,'Succhi per tutti');bravo++;await R.d(`juno gioia: A hero! A hero with a tray!`)}]]);
if(bravo>1)G.avviso('Siete la squadra della serata!',2.6);
await R.metti('mirel',1.4,2.4,-1);await R.d(`mirel furba: How sweet. The new boy has friends. I've been watching you. You disappear a lot.`);
{const c=await R.scegli([['“Ho la vescica piccola”','v'],['“Mi piaci anche tu, Mirel”','b'],['“Giochiamo, se vinco non chiedi più”','g']]);
if(c=='v')await R.d(`io paura: I... have a small bladder.
mirel dubbio: Hm. Small. Yes. That's the word I was thinking of.`);
else if(c=='b')await R.d(`io furba: Watching me? Mirel, I didn't know you cared.
mirel choc: I do not... that is not... Shut up.`);
else{const e=await R.tempismo(3,'Il disco contro Mirel: colpisci al momento giusto',{v:.85});await R.d(e<2?`mirel sorpresa: You won. Annoying. I will not ask, then. I will just look.`:`mirel furba: I win. So I keep asking. That's how games work.`)}}
await R.d(`io paura: My heart is beating too fast. Not now. Not here!`);await R.involontario('paura');
await R.d(`io choc: Everyone is dancing! And I'm on the dance floor!`);
{const c=await R.scegli([['Attraversi la pista a zigzag','p'],['Strisci lungo i videogiochi','f'],['Salti su uno skateboard portachiavi','s']]);
if(c=='p'){await R.schiva('juno',22,'Pista da ballo: schiva i passi',{attesa:.8});await R.d(`io sforzo: Left. Right. Why does she have so much energy?`)}
if(c=='f')await R.furtivo([{p:R.p('kaya'),via:[[-3.2,3.6],[-3.2,-.2],[-1.6,-.2],[-1.6,2.4]],r:1.6,v:.6}],-3.0,-3.2,'Raggiungi il fondo della sala senza farti vedere');
if(c=='s')await R.viaggio('skate',[[-2.0,3.6,.004],[-3.0,2.4,.004],[-2.2,1.2,.004],[-3.0,.1,.004],[-2.2,-1.2,.004],[-3.0,-2.6,.004]],{v:1.1,passo:.45,largo:.12});
const k=await R.passi('kaya',{t:'Kaya balla all\'indietro e non ti vede'});await R.d(k?`io sollievo: She dances like she walks. Backwards.`:`kaya dubbio: Is this floor sticky, or is it me?
io sforzo: It's me.`)}
await R.d(`mirel furba: Well, well, well. I knew I saw something fall.
io paura: Mirel. I can explain.
mirel furba: No need. This is far better than an explanation. Let's make a deal, little one. You let me step on you, once. And I forget what I saw.
io seria: And if I say no?
mirel sorriso: Then I forget it anyway. I'm mean, not a monster. But I'd be terribly disappointed.`);
{const c=await R.scegli([['Va bene, facciamo il patto','p'],['Prima devi prendermi!','s'],['Preferisco parlarne','n']]);
if(c=='p')await R.chiede('mirel',{prima:'mirel: Hold still. I want to do this right.',preme:'mirel: There. Where you belong.',gira:'mirel: And a little twist, for the paperwork.',lui:'io: You are enjoying this way too much!',dopo:'mirel: Not even a scratch? Fascinating.'});
else if(c=='s'){const k=await R.passi('mirel',{apposta:1,s:18,t:'Mirel ci prova davvero'});await R.d(k?`mirel sforzo: Stop moving! This is undignified!
io gioia: For you or for me?`:`mirel gioia: Ha! Got you. The deal is sealed.
io sforzo: Sealed. And flattened.`)}
else await R.d(`io sorriso: Or you could sit on the floor and tell me why you're always alone at parties.
mirel choc: That is a much worse deal.
mirel triste: But a fair question.`)}
await R.d(`mirel curiosa: You're interesting. I hate it when people are interesting.
juno choc: Is that... is that HIM? He's a pocket person!
kaya choc: Oh my goodness. Are you okay down there?
io sorriso: So much for my secret.
kaya dolce: It's still a secret. There are just more of us in it.`);R.libera();await R.grande();
if(await R.scegli([['Un ultimo ballo tutti insieme!','b'],['A casa, domani si studia','c']])=='b'){await R.ritmo('L\'ultimo ballo',{n:18,bpm:118});await R.d(`juno gioia: Best night of the year! And it's only the first term!`)}else await R.d(`kaya sorriso: Study? On a party night? You really are a strange little person.`)}},
{id:'e25',c:1,t:'L\'esame',luogo:'aula',async f(R){const G=R.G;await R.scena('Biblioteca Universitaria',null,0,0,{ora:9,tempo:'freddo',sc:1,uni:1});await R.metti('kaya',.6,3.4,0);await R.metti('sena',-.6,3.6,0);let voto=20;
await R.d(`kaya paura: The exam is in one hour, and I cannot remember a single date.
sena sorriso: Then we help each other. Quickly. How do we start?`);
await R.libere(2,'Ripassate come volete',[
['Domande a raffica',async()=>{voto+=await R.quiz([['Kaya: “Come si chiama il vento della leggenda?”','Il Vento Sciolto','La Bora','Lo Zefiro'],['Sena: “Cosa scioglie, secondo l\'atlante?”','I nodi, le porte e le persone','Il ghiaccio','Le promesse'],['Kaya: “Dove nasce, secondo la leggenda?”','In una torre fra i monti','Sul fondo del lago','Dentro una conchiglia'],['Sena: “Cosa guardavano i marinai di notte?”','Le stelle','Il fondo del mare','Le nuvole']].sort(()=>Math.random()-.5).slice(0,3));await R.d(`kaya sorriso: Okay. I know things. Some things. A few things.`)}],
['Le date in rima',async()=>{const k=await R.ritmo('Ripeti le date a tempo',{n:16,bpm:100});if(k>.6)voto+=2;await R.d(k>.6?`sena sorriso: Now it is stuck in my head. That is the point, I think.`:`kaya risata: I remember the song. I don't remember the dates.`)}],
['La caccia ai libri giusti',async()=>{await R.raccogli('libro',[[-3.2,.2],[3.4,.0],[-1.6,2.8],[2.0,4.4]],'Trova i libri del capitolo',{s:3,r:.8});voto+=2;await R.d(`sena dolce: This one has a drawing of the wind. It looks like a person dancing.`)}],
['Il trucco dell\'occhio di Sena',async()=>{await R.foto(R.p('sena'),'Fotografa Sena con gli appunti',{max:6,min:.8,h:1.1});voto+=1;await R.d(`sena curiosa: If you take a picture of something, you look at it twice. That is my whole method.`)}],
['Bigliettini nello scaffale basso',async()=>{await R.d(`io furba: The book we need fell behind the others. I'll go. Two minutes, tiny size.`);await R.percorso(-1.0,.2,2.2,{n:10,seme:51,mobili:1,testo:'Sali fino al libro caduto'});const k=await R.passi('sena',{t:'Sena cammina leggendo e non guarda a terra'});voto+=k?2:1;await R.d(k?`sena sorpresa: Were you next to my shoe? I read three pages without looking down!`:`sena choc: Oh no. Oh no, no, no. I'm so sorry. I thought it was an eraser.
io sforzo: It's fine. History is heavy. I know that now.`);await R.grande()}],
['Sfida Kaya: la risposta o la scarpa',async()=>{await R.d(`kaya furba: New method! You stay tiny, I ask. If you're slow, my shoe is faster.
io risata: That is the worst study method ever invented.`);const k=await R.passi('kaya',{apposta:1,s:16,t:'Kaya ti prende in giro: schivala'});voto+=k?2:1;await R.d(k?`kaya gioia: Full marks for running!`:`kaya risata: Squashed on chapter two! Try again after the exam.`);await R.grande()}]]);
await R.d(`kaya choc: My notes! I left them at the bakery! All of them!
io seria: Go to class. I'll be back before it starts.`);
const pb=R.porta('panificio'),come=await R.scegli([['Prendi la tua macchina','a'],['Chiedi un passaggio a Theo','t'],['Vai di corsa a piedi','p']]);let tardi=0;
const strada=async(da,P,t)=>{await R.auto('utilitaria',...da,'#e0a83a');if(!await R.guida(P,t,{r:10,tempo:115,inizio:da}))tardi=1;if(G.auto){G.auto.v=0;await G.scendi()}};
if(come=='a'){await R.esci();G.io.pos.set(-160,G.mondo.suolo(-160,-90),-90);await strada([-157,-87.5,-PI/2],[[-206,-84],[-211.5,-20],[-211.5,80],[-211.5,200],[-210,337],[-230,333],[-300,332.5],[-392,332.5]],'Al forno, veloce ma senza fare danni');}
if(come=='t'){await R.d(`io paura: Theo? It is an emergency. A bread emergency.`);await R.ritmo('Canta con la radio di Theo',{n:16,bpm:106});await R.scena('fuori',pb.px,pb.pz+4,PI,{sc:1})}
await R.entra('panificio',come=='p'?'Corri al forno della famiglia di Kaya':'Entra nel forno');
{const c=await R.scegli([['Cerchi gli appunti da solo','s'],['Dai prima una mano al banco','b']]);if(c=='b'){await R.servi(2,'Servi due clienti');G.S.soldi=(G.S.soldi||0)+8;G.avviso('La mamma di Kaya ti regala 8 € e una pagnotta',3)}}
await R.raccogli('lettera',[[1,1.4],[-1.2,.6],[.4,-.4]],'Raccogli gli appunti di Kaya',{r:.7,s:3});await R.esci();
const p=R.porta('Facoltà di Lettere');if(come=='a'){G.io.pos.set(pb.px+3,G.mondo.suolo(pb.px+3,332),332);await strada([-396,339.5,PI/2],[[-307,338],[-308.5,312],[-308.5,200],[-308.5,80],[-308.5,4],[-286,3.5]],'Riporta gli appunti prima dell\'esame')}else if(come=='t')await R.scena('fuori',p.px,p.pz+5,PI,{sc:1});
await R.entra('Facoltà di Lettere','Riporta gli appunti in aula');await R.metti('prof',0,-2.8,0);await R.metti('mirel',2.9,1.2,PI);
await R.d(tardi?`prof seria: You are four minutes late. Sit.
io paura: Four minutes. Sorry!`:`prof seria: You are four seconds late. Sit.
io dubbio: Four seconds. Fine.`);
await R.d(`io sforzo: Oh no. It's cold in here. It's so cold. A... a...`);await R.involontario('starnuto');
await R.d(`io choc: In the middle of an exam! And my pen is as tall as a tree!`);
{const c=await R.scegli([['Scala la pila di libri','l'],['Plana su un foglio dell\'esame','v'],['Chiedi aiuto a Mirel','m']]);
if(c=='l')await R.percorso(1.0,1.0,2.6,{n:12,seme:77,mobili:1,testo:'Raggiungi il foglio in cima ai libri'});
if(c=='v')await R.viaggio('aereo',[[0,4.6,1.2],[-.1,3.4,1.5],[.1,2.0,1.35],[0,.8,1.1],[-.1,-.4,.8],[0,-1.0,.06]],{v:.9,passo:.6,largo:.16,testo:'Guida il volo: su, giù e di lato'});
if(c=='m')await R.presa('mirel',{giochi:['palmo'],em:'furba',prima:'mirel: Unbelievable. In the middle of an exam.',preso:'io: Please. Just up to the desk.',lui:'io: I owe you one.',palmo:'mirel: You owe me several.',dopo:'mirel: Now write. Quietly.'})}
{const e=await R.tempismo(4,'Scrivi le risposte spingendo la penna',{v:.6});voto+=e<2?4:2}
await R.d(`io paura: The professor is walking between the desks. She never looks down when she thinks.`);
{const c=await R.scegli([['Schivi le sue scarpe','s'],['Ti nascondi fra i banchi','n']]);
if(c=='s'){const k=await R.passi('prof',{s:16,t:'La professoressa passeggia fra i banchi'});voto+=k?2:0;await R.d(k?`io sollievo: History almost repeated itself. On top of me.`:`prof dubbio: Did someone drop a biscuit?
io sforzo: Yes. Let's say biscuit.`)}
else{const k=await R.furtivo([{p:R.p('prof'),via:[[0,-1.0],[0,1.2],[-2.6,1.2],[-2.6,-1.0]],r:1.7,v:.6}],0,4.6,'Arriva in fondo all\'aula senza farti vedere');voto+=k===false?0:2}}
R.libera();await R.grande();voto=Math.min(30,voto-(tardi?1:0));
await R.d(`prof furba: Curious. Your answers are excellent. Your handwriting is... microscopic.
io paura: I was trying to save paper, Professor.`);G.S.voto=voto;G.avviso(voto>=30?'Voto: 30 e lode!':`Voto: ${voto}/30`,4);
await R.d(`prof dolce: I knew someone who wrote like that. A long time ago. Elda Vento. Do you know that name?
io choc: She's my grandmother.
prof sorpresa: Then you should go to the sea this summer. The lighthouse keeper has something that belongs to her.
io curiosa: The lighthouse. Grandma. The wind. It's all the same story.`)}}
];
