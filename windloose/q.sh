npx esbuild src/provaposa.js --bundle --outfile=pub/provaposa.bundle.js --log-level=warning||exit 1
timeout 95 node tools/scatto.cjs provaposa.bundle.js 1280 720 "$@"
