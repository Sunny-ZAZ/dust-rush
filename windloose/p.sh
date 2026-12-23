npx esbuild src/prova.js --bundle --outfile=pub/prova.bundle.js --log-level=warning||exit 1
timeout 90 node tools/scatto.cjs prova.bundle.js 1280 720 "$@"
