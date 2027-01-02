// Selene: traduce di notte, fa colazione a qualunque ora, e con chi e' piccolo ha solo mani gentili (non calpesta: gentile in CAST)
export const SEC25=[
{id:'s46',tipo:'incontri',cap:1,t:'Colazione con Selene',luogo:'bar',async f(R){const G=R.G;await R.scena('bar',null,0,0,{ora:8});await R.metti('selene',.7,.5,-2.4);
await R.d(`selene annoiata: Good morning. Or good night. I've been translating a book since yesterday, and one of those two is wrong.
io sorriso: It's eight in the morning.
selene dolce: Then I'm having breakfast. Toast with a fried egg. It's the only thing that keeps my eyes open.
io dubbio: Your eyes are closed.
selene serena: The egg hasn't arrived yet.`);
const c=await R.scegli([['Ti cucino io l\'uovo','si'],['Buona colazione!','no']]);if(c=='no'){await R.d(`selene sorriso: Thank you. If I fall asleep on the plate, please turn my head to the side.`);return}
const a=await R.tempismo(6,'Togli l\'uovo al momento giusto');await R.d(a>=4?`selene sorpresa: The yolk is still soft. Who are you, and where have you been every morning of my life?`:`selene sorriso: Crispy. Very crispy. I can hear it from here. I like it anyway.`);
await R.d(`selene dubbio: Oh no. My notes. Four pages. They were on the table, and then I blinked for about an hour.
io serena: They slid under the furniture. I can fit.
selene sorpresa: Nobody fits under there.`);
await R.piccolo();await R.d(`selene sorpresa: Oh. You're the size of a comma.
io gioia: Be right back!`);
const P=G.io.pos;await R.raccogli('lettera',[[P.x-.5,P.z+.4],[P.x+.6,P.z+.1],[P.x-.2,P.z-.6],[P.x+.3,P.z+.8]],'Ritrova gli appunti di Selene',{s:4});
await R.d(`selene gioia: All four! You even found page three. I'd been pretending page three didn't exist.
selene dolce: Come up here, the floor is cold. I'll be careful. I'm far too tired to be anything else.`);
await R.presa('selene',{giochi:['tazza'],dolce:1});
await R.grande();await R.d(`selene sorriso: Same table tomorrow? I'll be here. I'll be asleep, but I'll be here.
io gioia: I'll bring the egg.`);G.amico('selene',9)}}];
