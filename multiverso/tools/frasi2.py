# frasi del livello 75: a apertura dura, e mentre preme, poi una per dispetto e la chiusura
import json
N='schicchera aeroplano bicchiere scotch libro spruzzo rigore'.split()
T='''
aera
a|Lie down. I've had a bad day and you have a face.|Good news, you're useful today. Bad news, as a carpet.|I practiced on a tomato. The tomato put up a fight.|Don't bother running. You run like you dance.
e|Is that all of you? I keep paying for more brother.|You're not hurt, you're just finally interesting.|Shh, the shoe is talking. It says you're boring.|I've felt bigger bumps from a sock.
x|Ready for takeoff? You don't get a helmet.|All aboard Loser Airlines. We don't do landings.|Look, I caught one! It's ugly. I'm keeping the glass.|Tape fixes everything. Except your personality.|Finally, you and a book. First time for everything.|Bad brother! Bad! Off the floor!|Penalty for Aera! The ball looks nervous!
q_|And that's why I'm the favorite.|Mom! He's broken! Can we get a better one?
madre
a|Come here, dear. Mother has had it up to here with you.|I've asked you nicely for eighteen years. Lie down.|I love you, darling. Hold that thought, it won't be for long.|Your room is a disgrace. So are you. Flat, please.
e|I've ironed shirts with more backbone.|Stand up straight, dear. Oh, you can't. What a pity.|I made you. I can also fold you.|This is the most helpful you've ever been in this house.
x|Out of my kitchen, little crumb!|You wanted to leave the nest. Here, let Mother help.|Under the glass, like every other pest in this house.|I told you to sit still. Now you will.|Homework time, dear. You're the bookmark.|Shoo! Shoo! Not on my clean floor!|I played in school, dear. I never told you. I was brutal.
q_|There. Now wash your hands for dinner.|Don't look at me like that. You'll thank me one day. Not today.
kaya
a|You're cute. It won't save you.|I made room for you. Right here, underneath.|Smile for me. Good. Remember that feeling.
e|I like you best like this. Quiet and thin.|Aw, did you think I was the nice one?|You said you'd do anything for me. This is anything.
x|I blow kisses too. But this is funnier.|Fly to me! No, the other way. Into the wall.|Look at you in there. Like a snack I don't want.|Don't get attached. Oh. You did.|Our story, chapter one. You're the full stop.|You looked too happy. I'm watering that down.|Let's see how far my heart can throw you. With my foot.
q_|Still love me? Good. Stupid, but good.|You're my favorite mistake to drop.
mirel
a|I've read your file. It was short, like you.|Lie down. I'd like to be disappointed from above.|I expected nothing, and you're already below that.
e|You're a typo. I'm correcting it.|I've met dust with better posture.|Your opinion has been noted, and stepped on.
x|A small push for a small mind.|Physics will now fail you, like everyone else did.|Specimen one. Common, loud, and worthless.|Filed. Under tape. Under nothing else.|A heavy read, for a light head.|Cats learn after two sprays. Let's see how you compare.|I don't enjoy sports. I enjoy this.
q_|I'd give it a three. You, a zero.|Predictable. Pathetic, but predictable.
juno
a|Hey, tiny! Wanna play a game where only I have fun?|Warm-up's over! You're the exercise!|Three, two, one, flat! Oops, I skipped the fun part. Nah!
e|You crunch like my breakfast!|Cry to the beat! Come on, don't be shy!|You're the worst trampoline I've ever loved!
x|Boing! Bye-bye, baby bug!|First class ticket to the wall! Woohoo!|You're a snow globe! Let's make it snow!|Stickers! I love stickers! You're an ugly one!|Story time! The end! Ha!|Water fight! You have no water! I win!|And Juno shoots! And the ball is crying!
q_|Again! Again! Okay, you get no vote!|Best toy ever! Zero stars for attitude!
sena
a|I'm shy, so I'll say it quietly. You're nothing.|I wrote a poem about you. It's one word. Ow.|I'm sorry. I practiced that in the mirror. I still don't mean it.
e|You're so quiet now. I finally like you.|I used to be scared of people. You're not people.|I thought I'd feel bad. I'm checking. No.
x|I never push anyone. You don't count, though.|I folded it myself. I folded it badly. For you.|I feel safer with you in there. And it's fun.|I press flowers this way. You're more of a weed.|This one has nine hundred pages. I chose it with care.|The label says it works on pests.|I was always picked last. Not today.
q_|That was mean of me. I'd like to do it again.|Please don't tell anyone. Nobody would listen anyway.
tilde
a|Oh look, a volunteer! You didn't volunteer? Too bad!|I lost my keys and my patience. Guess which one you get.|Hold still, I'm clumsy. And a little evil.
e|Oops! Oops again! Oops on purpose!|I'd lift my foot, but I forgot how.|You're flatter than my last cake, and I hated that cake.
x|I just wanted to point at you. Very, very fast.|I never read the safety card. There isn't one!|It's a tiny zoo! And it only has the ugly animal!|I taped over your feelings. Saved some time.|Whoops, butterfingers! I have such strong fingers, actually.|Your face needed a rinse. All of it.|I always miss the ball. Lucky me, you're not moving.
q_|Was that too much? Don't answer. I can't hear you.|I'd help, but I'm laughing.
bea
a|You're breathing my air. Lie down and pay for it.|I don't bully people. You need to be people first.|Kneel. Oh, you are standing? How sad.
e|My shoes cost more than your whole future.|Beg louder. I'm recording it for nobody.|You're the lowest thing in this town. I just made it official.
x|Get out of my sight. Let me help.|I'm sending you away. Nobody will write back.|I'd put you on a shelf, but I have taste.|Stay. Good boy. Not that you have a choice.|They say read more. I say drop more.|Ew. You were starting to smell like hope.|Trash goes in the corner. Top corner.
q_|Pathetic. Next time, bring someone who matters.|I've already forgotten your name. I never asked.
rox
a|You picked the wrong shoes to cry at.|Shut up and be the floor.|I don't do warm-ups. I do damage.
e|Hear that? That's the sound of nobody caring.|You fold faster than a cheap guitar stand.|I've kicked amps with more guts.
x|Stage dive! No crowd!|Fly, trash, fly! Crash, trash, crash!|Solo act. Under glass. Zero tickets sold.|Duct tape's for things worth fixing. You get the cheap one.|Heavy metal? No. Heavy paper.|That's for the front row. You looked thirsty.|Top corner, loser. Don't blink.
q_|Encore? You don't get a say.|Worst opening act I ever wrecked.
iris
a|I water my plants with kindness. You're not a plant.|Every garden has a slug. Hello, slug.|Close your eyes and think of spring. You won't see it from there.
e|You'd make good compost. That's a compliment. Nearly.|Weeds grow back. Let's test you.|The worms are more polite about this.
x|Go on, little seed. Land somewhere awful.|The wind is lovely today. Shame about you.|A greenhouse for one sad little weed.|I'm just supporting the stem. And the rest of you. Tightly.|This is how we dry the petals. You're no petal.|Soap and water. It works on every pest.|I move snails like this. More gently, though.
q_|How peaceful. You should be quiet more often.|Nature is cruel, and today I'm nature.
lena
a|I was going to be nice. Then you opened your mouth.|Say cheese! Now say sorry! Now say nothing!|This will look awful on you. Perfect.
e|I've got your best side now. The thin one.|Nobody's going to save you. I asked. They laughed.|You're going straight into my blooper reel.
x|Action shot! Three, two, flick!|One way trip! No refunds! No survivors! Kidding. Maybe.|Framed! Finally, somebody put you behind glass!|Stuck in my scrapbook. On the page I skip.|Book drop, take one! Look scared! Perfect!|A little mist for the photo. And for spite.|Hold that pose! It's going to be your last one standing!
q_|Cut! Terrible acting, great crying.|That's a keeper. You're not, but that is.
elda
a|In my day we swept up your kind before breakfast.|My knees hurt, dear. Yours are about to.|I've buried better manners than yours in the garden.
e|Stop squeaking. I've oiled hinges with more dignity.|I'm old, not kind. People mix those up.|I have a rug older than you. It complains less.
x|I flicked crumbs for seventy years. I never miss.|I folded planes before your mother was born. They all crashed.|Spiders go under the glass. The ugly ones stay there.|There. You won't be running through my flowers now.|The big cookbook, dear. You're page one.|I do this to the cat. I like the cat.|I have a new hip, dear. Let's try it out.
q_|Lovely. I'll sleep like a baby tonight.|Don't sulk. It makes you look even smaller.
prof
a|You failed. Let's discuss it from above.|Today's lesson is pressure. You are the example.|I grade on a curve. You're about to be one.
e|Wrong answer. Wrong student. Wrong life.|Class, observe. Nothing of value is being lost.|I've erased better work than you without looking.
x|Force equals mass times I don't care.|A lesson in lift, drag, and disappointment.|Please do not tap the glass. That's my job.|I'm attaching you to my complaint.|Here's your reading. All of it. At once.|Wake up. My lecture has started.|Calculate the angle. Too slow. I'll show you.
q_|See me after class. If you can find your legs.|Zero. And I was being generous.
gent
a|I'm really a very kind person. Lie down anyway.|I don't want to do this. That's a lie. I do.|You look so fragile. How tempting.
e|Oh, you poor little thing. Anyway.|I'd stop if you asked nicely. You did? I lied.|I'm being gentle. This is what gentle feels like, from me.
x|Just a little tap. My little is different from yours.|Have a safe flight! I didn't check anything.|It's for your own good. And for my own fun.|I'm tucking you in. Permanently.|Sorry! Sorry! It slipped! Twice, if you're lucky!|Just some fresh water, sweetie. In the face.|I've never kicked anyone. You're very lucky to be first.
q_|Are you all right? I'm only asking to be polite.|I feel awful. No, wait. I feel great.
prem
a|I packed a bandage for you. I'm leaving it in the bag.|I care about you so much. Just not this minute.|Come here, sweetie. It's going to hurt you more than me.
e|Breathe, sweetie. Through the thin part.|I'd call a doctor, but you look so well pressed.|Who's my brave little doormat? You are!
x|Off you go, sweetie! Wear a scarf!|I'd hold your hand, but you're flying.|No germs can reach you now. No friends either.|There, all safe. You can't fall if you can't move.|Bedtime story, sweetie. It's a heavy one.|Bath time! Close your eyes! Too late!|I'm helping you exercise. I'm very supportive.
q_|All better! For me, I mean.|I'll worry about you later. Maybe Thursday.
buffa
a|Knock knock. Who's there? My shoe. End of joke.|What's small and sad? Don't look around, it's you.|I need a punchline. Come here, lie down.
e|I'd make a joke about you, but someone already made you.|You're a flat joke. Get it? I'll press it again.|Don't cry, laugh! Okay, I'll laugh. You cry.
x|Why did the bug cross the room? I flicked it!|In case of emergency, there is no exit!|I ordered a pet. They sent me the free sample.|Now that's what I call a sticky situation! Ha! I'm wasted on you.|This joke's a page-turner. You're the page.|You look dry. So is your humor.|What do you call a ball with a face? Goal!
q_|Thank you, you've been a terrible audience!|I'm here all week. You might not be.
sbad
a|Did I step on you already? Let's make sure.|I had something important to do. Was it ruining you?|Wait, are you the bug or the boy? Doesn't matter.
e|Is someone crying? Must be the radio.|Oh, you're still under there. That explains the squeaking.|I forget everything. I'll forget this by lunch.
x|There's a crumb on my hand. Shoo.|I made a plane out of your letter. Was it important?|Where did I put my glass? Oh. On you. It can stay.|I was wrapping a present. I don't like this present.|I only looked away for a second. Was that you?|This plant looks awful. Oh, it's your face.|Is this my ball? I don't think I care.
q_|What were we doing? You look terrible.|Did something happen? You seem thinner.
alte
a|You may lie down. That was not an invitation.|I don't hate you. That would require noticing you.|Be grateful. These soles were cleaned for someone better.
e|How common. It even whimpers.|You are beneath me. At last, in every sense.|I've had headaches with more presence.
x|Remove yourself. Too slow. Allow me.|Economy class. For people like you, it ends badly.|I collect rare things. You are not staying.|Fixed in your place, as you should have been at birth.|Literature is wasted on you. Its weight is not.|A little something for the smell.|I do not run for anyone. For this, I'll make an exception.
q_|Dreadful. I should have sent the maid.|Somebody clean that up. Not you, you are that.
prep
a|Down! Who said you could have a face?|I'm in charge, you're in trouble. Lie down.|I woke up angry. Thanks for existing.
e|Cry more! It makes my shoes shine!|You're not a victim, you're a hobby.|Nobody likes you, and I'm the nicest one here.
x|Get lost! I'll do the aiming!|Hope you hate heights! And walls! And me!|Prison! Life sentence! Judge Me says so!|Move! Ha! You can't! Move!|Here's a book! Learn to dodge!|Stop crying! Oh, that's the spray! Keep crying, then!|Move and it's worse! Stay and it's worse!
q_|That's for looking at me!|Get up. I wasn't finished being awful.
curi
a|How flat can a person get? Let's find out!|I have a question, and you're going to hurt answering it.|Do bugs know they're bugs? Do you?
e|Fascinating! It complains at every angle!|Note to self, it squeaks louder on the left.|You had bones a minute ago. Where did they go?
x|How far does a boy fly? Nobody's written it down!|Hypothesis, you'll scream. Let's test it.|If I tap here, it jumps! If I tap there, it begs!|How strong is this tape? How weak are you?|Which is denser, you or the book? Too easy.|Does it shrink in water? Oh, it can't get any smaller.|Angle, speed, regret. Two of those are mine.
q_|The results are in, and you're a failure!|Same again tomorrow? Science never asks.
sere
a|Lie down. The floor accepts everyone, even you.|I've found inner peace. You were not in it.|Be still. Be silent. Be thinner.
e|Every step is a gift. You keep receiving.|There is no you. I'm seeing to that.|Listen to the quiet. That's what you're worth.
x|Let go. I certainly did.|The wind takes what the world doesn't need.|A little dome of silence. I can't hear you at all.|Attachment is suffering. Enjoy yours.|All wisdom has weight. Here it comes.|A soft rain falls upon the useless.|The path goes forward. Quickly. Into the wall.
q_|And the universe did not even notice.|What a calm, beautiful, cruel little evening.
'''
R={};k=None
for l in T.strip().split('\n'):
    if '|' not in l:k=l.strip();R[k]={};continue
    a=l.split('|')
    if a[0]=='x':
        assert len(a)==8,(k,len(a))
        for n,t in zip(N,a[1:]):R[k]['x_'+n]=[t]
    else:R[k]['x_fatto' if a[0]=='q_' else a[0]]=a[1:]
R['io']={'x_in_bicchiere':["Hello? It echoes in here! Hello!","I'm not a spider! Lift it up!"],'x_in_scotch':["I'm stuck! Not the eyebrows! Not the eyebrows!","Who uses tape on a person?"],'x_in_libro':["I can read the title. Backwards. On my face.","Mmmph! Page one! I'm on page one!"],'x_in_spruzzo':["I'm not a cat! Stop it!","My shoes! My hair! My pride!"],'x_in_rigore':["No, no, no! I'm not a ball! I have a name!","Red card! Red card!"],'x_in_testa':None}
del R['io']['x_in_testa']
d=json.load(open('src/frasi.json'));assert 'x_fatto' not in d['aera'],'gia aggiunte'
for w,v in R.items():
    for c,L in v.items():assert w=='io' or c not in d[w] or c in('a','e'),(w,c);d[w][c]=L
json.dump(d,open('src/frasi.json','w'),ensure_ascii=False,separators=(',',':'));print(sum(len(L) for v in R.values() for L in v.values()))
