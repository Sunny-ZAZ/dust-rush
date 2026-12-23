npx esbuild src/provamondo.js --bundle --outfile=pub/provamondo.bundle.js --log-level=warning||exit 1
timeout 95 node tools/scatto.cjs provamondo.bundle.js 1280 720 "$@"
