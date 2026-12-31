const el=id=>document.getElementById(id);
const paths={
 summit:'M2 21H22 M6 18H18 M9 15H15 M10 3V12H4V7H7V3Z M14 4V12H20V6H17V4Z',
 water:'M2 14L7 12L12 14L17 12L22 14 M2 19L7 17L12 19L17 17L22 19 M3 8L12 3L21 8Z M6 8V12 M18 8V12',
 mill:'M2 12H22V15H2Z M5 12V6H13V12 M16 12V3H19V12 M4 3H10V6 M9 18A3 3 0 1 1 3 18A3 3 0 1 1 9 18 M21 18A3 3 0 1 1 15 18A3 3 0 1 1 21 18',
 blocks:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
 pixel:'M3 3H8V8H3ZM11 3H16V8H11ZM3 11H8V16H3ZM18 11H21V14H18ZM11 11H14V14H11ZM11 18H14V21H11ZM18 18H21V21H18ZM3 19H6',
 ink:'M3 16L7 21L19 9L15 5Z M15 5L18 2L22 6L19 9 M3 16L2 22L7 21M6 17L16 7',
 pause:'M7 4H10V20H7Z M14 4H17V20H14Z',play:'M6 3L20 12L6 21Z',
 png:'M3 15V20H21V15 M12 3V15L7 10M12 15L17 10',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12Q12 12 12 14M12 17V17.25',
 minus:'M5 12H19',plus:'M5 12H19 M12 5V19',
 undo:'M9 5L3 11L9 17 M4 11H14Q21 11 21 18',
 redo:'M15 5L21 11L15 17 M20 11H10Q3 11 3 18',
 hide:'M2 12Q12 -2 22 12Q12 26 2 12 M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 close:'M5 5L19 19 M5 19L19 5',back:'M5 5L19 19 M5 19L19 5',
 empty:'M3 21H21 M6 18H18M9 15H15M10 3H14V12H10Z',reset:'M4 10A8.4 8.4 0 1 1 5 17 M4 3V10H11',
 move:'M2 12H22M12 2V22M6 8L2 12L6 16M18 8L22 12L18 16M8 6L12 2L16 6M8 18L12 22L16 18',
 flip:'M12 2V22M8 5L2 19H8ZM16 5L22 19H16Z',
 little:'M3 3H9V9H3ZM15 3H21V9H15ZM15 15H21V21H15ZM3 15H9V21H3Z',
 erase:'M3 14L13 3L21 11L12 21H9Z M7 10L15 18M12 21H22',
 apply:'M4 4H15V12H4ZM15 7H20V15H10V21'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const cv=el('viewport'),ctx=cv.getContext('2d',{alpha:false}),sky=document.createElement('canvas'),pi=Math.PI;
const slotName='weighhouse-workshop-01',round=Math.round;
let homes=[0,1,2].map(n=>initial(n)),saved=true,world=0,style=1,stacks=homes.map(()=>[[],[]]);
try{
 let file=JSON.parse(localStorage.getItem(slotName));
 if(file&&file.homes?.length===3&&file.homes.every(v=>Number.isInteger(v.pal)&&stone[v.pal]&&Array.isArray(v.blocks)&&v.blocks.every(q=>Object.hasOwn(def,q.k)&&[q.x,q.y,q.w,q.h,q.p].every(Number.isInteger)&&(q.p===-1||stone[q.p])))){
   homes=file.homes;if([0,1,2].includes(file.style))style=file.style;if([0,1,2].includes(file.world))world=file.world
 }
}catch(e){saved=false}
function save(){
 try{localStorage.setItem(slotName,JSON.stringify({homes,world,style}));saved=true}catch(e){saved=false}
}
let mode='',group=0,flip=false,mini=false,sw=homes[world].pal,pick=-1,hover=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,time=1.77,last=performance.now(),clean=false,dirty=true;
let cam={x:0,y:0,z:1},timer;
const scene=()=>homes[world],pieces=()=>scene().blocks;
const active=(b,v)=>b.setAttribute('aria-pressed',String(!!v));
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const say=(t,delay=1600)=>{
 clearTimeout(timer);el('toast').textContent=t;el('toast').classList.add('show');
 timer=setTimeout(()=>el('toast').classList.remove('show'),delay)
}
function updateButtons(){
 const [undo,redo]=stacks[world];el('undo').disabled=!undo.length;el('redo').disabled=!redo.length;
 el('count').textContent=pieces().length+' parts';el('fit').textContent=round(100*cam.z)+'%';
 el('minus').disabled=cam.z<=.26;el('plus').disabled=cam.z>=3.99;
 dirty=true
}
function snapshot(){
 let [u,r]=stacks[world];u.push(JSON.stringify(scene()));if(u.length>100)u.shift();r.length=0
}
function undo(redo=false){
 const pair=stacks[world],src=pair[redo?1:0],dst=pair[redo?0:1];
 if(!src.length)return;
 dst.push(JSON.stringify(scene()));homes[world]=JSON.parse(src.pop());
 sw=scene().pal;pick=-1;hover=null;showTools();items();display();updateButtons();save()
}
function fit(){
 let a=0,b=640,max=0;
 for(let q of pieces()){a=Math.min(a,320+(q.x-.5)*U-31);b=Math.max(b,320+(q.x+q.w-.5)*U+31);max=Math.max(max,q.y+q.h)}
 let z=Math.min(1,640/(b-a),331/(88+U*max));
 cam={x:320-(a+b)*.5*z,y:360*(1-z),z};updateButtons()
}
function setup(){
 let k=TIMES[style];cv.width=sky.width=640*k;cv.height=sky.height=360*k;
 cv.classList.toggle('ink',style===2);
 let c=sky.getContext('2d');c.scale(k,k);drawSky(c,world,style);
 dirty=true
}
function display(){
 el('empty').innerHTML=ico('empty')+(world===0?'Bare core':'Clear');
 el('pause').innerHTML=ico(paused?'play':'pause');
 el('pause').title=paused?'Resume motion (Space)':'Pause motion (Space)';el('pause').setAttribute('aria-label',el('pause').title);
 document.querySelectorAll('[data-place]').forEach((b,j)=>active(b,world===j));
 document.querySelectorAll('[data-style]').forEach((b,j)=>active(b,j===style));
 document.querySelectorAll('[data-pal]').forEach((b,j)=>active(b,j===sw));
 el('palname').innerText=tints[sw];
 updateButtons()
}
function items(){
 const data=group?recipes:def;
 el('items').classList.toggle('groups',!!group);
 const html=Object.entries(data).map(([id,[name,w,h]],j)=>{
  let size=mini&&!group?'1×1':w+'×'+h;
  return '<button class="tile" data-kit="'+id+'" title="'+name+' · '+size+'"><span class="key">'+(j+1)+'</span><canvas aria-hidden="true"></canvas>'+name+'</button>'
 }).join('');
 el('items').innerHTML=html;
 document.querySelectorAll('[data-kit]').forEach(b=>{
   const id=b.dataset.kit,can=b.querySelector('canvas'),ct=can.getContext('2d'),p=assembly(id,0,0,flip,-1,mini);
   can.width=132;can.height=84;
   let [,w,h]=specs[id];if(!group&&mini)w=h=1;
   let zoom=Math.min(115/(w*24),78/(h*24)),W=24*w,H=24*h;
   ct.translate(66-zoom*(308+W/2),42-zoom*(272-H/2));ct.scale(zoom,zoom);
   const {part}=workshop(ct,world,2,1.34,zoom/3);
   for(let q of p)part(q,sw,false,false)
 });
 showTools()
}
function showTools(){
 active(el('parts'),!group);active(el('groups'),group);active(el('flip'),flip);active(el('little'),mini&&!group);
 el('little').disabled=!!group;
 active(el('erase'),mode==='erase');active(el('move'),mode==='move');
 document.querySelectorAll('[data-kit]').forEach(b=>active(b,b.dataset.kit===mode));
 cv.classList.toggle('drawing',!clean&&!!mode);
 cv.classList.toggle('paint',!clean&&mode==='paint');
 let hint;
 if(!mode)hint=world===0?'Choose a part to expand either wing, or start with the bare Stair.':'Choose a part to build. Drag the scene to pan and pinch or scroll to zoom.';
 else if(mode==='move')hint=pick<0?'Pick a piece to move. Tap Move again to cancel.':'Place the piece on a free edge or on the ground.';
 else if(mode==='erase')hint='Tap a piece to remove it. Undo restores it.';
 else if(mode==='paint')hint='Tap any piece to paint it <strong>'+tints[sw]+'</strong>, or paint the entire build.';
 else{
  let [n,w,h]=specs[mode];if(mini&&!group)w=h=1;
  hint='<strong>'+n+' · '+w+'×'+h+'</strong> &nbsp; Tap a free edge or the ground to build.'
 }
 el('tip').innerHTML=hint;dirty=true
}
function select(m){mode=mode===m?'':m;pick=-1;hover=null;showTools()}
function swap(n){
 el('toast').classList.remove('show');world=n;mode='';hover=null;sw=scene().pal;pick=-1;mini=false;flip=false;fit();setup();items();display();save()
}
function renew(clear){
 snapshot();homes[world]=initial(world,clear);sw=world;mode='';pick=-1;hover=null;fit();items();display();save();
 say(clear?(world?'Cleared · Undo to restore':'The Stair stands alone · Undo to restore'):'Original build restored')
}
function rawPoint(x,y){
 return [(x-cam.x)/cam.z,(y-cam.y)/cam.z]
}
function hit(point){
 let x=Math.floor((point[0]-308)/24),y=Math.floor((base-point[1])/24);
 return pieces().findIndex(q=>q.x<=x&&x<q.x+q.w&&q.y<=y&&y<q.y+q.h)
}
function target(pos){
 let [wx,wy]=pos;
 if(!mode||clean)return;
 if(mode==='erase'||mode==='paint'||(mode==='move'&&pick<0)){
  let n=hit(pos);
  if(n<0)return null;
  return {idx:n,blocks:[pieces()[n]],type:mode,msg:''}
 }
 let held=pick<0?null:pieces()[pick];
 if(mode==='move'&&!held)return;
 let [,w,h]=held?[0,held.w,held.h]:specs[mode];
 if(!held&&!group&&mini){w=1;h=1}
 let xx=(wx-308)/24-w*.5,yy=(base-wy)/24-h*.5;
 let px=round(xx),py=Math.max(0,round(yy)),list=held?pieces().filter((_,j)=>j!==pick):pieces();
 const at=(x,y)=>held?[{...held,x,y,f:flip?!held.f:held.f}]:assembly(mode,x,y,flip,sw===scene().pal?-1:sw,mini);
 let bundle=at(px,py),msg=canBuild(list,world,bundle);
 if(wy>base+16)msg='Build above the ground';
 // A spare patch near the pointer wins if the centered footprint would overlap.
 if(msg&&wy<=base+16&&hit(pos)===-1){
  let dist=1e9;
  for(let ix=px-2;ix<=px+2;ix++)for(let iy=Math.max(0,py-2);iy<=py+2;iy++){
    if(Math.abs(ix-xx)>w/2+.03||Math.abs(iy-yy)>h/2+.03)continue;
    let d=(ix-xx)**2+(iy-yy)**2,alt=at(ix,iy);
    if(d<dist&&!canBuild(list,world,alt)){bundle=alt;dist=d;msg=''}
  }
 }
 return {blocks:bundle,msg,type:'drop'}
}
function use(pos){
 if(clean)return;
 if(!mode){
  let n=hit(pos);
  if(n>=0){let q=pieces()[n];say(def[q.k][0]+' · '+q.w+'×'+q.h+' · '+tints[q.p<0?scene().pal:q.p],1100)}
  else say('Choose a part or drag to pan',1000);
  return
 }
 const tar=target(pos);
 if(!tar){say(world===0&&Math.abs(pos[0]-320)<36?'The Stair is fixed':'Pick an existing piece');return}
 if(tar.msg){say(tar.msg,1000);return}
 let {idx,blocks,type}=tar;
 if(type==='move'){pick=idx;flip=false;items();say('Piece lifted · Tap to place',1100);return}
 snapshot();
 if(type==='drop'){
   if(pick>=0){pieces().splice(pick,1);pick=-1}
   pieces().push(...blocks);
   if(blocks.some(q=>{const [x,y,w]=loc(q);return x*cam.z+cam.x<0||(x+w)*cam.z+cam.x>640||y*cam.z+cam.y<4})) fit()
 }else if(type==='erase')pieces().splice(idx,1);
 else if(type==='paint')pieces()[idx].p=sw===scene().pal?-1:sw;
 save();updateButtons();showTools();hover=null
}
function overlays(c,part){
 if(clean||!mode)return;
 let o=hover&&target(hover);
 let edit=specs[mode]||pick>=0;
 c.save();
 if(edit&&hover){
  const [x,y]=hover;
  let gx=308+round((x-308)/U)*U,gy=272-round((272-y)/U)*U;
  for(let a=-4;a<=4;a++)for(let b=-3;b<=3;b++){
    let rx=gx+a*U,ry=gy+b*U;if(ry>base+1)continue;
    c.fillStyle='#1817197e';c.fillRect(rx-1.1,ry-1.1,2.2,2.2);c.fillStyle='#ffebb6bf';c.fillRect(rx-.5,ry-.5,1.4,1.4)
  }
 }
 if(pick>=0){const box=loc(pieces()[pick]);c.fillStyle='#0c131ac0';c.fillRect(...box)}
 if(o)for(let q of o.blocks){
  const [x,y,w,h]=loc(q),bad=o.msg||o.type==='erase';
  if(o.type==='drop'||o.type==='paint'){
    c.globalAlpha=bad?.38:.81;part(o.type==='paint'?{...q,p:sw}:q,scene().pal,false,false);c.globalAlpha=1
  }
  c.fillStyle=bad?'#e0433444':'#fff3b51f';c.fillRect(x,y,w,h);
  c.lineWidth=2/cam.z;c.strokeStyle='#201715';c.strokeRect(x,y,w,h);
  c.strokeStyle=bad?'#ff8b67':'#ffeba0';c.lineWidth=1/cam.z;c.strokeRect(x,y,w,h)
 }
 c.restore()
}
function draw(show=true){
 let k=TIMES[style];
 ctx.resetTransform();ctx.drawImage(sky,0,0);ctx.scale(k,k);
 art(ctx,scene(),world,style,time,cam,show?overlays:null)
}
function loop(t){
 let delta=t-last;
 if((!paused&&delta>=(style===0?78:45))||dirty){
   if(!paused)time+=Math.min(.15,delta/1000);last=t;draw();dirty=false
 }
 requestAnimationFrame(loop)
}
function magnify(z,x=320,y=180){
 z=clamp(z,.26,4);let r=z/cam.z;
 cam.x=x-(x-cam.x)*r;cam.y=Math.max(360*(1-z),y-(y-cam.y)*r);cam.z=z;hover=null;updateButtons()
}
function ptr(e){
 let r=cv.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*360/r.height]
}
let drag=null,touches=new Map(),pinch=0;
const spread=()=>{let [a,b]=[...touches.values()];return [Math.hypot(a[0]-b[0],a[1]-b[1]),(a[0]+b[0])/2,(a[1]+b[1])/2]};
cv.addEventListener('pointerdown',e=>{
 if(e.button===2){select('');return}
 cv.setPointerCapture(e.pointerId);let p=ptr(e);touches.set(e.pointerId,p);
 if(touches.size===2){pinch=spread();drag=null;hover=null;return}
 drag={p,x:cam.x,y:cam.y,id:e.pointerId,pan:e.button===1};hover=rawPoint(...p);dirty=true
});
cv.addEventListener('pointermove',e=>{
 let p=ptr(e);if(touches.has(e.pointerId))touches.set(e.pointerId,p);
 if(touches.size>=2&&pinch){
  let u=spread();magnify(cam.z*(u[0]/Math.max(.1,pinch[0])),u[1],u[2]);cam.x+=u[1]-pinch[1];cam.y=Math.max(360*(1-cam.z),cam.y+u[2]-pinch[2]);pinch=u;return
 }
 if(drag&&drag.id===e.pointerId){
  let dx=p[0]-drag.p[0],dy=p[1]-drag.p[1];
  if(drag.pan||Math.hypot(dx,dy)>6*640/cv.clientWidth){
   drag.pan=true;cam.x=drag.x+dx;cam.y=Math.max(360*(1-cam.z),drag.y+dy);cv.classList.add('dragging');hover=null;dirty=true;return
  }
 }
 if(!drag&&e.pointerType!=='touch'){hover=rawPoint(...p);dirty=!!mode||dirty}
});
function release(e){
 touches.delete(e.pointerId);if(touches.size<2)pinch=0;
 if(drag&&drag.id===e.pointerId&&!drag.pan&&e.type==='pointerup')use(rawPoint(...ptr(e)));
 drag=null;cv.classList.remove('dragging');if(e.pointerType==='touch')hover=null;dirty=true
}
cv.onpointerup=release;cv.onpointercancel=release;
cv.onpointerleave=()=>{if(!drag){hover=null;dirty=true}};
cv.oncontextmenu=e=>e.preventDefault();
cv.addEventListener('wheel',e=>{e.preventDefault();magnify(cam.z*Math.exp(-e.deltaY*.0017),...ptr(e))},{passive:false});
function hide(){
 clean=!clean;el('app').classList.toggle('clean',clean);hover=null;showTools();dirty=true
}
function png(){
 draw(false);
 let out=document.createElement('canvas'),k=style===0?6:style===1?3:1;
 out.width=cv.width*k;out.height=cv.height*k;let co=out.getContext('2d');co.imageSmoothingEnabled=false;co.drawImage(cv,0,0,out.width,out.height);
 let link=document.createElement('a');link.download=worlds[world].replaceAll(' ','-')+'-'+['chunky','fine','ink'][style]+'.png';
 link.href=out.toDataURL();link.click();dirty=true
}
el('places').innerHTML=['The Stair','Reedwater','Iron crawler'].map((v,j)=>'<button data-place="'+j+'">'+ico(['summit','water','mill'][j])+v+'</button>').join('');
el('stylebar').innerHTML='<span class="label">Style</span>'+['Chunky','Fine pixel','Ink'].map((v,j)=>'<button data-style="'+j+'">'+ico(['blocks','pixel','ink'][j])+v+'</button>').join('');
el('swatches').innerHTML=stone.map((s,j)=>'<button data-pal="'+j+'" title="Paint with '+tints[j]+'" aria-label="Paint with '+tints[j]+'"><i style="background:linear-gradient(112deg,'+s[2]+' 0 33%,'+s[4]+' 33% 68%,'+s[5]+' 68%)"></i></button>').join('');
for(let i of ['minus','plus','undo','redo','hide','help','back','close'])el(i).innerHTML=ico(i);
for(let [id,label] of Object.entries({png:'<span>Save PNG</span>',reset:'Restore',move:'Move',flip:'Flip',little:'1×1',erase:'Erase',apply:'Paint all'}))el(id).innerHTML=ico(id)+label;
const actions={
 plus:()=>magnify(cam.z*1.25),minus:()=>magnify(cam.z*.8),fit,undo:()=>undo(),redo:()=>undo(true),
 empty:()=>renew(true),reset:()=>renew(false),pause:()=>{paused=!paused;last=performance.now();display()},
 png,hide,back:hide,parts:()=>{mode='';pick=-1;group=0;items()},groups:()=>{mode='';pick=-1;group=1;items()},
 move:()=>select('move'),flip:()=>{flip=!flip;items()},erase:()=>select('erase'),little:()=>{if(!group){mini=!mini;items()}},
 apply:()=>{snapshot();scene().pal=sw;pieces().forEach(q=>q.p=-1);mode='';pick=-1;items();save();display();say(tints[sw]+' applied')},
 help:()=>{el('storage').textContent=saved?'Edits save in this browser when local storage is available. Save PNG exports the current view at 1920 × 1080.':'This browser blocks local saves. Save PNG exports a picture of your current view.';el('manual').showModal()},
 close:()=>el('manual').close()
};
for(let id in actions)el(id).onclick=actions[id];
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 const q=b.dataset;
 if(q.kit)select(q.kit);
 if(q.place!==undefined)swap(+q.place);
 if(q.style!==undefined){style=+q.style;setup();display();save()}
 if(q.pal!==undefined){const n=+q.pal;mode=mode==='paint'&&sw===n?'':'paint';pick=-1;sw=n;items();display()}
});
document.addEventListener('keydown',e=>{
 if(el('manual').open)return;
 let k=e.key.toLowerCase();
 if(k==='h'||(k==='escape'&&clean)){hide();return}
 if(k===' '){e.preventDefault();actions.pause();return}
 if(clean)return;
 if(e.ctrlKey||e.metaKey){
  if(k==='z'||k==='y'){e.preventDefault();undo(e.shiftKey||k==='y')}return
 }
 if(k==='escape')select('');
 if(k==='+'||k==='=')actions.plus();if(k==='-')actions.minus();
 if(['m','f','s','e'].includes(k))actions[({m:'move',f:'flip',s:'little',e:'erase'})[k]]();
 if(+k>0&&+k<9){let buttons=document.querySelectorAll('[data-kit]');buttons[+k-1]?.click()}
 if(k.startsWith('arrow')){
   e.preventDefault();cv.focus({preventScroll:true});hover=hover||rawPoint(320,180);
   hover[0]+=(k==='arrowright'?24:k==='arrowleft'?-24:0);
   hover[1]+=(k==='arrowdown'?24:k==='arrowup'?-24:0);dirty=true
 }
 if(k==='enter'&&hover&&e.target===cv){e.preventDefault();let p=hover;use(p);hover=p}
});
swap(world);requestAnimationFrame(loop);
