// elenco delle battute da registrare: node tools/battute.mjs > elenco.json
import fs from 'fs';import {VO,chiave} from '../src/voci.js';import {battute} from '../src/film.js';import {TIMBRI} from './timbri.mjs';import {leggi,dette} from '../src/capitolo.js';
const R=[],add=(t,id,suf,[sid,pi,sp])=>R.push({f:chiave(t)+suf,t,sid:sid%53,b:sid/53|0,pi,sp});const NM=Object.keys(TIMBRI),T=id=>[NM.indexOf(id),TIMBRI[id][1],TIMBRI[id][2]];/* il modello tiene 53 timbri: oltre, un secondo banco (nuove.bin e nuove1.bin) */const QB=53;
for(const k in VO)if(!TIMBRI[k])throw Error('manca timbro '+k);
if(process.argv[2]){/* voci miscelate: node tools/battute.mjs voices.bin nuove.bin */for(let b=0;b*QB<NM.length;b++){const f=fs.readFileSync(process.argv[2]),B=new Float32Array(f.buffer.slice(f.byteOffset,f.byteOffset+f.length)),L=510*256,O=new Float32Array(B);NM.slice(b*QB,b*QB+QB).forEach((k,i)=>{for(let j=0;j<L;j++){let v=0;for(const [s,w] of TIMBRI[k][0])v+=B[s*L+j]*w;O[i*L+j]=v}});fs.writeFileSync(process.argv[3].replace('.bin',(b||'')+'.bin'),Buffer.from(O.buffer))}process.exit()}
for(const id in VO)VO[id].slice(0,3).forEach((t,i)=>add(t,id,'_'+id,T(id).map((v,k)=>k==2&&i==0?v*.96:v)));
const EP=leggi(['capitolo1a','capitolo1b','compagni'].map(k=>fs.readFileSync(new URL('../src/'+k+'.txt',import.meta.url),'utf8')).join('\n'));
for(const [w,t] of [...battute(),...dette(EP)])if(w=='narra')add(t,'n','_n',T('n'));else if(w=='Nadir Holm'||w=='nadir')add(t,'lino','_lino',T('lino'));else if(w=='io'||w=='bro')for(const id of ['lei','lui'])add(t,id,'_'+id,T(id));else if(VO[w])add(t,w,'_'+w,T(w));else throw Error('voce ignota '+w);
console.log(JSON.stringify([...new Map(R.map(r=>[r.f,r])).values()]));
