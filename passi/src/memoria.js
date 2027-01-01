// La memoria: ogni persona ricorda cosa e' successo con te, quante volte, com'e' finita e con che scarpe; e quando vi rivedete te lo dice
import {frase,chiave} from './mosse.js';
const nomi={cinghie:'i sandali coi cinturini',gw:'i sandali coi cinturini',blocco:'i sandali col tacco largo',gu:'i sandali col tacco largo',plateau:'gli stivali con la zeppa',gs:'gli stivali con la zeppa',loafer:'i mocassini con la suola grossa',gt:'i mocassini con la suola grossa',calcio:'le scarpe da calcio',gr:'le scarpe da calcio',spillo:'i tacchi a spillo',gp:'i tacchi a spillo',tacchi:'le scarpe col tacco',ge:'le scarpe col tacco',gi:'le scarpe col tacco',sf:'le scarpe col tacco',corazza:'gli anfibi corazzati',gq:'gli anfibi corazzati',anfibi:'gli anfibi',texani:'gli stivali texani',stivali:'gli stivali',ciabatte:'le ciabatte',casa:'le ciabatte',pigiama:'le ciabatte',notte:'le ciabatte',zoccoli:'gli zoccoli',sabot:'i sabot',baggy:'le sneakers',largo2:'le sneakers',skate:'le sneakers',sneaker:'le sneakers',alta:'le sneakers alte',ha:'le sneakers',campana:'le sneakers basse',retro:'le sneakers basse',jorts:'le sneakers basse',gonnina:'le sneakers basse',gn:'le sneakers basse',go:'le sneakers basse',gj:'le sneakers basse',balletto:'le ballerine coi cinturini',capri:'le ballerine coi cinturini',gk:'le ballerine coi cinturini',gm:'le ballerine coi cinturini',ginnica:'i sabot da ginnastica',hb:'le sneakers',vx:'le scarpe da pallavolo',vy:'le scarpe da pallavolo',kx:'le scarpe da basket',ky:'le scarpe da basket',vestito:'le ballerine',camicia:'le ballerine',collant:'le scarpe col cinturino',gb:'le scarpe col cinturino'};
/** chi e': le persone della storia per nome, chi passa per strada per il suo numero (e' sempre la stessa persona) */
export const chiE=p=>{const k=chiave(p);if(p.chi&&p.chi==k)return k;const n=p.gente?.n??p.dati?.n;return n==null?null:'p'+n};
const tutte=G=>G.S.mem??={};
export const memoria=(G,p)=>tutte(G)[typeof p=='string'?p:chiE(p)]||null;
/** tipo: p calpestato, k schiacciato del tutto, r ti sei arreso, s l'hai schivata, h ti ha tenuto in mano */
export function ricorda(G,p,tipo,o={}){const k=chiE(p);if(!k||p.bimbo)return;const M=tutte(G),m=M[k]??={n:0,k:0,r:0,s:0,h:0};if(tipo=='p'||tipo=='k'||tipo=='r')m.n++;if(tipo!='p')m[tipo]=(m[tipo]||0)+1;
/* uno schiacciamento si ricorda piu' di una passeggiata in mano fatta subito dopo */
if(!(tipo=='h'&&m.nuovo&&m.u!='h'))m.u=tipo;m.nuovo=1;m.g=G.S.giorno_||0;m.t=Date.now();if(tipo!='h'&&tipo!='s'){const s=nomi[String(p.abito||p.id||'').replace(/^(aera|madre|g)_/,'')];m.sc=s||''}
/* per strada passa tanta gente: si tengono le ultime quaranta */
const P=Object.keys(M).filter(q=>/^p\d/.test(q));if(P.length>40){P.sort((a,b)=>M[a].t-M[b].t);delete M[P[0]]}}
/** la frase di chi si ricorda: una volta sola per ogni cosa nuova successa */
export function richiamo(G,p){if(p.bimbo)return null;const m=memoria(G,p);if(!m?.nuovo)return null;const u=p.uomo?'h':m.u,c=u=='h'?'mh':u=='s'?'ms':m.n>=6&&Math.random()<.45?'mn':u=='k'?'mk':u=='r'?'mr':'ma',t=frase(p,c);if(t)m.nuovo=0;return t}
const volte=n=>n==1?'una volta':n+' volte';
/** due righe per il telefono */
export function racconto(G,k){const m=memoria(G,k);if(!m)return'';const d=(G.S.giorno_||0)-m.g,q=d<=0?'oggi':d==1?'ieri':d+' giorni fa',L=[];if(m.n)L.push('ti ha calpestato '+volte(m.n)+(m.sc?`, l'ultima con ${m.sc}`:''));if(m.k)L.push('sei rimasto schiacciato '+volte(m.k));if(m.r)L.push('ti sei arreso '+volte(m.r));if(m.s)L.push("l'hai schivata "+volte(m.s));if(m.h)L.push('ti ha tenuto in mano '+volte(m.h));return L.length?'Si ricorda: '+L.join(' · ')+' · ultimo incontro '+q:''}
/** chi non e' tra le amicizie ma si ricorda di te */
export function altriRicordi(G,nomi_){const M=tutte(G),L=[];for(const k in nomi_)if(M[k])L.push([nomi_[k],racconto(G,k)]);const P=Object.keys(M).filter(q=>/^p\d/.test(q));if(P.length)L.push(['Gente per strada',`${P.length==1?'Una persona si ricorda':P.length+' persone si ricordano'} di te`]);return L}
