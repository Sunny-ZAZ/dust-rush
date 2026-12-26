import {TIMBRI_R} from '../src/regine.js';
// Un timbro proprio per ogni personaggio: miscela di voci di base [voce, peso], poi tono e velocità.
// Le voci di base giovani: 2 bella 3 heart 4 jessica 7 nova 9 sarah 10 sky 37-40 e 45-48 (leggere) | 12 echo 14 fenrir 15 liam 18 puck 25 fable 51-52 (leggere)
// MASCHILI, mai per una donna: 11-19 24-27 29 33 34 36 41 43 44 49-52
export const TIMBRI={
lei:[[[3,.55],[4,.25],[48,.2]],1.04,1.03],lui:[[[18,.5],[15,.3],[51,.2]],1.155,1.04],
neve:[[[3,.5],[23,.3],[38,.2]],1.124,.97],notte:[[[6,.45],[10,.55]],1.160,1.03],rame:[[[2,.6],[4,.4]],1.171,1.08],viola:[[[22,.45],[2,.35],[7,.2]],1.193,1.02],
alba:[[[23,.45],[3,.35],[46,.2]],1.249,.96],vespro:[[[20,.4],[6,.3],[9,.3]],1.113,.96],menta:[[[4,.65],[48,.35]],1.173,1.14],lino:[[[25,.55],[15,.45]],1.144,1.03],
cenere:[[[2,.7],[8,.3]],1.070,1.05],filo:[[[18,.75],[52,.25]],1.199,1.1],corallo:[[[31,.35],[3,.65]],1.193,.99],miele:[[[35,.35],[9,.65]],1.12,1],
vetro:[[[7,.5],[2,.5]],1.160,1.03],scacco:[[[21,.55],[4,.45]],1.124,1],orologio:[[[21,.4],[10,.4],[38,.2]],1.249,1.07],ragno:[[[6,.5],[2,.5]],1.070,.94],
drago:[[[4,.6],[2,.2],[48,.2]],1.12,1.16],marea:[[[14,.5],[25,.5]],1.122,1.05],stella:[[[10,.5],[4,.25],[37,.25]],1.17,1.02],rosa:[[[20,.4],[3,.6]],1.204,.98],
valanga:[[[7,.5],[5,.5]],1.070,1],sipario:[[[22,.5],[4,.5]],1.215,1.08],lampo:[[[10,.4],[4,.4],[48,.2]],1.271,1.2],valzer:[[[25,.45],[18,.25],[12,.3]],1.144,1],
trivella:[[[5,.4],[2,.6]],1.091,1.07],luna:[[[23,.4],[6,.3],[3,.3]],1.193,.93],inchiostro:[[[8,.45],[3,.55]],1.113,.96],bilancia:[[[21,.6],[9,.4]],1.102,.99],
ombrello:[[[38,.35],[4,.65]],1.249,1.1],semina:[[[3,.75],[1,.25]],1.171,1.03],dadi:[[[12,.4],[18,.6]],1.155,1.1],carte:[[[10,.45],[2,.35],[39,.2]],1.227,1.13],
tamburo:[[[14,.6],[18,.4]],1.144,1.1],falco:[[[15,.7],[14,.3]],1.122,1.02],sapone:[[[4,.6],[37,.4]],1.06,1.13],gesso:[[[9,.6],[21,.4]],1.182,1],
ancora:[[[16,.45],[14,.55]],1.100,1.03],lanterna:[[[35,.25],[3,.55],[47,.2]],1.13,1],profumo:[[[31,.35],[2,.4],[6,.25]],1.113,.97],pattini:[[[7,.5],[10,.5]],1.249,1.07],
radio:[[[27,.3],[12,.35],[18,.35]],1.155,1.04],razzo:[[[2,.5],[4,.3],[48,.2]],1.260,1.16],muro:[[[11,.4],[15,.6]],1.122,1.02],specchio:[[[1,.5],[10,.5]],1.215,1],
mulino:[[[3,.5],[5,.5]],1.091,1.05],gatto:[[[10,.55],[39,.45]],1.249,1.03],funi:[[[7,.35],[4,.45],[48,.2]],1.19,1.11],cura:[[[24,.35],[25,.3],[15,.35]],1.144,1.03],
te:[[[21,.4],[3,.35],[23,.25]],1.124,.95],origami:[[[10,.4],[3,.35],[38,.25]],1.249,1.03],...TIMBRI_R,lente:[[[2,.45],[4,.30],[23,.25]],1.205,1.07],carillon:[[[23,.4],[37,.3],[2,.3]],1.15,.99],binario:[[[12,.45],[15,.35],[25,.2]],1.122,1],fungo:[[[4,.55],[10,.3],[39,.15]],1.260,1.1],nuvola:[[[7,.4],[4,.35],[3,.25]],1.182,1.07],marmo:[[[9,.45],[22,.3],[5,.25]],1.080,1],vessilli:[[[2,.45],[7,.35],[4,.2]],1.160,1.06],pallone:[[[18,.55],[52,.25],[14,.2]],1.182,1.1],corvo:[[[6,.4],[20,.35],[21,.25]],1.091,.92],
n:[[[21,.55],[3,.45]],1.000,.91],
fornaia:[[[1,.5],[9,.5]],1.09,1.04],sarta:[[[22,.5],[9,.5]],1.12,1.02],pastora:[[[5,.6],[4,.4]],1.10,1.0],erborista:[[[6,.5],[23,.5]],1.08,.96],lavandaia:[[[2,.5],[0,.5]],1.13,1.08],postiglione:[[[7,.6],[1,.4]],1.05,1.07],boscaiolo:[[[14,.5],[16,.5]],1.04,.97],mugnaio:[[[15,.5],[25,.5]],1.08,.98],
zanna:[[[6,.5],[7,.5]],1.02,.98],spina:[[[4,.5],[10,.5]],1.12,1.12],fuliggine:[[[20,.5],[6,.5]],1.04,.90],lama:[[[2,.4],[48,.6]],1.17,1.06]};

import {ALTRE} from '../src/gente2.js';
/* la gente comune e la banda: voci di base diverse, tono e passo propri */
{const F=[1,2,3,5,7,9,10,20,21,22,23,24>30?0:6],U=[12,14,15,16,18,25];['tessitrice','lattaia','vasaia','scrivana','ostetrica','cantiniera','fioraia','candelaia','bibliotecaria','pescatore','fabbro','carrettiere','jinx','brine','nettle','slate','rook','sable','hex','tar','flint','wasp','onyx','cinder','gravel','snare','ash','thistle','giocoliera','burattinaia','acrobata','gelataia','ballerina','suonatrice','pasticcera','barcaiola','attrice','cartolaia','tintora','sellaia','ombrellaia','giostraia','profumiera','spazzacamino','guida','locandiera','mongolfierista','bandista'].forEach((k,i)=>{const m=i>8&&i<12,L=m?U:F;TIMBRI[k]=[[[L[i*5%L.length],.55],[L[(i*7+3)%L.length],.45]],m?1.02+.03*(i%3):+(1.01+(i*37%17)/100).toFixed(3),+((i>27?1.03:.92)+(i*29%19)/100).toFixed(3)]})}
/* le sessanta nuove: spietate basse e lente, banda ruvida, gentili chiare, burlone svelte. Miscele di tre voci, tutte diverse */
{const F=[1,2,3,5,6,7,9,10,20,21,22,23],Y=[4,10,39,37,48,47,2];ALTRE.forEach((c,i)=>{const g=i<10||i>59?0:i<30?1:i<50?2:3,L=g==3?Y:F,n=L.length;TIMBRI[c.id]=[[[L[i*5%n],.5],[L[(i*7+3)%n],.3],[F[(i*11+5)%12],.2]],+([.95,1.0,1.07,1.17][g]+(i*37%11)/100).toFixed(3),+([.88,.98,.94,1.1][g]+(i*29%11)/100).toFixed(3)]})}

/* chi era tutta su voci sbagliate riparte da un tono naturale; chi suonava troppo grave sale */
for(const [k,p] of Object.entries({jazz:1.04,kiki:1.02,hattie:1.03,lottie:1.02,roxie:1.18,tibby:1.12,cleo:.95,bonnie:1.10,gigi:1.13,mitzi:1.15,pyra:1.08,briar:1.10,merrin:1.12,maul:1.06,jolie:1.19,dottie:1.21}))TIMBRI[k][1]=p;

/* la gente di Thalassia */Object.assign(TIMBRI,{talassa:[[[21,.4],[7,.35],[6,.25]],1.10,.93],murena:[[[5,.45],[22,.3],[9,.25]],1.13,1.02],lune:[[[10,.45],[4,.35],[2,.2]],1.24,1.07]});
/* il fattore di cui salgono quelle troppo gravi per una ragazza */
export const SALE={zanna:1.233,tar:1.199,candelaia:1.199,bibliotecaria:1.199,sloane:1.199,malice:1.18,viper:1.18,wraith:1.18,requiem:1.18,valanga:1.163,ballerina:1.163,drusilla:1.163,knox:1.163,erborista:1.146,jinx:1.146,flint:1.146,gelataia:1.146,guida:1.146,ruin:1.146,obsidian:1.146,phoebe:1.146,sylvie:1.146,spazzacamino:1.13,havoc:1.13,scorn:1.13,mordant:1.13,widow:1.13,winnie:1.13,notte:1.115,ragno:1.115,fioraia:1.115,nyx:1.115,belladonna:1.115,vandal:1.115,grit:1.115};for(const k in SALE)TIMBRI[k][1]=+(TIMBRI[k][1]*SALE[k]).toFixed(3);
