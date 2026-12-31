const fs = require('node:fs');
process.chdir(__dirname);
const source = '../Into-the-Void';
const load = path=>JSON.parse(fs.readFileSync(path,'utf8'));
const regions = load(source+'/regions.json');
const preview = process.argv.includes('--test');
const records=preview ? ['glasshouse','orchard','foundry','watch','archive','infirmary'].map((id,i)=>({
  id, name:id[0].toUpperCase()+id.slice(1), stage:i<4?'Founding':'First expansion',
  description:'Hot water from the furnaces keeps barley alive under glass through the cold season.',
  effect:i%2 ? 'Prevents one injury when delegates return from a crossing.' : '+2 food per staffed cycle.'
})):load('../catalogue-data.json');
if(!preview) {
 if(records.length!==12 || new Set(records.map(x=>x.id)).size!==records.length)throw Error('Expected 12 buildings');
 if(!records.every(x=>regions[x.id])) throw Error('Missing sprites '+records.filter(x=>!regions[x.id]).map(x=>x.id).join(', '));
}
const imgs=['lif-khuf','structure','founding','fittings',...preview?[]:['expansion']];
const data=imgs.map(name=>{
 const img=fs.readFileSync(source+'/art/'+name+'.png');
 const w=img.readUInt32BE(16),h=img.readUInt32BE(20);
 return '<image id="src-'+name+'" width="'+w+'" height="'+h+'" href="data:image/png;base64,'+img.toString('base64')+'"/>';
}).join('');
const pack=fs.readFileSync('./view.html','utf8').replace('@@ART@@',()=>data)
 .replace('@@AREAS@@',()=>JSON.stringify(regions).replaceAll('<','\\u003c'))
 .replace('@@RECORDS@@',()=>JSON.stringify(records).replaceAll('<','\\u003c'));
fs.writeFileSync(preview?'test.html':'preview.html',pack);
console.log(records.length,'buildings',pack.length,'bytes');
