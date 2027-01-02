// Le missioni della 23: la multa di Petra, il turno di notte di Olga, la diretta di Zoe, il collaudo di Dora, la scommessa di Nives
import {suono} from './suoni.js';import {partita} from './partite.js';
const mis=a=>a.map(q=>[Math.random(),q]).sort((x,y)=>x[0]-y[0]).map(q=>q[1]);
export const SEC23=[
{id:'s39',tipo:'incontri',cap:1,t:'La multa di Petra',luogo:'fuori',p:[-52,126],async f(R){const G=R.G;await R.scena('fuori',-46,132,0,{ora:11});await R.metti('petra',null);R.fronte(['petra']);await R.d(`petra seria: You. Standing there. Do you have a permit for that?
io dubbio: For standing?
petra furba: So that's a no.`);let m=1;const a=await R.scegli(mis([['“Sto solo aspettando un amico”','a'],['“Bella divisa”','b'],['“Posso pagare?”','c']]));
await R.d(a=='a'?`petra seria: Waiting. In a no waiting zone. That's two violations.`:a=='b'?`petra dubbio: Flattery of an officer. That's a new one. I'm adding it.`:`petra furba: Bribery. Oh, you're making this so easy.`);m++;
const e=await R.tempismo(4,'Parla prima che lei scriva: premi nel verde',{v:.7});if(e>1)m++;await R.d(e<2?`petra seria: Hm. Fine. I'll only fine you for your face.
io sollievo: That's almost a compliment.`:`petra furba: And that's a full page. I'll need a smaller offender to fit it all in.`);
G.avviso(`Multe: ${m}`,2.5);await R.d(`io sforzo: Oh no. Not now. I'm going to sneeze...`);await R.involontario('starnuto');
const s=await R.scegli([['Scappa tra i suoi passi','s'],['Chiedi scusa da quaggiù','c']]);if(s=='s'){await R.schiva('petra',28,'Resisti finché finisce il blocchetto delle multe',{v:1.15,attesa:.8});await R.d(`petra dubbio: Out of paper. You're a very lucky speck.`)}else{await R.sotto('petra',{mosse:['n_annullato','n_semaforo'],solo:1,sport:1})}
await R.grande();await R.d(`petra sorpresa: There you are again. Where did you go?
io sorriso: Nowhere. I was waiting. With a permit.
petra sorriso: Ha. Off you go, before I find another rule.`);G.S.soldi=Math.max(0,(G.S.soldi??30)-2*m);G.avviso(`−${2*m} € di multa`,3)}},
{id:'s40',tipo:'incontri',cap:1,t:'Il turno di notte',luogo:'biblioteca',async f(R){const G=R.G;await R.scena('Biblioteca Universitaria',null,0,0,{ora:21,uni:1});await R.d(`io paura: They locked the doors. I fell asleep on page two.`);await R.metti('olga',1.4,-.4,-2.4);await R.d(`olga seria: Who's there? I have a mop, and I'm in a mood.
io paura: If I'm small, she won't see me. That's a terrible plan. I love it.`);await R.piccolo();const L=G.luogo.I,z=L.D/2-1.2;
await R.furtivo([{p:R.p('olga'),via:[[-1.6,z-1.4],[1.6,z-1.4],[1.4,z-3.4],[-1.4,z-3.4]],r:1.8,v:.65}],.2,z,'Raggiungi la porta senza farti vedere da Olga');
await R.d(`io sollievo: The door. I made it!
olga furba: No, you didn't.`);const s=await R.scegli([['“Sono solo polvere”','p'],['“Posso aiutare a pulire?”','a']]);
if(s=='a'){await R.d(`olga sorpresa: Help? Thirty years, nobody ever asked me that.`);const k=await R.ritmo('Lucida il pavimento a tempo',{n:20,bpm:104});await R.d(k>.6?`olga sorriso: Not bad. You missed a corner. I'll show you how.`:`olga seria: That's not cleaning. That's spreading. Lie down, I'll demonstrate.`);await R.sotto('olga',{mosse:k>.6?['n_scrollata']:['n_tappeto','n_lavatrice'],solo:1,sport:1})}else{await R.d(`olga furba: Dust doesn't talk. I'll fix that.`);await R.sotto('olga',{mosse:['n_tappeto','n_ruspa','n_lavatrice'],solo:1,sport:1})}
await R.grande();await R.d(`olga sorpresa: A student. Of course it's a student.
io sorriso: I really did like the floor.
olga sorriso: Go home. Take a sandwich. And wipe your feet.`);G.S.soldi=(G.S.soldi??30)+4;G.avviso('+4 € e un panino',3)}},
{id:'s41',tipo:'incontri',cap:1,t:'In diretta con Zoe',luogo:'bar',async f(R){const G=R.G;await R.scena('bar',null,0,0,{ora:17});await R.metti('zoe',.7,.5,-2.4);await R.d(`zoe gioia: Oh my gosh, it's the shrinking guy! You're not a filter, right?
io furba: No filter. That's the problem.
zoe furba: You, me, one live show. If they laugh, I buy you a cake. If they don't, you're the cake.`);if(await R.scegli([['Ci sto!','si'],['Meglio di no','no']])=='no'){await R.d(`zoe annoiata: Boring. I'm typing that. Boring.`);return}
await R.piccolo();let sp=300;const gara=[async()=>{const k=await R.ritmo('Balla per la diretta',{n:18,bpm:116});return k},async()=>{const e=await R.tempismo(4,'Fai la battuta al momento giusto',{v:.75});return e<1?1:e<3?.65:.3},async()=>{const k=await R.quiz([['Che cosa piace di più alla chat?','Gli imprevisti','Le spiegazioni','Il silenzio']]);return k?.9:.35}];
for(const f of mis(gara).slice(0,2)){const k=await f();sp=Math.round(sp*(1+k*3));G.avviso(`Spettatori: ${sp}`,2.5);await R.d(k>.6?`zoe gioia: They love you! I mean, they love laughing at you! Same thing!`:`zoe schifata: They're leaving! Do something! Anything! Fall over!`)}
const ok=sp>1500;await R.d(ok?`zoe furba: And now the grand finale! Chat voted! It was not close!`:`zoe seria: Okay, emergency plan. Everybody loves the emergency plan.`);await R.sotto('zoe',{mosse:ok?['n_trofeo','n_flamenco']:['n_orma','n_karaoke','n_fuochi'],solo:1,sport:1});await R.grande();await R.d(ok?`zoe gioia: Cake! I promised cake! You were amazing! Don't tell anybody I said that!`:`zoe sorriso: Worst show ever. Same time next week?`);if(ok){G.S.soldi=(G.S.soldi??30)+8;G.avviso('+8 € dagli spettatori e una fetta di torta',3)}}},
{id:'s42',tipo:'incontri',cap:1,t:'Il collaudo di Dora',luogo:'scarpe',async f(R){const G=R.G;await R.scena('scarpe',null,0,0,{ora:16});await R.metti('dora',.7,.3,-2.4);await R.d(`dora gioia: Good afternoon! Are you here for the job? Shoe tester, five euros a pair!
io gioia: I love shoes! What do I have to do?
dora furba: Nothing at all! That's the beauty of it!`);if(await R.scegli([['Accetta il lavoro','si'],['Non mi fido','no']])=='no'){await R.d(`dora sorriso: Smart boy! Come back when you're poorer!`);return}
await R.piccolo();const P=[['Il tacchetto elegante','if',['n_schiaccianoci','n_pianoforte']],['La scarpa da corsa','ie',['n_saltacorda']],['Lo zoccolo di gomma','id',['n_cassa','n_pluriball']],['Lo stivale da moto','ih',['n_ruspa']],['La zeppa altissima','io',['n_rallenta']],['Il doposci','ij',['n_pizza']]];let n=0;const q=mis(P);while(n<3&&q.length){const L=q.slice(0,3),s=await R.scegli([...L.map((x,i)=>[x[0],i]),...(n?[['Basta, mi licenzio','no']]:[])]);if(s=='no')break;const x=L[s];q.splice(q.indexOf(x),1);/* va in camerino e torna con l'altro paio */const a=R.p('dora').pos.clone(),y=R.p('dora').yaw;G.buio=1;await G.aspetta(.35);await R.metti('dora',a.x,a.z,y,{abito:x[1]});await G.aspetta(.2);G.buio=0;await R.sotto('dora',{mosse:R.bot?x[2].slice(0,1):x[2],solo:1,sport:1});n++;const v=await R.scegli([['Comoda','1'],['Un po’ pesante','2'],['Mai più','3']]);await R.d(v=='1'?`dora gioia: Comfortable! I'll write that on the box!`:v=='2'?`dora sorriso: Heavy means quality, darling!`:`dora risata: Everybody says that! And then they buy two pairs!`)}
await R.grande();G.S.soldi=(G.S.soldi??30)+5*n;G.avviso(`+${5*n} € per ${n} paia collaudate`,3);await R.d(`dora gioia: Excellent work! Same time tomorrow?
io paura: I'll think about it. From far away.`)}},
{id:'s43',tipo:'incontri',cap:1,t:'La scommessa di Nives',luogo:'calcio',async f(R){await R.scena('calcio',null,0,0,{ora:18});await R.metti('nives',.6,.2,-2.4);await R.d(`nives seria: You again. I'll make it simple. Beat us on penalties, and we'll leave you alone for a day.
io seria: And if I lose?
nives furba: Then we won't.`);R.togli('nives');await partita(R,'calcio')}}
];
