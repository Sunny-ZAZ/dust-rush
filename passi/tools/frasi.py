# ATTENZIONE: solo la prima base storica. Le frasi vere sono in src/frasi.json: non rilanciare, si perderebbero le aggiunte
# battute personali: chi | h saluto, p prima, m mentre, d dopo, s presa su, g in mano, r rimesso giu', q dopo essersi seduta
import json
T='''
aera
p|Lie down, little brother. Doorbell inspection.|Alarm clock practice. You're the clock.|I bet my snack you squeak this time.|Close your eyes. No? Even better.
m|Snooze! Five more minutes!|Beep. Beep. Why won't you turn off?|You make the best noise, honestly.|Is this what being taller feels like? Oh wait. I always was.
d|And up he pops! Like toast!|Ten out of ten. Mom can never know.|You have a sock pattern on your face. No, wait. It's shoe.|Okay, my turn to feel guilty. Done!
s|Gotcha! Finders keepers!|Come here, you flea.|Up, up, up! Don't look down!
g|If you wiggle I'll tell everyone about the bunny pajamas.|You weigh less than my homework.|Say hello to the ceiling lamp!
r|Landing! Please remain seated.|Back to the carpet, astronaut.|There. Don't tell Mom about the height.
madre
p|Hold still, sweetheart. Just like when I tied your shoes.|I can't believe I'm doing this. Only gently, all right?|One little press, and then you help me with the dishes.|If your grandmother could see us now.
m|Is that all right? Tell me if it isn't.|You were always my little doormat of a boy. The nicest one.|There, there. Like tucking in a blanket.|Goodness, you're bouncier than the sofa.
d|All in one piece? Let me look at you.|Not a crease on you. I wish shirts did that.|Now go and drink some water.|You still have crumbs on you. From where, I wonder.
s|Come up to Mom.|Careful, careful. I've got you.|Up you come. Mind my earrings.
g|I used to carry you just like this. You were bigger, though.|You could do with a haircut.|Look at those tiny shoes! I bought those!
r|Down you go. No running on the stairs.|There. And stay away from the washing machine.|Off you go, my love.
kaya
p|Okay. You're the dough. Doughs don't talk.|I've done this with bread a thousand times. Trust me?|Warm shoes, straight from the bakery!|Tell me if I'm heavy. Actually, don't.
m|Slowly, slowly. That's how you get it fluffy.|Knead, knead, and rest.|You're rising already, I can feel it!|I should put you in the oven window. You'd sell.
d|Soft as a bun! Look at you!|Perfect. Golden brown and full of air.|Did I press too long? I always press too long.|Here, there's flour on you now. Sorry. Kind of.
s|Come here, little bun.|Two fingers. Same as picking a raisin.|Up we go, before the pigeons see you.
g|You smell like the street. And a bit like cinnamon.|I could hide you in a croissant. Nobody would ever know.|Hold on, I'm going to blow the flour off you.
r|There. Fresh out of the oven.|Down you go, easy, easy.|Come by later. I'll save you a crumb. For you it's a cake.
mirel
p|Don't crease the leather.|One rule. No squealing. It ruins the moment.|You may consider this a fitting.|Stand straight. Well. Lie straight.
m|Hm. The heel sits well.|These shoes cost more than your room. Be honored.|You're wrinkling. Stop wrinkling.|Quiet. I'm thinking about shoes.
d|Approved. You may get up.|Not a mark on the sole. Good. I was worried about the sole.|You look flatter. It suits you.|If anyone asks, I slipped.
s|Don't move. You're lint until I say otherwise.|Come up. I refuse to talk to the floor.|Two fingers. It's more than most people get.
g|Turn around. Who chose that jacket?|You would make an acceptable brooch.|Hm. From up close you're almost elegant.
r|There. Try not to get swept up.|Down. Walk like you mean it.|We never did this.
juno
p|Warm up done! You're my trampoline!|Three hops. Count with me!|Ready? Set? Squish!|Coach says always use the whole foot!
m|One! Two! And three!|Bouncy! You're so bouncy!|Feel that? That's balance training!|Come on, push back! Harder than that!
d|New record! You bounced back in one second!|High five! Well. Tiny finger five.|You should be in the Olympics. As equipment.|Again tomorrow? I'm booking you for tomorrow.
s|Gotcha! Slam dunk! Joking, joking!|Up! Two fingers, zero sweat!|Climb aboard, champion!
g|Pull ups! Come on, on my thumb! One!|You're lighter than a ping pong ball.|And the crowd goes wild!
r|Perfect landing! The judges love it!|Down! And now ten laps around my shoe!|Touchdown!
sena
p|I'll be very quiet. You won't even hear me.|Um. Is here okay? Or a bit to the left?|Think of a cloud. A cloud with laces.|I've never done this. Please don't laugh.
m|You're warm. Like a stone in the sun.|I'm counting to five. In my head.|I could draw this. Just the shadow.|Breathe out. I'm breathing too.
d|Oh, you're smiling. I was so scared you wouldn't be.|You left a tiny print. It's pretty.|Was that all right? You can tell me the truth.|I'll remember that sound.
s|Don't be afraid. I hold pencils very gently.|Come up here. I want to see your face.|Slowly. There.
g|Your nose is two pixels wide.|Hold that pose. Please. Just one second.|You have a very good shadow.
r|Back to the ground. I checked it for ants.|Here you are. Careful, the tiles are cold.|Bye. I'll draw you taller.
tilde
p|Experiment four hundred and seven. Subject is smiling. Interesting.|I calculated the pressure. It's fine. Probably.|Please rate the squish from one to ten.|For science! And also a bit for fun!
m|Compression, sixty percent. Mood, still excellent.|Fascinating! You spread out like a drop of honey!|Wait, I need to balance. Balancing is part of the test!|Is it dark down there? Write that down. Oh, you can't.
d|He's elastic! I knew it! He's completely elastic!|You popped back in zero point eight seconds!|I forgot to press start on the timer. We have to do it again.|You broke at least three laws of physics. Well done.
s|Sample collected!|Hold still, I'm measuring. You're one and a half thumbs.|Please don't sneeze. Neither of us will sneeze.
g|If I drop you, do you glide? I won't drop you. But do you?|Let me weigh you. Hm. One grape.|Under the lamp you have a rainbow around your head!
r|Sample returned in good condition.|Down you go. Thank you for your service.|Tell gravity I said hello.
bea
p|Hello, crumb. Miss me?|Watch closely. This is how a winner does it.|Smile, crumb. I'm in a good mood.|You're standing on my spot. Pity.
m|And the winner is... my left shoe.|You talk a lot for something so flat.|Say it. Say Bea is the best.|Oh no, is there something under my shoe? How sad.
d|Still in one piece? You're good at losing.|Get up, crumb. I need an audience.|Fine. You didn't cry. One point for you.|That was almost fun. Don't tell anyone.
s|Look at that. Lost property.|Come here. I'm putting you on my trophy shelf.|Up. And no wriggling, it's embarrassing.
g|I could trade you for a coffee. A small one.|Dance, crumb. You're on my stage.|You're trembling. Good. No, wait. Are you cold?
r|There. Go tell everyone Bea was generous.|Off you go. Shoo.|I'm bored. You're free.
rox
p|Sound check, little man. You're the drum.|This boot has been on four stages. Now you.|One, two. One, two, three, four!|Loud or louder? Trick question.
m|Boom. Tap. Boom boom. Tap.|Nice low end on you!|Stay flat, I've got a solo coming.|You're right on the beat!
d|What a gig! You were great under there!|You're officially in the band. On the floor.|Rock and roll, you're alive!|My boots needed that. Me too.
s|Hey, a guitar pick! Oh. It's you.|Come up here, roadie.|Up! Best seats in the house!
g|Scream for me! That's it? That's your scream?|You'd make a great keychain on my guitar case.|Hang on, headbanging. Hold tight!
r|Mic drop. Gently.|Back to the pit with you.|Show's over. Go home, tiny.
iris
p|I'll go slowly. I step around snails for a living.|Lie on the moss side. It's softer.|You're braver than most of my hikers.|Boots off the path, I always say. Well. Not today.
m|Easy now. Like pressing a leaf in a book.|Hear that? The whole forest went quiet.|You bend like young grass. That's a good thing.|Still with me down there?
d|And up again. Grass always gets up again.|There's some pine on you. It suits you.|Good lad. Have a sip of water.|I've seen beetles make more fuss.
s|Come here, little beetle.|Hands steady. I've carried baby birds.|Up. You'll see the ridge from here.
g|Don't worry. I never drop the small ones.|See that peak? You could be up there by next year.|You'd get lost behind a mushroom.
r|Back to the path. Follow the red marks.|There. Watch out for the ants, they're organized.|Down you go. Mind the roots.
lena
p|Would you like the soft sole or the soft sole?|Walking test, pair number three!|My cat does this to me every morning.|I'm on my tiptoes, see? Tiptoes!
m|Oh, this pair is comfy. Is it comfy for you?|Mmm. Good support in the middle. That's you.|A little to the left. There. Purr.|The label says all terrain. You're terrain!
d|Sold! I'm buying these!|You get a discount for this. Fifty percent.|My cat would adore you. That's why you never visit.|You're all rumpled! Come, let me smooth you out.
s|Pss, pss, pss. Come here!|Gently, like a kitten. By the jacket.|Oh, you're so light!
g|I have a doll house at home. I'm just saying.|You'd fit in a shoebox. With breathing holes!|Look at your little shoes! What size is that?
r|Down you go, four paws. Two paws.|There. And land on your feet, always.|Shoo, little one! Come back for the sales!
elda
p|My knees aren't what they were. So, nice and slow.|I once stepped on your great grandfather. Lovely man.|Hold my cane. Oh. Never mind.|Stay there, dear. I'm not very fast.
m|Ahh. Better than my old rug.|In my day you had to ask for this in writing.|You're a comfortable boy.|Did you say something, dear? I hear so badly down there.
d|Up, up. Young bones are made of rubber.|You looked just like him. Flat and happy.|There's a biscuit in my bag. For you, a table.|That did my back some good.
s|Come up, dear. I need my glasses to see you.|My hands shake a little. Think of it as a ride.|Upsy daisy!
g|You have the family nose. What's left of it.|I kept a button smaller than you for fifty years.|Eat something! You're so thin I can see the garden behind you.
r|There, there. Back to the floor.|Down. And wear a scarf.|Go play, dear.
prof
p|Lesson one. Weight is a matter of perspective.|I shall mark you. With my shoe.|Do lie still. Think of the exam.|Consider this fieldwork.
m|Note how the subject remains cheerful.|Pressure equals force over area. You're the area.|Silence in the front row, please.|Excellent. This will be on the test.
d|Passed. Barely. But passed.|You may rise. The rest is chapter twelve.|A fine footnote you make.|Any questions? No? Remarkable.
s|Ah. A footnote that walks.|Come up. I dislike shouting at the floor.|Allow me. I handle old maps this way.
g|You are smaller than my handwriting. And clearer.|I once lost a student in a book. I won't lose two.|Stand on my watch. You're exactly four minutes tall.
r|Class dismissed.|Down. And mind the corridor at eleven.|Return to your seat. If you can reach it.
theo
s|Easy, little man. Mechanic's hands.|Hold on to my thumb.|Up you go. I lift engines, you're no trouble.
g|You could fix my carburetor from the inside.|From here you can see the whole street, right?|I'd build you a car out of a matchbox.
r|There. Clean floor, I checked.|Parked. Handbrake on.|Take care down there. Honk if you need me.
bruno
s|Come aboard, sailor.|These hands have held rougher seas than you.|Up. Watch the beard.
g|I put ships in bottles, you know. Don't worry. Just ships.|Smell that? The wind turns tonight.|You'd make a fine captain for a paper boat.
r|Land ahoy. Off you get.|There. Steady legs, sailor.|Mind the gulls. They have no manners.
gent
h|Oh! Hello down there. Are you lost?|Goodness, you're tiny! And so polite!|Don't worry. I'll stand perfectly still.
p|Are you really sure? Then very, very gently.|I'll take my time. Tell me when to stop.|Only because you asked so nicely.|I'm holding my bag so it doesn't fall on you.
m|Is this too much? No? Okay.|I'm almost floating, I promise.|You're doing great down there.|I feel so bad! You're laughing? You're laughing!
d|There you are! Oh, thank goodness.|Let me see. Arms, legs, smile. All there.|You're the sweetest doormat I ever met.|I'll walk on tiptoes for the rest of the day.
s|May I? I'll use the soft part of my fingers.|Come up, I'll keep you warm.|Close your eyes if you're scared of heights.
g|Look, that's the sea! Can you see it from here?|Your heart is beating so fast. It's okay.|I'll be your balcony for a minute.
r|Back home, safe and sound.|There. Mind the step. Any step.|It was lovely to meet you!
q|I sat on you? I sat ON you? I'm so sorry!|Here, take the good half of the bench.
prem
h|Where are your parents? Where is your helmet?|Oh dear. Have you eaten today?|Stay right there. Don't move. I'm a nurse.
p|First, stretch. We don't want any cramps.|Ten seconds. I'm timing it. Not one more.|Deep breath in. And out.|I disinfected the shoe. You're welcome.
m|Pulse? Good. Color? Good.|Does it hurt anywhere? Point with your nose.|Seven, eight. Almost there.|Keep breathing, sweetie. That's it.
d|Follow my finger. Good. No concussion.|You need a plaster. A very, very small plaster.|Drink water. Two drops will do.|I want you in bed by nine.
s|Support the head, always support the head.|Up. I've got a firm grip, don't you worry.|Arms in, please.
g|Say ah. I can't see a thing, but say ah.|You're a bit pale. Or a bit far away.|I should knit you something.
r|And down. Sit for a minute first.|No jumping for an hour, promise me.|There. Call me if you grow. Or shrink.
q|Oh no. Did I sit on a patient?|Up, up, let me check that spine.
buffa
h|No way! No WAY! Do you come with batteries?|Hi! I'm normal sized! What's your excuse?|I knew it! I always said someone lives down there!
p|Ladies and gentlemen, the amazing flat man!|Drum roll, please! Brrrrr!|I'm wearing my clown shoes on the inside.|If I fall over, we never speak of this.
m|Whoa, whoa! You're slippery!|Is this a dance? This is a dance now!|Honk! Did you honk or did I?|Look, no hands! Not that I need hands!
d|Ta da! He lives!|Flat, then round, then flat again. What a talent!|Thank you, thank you, we're here all week!|I laughed so hard I nearly stepped on you again.
s|Is this a claw machine? I won! I finally won!|Pop! Out of the grass like a carrot!|Beep, beep, beep. Crane operator at work.
g|And now, the flying trapeze!|You're my new earring. What do you think?|Quick, look like a grape. Somebody's coming!
r|Unloading! Beep, beep, beep!|And the crane goes down.|Free to a good home!
q|This bench giggles! Best bench ever!|I thought I'd sat on my phone. You're nicer.
sbad
h|Huh? Did someone say something? Oh!|Sorry, I was miles away. Were you always there?|Hang on, let me just finish this message. Oh wow. Hi.
p|Okay, where were you again? Left? Oh, there.|Sure! Wait. What did I agree to?|Give me a second, my shoelace is, oh well.|I'm late already, so why not.
m|Did I leave the oven on?|Oh! That's you! I thought it was gum.|Hm, what was I doing? Right. Standing on you.|One sec, somebody's calling. No, it's nothing.
d|Sorry, were you still under there?|Did we finish? I lost count at one.|You look different. Did you change your hair?|Oops. I think I walked off with your shoelace.
s|Is this mine? No, it's a person. Come up!|Hold on, let me put my keys down. Or was it you?|Wait, wrong pocket. Come here.
g|I nearly put you in my bag. By habit.|Remind me where I picked you up?|You're not my earphone. My earphone is quieter.
r|There. Or was it over there?|Bye! What was your name? Never mind, bye!|Down. I hope this is the right street.
q|Wasn't there a cushion here? Oh. It was you.|So that's what was talking.
alte
h|Is it speaking to me? How quaint.|Kindly do not breathe on my shoes.|I suppose one of us has to look down. It's me.
p|Very well. Try to be worthy of the sole.|I don't usually do this for free.|Lie down. No, neater than that.|Consider it a favor. Mine to you.
m|Mm. The pavement was softer.|Do stop squeaking. It's not opera.|I've stood on nicer carpets.|You may thank me when I'm done.
d|Adequate. Barely.|Now I must have these cleaned.|You may tell your friends. All of them. Both of them.|Don't look so pleased. It lowers the tone.
s|I'm picking you up as one picks up a hair.|Up. At arm's length, if you please.|Do not touch the bracelet.
g|Fascinating. It has eyebrows.|I've seen bigger pearls.|You'd look nice under a glass dome.
r|Back to the floor. Your natural habitat.|Dismissed.|I shall need a napkin.
q|This bench has a bump. Oh. It has a name.|I have sat on velvet, you know. You're no velvet.
prep
h|Well, well. What have we here? A snack?|You're in my way, bug.|Oh, this is going to be a good day.
p|Say please, doormat.|I was hoping you'd ask. I really was.|Look up. That's called a shoe.|Any last words? Make them short, like you.
m|Oops. Was that you? What a pity.|I can stay here all day. I brought snacks.|Who's the boss? Can't hear you!|Wipe, wipe. Best doormat in town.
d|Get up. I'm not finished laughing.|Still smiling? Ugh. Annoying.|Not bad, bug. You're tougher than chewing gum.|Next time, bring a red carpet.
s|Come here, bug. Nowhere to run.|Hah! Got you by the collar!|Look who's flying now!
g|Swing, swing. Say you're sorry! For what? Anything!|I'm thinking of a name for you. Crumbs? Speck?|Ooh, feisty! Kick all you like!
r|Boring. Off you go.|Run along, bug. I'll count to ten.|Fine. You win. This time.
q|Best seat in town. It even complains.|Did I squash you? Good. I mean, oh no.
curi
h|Wow. Okay. How do your lungs work at that size?|Don't move! I want to count your fingers.|Are there more of you? Like, a whole village?
p|I've always wondered how this feels. For both.|Tell me everything. Start with the temperature.|Toe first, then we'll see.|Wait, does it work with thick soles? Let's find out.
m|Can you hear my steps from inside?|It tickles! Why does it tickle?|What does it smell like down there? No, don't tell me.|If I shift my weight here, what happens? Oh!
d|You came back like a sponge!|So? Questions, answers, a full report, please!|Amazing. I have so many more questions.|I'm telling my sister. She'll never believe me.
s|Can I look at you properly? Up close?|Oh, you've got tiny buttons that really close!|Come up, I want to hear your voice.
g|Do you see the pores on my thumb? Is it scary?|Say something! It's like a mosquito with good grammar.|What do you eat? One rice? A whole one?
r|Back to your world. Send me a postcard.|There. Do ants say hello to you?|Thanks! This beats the museum.
q|The cushion moved. Cushions don't move. Hello!|Wait, how did that feel? Out of ten?
sere
h|Hey, little one. No rush.|Ah. It's that kind of day. Nice.|Sit if you like. The sun's good here.
p|Breathe. I'll come down with the breath.|Like the tide. In, and out.|No hurry at all.|Feet on the ground. Well. On you.
m|Mmm. Listen to that quiet.|Heavy as a cloud.|Let the day go by.|I could fall asleep standing here.
d|And the tide goes out.|Look at you. All relaxed.|Good. Now we both feel better.|Nothing like a slow afternoon.
s|Up, slowly, like a bubble.|Come and see the view.|Rest there. I'm not going anywhere.
g|Feel that breeze? It's better up here.|You could nap in my palm, you know.|Everything's small from somewhere.
r|Down, like a leaf.|There. The ground missed you.|Go slowly, little one.
q|Ahh. Oh. Sorry, friend, I didn't see you.|This bench has a heartbeat. Lovely.
aera
b|I love this song! I love this floor!|Is it me or is the dance floor squeaking?|Watch this spin!
n|You were under there the whole time? That's the best thing ever!
kaya
b|I dance like I knead! With everything!|This floor has give. Like good bread!
mirel
b|Nobody else here can count to four.|Mm. Soft spot. Perfect for turning.
n|I would apologise, but you did hold the beat.|So that was you. You have good suspension.
juno
b|Jump! Everybody jump!|Best floor ever! It bounces back!|One more! And one more!
n|Wait. The bouncy floor was YOU?|You let me jump on you for a whole chorus?
sena
b|I'm dancing. I'm really dancing!|Oh, this tile is softer than the others.
tilde
b|The rhythm is one hundred and twenty four per minute!|Interesting. This tile has suspension!|I'm doing the wave! Which wave? All of them!
n|I have to write this down. The tile was a person.
bea
b|Clear the floor, crumbs!|Look at my feet! No, really, look!|I own this tile.
n|So the squeaking was you. I thought it was the song.|Four times? I did that four times? Ha!
rox
b|Louder! I can still hear my thoughts!|Stomp with me, Porto Vento!
lena
b|These are my new dancing shoes! They grip so well!|Left, right, little hop!|Somebody left a cushion here! How thoughtful!
n|The cushion had a name! Oh no! Oh, I'm so sorry!
gent
b|Sorry! Excuse me! Oh, I love dancing!|Such a kind floor!
prem
b|Remember to drink water, everyone!|Bend the knees! Always the knees!
buffa
b|Behold! The angry penguin!|I call this one the runaway shopping cart!
sbad
b|Wait, is this still the same song?|Where did my friends go? Oh well!
alte
b|One does not sweat. One glistens.|Finally, a floor that knows its place.
prep
b|Move! This is my spot now!|Everybody look at me! Now!
curi
b|What happens if I turn on one heel? Whee!|Did the floor just say ow? Funky!
sere
b|The music dances me.|Mmm. Floating.
io
m|Mmmf! I'm fine! Totally fine!|It's cozy! In a flat kind of way!|I can see my whole life! It's very dark!|Hey! That tickles!|I regret nothing! Well, some things!|Hello? Is it still daytime out there?|I think I'm a pancake now!|You're heavier than you look! Sorry! I said nothing!|Mind the hair! Mind the hair!|Is this what a stamp feels like?
g|Whoa! Whoa! High! Very high!|Please keep two fingers! Two is the minimum!|I can see my house from here!|Easy! I had breakfast!|Not the spinning! Anything but the spinning!|Okay. This is actually amazing.|My legs! I forgot I had legs!|Don't look down. I looked down.
aera
x_sottosopra|Now you match your grades. Upside down!
madre
x_spazzola|Your hair, sweetheart. Do you even own a comb?|Hold still. There's a little tuft, right here.
kaya
mirel
x_ignora|Mm? Oh. You're still here. I was looking at the curtains.|Hold on. Something more interesting. No. Nothing.
x_trofeo|Small, green, a little loud. Would anyone wear this?
juno
x_yoyo|Yo-yo champion of the whole district!|Down! Up! Down! Your turn never comes!
sena
tilde
x_sottosopra|Fascinating. The hair obeys gravity.
bea
x_trofeo|Look, everyone! First prize! And it squeaks!|Smile, crumb. You're my new keychain.
rox
x_bandiera|Encore! Encore! Wave, tiny, wave!
iris
x_foglia|Let go of your shoulders. Leaves never worry.
lena
elda
x_spazzola|A little spit and... no, no, I'm joking, dear.
prof
x_interroga|Capital of Mongolia? Quickly. Closer. I can see you sweating.
theo
x_cinque|Up here! Boom! Careful, that's my steering hand.
bruno
x_torre|See the harbor lights? Everybody should see them once.
lui
x_torre|Up you go. Better view, safer too.
gent
prem
buffa
sbad
alte
x_ignora|I'm holding it, not greeting it. There is a difference.|How dull. Is it still wriggling?
prep
x_scossone|Any coins in there? Shake, shake! Nothing!
curi
sere
aera
x_cereali|Breakfast! Now with a prize inside!|I was going to eat these. Move over!
x_lascia|Gravity test. Three, two, bye!
x_caduto|He bounces! I knew he bounced!
x_testa|Sit. You're my hat today. Don't pull!
x_cupcake|Every cupcake needs a tiny groom on top!
x_visto|Ew! There's a brother in my food!|Nope. Not eating that. I know where you've been.
madre
x_bacetto|Come here. One little kiss on the head, and don't you complain.
x_tazza|A nice warm bath, like when you were little. It's only cocoa.
x_testa|Up you go. Now you can see what I see: dust, everywhere.
x_visto|Oh goodness! I nearly drank my own son!
kaya
x_cupcake|Fresh cream! Tell me if it needs sugar.
x_panino|The bakery special: bread, lettuce and you!
x_bacetto|Mwah! There. Baker's blessing.
x_tazza|Cocoa's ready. It's just warm, I checked twice!
x_visto|Wait! That's not a raisin!|Oh! I almost served you to table three!
mirel
x_lascia|You're out of season. Goodbye.
x_caduto|Hm. Even your falling lacks style.
x_bibita|My drink needed a garnish.
x_visto|There is a person in my lemonade. How very last year.
juno
x_panino|Sandwich time! Hold the lettuce! No, really, hold it!
x_cade|And he goes for the, whoops!
x_caduto|My bad! Butterfingers! Walk it off!
x_bibita|Cannonball! Do a cannonball!
x_testa|Best seat in the stadium! Hold on to the bangs!
x_visto|Whoa! Extra protein! Just kidding! Just kidding!
sena
x_bacetto|Close your eyes. No, I'm too shy. Okay. Now.
x_tazza|It's lukewarm. I put foam, so you can float.
x_gelato|Is it too cold? You can sit on the strawberry side.
x_testa|You can stay up there while I draw. I'll keep still.
x_visto|Oh! I forgot you were in there. I'm so sorry.
tilde
x_bibita|Buoyancy test! Will he float? Hypothesis: yes!
x_cade|My hypothesis is that I won't drop, oh no.
x_caduto|Result: he bounces three times. Three! Fascinating!
x_popcorn|Quicksand simulation, but delicious!
x_visto|Stop! Contaminated sample! I almost swallowed the data!
bea
x_lascia|Do you trust me, crumb? You shouldn't.
x_caduto|Bounce! Oh, that's going in my highlights!
x_bibita|Something's missing in here. A crumb!
x_popcorn|In you go. Movie snacks shouldn't talk.
x_visto|Ugh, my drink is looking at me!|Relax. You're not even one calorie.
rox
x_lascia|Stage dive! Nobody's catching!
x_caduto|The crowd did not catch him! Legend!
x_testa|Hang on up there. We're going to headbang. A little.
x_bibita|Backstage pool party! Population: one!
x_visto|Wait, my soda has a haircut!
iris
x_testa|Birds land there sometimes. Now you.
x_tazza|Mint and moss tea. Good for small lungs.
x_bacetto|For luck in the forest. Mwah.
x_visto|The tea has a spirit in it. Oh. It's you.
lena
x_gelato|Strawberry or chocolate? You get to sit in both!
x_cade|Look, a cat! Oh! Oh no, where did you go?
x_caduto|I dropped you! I dropped you! Are you a cat? You landed like a pancake!
x_testa|My cat sits up there too! You weigh much less!
x_bacetto|Boop! And a kiss! That's how kittens get better!
x_visto|Eek! I almost licked you! I almost licked you!
elda
x_tazza|Chamomile, dear. Feet first, that's the way.
x_bacetto|A grandmother's kiss. You can't refuse, it's the law.
x_cupcake|I made this for the parish. One little guest won't hurt.
x_visto|My glasses! Is that a boy or a biscuit?
prof
x_tazza|I was told to dip the biscuit. You're close enough.
x_panino|My lunch break. You are the subject of the sentence.
x_cade|As Newton said, oh. Exactly what he said.
x_caduto|And that, class, is gravity.
x_visto|Mister Aeron! In my lunch! That's a point off!
theo
x_testa|Penthouse floor, little man. Mind the hair gel.
x_bibita|Pool's open. I'm the lifeguard.
x_visto|Hey, there's my passenger! Drinks are on me. You're in mine.
bruno
x_testa|Up on the crow's nest, sailor.
x_tazza|Cocoa, the way we make it at sea. Careful, small waves.
x_visto|Man overboard! In my mug!
lui
x_testa|Best view in the house. Hold on.
x_bibita|Take a dip, it's a hot day!
x_visto|Whoa! Nearly had you there, buddy. Out you come.
gent
x_bacetto|Oh, you're too sweet. One tiny kiss. There!
x_tazza|You look cold. Here, warm up a little.
x_testa|Rest up there. Nobody will step on you.
x_visto|Oh dear, oh dear! Out you come!
prem
x_tazza|You're freezing! In! In the cocoa! It's only warm, I tested it!
x_bacetto|Does it hurt anywhere? Kiss. All better.
x_cupcake|Eat something! Start with your chair!
x_visto|Stop everything! He's still in there!
buffa
x_panino|Today's menu: one gentleman, medium rare! I'm joking!
x_popcorn|Dive! Dive! Mind the salty one!
x_cade|And for my next trick, whoopsie!
x_caduto|Ta-da! He fell! The crowd goes mild!
x_gelato|One scoop, two scoops, one very small customer!
x_visto|Waiter! There's a man in my food! And he's waving!
sbad
x_cade|Oh, is that my phone? Hold on, let me just, oops.
x_caduto|Something fell. Was that important?
x_bibita|Ice cube in the glass, there we... that wasn't an ice cube.
x_cereali|A spoon, some milk, and in you... wait.
x_testa|Where did I put him? Oh well. My head feels heavy.
x_visto|Why is my lunch waving at me?
alte
x_lascia|I'm finished with this.
x_caduto|The floor suits you much better.
x_bibita|Do stir the ice while you're in there.
x_visto|A bug in my glass. No. Worse. A boy.
prep
x_lascia|Oops! My hand got bored!
x_caduto|Ha! Splat! Do it again! Oh, I will!
x_panino|Lie down! You're the ham now!
x_popcorn|Find me the caramel ones! Go! Dig!
x_visto|Ugh, fine! You're not worth the chewing!
curi
x_cereali|Do you float better than the little rings? Let's see!
x_popcorn|How deep does it go? Tell me what you find!
x_cade|I wonder what happens if I open my fingers? Oh. That.
x_caduto|He bounced! Did you all see? He bounced!
x_gelato|Does it leave a tiny print if you sit? It does!
x_visto|It blinked! My snack blinked at me!
sere
x_tazza|Float a while. The foam knows what to do.
x_testa|Sit. We'll look at the clouds together.
x_bacetto|A small kiss, light as a feather.
x_visto|Ah. There you are. I nearly drank a daydream.
io
x_in_tazza|It's warm! It's actually lovely in here!|I'm swimming in cocoa! Best day ever!
x_in_bibita|Cold! Cold! Cold! And very lemony!|Why is the ice cube bigger than me?
x_in_cupcake|I'm waist-deep in cream! I'm not complaining!
x_in_gelato|My legs are frozen! My legs are strawberry!
x_in_popcorn|I'm sinking! It's buttery! Send help!
x_in_cereali|I've got a life ring! It's made of honey!
x_in_panino|I'm on a tomato. Why am I on a tomato? Wait. Not the bun!
x_in_testa|I can see everything! I'm the king of the hair!
x_in_bacetto|Whoa. That was like being kissed by a pillow!
x_in_cade|I'm okay! Mostly! The floor broke my fall!|Ow. Nice floor. Very flat.
'''
R={};k=None
for l in T.strip().split('\n'):
    if '|' not in l:k=l.strip();R.setdefault(k,{});continue
    a=l.split('|');R[k][a[0]]=[x.strip() for x in a[1:]]
json.dump(R,open('src/frasi.json','w'),ensure_ascii=False,separators=(',',':'))
L=[x for v in R.values() for w in v.values() for x in w];print(len(L),sum(map(len,L)),{k:sum(map(len,v.values())) for k,v in R.items()})
