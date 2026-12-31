'use strict';
process.chdir(__dirname);
const fs=require('node:fs'),{createCanvas}=require('@napi-rs/canvas');
for(const s of ['masks','garments','sprites'])require('../'+s+'.js');
const M=globalThis.drawArchiveMask;
const rows=6,cols=6,zoom=4,extra=24,grid=createCanvas(64*zoom*cols,(64*zoom+extra)*rows),ctx=grid.getContext('2d');
ctx.imageSmoothingEnabled=false;
const c=createCanvas(64,64),g=c.getContext('2d');
let maskpix=new Map();
globalThis.drawArchiveMask=({pix,...rest})=>M({pix:(x,y,color)=>{
 if(color!==rest.ink)maskpix.set((y*64+x),color);pix(x,y,color)
},...rest});
const rgb={};
function code(text){
 if(!rgb[text])rgb[text]=Number.parseInt(text.replace(/^#/,''),16);
 return rgb[text];
}
function inspect(s,m,f){
 g.clearRect(0,0,64,64);
 maskpix.clear();globalThis.drawAkhuSprite(g,s,m,f);
 const pixels=g.getImageData(0,0,64,64).data;
 let loss=0,left=4096,voidArea=0,vRows=0;
 for(const [j,color] of maskpix){
  const k=j<<2;
  if((pixels[k]<<16|pixels[k+1]<<8|pixels[k+2])!==code(color))loss++;
 }
 for(let y=10;y<60;y++){
  let any=0;
  for(let x=14;x<46;x++){
   const k=(y*64+x)<<2;
   if(pixels[k]===8&&pixels[k+1]===6&&pixels[k+2]===16){any=1;voidArea++}
  }
  vRows+=any;
 }
 return {loss,voidArea,vRows};
}
const target=[0,2,4,3,5,12],tools=[0,1,2,3,5,4];
const sets=Array.from({length:rows*cols},(_,i)=>{
 const j=i%cols,k=Math.floor(i/cols);
 return {
 body:k===0?j:[0,1,3,5,4,2][k],
 height:k===0?[4,0,3,1,2,4][j]:k%2?0:4,
 mask:k===0?target[j]:[0,2,4,7,5,1,3,9,10,8,6,12,11][(i-6)%13],
 outfit:k===0?j:(k*3+5*j)%6,
 tool:tools[j],dye:k===0?0:(3*j+5*k)%8,seed:4593+i
 };
});
let worstLoss=0,worstVoid=1000,lossSet=null,voidSet=null,counts=0,visible=0,lowest=1000,lowestSet=null;
for(let i=0;i<sets.length;i++){
 const j=i%cols,k=Math.floor(i/cols),s=sets[i],x=j*64*zoom,y=k*(64*zoom+extra);
 for(let m of ['idle','walk'])for(let f=0;f<8;f++){
  const p=inspect(s,m,f);counts++;
  if(p.loss>worstLoss){worstLoss=p.loss;lossSet={s,m,f}};
  if(p.voidArea<worstVoid){worstVoid=p.voidArea;voidSet={s,m,f}}
  if(p.vRows<lowest){lowest=p.vRows;lowestSet={s,m,f}}
  if(p.vRows>0)visible++;
 }
 const m=k%2||k===0?'idle':'walk',f=i%8,p=inspect(s,m,f);
 ctx.fillStyle=k===0?'#ead6b9':k%2?'#262128':'#ac8c68';ctx.fillRect(x,y,64*zoom,64*zoom);
 ctx.drawImage(c,x,y,64*zoom,64*zoom);
 ctx.font='15px monospace';ctx.fillStyle='#ffdeae';
 ctx.fillText('b'+s.body+' h'+s.height+' '+String.fromCharCode(65+s.mask)+' o'+s.outfit+' d'+s.dye+' t'+s.tool+'  '+p.loss+' '+p.voidArea,x+8,y+64*zoom+16);
}
fs.writeFileSync('spots.png',grid.toBuffer('image/png'));
console.log({counts,visible,worstLoss,worstVoid,lossSet,voidSet,lowest,lowestSet});
