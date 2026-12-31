'use strict';
const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const old=false,all=process.argv.includes('--all'),sample=process.argv.includes('--sample');
const opts=old?{body:5,height:1,outfit:5,tool:6,mask:5,dye:6}:{body:6,height:5,outfit:6,tool:6,mask:13,dye:8};
const labels=Object.keys(opts),modes=['idle','walk'];
const begin=Date.now();
if(!old){require('../masks.js');require('../garments.js');}
const src=fs.readFileSync(old?'../../akhu/src/sprites.js':'../sprites.js','utf8');
let state, motion, frame, count=0, x0=64,x1=-1,y0=64,y1=-1,small=4096,large=0;
let maxJump=0,worst=null,mindistinct=[8,8],problems={},examples={},hash=1;
function note(key,extra=true){
 if(!problems[key]){problems[key]=0;examples[key]=[]}
 problems[key]++;if(examples[key].length<4)examples[key].push({state,motion,frame,extra});
}
let beyond=false,illegal=false;
globalThis.checkPix=(x,y,c)=>{
 if(x<0||x>=64||y<0||y>=64)beyond=true;
 if(!Number.isFinite(x)||!Number.isFinite(y)||!c)illegal=true;
};
let edited=src.replace(/function pix\(x,y,c\)\{x=round\(x\);y=round\(y\);/,'$&globalThis.checkPix(x,y,c);');
const trace=edited!==src;
new Function(edited)();
const pixels=new Uint8Array(66*66),queue=new Int16Array(66*66);
const moves=[-67,-66,-65,-1,1,65,66,67];
let colors=new Map(),num=0,area=0,l,r,t,b;
const c={
 set fillStyle(v){
  
  num=colors.get(v);
  if(!num){if(!v || !/^#[0-9a-f]{6}$/i.test(v))illegal=true;num=colors.size+1;colors.set(v,num)}
 },
 fillRect(x,y,w,h){
  if(!Number.isInteger(x+y+w+h)||x<0||y<0||x+w>64||y+h>64||w<=0||h<=0)beyond=true;
  hash=(Math.imul(hash,16777619)^(x+64*y+4096*w+262144*num))>>>0;
  if(x<l)l=x;if(y<t)t=y;if(x+w-1>r)r=x+w-1;if(y+h-1>b)b=y+h-1;
  for(let i=0;i<h;i++){const j=66*(y+i+1)+x+1;for(let k=j;k<j+w;k++)pixels[k]=1}
  area+=w*h;
 }
};
function inspect(s,m,f,checks=true){
 state=s;motion=m;frame=f;hash=2166136261;area=0;beyond=illegal=false;l=t=64;r=b=-1;
 pixels.fill(0);
 try{globalThis.drawAkhuSprite(c,s,m,f)}catch(e){console.error({s,m,f});throw e}
 if(!checks)return hash;
 if(beyond)note('OOB');
 if(illegal)note('illegal');
 if(l<=0||t<=0||r>=63||b>=63)note('edge',[l,t,r,b]);
 if(area<300||area>2500)note('area',area);
 if(b<59||b>61)note('baseline',b);
 x0=Math.min(l,x0);x1=Math.max(r,x1);y0=Math.min(t,y0);y1=Math.max(b,y1);
 small=Math.min(small,area);large=Math.max(large,area);
 // flood fill one component from the topmost pixel; transparent padding on all sides
 let i=66*(t+1)+1;while(i<pixels.length&&!pixels[i])i++;
 queue[0]=i;pixels[i]=0;let tail=1;
 for(let h=0;h<tail;h++){
  let j=queue[h];
  for(let a=0;a<8;a++){let n=j+moves[a];if(pixels[n]){pixels[n]=0;queue[tail++]=n}}
 }
 if(tail!==area)note('fragments',area-tail);
 count++;return hash;
}
const unique={};
for(const [field,n] of Object.entries(opts)){
 const arr=[[],[]];let s={body:2,height:2,outfit:2,mask:2,tool:1,dye:1,seed:9};
 for(let j=0;j<2;j++)for(let v=0;v<n;v++)arr[j].push(inspect({...s,[field]:v},modes[j],j*3,false));
 unique[field]=arr.map(x=>new Set(x).size);
}
let groups=0;
const startMask=+process.env.FROM||0,endMask=+process.env.TO||opts.mask;
for(let body=0;body<opts.body;body++)for(let height=0;height<opts.height;height++)
 for(let outfit=0;outfit<opts.outfit;outfit++)for(let tool=0;tool<opts.tool;tool++)
 for(let index=startMask;index<(all?endMask:1);index++){
 if(sample&&((body+height+outfit+tool)%6))continue;
 const seed=(body*115+height*97+outfit*37+tool*71+index*11+23)>>>0;
 const mask=all?index:seed%opts.mask;
 const dye=(seed+Math.floor(seed/19))%opts.dye;
 const s={body,height,outfit,tool,mask,dye,seed};groups++;
 for(let j=0;j<2;j++){
  const rows=[],sums=[];
  for(let f=0;f<8;f++){rows.push(inspect(s,modes[j],f));sums.push(area)}
  mindistinct[j]=Math.min(mindistinct[j],new Set(rows).size);
  for(let f=0;f<8;f++){
   const delta=Math.abs(sums[f]-sums[(f+1)%8])/Math.min(sums[f],sums[(f+1)%8]);
   if(delta>maxJump){maxJump=delta;worst={s,motion:modes[j],f,sums}}
  }
 }
}
const report={trace,unique,mindistinct,problems,groups,count,seconds:(Date.now()-begin)/1000,globalBounds:[x0,y0,x1,y1],area:[small,large],maxJump,worst,examples};
console.log(JSON.stringify(report));
fs.writeFileSync('report-'+(old?'old':all?'all'+startMask:sample?'sample':'main')+'.json',JSON.stringify(report,null,2));
