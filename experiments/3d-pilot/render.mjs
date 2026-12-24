import { chromium } from '/home/claude/rakit-sains/node_modules/playwright/index.mjs';
import fs from 'fs';
const [,, outDir, t0, t1, step] = process.argv;
fs.mkdirSync(outDir,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERROR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.goto('http://127.0.0.1:8899/index.html');await p.waitForFunction(()=>window.ready,null,{timeout:60000});await p.waitForTimeout(800);
const T0=+t0,T1=+t1,ST=+step;let i=Math.round(T0/ST);const st=Date.now();
for(let t=T0;t<T1-1e-6;t+=ST,i++){const d=await p.evaluate(tt=>window.frame(tt),t);fs.writeFileSync(`${outDir}/f${String(i).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
console.log('done',((Date.now()-st)/1000).toFixed(1),'s');await b.close();
