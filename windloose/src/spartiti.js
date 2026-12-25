// Lo spartito di ciascuno: piede | braccia | gesti | come si siede. La chiave di lettura è in mosse.js
import {SPARTITI_R} from './regine.js';
import {MOSSE_F} from './felini.js';import {MOSSE_} from './gente4.js';
export const SPARTITI=Object.fromEntries(`malice l1.2 S1.7 o3 w1 p1.6 g4 S1.9 o2|naso|unghie no ride|1.6 .5 w1 B2 i1 B1 w2
viper p1.4 r3 g2 l.8 p1.7 r2 o3 S1.8|gonna|zitto civetta ride|1.7 .3 w3 c1 B1 w2 B1
scythe S1.6 a3 S1.6 a3 l.9 S2 g3|regia|collo dito inchino|1.2 1 B1 i1 B2 c1
ruin S1.8 S1.8 g2 S2 b4 S2.1 g3|pugni|nocche muscoli polvere|.75 1.8 B3 w1 B2
venom t1 t1 l1 p1.5 g3 r2 S1.8 o2 g2|mento|conta soffia piega|1.4 .6 c1 w2 B1 c1 B1
dirge S1.8 w1.4 S1.8 w1.2 S1.9 o3 r2|dietro|asciuga sbadiglio no|1.8 .4 i1 B1 i1 B1 w1
havoc h2 S1.9 b3 g3 h2 S2.1 g2|alte|muscoli evviva pugno|.7 2 B3 b4 B2
scorn u1.4 g2 l1 e1.7 w.8 g4 S1.7 a2|conserte|capelli polvere spalle|1.5 .5 w1 i1 B1 w2 B1
wraith p1.3 w1.2 p1.5 w1 p1.7 g3 o2 S1.6|bocca|zitto sbadiglio lontano|1.9 .2 i1 w1 B1 c1 B1
bane t1.2 t1.2 t1.2 S1.9 g2 t1.4 S1.9 g3 b2|dito|conta nocche ride|1.1 1.2 B1 w1 B1 w1 B1
rust a3 S1.5 a2 g2|tasche|conta polvere orecchio|1.0 1.2 w2 B1 d2
barb u1.2 g3 t1 t1 u1.3|unghie|trema dito civetta|1.3 .6 w3 b2
spite t1.1 g1 t1.1 g1 S1.6|mento|conta soffia ride|1.2 .8 b2 c1 B1
grit S1.7 b3 S1.5|giu|asciuga collo muscoli|.85 1.7 B1 i1 w1
fang S1.4 l.8 S1.6 g2|dito|dito no applaude|.95 1.3 B1 c1 B1
smoke o2 a2 S1.5 o1|dietro|soffia sbadiglio unghie|1.35 .7 i1 w2 b1
shiv t1 l.5 t1 l.5 S1.5 g2|bilico|zitto prende capelli|.8 .9 d2 w1 B1
kestrel l1.1 S1.7 r2 g1|aperte|lontano onda dito|1.05 1.5 b3 i1 B1
dusk p1.2 g2 w.6 a2 S1.4|bocca|zitto lontano spalle|1.25 .5 c1 w1 i1
storm S1.5 r3 S1.5 a1|onda_|onda pugno collo|.9 1.6 d3 B1
knox S1.6 w1 g3 S1.6|conserte|no nocche collo|1.3 1.4 B2 i1
blaze h1 S1.5 g2 h1 S1.5|danza|soffia inchino ride|.78 1.4 b4 B1 d1
pike e1.4 a3 e1.4|mento|orecchio prende spalle|1.15 1.0 c1 b2 w1
riot h3 S1.6 t1 t1 S1.7|pugni|pugno evviva muscoli|.72 1.9 B2 b3
moth u1 r2 u1 g2 p1.3|cuore|soffia trema mento|1.45 .4 w2 c1 w1
widow p1.3 o2 l.6 p1.4 g1|gonna|asciuga cuore piega|1.55 .5 w1 c1 B1
lynx l.7 S1.5 g1 l.7 S1.5 g1|fianchi|cornice lontano capelli|1.0 1.1 i1 B1 w1
sleet r2 S1.5 a4|tasche|trema polvere unghie|1.2 .9 w1 b1 w1 b1
burr S1.4 o1 S1.4 o2 t1|conserte|prende scusa ride|1.1 1.1 w4 B1
coal S1.6 e1.5 g3|pugni|asciuga nocche sbadiglio|.92 1.6 B1 b2 i1
marigold t.7 r1|gonna|cuore asciuga lontano|1.25 .7 w1 i1
willa p.7 a1|giu|scusa conta stira|1.35 .5 b1 w1
winnie t.6 w.5 t.6|cuore|conta cornice scusa|1.3 .4 d1 c1
elsie b2 t.7|bilico|asciuga saluta scusa|1.1 .9 b2 i1
mabel e.7 w.5|tasche|polvere conta saluta|1.2 .8 w2
harriet S.6 g1|mento|no scusa mento|1.15 .5 i1 c1
phoebe p.6 w1|nuca|lontano cuore cornice|1.4 .5 i2
linnea S.7 w.8|aperte|scusa stira orecchio|1.3 .9 i1 b1
ingrid r1 t.7 r1|fianchi|stira asciuga cuore|1.05 1.0 b1 d1 i1
saoirse t.5 t.5 p.7|regia|orecchio regia scusa|1.35 .4 d2 i1
maren u.7 a2|gonna|cornice soffia cuore|1.2 .6 c1 d1
opal p.6 r1 g1|bocca|scusa polvere cornice|1.45 .3 w1 c1
eleanor e.6 r1 w.4|dietro|mento conta spalle|1.3 .5 c1 i1 w1
penny t.7 l.4 t.7|bilico|spalle saluta stira|1.5 .6 b1 i1 b1
sylvie u.6 g1 u.6|danza|soffia stira cuore|1.15 .6 d1 i1
yuna p.8 o1|dietro|inchino mento scusa|1.6 .2 i1 w1 i1
hana p.5 r1|cuore|inchino scusa soffia|1.55 .3 c1 d1
esme t.6 g1 w.6|unghie|cornice scusa saluta|1.25 .5 w1 d1 c1
josie S.8 b1|tasche|saluta stira spalle|1.0 1.1 i1 d1
fleur u.7 o1|gonna|soffia cuore capelli|1.35 .4 c1 w1 d1
jazz t.8 t.8 S1 t.8 S1|regia|tamburo regia evviva|.85 1.4 b4 d1
kiki h2 S1 h1|alte|evviva applaude trema|.75 1.7 b3 d2
roxie S1 r2 g2 S1|danza|baciamano inchino regia|.95 1.2 w2 b2 i1
tibby h5|bilico|onda conta evviva|.7 2.2 b6
cleo u1 g1 e1 g1|unghie|cornice capelli ride|1.05 .9 w1 b1 c1
bonnie S.9 r2 h2|gonna|asciuga piega saluta|.9 1.3 d3 b1
gigi e.9 o2 t.9|aperte|cornice capelli applaude|1.0 1.0 w1 d2
hattie l.9 S1 o2 h1|nuca|inchino soffia prende|1.1 .8 i1 b3
lottie o1 h2 o1 h2|alte|onda piega saluta|.8 1.5 d4 b1
mitzi e.9 t.8 e.9 t.8 t.8 S1|danza|onda inchino applaude|.82 1.2 b2 d1 b2
zanna S1.8 g3 l.8 S1.9 w1 g2|fianchi|ride dito nocche|1.2 1.4 i1 B2
spina S1.5 t1.2 S1.5 g3 S1.7|pugni|pugno ride trema|.8 1.7 b2 B2
fuliggine p1.5 g5 w1 g2|unghie|sbadiglio unghie zitto|1.6 .5 i2 w1
lama h2 S1.6 g2 r2 S1.6|danza|baciamano ride evviva|.9 1.4 w1 B1 d2
jinx l1 S1.7 g2 l1 S1.7 o2 h1|alte|piega no applaude|.76 1.8 B2 d2
brine a4 S1.5 r2|dietro|collo unghie no|1.4 .7 i1 b1 w1
nettle S1.5 g4 t1|fianchi|dito trema ride|1.0 1.2 w3 B1
slate S1.6 w1.4 S1.6|tasche|nocche spalle collo|1.35 1.2 B1 w1
rook u1.3 l.9 S1.7 g1|dietro|zitto inchino unghie|1.5 .7 i1 c1 B1
sable o3 S1.6 o1|conserte|capelli civetta no|1.45 .8 w2 i1
hex t1.1 t1.1 g2 r3|bocca|soffia zitto piega|1.2 .9 c1 d2 B1
tar S1.7 a3 S1.6 b2|giu|sbadiglio pugno asciuga|1.0 1.7 B1 w1 b1
flint S1.4 S1.4 S1.7 g2|pugni|pugno polvere muscoli|.82 1.6 B1 b1 B1
wasp t1.2 t1.2 t1.2 t1.2 S1.6 g1|bilico|dito evviva unghie|.74 1.3 b5
onyx p1.6 w1.2 g3|naso|unghie spalle capelli|1.65 .5 i1 w2
cinder S1.6 r2 a2 S1.5|fianchi|ride soffia dito|1.1 1.1 d2 B1
gravel e1.5 g2 e1.5 g1|tasche|collo nocche sbadiglio|1.25 1.5 w1 B1 i1
snare l.6 S1.4 l.6 S1.4 a2|mento|prende orecchio ride|1.15 .9 c2 B1
ash u1.2 g4 S1.5|conserte|polvere no soffia|1.3 .6 w1 c1 w1
thistle b3 S1.6 g3|gonna|trema conta baciamano|.95 1.3 b2 w2
giocoliera h1 t.9 h1 t.9|aperte|tamburo onda ride|.8 1.4 b1 d2 b1
burattinaia l.6 t.9 l.6 t.9 l.6 t.9|regia|prende regia inchino|1.0 .9 d1 w1 d1
acrobata h3 u.8|bilico|evviva stira onda|.72 1.8 b2 i1 b2
gelataia S.9 o1 t.8|fianchi|saluta conta piega|1.05 1.1 w1 b3
ballerina u.8 o2 u.8 o1|danza|inchino onda cuore|1.2 .5 i1 d1 w1
suonatrice t.8 b2 t.8 b2|regia|tamburo orecchio regia|.95 1.1 d5
pasticcera S.9 g3|gonna|applaude asciuga polvere|1.1 1.2 b1 w1 b1
barcaiola r4 S.8|bilico|lontano onda stira|1.15 .9 d2 i1 d2
attrice l1 S1 w.8 g1|naso|inchino baciamano asciuga|1.3 .8 i1 c1 i1
cartolaia a2 t.8 a2|mento|conta saluta soffia|1.0 .7 c1 b2
tintora g1 S.9 g1 S.9|aperte|capelli onda ride|.9 1.0 w2 d1
sellaia S1 b4|tasche|muscoli spalle evviva|.88 1.6 b3 B1
ombrellaia t.8 h1 o1 h1|alte|saluta lontano applaude|1.05 1.0 d1 b1 d1
giostraia o2 h1 t.8|nuca|onda applaude piega|.84 1.3 d3 w1
profumiera u.9 r2 u.9|unghie|capelli soffia civetta|1.35 .5 w1 c1 d1
spazzacamino a3 h1 a1|giu|polvere asciuga ride|.92 1.2 b1 i1 w1
guida e.9 w.5 e.9 w.5|dito|lontano saluta cornice|1.1 .9 i1 w1 b1
locandiera S1 r1 S.8 r1|conserte|ride asciuga saluta|1.0 1.3 B1 i1
mongolfierista h1 w.7 h1 w.7|aperte|lontano evviva stira|.86 1.1 b1 i2
bandista t.9 t.9 t.9 S1|pugni|tamburo evviva regia|.9 1.2 b2 d2
tessitrice p.7 r2|cuore|conta prende mento|1.3 .5 w1 c1 b1
lattaia S.8 h1|bilico|saluta asciuga onda|.95 1.1 b1 d2
vasaia S.9 o2|tasche|cornice polvere collo|1.2 .9 w1 i1 b1
scrivana t.7 a1 t.7|dietro|conta mento no|1.25 .4 c1 w2
ostetrica p.8 b1|fianchi|asciuga cuore saluta|1.4 .7 i1 b2
cantiniera e.8 g1|conserte|spalle collo stira|1.15 1.2 b1 w2
fioraia u.7 t.6 u.7|gonna|cuore soffia applaude|1.2 .6 d1 w1 c1
candelaia g2 t.6|bocca|soffia cornice asciuga|1.1 .6 c1 b1 i1
bibliotecaria p.6 w.6 g1|mento|zitto mento orecchio|1.45 .4 i1 c2
pescatore S.9 a1 w.6|tasche|lontano spalle|1.2 1.2 i1
fabbro S1.2 g1|fianchi|muscoli asciuga|1.1 1.6 B1
carrettiere e1 a1|giu|collo spalle|1.15 1.3 w1
fornaia a2 S.9|fianchi|asciuga polvere saluta|1.15 1.0 b1 w1 i1
sarta e.8 t.7 g1|mento|prende conta cornice|1.25 .5 c1 w1
pastora S1.1 r1|tasche|lontano orecchio stira|1.2 1.1 i1 w1 d1
erborista p.7 o1 w.4|cuore|soffia cornice mento|1.4 .4 c1 i1
lavandaia S1 S1 a1|pugni|asciuga stira polvere|1.05 1.2 i1 b2 w1
postiglione t.9 S1.1|dito|lontano saluta no|1.0 1.2 b1 c1
boscaiolo S1.3 w1|giu|muscoli stira|1.2 1.6 i1 b1
mugnaio e.9 r2|tasche|asciuga spalle|1.25 1.0 i2 b1
cenere e1 w.5 g1|fianchi|spalle asciuga collo|1.1 1.1 i1 b1 w1
marmo o2 S1|mento|cornice polvere mento|1.35 .8 c1 i1 b1
valanga S1.3 w1.2 b1|conserte|stira collo muscoli|1.3 1.5 i1 B1
trivella S1.4 g2 b2|pugni|asciuga polvere nocche|.95 1.6 B1 w1 b1
vetro u.6 w.6 t.5|unghie|cornice trema soffia|1.4 .4 c1 i1 w1
alba h1 u.6 h1|danza|onda cuore stira|1.1 .7 d2 w1
vespro p.8 w1.4|dietro|mento scusa orecchio|1.5 .4 i1 c1 d1
orologio t1 t1|dito|conta no|1.0 .7 c1 b1 w1
rame S1.2 e1 S1.2|fianchi|orecchio muscoli ride|1.0 1.4 b1 B1 i1
notte u.5 l.4 u.5|bocca|zitto prende civetta|1.3 .3 w1 i1 c1
bilancia p.9 w.8 S.9|conserte|no mento spalle|1.4 .6 i1 w1 c1
nadir r1 S1 l.4|tasche|lontano spalle conta|1.1 1.0 c1 i1
marea r2 S1.2|fianchi|lontano saluta stira|1.1 1.3 d2 B1
tamburo t.7 t.7 w.3 S1.2|regia|tamburo evviva|.9 1.4 b4
lanterna p.8 g1 b1|cuore|soffia cuore scusa|1.35 .4 c1 d1 i1
corallo h1 a1 h1|gonna|saluta soffia onda|1.0 .7 d2 c1
ragno l.8 S1.7 o2 g1|unghie|prende dito zitto|1.55 .5 w1 B1 c1
corvo S1.6 o1 w1 S1.5|dietro|zitto ride capelli|1.6 .6 c1 B1 i1
drago h2 g1 S1.05|aperte|lontano onda pugno|.9 1.3 d2 b2 w1
neve S1 w1|giu|asciuga lontano|1.5 .4 i1 b1 c1
menta S.9 t.8|bilico|conta saluta spalle|.9 1.0 d1 c1 b1
miele e.8 w.7 r1|gonna|orecchio cuore asciuga|1.4 .6 w1 i1 d1
scacco t1 l.8 S1.1|mento|mento conta no|1.3 .6 c1 i1 w2
stella p.8 w1 t.6|nuca|lontano conta cornice|1.3 .6 i2 d1
rosa S1.05 g3 t.8|fianchi|no polvere asciuga|1.2 .9 w1 c1 b1
sipario u.95 w.7 u.95|naso|inchino baciamano capelli|1.4 .7 i1 w1 c1
lampo S1 t.7|pugni|trema stira muscoli|.75 1.2 d3 b1
sapone h2 a1|aperte|soffia onda applaude|.9 1.1 d1 b2 w1
pattini a4 u.7|bilico|onda inchino stira|1.0 .8 d2 w1 c1
razzo S1.1 b1 S1.1|alte|evviva pugno tamburo|.8 1.5 b1 B1 d1
mulino S1.15 g2 w.5|tasche|asciuga orecchio collo|1.2 1.2 i1 b1 d1
gatto u.7 l.5 u.7 g1|nuca|stira capelli unghie|1.3 .4 w3 i1
lente h1.4 S1.5 g3 h1 S1.6|alte|evviva applaude dito|.85 1.3 B1 b3 d1
carillon t.7 o1 t.7 o1|danza|inchino onda|1.25 .4 d1 i1 d1
filo S.9 r1 t.7|dito|cornice spalle trema|1.05 .9 c1 b2 d1
ancora S1.2 r1 w.6|fianchi|lontano muscoli|1.15 1.4 d1 i1 B1
muro S1.3 w.9 t.8|conserte|polvere nocche|1.25 1.6 w1 B1
cura p.85 w1|mento|orecchio mento|1.35 .5 i1 c1 b1
bro S.9 t.9|fianchi|ride piega dito|1.05 1.0 w1 b2
${MOSSE_}
${MOSSE_F}
${SPARTITI_R}`.split('\n').map(r=>{const i=r.indexOf(' ');return[r.slice(0,i),r.slice(i+1).replace('onda_','aperte').split('|')]}));

/* la chiusa di ciascuno: un'apertura, un colpo e un congedo. Cinquecentododici combinazioni, nessuna usata due volte */
const APRE=['z1','f2','y2','d1','q1','A1','T2','x1'],COLPO=['S1.5','g2','j1','T1','b3','k4','i1.5','c3'],CONGEDO=['z1','w1','A1.2','h2','q.9','d1','o2','p1.2'],TUTTI=Object.keys(SPARTITI);
export const chiusa=k=>{let i=TUTTI.indexOf(k);if(i<0){i=0;for(const c of k)i=i*31+c.charCodeAt(0)>>>0}const n=(i*37+11)%512,a=APRE[n&7],b=COLPO[n>>3&7];let c=CONGEDO[n>>6];if(c==a)c='h2';return[a,b,c]};
/* entra nello spartito di tutti, al posto dell'ultima battuta */for(const k of TUTTI){const L=SPARTITI[k][0].split(' '),q=chiusa(k);SPARTITI[k][0]=[...(L.length>3?L.slice(0,-1):L),...q].join(' ')}
