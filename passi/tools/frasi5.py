# la squadra di calcio (la piu' crudele di tutte) e qualche battuta piu' affilata per chi c'era gia'
import json
K=['k0','k1','kp','k2','u']
T={'nives':'''So you're the one they scrape off after practice. Charming.|I don't warm up on people I respect. Lie down.|I've forgotten better men than you during halftime.
Don't squeak. Nobody paid to hear you.|Eleven studs on this shoe. You'll meet them all, one by one.|You're not in pain. You're in my way.|I've stepped in puddles that put up more of a fight.|Look how he folds. Like a cheap shirt on a cheap man.|I could stop. I just don't see what I'd get out of it.|You're the lowest point of my season. Literally.
Small, round and unwanted. He was born for this.|I'd pass him to somebody, but nobody asked for him.|He flies better than he lives.|Top corner. You're welcome, nobody.
Somebody hose down the grass. He's all over it.|I'd say good game, but you weren't playing. You were played.|Forgettable. I'm already bored of having done it.
Stay down there, stain. It's the first place you've ever held.|That's him? That grey bit? What an improvement.|One minus nobody is still nobody.''',
'dafne':'''Ha! Look at him shake! I haven't even laced up yet!|I scored three today! And I still saved some kicks for you!|Oh, this is going to be so fun! For exactly one of us!
Crunch! Ha ha! Did you hear that? Do it again? Okay!|Beg louder, bug! The crowd in the back wants a laugh too!|You call that a scream? My whistle has more guts!|Ew, you're leaking dignity all over my new boots!|I've kicked corner flags with more personality!|Every stud's got your stupid face printed on it!|Aww, he wants his mommy! She'd step on you too!
Free kick! Free idiot! Same thing!|He's crying in the air! Oh, that's the best part!|Worst ball in the league! Best sound, though!|Bounce, loser, bounce! Ha ha ha!
Goal! And the loser goes flat! And nobody misses him!|Woo! Somebody take a picture of that mess!|That was so mean! I loved every second!
Ha! He's a smear! He's an actual smear! I'm framing it!|Bye bye, puddle boy! Don't dry up! Actually, do!|Look at that! I turned a zero into a zero with skid marks!''',
'greta':'''Hi, little one! I'm the goalkeeper! I catch everything, and then I drop it!|Don't worry, sweetie! I'm the nice one! That's what makes it so sad for you!|Oh, you're adorable! Like a bug with a haircut!
Shh, shh, it's only the left foot! The right one's much worse!|Is it hurting? Oh, good, I was worried I was doing it wrong!|You're so soft and so useless! Like a wet tissue!|I give every ball a name! Yours is Nothing!|Tiny tears! Look, girls, he makes tiny, pointless tears!|I'd feel guilty, but then I remember it's only you!|There, there. Nobody's coming. Nobody ever was.
Caught him! Oops, dropped him! Caught him! Oops!|Goal kick! Say goodbye to your lunch, sweetie!|He's so light! It's all that nothing inside!|Up you go, little mistake!
Clean sheet for me! Dirty floor for you!|That was lovely! Same time tomorrow? You don't get to answer!|Aww, he's all used up! I hate when toys do that!
Oh no, he's a little smudge now! Much cuter!|Look, he's finally quiet! Everybody say aww!|I'd mop you up, sweetie, but I don't want to ruin the mop!''',
'vera':'''That's it? That's what you wanted me to see?|I defend things. Nobody would defend this.|Steel studs. Cheap victim. Seems like a waste.
Hm. He's still talking. That's a design flaw.|I've scraped nicer things off a bus.|You smell like somebody who apologizes to doors.|Don't look at me. I'm thinking about dinner.|Pathetic. I've seen goalposts with more spine.|There's nothing under my foot. Well, there's you. Same thing.|If I press here, he stops being annoying. Useful.
Clearance. That means rubbish goes out.|I don't aim. He's not worth it.|He went far. Not far enough.|Heavy foot, empty ball.
Done. I've had itches that lasted longer.|He's in the grass now. The grass deserved better.|Throw it away. Wash the boots twice.
Good. The floor ate him.|That's not a person. That's a maintenance problem.|Flat, grey and pointless. So, no change.'''}
P={'bea':["I'd call you trash, but trash gets picked up.","Nobody's laughing with you. I checked. Twice."],'mirel':["I've thrown away dresses I felt worse about.","Whoever told you that you matter was being polite."],'kaya':["Aww, you thought somebody would help! That's the saddest thing I've ever stepped on!","Louder, crumb! I want to remember this while I'm baking!"],'lena':["I posted you once. I lost followers.","You're not even the joke. You're what the joke steps in."],'juno':["Cry more! It makes the floor faster!","I've had pebbles in my shoe that made a better point!"],'rox':["Even your pain is off key.","I'd spit, but you'd think it was attention."],'tilde':["I measured your importance! The needle didn't move!","Your bones are fine! It's your whole existence that's the problem!"],'sena':["I thought I'd feel bad. I waited. Nothing came.","If you went home, the room would only get tidier."]}
W={'aera':["Nobody asked you to be born second. And yet here you are, under my shoe.","I told my friends I don't have a brother. This is why."],'madre':["I love you, sweetheart. I just don't respect you from up here.","I've raised houseplants with more backbone. They also complain less."],'prof':["I've failed students for less than your face.","You are the margin of error. I am correcting it."],'elda':["In my day we swept things like you out with the leaves.","My old cat had more manners, and she bit people."],'iris':["Some weeds are beautiful. You're only a weed.","The garden will be calmer without you in it."]}
J='src/frasi.json';F=json.load(open(J))
for w,t in T.items():
    F.setdefault(w,{})
    for k,r in zip(K,t.split('\n')):F[w][k]=r.split('|')
for w,L in P.items():F[w]['k1']+=[t for t in L if t not in F[w]['k1']]
for w,L in W.items():
    for k in('w','c'):F[w][k]+=[t for t in L if t not in F[w][k]]
json.dump(F,open(J,'w'),ensure_ascii=False,separators=(',',':'));print({w:sum(map(len,v.values())) for w,v in F.items() if w in T})
