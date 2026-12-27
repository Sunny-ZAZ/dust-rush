"""Ritocchi al solo file pubblicato (pub/gioco.js, dalla 49 in poi): sul telefono l'ingresso nel gioco usa meno memoria,
e se il telefono chiude la pagina la volta dopo si entra in modo piu' leggero.
Le aggiunte della 49 stanno solo in pub/gioco.js, non nei sorgenti: rifare il file dai sorgenti le cancellerebbe.
Uso: python3 tools/entra_leggero.py ENTRATA USCITA DA A"""
import sys
i,o,da,a=sys.argv[1:5];s=open(i).read()
def su(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:90]);s=s.replace(x,y)
s="""/* ingresso: si segna quando comincia e si toglie quando si gioca. Se al riavvio il segno c'e' ancora, il telefono aveva chiuso la pagina: si entra piu' leggeri, e quel telefono se lo ricorda */
var wlE=(()=>{let dentro=0,perso=0;const L=f=>{try{return f()}catch{return 0}},mem=Math.min(3,+L(()=>localStorage.wlentra)||0),n=Math.max(mem,+L(()=>sessionStorage.wlr)?1:0),torna=()=>L(()=>mem?localStorage.wlentra=mem:localStorage.removeItem("wlentra"));
addEventListener("pagehide",()=>{if(dentro&&!perso)torna()});
return{get n(){return n},su(){dentro=1;L(()=>localStorage.wlentra=Math.min(3,mem+1))},perso(){perso=1},ok(){if(dentro&&!perso){dentro=0;torna()}}}})();
"""+s
su('enter=async t=>{le.carica=!gr.has("foto"),','enter=async t=>{wlE.su();le.carica=!gr.has("foto"),')
su('await Promise.race([le.scalda([...e.team]),','(!Ye||wlE.n<1)&&await Promise.race([le.scalda([...e.team]),')
su('$o.opt.tutto=1;{let r=At.on,l=At.dof;','$o.opt.tutto=Ye&&wlE.n?0:1;if(!Ye){let r=At.on,l=At.dof;')
su('await le.ui.prova(e.team[0],()=>','Ye||await le.ui.prova(e.team[0],()=>')
su('for(let r=0;r<4;r++){fs.shadowMap.needsUpdate=!0;','for(let r=0;r<(Ye&&wlE.n?1:4);r++){fs.shadowMap.needsUpdate=!0;')
su('t(1,""),setTimeout(Ak,9e3)','t(1,""),setTimeout(Ak,9e3),setTimeout(()=>wlE.ok(),12e3)')
su('let s=Ye?/Face_00_SKIN/.test(t)?2048:1024:2048,','let s=Ye?/Face_00_SKIN/.test(t)?[2048,768,512,512][wlE.n]:[1024,768,512,512][wlE.n]:2048,')
su('+(Ee&&!o.low?"":s)+".webp"','+(Ee&&!o.low&&!Ye?"":s)+".webp"')
su('sessionStorage.wlr=e;try','sessionStorage.wlr=e;wlE.perso();try')
su('VERSIONE:'+da,'VERSIONE:'+a);su('t.v>'+da+'&&','t.v>'+a+'&&',2)
open(o,'w').write(s)
