// Quando perdi, chi è lì intorno se ne accorge: chi è cattivo deride, chi gioca ci scherza, chi è buono si preoccupa a metà. E il secondo risponde al primo
import {natura,sue} from './indole.js';
/* il primo che parla: c e a deridono, g e s si preoccupano (a modo loro) */
export const CADE={c:['And down they go. I had money on it.','Is that all? I hadn’t even sat down yet.','Beaten flat. It does suit you.','Oh, don’t get up. Really. Don’t.','You lost? To that? I’m telling everyone.','Somebody sweep that up, please.'],
a:['Boom! Flat on the back! What a landing!','Did you mean to do that? Do it again!','Four out of ten. You forgot to point your toes!','Ha! Your boots went first, and then the rest of you!','Down already? I’d only just started cheering!','Timber! There goes the Traveller!'],
g:['Oh no! Traveller! Can you hear me?','Are you breathing? Blink once for yes.','That looked awful. Well. Nearly awful.','Don’t move! Or do move! I never know which!','You poor thing! And in your good cape, too!','Somebody help them up! I’ve got shopping.'],
s:['Hey! Get up! Oh. You’re not getting up.','You’re all right, aren’t you? Say something annoying.','That’s my twin on the ground. Only I put them there.']},
/* se è già successo da poco */
ANCORA_CADE={c:['Down again? You’re wearing a dent in the grass.','Again? I’ve seen puddles stand up better.'],a:['Again! That’s my favourite trick of yours!','Encore! You’re getting really good at falling!'],g:['Not again! Did you even rest?','Again? I’m starting to carry bandages for you.'],s:['Again? I only just finished being worried.','Twice in one day. You’re making me look tall.']},
/* chi risponde a una presa in giro */
RISPONDE_BEFFA={g:['Don’t laugh! They’re really hurt! I think.','That’s unkind. A little funny. But unkind.','You could help, instead of standing there!','Shh! They can still hear you!'],a:['Come on, it was a bit funny!','You laugh, but look at those legs go!','I’d clap, but I don’t want to encourage them!'],c:['You’re being far too nice about it.','For once, we agree.','Leave some of the laughing for me.'],s:['Hey! Laughing at my twin is my job.','Careful. That’s my family you’re stepping over.']},
/* chi risponde a chi si preoccupa */
RISPONDE_PENA={c:['Leave them. They look better lying down.','They’re fine. Sadly.','Worry about the grass. The grass did nothing wrong.'],a:['They’re fine! Look, one foot’s still twitching!','Poke them with a stick! Gently!','Give them a minute! They’re only recharging!'],g:['Give them some air! Everybody back!','I’ll fetch some water. And a biscuit. The biscuit’s for me.','They’ll be up in a moment. They always are.'],s:['It’s all right. I’ll take it from here. Finders keepers.','They do this at home, too.']},
/* chi ti ha pestato risponde a chi guardava: prima a chi protesta, poi a chi fa il tifo */
RIBATTE={c:[['Then don’t look.','It’s only the Traveller. They’re used to it.'],['Get your own.','Thank you. I practise.']],a:[['Oops! It’s all right, they’re bouncy!','They started it! They were in front of my foot!'],['Did you see? Did you see that?','Your turn next! Take a good run-up!']],g:[['Did I? Oh! I’m so sorry! Which foot?','I thought it was a pebble! Is it a pebble?'],['It isn’t funny! Is it still stuck?','Don’t cheer! I feel dreadful!']],s:[['It’s fine. We’re related.','They’ve had worse from me before breakfast.'],['I know. I’m brilliant.','Family tradition.']]},
/* due che ti vedono minuscolo: la seconda risponde alla prima */
RISPONDE_VISTO={c:['I saw them first.','We could share. One foot each.'],g:['Mind where you’re walking, both of you!','Don’t frighten them! Look how small they are!'],a:['Wait for me! I want to see, too!','Can we keep them? Say we can keep them!'],s:['Hands off. That one’s mine.','Get in line. Family first.']};
const uno=L=>L[Math.random()*L.length|0];
export const primaFrase=(k,ancora)=>uno(sue(k,ancora?ANCORA_CADE[natura(k)]:CADE[natura(k)],2)),
rispostaA=(k,primo)=>uno(sue(k,/[ca]/.test(natura(primo))?RISPONDE_BEFFA[natura(k)]:RISPONDE_PENA[natura(k)],2)),
ribatte=(k,w)=>uno(RIBATTE[natura(k)][natura(w)=='g'?0:1]),rispostaVisto=k=>uno(sue(k,RISPONDE_VISTO[natura(k)],1)),
/* tutte le frasi che un personaggio può dire qui: per registrarle */
detteCaduta=k=>{const s=natura(k);return[...sue(k,CADE[s],2),...sue(k,ANCORA_CADE[s],2),...sue(k,RISPONDE_BEFFA[s],2),...sue(k,RISPONDE_PENA[s],2),...RIBATTE[s].flat(),...sue(k,RISPONDE_VISTO[s],1)]};
const GESTO={c:['idle_foldarms','ironico'],a:['clapping','risata'],g:['confused','paura'],s:['confused','sorpresa']};
/** il momento della caduta. V: chi c'è attorno, dal più vicino; dice(k,t). Restituisce quanti secondi serve lasciar scorrere */
export const caduta=(V,p,dice,ancora,GE)=>{if(!V.length)return 0;V=V.slice(0,5);for(const q of V){q.fa&&(q.fa=null);q.vv=0;q.pausa=Math.max(q.pausa||0,6);q.y0=Math.atan2(p.x-q.p.x,p.z-q.p.z);const [n,em]=GESTO[natura(q.k)];if(GE?.ha?.(n))q.a.recita(n,{em,svelto:.2})}
const a=V[0],t1=primaFrase(a.k,ancora),d1=t1.length/15+1;dice(a.k,t1);/* a rispondere è meglio qualcuno di carattere diverso */const b=V.slice(1).find(q=>natura(q.k)!=natura(a.k))||V[1];if(!b)return d1+.4;const t2=rispostaA(b.k,a.k);setTimeout(()=>dice(b.k,t2),d1*1000);return d1+t2.length/15+1};
