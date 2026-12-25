// Le sequenze d'attacco: ognuno combatte a modo suo. I colpi sono riprese vere; l'istante del contatto è misurato, non indovinato (tools/scenari picchi2)
import {SEQ_R} from './regine.js';
import {CLIPS,FAM} from './anim.js';
/** ripresa, inizio, contatto, fine · peso 0 svelto 1 medio 2 pesante · inclinazione della scia (null = affondo) · passo avanti (m) */
const G_={affondo:['sword_regular_c',.12,.67,1.2],ginocchio:['fixing_kneeling',.2,.5,.8],largo:['two_handed_horizontal_swing',.15,.50,1.1],indietro:['dodge_back',.05,.40,.8],incrocio:['sword_regular_b',.02,.27,.57]};
export const L={A:['sword_regular_a',.02,.27,.50,0,.45],B:['sword_regular_b',.02,.27,.57,0,-.35],C:['sword_regular_combo',.02,.23,.50,0,.35],D:['sword_regular_combo',.50,.73,1.08,0,-.4],E:['sword_regular_c',.12,.67,1.2,1,1.1],F:['sword_attack',.10,.50,1.2,2,1.35],G:['sword_regular_combo',1.15,1.57,2.1,1,.15],
H:['one_hand_slash_combo',.12,.37,.68,0,.5],I:['one_hand_slash_combo',.66,1.07,1.5,1,-.5],J:['dagger_stab',.28,.60,1.05,0,null],K:['spear_thrust',.10,.37,.85,0,null],l:['fishing_cast',.95,1.37,2.0,1,1.45],
M:['staff_combo',.35,.67,.95,0,.2],L:['staff_combo',.12,.40,.62,0,-.5],N:['staff_combo',.85,1.08,1.75,1,.6],O:['staff_spin',0,.40,.80,1,0],P:['two_handed_horizontal_swing',.15,.50,1.1,2,.08],Q:['two_handed_overhead_slam',.28,.73,1.35,2,1.45],
R:['melee_hook',.02,.27,.50,0,.2],S:['punch_cross',.02,.27,.70,0,null],T:['punch_jab',.02,.23,.52,0,null],V:['kick_roundhouse',.02,.38,.95,1,.1],X:['kick_side',.02,.36,.95,1,null],
a:['dual_wield_combo',.08,.33,.50,0,.5],b:['dual_wield_combo',.42,.63,.95,0,-.6],c:['dual_wield_combo',.92,1.23,1.8,1,1.2],d:['dual_wield_cross_slash',.12,.48,1.1,2,.5],
e:['overhandthrow',.05,.36,.9,0,1.2],f:['jump_attack',.55,1.10,1.75,2,1.4],g:['attack_ground_pound',1.05,1.57,2.3,2,1.5],i:['hammering',0,.27,.62,0,1.3],j:['mining',.15,.53,1.05,1,1.4],
m:['spell_simple_shoot',0,.20,.55,0,null],n:['two_hand_blast',0,.18,.50,0,null],o:['power_burst',1.35,1.73,2.5,2,null],
/* arco vero: si tende con tutta la schiena, si lascia andare. Le riprese sono allo specchio: qui l'arco sta nella destra */
p:['~bow_pull',.12,1.9,2.2,0,null,'~bow_release',.05,.75],q:['~bow_pull',.55,2.3,2.4,1,null,'~bow_release',.05,.95],s:['~bow_pull',.02,1.2,1.4,0,null,'~bow_release',.1,.6],
/* gli stessi tiri su gambe diverse: affondo, ginocchio a terra, passo indietro, giro largo */
pa:['~bow_pull',.12,1.9,2.2,0,null,'~bow_release',.05,.75,G_.affondo],pb:['~bow_pull',.55,2.3,2.4,1,null,'~bow_release',.05,.95,G_.ginocchio],pc:['~bow_pull',.02,1.2,1.4,0,null,'~bow_release',.1,.6,G_.largo],pd:['~bow_pull',.12,2.1,2.3,1,null,'~bow_release',.05,.9,G_.indietro],
ma:['spell_simple_shoot',0,.20,.55,0,null,,,,G_.affondo],mb:['~spell_simple_shoot',0,.20,.55,0,null,,,,G_.incrocio],mc:['spell_simple_shoot',0,.20,.55,0,null,,,,G_.largo],
na:['two_hand_blast',0,.18,.50,0,null,,,,G_.affondo],nb:['two_hand_blast',0,.18,.50,1,null,,,,G_.ginocchio],nc:['two_hand_blast',0,.18,.50,0,null,,,,G_.indietro],
ea:['overhandthrow',.05,.36,.9,0,1.2,,,,G_.affondo],eb:['~overhandthrow',.05,.36,.9,0,-1.2,,,,G_.incrocio]};
const TEMPI=[[.13,.21],[.19,.27],[.27,.40]];
/** arma → sequenza. Lettere: riprese qui sopra. Cifre: gesti della famiglia. L'ultimo chiude */
const SEQ={...SEQ_R,spada:'C D B E F',lui:'A B H D G F',cazzuola:'A j B P Q',martelletto:'i A i H F',paletta:'A B G H E',martello:'P M j Q',chiave:'A I P g',
lancia:'K M K N P',mestolo:'M i L O Q',arpione:'K K L f',canna:'L K O N P',trivella:'K N K j Q',pennello:'H M O I N',forcone:'K L P K Q',lanterna:'L M O N P',sporaio:'M i O P',lenza:'l L M O l',vessillo:'O K M O P',
timone:'P M O Q',falce:'P N O M f',ancora:'P Q P g',pala:'M P j Q',
fuso:'H J I J G',bastone:'J H O I G',ombrello:'J H K I G',righello:'A H I J F',antenna:'J J H K E',chiavetta:'H J I A F',
lancette:'a b J c d',cesoie:'d a b c d',piccozze:'i a j d',carte:'e a b e d',lamine:'a b V c d',cerchi:'b c O a d',scalpelli:'i a i b d',piume:'a J b c J d',ventagli:'b a O c d',lame:'a b c d',
guanti:'T S T R V P',artigli:'a R b X d',bacchette:'i T i R g',
arpa:'ma mb nc 1 o',globo:'mc ea nb 3',libro:'ma mb 1 na o',affumica:'nc ea nb 3',scacchi:'mb na eb nc 3',aquilone:'ea l eb mc 3',crocetta:'mb ma nc na 3',bilancia:'mc 1 na nb 3',dadi:'ea mb eb l 3',bolle:'na mc nc nb 3',ampolla:'ea eb nc o',specchio:'nc na 0 mb 3',lente:'mc na nb 0 3',teiera:'ma ea 1 nb 3',gru:'mb nc ea 1 o',mantice:'na nc nb 3',archi:'mb ma 1 mc 3',
arco:'pa pc pd s X pb',telescopio:'pb pa X pd q',razzo:'pc pd pa pb'};
const M=new Map();
/** la sequenza di chi combatte: [{moc|k, hit, len, peso, incl, ultimo}] */
export const sequenza=o=>{const ch=SEQ[o.id]?o.id:o.w;if(M.has(ch))return M.get(ch);const f=FAM[o.w],T=(SEQ[ch]||'0 1 2 3').split(' '),R=T.map((c,i)=>{const u=i==T.length-1;if(/\d/.test(c)){const k=CLIPS[f][+c];return{k,hit:k[1][0],len:k.at(-1)[0],peso:u?2:+c==2?1:0,incl:[.35,-.4,1.35,.1][+c],ultimo:u,c}}const q=L[c],[h,e]=TEMPI[q[4]];return{moc:q,k:CLIPS[f][u?3:i%3],hit:h*(u?1.12:1),len:h+e*(u?1.35:1),peso:q[4],incl:q[5],ultimo:u,c}});M.set(ch,R);return R};
/** quanto fa male ogni colpo: la somma della sequenza resta equa fra chi ne ha quattro e chi sei */
export const forza=(R,n)=>{const p=R.map(x=>x.ultimo?1.9:[.75,1,1.35][x.peso]),t=p.reduce((a,b)=>a+b),d=R.reduce((a,x)=>a+x.len,0);return p[n]/t*d*1.62};
