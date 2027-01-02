// Capitoli 3, 4 e 5
import {T,V,PI,rng} from './base.js';import {suono} from './suoni.js';import {costa,LAGO,lungo} from './terreno.js';import {LU} from './luoghi.js';
const mix=L=>L.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
export const EP345=[
{id:'e31',c:2,t:'Il chiosco',luogo:'fuori',p:[-60,640],async f(R){const G=R.G,z=costa(-60)-55;await R.scena('fuori',-60,z,0,{ora:10,tempo:'caldo',sc:1});await R.metti('juno',-58.6,z+1,-1);await R.metti('kaya',-61.3,z+1,1);let mance=0;
await R.d(`juno gioia: SUMMER! No books! No exams! Only sand!
kaya sorriso: And a job. We promised the kiosk owner. Three weeks, free ice cream.
io dubbio: You had me at free ice cream.
kaya furba: The whole beach is hungry, and there are three of us. Pick what you like. We'll do the rest.`);
await R.libere(2,'Mattina al chiosco: scegliete voi',[
['Porta i gelati agli ombrelloni',async()=>{await R.tappe(mix([[-48,z+18],[-30,z+22],[-14,z+12],[-26,z+2],[-50,z+4]]).slice(0,4),'Porta i gelati agli ombrelloni prima che si sciolgano',{tempo:75,r:2.6});mance++;await R.d(`kaya sorriso: Not one drop on the sand. The kiosk owner is almost smiling.`)}],
['Prepara le coppe giganti',async()=>{const e=await R.tempismo(4,'Coppe giganti: fermati sulla pallina giusta',{v:.7});if(e<2)mance++;await R.d(e<2?`juno sorpresa: Six scoops! It's taller than some of our customers!`:`juno risata: That's not a sundae. That's a landslide. I'll eat it anyway.`)}],
['Ricorda le ordinazioni',async()=>{const n=await R.quiz(mix([['Juno grida: due limone e un cocco. Quante palline sono?','Tre','Due','Quattro'],['Kaya dice: tutto tranne il pistacchio. Cosa NON metti?','Pistacchio','Fragola','Nocciola'],['Una signora vuole il gusto del mare. Quale le dai?','Sale e caramello','Menta','Cioccolato'],['Tre amici, due gelati ciascuno. Quanti ne prepari?','Sei','Cinque','Otto'],['Quale si scioglie per primo al sole?','La granita','Il cono vuoto','Il tovagliolo']]).slice(0,3));if(n>1)mance++;await R.d(n>1?`kaya sorpresa: You remembered every single one? Marry this kiosk.`:`kaya risata: That gentleman asked for coffee and got a banana. He seems happy, though.`)}],
['Caccia alla merenda rubata',async()=>{const b=R.cosa('gelato',-54,null,z+6,3);await R.d(`juno choc: Hey! The seagull took a whole cone! After it!`);await R.insegui(b,[[-54,z+6],[-44,z+14],[-32,z+10],[-24,z+20],[-36,z+24],[-50,z+16]],'Riprendi il gelato rubato dal gabbiano',{h:.6});mance++;await R.d(`io sforzo: Got it! It's... mostly sand now.`)}],
['Foto per il cartello del chiosco',async()=>{await R.foto(R.p('kaya'),'Scatta la foto per il cartello: Kaya al centro',{h:1.2,max:7,min:1.4});mance++;await R.d(`kaya dubbio: Do I really have to hold the cone like a trophy?
juno gioia: YES.`)}]]);
if(mance>1){G.S.soldi=(G.S.soldi??30)+8;G.avviso('Mance del chiosco: +8 €',2.6)}
{const c=await R.scegli([['Gara sulla spiaggia contro Juno','g'],['Un castello di sabbia vero','c'],['Prima l\'una, poi l\'altra','t']]);
if(c!='c'){await R.d(`juno furba: Beach race! To the pier and back! Last one buries himself in the sand!`);await R.tappe([[-90,z+20],[-130,z+16],[-170,z+22],[-130,z+30],[-62,z+14]],'Gara sulla spiaggia contro Juno',{tempo:60,r:3});await R.d(`juno sorriso: You're getting fast! I almost had to try.`)}
await R.d(`kaya dubbio: Juno has been thinking.
juno furba: Sandcastle. A real one. And you live in it for ten minutes.
io risata: That is the best idea anyone has ever had.`)}
await R.percorso(-57,z+3,2,{n:16,seme:5,mobili:1,curva:1.5,testo:'Sali in cima al castello di sabbia'});
await R.d(`io gioia: I declare this the Kingdom of Not Working!
kaya risata: Your majesty, there's a wave coming. A normal one. For us.`);
{const c=await R.scegli([['Salva le conchiglie del re','s'],['Scappa sul fogliolino-barca','b'],['Un re non fugge: resisti!','r']]);
if(c=='s'){await R.raccogli('conchiglia',[[-56.4,z+3.6],[-56,z+2.6],[-57.5,z+3.8],[-57.8,z+2.5],[-55.6,z+3.2]],'Salva le conchiglie prima dell\'onda',{tempo:60});await R.d(`io gioia: The royal treasure is safe!`)}
if(c=='b'){const Y=(x,q)=>G.mondo.suolo(x,q)+.03;await R.viaggio('foglia',[[-56.6,z+3],[-55,z+4],[-53.4,z+3.2],[-52,z+4.4],[-50.6,z+3.4]].map(([a,b])=>[a,b,Y(a,b)]),{v:1,passo:.5,testo:'Cavalca la schiuma: destra e sinistra'});await R.d(`io gioia: The king abandons ship! With style!`)}
if(c=='r'){const e=await R.tempismo(4,'Salta proprio quando arriva l\'onda',{v:.8,l:.14});await R.d(e<2?`kaya sorpresa: The wave went around him. It actually went around him!`:`io sforzo: The king is wet. The king regrets everything.`)}}
{const sc=R.p('juno')?.scalzo;await R.d(sc?`juno furba: Last game. It's called Lizard on a Hot Beach. You run. I try to scoop you up before the sand gets hot.
io dubbio: I feel like this game was invented five seconds ago.`:`juno furba: Okay, last game. It's called Lizard on a Hot Beach. I'm wearing sandals, you're the lizard.
io dubbio: I feel like this game was invented five seconds ago.`);
const c=await R.scegli([['Prova a prendermi!','s'],['Ci sto, lucertola ferma','f'],['Oggi le lucertole riposano','n']]);
if(c=='s'){const k=await R.passi('juno',{apposta:1,s:16,t:'Lucertola sulla sabbia: schiva Juno'});await R.d(sc?`juno risata: Gotcha! Warm little lizard!`:k?`juno sforzo: This lizard has done sports!`:`juno risata: You left a you-shaped hole! That is amazing!`)}
else if(c=='f')await R.chiede('juno',{prima:'juno: Freeze, lizard!',preme:'juno: Gotcha! Ha, the sand goes everywhere!',gira:'juno: Little twist, like putting out a campfire!',lui:'io: The lizard would like some shade! Different shade!',dopo:'juno: You left a you-shaped hole! That is amazing!'});
else await R.d(`juno risata: Lazy lizard! Fine. More ice cream for the tall people.`)}
await R.grande();await R.d(`kaya sorriso: Look, the lighthouse just lit up. In the middle of the day.
io curiosa: The professor told me about it. There's something of my grandmother's in there.
kaya curiosa: Then what are you waiting for?`)}},
{id:'e32',c:2,t:'Il guardiano del faro',luogo:'fuori',p:[LU.faro[0],LU.faro[1]+9],async f(R){const G=R.G;await R.scena('fuori',LU.faro[0]-2,LU.faro[1]+14,PI,{ora:18.6,tempo:'caldo',sc:1});await R.metti('bruno',LU.faro[0]+.5,LU.faro[1]+11,0);
await R.d(`bruno seria: We're closed.
io dubbio: It's a lighthouse. How can it be closed?
bruno dubbio: Hm. You talk like her. Those eyes, too. You're Elda's, aren't you?`);
{const c=await R.scegli([['“Sono suo nipote”','v'],['“Aggiusto la lampada e poi parliamo”','l'],['“Facciamo a chi ne sa di più sul mare”','q']]);
if(c=='v')await R.d(`io sorpresa: I'm her grandson.
bruno dolce: Took you long enough.`);
if(c=='l'){const e=await R.tempismo(5,'Allinea le lenti della lampada',{v:.6});await R.d(e<2?`bruno sorpresa: Twenty years I've been cleaning that lens. It never shone like this.
io sorriso: I'm her grandson. We're good with small things.`:`bruno risata: Now it's pointing at the bakery. Leave it. The baker will be thrilled.
io sorriso: I'm her grandson, by the way.`)}
if(c=='q'){const n=await R.quiz(mix([['A cosa serve un faro?','A guidare le navi','A scaldare i gabbiani','A tenere sveglio Bruno'],['Che cosa muove le maree?','La Luna','Il vento','I pesci'],['Da che parte sorge il sole?','Est','Ovest','Nord'],['Cosa segna una bussola?','Il nord','L\'ora','La pioggia'],['Come si chiama la parte davanti di una nave?','Prua','Poppa','Chiglia']]).slice(0,3));await R.d(n>1?`bruno sorpresa: Hm. Not completely empty, that head.
io sorriso: I'm her grandson.`:`bruno risata: Terrible! She was terrible at it too. You must be family.`)}}
await R.d(`bruno triste: She left a box. But the key slipped behind the stairs years ago, and I am not a small man.
io sorriso: Mister, today is your lucky day.`);
await R.entra('Faro','Entra nel faro');await R.piccolo();
if(await R.scegli([['Cerca a orecchio: acqua, fuoco','o'],['Segui le briciole di ruggine','b']])=='o')await R.raccogli('chiave',[[-1.4,-1.2]],'Trova la chiave: segui acqua, fuoco, fuochissimo',{nascosti:1});
else{await R.raccogli('briciola',[[1.0,1.2],[.4,.4],[-.4,-.2],[-.9,-.8]],'Segui la ruggine fino alla chiave',{});R.cosa('chiave',-1.4,0,-1.2)}
await R.d(`io gioia: Found it! It's heavier than I am!
voce dubbio: Boy? Where did you go? Hello?`);await R.metti('bruno',1.4,1.8,PI);
{const c=await R.scegli([['Sgattaiola alla porta','f'],['Passa dietro la parete','p'],['“Sono quaggiù, signor Bruno!”','d']]);
if(c=='f')await R.furtivo([{p:R.p('bruno'),via:[[-1.4,1],[1.2,.8],[1.2,-1],[-1.2,-1]],r:1.6,v:.45}],2.4,2.2,'Torna alla porta prima che Bruno guardi giù');
if(c=='p')await R.percorso(-1.0,.6,1.8,{n:14,seme:33,mobili:1,testo:'Arrampicati dietro la parete'});
if(c=='d'){await R.d(`bruno choc: By all the storms! You're the size of a cork!
io sforzo: Please don't step back!
bruno risata: Step? Boy, I check my floor for spiders every morning. I saw you ten minutes ago.`);R.sc('bruno_sa',1)}
await R.grande();if(c!='d')await R.d(`bruno sorpresa: There you are. How did you... never mind. Elda did that too. One moment gone, the next with leaves in her hair.`)}
await R.d(`bruno dolce: Here. Her box. I never opened it.`);
await R.cosa('foto',G.io.pos.x+.5,null,G.io.pos.z,2);await R.d(`io sorpresa: It's a photo. Grandma, on a forest road. And a drawing of a cabin. "For whoever feels the wind next."
bruno triste: She went north, past the lake. Said she had to understand it before it took someone she loved.
io triste: She didn't leave us. She was protecting us.`);
await R.esci();await R.d(`io paura: The wind. Do you feel that? It's pulling...`);await R.involontario('vento');
const x=LU.faro[0],z=LU.faro[1]+10;await R.d(`io choc: A paper plane! From the box! Hold on!`);const y=G.mondo.suolo(x,z),fi=G.mondo.suolo(x-33,z+2)+.12;
const alto=await R.scegli([['Vola alto sopra gli scogli','a'],['Vola basso, a pelo della sabbia','b']])=='a';
await R.viaggio('aereo',alto?[[x,z,y+.4],[x-3,z+2,y+1.6],[x-8,z+1,y+2.8],[x-13,z-3,y+3.4],[x-18,z-4,y+3.0],[x-24,z-1,y+1.9],[x-29,z+2,y+.8],[x-33,z+2,fi]]:[[x,z,y+.4],[x-3,z+3,y+.8],[x-8,z+5,G.mondo.suolo(x-8,z+5)+.7],[x-13,z+3,G.mondo.suolo(x-13,z+3)+.5],[x-18,z+5,G.mondo.suolo(x-18,z+5)+.8],[x-24,z+3,G.mondo.suolo(x-24,z+3)+.5],[x-29,z+4,G.mondo.suolo(x-29,z+4)+.6],[x-33,z+2,fi]],{v:alto?1.5:1.7,passo:1.2,largo:.2,testo:'Guida il volo: su, giù e di lato'});
R.libera();await R.grande();await R.d(`io risata: I flew. I actually flew!
io curiosa: Thank you, Grandma. I think I know where we're going next.`)}},
{id:'e33',c:2,t:'Notte sulla spiaggia',luogo:'fuori',p:[-200,640],async f(R){const G=R.G,x0=-200,z=costa(-200)-45;await R.scena('fuori',x0,z,0,{ora:20.6,tempo:'caldo',sc:1});for(const [k,x,w] of[['kaya',1.2,-1.2],['juno',-1.2,1.2],['sena',.4,PI]])await R.metti(k,x0+x,z+1.3,w);
await R.d(`juno gioia: Bonfire night! Where is the wood? You had ONE job!
io dubbio: Nobody told me I had a job.
kaya risata: Everyone has a job. Yours is whatever we forgot.`);
await R.libere(3,'Prepara la notte in spiaggia',[
['Raccogli la legna',async()=>{await R.raccogli('radice',mix([[x0-14,z-8],[x0-20,z+4],[x0+16,z-12],[x0+22,z+2],[x0+6,z-20],[x0-6,z+10]]).slice(0,5),'Raccogli la legna portata dal mare',{s:9,r:1.4});await R.d(`juno gioia: That's not wood, that's half a ship! Perfect!`)}],
['Accendi il falò',async()=>{const e=await R.tempismo(4,'Accendi il falò: soffia al momento giusto',{v:.6});await R.d(e<2?`kaya sorpresa: First try? Were you raised by campers?`:`kaya risata: You made smoke. Lots of smoke. The boats think it's a message.`)}],
['La foto degli amici',async()=>{await R.d(`sena dolce: Come and see. The moon is on the water. Would you take the picture? I never have pictures of us.
io sorriso: Say "tiny"!`);await R.foto(R.p('juno'),'Scatta la foto degli amici: mettili al centro',{h:1.1,max:7,min:1.6});R.sc('foto_falo',1)}],
['Suona qualcosa',async()=>{const p=await R.ritmo('La chitarra di Sena: segui il tempo',{n:22,bpm:88,seme:44});await R.d(p>.6?`sena dolce: I didn't know you could do that.
io dolce: Neither did I.`:`juno risata: Even the crabs are leaving! Again! Again!`)}],
['Storie di paura',async()=>{const n=await R.quiz(mix([['La nave fantasma arriva sempre…','quando nessuno guarda','a mezzogiorno in punto','col biglietto'],['Il fantasma del faro cerca…','la sua lanterna','un panino','le chiavi di casa'],['Cosa si sente prima che appaia?','Una campana lontana','Un clacson','Una risata di Juno'],['E alla fine della storia chi c\'era dietro la porta?','Il gatto','Il fantasma','Un esattore']]).slice(0,2));await R.d(n?`juno paura: That is NOT funny. Who's touching my shoulder? WHO IS TOUCHING MY SHOULDER?
kaya risata: It's your own hair, Juno.`:`kaya dubbio: So the ghost was... the fridge?
io risata: It was a very scary fridge.`)}]]);
await R.d(`juno furba: Truth or dare!`);
{const c=await R.scegli([['Verità','v'],['Obbligo','o']]);
if(c=='v'){await R.d(`juno furba: Truth. Who here do you like walking next to the most?`);const k=await R.scegli([['Kaya','kaya'],['Sena','sena'],['Juno','juno'],['Tutte, è una domanda cattiva','t']]);R.sc('verita',k);await R.d({kaya:`kaya sorpresa: Me? I walk so slowly.
io dolce: Exactly.`,sena:`sena dolce: I'm going to pretend the fire made my face this red.`,juno:`juno choc: Wait. I was not ready for that. Next question!`,t:`juno risata: Boo! Coward! Beautiful, honest coward!`}[k])}
await R.d(`juno furba: Now the dare. You. Small. In the picnic basket. Steal a cookie without waking the seagulls.
io risata: Of course there's a dare anyway.`)}
await R.piccolo();
{const c=await R.scegli([['Arrampicati sul cestino','p'],['Passa dietro al gatto della spiaggia','f']]);
if(c=='p')await R.percorso(x0+2.6,z-.6,.6,{n:15,seme:91,mobili:1,testo:'Arrampicati fino ai biscotti'});
else{const g=R.animale('gatto',x0+3.2,z-.2,{seme:4}),w=[[x0+3.6,z+.5],[x0+2.6,z+.5],[x0+2.6,z-.7],[x0+3.6,z-.7]];let k=0;g.regia=()=>{const q=w[k%4];if(Math.hypot(g.pos.x-q[0],g.pos.z-q[1])<.12)k++;return{x:q[0],z:q[1],v:.35}};await R.furtivo([{b:g,r:1.2,ang:.5}],x0+3.1,z-1.6,'Passa dietro al gatto senza farti vedere',{visto:'Il gatto ti ha riportato indietro per il colletto!'})}
await R.raccogli('briciola',[[x0+3.4,z],[x0+3.1,z+.3],[x0+2.8,z-.1],[x0+3.6,z-.3],[x0+3.0,z-.5]],'Recupera le briciole',{tempo:50})}
await R.metti('mirel',x0+3.4,z+2.4,PI);await R.d(`mirel furba: Is this where the interesting people sit?
kaya sorpresa: Mirel? You came?
mirel dubbio: I was walking. Near a beach. At night. With marshmallows. Don't make it strange.
io sorriso: Sit down, Mirel.
mirel furba: Careful, little one. I might not look where I sit.`);
{const c=await R.scegli([['Resta sul cuscino e fai finta di niente','si'],['Meglio spostarsi','no'],['“Allora guarda dove cammini!”','g']]);
if(c=='si'){const q={x:x0+1.4,z:z+.4,ry:PI*.9,h:.42,y:G.mondo.suolo(x0+1.4,z+.4)};const b=R.cosa('borsa',q.x,q.y,q.z);b.scale.set(1.6,1.1,3);await R.siede('mirel',q,{prima:'mirel: Finally, a decent cushion.',sotto:'io: Mmmpf! Mm-mmpf!',sente:'mirel: Did this cushion just complain?',dopo:'mirel: Oh. It was you. I regret nothing.'})}
else if(c=='g'){const k=await R.passi('mirel',{apposta:1,s:16,t:'Mirel accetta la sfida: schivala'});await R.d(k?`mirel sforzo: Sand is cheating. Sand should be forbidden.`:`mirel gioia: I looked exactly where I was walking.`)}
else await R.d(`mirel risata: Coward. A smart one.`)}
await R.grande();await R.d(`sena dolce: When you go looking for your grandmother... can I come? I'd like to photograph the wind.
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
if(await R.scegli([['“Un ultimo saluto dei nostri, Aera?”','s'],['Si parte!','v']])=='s'){const k=await R.passi('aera',{apposta:1,s:14,t:'Il saluto di Aera: schivala, se ci riesci'});await R.d(k?`aera dubbio: You got better. I hate that I'm proud.`:`aera dolce: There. Now you'll remember me for the whole trip.`);await R.grande()}
const musica=await R.scegli([['Alla radio sceglie Juno','juno'],['Alla radio sceglie Kaya','kaya'],['Silenzio, ascoltiamo la strada','io']]);
await R.auto('suv',-396,416.5,-PI/2,'#3f6a86');await R.d({juno:`juno gioia: My playlist is called Louder. The second one is called Louder Than That.`,kaya:`kaya dolce: This is what my dad plays at four in the morning, when the bread is in the oven.`,io:`mirel dubbio: Finally. Someone with taste.`}[musica],{cam:1});
await R.guida([[-500,416.5],[-519,419],[-523.5,438],[-523.5,565],[-545,584.5],[-740,582],...lungo('sterrato del lago',[-752,575],[-900,390],45)],'In viaggio! Prendi lo sterrato del lago',{r:9});
await R.d(`kaya gioia: Look at that lake! Stop the car! Stop the car right now!`,{cam:1});await R.guida(lungo('sterrato del lago',[-900,390],[-930,262],45),'Fermati vicino al lago',{r:10,ferma:1});await G.scendi();
const y=LAGO.y,lx=LAGO.x,lz=LAGO.z;await R.scena('fuori',lx+LAGO.r+7,lz-6,-PI/2,{sc:1});await R.metti('kaya',null);await R.metti('juno',G.io.pos.x+1.4,G.io.pos.z+1.2,-2);const qui=()=>G.io.pos.set(lx+LAGO.r+7,G.mondo.suolo(lx+LAGO.r+7,lz-6),lz-6);
await R.d(`juno gioia: A whole afternoon, a whole lake, and nobody to tell us what to do!`);
await R.libere(3,'Pomeriggio al lago: scegliete voi',[
['La foglia-barca',async()=>{await R.d(`juno furba: See that leaf? It's basically a boat. For you.
io gioia: Captain on deck!`);await R.viaggio('foglia',[[lx+48,lz-4,y+.02],[lx+45,lz-2,y+.02],[lx+41.5,lz+1,y+.02],[lx+38,lz-1.5,y+.02],[lx+34.5,lz-4,y+.02],[lx+33,lz-8,y+.02],[lx+36,lz-11,y+.02],[lx+40,lz-11,y+.02],[lx+45,lz-9,y+.02],[lx+49,lz-7,y+.02]],{v:.95,passo:.7,largo:.2,testo:'Naviga fra i sassi: destra e sinistra'});qui();await R.grande()}],
['Pesca la cena con Juno',async()=>{const e=await R.tempismo(4,'Pesca la cena con Juno',{v:.5});await R.d(e<2?`juno gioia: Dinner! That fish is bigger than you were an hour ago!`:`juno risata: We caught a boot! A left one! Now we need a very hungry person with one foot.`)}],
['Bacche nel sottobosco',async()=>{const X=lx+LAGO.r+12;await R.raccogli('radice',[[X+6,lz-10],[X+12,lz-2],[X+4,lz+8],[X+14,lz+10]],'Raccogli le radici dolci per la zuppa',{s:8,r:1.4});await R.d(`kaya sorriso: I can make soup out of that. I can make soup out of anything.`)}],
['Corsa fra i fili d\'erba',async()=>{const X=lx+LAGO.r+7,Z=lz-6;await R.piccolo();await R.tappe([[X+.8,Z+.6],[X+1.8,Z+.2],[X+2.6,Z+1.2],[X+1.6,Z+2],[X+.4,Z+1.6]],'Corri fra i fili d\'erba',{tempo:60,r:.12});const k=await R.passi('kaya',{t:'Kaya guarda il lago, non i suoi piedi'});await R.d(k?`io sollievo: Kaya! Grass has people in it!
kaya choc: Oh no! Sorry! I was looking at the clouds!`:`kaya choc: Was that you? Oh no, oh no. Are you flat?
io sforzo: Only a little. It suits me.`);await R.grande()}],
['Sassi che rimbalzano',async()=>{const e=await R.tempismo(5,'Lancia il sasso piatto: quando è basso!',{v:.85,l:.13});await R.d(e<2?`juno sorpresa: Seven bounces! SEVEN!`:`juno risata: Plop. That was one very loud bounce.`)}]]);qui();await R.grande();
await R.d(`kaya sorriso: The cabin in the drawing must be in those woods. We'll sleep here and go in the morning.
io dolce: I've never been this far from home.
kaya dolce: You've never been this big, either.`);G.ora=19.4;await R.foto(V(lx,y+1,lz),'Fotografa il lago al tramonto',{max:200,nosegno:1})}},
// ---- capitolo 4
{id:'e41',c:3,t:'La capanna nel bosco',luogo:'fuori',p:[LU.capanna[0],LU.capanna[1]+8],async f(R){const G=R.G,[cx,cz]=LU.capanna;await R.scena('fuori',-905,20,-2.6,{ora:9,tempo:'pioggia',sc:1});await R.metti('iris',-906.4,18,.6);
await R.d(`iris seria: Hold it. Road's muddy, and people get lost here. I'm Iris. I look after the forest.
io sorriso: We're looking for a cabin. This one, in the drawing.
iris sorpresa: Where did you get that? That's Elda's cabin. Nobody has asked about it for ten years.
iris dubbio: Before I hand over my keys, show me you can take care of a forest.`);
{const c=await R.scegli([['Rispondi alle domande del bosco','q'],['Aiutala coi rami caduti','l'],['Fotografa il bosco per il suo registro','f']]);let ok=1;
if(c=='q')ok=await R.quiz(mix([['Su quale lato degli alberi cresce più muschio?','A nord','A sud','In cima'],['Cosa fai con un fuoco da campo quando vai via?','Lo spegni con l\'acqua','Lo lasci ai gufi','Lo copri di foglie'],['Un cucciolo da solo nel bosco: che fai?','Lo lasci lì, la mamma torna','Lo porti a casa','Lo lavi'],['Se ti perdi, cosa segui per scendere a valle?','Il ruscello','Il gufo','La luna']]).slice(0,3))>1;
if(c=='l'){await R.raccogli('radice',[[-897,14],[-912,10],[-915,24],[-894,30]],'Libera la strada dai rami caduti',{s:10,r:1.5})}
if(c=='f'){await R.foto(R.p('iris'),'Fotografa Iris col suo bosco',{h:1.1,max:7,min:1.3})}
await R.d(ok?`iris dolce: You'll do. Take my pickup. Slowly. The road doesn't forgive.`:`iris risata: Elda didn't know either, her first year. Take my pickup. Slowly. Please, slowly.`)}
await R.auto('pickup',-899,26,-2.93,'#5f7a4a');await R.guida(lungo('sterrato delle felci',[-900,28],[-1030,-350],45),'Guida sullo sterrato bagnato fino alla capanna',{r:9,urti:7,inizio:[-899,26,-2.93]});await G.scendi();
await R.tappe([[cx+14,cz+16],[cx+6,cz+12],[cx,cz+8]],'Segui il sentiero a piedi',{});await R.entra('Capanna','Entra nella capanna');
await R.d(`io sorpresa: It's warm. Someone was here. Not long ago.
io curiosa: Her diary... the pages are everywhere.`);let indizi=0;
await R.libere(2,'Cerca le tracce della nonna',[
['Raccogli le pagine del diario',async()=>{await R.raccogli('lettera',mix([[1.2,1],[-1.4,.4],[.2,-1.4],[-1.8,-1.6],[1.8,-.8],[-.4,1.9]]).slice(0,5),'Raccogli le pagine del diario',{r:.6,s:2.5});indizi++;await R.d(`io neutro: "Day one hundred. It comes when I'm frightened, when I'm cold, when I'm happy. It isn't an illness. It's a door that the wind leaves open."`)}],
['Apri il baule a combinazione',async()=>{const e=await R.tempismo(4,'Il lucchetto scatta: ferma ogni rotella',{v:.55,l:.14});indizi++;await R.d(e<2?`io sorpresa: Tiny clothes. Tiny boots. She sewed a whole tiny life.`:`io risata: It wasn't even locked. Grandma!`)}],
['Accendi la stufa',async()=>{await R.tempismo(3,'Accendi la stufa: soffia al momento giusto',{v:.5});indizi++;await R.d(`io curiosa: The steam on the window... there's a drawing on the glass. An arrow. It points at the wall.`)}],
['Ascolta il vento nel camino',async()=>{const p=await R.ritmo('Il vento nel camino ha un ritmo: seguilo',{n:18,bpm:84,seme:71});indizi++;await R.d(p>.6?`io dolce: It's a song. She used to hum it when I couldn't sleep.`:`io dubbio: Either the wind is out of tune, or I am.`)}]]);
await R.d(`io neutro: "There are mice in the wall who are better company than most mayors."
io risata: Grandma!
io curiosa: "I hid the last page where only I could go." Behind the wall, then.`);
await R.percorso(-1.2,.9,2.4,{n:18,seme:19,mobili:1,curva:1.6,testo:'Passaggio nel muro: sali fino all\'ultima pagina'});
const t=R.animale('gatto',1.6,-1.6,{seme:9});const vi=[[1.4,1.2],[-1.2,1.4],[-1.4,-1.2],[1.4,-1.4]];let k=0;await R.d(`io paura: Why does a ranger's cabin have a cat? And why is it looking at me?`);suono('miao');
if(await R.scegli([['Passa quando si gira','f'],['Fallo giocare e vai','g']])=='f')await R.furtivo([{b:Object.assign(t,{regia(){const w=vi[k%4];if(Math.hypot(t.pos.x-w[0],t.pos.z-w[1])<.12)k++;return{x:w[0],z:w[1],v:.4}}}),r:1.6,ang:.5}],-.2,2.2,'Torna all\'uscita: il gatto di Iris caccia topi',{visto:'Il gatto ti ha riportato indietro per il colletto!'});
else{const e=await R.tempismo(4,'Muovi il filo di lana davanti al gatto',{v:.7});await R.d(e<2?`io risata: Good cat. Excellent cat. Stay with the wool. I was never here.`:`io sforzo: Not my hair! That is not wool!`)}
await R.metti('iris',.9,1.6,PI);{const c=await R.passi('iris',{t:'Iris entra a cercarti: attento agli scarponi'});await R.d(c?`iris sorpresa: Ha! Quick feet. It runs in the family. Your grandmother used to wave at me from that very shelf.`:`iris choc: Was that... oh no. Elda all over again! I must have stepped on that woman a dozen times.
io sforzo: It's a family tradition.`)}
await R.d(`io sorpresa: You knew?
iris dolce: I'm the one who brought her tea. In a thimble. She went up, to the snow. To the old weather tower.`);await R.grande()}},
{id:'e42',c:3,t:'Neve',luogo:'fuori',p:[LU.rifugio[0],LU.rifugio[1]+9],async f(R){const G=R.G,[rx,rz]=LU.rifugio;await R.scena('fuori',560,-905,0,{ora:11,tempo:'freddo',sc:1});await R.metti('mirel',561.2,-904,-1);
await R.d(`mirel seria: The others are waiting at the hut. I said I'd wait for you, because somebody had to, and I lost at cards.
io sorriso: You wanted to come with me.
mirel dubbio: I will leave you in this snow.`);
{const c=await R.scegli([['Battaglia di palle di neve!','n'],['Pulite la macchina dal ghiaccio','g'],['Saltate su e via','v']]);
if(c=='n'){const e=await R.tempismo(5,'Palle di neve: lancia quando si affaccia',{v:.8});await R.d(e<2?`mirel choc: In the FACE? Oh, you are going to walk home.
io risata: You're laughing!
mirel dubbio: My face is frozen like this.`:`mirel gioia: Five to nothing. I should come to the snow more often.`)}
if(c=='g'){await R.ritmo('Gratta il ghiaccio a tempo',{n:16,bpm:100,seme:61});await R.d(`mirel sorriso: We make a decent team. Don't quote me.`)}}
await R.auto('suv',556,-898,-2.49,'#e8e2d4');await R.guida(lungo('montagna',[556,-898],[640,-1160],32,1),'Sali al rifugio: strada ghiacciata',{r:7,tempo:260,inizio:[556,-898,-2.49]});await G.scendi();
await R.metti('mirel',null);await R.d(`mirel paura: The path is gone. It's all white. I'm not scared. I'm just informing you.`);
if(await R.scegli([['Segui i paletti','p'],['Cerca le impronte degli altri','i']])=='p'){await R.d(`io seria: The markers. We follow the markers.`);R.segui('mirel');await R.tappe([[628,-1190],[615,-1225],[604,-1262],[rx+5,rz+10]],'Segui i paletti nella bufera',{tempo:110,r:4})}
else{await R.d(`io curiosa: Look. Someone walked here. Juno never walks in a straight line.`);R.segui('mirel');await R.raccogli('briciola',[[632,-1186],[620,-1206],[622,-1232],[606,-1250]],'Segui le briciole di Juno nella neve',{s:14,r:2});await R.arriva(rx+5,rz+10,'Raggiungi il rifugio',{r:4})}
await R.d(`io sforzo: It's freezing. Mirel, I think... a-a-ACHOO!`);await R.involontario('starnuto');
await R.d(`mirel choc: No! Where are you? Don't move! I could step on you!
io paura: You usually like that!
mirel triste: Not like this. Not by accident.`);
{const k=await R.passi('mirel',{s:14,t:'Mirel ti cerca nella neve: attento ai suoi scarponi'});await R.d(k?`mirel sollievo: There. I see you. Hold on to my boot. Hold on tight.`:`mirel paura: Oh no. No, no. Are you all right? Say something!
io sforzo: The snow... is very soft... down here.
mirel sollievo: Idiot. Hold on to my boot. Hold on tight.`)}
await R.scarpa('mirel',[[rx+4,rz+8],[rx+2,rz+7],[rx+1,rz+5.5]],{testo:'Reggiti allo scarpone di Mirel'});R.libera();await R.grande();await R.entra('Rifugio','Entra al caldo');await R.metti('mirel',null);
await R.d(`mirel dolce: Here. Cocoa. If you tell the others I made you cocoa, I'll deny it.`);
await R.libere(1,'Una serata al rifugio con Mirel',[
['Accendi il fuoco',async()=>{const e=await R.tempismo(5,'Accendi il fuoco: soffia al momento giusto');await R.d(e<2?`mirel sorriso: Useful. I might keep you.`:`mirel dubbio: Smoke. Wonderful. Now I smell like ham.`)}],
['Partita a carte',async()=>{const n=await R.quiz(mix([['Mirel sorride e guarda la finestra. Che carta ha?','Sta bluffando','Un asso','Un re'],['Ha posato un sette e un otto. Cosa le manca per la scala?','Un nove','Un due','Un asso'],['Picchietta le dita sul tavolo. Cosa significa?','Ha una carta buona','Ha sonno','Vuole la cioccolata'],['Restano due carte: una è rossa e una è nera. Hai visto cadere il rosso. Cosa resta?','La nera','La rossa','Il jolly']]).slice(0,3));await R.d(n>1?`mirel sorpresa: You read my face. Nobody reads my face.`:`mirel furba: That's three cocoas you owe me.`)}],
['La canzone del rifugio',async()=>{const p=await R.ritmo('Canta la canzone del rifugio',{n:18,bpm:86,seme:18});await R.d(p>.6?`mirel dolce: My mother sang that one. Don't stop.`:`mirel risata: You sing like a door. Don't stop.`)}]]);
await R.d(`io dolce: You were worried.
mirel dubbio: I was cold.
mirel dolce: ...A little worried.
io sorriso: Why are you like that, with people?
mirel triste: Because if I'm scary first, nobody gets to leave me. It's stupid. Drink.`);
{const c=await R.scegli([['“Io non me ne vado”','r'],['“Non è stupido”','n'],['“Con me non funziona, non fai paura”','p']]);R.sc('rifugio',c);await R.d({r:`io dolce: I'm not leaving.
mirel furba: You can't. You'd be the size of a snowflake by the gate.`,n:`io dolce: It isn't stupid. It's tiring, though. Isn't it?
mirel triste: ...Very.`,p:`io furba: It doesn't work on me. You're not scary.
mirel choc: Take that back. I have a reputation.`}[c])}
await R.chiede('mirel',{prima:'mirel: Boots this time. Warm ones. You may thank me.',preme:'mirel: Better than a blanket, admit it.',gira:'mirel: Slowly. I am being nice.',lui:'io: It is actually... quite warm!',dopo:'mirel: Tell nobody I was gentle.'});await R.grande();
await R.d(`io curiosa: The tower must be above us. Tomorrow, if the sky clears.`)}},
{id:'e43',c:3,t:'La torre del vento',luogo:'fuori',p:[LU.torre[0],LU.torre[1]+8],async f(R){const G=R.G,[tx,tz]=LU.torre;await R.scena('fuori',LU.rifugio[0],LU.rifugio[1]+8,0,{ora:8,tempo:'freddo',sc:1});await R.metti('sena',null);
await R.d(`sena curiosa: The snow has footprints. Look. They start big... and then they get small.
io sorpresa: She's here.`);R.segui('sena');await R.tappe([[LU.rifugio[0]-30,LU.rifugio[1]-6],[(LU.rifugio[0]+tx)/2,(LU.rifugio[1]+tz)/2],[tx+12,tz+10]],'Segui le impronte nella neve',{r:4});
if(await R.scegli([['Una foto della torre per Sena','t'],['Una foto di Sena davanti alla torre','s']])=='t')await R.foto(V(tx,G.mondo.suolo(tx,tz)+5,tz),'Fotografa la torre per Sena',{max:60});
else{await R.foto(R.p('sena'),'Fotografa Sena sulla neve',{h:1.2,max:7,min:1.3});await R.d(`sena sorpresa: Me? Nobody turns the camera around.
io dolce: Somebody should.`)}
await R.entra('Torre','Entra nella torre');await R.d(`io curiosa: Gears. Wires. Everything is turned by the wind. And it's stuck.
sena curiosa: There's a tiny door in the machine. That was made by someone tiny.`);
await R.percorso(1.2,.8,-2.2,{n:20,seme:63,mobili:1,curva:1.7,testo:'Sali dentro la macchina del vento'});
await R.libere(2,'Ripara la macchina: da dove cominci?',[
['Gli ingranaggi grandi',async()=>{const e=await R.tempismo(6,'Rimetti in moto gli ingranaggi',{v:.62});suono('vento');await R.d(e<3?`io gioia: It moved! Did you hear that? It moved!`:`io sforzo: My arms are the size of matches, and I used them all.`)}],
['I pezzi caduti',async()=>{await R.raccogli('bottone',mix([[.8,.6],[-.6,1.2],[-1.0,-.5],[.5,-1],[1.2,-.2]]).slice(0,4),'Ritrova i perni caduti sotto la macchina',{});await R.d(`sena sorriso: You're brave. It's all dust and spiders down there.
io paura: SPIDERS?`)}],
['Il quaderno degli schemi',async()=>{const n=await R.quiz(mix([['Lo schema dice: prima il vento, poi la ruota, poi…','La campana','La porta','Il tè'],['Due ruote che si toccano girano…','in versi opposti','nello stesso verso','una volta sola'],['Se la ruota piccola è metà della grande, quanto gira?','Il doppio','La metà','Uguale']]).slice(0,2));await R.d(n?`sena sorpresa: You can read this? It looks like a spider fell in the ink.`:`io dubbio: I think I just wired the bell to the kettle.`)}],
['Il filo del campanile',async()=>{await R.percorso(-.8,.4,2.4,{n:13,seme:27,mobili:1,testo:'Porta il filo fino in cima'});await R.d(`io sforzo: One very long wire. One very short person.`)}]]);
await R.metti('sena',1.0,1.4,PI);{const k=await R.passi('sena',{t:'Sena guarda in alto e cammina: attento'});await R.d(k?`sena choc: Oh! You were right there! I was looking at the gears!
io sollievo: I know. I could tell.`:`sena choc: I felt something! Oh no. I am so, so sorry!
io sforzo: Everybody does it once.`)}
await R.ritmo('Fai cantare la torre: segui il ritmo del vento',{n:28,bpm:92,seme:8});suono('vento');await R.metti('elda',.2,-.4,0);
await R.d(`elda sorpresa: Ten years I've been trying to fix that. And you do it in one morning.
io choc: Grandma?
elda dolce: Look at you. You were this big when I left. Well. You're this big now, too.
io triste: Why didn't you come home?
elda triste: Because one day I shrank with your mother holding my hand. She was six. She looked for me for two days, in the snow. I couldn't do that to her again.
io dolce: She's not angry any more. She told me to tell you.
elda dolce: ...Then I have been hiding for nothing. How very silly of me.`);await R.grande();
{const c=await R.scegli([['Abbraccia la nonna','a'],['“Potevi scrivere!”','s']]);if(c=='a')await R.d(`elda dolce: Careful with the ribs. They're older than the tower.`);else await R.d(`io triste: You could have written. One letter.
elda triste: I wrote every week. I never found the courage to post them. They're in that drawer. All of them.`)}
await R.d(`elda seria: Listen. The wind is growing. When the tower was stopped, it had nowhere to go. It went into you.
io paura: What happens now?
elda seria: Now you learn. Or it takes you, wherever it likes.`)}},
{id:'e44',c:3,t:'Lezioni di vento',luogo:'fuori',p:[LAGO.x+72,LAGO.z],async f(R){const G=R.G,x=LAGO.x+74,z=LAGO.z,Y=(a,b)=>[a,b,G.mondo.suolo(a,b)+.03],qui=()=>G.io.pos.set(x,G.mondo.suolo(x,z),z);await R.scena('fuori',x,z,-PI/2,{ora:7,tempo:'sole',sc:1});await R.metti('elda',x-1.2,z+.4,PI/2);
await R.d(`elda sorriso: Lesson one. You don't push the wind. You let it finish its sentence.
io dubbio: That makes no sense.
elda risata: Good. Sense is heavy. The rest of the lessons, you choose. The wind doesn't follow a timetable.`);let brava=0;
await R.libere(3,'Lezioni di vento: scegli tu l\'ordine',[
['Respirare',async()=>{const e=await R.tempismo(6,'Respira col vento',{v:.42,l:.2});if(e<2)brava++;await R.d(e<2?`elda dolce: There. Did you hear it? It said thank you.`:`elda risata: You're holding your breath like a boy under a bucket. Again, tomorrow.`)}],
['Correre',async()=>{await R.d(`elda sorriso: Small is not weak. Run with me.`);await R.piccolo();await R.tappe([[x+.8,z+.6],[x+1.8,z+.2],[x+2.6,z+1.2],[x+1.6,z+2.0],[x+.4,z+1.6]],'Corri fra i fili d\'erba',{tempo:60,r:.12});brava++;await R.d(`io gioia: From down here the grass is a forest!`)}],
['Farsi portare',async()=>{await R.viaggio('foglia',[[x+1,z+1],[x+3,z+2.4],[x+5,z+1.2],[x+7,z+2.6],[x+9,z+1.4]].map(q=>Y(...q)),{v:.95,passo:.7,testo:'Lasciati portare: destra e sinistra'});qui();brava++;await R.d(`elda sorriso: You steered with your nose. Everybody does, the first time.`)}],
['Il cane di Bruno',async()=>{await R.piccolo();const fa=R.animale('cane',x+4,z+3,{seme:12});suono('bau');await R.d(`io paura: Grandma. That is a dog. A very large dog.
elda risata: That's Bruno's Pepe. He carried me home more than once. Ask him nicely!`);fa.regia=()=>({x:G.io.pos.x+.3,z:G.io.pos.z,v:fa.pos.distanceTo(G.io.pos)>.6?1.2:0});await G.aspetta(R.bot?.1:3);const e=await R.tempismo(4,'Gratta Pepe proprio dietro l\'orecchio',{v:.6});if(e<2)brava++;await R.d(e<2?`io gioia: His leg is going! His leg is GOING!`:`io sforzo: He licked me. All of me. At once.`)}],
['La canzone della nonna',async()=>{const p=await R.ritmo('La canzone della nonna: segui il tempo',{n:22,bpm:80,seme:15});if(p>.6)brava++;await R.d(p>.6?`elda dolce: Your mother used to sing it exactly like that. A little too fast.`:`elda risata: The wind has no ears. Lucky for you.`)}]]);
await R.d(brava>2?`elda sorpresa: You learn faster than I did. I'm a little jealous.`:`elda sorriso: You make beautiful mistakes. So did I.`);
await R.d(`elda seria: The last lesson is the hardest one. Trust. When you're small, you put yourself in someone's hands. Or under their shoes.
elda furba: In my day we wore clogs. Far worse.
io risata: You too?
elda risata: Your great-aunt Rosa used me as a doorstop for a whole Christmas! So. How do you want to learn it?`);
{const c=await R.scegli([['Fidarsi: resto fermo','f'],['Leggere i passi: li schivo','s'],['Oggi mi fido a parole','n']]);
if(c=='f')await R.chiede('elda',{prima:'elda: These old shoes have crossed three mountains.',preme:'elda: Breathe out. Let the wind hold you.',gira:'elda: And do not fight the turn. Good!',lui:'io: I am letting it finish its sentence!',dopo:'elda: Light as a feather. You have the gift, all right.'});
if(c=='s'){const k=await R.passi('elda',{apposta:1,s:18,t:'La nonna non fa sconti: leggi i suoi passi'});await R.d(k?`elda gioia: Ha! Not once! You read me like a newspaper!`:`elda furba: Never trust an old lady who says she's slow.
io sforzo: Lesson... learned.`)}
if(c=='n')await R.d(`elda dolce: Words are fine. Words are where it starts.`)}
await R.grande();qui();await R.d(`elda dolce: Take me home, will you? I have twenty years of dinners to apologise for.`);await R.auto('suv',-932,262,.25,'#3f6a86');await R.guida([...lungo('sterrato del lago',[-930,262],[-765,580],45),[-740,589],[-560,591.5],[-521,585],[-516.5,555],[-516.5,500],[-516.5,421],[-496,423.5],[-396,423.5]],'Riporta la nonna a casa',{r:9});await G.scendi();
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
await R.d(`kaya choc: Not again! Where are you? There are people everywhere!`);
await R.metti('lena',-49,64,0);
if(await R.scegli([['Resta con Kaya: ti fa da scudo','k'],['Taglia da solo in mezzo alla folla','f']])=='k'){await R.d(`kaya seria: Stay between my feet! And I promise I'll look down this time!`);await R.scarpa('kaya',[[-51,64],[-50.4,60]],{testo:'Reggiti a Kaya nella folla'})}
else{await R.d(`io seria: Kaya, get the others! I'll go through the park!`);await R.togli('kaya')}
{const k=await R.passi('lena',{s:22,t:'Una ragazza corre sotto la pioggia: schiva i suoi passi'});await R.d(k?`lena sorpresa: Is that... a little person? Did I almost step on you?
io sforzo: Almost! Very almost!`:`lena choc: Something squeaked! Oh! Oh no, is that a little person?
io sforzo: Hello. It's fine. It happens a lot.`)}
await R.d(`lena paura: I'm so sorry! Can I take you somewhere?
io sorriso: To the university. As fast as you can!`);
await R.scarpa('lena',[[-50,56],[-52,50],[-56,46],[-60,40]],{testo:'Reggiti a Lena mentre corre!',v:1.6});await R.scena('Università di Porto Vento',null,0,0,{});R.libera();await R.grande();await R.metti('prof',.4,.4,0);await R.metti('elda',-.8,.4,.4);
await R.d(`prof sorpresa: Elda Vento. You owe me a library book.
elda risata: Forty years, and that's the first thing you say to me!
prof seria: The wind is circling the city. Four points. If we open all four at the same time, it will pass through. If not...
elda seria: If not, it takes the boy. And maybe the street with him.
io seria: Then we open all four. I have a car, and very good friends.`);
await R.esci();const da=[-250,-80.5,PI/2];await R.auto('sportiva',...da,'#7e1f22');await R.guida([[-156,-80.5],[-60,-80.5],[-20,-81],[1.5,-79],[-2.5,-54],[-3.5,-36],[-3.5,20],[-3.5,70]],'Corri in centro, controvento',{r:8,tempo:110,inizio:da});await G.scendi();
await R.scena('fuori',-52,134,0,{sc:1});await R.metti('juno',null);await R.d(`juno gioia: East side's open! Sena's got the tower! Mirel is shouting at a cloud!
io risata: Is it working?
juno risata: The cloud looks scared! Come on, help me with the rest!`);
await R.libere(2,'Apri i passaggi del vento: scegli dove',[
['La grata della piazza',async()=>{await R.percorso(-51,135,.6,{n:16,seme:52,mobili:1,curva:1.5,testo:'Infilati nella grata e sali al tombino'});await R.grande();await R.d(`io sforzo: Open! It goes straight down to the sea!`)}],
['Le campane della torre',async()=>{const p=await R.ritmo('Suona le campane a tempo col vento',{n:24,bpm:108,seme:77});suono('vento');await R.d(p>.6?`juno sorpresa: The clouds are dancing! They're actually dancing!`:`juno risata: Half the city thinks it's a wedding!`)}],
['Le serrande del mercato',async()=>{const e=await R.tempismo(5,'Alza le serrande fra una raffica e l\'altra',{v:.75});await R.d(e<2?`juno gioia: One, two, three, four, five! Like dominoes!`:`juno sforzo: This one is stuck! No, wait. I'm standing on it.`)}],
['Gli aquiloni impigliati',async()=>{await R.raccogli('aquilone',[[-62,128],[-42,130],[-40,144],[-64,146]],'Libera gli aquiloni: mostrano la strada al vento',{s:2,r:1.6});await R.d(`io sorpresa: Look! They're all pointing the same way!`)}]]);await R.grande();
await R.d(`juno curiosa: Which way?
io seria: One left. The one at sea. The lighthouse.`);
{const a=[-46,171.5,PI/2];await R.auto('sportiva',...a,'#7e1f22');await R.guida([[60,171.5],[200,171.5],[340,171.5],[480,171.2],[500,171],[521.5,173],[517.5,198],[516.5,320],[516.5,440],[516.5,558],[500,584.5],[460,584.5]],'Al faro, prima che il vento si chiuda',{r:8,tempo:140,inizio:a});await G.scendi()}
await R.d(`io paura: The whole sky is standing on top of it.`)}},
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
await R.entra('Faro','Entra nel faro');await R.metti(c,0,2.4,0);await R.piccolo();
{const k=await R.passi(c,{s:14,t:'Il vento spinge anche chi ti aiuta: schiva i suoi piedi'});await R.d(k?`io sforzo: Watch your feet! I'm still here!`:`io sforzo: Even today? Even TODAY?`)}
await R.percorso(-1.0,.6,1.8,{n:18,seme:88,mobili:1,curva:1.8,testo:'Sali dentro il muro del faro'});
{const v=await R.scegli([['Prendi la scala a chiocciola crollata','p'],['Fatti portare su dal vento','v']]);
if(v=='p')await R.percorso(.8,.2,-1.6,{n:16,seme:41,mobili:1,curva:1.4,testo:'Di gradino in gradino, fino alla lampada'});
else{const e=await R.tempismo(6,'Salta nella corrente proprio quando sale',{v:.7,l:.17});await R.d(e<3?`io gioia: It's carrying me! It knows me!`:`io sforzo: Ow. Wall. Ow. Other wall.`)}}
await R.tempismo(7,'Tieni aperto il passaggio',{v:.68,l:.16});
await R.d(`io sforzo: It's opening! Hold on down there!`);
{const v=await R.scegli([['Ascolta il vento','a'],['Parla al vento','p'],['Canta la canzone della nonna','c']]);await R.d({a:`io dolce: Go on. I'm listening. Say all of it.`,p:`io seria: You don't have to be angry. There's a door now. Look.`,c:`io dolce: Grandma's song. You know this one. You taught it to her.`}[v])}
await R.ritmo('Lascia finire la frase al vento',{n:34,bpm:112,seme:31});suono('vento');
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
{const c=await R.scegli([['Per i vecchi tempi, va bene','f'],['Solo se mi prendi!','s'],['Stavolta scelgo un abbraccio','a']]);
if(c=='f')await R.chiede('aera',{prima:'aera: Same spot as the first time. I remember.',preme:'aera: Boop. Got you.',gira:'aera: And the twist. A classic.',lui:'io: I am going to miss this. Do not tell anyone.',dopo:'aera: Still flat as a sticker. Still my favourite brother.'});
if(c=='s'){const k=await R.passi('aera',{apposta:1,s:18,t:'L\'ultima sfida con Aera: schivala'});await R.d(k?`aera triste: You really did grow up. Even when you're small.`:`aera gioia: Undefeated! A whole year! Undefeated!`)}
if(c=='a')await R.d(`aera sorpresa: Oh. Okay. Wow.
aera dolce: If you tell anyone I hugged back, I deny it.`)}
await R.grande();
await R.d(`io seria: I had a dream. A desert. Red dust, and a wind that never stops. Someone was calling.
elda seria: The far lands. The wind comes from there. I always wondered.
madre triste: You're going, aren't you?
io dolce: Not today. But soon.
madre dolce: Then today we eat together. Go and call your friends. All of them.`);
{const L={kaya:['panificio','Kaya al forno',`kaya gioia: Dinner? I'll bring the bread. All of the bread.`],juno:['palestra','Juno in palestra',`juno gioia: Food AND friends? I'm already running!`],sena:['Biblioteca Universitaria','Sena in biblioteca',`sena dolce: I'll bring the album. I made one for you.`],mirel:['abiti','Mirel al negozio di abiti',`mirel dubbio: A family dinner. Me. Are you sure?
io sorriso: Very sure.
mirel dolce: ...What does one wear to that?`]};const ch=Object.keys(L);await R.esci();
const come=await R.scegli([['Vai di persona da due amici','2'],['Vai a prenderli tutti','4'],['Manda un messaggio a tutti','0']]);
if(come=='0'){G.avviso('Messaggio inviato: “Stasera a casa mia. Tutti.”',3);await R.d(`io risata: Four answers in four seconds. Juno sent eleven hearts and a sandwich.`)}
else{const V_=come=='4'?ch:[];while(V_.length<2){const r=ch.filter(k=>!V_.includes(k));V_.push(await R.scegli(r.map(k=>[L[k][1],k])))}for(const k of V_){await R.entra(L[k][0],'Invita '+L[k][1]);await R.metti(k,null);await R.d(L[k][2])}}}
await R.scena('casa',-1,1.3,PI/2,{ora:18.6,sc:1});await R.metti('madre',.6,1.6,-PI/2);await R.metti('elda',.8,.6,-1.3);await R.metti('aera',.2,2.3,-2);
await R.libere(2,'Prepara la cena più grande dell\'anno',[
['In cucina con la mamma',async()=>{const e=await R.tempismo(4,'Gira la frittata al momento giusto',{v:.7});await R.d(e<2?`madre sorriso: Look at that. A whole year ago you burned water.`:`madre risata: That one is for the dog next door.`)}],
['Apparecchia',async()=>{await R.raccogli('vassoio',[[.6,1.8],[-1.6,1.9],[-2.8,1.7]],'Porta i piatti in tavola',{r:.6});await R.d(`elda sorpresa: Eight plates. I had forgotten what eight plates sound like.`)}],
['La moneta sotto il divano',async()=>{await R.piccolo();await R.raccogli('moneta',[[-.6,1.9]],'Ritrova la moneta di un anno fa',{nascosti:1});const k=await R.passi('madre',{t:'Mamma corre in cucina: come il primo giorno'});await R.d(k?`io gioia: One year ago you would have got me!
madre risata: One year ago I didn't know to look!`:`madre choc: Not again! I am so sorry, sweetheart!
io risata: Now it feels like home.`);await R.grande()}],
['La canzone della nonna',async()=>{const p=await R.ritmo('La canzone della nonna, tutti insieme',{n:20,bpm:84,seme:15});await R.d(p>.6?`madre dolce: I had forgotten the second verse. You hadn't.`:`aera risata: The neighbours are closing their windows!`)}]]);await R.grande();
await R.scena('casa',-1,1.3,PI/2,{ora:19.8,sc:1});let i=0;for(const k of['madre','elda','aera','kaya','juno','sena','mirel']){const a=-1.1+i*.36;await R.metti(k,-1+Math.sin(PI/2+a)*1.75,1.3+Math.cos(PI/2+a)*1.55,PI/2+a+PI);i++}
await R.d(`juno gioia: To the smallest big person I know!
kaya dolce: To the biggest small one.`);
{const c=await R.scegli([['“Agli amici che guardano dove camminano”','a'],['“A chi mi ha aspettato”','n'],['“Alle scarpe comode”','s']]);await R.d({a:`io furba: To friends who look where they walk.
juno risata: So... to nobody here?`,n:`io dolce: To everyone who waited for someone.
elda triste: Oh, you. You'll ruin my mascara.`,s:`io risata: To comfortable shoes. I've tested all of yours.
mirel furba: And which were the best?
io risata: I'll take that to my grave.`}[c])}
await R.d(`sena dolce: Hold still, everybody. This one I will show.`);await R.foto(R.p('kaya'),'L\'ultima foto: tutti insieme',{h:1.1,max:6,min:.8});
const f=S.fiducia||'aera';await R.d({aera:`aera dolce: Wherever you go, you call me. Every week. Or I come and find you, and you know what I do when I find you.`,kaya:`kaya dolce: I'll keep your loaf warm. Come back before it's stale.`,mirel:`mirel dolce: You trusted me with a door. I'd hold a hundred more. Don't tell anyone I said that.`,juno:`juno dolce: Race you to the end of the world. You get a head start.`}[f]);
await R.togli();await R.scena('fuori',LU.faro[0]-8,LU.faro[1]+20,PI/2,{ora:6.6,tempo:'sole',sc:1});await R.metti('elda',LU.faro[0]-6.6,LU.faro[1]+20.4,-PI/2);await R.d(`elda dolce: They won't call you by your name out there. People who follow the wind get a new one.
io curiosa: What will they call me?
elda sorriso: What they called me. Traveller.
io dolce: Traveller. I like how it sounds.
elda dolce: Small steps, my love. That's how every long road begins.`);
R.segno();await R.arriva(LU.faro[0]-24,LU.faro[1]+26,'Fai il primo passo',{r:2});G.finale?.()}}
];
