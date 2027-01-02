// npm run monta            costruisce il gioco con la versione attuale
// npm run nuova -- "nota"  versione nuova: chi sta giocando vede il tasto Aggiorna
import {build} from 'esbuild';import {readFileSync,writeFileSync,existsSync,readdirSync,statSync} from 'fs';import {createHash} from 'crypto';
const F='pub/versione.json',j=existsSync(F)?JSON.parse(readFileSync(F)):{v:0,note:'',f:{}},nota=process.argv[2];if(nota){j.v++;j.note=nota}
await build({entryPoints:['src/gioco.js'],bundle:true,minify:true,format:'esm',outfile:'pub/gioco.js',define:{__V__:String(j.v)}});
if(nota){const L=[],giu=d=>{for(const n of readdirSync('pub/'+d)){const p=d+n;statSync('pub/'+p).isDirectory()?giu(p+'/'):L.push(p)}};giu('');j.f={};/* ogni file con la sua impronta: si riscarica solo cio' che e' cambiato */for(const p of L.sort())if(!['versione.json','index.html'].includes(p))j.f[p]=createHash('sha1').update(readFileSync('pub/'+p)).digest('hex').slice(0,7);writeFileSync(F,JSON.stringify(j))}
console.log('versione',j.v);
