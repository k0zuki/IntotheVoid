process.chdir(__dirname);const fs=require('node:fs');require('../masks.js');require('../garments.js');let src=fs.readFileSync('../sprites.js','utf8');
if(!process.argv.includes('--real'))src=src.replace('const tx=x+max(sw,7)+[9,10,6,6,7,10][tool],ty=carry;',`const high=tool===0||tool===5;
 const tx=x+max(sw,7)+[9,10,6,6,7,11][tool]+(high?lean:0),ty=carry+(high?[5,4,2,0,0][height]:0);`);
const points=new Uint8Array(4096);
const M=globalThis.drawArchiveMask;let tally=0;
globalThis.drawArchiveMask=({pix,...rest})=>M({pix:(x,y,color)=>{
 if(color!==rest.ink)points[y*64+x]=1;pix(x,y,color)
},...rest});
src=src.replace('if(x>=0&&x<S&&y>=0&&y<S)cells[y*S+x]=c','if(x>=0&&x<S&&y>=0&&y<S){if(started&&points[y*S+x]){tally++;points[y*S+x]=0}cells[y*S+x]=c}');
src=src.replace('host.drawArchiveMask','var started=false;host.drawArchiveMask').replace('function implement(){','started=true;function implement(){');
src=src.slice(0,src.indexOf('// One native pixel'))+'}\nhost.drawAkhuSprite=drawAkhuSprite;})(globalThis);';
new Function('points','tally',src.replace('tally++;','tally();'))(points,()=>tally++);
const losses={},worst={},hit={},cases={};
let done=0;
for(let tool of [0,5,3,2,1,4]) {
 losses[tool]=0;hit[tool]=0;
 for(let body of [1,2,4,0,3,5])for(let height of [0,1,2,3,4])for(let mask=0;mask<13;mask++)for(let f of [0,1]){
 let state={tool,body,mask,height,outfit:3,dye:1,seed:1};
 points.fill(0);tally=0;
 drawAkhuSprite({},state,f?'walk':'idle',2);done++;
 if(tally>0){
 if(tally>losses[tool]){losses[tool]=tally;worst[tool]=state}
 hit[tool]++;
 }
 }
 console.log(tool,losses[tool],hit[tool],worst[tool]);
}
console.log('done',done)
