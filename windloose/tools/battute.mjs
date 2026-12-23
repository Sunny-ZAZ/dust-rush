// elenco delle battute da registrare: node tools/battute.mjs > elenco.json
import {VO,chiave} from '../src/voci.js';import {Q,TALK,PROL} from '../src/story.js';
const R=[],add=(t,id,suf,[sid,pi,sp])=>R.push({f:chiave(t)+suf,t,sid,pi,sp});const T=id=>VO[id].slice(3);
for(const id in VO)VO[id].slice(0,3).forEach((t,i)=>add(t,id,'_'+id,T(id).map((v,k)=>k==2&&i==0?v*.96:v)));
for(const t of PROL)add(t,'n','_n',[21,.94,.86]);
for(const L of [...Q.flatMap(q=>[q.d,q.after]),TALK.nadir,TALK.bro])for(const [w,t] of L||[])if(w=='Nadir Holm')add(t,'lino','_lino',T('lino'));else for(const id of ['lei','lui'])add(t,id,'_'+id,T(id));
console.log(JSON.stringify([...new Map(R.map(r=>[r.f,r])).values()]));
