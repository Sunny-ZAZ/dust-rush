# livello 100: a lei non importa niente. q0 apre, q1 mentre pesta (senza guardare), q2 mentre se ne va
import json
T='''
aera
Oh, you're down there? Whatever.|Make it quick. My show starts in five minutes.
Did you say something? No? Great.|Huh. The floor is complaining.|I'm not even angry. I'm just standing here.|What do I want for lunch? No, not you. Pasta.
Anyway. What was I doing?|Somebody clean that up. Not me.
madre
I have a hundred things to do today. You're not one of them.|Dear, you're in my way. That's your problem.
Milk, eggs, bread. What else was it? Milk, eggs, bread.|That noise? It'll stop by itself.|I don't have time to miss, dear. So I won't.|Mm-hm. Yes, dear. I'm not listening.
Well, that's done. Now, the laundry.|I'll mop later. Or tomorrow. It's not important.
kaya
Oh. It's you. I was hoping for the mailman.|I could stop. I just can't think of a reason.
I'm thinking about muffins. I haven't thought about you once.|Is that you screaming? It goes well with the radio.|I said I'd love you forever. Forever was Tuesday.|You're still here? I already forgot your name.
Right. The oven's ready.|I should feel something. Nope. Nothing.
mirel
I won't remember this. That's what should bother you.|You're not worth hating. Hold still.
Yes, two tickets, please. No, I'm alone. There's only something under my shoe.|I would be cruel, but that takes interest.|Nobody asked where you are. I checked. Nobody.|I've yawned at storms. Imagine you.
Next.|How dull. Even the ending.
juno
Warm-up! It's not personal! You're not even a person!|I need something soft to stretch on. You'll do!
Forty-one, forty-two. Don't talk, I'm counting!|You're not my opponent! You're the gym floor!|Nobody's watching, and nobody's stopping me! Love it!|Was that your best? I didn't notice you had one!
Good session! Who was that?|Done! Shower time! Bye, mat!
sena
I know you're there. It doesn't change anything.|I thought about being kind. It passed.
It's a nice cloud, that one. Much nicer than you.|I don't hate you. I just don't mind this.|Nobody writes poems about the rug.|You can stop hoping. It's distracting me.
The page is empty again. Lovely.|I won't even draw this one.
tilde
Result already known! I'm only here to confirm it!|No notes today! You're not worth the ink!
Data point number one thousand! Discarded!|Variable removed! Nothing changed! Fascinating!|The model says you don't matter! The model is never wrong!|Hm? Oh, I was solving something else!
Trash the sample! Next experiment!|Conclusion, none! Nobody will read it anyway!
bea
Ugh, fine. But I'm not putting my phone down.|You have my shoe's full attention. Not mine.
Wait, this video is so funny. Not you. The video.|Nobody liked your last post. Not even your mom.|Oh my gosh, are you still doing that? The crying?|I'd film it, but it would ruin my page.
Ew. Okay. Who wants bubble tea?|Delete. Block. Bye.
rox
Background noise. That's all you are.|I'm tuning my guitar. You're the stool.
Hear that? That's the sound of nobody caring.|You're not even the opening act. You're the stage.|One, two, three, four. Same beat, same nobody.|Save your voice. I've got headphones.
Show's over. Nobody came.|Roll me a new one. This one's flat.
iris
The wind doesn't ask the leaf. Neither do I.|You're already forgotten. This is only the paperwork.
I was listening to the rain. Please don't interrupt.|Nothing is under my foot. I looked. Nothing.|Worry is for things that matter.|Shh. The silence was here before you, and it's better.
Mm. Tea.|Was there something? No. Nothing.
lena
You're last season. I don't even look.|I've got a fitting at four. Let's be quick.
Wrinkled, cheap, and out of stock. I don't care which.|Red or blue for tonight? Not you. I'm asking the mirror.|I throw away scraps all day. I don't say goodbye to them.|No returns, no refunds, no feelings.
Into the scrap bin. Who's next?|Now these shoes need a brush. Typical.
elda
Eh? Is somebody there? Well, never mind.|My knees hurt, dear. That's the only thing I'm worried about.
Then my cousin moved to the coast, lovely house, lovely house.|I can't hear you, dear. I can, actually. I just don't care.|At my age I don't look down anymore.|Oh, is it raining? No? Good, good.
Well, time for my soap opera.|I had something on my shoe. It's gone now.
prof
I won't grade this. There's nothing to grade.|You're absent. I've written it down. Absent.
I have thirty essays to read. All of them more interesting.|Your objection is noted, and thrown away.|No, no questions. Not from the floor.|I've forgotten better students than you. You I won't even need to forget.
Class dismissed. What's left of it.|Somebody wipe the floor before the next lesson.
gent
Oh, I saw you. I just don't feel like it today.|I'm always nice. I'm taking a break.
Hm-hm-hm. Such a lovely day.|Sorry? No, wait, I'm not.|I help everybody. Well. Almost.|I'll feel bad later. Actually, I won't.
Right! Flowers to water.|And nobody will ever ask me about it.
prem
I've scheduled four minutes for this. You're not worth five.|Don't take it personally. I didn't read your name.
Yes, I'm free. No, I'm not doing anything. Nothing at all.|Your case is closed. It was never open.|Third item on the list. Done. Done. Done.|Please complain in writing. I'll step on that too.
Checked off. Next appointment.|Efficient. Unlike you.
buffa
Knock knock! Who's there? Who cares!|I had a joke about you, but nobody would remember who it's about!
Tough crowd! Flat, too!|I'm here all week! You're not!|Was that a punchline? Felt more like a crunch!|I'd laugh, but you're not even funny anymore!
Thank you, good night! Somebody lose the prop!|And that's that! Who's hungry?
sbad
I know exactly where I'm stepping. First time ever.|Oh, it's you. I thought it was something important.
Where did I put my keys? No, not under here. Under here it's only you.|I keep forgetting to get off. Oh well.|Was I supposed to be careful? Nobody told me. Somebody did. Whatever.|Hm, I left the stove on. That worries me. You don't.
What did I come in here for?|Oh, I broke something. It wasn't mine.
alte
Don't speak. I'd have to pretend to hear it.|I don't look down. There's never anything there.
The view from up here is perfect. No sign of you.|Send the shoes to be cleaned. No, burned.|I feel nothing. Not even a bump.|You were nobody before. This is just tidier.
Somebody sweep. I'm bored.|I've had longer thoughts about napkins.
prep
I'm not even doing this for fun. I'm just bored.|Nobody's coming. I didn't even have to check.
Cry louder. I still won't care.|You want me to stop? Cute. Anyway.|I had plans with real people today.|You're not my enemy. You're my doormat.
Loser. Who's got gum?|Tell everyone. They won't care either.
curi
I've already seen how it ends! So now I'm not even curious!|I ran out of questions about you! There was only one!
Is that a bird outside? Oh, a bird! Look!|You make a sound! Everything makes a sound! Boring!|I wonder what's for dinner! Not what's under my shoe!|Does it hurt? Never mind, I don't need to know!
Mystery solved! There wasn't one!|Ooh, what's that over there?
sere
I feel nothing. I worked on it for years.|The river doesn't say sorry to the stone.
Breathe in. Breathe out. That's for me, not for you.|I let go of guilt first. It was easy.|Your voice is a cloud. It's already passing.|Nothing matters. You're the proof.
Empty mind. Empty floor.|And so, tea.
'''
d=json.load(open('src/frasi.json'));assert 'q0' not in d['aera'],'gia aggiunte';L=T.strip().split('\n');n=0
for i in range(0,len(L),4):
    k=L[i].strip();assert k in d,k
    for c,t,m in zip(('q0','q1','q2'),L[i+1:i+4],(2,4,2)):
        v=t.split('|');assert len(v)==m,(k,c,len(v));d[k][c]=v;n+=len(v)
json.dump(d,open('src/frasi.json','w'),ensure_ascii=False,separators=(',',':'));print(n)
