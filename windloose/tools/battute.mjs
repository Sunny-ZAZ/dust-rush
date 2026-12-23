// elenco delle battute da registrare: node tools/battute.mjs > elenco.json
import fs from 'fs';import {VO,chiave} from '../src/voci.js';import {battute} from '../src/film.js';import {leggi,dette} from '../src/capitolo.js';
const R=[],add=(t,id,suf,[sid,pi,sp])=>R.push({f:chiave(t)+suf,t,sid,pi,sp});const T=id=>VO[id].slice(3);
for(const id in VO)VO[id].slice(0,3).forEach((t,i)=>add(t,id,'_'+id,T(id).map((v,k)=>k==2&&i==0?v*.96:v)));
const EP=leggi(['capitolo1a','capitolo1b','compagni'].map(k=>fs.readFileSync(new URL('../src/'+k+'.txt',import.meta.url),'utf8')).join('\n'));
for(const [w,t] of [...battute(),...dette(EP)])if(w=='narra')add(t,'n','_n',[21,.94,.86]);else if(w=='Nadir Holm'||w=='nadir')add(t,'lino','_lino',T('lino'));else if(w=='io'||w=='bro')for(const id of ['lei','lui'])add(t,id,'_'+id,T(id));else if(VO[w])add(t,w,'_'+w,T(w));else throw Error('voce ignota '+w);
console.log(JSON.stringify([...new Map(R.map(r=>[r.f,r])).values()]));
