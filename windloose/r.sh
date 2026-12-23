P=/tmp/claude-0/s/549370502282/scratchpad
npx esbuild stili/stili.js --bundle --outfile=stili/stili.bundle.js --log-level=warning
one(){ timeout 100 node shot.cjs stili/stili.bundle.js $P/$3$1.png 1280 720 "s=$1&c=$2" 2>&1 | grep -v ReadPixels | head -20; }
for c in 0 1; do n=s; [ $c = 1 ] && n=c; for i in 0 1 2 3; do one $i $c $n & done; wait; done
cat > stili/foglio.cjs <<'J'
const s=require('sharp'),P=process.argv[2],N=['1  Cinematico: realismo + anime','2  Anime netto','3  Pittorico','4  Notte luminosa'];
(async()=>{for(const [n,o] of [['s','WindLoose-stili'],['c','WindLoose-primi-piani']]){const im=[];for(let i=0;i<4;i++){const left=(i%2)*1288,top=(i>>1)*728;im.push({input:P+'/'+n+i+'.png',left,top},{input:Buffer.from(`<svg width="700" height="80"><rect width="${90+N[i].length*17}" height="62" fill="#0b1018" fill-opacity=".82"/><text x="26" y="43" font-family="DejaVu Sans" font-size="29" fill="#fff">${N[i]}</text></svg>`),left,top:top+658})}
await s({create:{width:2568,height:1448,channels:3,background:'#0b1018'}}).composite(im).jpeg({quality:91}).toFile(__dirname+'/'+o+'.jpg')}})()
J
node stili/foglio.cjs $P
