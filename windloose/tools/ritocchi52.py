"""Ritocchi 52 al solo file pubblicato (vedi entra_leggero.py): vista dal sottosuolo anche se si parte da Normale.
Sul telefono i dati dei modelli si liberano al primo disegno; la gonna chiusa per la vista da sotto si preparava dopo, non li trovava piu' e la camera restava ferma.
Uso: python3 tools/ritocchi52.py ENTRATA USCITA"""
import sys
i,o=sys.argv[1:3];s=open(i).read()
def su(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:90]);s=s.replace(x,y)
s="""/* tiene in memoria solo cio' che serve a chiudere la gonna nella vista da sotto: i pezzi che pendono dal bacino */
var wlNo=()=>{},wlTieni=(g,copia)=>{for(const a of [g.index,g.attributes.position,g.attributes.skinIndex,g.attributes.skinWeight])if(a&&a.array.length){if(copia&&a.array.byteLength<a.array.buffer.byteLength)a.array=a.array.slice();a.onUploadCallback=wlNo}},
wlGonna=(H,calzoni)=>{if(calzoni.has(H.o?.skirt))return;const hi=H.B.C_Hips;H.root.traverse(q=>{const A=q.isSkinnedMesh&&q.geometry.attributes,b=A?q.skeleton.bones.indexOf(hi):-1;if(b<0||!A.uv||!q.geometry.index||!A.skinIndex?.array.length)return;const I=A.skinIndex.array,W=A.skinWeight;for(let i=0;i<A.position.count;i++){let w=0;for(let j=0;j<4;j++)if(I[i*4+j]==b)w+=W.getComponent(i,j);if(w>.9)return wlTieni(q.geometry,1)}})};
"""+s
su('o=E9(ch,ch.j.g[t]),','o=E9(ch,ch.j.g[t]),Ye&&o.attributes.skinIndex&&wlTieni(o),')
su('return S.molle=new hb(S,','return Ye&&wlGonna(S,u9),S.molle=new hb(S,')
su('if(t.fod_=null,u9.has(t.o?.skirt))return null;','if(t.fod_=null,u9.has(t.o?.skirt))return null;t.lod?.(0);')
su('VERSIONE:51','VERSIONE:52');su('t.v>51&&','t.v>52&&',2)
open(o,'w').write(s)
