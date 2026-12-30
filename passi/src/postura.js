// Postura e passo: come sta in piedi e cammina davvero una persona. Curve di anca, ginocchio e piede dalle misure del passo umano.
// Il modello guarda −z; la sua destra e' +x. Piegare in avanti: busto x negativa, coscia x positiva, ginocchio x negativa
const {sin,cos,PI,asin,hypot,tanh,max,min}=Math,G=PI/180,TAU=2*PI;
const m=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],inv=a=>[-a[0],-a[1],-a[2],a[3]],X=a=>[sin(a/2),0,0,cos(a/2)],Y=a=>[0,sin(a/2),0,cos(a/2)],Z=a=>[0,0,sin(a/2),cos(a/2)],E=(x,y,z)=>m(m(X(x),Y(y)),Z(z));
/* curva chiusa e morbida fra dieci punti (gradi) */const giro=P=>{const n=P.length;return u=>{u=((u%1)+1)%1*n;const i=u|0,f=u-i,a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];return(b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a))))*G}};
const PASSO={anca:giro([28,24,15,5,-4,-10,-4,14,27,31]),gin:giro([5,16,16,9,6,14,40,60,46,14]),pie:giro([19,1,0,0,-5,-27,-58,-46,-10,14])};
const CORSA={anca:giro([34,28,13,-3,-12,-4,20,42,48,42]),gin:giro([18,36,38,24,18,52,88,92,58,24]),pie:giro([4,0,0,-12,-48,-84,-92,-58,-14,5])};
const LG=.82,HW=.085;
/** gamba: coscia, ginocchio e piede coerenti; f e k angoli, psi apertura, out punta in fuori, pit piede */
const gamba=(o,s,h,f,k,psi,out,pit)=>{const c=m(m(Z(psi),Y(out)),X(f)),g=X(-k);o[s+'t']=m(inv(h),c);o[s+'k']=g;o[s+'p']=m(inv(m(c,g)),m(Y(out),X(pit)))};
/** in piedi: il peso sta su una gamba e ogni tanto passa all'altra, spalle e bacino si compensano, il respiro muove tutto */
export function ritto(t){const w=tanh(2.4*sin(t*.21+1)+1.1*sin(t*.093)),re=sin(t*1.5),on=sin(t*.63)*.5+sin(t*.37+2)*.5,ro=.062*w,ya=.05*w+on*.012,dx=.022*w+on*.004,o={};const h=m(m(Y(ya),Z(ro)),X(-.012));o.h=h;for(const [s,g] of[['r',1],['l',-1]]){const a=(1+g*w)/2,k=.17-.12*a,fz=.020-.022*a;gamba(o,s,h,k/2+fz/LG,k,asin((g*(.108-HW)-dx)/LG),-g*(.20-.06*a),0)}
o.s=E(.006,-ya*.5,-ro*.55);o.c=E(.004+.010*re,-ya*.7,-ro*.95);o.u=E(-.018-.006*re,-ya*.3,-ro*.35);o.n=E(-.030,on*.03,ro*.45);o.e=E(.050,on*.05,ro*.35+.012*on);
for(const [s,g] of[['r',1],['l',-1]]){const l=sin(t*.8+g)*.012;o[s+'s']=E(0,0,g*(.030-.010*re));o[s+'a']=E(-.05+l,g*.30,-g*(1.325+ro*g*.5));o[s+'f']=E(0,g*(.20+.05*g*w+l),0);o[s+'m']=E(0,g*.06,-g*.05)}o.x=[dx,0,0,0];return o}
/** in cammino: u fase del passo (0 = tallone destro a terra); st: 1 donna, 0 uomo */
export function cammino(u,st=1,vel=0){const C=vel?CORSA:PASSO,o={},c1=cos(TAU*u),s1=sin(TAU*u);/* bacino: gira col passo, scende dalla parte della gamba in volo, va sopra al piede d'appoggio */const ya=c1*(vel?.10:.085),ro=s1*(vel?.05:.045+.030*st)-0,dx=s1*(vel?.010:.020),le=vel?-.23:-.030;const h=m(m(Y(ya),Z(ro)),X(le*.45));o.h=h;const T=[0,0];[['r',1,u],['l',-1,u+.5]].forEach(([s,g,p],i)=>{const base=vel?.03:.078-.030*st;gamba(o,s,h,C.anca(p),C.gin(p),asin((g*(base-HW)-dx)/LG),-g*(vel?.03:.085),C.pie(p));const q=((p%1)+1)%1;/* le dita restano a terra mentre il tallone si alza */T[i]=max(0,-C.pie(p))*(q<.36?1:max(0,1-(q-(vel?.42:.58))/.12<1?1-max(0,(q-(vel?.42:.58))/.12):1))*.85});
const osc=sin(TAU*2*u);o.s=E(le*.30+.010,-ya*.7,-ro*.6);o.c=E(le*.30+.004,-ya*1.0,-ro*.55);o.u=E(le*.15-.03,-ya*.5,-ro*.15);o.n=E(-le*.45-.05,ya*.7,ro*.2);o.e=E(-le*.35+.045+osc*.008,ya*.5,ro*.1);
for(const [s,g,p] of[['r',1,u],['l',-1,u+.5]]){const f=-cos(TAU*(p-.04)),av=vel?.12+.52*f:.0+(.34-.03*st)*f;/* il braccio va con la gamba opposta */o[s+'s']=E(0,g*f*.05,g*.02);o[s+'a']=E(av,g*(.34+.10*st),-g*(vel?1.18:1.30));o[s+'f']=E(0,g*(vel?1.45+.18*f:.26+.16*f),0);o[s+'m']=E(0,g*.08,-g*.04)}
o.x=[dx,vel?.045*max(0,sin(TAU*2*(u-.40))):0,T[1],T[0]];return o}
/** quanto spazio fa un giro intero: si misura sul piede appoggiato */
export const falcata=vel=>{const C=vel?CORSA:PASSO,z=p=>.41*(sin(C.anca(p))+sin(C.anca(p)-C.gin(p))),a=.12,b=vel?.32:.42;return(z(a)-z(b))/(b-a)};
/** i gesti da fermi: braccia e testa dell'attore, corpo in equilibrio nostro */
export const FERMI=new Set('idle_talking idle_foldarms idle_listening idle_talkingphone idle_shakeoff greeting clapping salute yes reject confused singing'.split(' '));
export const sopra=(c,t)=>{const o=ritto(t),cu=m(c.c,c.u);for(const s of'lr'){o[s+'s']=m(cu,c[s+'s']);for(const k of'afm')o[s+k]=c[s+k]}o.e=m(o.e,c.e);return o};
