const fs=require('fs'),{once}=require('events');
const {bg,teams,createCanvas}=require('./load.cjs');
const W=1536,H=864;
const c=createCanvas(W,H),g=c.getContext('2d');
const brass='#eeb668',paper='#ffebcc',ink='#1c1923';
const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
const txt=(val,x,y,px,col=paper,align='center',family='Liberation Serif',weight=400)=>{
 g.fillStyle=col;g.font=weight+' '+px+'px "'+family+'"';g.textAlign=align;g.fillText(val,x,y)
};
function header(walking){
 rect(0,0,W,64,ink);
 rect(0,61,W,3,brass);
 for(let d of [-1,1]){
  g.fillStyle=brass;g.beginPath();g.moveTo(44+2*d,14);g.lineTo(44+9*d,14);g.lineTo(44+9*d,25);g.lineTo(44+16*d,46);g.lineTo(44+d*5,46);g.closePath();g.fill()
 }
 txt('I N T O   T H E   V O I D',80,40,26,paper,'left','Liberation Serif',600);
 rect(387,15,1,33,'#855c45');
 txt('Akhu expeditions',417,40,29,'#eacda9','left');
 txt('64 × 64      /      '+(walking?'WALK':'IDLE'),W-33,39,20,brass,'right','Liberation Sans');
}
function band(){
 rect(0,412,W,92,ink);rect(0,502,W,2,'#9b6152');
 for(const [j,t] of Parties.tools.entries()){
  if(j)rect(j*256,430,1,53,'#564046');
  txt(Parties.roles[t],128+j*256,449,30,paper);
  txt(Parties.implementsList[t],128+j*256,481,21,brass,'center','Liberation Sans')
 }
}
function tag(num,y){
 g.fillStyle='#201823';g.beginPath();g.moveTo(16,y+18);g.lineTo(22,y+12);g.lineTo(222,y+12);g.lineTo(214,y+47);g.lineTo(16,y+47);g.fill();
 txt('EXPEDITION  0'+num,117,y+37,21,paper,'center','Liberation Serif',600)
}
const extra=Parties.roll(Parties.examples[1],new Set(),2745);
teams.push(Passages.pose(extra,createCanvas));
fs.writeFileSync('bonus.json',JSON.stringify(extra,null,2));
async function go(){
 rect(0,0,W,H,ink);band();
 const panes=bg.map(()=>createCanvas(384,87));const ctx=panes.map(p=>p.getContext('2d'));
 for(let f=0;f<240;f++){
  const t=f/20;
  const walking=(t>=2&&t<6)||t>=8;
  const offset=(Math.max(0,Math.min(4,t-2))+Math.max(0,t-8))*42;
  header(walking);
  for(let i=0;i<2;i++){
   const j=i===0?0:(t<6?1:2),y=i===0?64:504;
   Passages.show(ctx[i],bg[i],teams[j],t,walking,offset);
   g.imageSmoothingEnabled=false;g.drawImage(panes[i],0,y,W,348);tag(j+1,y);
  }
  if(f===0||f===164)fs.writeFileSync('ft'+f+'.png',c.toBuffer('image/png'));
  if(!process.stdout.write(Buffer.from(g.getImageData(0,0,W,H).data.buffer)))await once(process.stdout,'drain')
 }
}
go().catch(err=>{console.error(err.message.slice(0,350));process.exit(1)});
