// I palazzetti: due squadre di ragazze grandi (tutte maggiorenni, in divisa e con le scarpe), l'allenamento in cui la palla e' lui, e lo spogliatoio dove tocca a una alla volta
import {V,PI,ss} from './base.js';import {suono} from './suoni.js';import {SPORT} from './mosse.js';import {PALLE} from './sport.js';import {spogliatoio} from './fuori.js';
const a_caso=L=>L[Math.random()*L.length|0],mischia=L=>L.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),sacchi={},pesca=(k,L)=>{if(!sacchi[k]?.length)sacchi[k]=mischia(L);return sacchi[k].pop()};
export const SQUADRE={volley:{nome:'pallavolo',g:['bea','mirel','kaya','lena'],ab:{bea:'va',mirel:'vb',kaya:'vc',lena:'vd'},sc:{bea:'#2f8fa0',mirel:'#e9e4da',kaya:'#e0a83a',lena:'#c2557a'},col:{sopra:'#1f6f78',sotto:'#1d2a3a',luce:'#f2c94a'}},basket:{nome:'pallacanestro',g:['juno','rox','tilde','sena'],ab:{juno:'ka',rox:'kb',tilde:'kc',sena:'kd'},sc:{juno:'#c0392b',rox:'#1f1f26',tilde:'#2f7a5a',sena:'#3d5f8f'},col:{sopra:'#a63d2e',sotto:'#23242b',luce:'#f6efe0'}},calcio:{nome:'calcio',g:['nives','dafne','greta','vera'],ab:{nives:'ca',dafne:'cb',greta:'cc',vera:'cd'},sc:{nives:'#16171c',dafne:'#e8502f',greta:'#3fa7a0',vera:'#5a2430'},col:{sopra:'#23252c',sotto:'#1a1b21',luce:'#e8402f'}}};
const ARRIVO={volley:[`bea gioia: Girls! Look what the floor dragged in!
mirel seria: Is that a player, or did somebody sneeze?
kaya risata: He came all by himself! He thinks we're going to be nice!
io paura: I can hear you. I'm very small, not very deaf.`,`lena gioia: Oh good, the new ball is here!
bea furba: It's a bit ugly. But we're not picky about things we throw.
mirel furba: I am. But I'll aim better with my eyes closed.
io dubbio: I brought my own water bottle, if that helps.`],basket:[`juno gioia: Team! Huddle! We've got fresh meat! Tiny, sad, fresh meat!
rox furba: That's not meat. That's what you find under the bench.
tilde risata: Under the bench it is! Statistically, that's where he'll end up!
io paura: I'm standing right here!`,`juno furba: You want to train with us? You? That's the funniest thing I've heard all season!
sena seria: He's serious. That's what makes it sad.
rox risata: Let him play. We needed something to dribble.
io dubbio: I feel like I'm missing part of that sentence.`],calcio:[`dafne risata: Captain! Captain! Something crawled onto our pitch!
vera seria: Want me to step on it?
nives furba: Not yet, Vera. Let it introduce itself. I like to know what I'm wiping off.
io paura: Hi. I'm Aeron. I like football? From a distance?`,`greta gioia: Oh, he's so small! Can we keep him? Can we break him?
dafne gioia: I call first kick! And second! And the one where he cries!
nives seria: Girls. Have some class. We take turns.
io dubbio: I only came to ask what time you close.`]};
/* appena mette piede nello spogliatoio lo scambiano per un guardone. Loro sono gia' in divisa: si allacciano le scarpe, bevono, parlano di schemi. a: non l'hanno ancora visto; b: eccolo */
const ENTRATA={volley:[{a:`mirel seria: So the setter goes left, and the blocker goes. Wait. Who left the door open?`,b:`bea sorpresa: Ew! There's a man in here! A tiny, tiny, creepy man!
kaya sorpresa: Is he spying on us? We're just tying our shoes!
io paura: No! I was looking for the exit! I turned left at the water fountain!
lena furba: That's exactly what a little pervert would say.
io choc: I'm not a pervert! I'm lost! There's a difference!
mirel schifata: He crawled under a door to watch people drink water. How sad can one person be?
bea risata: Tell it to my shoe, creep!`},{a:`lena gioia: And then I told the referee, that's not a foul, that's my personality! Shh. Something's breathing behind the bag.`,b:`kaya gioia: Is it a mouse? Oh. Oh no. It's worse. It's a boy.
bea schifata: Ew, a peeping mouse! Close the door, don't let it get out!
io paura: I wasn't peeping! I was hiding from a broom!
mirel schifata: In the women's locker room. Of all the places in the world. Pervert.
io triste: I can't read the sign! It's three meters above my head!
lena risata: He can't even read! Creepy and stupid!
kaya furba: You know what we do with creepy crawlies, don't you? We step on them!`}],basket:[{a:`juno gioia: Okay, team, second half! Water down, laces tight, and. What is that?`,b:`rox schifata: That's a creep. A pocket size creep.
tilde sorpresa: He came in on purpose! Nobody gets lost into a room with our names on it!
io paura: I did! I'm very good at getting lost! Ask anyone!
sena seria: He was watching us fill our water bottles. I find that deeply disturbing.
io choc: I wasn't watching! I was looking for a way out!
juno furba: Oh, we'll show you out, you little pervert! Through the floor!
rox risata: Lock the door, Sena. Showtime.`},{a:`sena seria: If we press high, they have to pass long. Juno, don't move. It's next to your bag.`,b:`juno sorpresa: Gross! It's alive! It's got little shoes!
tilde furba: Subject was found hiding behind a gym bag! Diagnosis, pervert!
io paura: Wrong diagnosis! I fell off the bench! Your bag saved my life!
rox schifata: He touched the bag. Burn the bag.
io triste: I only wanted to ask for directions!
sena furba: Down. That's a direction.
juno risata: Ha! Good one! Everybody, shoes on? Perfect!`}],calcio:[{a:`nives seria: We don't foul. We explain things with our feet. Any questions? Yes, the thing at the door?`,b:`dafne choc: Ew! Ew! It's a tiny pervert! It's been standing there the whole time!
io paura: Three seconds! It was three seconds! I thought this was the exit!
vera seria: Everybody thinks that. Then they meet my boots.
greta gioia: Aww, he came to spy on us, and all he saw was four players lacing their shoes! What a sad little creep!
io choc: I'm not a creep! I'm just short!
nives schifata: You crawl into our locker room, and then you open your mouth. Two mistakes.
dafne risata: I'm going to enjoy this so much! Somebody hold my water!`},{a:`greta gioia: So I said, that's not a glove, that's a threat! Ha! Um, captain? There's a bug by the door. It's blushing.`,b:`nives seria: That's not a bug. Bugs have a reason to exist.
vera schifata: It's a pervert. A travel size one.
io paura: No! I was following the signs! The little running man! I thought he was running out!
dafne risata: He followed a sign! He's so stupid, he got lost in an arrow!
io triste: Can I just leave? Please? Backwards? With my eyes closed?
greta furba: Oh, sweetie, no! You came all this way to look at us! Now look at my shoe!
nives furba: Close the door, Vera. Nobody has to hear this.`}]};
/* lo spogliatoio: ognuna dice la sua, pesta, e passa il turno. [chi, mossa, prima, e chi risponde dopo] */
const GIRO={volley:[{i:`bea furba: Lock the door. Captain's rule, nobody leaves until the floor is clean.
lena risata: And he's the sponge!
mirel seria: I'd rather use something cleaner than him. But fine.
io paura: There has to be another sponge.`,t:[['lena','s_mvp',`lena gioia: Me first! I had nine points today. You had nine seconds of courage.`,`bea risata: Look at him! He looks like a receipt you find in the wash!`],['kaya','v_riscalda',`kaya gioia: My turn! I didn't stretch enough. Oh, don't make that face, it's only forty steps!`,`lena furba: You missed a bit, Kaya. The bit that still has feelings.`],['mirel','s_gomma',`mirel seria: Move. There's something revolting on my sole, and it keeps begging.`,`kaya risata: Ew, ew, it stretched! Did you see it stretch?`],['bea','s_appello',`bea furba: Captain goes last. Roll call! Everybody who's a loser, say squeak!`,`mirel furba: He squeaked. At least he's honest.`]],f:`lena gioia: Is he done? He's so done. He's wallpaper!
bea seria: Leave him. The cleaner comes on Monday.`},{i:`mirel seria: We lost the second set. Somebody has to pay for it.
kaya gioia: I vote for the smallest person in the room!
bea risata: Person? That's generous.
io paura: I wasn't even on the court!`,t:[['mirel','v_ace',`mirel furba: I missed one serve today. One. Hold still while I correct that.`,`lena risata: Ace! He didn't even move! Well, he couldn't!`],['bea','v_setpoint',`bea gioia: Watch this. Every point we lost, I'm taking back. Out of him.`,`kaya furba: Five points! And he still has zero! Poor, silly, useless zero!`],['lena','v_tergi',`lena furba: Somebody spilled something here. Oh. It's him. I'll wipe him with him.`,`mirel seria: Now there's twice as much of him. How unpleasant.`],['kaya','v_muro',`kaya gioia: I only learned to block last week! I need to practice the landing part!`,`bea risata: Three landings out of three! On the same idiot!`]],f:`mirel furba: I feel much better about that second set.
kaya risata: Bye bye, stain! See you at practice!`}],basket:[{i:`juno gioia: Great practice! Now the tradition! Newcomer on the floor!
tilde gioia: He's already on the floor! He's so efficient!
rox furba: He's about to be in the floor.
io paura: Is there a tradition with cake?`,t:[['tilde','b_perno',`tilde gioia: The pivot foot must never leave its spot! And you are the spot! You should be flattered! You will be flattened!`,`rox risata: She made a pun. Now that's cruelty.`],['rox','s_lacci',`rox seria: Don't flinch. I'm just tying my shoe. On you. Because you're shorter than the bench.`,`juno risata: Double knot, Rox! His eyebrows are still moving!`],['sena','b_stoppata',`sena seria: Every time you get up, I'll say no. I'll say it very softly.`,`tilde furba: Five attempts, five failures! He's consistent! Consistently embarrassing!`],['juno','b_buzzer',`juno furba: Last shot of the game! Count with me, girls! Five! Four! He hates this part!`,`sena furba: And that was the buzzer. Or him. It's hard to tell.`]],f:`rox furba: Somebody roll him up and put him in lost property.
juno gioia: Nobody's going to claim that!`},{i:`rox seria: He sat on my towel. My towel.
juno sorpresa: He touched your towel? With his whole face?
sena seria: We should be reasonable. Everyone gets one turn.
io paura: I fell on it! From very high up! You dropped me!`,t:[['rox','b_suicidi',`rox furba: Up and down the court, touch the line every time. Guess who's the line.`,`juno gioia: Faster, Rox! He can still form a sentence!`],['juno','b_terzotempo',`juno gioia: One step, two steps, and up! And down! Mostly down!`,`tilde risata: Impact confirmed! Dignity not found!`],['tilde','b_parquet',`tilde gioia: Do you hear that squeak? Half of it is the rubber! The other half is delightful!`,`sena seria: Please don't squeak, it's undignified. Tilde, do it again.`],['sena','s_gomma',`sena seria: He's stuck to my shoe. I didn't want to touch him. Now I'll have to scrape.`,`rox risata: Quiet ones are always the worst. Look at him. He's spread.`]],f:`sena dolce: I hung your towel up, Rox. I used him to wipe the hook.
rox risata: I take it back. You're my favorite.`}],calcio:[{i:`nives seria: We won five nil. Do you know who we beat? Nobody cares. Do you know who we'll beat next?
dafne gioia: Him! Him! It's him!
vera seria: He's shaking. Good. They're easier to fold.
io paura: Congratulations on the five nil! I'll just let myself out!`,t:[['dafne','c_esultanza',`dafne gioia: First! I never finished celebrating my third goal! I need somewhere soft to jump! And stupid!`,`greta risata: He went squeak on every landing! Like a cheap toy!`],['vera','c_tacchetti',`vera seria: Steel studs. I had them sharpened for somebody important. You'll do.`,`dafne risata: She's doing them one at a time! Vera, you're an artist!`],['greta','c_torello',`greta gioia: Don't worry, sweetie! I'll be so gentle! Ha! No I won't!`,`nives furba: He believed you. That's the cruelest part. I liked it.`],['nives','c_rosso',`nives furba: Yellow, for walking in. Yellow, for breathing. And you know what comes after yellow.`,`vera seria: Red suits him. So does flat.`]],f:`nives seria: There. Six nil.
dafne risata: And nobody will ever ask who he was!`},{i:`vera seria: The kit man is sick. My boots are dirty.
greta gioia: Ooh, I found a rag! It's crying, but it's a rag!
nives furba: Then use it. All of you. Until there's nothing left to use.
io paura: I have a job! I have a mother! She's also mean, but she'd notice!`,t:[['vera','c_zolla',`vera schifata: Mud, grass, chewing gum. Now it's all yours.`,`greta risata: He's dirtier than the boots now! And the boots were in a swamp!`],['greta','c_scivolata',`greta gioia: Sliding tackle! I never get to do those, I'm always in goal! Hold still, little rag!`,`dafne risata: She got the ball! There was no ball! Ha ha!`],['dafne','c_supplementari',`dafne furba: First half, second half, extra time! I've got lungs, loser! What have you got?`,`vera seria: He had a shape. I think he had a shape.`],['nives','c_dischetto',`nives seria: Penalty. I never miss. I take a long time, because I like the faces they make.`,`greta risata: That face! That was the best one all season!`]],f:`nives seria: Boots on the rack. Rag on the floor. Lights off.
greta dolce: Good night, little nothing! Nobody's coming to look for you!`}]};
const AMBO=[`nives: Look at him. He still thinks it's going to stop.`,`dafne: Ha ha! Again! Do the part where he squeaks!`,`greta: Wave goodbye to your shape, sweetie!`,`vera: Harder. I can still tell which side is the face.`,`bea: Ew, don't look at us. Look at the floor. You live there.`,`juno: Louder! We can't hear the crying at the back!`,`rox: Look at it. It thinks somebody's coming.`,`kaya: Pick me next! Pick me! I want the squishy one!`,`mirel: I can smell the self pity from here.`,`lena: I'm crying! From laughing! He looks so stupid!`,`tilde: Look how it folds! Like a cheap chair!`,`sena: I'd look away, but it's rather funny.`];
const usate={},stan=q=>V(q[0],0,q[1]);
/** le ragazze in divisa, a mezzo cerchio attorno a un punto */
async function schiera(R,sp,C,y,r=1.35,largo=1){const G=R.G,Q=SQUADRE[sp],P={};await Promise.all(Q.g.map(async(k,i)=>{const a=y+(i-1.5)*.84*largo,x=C.x+Math.sin(a)*r,z=C.z+Math.cos(a)*r;await R.metti(k,x,z,a+PI,{abito:Q.ab[k],squadra:{...Q.col,scarpa:Q.sc[k]}});const p=R.p(k);P[k]=[p.pos.x,p.pos.z];p.guarda=G.io;p.em=a_caso(['furba','sorriso','gioia'])}));return P}
/** torna al suo posto camminando, e si rigira */
const torna=async(R,k,q,C)=>{const G=R.G,p=R.p(k);if(!p||!q)return;if(Math.hypot(p.pos.x-q[0],p.pos.z-q[1])>.15){p.guarda=null;p.meta=stan(q);p.va=1;p.gc='walk_female';await G.finche(()=>!p.meta||G.basta&&0,3);p.meta=null;p.vv=0}const y0=p.yaw,y1=Math.atan2(C.x-p.pos.x,C.z-p.pos.z),dy=Math.atan2(Math.sin(y1-y0),Math.cos(y1-y0)),t0=G.t;G.finche(()=>{const u=ss(0,1,(G.t-t0)/.6);p.yaw=y0+dy*u;return u>=1},.8);p.guarda=G.io};
/** un numero con la palla, con le parole sue */
export async function numero(R,k,g,o={}){const f=c=>R.frase(k,c)||undefined;await R.presa(k,{giochi:[g],pesta:0,em:'furba',t_sp1:f('kp'),t_sp2:f('kp'),t_sp3:f('kp'),t_fatto:' ',prima:f('k0')||undefined,lui:Math.random()<.5?R.frase('io','k'):undefined,dopo:0,['t_'+g]:' ',t_guarda:' ',t_preso:' ',...o})}
/** sotto le scarpe, a tema. ul: l'ultima, quella che lo riduce a una macchia */
export async function pestone(R,k,L,o={}){const G=R.G,al=Object.keys(R.A).filter(q=>q!=k&&AMBO.some(t=>t.startsWith(q+':'))),q=al.length?mischia(al).sort((a,b)=>(usate[a]||0)-(usate[b]||0))[0]:null;if(q)usate[q]=(usate[q]||0)+1;await R.sotto(k,{mosse:L,solo:1,fondo:1,sport:1,prima:R.frase(k,'k0'),lui:0,tifo:q?[0,1]:0,tifo1:q?AMBO.find(t=>t.startsWith(q+':')):0,...o})}
/** entra, non l'hanno ancora visto: parlano fra loro, lui arriva dalla porta, e all'improvviso si girano tutte. Una volta su tre invece lo aspettavano */
async function entrata(R,sp,C,P,S){const G=R.G,io=G.io,g=SQUADRE[sp].g,n=(G.S.spo??={})[sp]=((G.S.spo||{})[sp]||0)+1,larga=()=>G.cine(()=>[V(C.x+.9,1.30,C.z+2.1),V(C.x-.05,.72,C.z-.75),54]);if(n%3==0){larga();return R.d(S.i,{cam:1})}const E=pesca('ent'+sp,ENTRATA[sp]),z0=C.z+.32;io.pos.z=z0;g.forEach((k,i)=>{const p=R.p(k);p.guarda=R.p(g[i%2?i-1:i+1]);p.em=['sorriso','seria','gioia','neutro'][i];p.gesto=i%2?'idle_talking':'idle_subtle'});larga();await R.d(E.a);/* lui entra: la camera gli sta dietro, dritta, e delle altre si vedono solo le scarpe */G.cine(()=>[V(C.x+.10,.15,io.pos.z+.36),V(C.x-.01,.07,C.z-1.1),44]);await R.cammina('io',C.x,C.z,.16);io.pos.set(C.x,io.pos.y,C.z);io.yaw=PI;for(const k of g){const p=R.p(k);p.guarda=io;p.gesto=null;p.em=a_caso(['schifata','sorpresa','schifata'])}io.em='choc';suono('scatto',.5);await G.aspetta(.7);larga();await R.d(E.b)}
/** lo spogliatoio: tutte attorno, una alla volta. "Mi arrendo" ferma tutto, non solo il turno */
export async function giro(R,sp){const G=R.G,io=G.io,S=pesca('giro'+sp,GIRO[sp]);if(G.luogo.o?.u!='spogliatoio'){const o=spogliatoio(R.porta(sp));R.togli(...SQUADRE[sp].g.filter(k=>R.p(k)));await G.va(await G.stanza(o),.2,0,1.1,PI,[])}await R.piccolo();const C=V(.3,0,.75);io.pos.set(C.x,G.luogo.suolo?.(C.x,C.z)??0,C.z);io.yaw=PI;const P=await schiera(R,sp,C,PI,1.30);await entrata(R,sp,C,P,S);G.cf=null;let fine=0,n=0;
for(const[i,[w,m,pr,ri]]of S.t.entries()){const ul=i==S.t.length-1;if(!ul)G.S.res=100;await R.d(pr);const sec=ul?'macchia':pesca('sec'+sp,SPORT[sp].filter(x=>!S.t.some(q=>q[1]==x)));io.pos.set(C.x,io.pos.y,C.z);await pestone(R,w,[m,sec],{prima:0,dopo:0});n++;if(R.premuto){fine=1;break}R.coro?.(SQUADRE[sp].g.filter(k=>k!=w));const tr=torna(R,w,P[w],C);await R.d(ri);await tr;if(R.bot&&i)break}
if(!fine)await R.d(S.f);else await R.d(a_caso([`io sollievo: I give up! I give up! You win!`,`io paura: Enough! I surrender to the whole team!`]));return n}
/** l'allenamento: si sceglie, e si puo' smettere sempre */
export async function allena(R,sp){const G=R.G,Q=SQUADRE[sp],io=G.io;await R.piccolo();const C=V(sp=='volley'?-1:0,0,{volley:2.4,basket:1.9,calcio:1.4}[sp]);io.pos.set(C.x,G.luogo.suolo?.(C.x,C.z)??0,C.z);io.yaw=PI;const P=await schiera(R,sp,C,PI,1.55);G.cine(()=>[V(C.x+1.1,1.35,C.z+2.5),V(C.x,.72,C.z-.8),54]);await R.d(pesca('arr'+sp,ARRIVO[sp]),{cam:1});G.cf=null;let n=0,sp_=0;for(;;){const pa=Object.keys(PALLE).filter(x=>x[0]==sp[0]);const c=await R.scegli([['Fai da palla','palla'],['Sotto le scarpe','piede'],['Spogliatoio: tutta la squadra','giro'],[n?'Basta così':'Ho cambiato idea','no']]);if(c=='no')break;if(c=='giro'){await giro(R,sp);sp_=1;break}const k=pesca('chi'+sp,Q.g);if(c=='palla'){const g=R.bot?pesca('pa'+sp,pa):await R.scegli([...mischia(pa).slice(0,3).map(x=>[PALLE[x],x]),['Scegli tu',pesca('pa'+sp,pa)]]);await numero(R,k,g)}else{G.S.res=100;await pestone(R,k,[pesca('mo'+sp,SPORT[sp]),pesca('mo'+sp,SPORT[sp])])}n++;await torna(R,k,P[k],C);for(const q of Q.g)if(R.p(q))R.p(q).guarda=io;if(R.bot&&n>1)break}
if(!sp_&&n)await R.d(a_caso(sp=='calcio'?[`nives seria: Training's over. You weren't good enough to be bad.`,`dafne risata: Bye, loser! I'm going to sleep so well tonight!`,`greta gioia: Come back tomorrow, sweetie! We'll be much worse!`]:sp=='volley'?[`bea furba: Same time tomorrow, ball! Don't be late. Actually, don't be anything.`,`kaya gioia: Practice is over! You were terrible! Come back soon!`]:[`juno gioia: Good practice! You were the worst player and the best floor!`,`rox furba: We're keeping him. We needed something to wipe our feet on.`]));await R.aspetta?.(.1);R.togli(...Q.g.filter(k=>R.p(k)));await R.grande();return true}
