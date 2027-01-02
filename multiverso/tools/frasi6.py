# i quattro personaggi nuovi della 23: Petra la vigile, Olga delle pulizie, Zoe sempre in diretta, Dora del negozio di scarpe
import json
K=['k0','k1','kp','k2','u']
T={'petra':'''You're parked on a pavement, sir. That's a violation. So are you, in general.|Papers? No papers? Then you're litter. I know the rule for litter.|I've towed trucks with more dignity. Stay where you are.
No stopping. No standing. No whining.|I don't make the rules. I just enjoy them.|That's one point off your licence. And one off your height.|You may appeal. I may laugh.|Obstructing a public shoe. That's serious.|Hold still, I'm taking your measurements for the report. Zero. Zero. And zero.
Lost property. Nobody's going to claim it.|Evidence. I'll keep it in my pocket until I forget.|Small, loud and illegally parked. My whole day in one insect.
Case closed. Flat, but closed.|I'll write it down as a stain. It's more accurate.|Move along, people. There's nothing left to see. Really, almost nothing.
Road surface repaired. You're welcome, city.|That's him? It looks better than the old pavement.''',
'olga':'''I mopped this floor twice. And now there's you on it.|Thirty years I clean after people. Insects, I don't clean after. I clean them.|You're dirt with an opinion. I've seen worse. Not much worse.
Stubborn one. I have a shoe for stubborn ones.|Don't wriggle, you're making streaks.|Gum, hair, crumbs, you. In that order of importance.|I've scraped better things off a toilet door.|You shine a little when I press. Interesting. Not important.|Complain to the manager. He's also afraid of me.
Ugh. It's sticky. Of course it's sticky.|I'll put it with the other fluff.|My cloth is worth more than you, and it's an old cloth.
There. Now it's a floor again.|I won't even need the mop. That's how little of him there was.|Clean enough. He never was.
One more stain. I'll do it Monday.|Look at that. He finally matches the tiles.''',
'zoe':'''Guys, guys, look what I found! It's so ugly it's almost content!|Okay, we're live! Say hi, loser! Actually, don't. Your voice ruins it.|Ten thousand people are watching, and every one of them is bigger than you.
Chat says harder. I love chat.|Ew, he's touching the brand new pair! Unbelievable!|You're getting a thousand likes! For the shoe, obviously!|Nobody's asking who you are. That's the sad part. For you.|Smile! Oh, that's your face? Never mind, we'll crop it.|This is the most useful you've ever been, and it's still not useful.
And spin him for the camera! Ugh, no, other way, that side's worse!|Do you have a good angle? Any angle? No? Okay.|Somebody in the comments called you a raisin. I'm pinning it.
Aaand that's a wrap! On him, I mean. He's a wrap!|Byeee! Don't forget to subscribe! He can't, he's flat!|Delete that bit. Not the video, him.
Wow. Worst before and after I've ever posted. Same guy, just thinner.|He's trending! No, wait, that's the floor.''',
'dora':'''Welcome, sir! We're looking for something to test the soles on. You'll do perfectly!|Size zero? Oh, how sweet! We don't sell that. We step on that!|Don't be shy! Every pair in this shop needs to meet you!
Lovely grip! Did you feel how lovely? Of course you did!|And this one has extra cushioning! For me, not for you!|Ooh, it squeaks! No, sorry, that was you!|The customer is always right, darling. And you are not a customer.|It bends so well! Both of you do!|Let's try it with a little more weight, shall we? I insist!
He fits in the shoebox! With plenty of room for his little feelings!|No returns on this one, I'm afraid. Nobody would take it.|Look, a free keyring! Oh, it's crying. Discount keyring.
We'll take it! The shoe, I mean. You can throw that away.|Wonderful! It doesn't leave a mark. It leaves several!|Ten out of ten! And you, sweetie, zero. As per the label.
Oh dear, he's gone all flat. Like our sales in January!|Somebody fetch the brush! No hurry, he isn't going anywhere!'''}
J='src/frasi.json';F=json.load(open(J))
for w,t in T.items():
    F.setdefault(w,{})
    for k,r in zip(K,t.split('\n')):F[w][k]=r.split('|')
# chi ha solo le battute di squadra le usa anche per strada
for w in list(T)+['nives','dafne','greta','vera']:
    for a,b in(('a','k0'),('q0','k0'),('c','k1'),('w','k1'),('q1','k1'),('e','k1'),('z','k2'),('d','k2'),('q2','k2'),('i','k1')):F[w][a]=list(F[w][b])
json.dump(F,open(J,'w'),ensure_ascii=False,separators=(',',':'));print({w:sum(map(len,v.values())) for w,v in F.items() if w in T})
