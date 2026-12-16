#!/bin/bash
# Studio UI: index.src.html (Tailwind) -> ../ui/index.html (CSS di-compile & di-inline, tanpa CDN Tailwind)
# Sekali saja: npm install   |   lalu: ./build.sh
cd "$(dirname "$0")"
cat > tw.content.js <<'J'
const base=require('./tailwind.config.js');module.exports=Object.assign({},base,{content:['./index.src.html']});
J
npx tailwindcss -c tw.content.js -i in.css -o /tmp/rs-tw.css --minify
python3 -c "s=open('index.src.html').read();open('../ui/index.html','w').write(s.replace('/*TAILWIND*/',open('/tmp/rs-tw.css').read()))"
rm -f tw.content.js; echo "ui/index.html diperbarui"
