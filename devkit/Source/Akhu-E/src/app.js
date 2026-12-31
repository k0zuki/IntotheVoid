(()=>{
'use strict';
const q=selector=>document.querySelector(selector),all=selector=>[...document.querySelectorAll(selector)];
const art=window.AkhuArt,exp=window.AkhuExport,ic=window.engrave,dialog=q('#modal');
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const presets=['Ilo','Kes','Orra','Ven','Tal'].map((name,i)=>({name,body:i,mask:i,outfit:i,tool:i,dye:0,mood:0}));
const titles={body:'Body',mask:'Mask',outfit:'Outfit',tool:'Tool'};
const options={
 body:['Tall & slender','Compact','Stocky','Rounded','Broad'],
 mask:['Tapered','Offset','Amber mend','Rounded','Keystone'],
 outfit:['Reader','Scout','Mason','Medic','Warden'],
 tool:['Echo panes','Drift weights','Seam clamp','Living veil','Anchor fins','Empty hands'],
 dye:['Original','Ink','Cinder','Ochre','Lichen','Plum'],
 mood:['Resting','Open','Closed']
};
const abilities=['Aligns traces of an unfamiliar voice to reveal patterns.','Shows which way the pull of the Void is shifting.','Draws fractured stone together across a break.','Grows a dressing that adapts to a wound.','Keeps the passage stable while a delegation returns.','Carries no equipment. Choose a tool to assign a specialty.'];
const colors=['conic-gradient(#daa971 0 25%,#a44831 25% 50%,#655b68 50% 75%,#939477 75%)','#526486','#b95331','#cc914b','#849276','#854e6c'];
const names=['Ulo','Keth','Lus','Onari','Athe','Tovi','Vesh','Urra','Enu','Akur','Omil','Chaa','Khu','Siv','Lio','Ushet','Uru','Evi','Esha','Ruo','Avi','Soru','Kel','Onet','Telu','Shun','Vora','Oren','Ishu','Aru','Khir','Ato'];
const role=x=>options.outfit[x.tool]||'Citizen';
const fields=Object.keys(options),parts=Object.keys(titles);
const same=(a,b)=>a&&b&&a.name===b.name&&fields.every(k=>a[k]===b[k]);
const valid=x=>x&&typeof x.name==='string'&&x.name.trim().length>0&&x.name.length<=24&&fields.every(k=>Number.isInteger(x[k])&&x[k]>=0&&x[k]<options[k].length);
const project='lifkhuf.akhu.1',sheetCache=new Map();
let s={...presets[0]},base={...s},roster=[],pinned=new Set(),past=[],future=[],zoom=2,turned=false,night=false,toastTimer,local=true;
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0,frameHold=-1,stageStill=false,sceneZoom=0;
let spriteStrip,portrait,openMode='',exporting=false;
try{
 const o=JSON.parse(localStorage.getItem(project));
 if(valid(o?.current))s={...o.current};
 if(Array.isArray(o?.roster))roster=o.roster.filter(valid).slice(0,100);
 if(valid(o?.base))base={...o.base};
 if(Array.isArray(o?.locks))pinned=new Set(o.locks.filter(k=>parts.includes(k)))
}catch{local=false}
function persist(){
 try{localStorage.setItem(project,JSON.stringify({current:s,base,roster,locks:[...pinned]}))}catch{local=false}
}
function toast(text){
 const v=q('#message');v.textContent=text;v.hidden=false;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>v.hidden=true,2750)
}
const action=(code,html,cl='',label='')=>'<button type="button" class="'+cl+'" data-do="'+code+'"'+(label?' title="'+escape(label)+'" aria-label="'+escape(label)+'"':'')+'>'+html+'</button>';
const icon=(name,code,title,size=19,cl='')=>action(code,ic(name,size),'icon '+cl,title);
const key=code=>q('[data-do="'+code+'"]');
const pressed=(button,v)=>{button.classList.toggle('on',v);button.setAttribute('aria-pressed',String(v))};
const over=t=>'<div class="over">'+t+'</div>';
function makeEditor(){
 q('#emblem').innerHTML=ic('gate',40);
 q('#actions').innerHTML='<div class="pair">'+icon('undo','undo','Undo')+icon('redo','redo','Redo')+'</div><i class="divider"></i>'+
 action('gallery',ic('gallery',17)+'<span>Roster</span><small id="rosterCount"></small>','btn','Roster and original delegates')+
 action('export',ic('export',17)+'<span>Export</span>','cta','Export Akhu');
 q('#rename').insertAdjacentHTML('beforeend',ic('rename',17));
 q('#viewTools').innerHTML=icon('moon','theme','Change backdrop')+icon('expand','enlarge','Enlarge figure');
 q('#keep').innerHTML=action('save',ic('save',18)+'<span>Save Akhu</span>','btn','Save Akhu');
 q('.scale').innerHTML=[1,2,3].map(z=>action('z.'+z,z+'×','','View sprites at '+z+'×')).join('');
 q('#extra').innerHTML=action('city',ic('scene',17)+'<span>In the city</span>'+ic('right',13),'link','In the city');
 q('#moveTools').innerHTML=icon('pause','play','Pause animation',16)+icon('flip','flip','Flip sprites',17)+icon('expand','preview','Inspect sprites',17);
 q('#designTop').innerHTML='<h2>Customize</h2>'+icon('reset','reset','Revert to starting design',18)+action('shuffle',ic('shuffle',18)+'Shuffle','btn','Shuffle unlocked parts');
 q('#parts').innerHTML=parts.map(k=>'<div class="kind"><div class="row"><span class="label">'+ic(k,19)+titles[k]+'</span><span id="show-'+k+'" class="sel"></span>'+icon('unlocked','lock.'+k,'Lock '+titles[k].toLowerCase(),17,'lock')+'</div><div role="group" aria-label="'+titles[k]+'" class="opts" style="--n:'+options[k].length+'">'+
 options[k].map((n,j)=>action(k+'.'+j,(k==='tool'&&j===5?'<span class="empty">'+ic('none',23)+'None</span>':'<canvas width="248" height="186" data-thumb="'+k+'.'+j+'"></canvas>')+'<i class="tick">'+ic('check',12)+'</i>','card',n)).join('')+'</div>'+(k==='tool'?'<p id="trait"></p>':'')+'</div>').join('');
 q('#details').innerHTML='<div class="swatches"><span class="dyeName">'+ic('palette',19)+'Dye</span><div role="group" aria-label="Outfit dye">'+colors.map((color,i)=>'<button data-do="dye.'+i+'" style="--col:'+color+'" aria-label="'+options.dye[i]+'" title="'+options.dye[i]+'" class="swatch"></button>').join('')+'</div></div>'+
 '<div class="swatches"><span class="dyeName">'+ic('mask',19)+'Expression</span><div class="segments" role="group" aria-label="Mask expression">'+options.mood.map((n,j)=>action('mood.'+j,n)).join('')+'</div></div>';
 for(const el of all('[data-thumb]')){const [k,j]=el.dataset.thumb.split('.');art.thumb(el.getContext('2d'),k,+j)}
}
function drawFigure(dest){
 const c=dest.getContext('2d');c.clearRect(0,0,dest.width,dest.height);
 art.ground(c,portrait,dest.width,dest.height)
}
function updateButtons(){
 key('undo').disabled=!past.length;key('redo').disabled=!future.length;
 key('reset').disabled=same(base,s);
 for(const k of parts){
  const button=key('lock.'+k),has=pinned.has(k);
  button.innerHTML=ic(has?'locked':'unlocked',17);
  let title=(has?'Unlock ':'Lock ')+titles[k].toLowerCase()+' for shuffle';
  button.title=title;button.setAttribute('aria-label',title);pressed(button,has);
 }
 key('shuffle').disabled=pinned.size===4;
 key('shuffle').title=pinned.size===4?'Unlock a part to shuffle':'Shuffle unlocked parts';
 q('#rosterCount').textContent=roster.length||'';
 const saved=roster.some(x=>same(x,s));key('save').innerHTML=ic(saved?'check':'save',17)+'<span>'+(saved?'Saved':'Save Akhu')+'</span>';
 key('save').setAttribute('aria-label',saved?'Saved in roster':'Save Akhu');key('save').title=saved?'Saved in roster':'Save Akhu';
}
function redraw(){
 q('#name').textContent=s.name;q('#name').style.fontSize=s.name.length>9?'22px':s.name.length>6?'28px':'';
 q('#role').textContent=role(s);
 for(const k of fields){
  const label=q('#show-'+k);if(label)label.textContent=options[k][s[k]];
  options[k].forEach((_,i)=>pressed(key(k+'.'+i),s[k]===i))
 }
 q('#trait').textContent=abilities[s.tool];
 portrait=art.render(s);drawFigure(q('#figure'));spriteStrip=exp.sheet(s);
 frameHold=-1;refreshMotion();updateButtons();persist()
}
function revise(x,remember=false){
 if(!valid(x))return;
 if(!same(x,s)||remember&&!same(x,base)){
  past.push({current:s,base});if(past.length>80)past.shift();future=[];
  s={...x};if(remember)base={...x};redraw()
 }
}
function travel(from,to){
 if(!from.length)return;
 to.push({current:s,base});const o=from.pop();s=o.current;base=o.base;redraw()
}
function shuffle(){
 const x={...s},rand=arr=>arr[Math.floor(Math.random()*arr.length)];
 for(const k of parts)if(!pinned.has(k))x[k]=rand(options[k].map((v,i)=>i).filter(i=>i!==s[k]));
 if(pinned.size===0)x.name=rand(names.filter(n=>n!==s.name));
 revise(x)
}
function uiPlay(){
 for(const b of all('[data-do="play"]')){
  b.innerHTML=ic(playing?'pause':'play',16);b.title=playing?'Pause animation':'Play animation';b.setAttribute('aria-label',b.title)
 }
 all('[data-do="flip"]').forEach(b=>pressed(b,turned));
 all('.scale button').forEach(b=>pressed(b,b.dataset.do==='z.'+zoom));
 document.documentElement.style.setProperty('--z',zoom)
}
function drawMotion(dest,row,frame,reverse=turned){
 const c=dest.getContext('2d');c.save();c.clearRect(0,0,dest.width,dest.height);c.imageSmoothingEnabled=false;
 if(reverse){c.translate(dest.width,0);c.scale(-1,1)}
 c.drawImage(spriteStrip,frame*64,row*64,64,64,0,0,dest.width,dest.height);c.restore();
}
function refreshMotion(){
 const i=Math.floor(t*4)%8,w=Math.floor(t*10)%8;
 if(i*10+w===frameHold)return;
 frameHold=i*10+w;
 drawMotion(q('#idle'),0,i);drawMotion(q('#walk'),1,w);
 if(openMode==='preview'){drawMotion(q('#wideIdle'),0,i);drawMotion(q('#wideWalk'),1,w)}
 if(openMode==='lineup'&&plate)plate.animate(i,w);
 if(openMode==='city')paintCity()
}
function animate(now){
 if(!document.hidden&&playing&&(!dialog.open||['city','preview','lineup'].includes(openMode))){
  t+=Math.min(.075,(now-(last||now))/1000);refreshMotion()
 }
 last=now;requestAnimationFrame(animate)
}
function popup(label,body,cl='',mode='form'){
 openMode=mode;dialog.className=cl;
 dialog.innerHTML='<div class="popupHead"><h2 id="modalTitle">'+escape(label)+'</h2>'+icon('close','close','Close')+'</div><div class="content">'+body+'</div>';
 dialog.setAttribute('aria-labelledby','modalTitle');if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function hide(){
 openMode='';if(dialog.open)dialog.close();dialog.innerHTML=''
}
function showFigure(){
 popup(s.name+' · '+role(s),'<div class="artBackdrop '+(night?'dim':'')+'"><canvas width="680" height="850"></canvas></div>','disp portrait');
 drawFigure(q('.artBackdrop canvas'))
}
function gallery(){
 const tile=(x,i,isPreset)=>'<div class="saved">'+action((isPreset?'base.':'load.')+i,
  '<canvas width="280" height="280"></canvas><strong>'+escape(x.name)+'</strong><small>'+role(x)+'</small>','person','Load '+x.name)+
  (isPreset?'':icon('trash','erase.'+i,'Remove '+x.name,16,'del'))+'</div>';
 popup('Akhu roster','<div class="line">'+over('Original delegates')+action('lineup',ic('grid',17)+'Compare lineup','btn')+'</div>'+'<div class="gallery">'+presets.map((x,i)=>tile(x,i,true)).join('')+'</div>'+
 '<div class="line">'+over('My Akhu')+action('import',ic('plus',15)+'Import JSON','link')+'</div>'+
 (roster.length?'<div class="gallery">'+roster.map((x,i)=>tile(x,i,false)).join('')+'</div>':'<p>Save a design to add it here. Select any portrait to return to that character.</p>')+
 '<input type="file" id="loadfile" accept=".json,application/json" hidden>'+
 '<div class="line"><small>'+(local?'Saved in this browser':'Available in this tab only')+'</small>'+action('plate',ic('gallery',16)+'View plate E','link')+'</div>','roster','roster');
 const people=[...presets,...roster];
 all('.person canvas').forEach((c,i)=>{
  const p=people[i],id=[p.body,p.outfit,p.mask,p.dye,p.mood].join(',');
  const g=c.getContext('2d');if(sheetCache.has(id)){g.drawImage(sheetCache.get(id),0,0);return}
  const a=art.render({...p,tool:5}),h=art.builds[p.body][0];
  g.drawImage(a,210,816-h-19,284,284,0,0,280,280);
  if(sheetCache.size>100)sheetCache.clear();sheetCache.set(id,c)
 });
 q('#loadfile').onchange=async e=>{
  try{
   const file=e.target.files[0];if(!file)return;
   if(file.size>30000)throw Error();
   const x=JSON.parse(await file.text());if(!valid(x))throw Error();
   const clean={name:x.name.trim()};fields.forEach(k=>clean[k]=x[k]);
   hide();revise(clean,true);toast('Loaded '+clean.name)
  }catch{q('#loadfile').value='';popup('Import Akhu','<p>Choose the akhu.json file from an exported character pack.</p>'+action('gallery','Return to roster','btn'))}
 }
}
function nameDialog(save){
 if(save&&roster.some(x=>same(x,s))){gallery();return}
 popup(save?'Save Akhu':'Rename Akhu','<form id="naming"><label for="entry">Name</label><input id="entry" type="text" maxlength="24" autocomplete="off" value="'+escape(s.name)+'" required>'+
 '<div class="line">'+action('newname',ic('shuffle',17)+'New name','link')+'<button type="submit" class="cta">'+(save?'Save to roster':'Apply name')+'</button></div><p id="note"></p></form>');
 const inp=q('#entry');inp.focus();inp.select();
 q('#naming').onsubmit=e=>{
  e.preventDefault();const name=inp.value.trim();
  if(!name){inp.focus();return}
  const next={...s,name};
  if(save){
   if(roster.length>=100){q('#note').textContent='The roster holds 100 Akhu. Remove a saved design first.';return}
   if(!roster.some(x=>same(x,next)))roster.unshift(next)
  }
  revise(next);persist();updateButtons();hide();
  if(save)toast(local?name+' saved to roster':name+' saved for this session')
 }
}
let choices=[],picked=[],plate=null;
function lineup(){
 choices=[s,...roster,...presets].filter((v,i,a)=>a.findIndex(z=>same(z,v))===i);
 // Place the original delegates in plate order when starting from any preset.
 if(choices.length===5)choices=presets.slice();
 picked=choices.slice(0,5).map((_,i)=>i);
 popup('Compare Akhu','<div id="lineup"></div><div class="selectbar"><div class="line"><small id="selection"></small>'+
  action('downloadplate',ic('download',16)+'Save PNG','btn')+'</div><div class="choices">'+choices.map((v,i)=>action('pick.'+i,escape(v.name),'chip',v.name+' · '+role(v))).join('')+'</div></div>','disp lineup','lineup');
 refreshLineup()
}
function refreshLineup(){
 plate=window.AkhuPlate(picked.map(i=>choices[i]));
 q('#lineup').replaceChildren(plate.canvas);
 q('#selection').textContent=picked.length+' / 5 · Select up to five. Tap again to remove.';
 all('[data-do^="pick."]').forEach((el,i)=>{
  const j=picked.indexOf(i);pressed(el,j>=0);
  el.innerHTML=(j>=0?'<b>'+(j+1)+'</b>':'')+escape(choices[i].name)
 });
}
function togglePick(i){
 if(picked.includes(i)){
  if(picked.length===1){q('#selection').textContent='Add another Akhu before removing the last one.';return}
  picked=picked.filter(j=>j!==i)
 }else if(picked.length<5)picked.push(i);
 else {q('#selection').textContent='Remove one selected Akhu to make room first.';return}
 refreshLineup()
}

function zoomStage(){
 const playback=icon('play','play','Play')+icon('flip','flip','Flip sprites');
 popup('In-game sprites','<div class="bigSprites"><figure><canvas class="sprite" id="wideIdle" width="64" height="64"></canvas><figcaption>Idle · 4 fps</figcaption></figure>'+
 '<figure><canvas class="sprite" id="wideWalk" width="64" height="64"></canvas><figcaption>Walk · 10 fps</figcaption></figure></div>'+
 '<div class="citytools">'+playback+action('city',ic('scene',17)+'In the city','btn')+'</div>','preview','preview');
 uiPlay();frameHold=-1;refreshMotion()
}
function city(){
 popup('The Weighhouse','<canvas class="citycanvas" id="city"></canvas><div class="citytools">'+icon('play','play','Play')+icon('flip','flip','Flip sprites')+
  '<div class="segments">'+['Street','District','City'].map((u,i)=>action('cityzoom.'+i,u)).join('')+'</div>'+
  action('stride','Walk','btn')+'</div>','disp city','city');
 uiPlay();cityLabels();paintCity()
}
function paintCity(){
 const can=q('#city');if(!can)return;
 const x=can.getContext('2d'),width=[238,742,1672][sceneZoom],ht=Math.floor(width*.42);
 const left=(1672-width)/2,top=Math.min(941-ht,Math.round(648-ht*.68)),sup=[4,2,1][sceneZoom];
 if(can.width!==width*sup){can.width=width*sup;can.height=ht*sup}
 // A complete city tier is about twenty source pixels tall. Draw closer
 // crops at higher resolution to retain the native sprite's pixel edges.
 x.imageSmoothingEnabled=true;
 x.drawImage(art.images.city,left,top,width,ht,0,0,width*sup,ht*sup);
 const distance=Math.min(360,width*.70);
 const d=(t*18/distance)%2,returning=d>1;
 const f=stageStill?0:(returning?1.5-d:d-.5)*distance;
 const px=Math.floor((width/2+f)*sup),py=(654-top)*sup;
 const scale=Math.round(64*.425*sup)/64;
 x.save();x.translate(px,py);
 if(((!stageStill&&returning)!==turned))x.scale(-1,1);
 x.fillStyle='#2d1f1bba';x.beginPath();x.ellipse(0,0,16*scale,2.4*scale,0,0,Math.PI*2);x.fill();
 x.imageSmoothingEnabled=false;const frame=Math.floor(t*(stageStill?4:10))%8;
 x.drawImage(spriteStrip,frame*64,stageStill?0:64,64,64,Math.round(-32*scale),Math.round(-60*scale),64*scale,64*scale);x.restore();
}
function cityLabels(){
 all('[data-do^="cityzoom"]').forEach(el=>pressed(el,el.dataset.do==='cityzoom.'+sceneZoom));
 key('stride').innerHTML=ic(stageStill?'walk':'idle',17)+(stageStill?'Walk':'Stand still')
}
function downloadDialog(){
 const a=(k,title,details,i)=>action('get.'+k,ic(i,23)+'<span>'+title+'<small>'+details+'</small></span>'+ic('download',19),'exportItem');
 popup('Export '+s.name,'<div id="sheetSlot"></div>'+
 a('pack','Character pack','ZIP · Artwork, sprites, JSON and Godot 4 animations','gallery')+
 a('art','Full figure','Transparent PNG · 680 × 850','body')+
 a('sheet','Sprite sheet','Transparent PNG · 512 × 128 · 16 frames','grid')+
 '<p>Each frame is 64 × 64 px. The top row is idle, the bottom row is walking. Exports face right.</p><small id="result"></small>','','export');
 const a1=exp.sheet(s);a1.className='sheet';q('#sheetSlot').append(a1)
}
async function download(kind){
 if(exporting)return;exporting=true;
 try{
 const clean=s.name.normalize('NFKC').replace(/[^\p{L}\p{N}_-]/gu,'-').slice(0,32)||'Akhu',v={...s};
 const blob=kind==='pack'?await exp.pack(v):await new Promise(r=>(kind==='sheet'?spriteStrip:portrait).toBlob(r,'image/png'));
 exp.save(blob,'Akhu-'+clean+(kind==='pack'?'.zip':kind==='sheet'?'-sprites.png':'.png'));
 if(q('#result'))q('#result').textContent='Download prepared.'
 }catch{if(q('#result'))q('#result').textContent='Download failed. Open this file in a full browser and try again.'}
 finally{exporting=false}
}
function change(code){
 const [a,k]=code.split('.'),i=+k;q('#message').hidden=true;
 if(fields.includes(a)){revise({...s,[a]:i});return}
 switch(a){
 case 'close':hide();return;
 case 'undo':travel(past,future);break;
 case 'redo':travel(future,past);break;
 case 'shuffle':shuffle();break;
 case 'lock':pinned.has(k)?pinned.delete(k):pinned.add(k);persist();updateButtons();break;
 case 'reset':revise(base);break;
 case 'z':zoom=i;uiPlay();break;
 case 'flip':turned=!turned;uiPlay();frameHold=-1;refreshMotion();break;
 case 'play':playing=!playing;uiPlay();break;
 case 'preview':zoomStage();break;
 case 'city':city();break;
 case 'cityzoom':sceneZoom=i;cityLabels();paintCity();break;
 case 'stride':stageStill=!stageStill;cityLabels();paintCity();break;
 case 'gallery':gallery();break;
 case 'lineup':lineup();break;
 case 'pick':togglePick(i);break;
 case 'downloadplate':{const still=window.AkhuPlate(picked.map(i=>choices[i]));still.animate(0,1);still.canvas.toBlob(blob=>exp.save(blob,'Akhu-Lineup.png'),'image/png');break}
 case 'plate':popup('The delegation · Plate E','<img alt="The five original travelers with tools" src="'+art.images.plate.src+'">','disp','plate');break;
 case 'import':q('#loadfile').click();break;
 case 'base':case 'load':hide();revise((a==='base'?presets:roster)[i],true);break;
 case 'erase':popup('Remove '+roster[i].name+'?','<p>This removes the saved design from your roster. The current character stays in the editor.</p><div class="line">'+action('gallery','Cancel','btn')+action('remove.'+i,'Remove','cta')+'</div>');break;
 case 'remove':roster.splice(i,1);persist();gallery();updateButtons();break;
 case 'rename':nameDialog(false);break;
 case 'save':nameDialog(true);break;
 case 'newname':q('#entry').value=names[Math.floor(Math.random()*names.length)];break;
 case 'export':downloadDialog();break;
 case 'get':download(k);break;
 case 'enlarge':showFigure();break;
 case 'theme':night=!night;q('#stage').classList.toggle('dim',night);key('theme').innerHTML=ic(night?'sun':'moon',18);break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(b&&!b.disabled){change(b.dataset.do);return}
 if(e.target===q('#figure'))change('enlarge');
 if(e.target.closest('.motions figure'))change('preview')
});
dialog.addEventListener('click',e=>{if(e.target===dialog)hide()});
dialog.addEventListener('close',()=>{if(!dialog.open){plate=null;openMode='';dialog.innerHTML=''}});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input')||e.altKey||e.repeat)return;
 if(dialog.open)return;
 if(e.ctrlKey||e.metaKey){
  if(e.key.toLowerCase()==='z'){e.preventDefault();change(e.shiftKey?'redo':'undo')}
  else if(e.key.toLowerCase()==='y'){e.preventDefault();change('redo')}
  else if(e.key.toLowerCase()==='s'){e.preventDefault();change('save')}
 }else if(e.key.toLowerCase()==='r')change('shuffle');
 else if(e.code==='Space'&&e.target===document.body){e.preventDefault();change('play')}
});
async function start(){
 await art.load(JSON.parse(q('#data').textContent));q('#data').remove();
 document.body.style.setProperty('--back','url("'+art.images.terrace.src+'")');
 makeEditor();redraw();uiPlay();q('#pre').remove();
 requestAnimationFrame(animate);
 if(!local)toast('Your roster will last for this session. Export a pack to keep it.')
}
start().catch(e=>{console.error(e);q('#pre').textContent='Could not load the illustrated Akhu. Open the complete HTML file in a current browser.'})
})();
