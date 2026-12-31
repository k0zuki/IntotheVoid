const fs=require('node:fs'),path=require('node:path');
const out=path.resolve(process.argv[2]||'Akhu-Generator.html');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8');
const code=['icons','figure','sprites','export','lineup','app'].map(n=>read(n+'.js')).join('\n;\n');
new Function(code);
const data=Object.fromEntries(fs.readdirSync('art').filter(f=>f.endsWith('.webp')).map(file=>[file.slice(0,-5),'data:image/webp;base64,'+fs.readFileSync('art/'+file).toString('base64')]));
const html=read('shell.html').replace('/*STYLE*/',()=>read('style.css')).replace('/*ATLASES*/',()=>JSON.stringify(data)).replace('/*SCRIPT*/',()=>code);
fs.writeFileSync(out,html);console.log(out,Buffer.byteLength(html));
