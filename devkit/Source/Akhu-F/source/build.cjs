const fs=require('node:fs');
const folder=require('node:path');
const to=folder.resolve(process.argv[2]||'Akhu-Expeditions.html');process.chdir(__dirname);
const src=['masks','garments','sprites','party','scenery','pack','app'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n;\n');
new Function(src);
fs.writeFileSync(to,fs.readFileSync('page.html','utf8').replace('/*SCRIPTS*/',()=>src));
