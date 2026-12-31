(()=>{
'use strict';
const q=id=>document.getElementById(id);
const make=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
const lineup=Parties.examples[0],backs=[false,true].map(n=>Passages.surroundings(n,make));
const icons={
 pause:'M7 4v12 M13 4v12', resume:'M5 3l11 7-11 7Z',
 back:'M12 4l-6 6 6 6', next:'M8 4l6 6-6 6',reset:'M2.5 8A7.5 7.5 0 1 1 4 15M2.5 2v6h6',
 pin:'M4 8h12v10H4zM6 8V5a4 4 0 1 1 8 0v3M10 12v2',unpin:'M4 8h12v10H4zM6 8V5a4 4 0 0 1 8 0M10 12v2'
};
function ic(sym){return '<svg viewBox="0 0 20 20" fill="'+(['pause','resume'].includes(sym)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(sym==='pause'?3:1.6)+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[sym]+'"/></svg>'}
const actors=[Passages.pose(lineup,make)],contexts=['day','night'].map(k=>q(k).getContext('2d'));
const original={party:Parties.examples[1],locks:[],num:2};
let list=[original],pos=0;
const key='lifkhuf.expedition.spriteF.v1';
function valid(g){
 return g && Number.isInteger(g.num) && Array.isArray(g.locks) && g.locks.every(i=>Number.isInteger(i)&&i>=0&&i<6) && g.party.length===6 && g.party.every((s,i)=>s.tool===Parties.tools[i]&&/^[A-Za-z]{1,14}$/.test(s.name)&&Object.entries(Parties.fields).every(([f,v])=>Number.isInteger(s[f])&&!!v[s[f]]))
}
try{
 const memory=JSON.parse(localStorage.getItem(key));
 if(memory.list.length<=40&&memory.list.every(valid)&&memory.list[memory.pos]){list=memory.list;pos=memory.pos}
}catch{}
let walking=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,dist=0,last=0;
const btn=(id,fn)=>q(id).onclick=fn;
const press=(el,on)=>el.setAttribute('aria-pressed',String(on));
const update=()=>{for(const r of [0,1])Passages.show(contexts[r],backs[r],actors[r],time,walking,dist)};
const small=matchMedia('(max-width:680px)');
let second=false;
function page(showSecond){
 second=showSecond;
 document.querySelector('.view').classList.toggle('later',second&&small.matches);
 press(q('first'),!second);press(q('second'),second);
 Array.from(q('hits').children).forEach((el,i)=>{el.inert=small.matches&&((i>=3)!==second)});
}
btn('first',()=>page(false));btn('second',()=>page(true));
small.addEventListener('change',()=>page(second));
let swipe=null;
const view=document.querySelector('.view');
view.addEventListener('touchstart',e=>{swipe=e.touches[0].clientX},{passive:true});
view.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-swipe;if(small.matches&&Math.abs(d)>45)page(d<0);swipe=null},{passive:true});
function toast(txt){
 clearTimeout(toast.timer);q('msg').textContent=txt;
 toast.timer=setTimeout(()=>q('msg').textContent='',2500)
}
for(const k of ['reset','next','back'])q(k).innerHTML=ic(k);
q('pin').innerHTML=ic('pin');
const {roles,implementsList:tools,fields}=Parties;
q('roles').innerHTML=lineup.map(s=>'<div>'+roles[s.tool]+'<small>'+tools[s.tool]+'</small></div>').join('');
const choices=lineup.map((_,i)=>{
 const b=document.createElement('button');
 b.onclick=()=>{
  const entry=list[pos],locks=new Set(entry.locks);
  if(locks.has(i))locks.delete(i);else locks.add(i);
  list[pos]={...entry,locks:[...locks]};populate(false)
 };
 q('hits').appendChild(b);return b
});
function populate(changed=true){
 const {party,locks,num}=list[pos];
 const id=String(num).padStart(2,'0');
 q('number').textContent='EXPEDITION '+id;
 choices.forEach((b,i)=>{
  const keep=locks.includes(i),s=party[i];
  press(b,keep);
  b.title=(keep?'Release ':'Keep ')+s.name+' · '+roles[s.tool]+'\n'+[fields.body[s.body],fields.height[s.height],fields.mask[s.mask],fields.outfit[s.outfit],fields.dye[s.dye]].join('  ·  ');
  b.setAttribute('aria-label',b.title);
  b.innerHTML='<span>'+ic(keep?'pin':'unpin')+s.name+'</span>';
 });
 q('back').disabled=pos<=0;q('next').disabled=pos>=list.length-1;
 q('reset').disabled=list.length===1&&num===2&&!locks.length;
 q('new').disabled=locks.length===6;
 q('hint').textContent=locks.length===6?'All six kept. Tap one to release them.':locks.length?locks.length+' of 6 kept for the next expedition.':'Tap an Akhu in the lower row to keep them.';
 if(changed)actors[1]=Passages.pose(party,make);
 update();
 try{localStorage.setItem(key,JSON.stringify({list,pos}))}catch{}
}
btn('new',()=>{
 const {locks,num,party}=list[pos];
 const seed=Math.floor(Math.random()*4294967296);
 list.length=pos+1;
 list.push({party:Parties.roll(party,new Set(locks),seed),locks:locks.slice(),num:num+1});
 if(list.length>40)list.shift();pos=list.length-1;populate();
});
btn('back',()=>{if(pos>0){pos--;populate()}});
btn('next',()=>{if(pos<list.length-1){pos++;populate()}});
btn('reset',()=>{list=[original];pos=0;page(false);populate()});
btn('download',async()=>{
 q('download').disabled=true;
 try{await saveParties(lineup,list[pos].party);toast('12 sprite sheets prepared for export.')}
 catch{toast('Unable to export. Open the file in a full browser.')}
 finally{q('download').disabled=false}
});
function controls(){
 q('pause').innerHTML=ic(paused?'resume':'pause');
 q('pause').title=paused?'Play':'Pause';
 q('pause').setAttribute('aria-label',q('pause').title);
 press(q('idle'),!walking);press(q('walk'),walking);update()
}
btn('pause',()=>{paused=!paused;controls()});
btn('idle',()=>{walking=false;paused=false;controls()});
btn('walk',()=>{walking=true;paused=false;controls()});
function loop(t){
 let dt=Math.min(.09,(t-last)*.001);
 if(dt>=.031){
  last=t;
  if(!paused){ time+=dt;if(walking)dist=(dist+dt*42)%38400;update() }
 }
 requestAnimationFrame(loop)
}
populate();page(false);controls();requestAnimationFrame(loop)
})();
