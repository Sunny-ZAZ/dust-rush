// Quanta gente c'e' in giro: dipende dall'ora, dal giorno della settimana, dalle feste e dal tempo
const curva=(P,h)=>{for(let i=1;i<P.length;i++)if(h<=P[i][0]){const [a,x]=P[i-1],[b,y]=P[i],u=(h-a)/(b-a);return x+(y-x)*u*u*(3-2*u)}return P[P.length-1][1]};
const FERIALE=[[0,.16],[2,.06],[5,.05],[6.5,.28],[8,1],[9.3,.9],[10.5,.62],[12.2,.80],[13.2,1],[14.5,.72],[16,.70],[17.8,1.12],[19.5,1.1],[21,.72],[22.5,.42],[24,.16]],FINE=[[0,.34],[2,.12],[6,.04],[8,.22],[10,.68],[12.5,.95],[14,.85],[16.5,1.28],[19.5,1.35],[21.5,1.0],[23,.62],[24,.34]];
/** feste: molta piu' gente la sera; a Capodanno si resta fuori fino a tardi, la mattina di Natale si sta a casa */
const FESTA={capodanno:[[0,1.5],[1.5,1.2],[4,.2],[9,.15],[14,.6],[19,.9],[22,1.4],[24,1.6]],natale:[[0,.2],[7,.05],[10,.35],[13,.15],[16,.9],[19,1.35],[21.5,.9],[24,.2]],halloween:[[0,.7],[3,.1],[7,.2],[9,.9],[16,1],[19,1.5],[22,1.45],[24,.7]],valentino:[[0,.2],[5,.05],[8,.9],[13,1],[18,1.3],[20.5,1.4],[23,.6],[24,.2]]};
const TEMPO={sole:1,caldo:1.05,pioggia:.42,freddo:.66,neve:.5};
export const densita=(h,tempo,w=0,festa='')=>{const P=FESTA[festa]||(w>4?FINE:FERIALE);let k=curva(P,h)*(TEMPO[tempo]??1);/* col gran caldo si esce meno a mezzogiorno */if(tempo=='caldo'&&h>12&&h<16)k*=.75;if(festa&&!FESTA[festa])k*=1.2;return k};
/** dove si va: scuola e universita' nei feriali di giorno, parchi e piazze nel fine settimana */
export const luogoK=(t,h,w,tempo)=>{const we=w>4,pio=tempo=='pioggia';if(t=='u'||t=='k')return we?.25:h>7.5&&h<18.5?1.25:.3;if(t=='v')return .45;if(t=='p'||t=='j')return pio?.25:we&&h>9&&h<20?1.3:h>21||h<6?.25:.8;if(t=='z')return pio?.5:we||h>17?1.25:.95;if(t=='g')return pio?.1:h>9&&h<21?.8:.15;if(t=='s')return .6;return t=='c'?1.15:.9};
