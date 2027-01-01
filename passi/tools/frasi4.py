# in palestra: k0 apre, k1 mentre pesta, kp mentre gioca con lui come palla, k2 alla fine
import json
T='''
bea
Ew. Is that him? I thought somebody dropped a snack.|Hold still. I just cleaned these shoes, and now I have to use them on you.|Aww, look at his little face. Anyway.
Oh no, is the baby flat? Somebody get the baby a mop!|Ugh, it's squishy. Why is it squishy?|Say it louder, I can't hear you over my personality!|I've stepped on gum with more dignity.|Nobody picked you. Not in gym class, not now.|Gross. You're getting your whole life on my sole.
You're the worst ball we've ever had, and one of them had a hole.|Cute! He thinks he's a player. He's equipment!|Oopsie! Slippery little thing. Yuck.|Wave to the crowd! Oh wait. They're laughing.
Ew, ew, ew. Who's scraping that off?|Five stars. The floor, I mean. Not you.|That was fun for me. And really, who else is there?
mirel
So this is the famous little man. How disappointing.|Don't touch my laces. I know where you've been. Under everybody.|I've been told to warm up. You'll have to do.
Please stop making that noise. It's common.|I feel nothing under there. Is he on yet?|Disgusting. And yet, so easy.|You should thank me. That's the closest you'll get to style.|I've seen stains with more ambition.|Pathetic. Again.
I've served better balls to worse people.|He whistles when he flies. How embarrassing for him.|Don't look at me like that. You're sports equipment.|I'd say nice try, but I was raised not to lie.
Somebody wipe the court. And my shoe. Mostly my shoe.|I've already forgotten it. Lucky me.|How dull. How flat. How fitting.
kaya
Aww, hi, crumb! Did you think I'd be the nice one today?|Team rules! No food on the court, no you under my shoe. Oops!|You look nervous! That's so sweet! It won't help!
Squish, squish, squish! You're just like raw dough, but sadder!|Ew, he's sticky! Did anyone else get a sticky one?|Don't cry! You'll make the floor slippery, and then somebody important might fall!|I bake things that fight back harder than this!|Hee hee! He said ow! Say it again, say it again!|Poor little nobody. Anyway, left foot!
Up we go! And I'm not going to catch you! Surprise!|You bounce like a stale bun. Yuck!|Everyone clap for the ball! No? Nobody? Aww!|I'd feel bad, but look how silly he looks!
All flat! I've made prettier pancakes blindfolded.|Yuck. I need to wash my shoes. Twice.|Thanks for playing! You lost! You always will!
lena
Oh my gosh, he's even smaller in person. And uglier.|My fans are going to love this. You, not so much.|Smile! This is the best you'll look all day!
Is he sweating? Ew! He's sweating on my sole!|Shh, shh. Nobody asked the carpet to sing.|This is the most attention you've ever had. Enjoy it, worm.|Ha! Look at his tiny arms! What are they even for?|I've had blisters I liked more than you.|Aww, did that hurt? I was hoping!
He's light, he's round, he's empty inside. Perfect ball!|And the crowd goes wild! For me, silly. Not you.|Oh, he's spinning! Don't you dare be sick on my hand!|You fly so badly. It's honestly adorable.
Encore? No? He can't talk? Even better.|Ugh, he left a mark. That's so like him.|Ten out of ten for me. Zero for the doormat.
juno
Warm-up's over, worm! Now it's the fun part! For me!|You call that a body? I've got shoelaces with more muscle!|Look, girls! It's the water boy! Minus the water! Minus the boy!
Come on, push back! Oh, that was you pushing? Ha!|Gross! It's like stepping in old chewing gum!|No whistle! No referee! Just me and the squeaky thing!|You're the only player who ever lost to a shoe!|Stay down! It suits you! It's your best position!|Weak! Weak! Weak! I could do this all practice!
Regulation size, zero talent! Perfect ball!|Bounce, little loser! Higher! My grandma bounces higher!|He screams on every bounce! It's like a toy for dogs!|Nothing but floor! And he felt all of it!
Final score! Me, everything! You, pavement!|Somebody peel the loser off my shoe!|Good game! For me! You were terrible!
rox
Huh. Smells like fear and cheap socks. Must be you.|I don't do team sports. I do this.|Don't talk. Your voice ruins the sound of my shoes.
Listen to that crunch. Best thing you've ever recorded.|Ugh. He's stuck in the tread again. Disgusting.|Beg in rhythm, at least. You're dragging.|You're not the underdog. You're just under.|I've wiped nicer things off a tour bus.|Ha. Look at it wiggle. Sad little bug.
Dribble, dribble, nobody cares.|He's got no bounce, no beat, no point.|Spin, little record. You're still a flop.|That sound he makes. I'm sampling it for the song about losers.
Trash. Somebody get the bin.|That's a wrap. And a stain.|Boring. The bench has more personality.
tilde
Subject looks terrified! Excellent! Write that down!|I calculated your chances! They're adorable! They're zero!|Hypothesis! It squeaks when it's humiliated!
Fascinating! It gets flatter, but never more interesting!|Eww! Residue! Nobody told me there'd be residue!|Please scream at a constant volume! You're ruining my graph!|My sample of mold has more backbone! Literally!|Ha! It tried to crawl! Did you see? So pointless!|Force times mass equals you, looking ridiculous!
Trajectory, perfect! Passenger, worthless!|Bounce height, twelve centimeters! Self respect, zero!|Look at it spin! It's even dizzy in a boring way!|Conclusion, it's a bad ball and a worse person!
Experiment over! Throw it away! Wash your hands!|Result, a smudge! Just as I predicted! Just as he deserved!|I'd publish this, but nobody would read about him!
sena
Oh. You came. I was hoping you'd have some pride.|I won't say it loudly. You're a little bit disgusting.|I drew you once. I ran out of reasons to finish.
It's quiet under there. Good. Keep it that way.|You feel like a wet leaf. I don't like it.|Everyone's laughing at you. I thought you should know.|I could be gentle. I looked at you and changed my mind.|Poor thing. So small, and still in the way.|Don't look up at me. It makes you look even smaller.
I've never liked ball games. I like this one.|You're very light. I think it's because there's nothing in you.|He goes up, he comes down, and nobody minds.|Shh. Balls don't speak.
There. Now you match the floor.|I'd feel sorry, but I already put it away.|How strange. It was nicer before he was here.
'''
J='src/frasi.json';F=json.load(open(J));L=[x for x in T.strip().split('\n')];K=['k0','k1','kp','k2'];n=0
for i in range(0,len(L),5):
    w=L[i]
    for k,r in zip(K,L[i+1:i+5]):F[w][k]=r.split('|');n+=len(F[w][k])
F['io']['k']=["I'd like to speak to the coach!","I think I'd rather be on the bench!","Time out! Time out! Please!","This is not in the rules!","I signed up for the newsletter, not this!","Substitution! Anybody!"]
json.dump(F,open(J,'w'),ensure_ascii=False,separators=(',',':'));print(n)
