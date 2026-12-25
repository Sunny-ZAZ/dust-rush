// I movimenti di ciascuno: uno spartito a testa per il piede, le braccia, il gesto che segue e il modo di sedersi. Nessuno è uguale a un altro (lo controlla tools/mosse.mjs)
const S=Math.sin,PI=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
/* ---- braccia e busto mentre il piede lavora ---- */
export const BRACCIA={
giu:t=>({s:[-.04,0,.02*S(t*1.3)]}),
fianchi:t=>({ra:[-.22,-.1,-.92],rf:[0,1.5,0],la:[-.22,.1,.92],lf:[0,-1.5,0],s:[-.04,.05*S(t*1.6),0],e:[-.14,.08*S(t*1.1),.06]}),
conserte:t=>({ra:[.40,.55,-1.12],rf:[0,1.62,.1],la:[.34,-.55,1.12],lf:[0,-1.62,-.1],s:[.03,.05*S(t*1.1),.03],e:[-.10,.12*S(t*.8),.07]}),
dietro:t=>({ra:[-.52,0,-1.06],rf:[0,.95,0],la:[-.52,0,1.06],lf:[0,-.95,0],s:[-.08,.07*S(t*1.4),0],e:[-.20,.10*S(t*.9),.10]}),
aperte:t=>({ra:[.05,0,-.30+.12*S(t*3)],rf:[0,.25,0],la:[.05,0,.30+.12*S(t*3)],lf:[0,-.25,0],s:[-.03,0,.06*S(t*3)],e:[-.10,0,.05*S(t*3)]}),
alte:t=>({ra:[2.35+.15*S(t*5),0,-.62],rf:[0,.5,0],la:[2.35-.15*S(t*5),0,.62],lf:[0,-.5,0],s:[.06,0,.05*S(t*2.5)],e:[-.06,0,0]}),
pugni:t=>({ra:[-.42,0,-1.0],rf:[0,1.15,0],la:[-.42,0,1.0],lf:[0,-1.15,0],s:[-.20,0,0],c:[-.12,0,0],e:[-.10,.10*S(t*7),0]}),
nuca:t=>({ra:[1.95,.65,-.55],rf:[0,2.15,0],la:[1.95,-.65,.55],lf:[0,-2.15,0],s:[.08,.06*S(t*1.2),0],e:[.04,.10*S(t*.8),0]}),
mento:t=>({ra:[1.02,.45,-1.02],rf:[0,2.05,0],la:[.30,-.5,1.12],lf:[0,-1.6,0],s:[-.10,.03*S(t),0],e:[-.22,-.10,.12]}),
unghie:t=>({ra:[.72,.25,-1.0],rf:[0,1.75,.2+.15*S(t*2.2)],la:[-.2,.1,.95],lf:[0,-1.4,0],s:[.04,.03*S(t*.9),0],e:[-.20,-.22,.06]}),
danza:t=>({ra:[1.55+.25*S(t*3),0,-.45],rf:[0,.7,0],la:[-.10,0,.40-.12*S(t*3)],lf:[0,-.5,0],s:[0,.10*S(t*3),.07*S(t*3)],e:[.02,.12*S(t*3),.10]}),
bilico:t=>({ra:[.10,0,-.12+.28*S(t*4.6)],rf:[0,.1,0],la:[.10,0,.12+.28*S(t*4.6)],lf:[0,-.1,0],s:[0,0,.12*S(t*4.6)],e:[-.08,0,-.10*S(t*4.6)]}),
tasche:t=>({ra:[-.12,.05,-1.12],rf:[0,.85,.1],la:[-.12,-.05,1.12],lf:[0,-.85,-.1],s:[.05,.06*S(t*1.2),0],e:[.02,.20*S(t*.7),.05]}),
dito:t=>({ra:[.78,.15,-1.12],rf:[0,.35+.12*S(t*6),0],la:[-.22,.1,.92],lf:[0,-1.5,0],s:[-.18,-.08,0],e:[-.24,-.05,0]}),
naso:t=>({ra:[-.22,-.1,-.92],rf:[0,1.5,0],la:[.1,0,1.18],lf:[0,-.4,0],s:[.10,.12,0],e:[.22,.42+.05*S(t*.9),0]}),
cuore:t=>({ra:[.62,.62,-1.10],rf:[0,1.95,0],la:[.62,-.62,1.10],lf:[0,-1.95,0],s:[-.05,.04*S(t*1.7),0],e:[-.12,.05*S(t*1.7),.10]}),
gonna:t=>({ra:[.06,0,-.92+.06*S(t*3)],rf:[0,.55,0],la:[.06,0,.92+.06*S(t*3)],lf:[0,-.55,0],s:[-.12,0,.05*S(t*3)],e:[-.24,0,.08*S(t*1.5)]}),
regia:t=>({ra:[.30+.05*S(t*2),0,-1.0],rf:[0,1.15,0],la:[.30-.05*S(t*2),0,1.0],lf:[0,-1.15,0],s:[-.03,.10*S(t*2.5),0],e:[-.04,.12*S(t*2.5),0]}),
bocca:t=>({ra:[.95,.55,-1.0],rf:[0,2.25,0],la:[.1,-.2,1.16],lf:[0,-.8,0],s:[-.08,0,.03*S(t*2)],e:[-.10,.08*S(t*1.3),.08]})};
/* ---- gesti brevi: [durata, posa(t), faccia] ---- */
const g=(d,em,p)=>({d,em,p}),FI={la:[-.22,.1,.92],lf:[0,-1.5,0]};
export const GESTI_={
ride:g(1.9,'risata',t=>({ra:[1.0,.2,-1.0],rf:[0,2.1,.1],...FI,s:[.10+.03*S(t*16),0,0],e:[.16+.04*S(t*16),.12,.06]})),
piega:g(2.0,'risata',t=>({ra:[.35,.5,-1.12],rf:[0,1.7,0],la:[.35,-.5,1.12],lf:[0,-1.7,0],s:[-.42+.05*S(t*15),0,0],c:[-.15,0,0],e:[.10+.05*S(t*15),.1,0]})),
unghie:g(2.3,'noia',t=>BRACCIA.unghie(t)),
dito:g(1.7,'ironico',t=>({ra:[.80,.1,-1.08],rf:[0,.55+.12*S(t*5),0],...FI,s:[-.22,-.06,0],e:[-.26,-.05,.04]})),
no:g(1.8,'ironico',t=>({ra:[1.05,.05,-.95],rf:[0,1.55,.13*S(t*6)],...FI,e:[-.10,.26*S(t*4.5),.06]})),
sbadiglio:g(2.4,'noia',t=>{const k=S(cl(t/2.4)*PI);return{ra:[.85+.2*k,.5,-1.0],rf:[0,2.2,0],la:[1.9*k,0,1.1-.5*k],lf:[0,-.7,0],s:[.14*k,0,0],e:[.24*k,.05,.08]}}),
spalle:g(1.6,'dubbio',t=>{const k=S(cl(t/1.6)*PI);return{ra:[.25*k,0,-1.05],rf:[0,1.55*k+.2,.5*k],la:[.25*k,0,1.05],lf:[0,-1.55*k-.2,-.5*k],c:[.06*k,0,0],e:[-.05,0,.18*k]}}),
polvere:g(1.7,'sollievo',t=>({ra:[.75,.35,-1.12],rf:[0,1.2+.30*S(t*13),0],la:[.75,-.35,1.12],lf:[0,-1.2+.30*S(t*13),0],e:[-.16,0,0]})),
capelli:g(1.8,'ironico',t=>{const k=ss(.2,.7,t)*(1-ss(1.0,1.5,t));return{ra:[1.0+.7*k,.3,-.75+.35*k],rf:[0,2.1-.9*k,0],s:[.06*k,.14*k,0],e:[.12*k,.34*k-.10,.12*k]}}),
inchino:g(2.1,'ironico',t=>{const k=S(cl(t/2.1)*PI);return{ra:[.25+.5*k,.5*k,-1.0],rf:[0,1.3*k+.3,0],la:[-.4*k,0,.62],lf:[0,-.3,0],s:[-.55*k,0,0],c:[-.18*k,0,0],e:[-.10*k,0,0]}}),
applaude:g(1.8,'gioia',t=>({ra:[.95,.30+.22*S(t*15),-1.02],rf:[0,1.05,0],la:[.95,-.30-.22*S(t*15),1.02],lf:[0,-1.05,0],s:[-.05,.05*S(t*3),0],e:[.05,0,.10*S(t*3)]})),
muscoli:g(1.8,'deciso',t=>({ra:[.15,0,-.10+.05*S(t*6)],rf:[0,2.1+.12*S(t*6),0],la:[.15,0,.10-.05*S(t*6)],lf:[0,-2.1-.12*S(t*6),0],s:[.08,0,0],e:[.08,.30*S(t*2.6),0]})),
zitto:g(1.7,'ironico',t=>({ra:[1.12,.42,-1.02],rf:[0,2.08,0],...FI,s:[-.16,.04*S(t*2),0],e:[-.18,.05*S(t*2),.10]})),
soffia:g(1.8,'sorriso',t=>({ra:[1.05,.42,-1.0],rf:[0,1.75,.45],...FI,s:[-.08-.06*ss(.6,1,t),0,0],e:[-.08+.12*ss(.3,.6,t)-.16*ss(.7,1,t),-.06,0]})),
conta:g(2.2,'pensa',t=>({ra:[.75,.2,-1.05],rf:[0,1.65,.2+.2*S(t*7)],la:[.72,-.45,1.1],lf:[0,-1.45+.12*S(t*7),0],e:[-.22,.06*S(t*3.5),.05*S(t*3.5)]})),
saluta:g(1.8,'sorriso',t=>({ra:[2.1,0,-.62],rf:[0,.75+.45*S(t*10),0],e:[.02,-.10,.10],s:[0,0,.05]})),
baciamano:g(1.8,'ironico',t=>{const k=ss(.6,1.1,t);return{ra:[1.1-.1*k,.45-.35*k,-1.0+.2*k],rf:[0,2.2-1.7*k,.2*k],...FI,e:[-.04+.08*k,-.08,.12]}}),
scusa:g(2.2,'triste',t=>({ra:[.88,.52,-1.08],rf:[0,1.75,0],la:[.88,-.52,1.08],lf:[0,-1.75,0],s:[-.26-.05*S(t*3),0,0],e:[-.20,.04*S(t*3),0]})),
cuore:g(2,'dolce',t=>BRACCIA.cuore(t)),
lontano:g(2.2,'curioso',t=>({ra:[1.72,.45,-.72],rf:[0,1.75,0],...FI,s:[.02,.22*S(t*1.5),0],e:[.02,.32*S(t*1.5),0]})),
mento:g(2.2,'pensa',t=>BRACCIA.mento(t)),
pugno:g(1.7,'rabbia',t=>({ra:[1.35+.12*S(t*17),0,-.72],rf:[0,1.35,0],la:[-.42,0,1.0],lf:[0,-1.15,0],s:[-.14,0,0],e:[-.02,.05*S(t*17),0]})),
nocche:g(2,'deciso',t=>({ra:[.82,.55,-1.08],rf:[0,1.55+.10*S(t*8),0],la:[.82,-.55,1.08],lf:[0,-1.55-.10*S(t*8),0],s:[-.05,0,0],e:[-.02,0,.22*S(t*4)]})),
collo:g(2,'noia',t=>({ra:[1.8,.6,-.5],rf:[0,2.2,0],la:[-.1,0,1.18],lf:[0,-.4,0],s:[.05,0,0],e:[.10*S(t*3),.10*S(t*1.5),.30*S(t*3)]})),
regia:g(2.2,'gioia',t=>BRACCIA.regia(t)),
onda:g(2.2,'gioia',t=>({ra:[.1,0,-.35+.18*S(t*3)],rf:[0,.35+.15*S(t*3-1),0],la:[.1,0,.35+.18*S(t*3+PI*.8)],lf:[0,-.35+.15*S(t*3+PI*.8-1),0],s:[0,0,.12*S(t*2.5)],e:[0,.1*S(t*2.5),.12*S(t*2.5)]})),
evviva:g(1.7,'gioia',t=>({ra:[2.55,0,-.55+.12*S(t*12)],rf:[0,.3,0],la:[2.55,0,.55+.12*S(t*12)],lf:[0,-.3,0],s:[.10,0,.04*S(t*6)],e:[.16,0,0]})),
stira:g(2.3,'sollievo',t=>{const k=S(cl(t/2.3)*PI);return{ra:[2.6*k,0,-1.1+.4*k],rf:[0,.6,0],la:[2.6*k,0,1.1-.4*k],lf:[0,-.6,0],s:[.16*k,0,.10*S(t*2)*k],e:[.2*k,0,0]}}),
cornice:g(2,'curioso',t=>({ra:[1.15,.25,-.95],rf:[0,1.15,.3],la:[1.15,-.25,.95],lf:[0,-1.15,-.3],s:[-.05,.06*S(t*2),0],e:[-.10,.08*S(t*2),.12]})),
orecchio:g(2,'curioso',t=>({ra:[1.55,.55,-.60],rf:[0,2.1,0],...FI,s:[-.24,-.12,0],e:[-.10,-.30,.24]})),
asciuga:g(1.8,'sollievo',t=>({ra:[1.65,.55-.35*ss(.4,1.2,t),-.70],rf:[0,1.95,0],...FI,s:[.05,0,0],e:[.10,.10,0]})),
prende:g(2.1,'ironico',t=>({ra:[.9,.2,-1.0],rf:[0,1.2,.4],la:[.9,-.2,1.0],lf:[0,-1.2,-.4],s:[-.05,.10*S(t*2.2),0],e:[-.12,.22*S(t*2.2),0]})),
tamburo:g(1.9,'sorriso',t=>({ra:[.45+.2*Math.max(0,S(t*12)),.1,-1.1],rf:[0,1.2,0],la:[.45+.2*Math.max(0,-S(t*12)),-.1,1.1],lf:[0,-1.2,0],e:[-.06*S(t*12),0,.10*S(t*6)]})),
civetta:g(2,'ironico',t=>({ra:[1.0,.6,-.95],rf:[0,2.25,0],la:[-.1,0,.75],lf:[0,-.5,0],s:[0,.14,.06],e:[-.02,-.30+.1*S(t*2),.18]})),
trema:g(1.6,'sforzo',t=>({ra:[.3,.6,-1.1],rf:[0,1.9,0],la:[.3,-.6,1.1],lf:[0,-1.9,0],s:[-.12,.05*S(t*26),0],e:[-.08,.05*S(t*26),0]}))};
const BASE={ra:[0,0,-1.24],la:[0,0,1.24],rf:[0,.35,0],lf:[0,-.35,0]};
/* somma dolce di una posa sopra un'altra */const mesci=(b,o,k)=>{if(k<=0)return b;const q={...b};for(const n in o){const a=q[n]||BASE[n]||[0,0,0];q[n]=[0,1,2].map(i=>{const v=+a[i]||0,w=o[n][i];return v+((Number.isFinite(w)?w:v)-v)*k})}return q};
/** più gesti di fila, uno nell'altro. t dentro la sequenza */
export const catena=(L,t,b={})=>{let T=0,q=b;for(const n of L){const G=GESTI_[n],u=t-T;if(u>-.05&&u<G.d+.4)q=mesci(q,G.p(Math.max(0,u)),ss(0,.4,u)*(1-ss(G.d,G.d+.4,u)));T+=G.d}return q};
export const durata=L=>L.reduce((a,n)=>a+GESTI_[n].d,0),faccia=(L,t)=>{for(const n of L){if((t-=GESTI_[n].d)<0)return GESTI_[n].em}return null};
/* ---- il piede. Ogni lettera è un'azione; il numero è forza, giri o secondi ----
S colpo dall'alto · t tocco · p appoggio lento · h saltello · e di tacco · u di punta · g gira la pianta · a avanti e indietro · r dondola tacco-punta · b molleggia · w ci resta · l alza e aspetta · o giro largo e lento */
/** la firma di ciascuno: quanto alza il piede, con che ritmo, come tiene la pianta e quanto oscilla quando sta fermo */
export const firma=id=>{let h=2166136261;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);const q=i=>{let v=Math.imul(h^(i*374761393),668265263);v^=v>>>13;v=Math.imul(v,1274126177);return((v^v>>>16)>>>0)/4294967296};return{alt:.78+.58*q(1),ritmo:.84+.36*q(2),pianta:(q(3)-.5)*.16,dondola:.02+.10*q(4),passo:1.1+2.2*q(5)}};
export const piede=(str,{v=1,f=1,da=.55,su=0,io=null}={})=>{const A=io||{alt:1,ritmo:1,pianta:0,dondola:0,passo:1};v*=A.ritmo;const seg=[],c=[],gr=[];let T=0,r0=da;const metti=(d,fn)=>{seg.push([T,T+d,fn]);T+=d},posa=(d,H,fo,roll=0,q=2.4)=>{const a=r0;H=Math.max(H*A.alt,Math.min(a,.5));d=Math.max(d,.28+H*.62);seg.push([T,T+d,u=>{const pk=.52,r=u<pk?a+(H-a)*ss(0,pk,u):H*(1-Math.pow((u-pk)/(1-pk),q));return{r,z:-.05*(1-u),roll:roll*ss(.1,.8,u),av:.1*(1-ss(.3,.9,u)),lie:0}}]);T+=d;c.push([T,fo*f]);r0=0};
const W0=str.split(' ');if(r0>0&&/[garbowkcvmjizTf]/.test(W0[0][0]))W0.unshift('t.8');/* prima si appoggia, poi il resto */for(const w of W0){const k=w[0],n=+w.slice(1)||1;
if(k=='S'){posa(.42+.16*Math.min(2,n),.26+.20*n,n);metti(.16,u=>({r:0,av:.3+.1*u}))}
else if(k=='t'){posa(.30,.13,.45*n);metti(.07,()=>({r:0,av:.35}))}
else if(k=='p'){/* pressione lenta: il piede scende e tocca subito, prima il tallone; è il peso che arriva piano, non la suola */const a=r0||.0,H=Math.max(a,.36),d=.56;seg.push([T,T+d,u=>({r:u<.46?a+(H-a)*ss(0,.46,u):H*(1-Math.pow((u-.46)/.54,1.9)),z:-.06*(1-u),roll:.16*ss(.4,.9,u),av:.06})]);T+=d;c.push([T,.5*n*f]);r0=0;metti(.95,u=>({r:0,roll:.16*(1-ss(0,.22,u)),av:.10+.82*ss(.05,.9,u)}))}
else if(k=='h'){const m=Math.round(n);for(let i=0;i<m;i++){const a=r0;seg.push([T,T+.46,u=>({r:a*(1-u*u)+(a?.12:.30)*4*u*(1-u),roll:-.12*S(u*PI),av:.35})]);T+=.46;c.push([T,.95*f]);r0=0}metti(.08,()=>({r:0,av:.35}))}
else if(k=='e'){posa(.55,.34+.08*n,.7*n,.42);metti(.42,u=>({r:0,roll:.42*(1-u*u*u),av:.12+.3*u}));c.push([T,.75*n*f])}
else if(k=='u'){posa(.60,.34+.08*n,.45*n,-.36);metti(.50,u=>({r:0,roll:-.36*(1-u*u),av:.55}));c.push([T,.55*n*f])}
else if(k=='g'){const d=.44*n;gr.push([T+.08,T+d-.08]);metti(d,u=>({r:0,av:.45,tw:.36*S(u*2*PI*n)*Math.min(1,6*u,6*(1-u))}))}
else if(k=='a'){const d=.52*n;gr.push([T+.08,T+d-.08]);metti(d,u=>({r:0,z:.045*S(u*2*PI*n)*Math.min(1,5*u,5*(1-u)),roll:.05*S(u*2*PI*n),av:.4}))}
else if(k=='o'){const d=.95*n;gr.push([T+.1,T+d-.1]);metti(d,u=>({r:0,av:.45+.1*S(u*PI*n*2),tw:.46*S(u*PI*n)*Math.min(1,5*(1-u))}))}
else if(k=='r'){const d=.72*n;metti(d,u=>{const w=S(u*2*PI*n)*Math.min(1,5*u,5*(1-u));return{r:0,roll:.24*w,av:.45}})}
else if(k=='b'){const d=.42*n;for(let i=0;i<n;i++)c.push([T+.21+.42*i,.5*f]);metti(d,u=>({r:0,av:.38+.24*Math.abs(S(u*PI*n))}))}
/* k batte la punta, tacco piantato · c raschia di lato, come a pulirsi · v disegna un otto · m marcia sul posto · j salta a piedi uniti · i gira in punta, con tutto il peso */
else if(k=='k'){const m=Math.round(n),d=.34*m;for(let i=0;i<m;i++)c.push([T+.34*(i+.86),.32*f]);metti(d,u=>({r:0,roll:-.0+.30*Math.pow(Math.abs(S(u*PI*m)),1.4),av:.30}))}
else if(k=='c'){const d=.50*n;gr.push([T+.06,T+d-.06]);metti(d,u=>({r:0,x:.036*S(u*2*PI*n)*Math.min(1,5*u,5*(1-u)),roll:.04*S(u*4*PI*n),av:.5}))}
else if(k=='v'){const d=.95*n;gr.push([T+.08,T+d-.08]);metti(d,u=>{const e=Math.min(1,5*u,5*(1-u)),q=u*2*PI*n;return{r:0,x:.030*S(q)*e,z:.036*S(q*2)*e,tw:.22*S(q)*e,av:.55}})}
else if(k=='m'){const m=Math.round(n);for(let i=0;i<m;i++){const a=r0;seg.push([T,T+.42,u=>({r:u<.45?a+(.17-a)*ss(0,.45,u):.17*(1-Math.pow((u-.45)/.55,2.2)),roll:.06*S(u*PI),av:.25})]);T+=.42;c.push([T,.62*f]);r0=0;metti(.10,()=>({r:0,av:.45}))}}
else if(k=='j'){const m=Math.round(n);for(let i=0;i<m;i++){metti(.30,u=>({r:0,av:.45,giu:S(u*PI*.5)}));seg.push([T,T+.56,u=>({r:.16*4*u*(1-u),h:.17*4*u*(1-u),roll:-.10*S(u*PI),av:.45})]);T+=.56;c.push([T,1.5*f]);metti(.34,u=>({r:0,av:.55}))}}
else if(k=='i'){const d=1.0*n;gr.push([T+.15,T+d-.15]);metti(d,u=>{const e=Math.min(1,6*u,6*(1-u));return{r:0,roll:-.30*e,tw:.34*S(u*2*PI*n)*e,av:.35+.35*e}})}
/* z gira tutta su sé stessa, con la suola come perno · T il tacco fermo e la punta che va e viene · f raspa all'indietro come un toro · y dondola il piede appena sopra, senza toccare · x giro largo in aria · d rullo di colpetti sempre più fitti · q scende pianissimo, tremando · A gamba altissima, ferma, e poi giù */
else if(k=='z'){const d=1.7*n;gr.push([T+.1,T+d-.15]);metti(d,u=>({r:0,av:.62,tw:PI*2*Math.round(n)*ss(0,1,u)}))}
else if(k=='T'){const d=.62*n;gr.push([T+.08,T+d-.08]);metti(d,u=>{const e=Math.min(1,6*u,6*(1-u));return{r:0,roll:.24*e,tw:.44*S(u*2*PI*n)*e,av:.34}})}
else if(k=='f'){const m=Math.round(n);for(let i=0;i<m;i++){const a=r0;seg.push([T,T+.26,u=>({r:a+(.05-a)*ss(0,.4,u)*(1-ss(.7,1,u))-(a)*ss(.7,1,u),z:.10*ss(0,1,u),roll:.14*S(u*PI),av:.15})]);T+=.26;r0=0;gr.push([T,T+.34]);metti(.34,u=>({r:0,z:.10-.24*ss(0,1,u),roll:-.12*u,av:.42}));metti(.22,u=>({r:.06*S(u*PI),z:-.14*(1-ss(0,1,u)),roll:-.12*(1-u),av:.15}))}}
else if(k=='y'){const m=n,a=r0;/* tallone piantato, punta che va e viene */if(a>0)posa(.34,Math.max(.24,a),.5,.2);metti(.86*m,u=>{const e=Math.min(1,5*u,5*(1-u));return{r:0,roll:.20*e+.10*S(u*4*PI*m)*e,tw:.36*S(u*2*PI*m)*e,av:.28}});metti(.12,u=>({r:0,av:.35}))}
else if(k=='x'){const a=r0,d=.95*n;metti(d,u=>{const e=Math.min(1,5*u,5*(1-u));return{r:a+(.50-a)*ss(0,.25,u),x:.18*S(u*2*PI*n)*e,z:.16*(1-Math.cos(u*2*PI*n))*.5*e,roll:.14*S(u*2*PI*n+1)*e,av:.06,sospeso:1}});r0=.50}
else if(k=='d'){const m=Math.round(7*n);for(let i=0;i<m;i++){const w=.30-.17*i/m,a=r0,H=.13-.05*i/m;seg.push([T,T+w,u=>({r:u<.4?a+(H-a)*ss(0,.4,u):H*(1-Math.pow((u-.4)/.6,2.2)),av:.25,roll:.05})]);T+=w;c.push([T,(.35+.35*i/m)*f]);r0=0}metti(.10,()=>({r:0,av:.45}))}
else if(k=='q'){const a=r0,d=1.9*n,g=Math.min(.5,.62/d);/* cala deciso, poi preme tremando: la forza cresce, la suola è già a terra */seg.push([T,T+d*g,u=>({r:u<.45?a+(Math.max(a,.28)-a)*ss(0,.45,u):Math.max(a,.28)*(1-Math.pow((u-.45)/.55,2)),roll:.10*S(u*PI),av:.12})]);T+=d*g;c.push([T,.8*f]);r0=0;metti(d*(1-g)+.5,u=>({r:0,av:.30+.62*ss(0,.8,u),tw:.030*S(u*d*24)*Math.min(1,5*u,5*(1-u)),roll:.02*S(u*d*17)}))}
else if(k=='A'){const a=r0,d=1.05;metti(d,u=>({r:a+(1.02-a)*ss(0,.62,u)+.015*S(u*22)*ss(.6,.8,u),z:.05*ss(0,.6,u),roll:.12*ss(.2,.7,u),av:.03}));metti(.23,u=>({r:1.02*(1-Math.pow(u,2.6)),z:.05*(1-u),roll:.12*(1-u),av:.1}));c.push([T,(1.3+.5*n)*f]);r0=0;metti(.30,u=>({r:0,av:.5+.12*u}))}
else if(k=='w')metti(n,u=>({r:0,roll:0,av:.45+.10*S(u*n*2.2),tw:.05*S(u*n*1.6)}));
else if(k=='l'){const a=r0,D=.55+.45*n;/* gamba ben alzata, in equilibrio: si vede che aspetta */metti(D,u=>{const q=u*D;return{r:a+(.54-a)*ss(0,.34,q)+.03*S(q*5)*ss(.3,.6,q),roll:.16*S(q*3)*ss(.3,.6,q),av:.05,sospeso:1}});r0=.54}}
if(r0>0){posa(.4,.3,1);metti(.16,u=>({r:0,av:.3+.1*u}))}
const R=t=>{t*=v;for(const [a,b,fn] of seg)if(t<b){const q=fn(cl((t-a)/(b-a)));const o={r:0,z:0,roll:0,av:.4,...q};if(o.r>.02)o.roll+=A.pianta*Math.min(1,o.r*6);else{o.av+=A.dondola*S(t*A.passo);o.tw=(o.tw||0)+A.dondola*.8*S(t*A.passo*.7)*Math.min(1,t)}return o}return{r:0,z:0,roll:0,av:.4}};
return{fine:T/v,c:c.map(([t,k])=>[t/v,k]).sort((a,b)=>a[0]-b[0]),gr:gr.map(q=>q.map(t=>t/v)),r:R,su}};
/* ---- come si siede: velocità, rimbalzo, poi che cosa fa ----
w sposta il peso · b molleggia piano · B si alza un poco e si lascia ricadere · i si appoggia indietro · c si china a sentire · d dondola */
export const siede=str=>{const [T0,rim,...L]=str.split(' '),q=[];let T=0;for(const w of L){const k=w[0],n=+w.slice(1)||1,d={w:1.0,b:.5,B:.95,i:1.4,c:1.5,d:.8}[k]*n;q.push([T,T+d,k,n]);T+=d}
return{T0:+T0,rim:+rim,d:T,q,/* [quanto si alza, inclinazione, dondolio, giù adesso] */a:t=>{for(const [a,b,k,n] of q)if(t>=a&&t<b){const u=(t-a)/(b-a),e=Math.min(1,6*u,6*(1-u));if(k=='w')return[.004*Math.abs(S(u*PI*2*n)),.06*e,S(u*PI*2*n)*e];if(k=='b')return[.022*Math.abs(S(u*PI*n)),.03,0];if(k=='B'){const w=u*n%1;return[w<.45?.11*ss(0,.45,w):w<.68?.11*(1-Math.pow((w-.45)/.23,2.2)):-.014*Math.exp(-9*(w-.68))*Math.cos((w-.68)*40),.18*S(cl(w/.68)*PI),0]}if(k=='i')return[0,-.10*S(u*PI),.2*S(u*PI*2)];if(k=='c')return[0,.34*S(u*PI),.5*S(u*PI)];return[.003,.05,.7*S(u*PI*2*n)*e]}return[0,.03,0]},colpi:q.filter(z=>z[2]=='B').flatMap(([a,b,,n])=>[...Array(n)].map((_,i)=>a+(b-a)*(i+.68)/n))}};
