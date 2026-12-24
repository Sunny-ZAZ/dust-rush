// Legge il copione degli episodi (capitolo1a/b.txt). Formato:
//  # titolo | titolo inglese | nome ritrovato | ora      apre un episodio
//  -- tipo ; chiave=valore ; …                           obiettivo di gioco, seguito da battute "> chi umore: testo"
//  == scena ; cast=a,b ; at=x,z                          scena filmata, seguita da "chi umore: testo" e "* direttive"
const op=l=>{const [k,...r]=l.split(';').map(s=>s.trim()),o={k};for(const q of r){const i=q.indexOf('=');o[q.slice(0,i).trim()]=q.slice(i+1).trim()}return o};
const punti=s=>s.split('/').map(p=>p.split(',').map(Number));
const LINO=w=>w=='lino'?'nadir':w;
export const leggi=t=>{const EP=[];let e,s;for(const r of t.split('\n')){const l=r.trim();if(!l)continue;
if(l[0]=='#'){const [t,en,nome,ora]=l.slice(1).split('|').map(s=>s.trim());EP.push(e={n:EP.length+1,t,en,nome,ora:ora?+ora:null,s:[]});continue}
if(l.startsWith('--')){s=op(l.slice(2).trim());if(s.at)s.at=s.at.split(',').map(Number);for(const k of ['p','path'])if(s[k])s[k]=punti(s[k]);if(s.w)s.w=s.w.split('/').map(w=>w.split(','));for(const k of ['t','r','n','i'])if(s[k])s[k]=+s[k];if(s.npc)s.npc=LINO(s.npc);s.voci=[];e.s.push(s);continue}
if(l.startsWith('==')){const o=op(l.slice(2).trim());s={k:'film',id:o.k,L:[]};if(o.cast)s.cast=o.cast.split(',').map(LINO);if(o.at)s.at=o.at.split(',').map(Number);if(o.base)s.base=o.base;if(o.mini)s.mini=+o.mini||o.mini;if(o.foe)s.foe=o.foe;for(const k of ['apre','chiude','giro'])if(o[k])s[k]=o[k];e.s.push(s);continue}
if(l[0]=='*'){const [d,...a]=l.slice(1).trim().split(' ');s.L.push({d,a:a.join(' ')});continue}
const m=l.replace(/^>\s*/,'').match(/^(\w+)(?: (\w+))?: (.+)$/);if(!m)throw Error('copione: '+l);const b={w:LINO(m[1]),em:m[2],t:m[3]};(l[0]=='>'?s.voci:s.L).push(b)}return EP};
/** tutte le battute [chi,testo] */
export const dette=EP=>EP.flatMap(e=>e.s.flatMap(s=>(s.voci||s.L).filter(b=>b.t).map(b=>[b.w,b.t])));
