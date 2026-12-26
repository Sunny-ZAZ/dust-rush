// Dove stanno i regni: un castello con la sua regina per ogni terra, i villaggi e le stradine che li uniscono. Solo dati, senza costruire niente
const S=Math.sin,C=Math.cos,H=Math.hypot,PI=Math.PI;
/* id, nome, dove, raggio delle mura, verso del portone (un punto), regina, riga per la mappa */
export const REGNI=[
['prati','Castello di Girasole',255,250,19,[322,262],'rosalind','La regina del grano e dei mulini'],
['giardino','Castello di Petali',165,440,18,[150,380],'ottilie','La regina dei fiori giganti'],
['laguna','Castello di Conchiglia',-476,-94,18,[-380,-138],'nerissa','La regina delle maree basse'],
['bosco','Castello di Vetro',-316,-106,17,[-374,-134],'sylvaine','La regina che non dorme mai'],
['gole','Castello di Sabbia',270,-235,20,[342,-248],'zahra','La regina del vento secco'],
['vette','Castello d’Inverno',-238,-272,18,[-262,-326],'hesper','La regina della prima neve']
].map(([id,n,x,z,R,v,q,d])=>{const l=H(v[0]-x,v[1]-z),gx=(v[0]-x)/l,gz=(v[1]-z)/l,ro=Math.atan2(gz,-gx),c=C(ro),s=S(ro);/* nel progetto il portone guarda verso −u */const L=(u,w)=>[x+u*c+w*s,z-u*s+w*c];return{id:'c_'+id,terra:id,n,x,z,R,ro,q,d,L,cancello:L(-R-3,0),fuori:v,corte:L(-R*.34,0),udienza:L(-R*.66,0),porta:L(R*.02,0)}});
/** chi regna dove: la fortezza e il castello dei gemelli c'erano già */
export const REGINE={prati:'rosalind',giardino:'ottilie',laguna:'nerissa',bosco:'sylvaine',gole:'zahra',vette:'hesper',rocca:'vesna'};
/* id, nome, dove, raggio, quante case, che cosa ha di suo, riga */
export const VILLAGGI=[
['ditale','Thimbleton',235,350,24,9,'serra','Tetti a punta e zucche enormi'],
['foglia','Amberfell',392,115,24,9,'campanile','Una campana per ogni foglia caduta'],
['mulino','Windhollow',-300,300,26,10,'mulino','Il mulino non si ferma mai'],
['canne','Reedham',-372,180,23,8,'faro','Reti ad asciugare e un piccolo faro'],
['polvere','Dustwell',372,-190,24,9,'pozzo','Il pozzo più fresco dei Colli'],
['brina','Frostgate',-165,-305,23,8,'forno','Pane caldo tutto l’inverno'],
['scoria','Cinderford',170,-380,23,8,'forgia','Chi è rimasto dopo l’incendio']
].map(([id,n,x,z,R,c,k,d])=>({id:'v_'+id,n,x,z,R,c,k,d}));
/* stradine: più strette delle strade vere. Dal cancello alla via, dai villaggi ai castelli, e qualche giro per i campi */
export const VIOTTOLI=[...REGNI.map(r=>[r.cancello,[(r.cancello[0]*.5+r.fuori[0]*.5)+3,(r.cancello[1]*.5+r.fuori[1]*.5)-3],r.fuori]),
[[235,350],[262,322],[270,296],REGNI[0].cancello],[[235,350],[206,352],[176,372],[150,380]],[[392,115],[424,96],[446,60],[452,10]],[[392,115],[352,132],[318,110],[290,70],[262,30]],[[-300,300],[-268,262],[-222,236],[-180,214]],[[-300,300],[-338,330],[-330,370],[-280,372]],[[-372,180],[-410,190],[-448,172],[-468,130]],[[-372,180],[-330,196],[-296,232],[-300,300]],[[372,-190],[410,-170],[424,-124],[430,-60]],[[372,-190],[330,-180],[296,-160],[262,-120]],[[-165,-305],[-192,-322],[-226,-330],[-262,-326]],[[-165,-305],[-158,-336],[-172,-368],[-160,-394]],[[170,-380],[196,-344],[222,-306],[262,-296]],[[170,-380],[140,-412],[100,-420]],[[318,268],[352,300],[340,342],[300,356],[235,350]],[[8,396],[60,440],[110,438],[150,380]]];
/** quanto manca al selciato di un cortile o di una piazza: 0 = ci sei sopra */
export const selciato=(x,z)=>{let m=9;for(const r of REGNI){const d=H(x-r.x,z-r.z);if(d<r.R+14)m=Math.min(m,d-r.R*.92)}for(const v of VILLAGGI){const d=H(x-v.x,z-v.z);if(d<20)m=Math.min(m,d-7.4)}return Math.max(0,m+.35*S(x*1.7+z)*C(z*1.3))};
const PALAZZO_={id:'c_abisso',terra:'abisso',n:'Palazzo di Madreperla',x:530,z:490,R:20};
/** quale luogo è questo, se siamo a casa di qualcuno */
export const luogo=(x,z,m=14)=>{if(H(x-530,z-490)<30)return PALAZZO_;for(const r of REGNI)if(H(x-r.x,z-r.z)<r.R+m)return r;for(const v of VILLAGGI)if(H(x-v.x,z-v.z)<v.R+m)return v;return null};
