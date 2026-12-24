// minuti di scene filmate e di battute per episodio, dalle registrazioni vere
import fs from 'fs';import {chiave} from '../src/voci.js';import {leggi} from '../src/capitolo.js';import {monta} from '../src/monta.js';import {FILM} from '../src/film.js';
const EP=leggi(['1a','1b','2a','2b'].map(k=>fs.readFileSync(new URL('../src/capitolo'+k+'.txt',import.meta.url),'utf8')).join('\n'));
const vid=w=>w=='io'?'lei':w=='bro'?'lui':w=='nadir'||w=='Nadir'?'lino':w=='narra'?'n':w,dur=(t,w)=>{const f='pub/v/'+chiave(t)+'_'+vid(w)+'.mp3';return fs.existsSync(f)?fs.statSync(f).size*8/56000:t.length/14};
const F=f=>(typeof f.shots=='function'?f.shots({h:20}):f.shots).reduce((a,s)=>a+(s.say?Math.max(s.d||0,dur(s.say[1],s.say[0])+.38):s.d||2),1.5);
for(const e of EP){let a=0,b=0;for(const s of e.s)if(s.k=='film')a+=F(FILM[s.id]||monta(s,1));else for(const v of s.voci)b+=dur(v.t,v.w)+.5;if(e.n==1)a+=F(FILM.prologo);if(e.n==10)a+=F(FILM.custode);console.log(`ep${e.n} scene ${(a/60).toFixed(1)} min, voci in gioco ${(b/60).toFixed(1)} min`)}
