const {createCanvas, loadImage}=require('@napi-rs/canvas');
const {once}=require('events');
const fs=require('fs');
const W=1920,H=976;
const people=require('./samples/selections.json');
(async()=>{
 const views=await Promise.all([0,1].map(n=>loadImage(n?'lineups/Variants.png':'lineups/Delegates.png')));
 const strips=await Promise.all(people.map(s=>loadImage('samples/'+s.name+'/sprites.png')));
 const c=createCanvas(W,H),g=c.getContext('2d');
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function type(str,x,y,px,col,anchor='center'){g.font=px+'px "Liberation Serif",serif';g.textAlign=anchor;g.fillStyle=col;g.fillText(str,x,y)}
 function frame(n,x,y,m,r,f){
  rect(x-m*24,y+1,48*m,2,'#64503f');
  g.drawImage(strips[n],64*f,64*r,64,64,x-32*m,y-60*m,64*m,64*m);
 }
 for(let shot=0;shot<3;shot++){
 if(shot<2){
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(views[shot],0,0,W,H);
 }
 g.imageSmoothingEnabled=false;
 for(let f=0;f<80;f++){
  if(shot<2){
   rect(0,805,W,171,'#191920');
   for(let i=0;i<5;i++){
    let x=192+384*i;
    if(i)rect(x-193,829,2,122,'#433c35');
    frame(5*shot+i,x-75,947,2,0,(f/5|0)%8);
    frame(5*shot+i,x+75,947,2,1,(f>>1)%8);
   }
  }else{
   rect(0,0,W,H,'#191920');
   type('THE AKHU',35,42,29,'#ffe7c0','left');
   type('64 × 64     /     5×',W/2,40,25,'#e7b365');
   type('LIF KHUF    /    INTO THE VOID',W-32,40,24,'#ffe6c4','right');
   rect(0,54,W,2,'#e7b365');rect(50,515,W-100,1,'#594335');
   for(let i=0;i<10;i++){
    let x=192+384*(i%5),y=i>=5?862:406;
    let r=((i>=5)^(f>=40))?1:0;
    frame(i,x,y,5,r,r?((f>>1)%8):((f/5|0)%8));
    type(people[i].name,x,y+58,34,'#ffe7c0');
   }
  }
  if(!process.stdout.write(Buffer.from(g.getImageData(0,0,W,H).data.buffer)))await once(process.stdout,'drain')
 }
 }
})().catch(err=>{console.error(err.message.slice(0,200));process.exit(1)});
