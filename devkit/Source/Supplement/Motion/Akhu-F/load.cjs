const fs=require('fs');
const {createCanvas}=require('@napi-rs/canvas');
for(const s of ['masks','garments','sprites','party','scenery'])require('./'+s+'.js');
const bg=[false,true].map(n=>Passages.surroundings(n,createCanvas)),teams=Parties.examples.map(group=>Passages.pose(group,createCanvas));
module.exports={bg,teams,createCanvas};
if(!module.parent){
 const c=createCanvas(384*4,87*8),g=c.getContext('2d');g.scale(4,4);
 for(let i=0;i<2;i++){Passages.show(g,bg[i],teams[i],0,i===1,0);g.translate(0,87)}
 fs.writeFileSync('backtest.png',c.toBuffer('image/png'));
}
