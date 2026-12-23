// elenco delle battute da registrare: node tools/battute.mjs > elenco.json
import {VO,chiave} from '../src/voci.js';import {battute} from '../src/film.js';
const R=[],add=(t,id,suf,[sid,pi,sp])=>R.push({f:chiave(t)+suf,t,sid,pi,sp});const T=id=>VO[id].slice(3);
for(const id in VO)VO[id].slice(0,3).forEach((t,i)=>add(t,id,'_'+id,T(id).map((v,k)=>k==2&&i==0?v*.96:v)));
for(const [w,t] of battute())if(w=='narra')add(t,'n','_n',[21,.94,.86]);else if(w=='Nadir Holm')add(t,'lino','_lino',T('lino'));else for(const id of ['lei','lui'])add(t,id,'_'+id,T(id));
console.log(JSON.stringify([...new Map(R.map(r=>[r.f,r])).values()]));
