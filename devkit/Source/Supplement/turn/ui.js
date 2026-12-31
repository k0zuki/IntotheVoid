const $=s=>document.getElementById(s);
const glyphs={
 district:'M3 21H21M4 20V10H9V20M9 10V4H15V20M15 9H20V20M12 7V9M12 12V14M6 13V14M17.5 12V14',
 undo:'M9 5L3 11L9 17 M4 11H14Q21 11 21 18',
 motion:'M7 4H10V20H7Z M14 4H17V20H14Z',play:'M6 3L20 12L6 21Z',
 save:'M3 15V20H21V15 M12 3V15L7 10M12 15L17 10',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12Q12 12 12 14M12 17V17.25',
 eye:'M2 12Q12 -2 22 12Q12 26 2 12 M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 close:'M5 5L19 19 M5 19L19 5',back:'M5 5L19 19 M5 19L19 5',
 invert:'M8 3H3V8M3 3L11 11M16 21H21V16M21 21L13 13 M12 3A9 9 0 0 1 21 12M12 21A9 9 0 0 1 3 12',
 reflect:'M12 2V22M8 5L2 19H8ZM16 5L22 19H16Z',
 tilt:'M21 9A9 9 0 1 0 20 17M21 3V9H15M8 13L12 8L16 13Z',
 go:'M4 12H20M14 6L20 12L14 18',
 pick:'M3 3H21V21H3ZM7 7H7.2M7 17H7.2M17 7H17.2M12 12H12.2M17 17H17.2',
 tour:'M3 10A9 9 0 0 1 19 6L21 8M21 3V8H16M21 14A9 9 0 0 1 5 18L3 16M3 21V16H8',
 mix:'M2 5H5C11 5 13 19 19 19H22L18 15M22 19L18 23M2 19H5Q8 19 10 15M14 9Q16 5 19 5H22L18 1M22 5L18 9',
 locked:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17',
 open:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7M12 14V17',
 lay0:'M2 13H22M5 21V4 M19 21V4M2 7H5Q12 17 19 7H22',
 lay1:'M2 20H22M4 20V10H20V20M2 10H22L18 4H6Z M9 10V20M15 10V20',
 lay2:'M2 15H22L18 20H6ZM12 3V15M12 3L4 12H12M15 6L20 12H15Z'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[k]+'"/></svg>';
const btn=(k,label='')=>{let b=$(k);b.innerHTML=icon(k)+(label?'<span>'+label+'</span>':'');b.setAttribute('aria-label',b.title)};
for(let k of ['undo','help','back','close','go','eye'])btn(k);
for(let [k,name] of Object.entries({save:'Save PNG',district:'Districts',mix:'Mix',tour:'Cycle',pick:'New seed',invert:'Invert',tilt:'Tilt',reflect:'Mirror'}))btn(k,name);
const press=(b,val)=>b.setAttribute('aria-pressed',String(!!val));
const canvas=$('scene'),ctx=canvas.getContext('2d',{alpha:false}),img=new Image();
let state=starter(),layout=plan(state),stack=[],time=1,last=0,dirty=true,pause=matchMedia('(prefers-reduced-motion: reduce)').matches,auto=0,hover='',hits=[],timer,ready=false,clean=false;
state.frozen=false;
function flash(s){
 clearTimeout(timer);$('notice').textContent=s;$('notice').className='visible';timer=setTimeout(()=>$('notice').className='',1550)
}
$('place').innerHTML=worlds.map((w,j)=>'<option value="'+j+'">'+w+'</option>').join('');
$('sceneNames').innerHTML=layouts.map((n,j)=>'<button data-layout="'+j+'">'+icon('lay'+j)+n+'</button>').join('');
$('families').innerHTML=families.map((n,j)=>'<button data-family="'+j+'">'+n+'</button>').join('');
$('modules').innerHTML=roles.map((n,j)=>'<div class="module"><canvas aria-hidden="true" width="78" height="70" id="part'+j+'"></canvas><div><label class="label" for="select'+j+'">'+names[j]+'</label><select data-slot="'+j+'" id="select'+j+'">'+families.map((f,k)=>'<option value="'+k+'">'+parts[k][j]+' · '+f+'</option>').join('')+'</select></div></div>').join('');
$('colors').innerHTML=palettes.map((p,j)=>'<button data-color="'+j+'" aria-label="'+p.name+' palette" title="'+p.name+'"><i style="background:linear-gradient(110deg,'+p.dark+' 29%,'+p.face+' 30% 63%,'+p.rim+' 64% 77%,'+p.accent+' 78%)"></i></button>').join('');
const accents=['Vermilion','Marigold','Ember','Rose','Mint','Cobalt'];
$('tint').innerHTML=palettes.map((p,j)=>'<button data-tint="'+j+'" aria-label="'+accents[j]+' accent" title="'+accents[j]+'"><i style="background:'+p.accent+'"></i></button>').join('');
function compactSlots(){
 for(let [j,n] of roles.entries()){
  let options=$('select'+j).options;
  for(let k=0;k<3;k++)options[k].textContent=parts[k][j]+(innerWidth<720?'':' · '+families[k])
 }
}
compactSlots();window.addEventListener('resize',compactSlots);
function previews(){
 const p=color(state);
 for(let [j,family] of state.sets.entries()){
  let box=$('part'+j),c=box.getContext('2d');
  c.resetTransform();c.clearRect(0,0,78,70);
  const x=39,y=[67,56,52,10][j];c.translate(x,y);
  if(j===0&&state.invert){c.translate(0,-64);c.scale(1,-1)}
  if(j===1&&state.mirror)c.scale(-1,1);
  if(j===2){c.translate(0,-7);c.scale(1.13,1.13);c.rotate(axis[(2+state.angle)%5]*Math.PI/180)}
  if(j===3)c.scale(1.27,1.27);
  actors[family](c,roles[j],p,1.3,1)
 }
}
function controls(){
 let all=state.sets.every(x=>x===state.sets[0]);
 $('seed').value=state.seed;$('place').value=state.world;
 $('motion').innerHTML=icon(pause?'play':'motion');
 $('motion').title=pause?'Resume animation':'Pause animation';$('motion').setAttribute('aria-label',$('motion').title);
 $('lock').title=state.frozen?'Unlock palette':'Lock palette';$('lock').setAttribute('aria-label',$('lock').title);
 $('lock').innerHTML=icon(state.frozen?'locked':'open');
 $('palName').textContent=palettes[state.pal].name;
 $('tintname').textContent=accents[state.accent];
 press($('district'),state.split);press($('tour'),auto);press($('lock'),state.frozen);press($('invert'),state.invert);press($('reflect'),state.mirror);press($('tilt'),state.angle);
 $('undo').disabled=!stack.length;
 for(let [j,k] of state.sets.entries())$('select'+j).value=k;
 for(let kid of $('families').children)press(kid,all&&!state.split&&+kid.dataset.family===state.sets[0]);
 for(let kid of $('sceneNames').children)press(kid,+kid.dataset.layout===state.layout);
 for(let kid of $('colors').children)press(kid,+kid.dataset.color===state.pal);
 for(let kid of $('tint').children)press(kid,+kid.dataset.tint===state.accent);
 let altered=Object.keys(state.override).length,active=all?families[state.sets[0]]:'Mixed';
 $('tip').innerHTML=($('tool').value==='turn'?'Tap a roof fitting to turn it, a support to invert it or a dwelling to mirror it.':'Tap a single part to cycle through all three building sets.')+(altered?' <strong>'+altered+' edited.</strong>':'');
 previews();dirty=true
}
function remember(){
 stack.push(JSON.stringify(state));if(stack.length>70)stack.shift()
}
function stop(){if(auto){clearInterval(auto);auto=0;press($('tour'),false)}}
function edit(fn,touring=false){
 if(!touring)stop();remember();fn();
 layout=plan(state);hover='';controls()
}
function choose(j,cycle=false){
 edit(()=>{state.split=false;state.sets.fill(j);state.override={};if(!state.frozen)state.pal=state.accent=j},cycle)
}
function generate(n){
 edit(()=>{state.seed=n;state.override={}})
}
function changeSlot(j,v){
 edit(()=>{state.sets[j]=+v;for(let k in state.override)if(+k[0]===j)delete state.override[k]})
}
function mix(){
 edit(()=>{
   state.split=false;let primary=state.sets[1],other;
   do other=(1+primary+Math.floor(Math.random()*2))%3;while(other===primary);
   let combos=[[other,primary,primary,other],[primary,primary,other,other],[other,primary,other,primary],[primary,primary,other,primary],[primary,other,other,primary]];
   let valid=combos.filter(q=>q.join()!==state.sets.join());
   state.sets=valid[Math.floor(Math.random()*valid.length)];
   state.override={}
 })
}
function show(){
 clean=!clean;$('lab').classList.toggle('clean',clean);hover='';dirty=true
}
function doUndo(){
 stop();if(!stack.length)return;state=JSON.parse(stack.pop());layout=plan(state);hover='';controls()
}
const actions={
 undo:doUndo,motion:()=>{pause=!pause;controls()},eye:show,back:show,help:()=>{stop();$('helpbox').showModal()},close:()=>$('helpbox').close(),
 mix,district:()=>{edit(()=>{state.split=!state.split;state.override={}});flash(state.split?'Local kits on a common frame':'One kit across the town')},pick:()=>generate(1+Math.floor(Math.random()*999999)),
 invert:()=>edit(()=>state.invert=!state.invert),reflect:()=>edit(()=>state.mirror=!state.mirror),tilt:()=>edit(()=>state.angle=(state.angle+1)%5),
 lock:()=>{edit(()=>state.frozen=!state.frozen);flash(state.frozen?'Colors locked across sets':'Sets use their own colors')},
 tour:()=>{
   if(auto){stop();return}
   auto=setInterval(()=>choose((state.sets[1]+1)%3,true),5000);
   choose((state.sets[1]+1)%3,true);flash('Switching sets every 5 seconds')
 },
 save:()=>{
   if(!ready)return;
   drawTown(ctx,state,layout,time,img);
   let out=document.createElement('canvas'),c=out.getContext('2d');out.width=2496;out.height=1404;c.imageSmoothingEnabled=false;c.drawImage(canvas,0,0,out.width,out.height);
   let link=document.createElement('a');link.download='Weighhouse-'+layouts[state.layout].replace(' ','-')+'-'+state.seed+'.png';link.href=out.toDataURL();link.click();dirty=true
 }
};
for(let key in actions)$(key).onclick=actions[key];
$('load').onsubmit=e=>{e.preventDefault();generate(+$('seed').value)};
$('place').onchange=e=>edit(()=>state.world=+e.target.value);
$('tool').onchange=controls;
document.addEventListener('change',e=>{if(e.target.dataset.slot!==undefined)changeSlot(+e.target.dataset.slot,e.target.value)});
document.addEventListener('click',e=>{
 let button=e.target.closest('button');
 if(!button)return;let d=button.dataset;
 if(d.layout!==undefined&&state.layout!==+d.layout)edit(()=>{state.layout=+d.layout;state.override={}});
 if(d.family!==undefined)choose(+d.family);
 if(d.color!==undefined)edit(()=>state.pal=state.accent=+d.color);
 if(d.tint!==undefined)edit(()=>state.accent=+d.tint)
});
function locate(e){
 let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*832/r.width,y=(e.clientY-r.top)*468/r.height;
 return hits.slice().reverse().find(q=>x>=q.x-2&&x<=q.x+q.w+2&&y>=q.y-2&&y<=q.y+q.h+2)
}
canvas.onpointermove=ev=>{
 if(clean||ev.pointerType==='touch')return;
 let h=locate(ev)?.id||'';
 if(h!==hover){hover=h;dirty=true;canvas.style.cursor=h?'pointer':'default'}
};
canvas.onpointerleave=()=>{hover='';dirty=true};
canvas.onclick=e=>{
 if(clean)return;
 const q=locate(e);if(!q){flash('Choose a roof fitting, a home or a support');return}
 if(q.k===3&&$('tool').value==='turn'){flash('Hanging parts stay vertical. Try Swap kit.');return}
 edit(()=>{
  let o=state.override[q.id]||{};
  if($('tool').value==='swap'){
    o.family=(q.family+1)%3;flash(families[o.family]+' · '+parts[o.family][q.k]);
    if(o.family===q.baseSet)delete o.family
  }else if(q.k===2){
    o.step=((o.step||0)+1)%5;if(!o.step)delete o.step;
    let angle=axis[(axis.indexOf(q.angle)+1)%5];
    flash(parts[q.family][2]+' · '+(angle>0?'+':'')+angle+'°')
  }else{
    if(o.inv)delete o.inv;else o.inv=true;
    flash(q.k===0?'Support turned 180°':'Dwelling mirrored')
  }
  if(Object.keys(o).length)state.override[q.id]=o;else delete state.override[q.id]
 });
};
document.onkeydown=e=>{
 if($('helpbox').open)return;
 if(e.key==='Escape'){stop();if(clean)show()}
 if(e.target.matches('input,select'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();doUndo()}
 if(e.key.toLowerCase()==='h')show()
};
function tick(now){
 if(ready&&(dirty||(!pause&&now-last>=52))){
  if(!pause)time+=Math.min(.13,(now-last)/1000);
  last=now;hits=drawTown(ctx,state,layout,time,img,hover);dirty=false
 }
 requestAnimationFrame(tick)
}
img.onload=()=>{ready=true;requestAnimationFrame(tick)};img.src='EMBED_PLATES';controls();
