
const ic=window.ic,signet=(n=26)=>ic('void',n);
const art={}, frames={},thumbs={};
const tag=(str,k='')=>`<div class="over ${k}">${str}</div>`;
const el=(x,k='')=>`<span class="${k}">${x}</span>`;
const esc=t=>String(t||'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pad=x=>String(x).padStart(2,'0');
const button=(txt,act,cl='',off=false,title='')=>`<button data-a="${act}" class="${cl}" ${off?'disabled':''} ${title?`title="${esc(title)}" aria-label="${esc(title)}"`:''}>${txt}</button>`;
const mini=(key,act,title,cl='')=>button(ic(key,19),act,'square '+cl,false,title);
const strip=(obj,costs=false)=>`<span class="strip">${goods.filter(k=>obj[k]).map(k=>`<span title="${k}" class="num ${k} ${costs?costs===true&&s[k]<obj[k]?'bad':'':obj[k]<0?'bad':'good'}">${ic(k,17)} ${costs?obj[k]:sign(obj[k])}<span class="unit">${k}</span></span>`).join('')||el(costs?'Free':'No change','muted')}</span>`;
const face=(i,cl='')=>`<span class="face ${cl}" role="img" aria-label="${partyList[i][0]}" style="--column:${i*25}%"></span>`;
const artImg=(kind,id,cl='')=>`<canvas class="illustration ${cl}" data-scene="${kind}-${id}" role="img" aria-label="${W[id].name}"></canvas>`;
const spr=(id,cl='')=>`<canvas class="districtArt ${cl}" data-sprite="${id}" aria-label="${D[id].name}"></canvas>`;
function paintImages(root=document){
 for(const canvas of root.querySelectorAll('canvas[data-scene],canvas[data-sprite]')){
  let f=canvas.dataset.scene?frames[canvas.dataset.scene]:thumbs[canvas.dataset.sprite];
  if(!f)continue;
  const scale=canvas.closest('.routeCard')?Math.min(1,520/f.width):canvas.dataset.sprite?Math.min(1,(canvas.classList.contains('large')?380:140)/f.width):1;
  canvas.width=Math.round(f.width*scale);canvas.height=Math.round(f.height*scale);
  const c=canvas.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(f,0,0,canvas.width,canvas.height)
 }
}
function canvas(w,h){const can=document.createElement('canvas');can.width=w;can.height=h;return can}
function region(img,x,y,w,h){
 const dest=canvas(w,h);dest.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);return dest
}
async function preload(){
 const sources=JSON.parse($('#assets').textContent);$('#assets').remove();
 await Promise.all(Object.entries(sources).map(async([id,url])=>{
   const im=new Image();im.src=url;await im.decode();art[id]=im
 }));
 document.body.style.setProperty('--faces','url("'+art.faces.src+'")');
 for(const id of keys){let {sheet,region:r}=SHEETS[id];thumbs[id]=region(art[sheet],...r)}
 routes.forEach((id,j)=>{
  const x=j%2, y=Math.floor(j/2);
  frames['wide-'+id]=region(art.arrivals,4+x*840,4+312*y,832,303);
  frames['near-'+id]=region(art['meet'+y],4,4+627*x,1246,618)
 })
}
function plate(id){
 if(id==='reed')return art['red-thread'];
 const f=frames['wide-'+id],w=Math.round(f.height*16/9),a=canvas(1672,941);
 a.getContext('2d').drawImage(f,(f.width-w)/2,0,w,f.height,0,0,1672,941);return a
}
let page='city',tab='districts',focusId='',side='',pins=true,activeHint=-1,logTab='journeys',selectedRow='',zoom=1,aim=[.5,.5],cityC,cityHit=[],lastDraw=0,lastTime=0;
let messageTimer,cinema=null,cutId=0,displayDeltas=null,motionOff=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tipText={};
function snack(msg){
 const bar=$('#notice');bar.innerHTML=msg;bar.hidden=false;clearTimeout(messageTimer);
 messageTimer=setTimeout(()=>bar.hidden=true,3200)
}
function drawHeader(){
 const p=prod();
 return `<div class="logo">${signet(38)}<span>Into the Void</span></div>
 <div class="stores">${[['people','Akhu',num(heads())],...goods.map(k=>[k,k,num(s[k])])].map(([k,name,x])=>
 button(`${ic(k,24)}<span class="metric"><small>${name}</small><b>${x}${p[k]?` <em class="${p[k]>0?'good':'bad'}">${sign(p[k])}</em>`:''}</b></span>`,'supply','store '+k,false,(k==='people'?'Population':name[0].toUpperCase()+name.slice(1))+' · Open the cycle ledger')).join('')}</div>
 <div class="headTools">${button(ic('workshop',20)+el('Workshop'),'workshop','workButton',false,'Open the original art workshop')}${mini('help','guide','How to play')}${mini('gear','menu','Game options')}</div>`
}
const pinLabel=()=>mini(pins?'eye':'hidden','pins',pins?'Hide locations':'Show locations');
function sceneHead(title,context,controls=''){
 return `<div class="sceneHead"><div>${tag(context,'locator')}<h1>${title}</h1></div><div class="tools">${controls}</div></div>`
}
function weather(){
 return `<span class="climate ${storm()?'danger':''}">${ic(storm()?'storm':'sun',18)}${storm()?'Storm this cycle':s.cycle%4===3?'Storm next cycle':`Storm in ${4-s.cycle%4} cycles`}</span>`
}
function growth(){
 return `<div class="views"><div class="trackLabel">${tag('City growth')}<small>${sandbox?'Sample city':'Try a stage'}</small></div><div class="ages">${dates.map((d,i)=>button(`<span>${d}</span><b>${i?epHeads[i]:num(home.rows.reduce((a,r)=>a+2000*r.level,0))}</b>`,'age:'+i,'age '+(i===sandbox?'chosen':''),false,(i?'Try ':'Return to ')+d)).join('')}</div></div>`
}
function board(){
 const status=sandbox?`${ic('eye',14)} ${dates[sandbox]} sample`:ic('pin',14)+' Lif Khuf';
 return `<section class="view cityView">
 ${sceneHead('The Weighhouse',`${status}<span class="sep"></span>Cycle ${pad(s.cycle)}`,weather()+pinLabel()+mini('expand','enlarge','Inspect the whole city'))}
 <div class="pictureWrap"><div class="sceneCity" id="town"><canvas width="1672" height="941" id="city" aria-label="The Weighhouse and the Grand Void"></canvas><div id="placements"></div></div></div>
 ${growth()}</section>`
}
function cityRender(){
 const c=$('#city');if(!c){cityC=null;return}
 cityC=c.getContext('2d');
 cityHit=window.paintCity(cityC,art,s.rows,lastTime);
 const parent=$('#placements');
 parent.innerHTML=cityHit.map(({id,x,y,w,h})=>{
  const r=row(id);if(!r)return '';
  const off=worker(id)&&!r.staffed;
  const base=(y+Math.min(h*.28,24))/941*100;
  const left=(x+w*.5)/1672*100;
  return `<button style="--x:${left}%;--y:${base}%;--w:${Math.max(w/1672*100,5.1)}%;--h:${Math.max(h/941*100,9)}%" title="${D[id].name} · Level ${level(id)}" aria-label="Inspect ${D[id].name}" data-a="inspect:${id}" data-place="${id}" class="marker ${off?'off':''} ${focusId===id?'target':''}"><span class="markIcon">${ic(off?'pause':typeIcon(id),15)}</span><span class="tagname">${D[id].name}</span></button>`
 }).join('');
 parent.classList.toggle('quiet',!pins)
}
function typeIcon(id){
 return {glasshouse:'food',orchard:'food',foundry:'iron',watch:'force',archive:'lore',infirmary:'heart',listening:'listen',ballast:'balance',granary:'food',guest:'trade',tide:'food',graft:'food'}[id]
}
function activity(id){
 const r=row(id),l=level(id);
 if(worker(id)&&r&&!r.staffed)return 'No shift assigned';
 const a=output(id,l||1);
 if(id==='watch')return '+'+watch(l)+' force';
 if(id==='infirmary')return 'Prevents '+Math.min(l,2)+' '+(l===1?'injury':'injuries');
 if(id==='listening')return l>=3?'Free readings':'Reads signals';
 if(id==='ballast')return s.backlog?'Reclaims '+Math.min(s.backlog,l)+' iron':'Awaiting ballast';
 if(id==='granary')return s.reserve+' / 3 stored';
 if(id==='guest')return leftTillGuest()?'In '+leftTillGuest()+' cycles':'Receive a visitor';
 if(id==='tide'&&!a.food)return s.mem.reed==='ally'?'Waiting for the tide':'Alliance lost';
 return Object.entries(a).map(([k,v])=>sign(v)+' '+k).join(' ')
}
function cityList(){
 return `<div class="between duty">${tag('Work shifts')}${el(ic('shift',16)+`${staffed()} / ${shifts()} assigned`)}</div><div class="roster">${s.rows.map(r=>{
 const {id,level:l}=r,name=D[id].name,off=worker(id)&&!r.staffed;
 return `<div class="districtRow ${off?'noShift':''}" data-rowid="${id}">${button(spr(id)+`<span class="rowLabel"><strong>${name}</strong><small>${activity(id)} <i>·</i> Lv ${l}</small></span>`,'inspect:'+id,'rowMain',false,'Manage '+name)}
 ${worker(id)?button(ic('shift',18),'shift:'+id,'assign '+(r.staffed?'on':''),false,(r.staffed?'Release shift from ':'Assign shift to ')+name):mini('next','inspect:'+id,'Inspect '+name)}</div>`
 }).join('')}</div>
 ${!s.food?button(ic('food',18)+'Open reserve · +2 food'+(s.lore?' / −1 lore':''),'relief','barBtn warn'):''}
 ${button(ic('plus',18)+'Add a district','tab:build','barBtn add')}
 ${s.last?`<div class="noticeCard">${tag('Last cycle')}${strip(s.last.changes)}<p>${s.last.notes.join(' ')}</p></div>`: `<p class="hint">Select a building to expand it. Use ${ic('shift',14)} to move a shift between districts.</p>`}`
}
function buildList(){
 let a=keys.filter(id=>!row(id)), locked=a.filter(lock),open=a.filter(k=>!lock(k));
 return `${tag('New districts')}<p class="hint">Each new level settles 2,000 Akhu. Choose a wing after selecting a design.</p>
 <div class="roster">${[...open,...locked].map(id=>button(spr(id)+`<span class="rowLabel"><strong>${D[id].name}</strong><small>${lock(id)?'View requirement':strip(cost(id),true)}</small></span>`+ic(lock(id)?'lock':'next',17),'inspect:'+id,'rowMain buildRow '+(lock(id)?'locked':''))).join('')||'<p>Both wings are full. Add levels to the districts already standing.</p>'}</div>
 <div class="between duty">${tag('Available upgrades')}</div>
 <div class="roster">${s.rows.filter(r=>r.level<5).map(r=>button(spr(r.id)+`<span class="rowLabel"><strong>${D[r.id].name}</strong><small>Level ${r.level+1} · ${strip(cost(r.id),true)}</small></span>`+ic('up',17),'inspect:'+r.id,'rowMain buildRow')).join('')||'<p>Every district is at its highest level.</p>'}</div>`
}
function effect(id,l){
 switch(id){
 case 'glasshouse':case 'orchard':case 'foundry':case 'archive':return `A staffed shift produces ${Object.entries(output(id,l)).map(([k,v])=>v+' '+k).join('')} per cycle.`;
 case 'watch':return `Adds ${watch(l)} force to your delegation when staffed.${l>=2?' A successful force check also earns 1 lore.':''}`;
 case 'infirmary':return `Prevents ${Math.min(l,2)} ${l===1?'injury':'injuries'} per crossing when staffed.`;
 case 'granary':return `Set aside up to 3 food to cover a storm.${l>1?' The terraces also provide '+(l-1)+' food each cycle.':''}`;
 case 'ballast':return `A shift recovers up to ${l} iron per cycle from ballast spent on earlier crossings. ${s.backlog} iron awaits recovery.`;
 case 'listening':return `Reveal one useful clue for each route before sending a party. ${l>=3?'Readings are free.':'Each reading costs 1 lore.'}`;
 case 'guest':return `Once every fourth cycle, answer an ally’s request for supplies. They offer ${2+l} goods in return.`;
 case 'graft':return `The cutting from Honeydark grows ${l} food each cycle.`;
 case 'tide':return `The waders send ${l} food every even cycle as long as your alliance holds.`
 }
}
const hostDeals={reed:['iron','food','New hooks for the nets'],scale:['food','lore','Barley under the awnings'],kiln:['food','iron','Flour for the night shift'],veil:['lore','food','The first harvest']};
function actions(id){
 if(!row(id))return '';
 if(worker(id))return button(ic('shift',18)+(rate(id)?'Release shift':'Assign shift'),'shift:'+id,'barBtn');
 if(id==='granary')return button('Store grain · '+s.reserve+' / 3','grain','barBtn',s.reserve>=3||!s.food)+(s.reserve?button('Return grain to stores','ungrain','light'):'' );
 if(id==='listening')return button('Listen before a crossing','plan','barBtn');
 if(id==='guest'){
  const wait=leftTillGuest();
  return wait?`<p>Next visitor in ${wait} ${wait===1?'cycle':'cycles'}.</p>`:contacts().map(k=>{
   const [pay,take,name]=hostDeals[k]||hostDeals.reed;
   return button(`<span>${W[k].name} · ${name}<small>Give 1 ${pay} for ${2+level(id)} ${take}</small></span>`,'host:'+k,'deal',s[pay]<1)
  }).join('')||'<p>Make an ally to receive a visitor.</p>'
 }
 return ''
}
function details(id){
 const d=D[id],l=level(id),r=row(id);
 return `<div class="detail">
 <div class="between">${button(ic('back',15)+(tab==='build'?'Construction':'Districts'),'unfocus','back')}
 ${l<5?button(ic('eye',15)+'Preview changes','preview','back gold'):''}</div>
 <div class="artBay">${spr(id,'large')}</div>
 ${tag(l?`${r.side} wing &nbsp;·&nbsp; Level ${l} &nbsp;·&nbsp; ${num(l*2000)} Akhu`:d.stage)}
 <h2>${d.name}</h2><p>${d.description}</p>
 <div class="function"><b>${ic(typeIcon(id),19)} ${l?activity(id):'District effect'}</b><p>${effect(id,l||1)}</p>${actions(id)}</div>
 </div>`
}
function buildControls(id){
 const d=D[id],l=level(id),r=row(id),c=cost(id),west=height('west'),east=height('east'),wing=r?r.side:side;
 const diff=west-east+(wing==='west'?1:-1),required=Math.max(0,Math.abs(diff)-Number(has('Hinge dies')));
 return `<div class="buildControls"> ${lock(id)?`<div class="lockText">${ic('lock',18)}${lock(id)}</div>`:l===5?tag('Highest level'):`
 ${!l?`<div class="wingPick">${['west','east'].map(a=>button(a+' · '+countSide(a)+'/6','side:'+a,'pick '+(side===a?'chosen':''),countSide(a)===6)).join('')}</div>`:`<p><b>Level ${l+1}</b> · +2,000 Akhu${effect(id,l+1)!==effect(id,l)?'<br>'+effect(id,l+1):''}</p>`}
 <div class="between costs">${tag('Cost')}${strip(c,true)}</div>
 ${button(ic('build',18)+(l?'Expand to level '+(l+1):'Build on the '+wing),'build:'+id,'primary block',!canBuild(id,side))}
 <p class="hint">${!cover(c)?'Need '+goods.filter(k=>s[k]<c[k]).map(k=>`${c[k]-s[k]} more ${k}`).join(' and ')+'. ':''}After construction, ${required?`each crossing needs ${required} iron in ballast.`:'both wings will balance.'}</p>`}
 </div>`
}
function objectives(){
 const v=Object.keys(s.visits).length;
 return [
 ['The first crossing',v>=1,'Complete an expedition and return to Lif Khuf.'],
 ['A second street',rank()>=6,'Grow the city to 12,000 Akhu.'],
 ['The keepers',!!level('archive')&&!!level('infirmary'),'Build both the Archive and the Infirmary.'],
 ['Something carried home',s.tokens.length>0,'Learn a skill or secure a lasting gift.'],
 ['A city of two worlds',v>=3&&rank()>=12,'Visit three worlds and settle 24,000 Akhu.'],
 ['Across the six',v===6,'Complete a crossing to every destination.'],
 ['The high terraces',rank()>=50,'Raise the Weighhouse to 100,000 Akhu.']
 ]
}
function journal(){
 return `${tag('Crossings & records')}<div class="journalTabs">${['journeys','gifts','goals'].map(k=>button(k,'journal:'+k,logTab===k?'chosen':'')).join('')}</div>
 ${logTab==='goals'?objectives().map(([n,b,d])=>`<div class="listEntry"><b>${ic(b?'check':'flag',16)}${n}</b><p>${d}</p></div>`).join(''):
 logTab==='gifts'?s.tokens.map(n=>`<div class="listEntry"><b>${ic('lore',16)}${n}</b><p>${prizes[n]}</p></div>`).join('')||'<p>Some choices bring back knowledge that changes life in the city.</p>':
 `<div class="contacts">${routes.map(k=>`<div class="between"><span>${W[k].name}</span><small>${memory[s.mem[k]]||(s.visits[k]?'Visited':'Unvisited')}</small></div>`).join('')}</div>`+
 (s.log.map((a,i)=>button(`${tag((a.id?W[a.id].name:'Lif Khuf')+' · '+a.cycle)}<strong>${a.title}</strong>`,'record:'+i,'historyItem')).join('')||'<p>The next return will be recorded here.</p>')}`
}
function panel(){
 const goal=objectives().find(o=>!o[1]);
 return `<aside class="panel homePanel">
 <div class="targetBar">${button(ic('flag',17)+el(goal?goal[0]:'The high terraces')+ic('next',16),'goals','goal',false,goal?goal[2]:'All goals achieved')}</div>
 <div class="tabs">${[['districts','Districts'],['build','Build'],['log','Journal']].map(([k,l])=>button(l,'tab:'+k,k===tab?'chosen':'')).join('')}</div>
 <div class="scroll pane">${focusId?details(focusId):tab==='districts'?cityList():tab==='build'?buildList():journal()}</div>
 ${focusId?buildControls(focusId):`<div class="controls">
 ${button(`${ic('balance',19)}<span>${height('west')} W <i>·</i> ${height('east')} E</span><strong>${ballast()?ballast()+' iron per crossing':'In balance'}</strong>`,'supply','balance '+(ballast()?'warning':''))}
 ${button(ic('cycle',18)+'End cycle','end','barBtn block')}
 ${button(signet(22)+'Plan a crossing'+ic('next',19),'plan','primary block')}
 </div>`}</aside>`
}

