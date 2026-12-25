// Aggiornamenti. All'avvio non si ferma mai nessuno: la pagina chiede da sé la versione di oggi (index.html).
// Se ne esce una mentre si gioca, l'avviso aspetta un momento tranquillo; al tocco si salva, si spegne la grafica e si riparte
export const VERSIONE=typeof __V__=='number'?__V__:0;
let on=0,nuova=null;const cima=()=>{try{void top.location.href;return top}catch{return window}};
const leggi=async()=>{const r=await fetch('versione.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();if(!(j.v>0))throw 0;return j};
const riparti=v=>{const w=cima(),u=new URL(w.location.href);u.searchParams.set('v',v+'.'+Date.now().toString(36));u.searchParams.delete('dentro');u.hash='';w.location.replace(u.href)};
export const patch={VERSIONE,esce:0,get on(){return!!on},prima(){},libero:()=>true,
/** all'avvio: se il browser ha tirato fuori un gioco vecchio si ricarica da solo, una volta sola, e poi si gioca comunque */
async avvio(){if(!VERSIONE||window.WLP)return 0;try{const j=window.WLF||await leggi();if(j.v>VERSIONE&&+sessionStorage.wlagg!=j.v){sessionStorage.wlagg=j.v;riparti(j.v);return 1}}catch{}return 0},
async controlla(){if(on||!VERSIONE||window.WLP)return;try{const j=await leggi();if(j.v>VERSIONE&&+sessionStorage.wlagg!=j.v)nuova=j}catch{}this.mostra()},
mostra(){if(nuova&&!on&&this.libero()){const j=nuova;nuova=null;this.blocca(j)}},
blocca(j){on=1;try{this.prima()}catch{}const e=document.createElement('div');e.id='agg';e.setAttribute('role','alertdialog');e.innerHTML='<div><h2>Aggiornamento disponibile</h2><p></p><button class="bt g">Aggiorna</button><button class="bt o">Più tardi</button></div>';const p=e.querySelector('p'),b=e.querySelector('.g'),o=e.querySelector('.o');p.textContent=(j.note||'È pronta una nuova versione di WindLoose.')+'. I tuoi progressi restano al loro posto.';document.body.append(e);
o.onclick=()=>{e.remove();on=0;clearInterval(this.iv);this.dopo?.()};
b.onclick=()=>{b.disabled=o.disabled=true;p.textContent='Un momento, riparto…';this.esce=1;try{sessionStorage.wlagg=j.v}catch{}try{this.spegni?.()}catch{}setTimeout(()=>riparti(j.v),250)}},
avvia(prima,dopo){this.prima=prima;this.dopo=dopo;this.iv=setInterval(()=>document.hidden||this.controlla(),24e4);setInterval(()=>this.mostra(),3000);document.addEventListener('visibilitychange',()=>document.hidden||this.controlla())}};
