/** Chi passa mentre sei minuscolo: [mentre arriva, dopo, passo in m/s, peso, quando ti pesta e resti sotto la suola, poco dopo] */
import {SCHEDE,SEDE} from './gente.js';
export const PASSANTI={
bro:['I left my tea somewhere around here.','Now, where has my twin got to?',1.4,1,'Something’s stuck to my shoe. It’s got hair.','Oh, it’s you! Comfy down there? I’m not stopping.'],
cenere:['Salt, flour, two onions. And something else. What was the something else?','Butter! It was butter.',1.5,1,'Ugh. I’ve squashed a bug.','Oh, it’s you, dear! Hop, hop, hold on! My soup’s boiling over!'],
marmo:['Too much chin. The left one has far too much chin.','A straighter back, perhaps. Yes.',1.4,1.1,'Something’s stuck to my shoe. It can wait.','A beetle in a cape. I could carve that.'],
valanga:['Wind from the north by supper. I’d put money on it.','Soft going today.',1.55,1.35,'Beetle. A big one. Sorry, friend.','Traveller? That you down there? Hold tight. I don’t stop on a slope.'],
trivella:['If that beam creaks again, I’m having words with it.','Solid. Good and solid.',1.5,1.4,'Something’s under my boot. Boots are for that.','Funny sort of bug. It’s got boots on.'],
vetro:['Slow breath in. Slow breath out. Don’t think about the kiln.','I’m thinking about the kiln.',1.25,.8,'Oh! Was that an insect? I’m so sorry!','Traveller? Oops! Hold on, I’ll skip! It’s quicker!'],
alba:['La, la. No. Lower. It wants to be lower.','There. That’s the note.',1.15,.75,'A little cricket! Oh, forgive me!','It’s still there, the little cricket. It’s keeping time with me.'],
vespro:['Page forty. I know that I left it on page forty.','Forty-one. How careless of me.',1.2,.85,'There’s something stuck to my shoe. After this page.','Ah, it’s the Traveller! A footnote, at last.'],
orologio:['Eleven minutes past. I’m late for being early.','Twelve minutes past.',1.7,.95,'Something’s on my shoe. I haven’t got the minute to spare.','Right on time, Traveller! You’re my new second hand.'],
rame:['It’s the clapper. It’s always the clapper.','Did something ring? No.',1.45,1.15,'Ha! Stag beetle, by the crunch.','Biggest beetle I ever saw. Lovely colours on it.'],
notte:['Third window, left side, no dog. Easy.','Quiet as ever.',1.35,.7,'Something’s on my heel. Not stopping.','I know it’s you, Traveller. Free ride. Don’t tell anyone.'],
bilancia:['On the one hand, yes. On the other hand, also yes.','Then it’s settled.',1.2,.95,'An insect. The scales will not forget it.','It’s the Traveller! Verdict: one free ride.'],
nadir:['Forty paces north. Or was it forty paces since the north?','Forty-one, forty-two.',1.5,1,'Hm? Something’s stuck to my shoe.','Traveller! You’re under my boot! Shout when you want to get off!'],
marea:['Give me a deck any day. The ground doesn’t move enough.','Steady as she goes.',1.4,1.25,'Got a passenger on my boot. Carry on.','Traveller! Welcome aboard! We don’t stop till the harbour!'],
ragno:['Every thread leads back to me. As it should.','Now, where was I? Ah, yes. Winning.',1.4,1.35,'Something is caught on my shoe. Let it struggle.','The little Traveller. Hanging by a thread. How fitting.'],
corvo:['The crows bring me news. None of it is good. Lovely.','Hush, my darlings. Mother is busy.',1.45,1.3,'A bug on my boot. The crows can have it later.','Well, well. The Traveller. Do try to keep up.'],
tamburo:['Boom, and boom, and rest. And boom.','And rest.',1.5,1.2,'Oops. Bug on the offbeat.','Oh, hey, Traveller! Stay there! You sound great!']};

/** quando la gemella pesta il gemello: battute fra fratelli */
export const SORELLA=[['bro','sorpresa','Oh! I thought you were a leaf.'],['bro','risata','Look at you! Flat as a pancake! Can I use you as a bookmark?'],['io','ironico','Very funny. Help me up.'],['bro','risata','Hold still. One more, for luck. Boop!'],['io','dubbio','Hey! I felt that!'],['bro','ironico','You always say you’re four minutes older. You don’t look any taller for it.'],['io','colpa','You are never telling anyone about this.'],['bro','gioia','I’m telling everyone. Twice!']];
/** gli scherzi della gemella quando il gemello perde, e all'atterraggio */
export const LITI={mima:[['bro','ironico','“Lights out, hero.” Is that how they did it? Boop!'],['bro','risata','No, no, wait. They were scarier. Grr! Boop!'],['io','ironico','You’re enjoying this far too much.'],['bro','dolce','A little. Up you get. Next time, call me first.'],['bro','risata','“Musical chairs! I win!” Ha! You should have seen your face!'],['io','dubbio','I was flat. I didn’t have a face.']],
/* ogni due rinascite un gradino in più: più forte e più annoiata, ma gli vuole bene lo stesso */
mima2:[['bro','noia','Oh. This again. Hold still, it goes like this. Stomp.'],['bro','ironico','And stomp. They put more hip into it, I think.'],['io','dubbio','Could you at least pretend to be worried?'],['bro','sorriso','Fine. Oh no, my poor brother. Up you get.'],['bro','noia','I had a whole speech ready, but I used it last time.'],['io','ironico','It was a good speech.']],
mima3:[['bro','noia','I was eating, you know. Stomp. Stomp. Stomp.'],['bro','noia','Then they do the twisty bit. Like so. Riveting.'],['io','triste','That one was harder than theirs!'],['bro','ironico','Then move next time. Up. My soup’s going cold.'],['bro','noia','Five minutes. You couldn’t stay round for five minutes.'],['io','dubbio','I was winning, until the shoe.']],
mima4:[['bro','noia','Yawn. Stomp. Grind. Stomp. You know the words by now.'],['bro','noia','Sing along if you like. Stomp, stomp, twist.'],['io','choc','You’re not even looking at me!'],['bro','dolce','I always look. That’s how I find you. Now up, pancake.'],['bro','noia','I’m thinking of having you framed. You’re already the right shape.'],['io','ironico','Hang me somewhere with a view.']],
boop:[['bro','risata','Boop! That’s for losing. And boop! That’s for the face you made.'],['io','ironico','I’m reporting you to someone.']],
dove:[['bro','curioso','That’s odd. I had a brother a minute ago.'],['bro','risata','Oh! There you are! Right under my foot!'],['io','ironico','Took you long enough.']],
conta:[['bro','gioia','One, two, three! Aeron is out!'],['io','dubbio','You count too fast!']],
casa:[['bro','ironico','Knock, knock! Anybody down there?'],['io','ironico','Nobody’s home. Go away.']],
vince:[['bro','gioia','And the winner is… not you!'],['io','ironico','Can the winner get off me?']],
tappeto:[['bro','ironico','Oh, lovely. Somebody put a rug here.'],['io','dubbio','The rug can hear you.']],
salta:[['bro','risata','This is the best mattress in Velaria!'],['io','colpa','I hope you get seasick.']],
cade:[['bro','gioia','I came as fast as I could! Did I miss the fight?'],['io','ironico','You didn’t miss me, anyway.']],
stivale:[['bro','dolce','It’s dangerous down there. In you go. Safest place in Velaria!'],['io','dubbio','It’s a boot.'],['bro','ironico','It’s a boot with a view.'],['io','ironico','Never tell anyone where I’ve been.']],
offre:[['bro','ironico','Need a lift, little brother? Boot, shoulder or sole?'],['bro','dolce','Up you come. Hold on tight, and no pulling my hair!'],['io','ironico','I’ll walk, thanks.'],['bro','risata','Suit yourself! See you next week!'],['io','sollievo','I could get used to this.']],
suola:[['bro','risata','Boop! Now you’re a sticker!'],['bro','ironico','Oh, I know you’re there. I’m just not stopping.'],['bro','risata','Squeak if you want to get off!'],['io','ironico','Worst taxi in Velaria.']],
tasca:[['bro','ironico','All right in there?'],['bro','risata','Stop wriggling! It tickles!'],['bro','gioia','Best boot decoration I’ve ever had.'],['bro','ironico','I’m only keeping you safe. That’s what sisters are for.'],['bro','risata','Look, everyone! It’s the latest fashion!']],
panca:[['io','meraviglia','What a view. You can see the whole village from up here.'],['bro','sollievo','Finally, a bench! My feet are killing me.'],['io','grido','Wait! This seat is taken!'],['bro','ironico','I know. Move over.'],['bro','dolce','Ahh. Much better. Bit lumpy, though.'],['io','ironico','Excuse me! Down here!'],['bro','sorpresa','Did the bench just talk?'],['bro','risata','Aeron! You make a terrible cushion!'],['io','ironico','And you make a terrible sister.'],['bro','risata','Room for one more? You’re so easy to share a bench with.']],
atterra:[['bro','sollievo','Oof! Soft landing! Thank you, ground.'],['io','ironico','That’s not the ground. That’s me.'],['bro','risata','So it is! Good brother! Very good brother!']]};
/** loro guardano dove mettono i piedi: quasi sempre se ne accorgono in tempo */
/* chi gioca: serve a sapere se il gemello è una sorella */export const GIOCA={trav:'lei'};
export const attento=k=>k=='bro'&&GIOCA.trav=='lui'?null:ATTENTI[k];
export const ATTENTI={ancora:'Whoa there! Little sailor! I nearly dropped anchor on you!',muro:'Hold on. That pebble waved at me. Traveller?',cura:'Stop! Don’t move! Traveller, are you hurt? Let me look at you.',pescatore:'Careful! Nearly stepped on you! You all right down there?',fabbro:'Stop. Small one. I see you. Stand clear.',carrettiere:'Whoa there! Mind the wheels! And the boots!',boscaiolo:'Whoa! Easy! Nearly felled you, little friend!',mugnaio:'Goodness! I nearly made flour of you! Are you all right?',nadir:'Whoa! Traveller! I nearly put my boot on you!',marea:'All stop! Small sailor underfoot! Are you all right?',tamburo:'Whoa, whoa! Missed a beat there! You all right, Traveller?',filo:'Stop! Nobody move! Traveller, is that you?',bro:'Found you. I always look down. Somebody has to.'};
/** quello che si dice da soli quando ci si ferma, girando per l'isola */
export const VITA={
ragno:['That knot will hold until spring.','Someone moved this stone. I will remember.'],
corvo:['Seven crows. Somebody is having a bad day.','Such a pretty village. It would look better in black.'],
cenere:['Who left this gate open?','One of these days I’m going to sit down.'],
marmo:['This rock has a face in it. I’ll come back for you.','Lunch, or chisel? Chisel.'],
valanga:['Good view. Same as yesterday. Still good.','Tracks. Two days old. A goat.'],
trivella:['Nice bit of stone, this. Good and honest.','Did I lock the mine? I locked the mine.'],
vetro:['Look at that light. You can’t blow that.','Five minutes. Then back to the kiln.'],
alba:['Good morning, tree.','That bird is flat. Bless it.'],
vespro:['Nobody lost here today. Good.','I came here for something. It’ll come back to me.'],
orologio:['Three minutes ahead. I can afford to stand here.','That shadow is slow.'],
rame:['Hm. Needs a bell.','Now, where did I leave my hammer?'],
notte:['Nice window.','Nothing worth taking. Pity.'],
bilancia:['Left, or right? Left. No appeal.','All in order.'],
nadir:['That hill was not there on Tuesday.','North. Definitely north. Probably.'],
marea:['No waves. Terrible place for a harbour.','I’ll name this spot after a duck.'],
tamburo:['Good echo here! Hey!','Hm, hm, hm. New one. Remember that.'],
lanterna:['This one’s burning low.','Good evening, lamp.'],
corallo:['Hello, little fish. No, that’s a leaf.','The water’s calm today.']};

for(const k in SCHEDE){const v=SCHEDE[k];PASSANTI[k]=v.slice(0,6);if(v[6])VITA[k]=v.slice(6,8);SEDE[k]=v.slice(14)}
