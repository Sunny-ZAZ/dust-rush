// Di che pasta è fatto ciascuno, e quali frasi comuni gli toccano
import {PELO} from './felini.js';import {REG} from './regine.js';
import {BANDA} from './gente.js';import {GENTILI} from './gente2.js';import {CASA_} from './gente4.js';
export const RAPITRICI=Object.keys(CASA_);
/** ognuno ha le sue, fra quelle comuni: sempre le stesse, così hanno una voce sola */export const sue=(k,L,n=2)=>{let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))%9973;return[...new Set([...Array(n)].map((_,i)=>L[(h+i*(1+h%(L.length-1)))%L.length]))]};
export const natura=k=>k=='bro'?'s':PELO[k]?'a':k=='vesna'||k=='hesper'?'c':k=='zahra'?'a':REG.includes(k)?'g':k=='lente'||k=='jolie'||k=='dottie'||k=='lune'?'a':k=='talassa'?'g':BANDA.has(k)?'c':GENTILI.includes(k)?'g':(k.length+k.charCodeAt(1))%2&&!GENTILI.includes(k)?'a':'g';
