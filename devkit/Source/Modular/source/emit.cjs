// Run from the source directory with @napi-rs/canvas installed.
const {createCanvas}=require('@napi-rs/canvas'),fs=require('node:fs'),path=require('node:path');
const src=['model','kit'].map(n=>fs.readFileSync(path.join(__dirname,n+'.js'),'utf8')).join('\n');
const model=new Function(src+'\nreturn {TIMES,worlds,stone,tints,def,recipes,assembly,workshop,initial,loc,block}')();
const {TIMES,tints,def,recipes,stone,assembly,worlds,workshop,initial,loc,block}=model;
const styles=['chunky','fine','ink'];
const save=(f,c)=>fs.writeFileSync(f,c.toBuffer('image/png'));
const out=path.join(__dirname,'..','sprites');
const count=24;
const anim=[
 {name:'winch',part:'wheel',world:0,period:Math.PI/4/.32},
 {name:'waterwheel',part:'wheel',world:1,period:Math.PI/4/.57},
 {name:'drive',part:'wheel',world:2,period:Math.PI/4/.82},
 {name:'counterweight',part:'lift',world:0,period:2*Math.PI/.82},
 {name:'arcade',part:'hall',world:0,period:Math.PI}
];
const manifest={styles:[],palettes:tints.map((n,j)=>({name:n,colors:stone[j]})),parts:Object.keys(def).map((id,j)=>({id,name:def[id][0],width:def[id][1],height:def[id][2],column:j})),motion:anim.map((m,j)=>({...m,row:j,frames:count,fps:count/m.period})),assemblies: Object.keys(recipes).map(k=>({id:k,name:recipes[k][0],width:recipes[k][1],height:recipes[k][2],blocks:assembly(k,0,0)})),examples:worlds.map((w,j)=>({name:w,...initial(j)}))};
function sprite(style,palette,world,id,time,frame,pixel){
 let c=frame.getContext('2d');c.resetTransform();c.clearRect(0,0,frame.width,frame.height);
 c.scale(pixel,pixel);
 let q=block(id,0,0);let [x,y,w,h]=loc(q);
 c.translate(32-w/2-x,56-y-h);
 workshop(c,world,style,time,1).part(q,palette,false,false)
}
for (const [style,label] of styles.entries()){
 let k=TIMES[style],N=k*64,cell=k*24,fw=N*count;
 let dir=path.join(out,label);fs.mkdirSync(dir,{recursive:true});
 manifest.styles.push({name:label,pitch:cell,frame:[N,N],pivot:[32*k,56*k]});
 for(const [palette,pn] of tints.entries()){
  let dest=path.join(dir,pn.toLowerCase()),frame=createCanvas(N,N);
  let tab=createCanvas(N*8,N),ctx=tab.getContext('2d');
  for(const [j,id] of Object.keys(def).entries()){
   sprite(style,palette,0,id,1.3,frame,k);ctx.drawImage(frame,j*N,0)
  }
  save(dest+'-parts.png',tab);
  // 12 columns, 2 rows per strip, for compatibility with smaller GPUs.
  let mov=createCanvas(N*12,N*anim.length*2),mc=mov.getContext('2d');
  for(let [r,seq] of anim.entries()){
    for(let j=0;j<count;j++){
      sprite(style,palette,seq.world,seq.part,seq.period*j/count,frame,k);
      mc.drawImage(frame,(j%12)*N,(2*r+Math.floor(j/12))*N)
    }
  }
  save(dest+'-motion.png',mov)
 }
 console.log(label)
}
manifest.motion=manifest.motion.map(({row,...r})=>({...r,columns:12,firstRow:2*row,firstFrame:24*row}));
fs.writeFileSync(path.join(out,'kit.json'),JSON.stringify(manifest,null,2))
