// Sempre in orizzontale: se il telefono e' in piedi si gira il gioco, e con lui i tocchi. Dove il browser lo permette si blocca proprio lo schermo
import {PHONE} from './base.js';
export const SCH={w:innerWidth,h:innerHeight,giro:false};
const scrive=()=>{const a=document.activeElement;return a?.tagName=='INPUT'&&!['range','checkbox'].includes(a.type)};
export const adatta=()=>{/* con la tastiera aperta lo schermo si accorcia: non e' una rotazione */if(scrive()&&SCH.W)return SCH;const W=innerWidth,H=innerHeight,g=PHONE&&H>W;Object.assign(SCH,{W,giro:g,w:g?H:W,h:g?W:H});const r=document.documentElement;r.classList.toggle('giro',g);for(const [k,v] of[['--w',SCH.w/100],['--h',SCH.h/100],['--gx',W]])r.style.setProperty(k,v+'px');return SCH};
/** dove si tocca, nelle misure del gioco */
export const tocco=e=>SCH.giro?[e.clientY,SCH.W-e.clientX]:[e.clientX,e.clientY];
export const toccoIn=(e,q)=>{const r=q.getBoundingClientRect(),[x,y]=tocco(e);return SCH.giro?[x-r.top,y-(SCH.W-r.right)]:[x-r.left,y-r.top]};
/** schermo pieno e bloccato in orizzontale (Android); iPhone non lo permette e ci pensa la rotazione */
export const piena=async()=>{if(/prova/.test(location.search))return;try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.({navigationUI:'hide'})}catch{}if(PHONE)try{await screen.orientation?.lock?.('landscape')}catch{}};
