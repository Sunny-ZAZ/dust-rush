// Le frasi comuni, divise per situazione e per indole. Ognuno ne ha un mazzetto suo, e non si sente due volte la stessa finché ce ne sono altre
import {natura} from './indole.js';
const T=s=>s.trim().split('\n');
/* mentre pesta: cattive, giocose, gentili (che non se ne accorgono), la sorella */
export const PIEDE={
c:T(`You’re the only thing under here that complains.
I’ve cleaned mud off this boot that had more pride.
Left. Right. Left. You always lose to left.
Don’t hold your breath. I’m not in a hurry.
I had a bad morning. You’re about to have a worse one.
Every village needs a doormat. Congratulations.
Listen to that. Even the grass is laughing.
I could stop. I could also learn the harp.
You’ll be a lovely shape by teatime.
Somebody told me you were a hero. Somebody lied.
You’ve got my full attention. All of it. Downwards.
That noise you make? I’d like it a bit higher.
I’m not angry. This is what I’m like when I’m happy.
Keep looking up. It’s only ever going to be my sole.
This is the nicest thing I’ll do to you all day.
Twist left. Twist right. There’s a rhythm to it.
You should see your print. It’s your best side.
I never rush a good thing. Or a bad one.
Tell me when it hurts. I’ll make a note of the spot.
You came back? Nobody’s ever come back. How sweet.
I’ve stepped on taller. Not many. Not today.
Go on, crawl. I like to give things a head start.
My heel’s got a favourite place. You’re in it.
There’s room down there for your dignity, too.
You know what I admire? Your complete lack of options.
The soil’s softer than you. It’s also better company.
Stop wriggling. You’re ruining my balance.
I don’t do mercy on weekdays.
Shall I hum while I work?
You’ve gone quiet. I’ll take that as applause.
Remember my face. No, wait. Remember my boot.
Flat things don’t get to have opinions.
I’ll count to a hundred. I’m terrible at numbers.
Do you smell that? That’s victory. And leather.
Every time you squeak, I start again.
This is where I put things I’m finished with.
You’re wearing my sole pattern. It suits you.
Isn’t it peaceful up here? Oh. You wouldn’t know.
I’m going to remember this fondly.
One more for luck. Mine, obviously.
Nobody’s coming. I checked twice.
You make the ground look tidy.
That was the warm up. Did you think that was it?
Lie still and think about your choices.
Oh, I felt that crunch. Was that pride?
If you get up, I get to do it all again. Please get up.
You’re not even my first today.
My shadow’s heavier than you.`),
a:T(`Boing! Oh, you’re springy!
Is it my turn again? It’s always my turn!
I’m making a pattern! Hold still, you’re the middle bit!
This is better than hopscotch!
I bet I can do ten without falling over!
Ha! You left a little you shape!
Left foot, right foot, hero foot!
I’m not supposed to do this! That’s why it’s fun!
Squish squash, squish squash! It’s a song!
Wait, wait, I’ve got a better one!
You’re like popping bubbles, but one big bubble!
What if I spin? I’m going to spin!
I’m the champion of the lawn!
Oops! That one was an accident! This one isn’t!
Can you feel the beat? You ARE the beat!
Don’t go anywhere! Oh, right. You can’t.
Look, no hands!
Let’s see how flat you can get! For science!
My turn, my turn, still my turn!
I’m giggling so much I might miss!
Shall we do the fast one or the wobbly one?
Again! Again! You’re so good at this!
Tag! You’re it! You’re still it!
I named that stomp after you!
My shoe says hello! Hello, hello, hello!
Ooh, you make a different sound on this side!
If you laugh, I win! If you squeak, I also win!
This goes in my diary! With a drawing!
One for you, one for the daisies!
Ta-da! Flat hero! Thank you, thank you!
Do I get a prize? I feel like I get a prize!
Hee hee! My foot’s all tickly!
I could do this until supper! What’s for supper?
You’re the best floor I’ve ever met!
Jump, and a jump, and a great big jump!
Hold on, my lace came undone! There! Again!`),
g:T(`What a stubborn little lump of earth.
I do hope that wasn’t somebody’s hat.
There’s a stone in my shoe. No, under it. No, both.
The ground’s so uneven this year.
Was that a squeak? I must oil the gate.
I’ll just press this molehill down. There we are.
Oh, it’s gone lumpy again. One more pat.
Now, where did I put my list?
Somebody’s left something in the grass. Somebody untidy.
These shoes always did find the bumpy bits.
How nice and springy the lawn is today.
I could have sworn the grass said ouch.
A good firm step, that’s what the doctor said.
Bless me, that’s a persistent little weed.
I’d better flatten this before somebody trips on it.
Is it going to rain? My heel says rain.
What was that? Nothing. It’s always nothing.
There’s a knack to walking on clover.
Goodness, my foot’s quite warm on that side.
Mind the step, my mother always said. What step?
I do like a quiet spot to stand and think.
Something’s sticking to my sole. Honey, perhaps.
Let me scrape that off. There. And there.
I think I’ve trodden on an acorn. Quite a big one.
This patch wants rolling. I’ll do it by hand. By foot.
Oh, I am sorry. Was I talking to a pebble?
It’s funny how the wind sounds like crying sometimes.
Heel down first. It’s better for the knees.
A little to the left. That’s the soft bit.
I’m sure I had two buttons on this shoe.
My feet know the way. I only follow them.
There now. All smooth. Somebody will thank me.`),
s:T(`You look like the drawing you did when you were four.
I was on my way somewhere. It can wait. You can’t.
This is for eating the last pancake.
Mum said to keep an eye on you. She never said which angle.
You’ve still got my scarf. I haven’t forgotten.
Remember when you pushed me in the pond? I do.
I could put you in an envelope and send you home.
You used to be taller than me. By a finger. I hated that finger.
Say the magic word. No. Not that one either.
Oh, don’t pull that face. Actually, do. It’s printed now.
I’ve been practising. Could you tell?
Shall I tell the others where you are? No. More for me.
That one was for snoring.
And that one was for saying you don’t snore.
You’re not mad. Are you mad? You look a bit mad.
I’m not even pressing. All right, now I am.
You know this is how I show affection.
Count the stars for me. Oh, you can’t see any?
I missed you too, by the way. Very slightly.
This is the most useful you’ve been all week.
Who’s the big one now? Come on. Say it.
You told everyone I was adopted. I kept a list.
I’m doing the heel now. You remember the heel.
It’s nice, isn’t it? Just us. And my boot.
You owe me three coins and an apology. I’ll take the apology.
Flat as Grandma’s soufflé. She’d be so proud.
I’m going to tell this story at your wedding.
You called me clumsy. Watch how precise I am.
Honestly, I could do this with my eyes shut. Look.
You could just stop shrinking, you know. Nobody’s making you.
I’ve run out of insults. Give me a moment.
There. Now you match the rug at home.
Did you really think I’d walk around you?
You’re getting better at this. Or flatter. One of the two.
If you’re going to be small, be small quietly.
I’d say sorry, but we both know my sorry voice.
Every hero needs somebody to keep their feet on the ground. Well.
Do you remember the attic? Same thing. Bigger boots.
Tell the pebbles I said hello.
Right. Second verse, same as the first.`)};
/* seduta: su una panchina o a casa propria */
export const SEDUTA={
c:T(`This bench has a lump. I’m going to win.
I’m comfortable. That’s all that matters here.
You make a poor cushion. I’ll keep you anyway.
Don’t mind me. I’ve got nowhere to be until spring.
I can feel you sulking.
Best seat on the island. Shame about the view, for you.
I might read. I might nap. You might not enjoy either.
Shift over. Oh, you can’t. Then I’ll shift.
Some people have thrones. I’ve got you.
I’ll get up when I’m bored. I’m never bored.
You’re warmer than the last cushion. It cried, too.
Shh. I’m having a lovely sit.
Did you want this seat? Say please. Louder.
Not a peep. This is quiet time.
I sat down hard on purpose. In case you wondered.
Two more chapters. Then maybe a third.`),
a:T(`Bounce! Bounce! This bench is so bouncy!
Ooh, comfy! Is this seat taken? It is now!
I’m swinging my legs! Can you tell? Swing, swing!
Musical chairs! I win! I always win!
Something squeaked! Do it again!
I’m going to sit here all day and make faces at clouds!
Wiggle, wiggle! Nearly got it! There!
This is the best cushion ever invented!
Do you think benches get lonely? This one doesn’t!
I could sing something! I’m going to sing something!
Wheee! And down again!
My legs are tired from all the stomping! Sit time!`),
g:T(`Oh, that’s better. My poor old knees.
There’s a crumb on this bench. A big crumb.
I’ll just have five minutes. Or ten.
What a pleasant evening. So still.
These planks do creak. Listen to that.
I ought to bring a cushion next time. Oh. Somebody did.
I can hear the river from here. And something else.
Now then, what was I going to buy? Eggs. String.
One should always sit down properly. All the way back.
How odd. The bench is warm.
I’ll wait here until the bread’s done.
It’s a lumpy old thing, but it’s a nice bench.`),
s:T(`Oh, was that your spot? How sad.
I’m saving us both a seat. You’re the seat.
Don’t worry. I only had two breakfasts.
You always wanted me to sit still. Well?
Remember the long carriage ride? This is my revenge.
I might stay until the moon’s up. It’s romantic. For me.
Tell me about your day. No? Nothing? Rude.
You make such a good cushion. You should do it professionally.
I’m wiggling now. That’s the wiggle.
If you need anything, just shout. I won’t hear it.
You’re very quiet. I like this version of you.
Bench two, brother nil. Or whatever you are now. Pancake nil.
I’m going to finish this apple first. I eat slowly.
Mum always said sit up straight. So I’m sitting. Straight down.`)};
/* la seconda volta che ti trova, e la terza */
export const ANCORA={
c:T(`You again? I must have missed a bit.
Oh, look. My favourite stain is back.
I told you I’d remember you.
Twice in one day. People will talk.
You really don’t learn. I love that about you.
Back for the other half?`),
a:T(`It’s you! It’s you! Round two!
You came back! Nobody ever comes back!
I was hoping it was you! Same game?
My little squishy friend! Hello again!`),
g:T(`I’m sure I flattened this bump yesterday.
Didn’t I tread on something here before?
That same squeak again. How curious.
This lump does get about.`),
s:T(`Again? You’re not even trying now.
I’ve lost count. No, I haven’t. I’m keeping count.
We’ve got to stop meeting like this. No, we don’t.
Do you do this just to see me?`)};
/* quando la si saluta per strada: prima risponde al saluto, poi attacca discorso */
export const POI={c:T(`Still here? Then make yourself useful. Hold my patience.
That’s two hellos. Don’t make it a habit.
What? Have I got something on my boot? Besides people?`),
a:T(`Did you see the kite this morning? It went that way! No, that way!
Guess what I’m doing later! Guess! It’s nothing! Come along!
You’ve got wind in your hair! I’ve got wind in everything!`),
g:T(`Safe travels, dear. And watch the grass, it’s slippery.
If you’re hungry, there’s always soup. There’s far too much soup.
The village feels safer with you about.`)};
const hash=k=>{let h=2166136261;for(const c of k)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
/* un mazzetto a testa: chi viene dopo prende da dove ha smesso chi viene prima, così due vicine di casa non dicono le stesse cose */
const fetta=(k,L,n)=>{const h=hash(k),p=[1,5,7,11,13][h%5],q=L.length%p?p:1,a=(h>>>5)%L.length;return[...new Set(Array.from({length:Math.min(n,L.length)},(_,i)=>L[(a+i*q)%L.length]))]};
export const diPiede=k=>k=='bro'?PIEDE.s:fetta(k,PIEDE[natura(k)],natura(k)=='c'?9:7),diSeduta=k=>k=='bro'?SEDUTA.s:fetta(k+'q',SEDUTA[natura(k)],4),diAncora=k=>k=='bro'?ANCORA.s:fetta(k,ANCORA[natura(k)],1),diPoi=k=>k=='bro'?[]:fetta(k,POI[natura(k)],1);
/* quello che si è sentito da poco non si ripete, nemmeno riaprendo il gioco */
const CH='wl_dette';let sentite=[];try{sentite=JSON.parse(localStorage.getItem(CH)||'[]')}catch{}
export const sentita=t=>{sentite=sentite.filter(q=>q!=t);sentite.push(t);if(sentite.length>160)sentite.splice(0,sentite.length-160);try{localStorage.setItem(CH,JSON.stringify(sentite))}catch{}};
/** la meno sentita di una lista, a caso fra le più fresche */
export const fresca=L=>{L=L.filter(Boolean);if(L.length<2)return L[0];const q=L.map(t=>[sentite.lastIndexOf(t),Math.random(),t]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const n=q.filter(r=>r[0]<0).length;return q[Math.random()*Math.max(1,Math.min(n||2,q.length))|0][2]};

/* seduta, ogni movimento ha la sua frase: prima quella di chi è cattivo o ci gioca, poi quella di chi non sa che ci sei */
const MANIERA={
metronomo:[['Tick, tock. Lean left, lean right. You’re the clock now.'],['Side to side. It’s good for the back.']],
rimbalzi:[['Bounce, bounce! You’ve got more spring than the bench.'],['Ooh, these planks give a little! Up, and down!']],
tonfo:[['Wait for it. Up. And down.','I’ll sit down again. The first one was only practice.'],['Oof. I didn’t mean to sit down that hard.']],
accavalla:[['Legs crossed. Now all my weight’s on one side. Yours.'],['There. Legs crossed, like a lady.']],
allungata:[['I’ll just stretch my legs out. Don’t get up.'],['My feet have earned this. Stretch out, you two.']],
altalena:[['Swinging my feet. Can you feel each swing?'],['My feet still swing like when I was six.']],
remi:[['Row, row. We’re not going anywhere, you and I.'],['Forward, and back. My grandfather rowed like this.']],
gomiti:[['Elbows on my knees. I can think better like this. Can you?'],['Let me lean on my knees for a moment.']],
batteria:[['A little drumming on my knees. You keep the beat down there.'],['Now that tune’s stuck in my fingers.']],
schienale:[['Leaning back. That’s the comfortable part. For one of us.'],['Ah. A proper backrest. Whoever built this knew people.']],
sghemba:[['I’ll turn round a bit. I like the view from this side.'],['If I sit sideways, I can see the path.']],
scivola:[['Shuffle left. Shuffle right. Now, where were you hiding?'],['I’ll slide along. The sun’s moved.']],
sbadiglio:[['A big stretch. And down again. Did I wake you?'],['Oh, excuse me. What a yawn.']],
conta:[['One. Two. Three. I’m counting how often you squeak.'],['One, two, three. Three planks creak. The fourth one doesn’t.']],
tacchi:[['Hear my heels? They’re tapping for you next.'],['Tap, tap. There’s still mud on these.']],
regina:[['Every queen needs a throne. Say thank you.'],['Good evening, good evening! I feel like a queen up here.']],
ascolta:[['Shh. I thought I heard an opinion. No. Nothing.'],['Did something just squeak? I’ll have a look. No? How odd.']],
giostra:[['Round and round. Let me know when you’re dizzy.'],['Round we go. It loosens the hips.']],
galoppo:[['Giddy up! You’re a terrible horse, but you’re trying.'],['Clip, clop, clip, clop! Look at me, at my age!']],
gambesu:[['Feet off the ground. So all of me is on the bench. All of it.'],['Up with the feet! There’s an ant.']]};
export const diManiera=(k,n)=>{const q=MANIERA[n],c=natura(k);return q?q[c=='g'?1:c=='a'?(k.length+n.length)%2:0]:[]};
