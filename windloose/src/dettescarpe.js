// Due chiacchiere fra chi sta sotto e chi sta sopra: sulla scarpa che lo sta pestando, e sul posto dove qualcuno si è appena seduto
import {natura,sue} from './indole.js';
/* per ogni scarpa: quello che nota chi ci sta sotto, e la risposta di chi la porta */
export const SULLA_SCARPA={
stivale:['Good leather. I can read every single stitch.','Hand stitched. You’re the only one who ever reads that side.'],
anfibio:['These lugs are deep. I’m stuck in between two of them.','They’re built to grip. They’re gripping you.'],
tacco:['Hard heel. It clicks right next to my ear.','You hear me coming from three streets away, and still you’re here.'],
sneaker:['Bouncy! There’s a zigzag printed on my face.','It’s all in the foam. Up it goes, down it goes!'],
ciabatta:['It slaps before it lands. At least I get a warning.','Slap, then squash. That’s a slipper’s good manners.'],
pantofola:['It’s soft! It’s actually quite cosy down here.','Lambswool. You’re welcome. Now stay warm.'],
conchiglia:['It’s a shell! I’ve got ribs printed on my ribs!','Mother of pearl. It took an oyster nine years. Be flattered.'],
pinna:['Scales! They’ve got tiny scales on the bottom!','For grip on wet rock. And on you.'],
corallina:['Stars! I’m seeing stars! Actual stars, on your sole!','Starfish pattern! Now you’ve got one on your forehead!'],
sandalo:['Little circles. I’m getting little circles all over.','Air for my toes, circles for you. Everybody gets something.'],
zoccolo:['Solid wood. This is what a floor must feel like.','One piece of poplar. No give at all. Knock, knock.'],
ballerina:['It’s so thin I can feel you balancing.','And I can feel you squirming. We’re even.'],
plateau:['How thick is this sole? Is there a second floor?','Two floors and a cellar. You’re the cellar.'],
cinturino:['Your strap is done up nicely. The rest is on my head.','One buckle, one heel, one you. Very tidy.'],
mocassino:['Very quiet shoes. I never even heard you coming.','That’s the whole idea of them, dear.'],
stivaletto:['Tidy boots. Smooth outside, saw teeth underneath.','I like a surprise on the inside of things.'],
infradito:['Flip, flop, and then me.','Flip, flop, stop. You’re the stop.'],
stringata:['Polished on top. Have you ever polished the bottom?','I’m polishing it now. Hold still.'],
zampa:['It’s a paw! It’s a warm, squishy paw!','Beans down! Best part of the whole cat.'],
zampina:['Tiny beans. Surprisingly heavy beans.','I am all beans and no regrets.'],
galoscia:['Rubber boots? It isn’t even raining!','I just like puddles. You’re my puddle.'],
alta:['Diamonds and a star! I’ve got a whole pattern on me now.','Classic print. It looks better on you than on the grass.'],
pista:['Running shoes? But you’re not going anywhere!','I’m warming up. On the spot. On this spot.'],
forata:['There are holes on top. Could I get some air, please?','The holes are for my feet. You get the solid side.'],
pelosa:['Fluffy on top, not so fluffy underneath!','Snow boots pack things down. You’d make a lovely path.'],
geta:['Two wooden teeth! I nearly fitted in the gap!','Nearly! Let me shuffle a bit. There. Now you don’t.'],
espadrilla:['It’s rope! You’re wearing a coil of rope!','Hand wound, and you get every single turn of it.'],
fibbia:['I can count the nails in this sole. Twenty. Twenty-one.','Keep counting. The buckles jingle on every ten.']};
/* poi ognuna la chiude a modo suo */
const CODA={c:['Now admire it in silence.','Closer look? Granted.','Nobody asks about my shoes. I’d almost let you go. Almost.'],s:['You notice my shoes now? Took you eighteen years.','Compliments don’t get you out. Try again, though.','Mum picked them. Tell her they work.'],a:['Wanna see the other one? Here comes the other one!','You have such good taste! And such a good view!','Shoe talk! I love shoe talk!'],g:['Oh, did somebody mention my shoes? How kind.','I ought to clean them. There’s something on this one.','They’re very comfortable. Well, for me, I imagine.']};
export const scarpaIo=t=>(SULLA_SCARPA[t]||SULLA_SCARPA.stivale)[0],scarpaLei=t=>(SULLA_SCARPA[t]||SULLA_SCARPA.stivale)[1],coda=k=>sue(k+'cod',CODA[natura(k)],2);
/* da seduta: a chi spinge da sotto, a chi la fa dondolare, a chi chiede un po' di posto */
const SEDUTA={
spinge:{c:['This bench has opinions. Let me sit on them.','Up? No. Down is where I live.','Did the seat just shove me? It won’t do it twice.'],s:['Stop bouncing me! …Actually, no, keep bouncing me.','You always were a lumpy cushion.','That’s the spirit! Now support your sister. Literally.'],a:['Wheee! Again! This bench is alive!','Bouncy seat! Best seat in the village!','Up! And down! You’re so good at this!'],g:['Goodness, a loose spring. I’ll just settle on it.','Oh! The wood is a little lively today.','There’s a bump. If I sit very still, it goes flat.']},
dondola:{c:['Rock me like that again and I’ll cross my legs. Hard.','A rocking chair. Finally you’re useful.','Left, right, squash. I set the pace here.'],s:['Row, row, row your sister!','I’m getting seasick. You’re getting squashed. Fair.','You used to rock me off the swing, too. Never again.'],a:['It’s a boat! We’re on a boat!','Faster! Faster! Oops, that was my whole weight!','Sway, sway! I know a song for this!'],g:['How soothing. Like a hammock.','The wind must be rocking the bench. Lovely.','I could fall asleep like this. I think I will.']},
posto:{c:['Room? You have all the room underneath.','I’ll move over. There. Still you.','This seat is taken. By me. Over you.'],s:['Scoot over? Say it nicely. Nicer. No.','Fine, I’ll shift one leg. Happy?','You had the whole bench. Then I had an idea.'],a:['Oh, sorry! Is this better? Or this? Or this?','Sharing! I’m great at sharing! You get the under half!','Okay, scooting! Scoot, scoot, scoot!'],g:['Is someone sitting here? I don’t see anyone.','I’ll smooth my skirt and shift a little. There.','Pardon me, bench. Did you say something?']}};
export const daSeduta=(k,t)=>sue(k+'sed'+t,SEDUTA[t][natura(k)],2);
/** tutto quello che può dire questa persona, con la scarpa che porta: per registrarlo */
export const detteScarpe=(k,t)=>[scarpaLei(t),...coda(k),...Object.keys(SEDUTA).flatMap(q=>daSeduta(k,q))],detteIo=()=>Object.values(SULLA_SCARPA).map(q=>q[0]);
