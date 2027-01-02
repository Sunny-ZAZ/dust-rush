// Versi da anime: risatine, gridolini, insulti brevi in giapponese (voci originali, sintetiche) e i rumori delle scene esagerate
import {clip_} from './suoni.js';import {scritta} from './fumetto.js';
const N={rid:5,sfo:4,ins:10,sch:4},KANA={ins:['よわっ!','虫けら','つまんない','へなちょこ!','ばーか!','邪魔よ','ぺったんこ!','もう終わり?','ゴミ','無駄無駄!'],sch:['汚い','ふんっ!','げえっ','はあ?'],rid:['あははは!','ふふふ','おほほほ!','ぷっ','くすくす']},ult={};
const voce=p=>{const k=p.chi||p.id||'x';let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return{aera:'a',amber:'b',madre:'c',prof:'c',juno:'d'}[k]||'abcd'[h%4]};
/** un verso, solo se non sta gia' parlando */
export const verso=(G,p,c,P,g=.55)=>{if(G.R?.bot||!p||p.voce||p.uomo||p.bimbo||p.gentile||G.t-(G.verT??-9)<1.5)return;G.verT=G.t;let i;do i=Math.random()*N[c]|0;while(i===ult[c]);ult[c]=i;clip_('j'+voce(p)+'_'+c+i,g);if(P&&KANA[c])scritta(G,P,KANA[c][i],{col:c=='rid'?'#ff8fb8':c=='sch'?'#b79cf0':'#ffffff',dim:.46,dur:1.1})};
export const rumore=(n,g=.6)=>clip_('a_'+n,g);
