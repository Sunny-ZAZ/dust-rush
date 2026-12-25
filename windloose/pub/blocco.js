// Sul telefono WindLoose resta sempre in orizzontale. Il gioco vive in una cornice che, con lo schermo
// in verticale, viene ruotata: così funziona anche dove il browser non permette di bloccare la rotazione.
(function(){
var dentro=/[?&]dentro/.test(location.search),tocco=matchMedia('(pointer:coarse)').matches&&navigator.maxTouchPoints>0;
function avvia(){var s=document.createElement('script');s.src='gioco.js'+(window.WLF?'?v='+WLF.v:'');document.body.appendChild(s)}
if(dentro||!tocco)return avvia();
var orig=document.body.innerHTML,css=document.createElement('style');
css.textContent='html,body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;background:#08161f}#cor{position:absolute;left:0;top:0;border:0;transform-origin:0 0;background:#08161f}#mis{position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}';
document.head.appendChild(css);
document.body.innerHTML='<iframe id="cor" title="WindLoose" allow="fullscreen; autoplay; gamepad; screen-wake-lock"></iframe><div id="mis"></div>';
var f=document.getElementById('cor'),m=document.getElementById('mis'),q=location.search;
function misura(){
// con la tastiera aperta lo schermo si accorcia: non è una rotazione
try{var x=f.contentDocument.activeElement;if(x&&x.tagName=='INPUT'&&x.type!='range'&&f.style.width)return}catch(e){}
var w=innerWidth,h=innerHeight,v=h>w,c=getComputedStyle(m),i=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft];
f.style.width=(v?h:w)+'px';f.style.height=(v?w:h)+'px';f.style.transform=v?'translateX('+w+'px) rotate(90deg)':'none';
// margini della tacca: ruotando, l'alto del telefono diventa la sinistra del gioco
var o=v?[i[1],i[2],i[3],i[0]]:i;try{var r=f.contentDocument.documentElement.style;['--st','--sr','--sb','--sl'].forEach(function(n,k){r.setProperty(n,o[k])})}catch(e){}scrollTo(0,0)}
addEventListener('resize',misura);addEventListener('orientationchange',function(){setTimeout(misura,60);setTimeout(misura,400)});if(window.visualViewport)visualViewport.addEventListener('resize',misura);
f.onload=function(){var d=null;try{d=f.contentDocument}catch(e){}
if(!d||!d.getElementById('gl')){css.remove();document.body.innerHTML=orig;return avvia()}
misura();f.focus();d.addEventListener('focusout',function(){setTimeout(misura,350)});
// dove il browser lo permette (Android) blocca davvero lo schermo e va a tutto schermo
d.addEventListener('click',function b(){d.removeEventListener('click',b,true);try{var e=document.documentElement,p=e.requestFullscreen&&e.requestFullscreen({navigationUI:'hide'});if(p)p.then(function(){return screen.orientation.lock('landscape')}).catch(function(){})}catch(x){}},true)};
misura();f.src=location.pathname+(q?q+'&':'?')+'dentro=1';
})();
