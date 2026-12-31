const fs=require('fs'),{loadImage,createCanvas}=require('@napi-rs/canvas');
const make=require('./grand-void.js');
process.chdir(__dirname);const width=+process.env.WIDTH||1920,height=width*9/16;
(async()=>{const imgs=await Promise.all(['lif-khuf','threshold','red-thread','fittings','foundation'].map(f=>loadImage('../art/'+f+'.png')));
const canvas=createCanvas(width,height),ctx=canvas.getContext('2d'),draw=make(ctx,...imgs);
let fps=+process.env.FPS||48;
if(process.argv[2]==='render'){
 const last=+process.argv[4]||Math.round(15.5*fps);
 for(let i=+process.argv[3]||0;i<last;i++){
   draw(i/fps);
   if(!process.stdout.write(canvas.data())) await new Promise(resolve=>process.stdout.once('drain',resolve));
   if(i%60===0)console.error('Frame',i)
 }
}else{
for(let t of process.argv.slice(2)){draw(+t);fs.writeFileSync('shot'+t+'.png',canvas.toBuffer('image/png'))}
}
})();
