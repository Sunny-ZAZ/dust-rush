# la resa: rn = non smette, rs = smette. Piu' battute nuove, piu' cattive, per mamma e sorella
import json
J='src/frasi.json';F=json.load(open(J))
T={'aera':("You give up? Cute. I don't.|Surrender rejected. Try again in writing.|Sorry, what? I only speak to people above the ankle.|That was your best begging? We're doing it again.","Ugh, fine. You're no fun when you quit.|Okay, okay! Only because you said it so pathetically."),
'madre':("Giving up already? You gave up on piano too. No, dear.|I heard you, darling. I've decided it doesn't matter.|We finish what we start in this family. Well. I do.|Manners, dear. One doesn't surrender. One endures quietly.","Very well. Dinner won't cook itself, and you certainly won't.|All right, dear. I've made my point. You're wearing it."),
'kaya':("Aw, giving up? But it's not ready yet!|No, no, the dough doesn't get to vote!","Okay, okay! You can rest now. Like dough."),
'mirel':("Surrender? How common. Denied.|I don't accept gifts from the floor.","Fine. You've stopped being interesting."),
'juno':("No quitting! Coach's rules! I'm the coach!|Time out denied!","Okay, that's the whistle! Good game!"),
'sena':("You gave up? I'm not finished with the shading.|Mm. No.","All right. The picture is done."),
'tilde':("A surrender at this stage would ruin my data!|Request noted. Request ignored. For science!","Experiment complete! Thank you for your participation!"),
'bea':("You can't quit, I haven't won enough yet!|Surrender? I want you to lose properly!","Ha! Say it again! I win! Okay, go."),
'rox':("Can't hear you over the solo.|Nobody leaves before the last song.","Fine. Show's over, crumb."),
'iris':("No. Breathe in. It continues.|Giving up is also a position. I don't teach it.","Very good. You've let go. So will I."),
'lena':("Oh no, giving up? But you're doing so badly so well!|Gerald never gives up, and he's a plant!","Okay! Oh, you poor flat thing!"),
'nives':("I don't take prisoners. I take steps.|You surrendered the moment you walked in. It didn't help.","Done. I got bored, not merciful."),
'dafne':("Give up? Ha! We're only at half time!|No way! The best part is when they quit!","Aw, already? Fine! Loser!"),
'greta':("You're giving up? That's adorable! Anyway!|Sweetie, no! I just found the good angle!","Okay, sweetie! Go be sad somewhere else!"),
'vera':("Nothing gets past me. Not even a surrender.|No.","Fine. Roll away."),
'petra':("Surrender requires form twelve. You don't have form twelve.|Denied. That'll be another point off.","Accepted. Sign here. Oh, you can't."),
'olga':("The stain doesn't tell me when it's finished.|Quit if you like. I'm still cleaning.","Good enough. My shift is over."),
'zoe':("Guys, he wants to quit! Vote in the chat! The chat says no!|You can't leave, we're still live!","Okay, okay, he tapped out! Like and subscribe!"),
'dora':("Oh, but we haven't tried the other foot!|No refunds and no surrenders, darling!","Of course, sweetheart! Do come again!"),
'prof':("Giving up is not on the syllabus.|Withdrawal was due last Friday.","Very well. Class dismissed."),
'elda':("In my day we gave up after lunch, not before.|What's that? I'm a little deaf in that shoe.","All right, dear. Grandma's tired anyway."),
'gent':("Did it just say something? Anyway.|No, I don't think I will stop.","Fine, fine. I'm late as it is.")}
for w,(a,b) in T.items():F[w]['rn']=a.split('|');F[w]['rs']=b.split('|')
P={'aera':{'c':["You're not my little brother. You're my little problem, and look, I'm solving it.","I've thrown away gum I had more feelings for.","Keep crying. It polishes the sole."],'w':["If Mom asks, I'll say I never had a brother. She'll be relieved.","You're the only thing in this house I can't be bothered to step over."],'q1':["Oh, is that still going on down there?"]},
'madre':{'c':["I kept your first tooth, dear. I see now I kept the best part.","Other mothers complain their sons never leave the house. Mine won't leave my shoe.","You're a great comfort, darling. Like a worn insole."],'w':["Eighteen years of cooking, and this is all it made.","I told them I have one child. I let them guess which."],'q1':["I do hope that's the floor creaking, and not you again."]}}
for w,d in P.items():
    for k,L in d.items():F[w][k]+= [x for x in L if x not in F[w][k]]
json.dump(F,open(J,'w'),ensure_ascii=False,separators=(',',':'))
