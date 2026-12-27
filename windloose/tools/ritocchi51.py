"""Ritocchi 51 al solo file pubblicato (vedi entra_leggero.py): forme senza vertici ripetuti, tasto della visuale immediato.
Uso: python3 tools/ritocchi51.py ENTRATA USCITA"""
import sys
i,o=sys.argv[1:3];s=open(i).read()
def su(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:90]);s=s.replace(x,y)
s=r"""/* le forme del mondo nascono con ogni vertice ripetuto 3-6 volte: qui i doppioni identici si uniscono e i triangoli li richiamano per numero.
   Il disegno e' lo stesso, punto per punto; memoria e lavoro della scheda grafica calano a un terzo. Le forme piccole restano com'erano: alcune si deformano giocando */
async function wlSalda(T,radici){
 const fatte=wlSalda.f??=new WeakSet,L=[];for(const r of radici)r.traverse(q=>{const g=q.geometry;if(q.isMesh&&!q.isSkinnedMesh&&g&&!g.index&&!fatte.has(g)){fatte.add(g);L.push(g)}});
 let t0=performance.now(),H=new Int32Array(0);
 for(const g of L){const p=g.attributes.position,n=p?.count|0;if(n<1500||p.version||g.isInstancedBufferGeometry||Object.keys(g.morphAttributes).length)continue;
  const K=Object.keys(g.attributes),A=K.map(k=>g.attributes[k]);if(A.some(a=>a.isInterleavedBufferAttribute||a.isInstancedBufferAttribute||!(a.array instanceof Float32Array)||a.array.length!=n*a.itemSize||a.usage!=35044))continue;
  const U=A.map(a=>new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length)),S=A.map(a=>a.itemSize),m=U.length;let c=4096;while(c<n*1.5)c*=2;if(H.length<c)H=new Int32Array(c);H.fill(-1,0,c);
  const I=new Uint32Array(n),primi=new Uint32Array(n);let u=0;
  for(let i=0;i<n;i++){let h=0;for(let a=0;a<m;a++){const q=U[a],z=S[a];for(let j=i*z,e=j+z;j<e;j++)h=Math.imul(h^q[j],0x9E3779B1)^(h>>>15)}h=(h^h>>>16)&(c-1);
   for(;;){const e=H[h];if(e<0){H[h]=u;primi[u]=i;I[i]=u++;break}const v=primi[e];let ok=1;for(let a=0;a<m&&ok;a++){const q=U[a],z=S[a];for(let j=0;j<z;j++)if(q[i*z+j]!==q[v*z+j]){ok=0;break}}if(ok){I[i]=e;break}h=h+1&c-1}}
  if(u<n*.8){g.boundingSphere||g.computeBoundingSphere();g.dispose();A.forEach((a,k)=>{const z=a.itemSize,B=new Float32Array(u*z),q=a.array;for(let i=0;i<u;i++)for(let j=0,v=primi[i]*z;j<z;j++)B[i*z+j]=q[v+j];g.setAttribute(K[k],new T.BufferAttribute(B,z,a.normalized))});g.setIndex(new T.BufferAttribute(u<65535?new Uint16Array(I):I,1))}
  if(performance.now()-t0>40){await new Promise(r=>setTimeout(r));t0=performance.now()}}
}
"""+s
su('m.op||(m.s=_n(f,d,.5,g.y,g.y+.75)),Cp.push(m),l++}t(.3,"")}','m.op||(m.s=_n(f,d,.5,g.y,g.y+.75)),Cp.push(m),l++}try{await wlSalda(b,[ln])}catch(r){console.error(r)}t(.3,"")}')
# il tasto risponde appena lo si tocca, come tutti gli altri comandi: il clic del browser si perde se il dito scivola o se un altro dito e' sullo schermo
su('return s.addEventListener("click",A=>{if(A.target.dataset.s!=null)','''return L.addEventListener("pointerdown",A=>{A.button||(A.preventDefault(),A.stopPropagation(),L.wl=performance.now(),z())}),s.addEventListener("click",A=>{if(A.target==L)return A.detail||z();if(performance.now()-(L.wl||-1e9)<450)return;if(A.target.dataset.s!=null)''')
# un pizzico di grafica che non costa nulla al telefono: contorni piu' netti, colori e contrasto appena piu' vivi
su('nit.value=Re==k?.55:.3','nit.value=Re==k?.72:.62');su('l.nit??.8','l.nit??.92')
su('onde:[.72,1,1,.34,.72,','onde:[.80,1.08,1.01,.38,.70,')
su('VERSIONE:50','VERSIONE:51');su('t.v>50&&','t.v>51&&',2)
open(o,'w').write(s)
