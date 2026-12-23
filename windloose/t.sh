P=/tmp/claude-0/s/549370502282/scratchpad
npx esbuild stili/traveller.js --bundle --outfile=stili/traveller.bundle.js --log-level=warning || exit 1
for v in ${2:-0 1 2}; do (timeout 110 node shot.cjs stili/traveller.bundle.js $P/t$v.png 1280 720 "v=$v&p=${1:-1}" 2>&1 | grep -v ReadPix | cut -c1-600 | head -25) & done; wait
