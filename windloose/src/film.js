// Sceneggiatura delle scene filmate. Solo dati e piccole azioni: la macchina da presa sta in regia.js
// Coordinate di scena: x a destra, y sopra il suolo del centro, z in avanti. Attori: io, bro, nadir
import {Q,PROL,TALK} from './story.js';
const q=(id,k,i)=>Q.find(o=>o.id==id)[k][i],D=(id,i)=>q(id,'d',i),A=(id,i)=>q(id,'after',i),N=i=>['narra',PROL[i],0];
const cu=(w,s=.42,o={})=>({k:'cu',w,s,...o}),os=(w,o,s=1,x={})=>({k:'os',w,o,s,...x}),xy=(a,b,la,lb,o={})=>({k:'xy',a,b,la,lb:lb||la,...o});
const B='bro',I='io',H='Nadir';
/** dialogo semplice: campo largo, controcampi e primi piani alternati */
export const conv=L=>L.map((l,i)=>{const w=l[0]==H?'nadir':l[0],o=w==I?(L.find(q=>q[0]!=I)?.[0]==H?'nadir':B):I;return{say:l,cam:i%3==0?os(w,o,i%2?-1:1):i%3==1?cu(w,i%2?.5:-.45):cu(w,-.3,{d:1.05})}});
const due=(x={})=>({io:{at:[0,.85],yaw:Math.PI,to:B},bro:{at:[-.1,-.85],yaw:0,to:I},...x});
const tre=(x={})=>({io:{at:[0,1.05],yaw:Math.PI,to:'nadir'},nadir:{at:[.85,-.75],yaw:-.5,to:I},bro:{at:[-.95,-.55],yaw:.65,to:'nadir'},...x});
const notte={h:23.4,c:.45,a:1,z:.06,w:2.4},buio={h:22.6,c:1,d:.45,l:.8,w:3},alba={h:6.7,c:.35,w:1.4};
const NODO=[4,-222];

export const FILM={
prologo:{base:NODO,yaw:0,mus:0,sky:{h:18.7,c:.5,w:1.5},cast:{bro:{at:[0,13],yaw:Math.PI,ombra:1}},foes:[['guscio',30,248,.4],['guscio',26.4,245.5,.7],['guscio',33.4,244.5,-.1]],shots:[
{d:6.4,say:N(0),cam:xy([-150,58,330],[-105,40,262],[0,4,60],[0,8,20],{fov:42}),on:x=>x.mus('notte')},
{d:4.2,say:N(1),cam:xy([17,4,8],[11,10,-4],[0,15,-34],[0,17,-34],{fov:40}),on:x=>{x.fx.vortex(x.L(0,0,-34),'#8ff5e0',7,30,9,1.2)}},
{d:3.2,cam:xy([-9,26,-20],[-6,19,-21],[0,17,-34],0,{fov:36})},
{d:3.4,sky:notte,say:N(2),act:{bro:{walk:[0,2],sp:1.7}},cam:xy([0,1.1,17],[0,1.5,14],[0,3.4,-10],[0,4.2,-14],{fov:34}),on:x=>{x.mus(null);x.spada(B);x.funi(6,3.6)},up:(t,x)=>x.nodo(0)},
// esita, poi stringe l'elsa
{d:2.6,act:{bro:{at:[0,1.2],yaw:Math.PI,posa:'giu'}},cam:xy([.75,1.0,-.35],[.95,1.25,-.55],[0,1.05,1.2],[0,1.45,1.2],{fov:32,mano:1.4}),up:(t,x)=>{x.nodo(0);if(Math.random()<.4)x.fx.motes(x.L(0,.1,1),1.6,1.2,'#bff5ff',1,2.4)},at:[[.2,x=>x.snd('respiro')],[1.35,x=>{x.A.bro.posa='pugno';x.snd('lama')}]]},
// il vento viene risucchiato e lo solleva
{d:1.5,act:{bro:{posa:'guardia'}},cam:xy([3.4,.45,5.6],[2.7,.5,4.9],[0,1.6,0],[0,3.2,-8],{fov:46,mano:2}),on:x=>{x.snd('vortice');x.fx.vortex(x.L(0,0,1.2),'#bff5ff',2.4,6,1.8,2.2);x.fx.ring(x.L(0,.05,1.2),'#dff8ff',7,1.2,.1)},up:(t,x)=>{x.nodo(0);x.shake(.1+t*.12)}},
{d:1.45,act:{bro:{su:[0,.4,-1],verso:[0,15.2,-22.4],posa:'carica',ali:1,yaw:Math.PI}},cam:xy([5.4,1.4,-2],[6.2,11.5,-13.5],[0,3,-5],[0,16.2,-25],{fov:52,mano:2.6}),on:x=>{x.snd('el_vento');x.shake(.7);x.fx.ring(x.L(0,.05,-1),'#ffffff',12,.8,.12);x.fx.burst(x.L(0,.3,-1),'#dff8ff',60,10,.2,1)},up:(t,x)=>{x.nodo(0);const p=x.A.bro.p;x.fx.p(p.x,p.y+.6,p.z,0,-3,0,'#dff8ff',.16,.7,0);x.fx.p(p.x+(Math.random()-.5),p.y,p.z,0,-6,0,'#bff5ff',.09,.6,0)}},
// la lama incontra il Nodo, e il Nodo non cede
{d:.55,act:{bro:{su:[0,15.2,-22.4],posa:'fendente',ali:1,yaw:Math.PI,clip:1}},cam:xy([4.6,16.2,-19.6],[4.1,16.1,-20],[0,16.1,-23.6],0,{fov:42,mano:3}),on:x=>{x.fx.slash(x.L(0,16.3,-22.6),x.Y(Math.PI),1.3,3.4,'#eafcff',{arc:3,life:.42});x.snd('lama')},up:(t,x)=>x.nodo(0,t>.22?.12:0),at:[[.22,x=>{x.A.bro.a.clip=null;x.flash(.55);x.shake(1.1);x.snd('para');x.fx.star(x.L(0,16.5,-24.2),'#ffffff',6,.4);x.fx.ring(x.L(0,16.3,-24.4),'#dff8ff',10,.6,.1)}]]},
{d:2.9,act:{bro:{su:[0,15.2,-22.4],posa:'fendente',ali:1,yaw:Math.PI,em:'sforzo'}},cam:xy([3.5,15.5,-19.6],[2.2,15.9,-20.2],[0,16.2,-23.2],[0,16.4,-23.8],{fov:36,mano:4}),on:x=>x.snd('vortice'),up:(t,x)=>{const k=t/2.9,c=x.L(0,16.45,-24.1);x.nodo(0,.05+k*.22);x.shake(.12+k*.5);x.faville(c,2+k*5);x.A.bro.p.y+=Math.sin(x.T*60)*.004*(1+k*3);if((x.nk=(x.nk||0)+1)%Math.max(3,Math.round(11-k*8))==0)x.fx.star(c,'#dff8ff',1.4+k*3,.16)},at:[[.8,x=>x.snd('para')],[1.7,x=>x.snd('para')],[2.4,x=>x.snd('rottura')]]},
// le crepe: luce che esce, prima una, poi troppe
{d:2.1,cam:xy([7,18.5,-15],[4.5,18,-18],[0,17,-34],0,{fov:40,mano:3}),up:(t,x)=>{const k=t/2.1;x.nodo(0,.1+k*.45);x.shake(.2+k*.7);x.faville(x.L(0,16.45,-24.1),4)},at:[.15,.75,1.15,1.42,1.62,1.76,1.88,1.98].map((t,i)=>[t,x=>{const a=i*2.4,p=x.L(Math.sin(a)*5,17+Math.cos(a*1.3)*4,-29),e=x.L(Math.sin(a)*24,17+Math.cos(a*1.3)*20,-2);x.fx.beam(p,e,'#ffffff',.35+i*.1,1.1);x.fx.star(p,'#ffffff',3+i*.5,.3);x.snd(i%2?'para':'rottura')}])},
// un istante senza suono: solo una linea di luce, da un orizzonte all'altro
{d:1.35,sky:buio,cam:xy([0,5,34],[0,5.2,32],[0,13,-34],0,{fov:52,mano:.2}),on:x=>{x.zitto();x.fx.clear();x.flash(.7);x.fx.beam(x.L(-260,17,-34),x.L(260,17,-34),'#ffffff',.30,1.6)},up:(t,x)=>x.nodo(0)},
// poi cede tutto
{d:3.3,act:{bro:{su:[0,14.5,-21],verso:[5.5,6.5,2],posa:'sbalzo',ali:0,yaw:Math.PI}},cam:xy([12,8,16],[15,10,24],[0,16,-30],[0,14,-26],{fov:50,mano:4}),up:(t,x)=>{x.nodo(Math.min(1,t/1.2),Math.max(0,.5-t*.3),1.25*(1-Math.exp(-t*1.5)));x.shake(Math.max(0,1.5-t*.5))},at:[[.03,x=>{x.flash(1.2);x.snd('schianto');x.snd('campana');const c=x.L(0,17,-34);x.fx.star(c,'#ffffff',30,.6);x.fx.sphere(c,'#dff8ff',16,.9);x.fx.ring(c,'#dff8ff',60,1.6,.10);x.fx.burst(c,'#bff5ff',120,30,.3,2);x.fx.burst(c,'#ffffff',60,14,.2,2.4)}],...[0,1,2,3,4,5].map(i=>[.35+i*.26-i*i*.012,x=>x.strappo(i)]),[1.9,x=>x.snd('schianto')]]},
// l'onda attraversa la valle e dietro di lei il vento non c'è più
{d:2.7,cam:xy([20,2.2,120],[22,2.6,124],[0,14,-34],0,{fov:44,mano:2.4,suolo:0}),on:x=>{x.snd('vento');x.fx.ring(x.L(0,2,-10),'#ffffff',190,2.4,.05);x.fx.ring(x.L(0,6,-10),'#bff5ff',150,2.6,.03)},up:(t,x)=>{x.nodo(1,0,.95);x.shake(t>.9&&t<1.6?.9:.1)},at:[[1.0,x=>{x.flash(.35);x.snd('schianto');const p=x.L(16,1,108);for(let i=0;i<46;i++)x.fx.p(p.x+(Math.random()-.5)*26,p.y+Math.random()*4,p.z-Math.random()*8,(Math.random()-.5)*4,2+Math.random()*5,16+Math.random()*16,i%3?'#d8d2b4':'#dff8ff',.12,1.2,5,.9)}]]},
{d:3.4,cam:xy([-60,34,150],[-66,24,150],[0,2,0],[0,-3,0],{fov:46,mano:3}),on:x=>{x.snd('vento');x.shake(.8)}},
{d:5.4,sky:{h:21,c:.9,d:.35,f:.01,w:.2},say:N(3),cam:xy([32.4,.5,253.2],[31.4,.7,251.2],[30,1.1,247],[30,1.2,247],{fov:38,suolo:1}),up:(t,x)=>x.F.forEach((f,i)=>{f.g.scale.setScalar(f.s0*(.9+.1*Math.min(1,Math.max(0,t-.5-i*.5))));f.R.u.gl.value.set('#8fd8ff');f.anim(t<.5+i*.5?0:.016,x.T)}),at:[[.6,x=>{x.shake(.5);x.snd('rottura')}],[1.6,x=>x.shake(.4)]]},
{d:3.2,sky:{h:20.4,c:.75,d:.2,w:4},act:{io:{su:[0,96,60],posa:'cade',to:null,em:'paura',yaw:-1.57},bro:{su:[-6.4,108.5,62.5],verso:[-1.7,97.0,60.4],posa:'tuffo',ali:0,ombra:0,yaw:1.57,to:null,em:'sforzo'}},cam:xy([1.9,98.1,63.2],[1.1,97.6,62.8],[-.1,97.0,60],[-.85,97.9,60],{fov:48,mano:3.5}),on:x=>{x.mus('pull4');x.snd('vento')},up:(t,x)=>x.cade(t)},
{d:2.4,say:[B,'Your hand! Give me your hand!',2],em:'grido',act:{bro:{su:[-2.6,99.6,60.4],verso:[-1.6,97.9,60.1],posa:'tende',ali:1,yaw:1.57,to:I}},cam:cu(B,.55,{d:1.7,mano:3,fov:36}),up:(t,x)=>x.cade(t)},
{d:1.7,act:{io:{su:[0,96,60],posa:'alza',yaw:-1.57,to:B,em:'paura'},bro:{su:[-1.35,96.75,60],posa:'tende',yaw:1.57,to:I,ali:1,em:'sforzo'}},cam:xy([-.75,97.75,62.35],[-.72,97.65,62.05],[-.62,97.55,60],[-.62,97.5,60],{fov:36,mano:3}),up:(t,x)=>{x.cade(t);x.presa(t,0)},at:[[1.0,x=>{x.snd('schivata');x.shake(.35)}]]},
{d:2.6,act:{io:{su:[0,96,60],posa:'alza',yaw:-1.57,to:B,em:'sforzo'},bro:{su:[-1.0,96.6,60],posa:'tende',yaw:1.57,to:I,ali:1,em:'sforzo'}},cam:xy([-.62,97.62,61.75],[-1.05,97.8,63.3],[-.58,97.5,60],[-.55,97.35,60],{fov:34,mano:2.5}),on:x=>{x.snd('para');x.shake(.7)},up:(t,x)=>{x.cade(t);x.presa(t,1)}},
{d:2.2,say:[B,'Don’t look down. Look at me.',0],em:'dolce',act:{bro:{posa:'tende'}},cam:os(B,I,1,{mano:2}),up:(t,x)=>{x.cade(t);x.presa(t+2.6,1)},at:[[1.9,x=>x.flash(1.4)]]},
{d:2.2,nero:1,on:x=>{x.mus(null);x.snd('respiro')}},
{d:3.6,base:[0,8],sky:alba,act:{io:{at:[0,0],yaw:Math.PI,posa:'giace',occhi:1,em:'neutro'},bro:{at:[-1.5,-2.2],yaw:.6,to:I}},cam:xy([.32,1.0,.3],[.2,.85,.2],'io','io',{fov:30,rollio:.5}),at:[[1.7,x=>{x.A.io.occhi=0}],[.2,x=>x.mus('regione')]]},
{d:4.6,act:{io:{at:[0,0],yaw:Math.PI,posa:'ginocchio'}},at:[[1.5,x=>{x.A.io.posa='idle'}]],cam:xy([3.2,.7,3.6],[4.6,2.6,6.4],[0,1,0],[0,2.6,-6],{fov:46})},
{d:5.2,cam:xy([10,9,26],[2,15,34],[0,5,0],[0,8,-30],{fov:50}),on:x=>x.titolo('WindLoose','The island that forgot how to fall')}]},

risveglio:{cast:due({bro:{at:[-.1,-3.4],yaw:0,to:I,walk:[-.1,-.85],sp:1.5}}),shots:[
{d:2.4,cam:xy([2.9,1.5,2.7],[2.3,1.45,2.5],[-.1,1.1,-1],[0,1.25,-.3],{fov:36})},
{say:D('risveglio',0),em:'sollievo',cam:os(B,I,1)},
{say:D('risveglio',1),em:'curioso',act:{io:{posa:'su'}},cam:cu(I,.45)},
{d:1.6,cam:xy([1.4,.5,2.4],[1.6,.45,2.6],[0,2.6,-3],[0,6,-8],{fov:46})},
{say:D('risveglio',2),em:'colpa',act:{bro:{posa:'giu'}},cam:cu(B,-.55,{d:1.05,spinta:.2})},
{say:D('risveglio',3),em:'serio',act:{io:{posa:'idle'},bro:{posa:'indica'}},cam:xy([-2.8,1.5,.9],[-2.5,1.45,1.1],[-.05,1.25,-.1],0,{fov:32})},
{say:[I,'Then let’s go say good morning to a wall.',1],em:'ironico',act:{io:{posa:'fianchi'},bro:{posa:'idle'}},cam:cu(I,-.4,{d:1.2})},
{d:1.7,act:{bro:{em:'risata'}},cam:cu(B,.5,{d:1.25})}]},

immoti_d:{cast:due({io:{at:[.45,.5],yaw:2.7,posa:'ginocchio',to:null},bro:{at:[-2.6,-2.4],yaw:.7,walk:[-.75,-.55],sp:1.7,to:I}}),shots:[
{d:2.2,cam:xy([1.7,.35,-1.1],[1.4,.45,-.9],[.45,.75,.4],[.45,.85,.4],{fov:34}),on:x=>{x.gusci([[.55,-.25],[.2,-.5],[.95,-.35]])}},
{say:A('immoti',0),em:'triste',cam:xy([2.1,1.3,1.5],[1.9,1.35,1.3],[-.4,1.1,-.4],0,{fov:36})},
{d:1.3,act:{io:{posa:'idle',to:B,yaw:-2.2}},cam:cu(I,-.5,{d:1.3})},
{say:A('immoti',1),em:'dubbio',cam:cu(I,.35)},
{d:1.5,act:{bro:{posa:'giu',em:'triste'}},cam:cu(B,.5,{d:1})},
{say:A('immoti',2),em:'dolce',act:{bro:{posa:'idle',volto:0}},cam:os(B,I,-1)}]},

nadir:{cast:tre({nadir:{at:[.75,-.7],yaw:2.6,to:null,posa:'think'},bro:{at:[-1.1,.35],yaw:1.9,to:'nadir'}}),fogli:1,shots:[
{d:2.6,cam:xy([-1.9,.7,-3],[-1.2,1.2,-2.8],[.7,1.3,-.7],0,{fov:36})},
{say:D('nadir',0),em:'choc',act:{nadir:{yaw:-.4,to:I,posa:'ferma'}},cam:os('nadir',I,1)},
{say:D('nadir',1),em:'curioso',cam:cu(I,.4)},
{say:D('nadir',2),em:'paura',act:{nadir:{posa:'testa'}},cam:cu('nadir',-.45,{spinta:.25})},
{say:[H,'Look up. There. And there. And the one nobody visits.',0],em:'deciso',act:{nadir:{posa:'indica'}},cam:xy([-2.6,1.4,1.9],[-2.2,1.5,1.7],[.1,1.3,-.2],0,{fov:36})},
{d:2.8,base:[78,34],cam:xy([22,3,20],[17,9,22],[0,12,0],[0,15,0],{fov:44})},
{say:D('nadir',3),em:'deciso',base:null,act:{nadir:{posa:'talk'}},cam:cu('nadir',.4)},
{say:D('nadir',4),em:'dubbio',act:{bro:{posa:'giu',em:'triste'}},cam:cu(B,-.4,{d:1.1})},
{say:D('nadir',5),em:'ironico',act:{nadir:{posa:'fianchi'}},cam:xy([-.5,1.6,3.3],[-.2,1.55,2.9],[0,1.2,-.4],0,{fov:36})}]},

faro:{shots:x=>[
{d:2.1,cam:xy([2.6,1.2,7.6],[1.7,1.35,6.6],[0,1.4,4],[0,1.5,3.4],{fov:34}),act:{io:{at:[0,6],walk:[0,4.4],yaw:Math.PI,to:null,sp:1.5}},on:x=>x.musica(.25)},
{d:1.7,act:{io:{posa:'tocca'}},cam:xy([1.1,1.5,3.5],[.8,1.5,3.6],[.25,1.35,3.8],0,{fov:40}),at:[[.7,x=>{x.snd('campana');x.fx.burst(x.L(0,1.25,3.6),'#aef5e8',40,4);x.accendi()}]]},
{d:3.2,cam:xy([3.6,1.5,6.6],[4.6,x.h*.8,8],[0,3,0],[0,x.h+1.5,0],{fov:50}),on:x=>{x.fx.vortex(x.L(0,0,0),'#8ff5e0',4,x.h+12,6,1.4);x.musica(1);x.snd('el_vento')}},
{d:2.6,cam:xy([-4.6,x.h+4.6,5],[-6.4,x.h+4,7.6],[0,x.h+2.6,0],0,{fov:44}),at:[[.5,x=>{x.fx.ring(x.L(0,x.h+2.6,0),'#d8fff6',24,1.8,.3);x.flash(.25)}]]},
{d:3.4,cam:xy([26,x.h+7,30],[34,x.h+11,40],[0,x.h*.6,0],[0,x.h*.5,0],{fov:46}),on:x=>x.fx.ring(x.L(0,.4,0),'#8ff5e0',34,2.2,.4)}]},

faro1_d:{cast:tre({nadir:{at:[4.2,-3.4],walk:[.85,-.75],sp:4.2,to:I},bro:{at:[-1.1,-.4],yaw:.8,to:I},io:{at:[0,1.05],yaw:2.6,to:'nadir'}}),fogli:1,shots:[
{d:1.5,cam:xy([-2.4,1.1,1.8],[-2.1,1.2,1.7],[1,1.1,-1],[.5,1.2,-.6],{fov:38})},
{say:A('faro1',0),em:'entusiasta',act:{nadir:{posa:'esulta'}},cam:cu('nadir',.4,{d:1.5})},
{d:1.2,act:{io:{em:'gioia'}},cam:cu(I,-.45)},
{say:A('faro1',1),em:'nostalgia',act:{bro:{posa:'su'},nadir:{posa:'idle'}},cam:cu(B,.4)},
{say:[I,'You’re not smiling.',0],em:'dubbio',cam:os(I,B,-1)},
{say:[B,'Someone has to count.',3],em:'nostalgia',act:{bro:{posa:'giu'}},cam:cu(B,-.5,{d:1,spinta:.2})}]},

faro2_d:{sky:{h:19.6,c:.4,w:1.1},cast:due({io:{at:[0,.95],yaw:.6,posa:'su',to:null},bro:{at:[-.5,-1.2],yaw:.4,to:I}}),shots:[
{d:2.8,cam:xy([1.6,.6,2.9],[1.1,.75,2.6],[-.1,2,-.2],[0,1.5,.6],{fov:42}),on:x=>{x.snd('filo');x.musica(.3);x.fx.motes(x.L(0,1,0),4,4,'#bfe8ff',60,4)}},
{say:A('faro2',0),em:'meraviglia',cam:cu(I,.45)},
{d:1.4,act:{bro:{em:'paura'}},cam:cu(B,.3,{d:1.1})},
{say:A('faro2',1),em:'paura',act:{bro:{walk:[-.2,-.35],sp:1.4}},cam:os(B,I,1)},
{say:A('faro2',2),em:'dubbio',act:{io:{yaw:Math.PI,to:B,posa:'idle'}},cam:cu(I,-.3,{d:1,spinta:.25})},
{d:1.8,act:{bro:{yaw:-2.6,to:null,posa:'giu'}},cam:xy([-1.6,1.55,-1.7],[-1.4,1.5,-1.5],'bro','bro',{fov:28})},
{say:A('faro2',3),em:'colpa',cam:xy([-1.5,1.5,-1.5],[-1.25,1.5,-1.35],'bro','bro',{fov:26})},
{d:2,act:{bro:{walk:[-3.4,-5],sp:1.3}},cam:xy([.5,1.5,2.1],[.6,1.5,2.3],[-.6,1.2,-1.6],[-1.4,1.1,-3],{fov:36})}]},

faro3_d:{sky:{h:18.4,c:.6,w:1.4},cast:tre(),shots:[
{d:2,cam:xy([3.1,1.9,2.9],[2.6,1.6,2.7],[0,1.1,-.2],0,{fov:40})},
{say:A('faro3',0),em:'entusiasta',act:{nadir:{posa:'talk'}},cam:cu('nadir',-.4)},
{d:3,base:NODO,sky:buio,cam:xy([14,4,16],[10,3,9],[0,14,-34],[0,16,-34],{fov:42}),on:x=>x.shake(.4)},
{say:A('faro3',1),em:'triste',base:null,act:{bro:{yaw:2.6,to:null}},cam:cu(B,.5,{d:1.1})},
{say:[I,'You keep saying that like you’ve met.',0],em:'dubbio',act:{io:{to:B}},cam:cu(I,.4)},
{d:1.8,act:{bro:{posa:'giu',em:'triste'}},cam:cu(B,-.4,{d:.95,spinta:.2})}]},

gelido:{base:[-104,-200],yaw:0,sky:{h:21.2,c:.8,d:.25,s:1,w:2.8},cast:{io:{at:[0,12],yaw:Math.PI,walk:[0,8.5],sp:1.8,to:null}},shots:[
{d:3.4,cam:xy([0,1.7,16],[.9,1.6,12.5],[0,3,-10],[0,5,-18],{fov:42}),on:x=>x.musica(.2)},
{say:[I,'You kept every one of them. All by yourself.',0],em:'triste',cam:cu(I,.45)},
{d:2.2,cam:xy([3.4,.6,-1.6],[2.7,.7,-2.4],[0,1.2,-8],[0,2.2,-8],{fov:40}),at:[[.3,x=>{x.shake(.8);x.snd('rottura')}],[1.2,x=>{x.shake(.8);x.snd('el_gelo')}]]},
{d:2.6,cam:xy([-2.6,1,-1.5],[-3.6,2.2,.6],[0,3,-8],[0,4.4,-8],{fov:44}),at:[[.5,x=>{x.flash(.35);x.shake(1.6);x.snd('schianto');x.fx.ring(x.L(0,.4,-8),'#a8e8ff',26,1.4,.3);x.fx.motes(x.L(0,2,-8),4,4,'#dff4ff',70,2);x.boss()}]]},
{say:[I,'But it’s time to let them in.',0],em:'deciso',act:{io:{posa:'guardia'}},cam:cu(I,-.5,{d:1.4,fov:34}),on:x=>{x.snd('lama');x.musica(1)}}]},
abissale:{base:[530,548],yaw:0,cast:{io:{at:[0,12],yaw:Math.PI,walk:[0,8.5],sp:1.8,to:null}},shots:[
{d:3.2,cam:xy([0,1.7,16],[.9,1.6,12.5],[0,3,-10],[0,5,-18],{fov:42}),on:x=>x.musica(.2)},
{say:[I,'You were told to stay, so you stayed.',0],em:'triste',cam:cu(I,.45)},
{d:2.2,cam:xy([3.4,.6,-1.6],[2.7,.7,-2.4],[0,1.2,-8],[0,2.2,-8],{fov:40}),at:[[.3,x=>{x.shake(.8);x.snd('sguazzo')}],[1.2,x=>{x.shake(.8);x.snd('rottura')}]]},
{d:2.6,cam:xy([-2.6,1,-1.5],[-3.6,2.2,.6],[0,3,-8],[0,4.4,-8],{fov:44}),at:[[.5,x=>{x.flash(.3);x.shake(1.6);x.snd('schianto');x.fx.ring(x.L(0,.4,-8),'#7affe0',26,1.4,.3);x.fx.motes(x.L(0,2,-8),4,4,'#dffcff',70,2);x.boss()}]]},
{say:[I,'But the tide’s turning. It’s time to weigh anchor.',0],em:'deciso',act:{io:{posa:'guardia'}},cam:cu(I,-.5,{d:1.4,fov:34}),on:x=>{x.snd('lama');x.musica(1)}}]},
custode:{base:NODO,yaw:0,sky:{h:21.6,c:.95,d:.4,l:.5,w:2.6},cast:{io:{at:[0,15],yaw:Math.PI,walk:[0,10],sp:1.8,to:null}},shots:[
{d:3.2,cam:xy([0,1.7,19],[.9,1.6,14.5],[0,4,-10],[0,6,-20],{fov:42}),on:x=>x.musica(.2)},
{say:[I,'You were the one holding up the sky.',0],em:'triste',cam:cu(I,.45)},
{d:2.2,cam:xy([3.4,.6,-1.6],[2.7,.7,-2.4],[0,1.2,-8],[0,2.2,-8],{fov:40}),at:[[.3,x=>{x.shake(.8);x.snd('rottura')}],[1.3,x=>{x.shake(.8);x.snd('colpo')}]]},
{d:2.4,cam:xy([-2.6,1,-1.5],[-3.6,2.2,.6],[0,3,-8],[0,4.4,-8],{fov:44}),at:[[.5,x=>{x.flash(.35);x.shake(1.6);x.snd('schianto');x.fx.ring(x.L(0,.4,-8),'#ffb45a',26,1.4,.3);x.boss()}]]},
{d:1.4,act:{io:{posa:'guardia',em:'deciso'}},cam:cu(I,-.5,{d:1.4,fov:34}),on:x=>{x.snd('lama');x.musica(1)}}]},

nodo_d:{base:NODO,yaw:0,mus:0,sky:{h:19.3,c:.55,w:.7},cast:{io:{at:[0,3.2],yaw:Math.PI,posa:'su',to:null},bro:{at:[-2.6,10],walk:[-1.1,4.1],sp:1.4,yaw:Math.PI}},shots:[
{d:4,cam:xy([0,1.2,9.5],[0,1.7,7.6],[0,5,-12],[0,7,-20],{fov:44}),on:x=>{x.mus('sera');x.fx.vortex(x.L(0,0,-34),'#8ff5e0',6,28,16,.8)}},
{say:A('nodo',0),em:'sollievo',cam:cu(I,.5)},
{say:A('nodo',1),em:'serio',act:{bro:{posa:'idle',to:null}},cam:xy([-2.7,1.5,2.3],[-2.4,1.5,2.4],'bro','bro',{fov:30})},
{d:1.4,act:{io:{yaw:-2.2,to:B,posa:'idle'}},cam:xy([1.6,1.4,5.8],[1.4,1.45,5.4],[-.5,1.2,3.6],0,{fov:34})},
{say:A('nodo',2),em:'colpa',act:{bro:{yaw:2.2,to:I,posa:'giu'}},cam:cu(B,-.4)},
{d:1.6,act:{io:{em:'choc'}},cam:cu(I,.3,{d:1.05,spinta:.25}),on:x=>x.musica(.15)},
{say:A('nodo',3),em:'choc',cam:cu(I,.2,{d:.95})},
{d:2.6,sky:notte,act:{io:{su:[0,7.2,-18],posa:'sospeso',occhi:1,em:'neutro',yaw:0},bro:{at:[0,1],yaw:Math.PI,to:null,posa:'idle'}},cam:xy([0,1,6],[0,1.3,4.6],[0,4.8,-14],[0,5.4,-16],{fov:42}),on:x=>{x.mus('pull2');x.fx.beam(x.L(0,0,-18),x.L(0,30,-18),'#bfefff',.7,15);x.fx.motes(x.L(0,6,-18),3,7,'#cfeaff',60,8)}},
{say:A('nodo',4),em:'triste',cam:xy([2.1,7.9,-15.6],[1.4,8.2,-16],[0,8.3,-18],0,{fov:32})},
{d:1.8,act:{bro:{posa:'pugno',em:'rabbia'}},cam:cu(B,.4,{d:1.1})},
{d:1.5,act:{bro:{walk:[0,-9],sp:8}},cam:xy([2.8,.6,-7],[2.2,.7,-9],[0,1.2,-3],[0,1.3,-8],{fov:48,mano:3}),on:x=>x.snd('schivata')},
{d:1.6,act:{bro:{su:[0,2.2,-13],verso:[0,6.4,-16],posa:'fly',clip:2,ali:1}},cam:xy([5,2.4,-10],[4.4,3.4,-10.6],[0,4.8,-15],[0,6.6,-17],{fov:46}),at:[[.55,x=>{x.snd('taglio');x.snd('schianto');x.flash(1.3);x.shake(1.8);x.fx.slash(x.L(0,8.4,-17),x.Y(Math.PI),1.2,12,'#ffffff',{arc:3.3,life:.8});x.fx.ring(x.L(0,8,-18),'#dff8ff',30,1.5,.4)}]]},
{d:2.4,sky:buio,act:{io:{su:[0,6.5,-18],verso:[0,1.4,-17.4],posa:'cade',yaw:0},bro:{at:[0,-16.6],yaw:Math.PI,posa:'braccia'}},cam:xy([3.4,1.1,-14.2],[2.6,1.2,-14.8],[0,5,-17],[0,1.9,-17],{fov:46}),at:[[2,x=>x.flash(1.2)]]},
{say:A('nodo',5),em:'deciso',sky:alba,act:{io:{at:[0,3.2],yaw:-2.2,to:B,posa:'idle',em:'pianto',occhi:0},bro:{at:[-1.1,4.1],yaw:2.2,to:I,posa:'petto',ali:0,em:'deciso'}},cam:cu(B,-.35,{d:1.05}),on:x=>x.mus('regione')},
{say:A('nodo',6),em:'triste',cam:os(I,B,1)},
{d:3,act:{bro:{yaw:.9,to:null,posa:'su'},io:{yaw:.7,to:null}},cam:xy([-3,2,1],[-3.4,2.4,.2],[0,1.9,8],[1.6,3.6,30],{fov:48}),on:x=>x.pilastri()},
{say:A('nodo',7),em:'dolce',cam:xy([1.4,1.45,5.9],[1.2,1.5,5.7],'bro','bro',{fov:30})},
{say:[I,'Six more. Then teach me the rest on the way.',1],em:'sorriso',act:{io:{yaw:-2.2,to:B,posa:'mano',em:'sorriso'}},cam:cu(I,.35,{d:1.25})},
{d:1.6,act:{io:{at:[0,3.2],yaw:-.87},bro:{at:[-.8,3.88],yaw:2.27,to:I,posa:'mano',em:'sorriso'}},cam:xy([1.6,1.5,6.3],[1.35,1.5,6],[-.4,1.28,3.55],0,{fov:30})},
{d:4.6,act:{io:{su:[1.3,46,120],verso:[1.3,49,152],posa:'fly',ali:1,yaw:0,to:null},bro:{su:[-1.4,47,118],verso:[-1.6,50,151],posa:'fly',ali:1,yaw:0,to:null}},cam:xy([5.5,48,113],[7,51.6,145],[-.2,47,121],[-.4,50.8,153],{fov:46}),on:x=>{x.snd('ali');x.snd('vento')}}]}
};
/** tutte le battute, per la registrazione delle voci */
export const battute=()=>[...Object.values(FILM).flatMap(f=>(typeof f.shots=='function'?f.shots({h:20}):f.shots).map(s=>s.say).filter(Boolean)),...TALK.nadir,...TALK.bro];
