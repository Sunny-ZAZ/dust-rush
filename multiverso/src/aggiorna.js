// "Aggiorna": quando esce una versione nuova mentre si gioca, un avviso in un momento tranquillo. Si salva e si riparte
export const VERSIONE=typeof __V__=='number'?__V__:0;
const leggi=async()=>{const r=await fetch('versione.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();if(!(j.v>0))throw 0;return j};
const riparti=v=>{const u=new URL(location.href);u.searchParams.set('v',v+'.'+Date.now().toString(36));u.hash='';location.replace(u.href)};
export const agg={nuova:null,on:0,poi:0,
async controlla(){if(!VERSIONE||this.on)return;try{const j=await leggi();if(j.v>VERSIONE)this.nuova=j}catch{}this.mostra()},
mostra(){if(this.nuova&&!this.on&&Date.now()>this.poi&&this.libero())this.avviso(this.nuova)},
avviso(j){this.on=1;this.prima();const e=document.createElement('div');e.className='agg';e.setAttribute('role','alertdialog');e.setAttribute('aria-label','Aggiornamento disponibile');e.innerHTML='<div><h2>Aggiornamento disponibile</h2><p></p><span><button class="oro">Aggiorna</button><button>Più tardi</button></span></div>';e.querySelector('p').textContent=(j.note||'È pronta una nuova versione.')+' I tuoi progressi restano al loro posto.';const [a,b]=e.querySelectorAll('button');a.onclick=()=>{a.disabled=true;a.textContent='Un momento…';this.salva();riparti(j.v)};/* piu' tardi: si ripropone dopo un quarto d'ora */b.onclick=()=>{e.remove();this.on=0;this.poi=Date.now()+9e5;this.dopo()};document.querySelector('#ui').append(e)},
avvia(o){Object.assign(this,o);setInterval(()=>document.hidden||this.controlla(),24e4);setInterval(()=>this.mostra(),3000);document.addEventListener('visibilitychange',()=>document.hidden||this.controlla());this.controlla()}};
