const {chromium}=require('playwright'), {createCanvas, loadImage}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'), {once}=require('node:events');
const W=1280,H=720, FPS=24, active=createCanvas(W,H), pen=active.getContext('2d');
const stamp=(x,y,r=0,pressed=false)=>{
 pen.save();pen.translate(x,y);
 if(r>0&&r<1){
 pen.lineWidth=2;pen.strokeStyle='rgba(255,235,174,'+Math.pow(1-r,.65)+')';pen.fillStyle='rgba(255,196,104,'+Math.pow(1-r,.65)*.32+')';
 pen.beginPath();pen.arc(0,0,9+r*27,0,Math.PI*2);pen.fill();pen.stroke();
 }
 if(pressed)pen.scale(.88,.88);
 pen.shadowBlur=4;pen.shadowOffsetY=2;pen.shadowColor='#080509';
 pen.lineJoin='round';pen.lineWidth=1.5;pen.strokeStyle='#130e11';pen.fillStyle='#ffefc7';pen.beginPath();pen.moveTo(0,0);for(const xy of [[3,21],[8,15],[13,24],[17,22],[12,13],[20,12]])pen.lineTo(...xy);pen.closePath();pen.fill();pen.stroke();
 pen.restore()
};
(async()=>{
const browser=await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
const p=await browser.newPage({viewport:{width:W,height:H},reducedMotion:'reduce'}); p.on('pageerror',console.error);
let proc,time=0,prev=[807,502], lastclick=false,which;
const pipe=(name)=>{which=name;proc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-framerate','24','-s','1280x720','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-an','-c:v','libx264','-preset','veryfast','-crf','12','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-threads','4',name+'.mp4'],{stdio:['pipe','ignore','inherit']})};
async function end(){let prom=once(proc,'exit');proc.stdin.end();let [code]=await prom;if(code)throw Error('ffmpeg '+code);proc=null}
const go=async(...acs)=>p.evaluate(list=>{for(let a of list)change(a);$('#notice').hidden=true},acs);
async function beat(d,act=null,animate=false,{pos=null,cursor=true}={}){
 const ticks=Math.round(d*FPS), want=act?'[data-a="'+act+'"]':'';
 const end=act?await p.evaluate(sel=>{const target=document.querySelector(sel);if(!target||target.disabled)throw Error('Missing button '+sel);const b=target.getBoundingClientRect();return [Math.floor(b.left+b.width*.57),Math.floor(b.top+b.height*.48)]},want):(pos||prev);
 if(end[0]>1280||end[1]>720)throw Error([act,end]);
 const da=Math.hypot(end[0]-prev[0],end[1]-prev[1]);
 console.log(which,Number(time.toFixed(2)),act,end);
 let frame;
 for(let f=0;f<ticks;f++){
  const move=Math.min(.59,ticks/FPS*.66,.23+.00039*da);
  let u=Math.max(0,Math.min(1,1-((ticks-f-1)/FPS-.26)/move));u=u*u*(3-2*u);
  let x=prev[0]*(1-u)+end[0]*u,y=prev[1]*(1-u)+end[1]*u-Math.min(60,.10*da)*Math.sin(u*Math.PI);
  let hovering=(f===ticks-6);
  if(!f)await p.mouse.move(1,1);
  if(hovering&&act)await p.mouse.move(end[0],end[1]);
  if(!f||animate&&f%4===0||hovering&&act){
    if(animate) await p.evaluate(t=>{if(cityC)paintCity(cityC,art,s.rows,t)},time);
    frame=await loadImage(await p.screenshot({type:'jpeg',quality:98,animations:'disabled'}));
  }
  pen.drawImage(frame,0,0);
  if(cursor)stamp(x,y,lastclick?f/10:0,act&&f>ticks-4);
  if(!proc.stdin.write(Buffer.from(pen.getImageData(0,0,W,H).data.buffer)))await once(proc.stdin,'drain');
  time+=1/FPS;
 }
 lastclick=!!act;prev=end;
 if(act)await go(act)
}
try{
 await p.goto('file://'+path.resolve('demo.html'));await p.waitForFunction(()=>!document.getElementById('boot'));
 if(!process.argv.includes('post')){
 pipe('before');
 await beat(2.5,'plan',true);
 await beat(2.8,'depart');
 await end();
 }else await go('plan','depart');
 await go('skip');
 pipe('episode');
 prev=[815,430];lastclick=false;
 await beat(2,'clue:0');
 await beat(2.3,'choose:0');
 await beat(1.7,'clue:1');
 await beat(2.5,'choose:2');
 await beat(2.9,'choose:1');
 await beat(3,'return');
 await beat(2.45,'offer:tide');
 await beat(2.4,'build:tide',true);
 await beat(2.1,'tab:build',true);
 await beat(1.25,'inspect:archive',true);
 await beat(1.65,'build:archive',true);
 await beat(1.9,'age:2',true);
 await beat(2.2,'age:3',true);
 await beat(2.4,'age:4',true);
 await beat(3,'plan',true);
 await beat(1.5,null,false,{cursor:false});
 for(const id of ['kiln','salt','scale','lung','veil']){
  await p.evaluate(id=>{s=seed(1);page='city';tab='districts';sandbox=1;draw(true);change('plan');change('route:'+id);change('depart');change('skip')},id);
  if(['kiln','lung','veil'].includes(id)){
   await beat(1.55,null,false,{cursor:false});
  }
  await go('choose:0','clue:0');
  await beat(2.4,null,false,{cursor:false})
 }
 await end();
}finally{if(proc)proc.kill();await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
