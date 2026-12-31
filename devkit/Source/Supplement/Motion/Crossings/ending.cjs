const {createCanvas,loadImage}=require('@napi-rs/canvas'),{once}=require('node:events');
const {g}=require('./src/test/state.cjs');process.chdir(__dirname);require('./src/city.js');
(async()=>{
 const rows=g.seed(4).rows,art={};
 for(let k of ['structure','fittings','lif-khuf','founding','expansion','foundation'])art[k]=await loadImage('src/art/'+k+'.webp');
 const x=createCanvas(1672,941).getContext('2d'),o=createCanvas(1280,720).getContext('2d');
 for(let i=0;i<96;i++){
  paintCity(x,art,rows,22+i/24);
  o.drawImage(x.canvas,0,0,1280,720);
  const a=o.createLinearGradient(0,535,0,720);a.addColorStop(0,'rgba(12,11,19,0)');a.addColorStop(1,'rgba(12,11,19,0.89)');o.fillStyle=a;o.fillRect(0,535,1280,185);
  o.save();o.globalAlpha=Math.min(1,i/16);o.fillStyle='#ffde9e';o.shadowColor='#080509';o.shadowBlur=6;o.font='40px "Liberation Serif"';o.textAlign='center';o.fillText('I N T O   T H E   V O I D',640,658);o.restore();
  if(!process.stdout.write(Buffer.from(o.getImageData(0,0,1280,720).data.buffer)))await once(process.stdout,'drain')
 }
})().catch(e=>{console.error(e);process.exit(1)});
