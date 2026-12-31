
const box=$('#modal'),root=$('#root');
function popup(body,cl=''){
 box.className=cl;
 box.innerHTML=`<div class="paper">${mini('close','close','Close','close')}${body}</div>`;
 paintImages(box);
 if(!box.open)box.showModal();
 box.scrollTop=0
}
function hide(){
 if(box.open)box.close();box.innerHTML=''
}
function question(head,desc,next,ok){
 popup(`${tag('Into the Void')}<h2>${head}</h2><p>${desc}</p><div class="between prompt">${button('Cancel','close','barBtn')}${button(ok,next,'primary')}</div>`)
}
function guide(){
 popup(`${tag('Field manual')}<h2>Life on the Stair</h2>
 <p class="prose">The Akhu have built a city around the Grand Void. Every crossing takes one cycle. What you bring home decides how the next street is built.</p>
 <div class="how">
 <h3>${ic('city',21)} Keep the street fed</h3><p>Your first three shifts work the Glasshouse, Orchard and Foundry. Tap the shift symbol to move one to the Watch for a stronger party. The numbers at the top show the next cycle’s yield after food costs.</p>
 <h3>${ic('build',21)} Build on either wing</h3><p>Choose Build or select a district on the painting. Each new level brings 2,000 Akhu. An extra level on one side costs 1 iron in ballast every time the gate opens. Keep the two wings level to cross cheaply.</p>
 <h3>${ic('storm',21)} Prepare for storms</h3><p>The city eats 1 food per three levels, rounded up. Every fourth cycle takes 3 more food. The Granary can set that grain aside. Shortages cost iron. At zero food, open the seed reserve to recover.</p>
 <h3>${ic('void',21)} Send two delegates</h3><p>Plan a crossing, choose a world, then pick two masks. You can skip the gate sequence. Inspect the marked details before acting. Roles unlock choices, while insufficient force can lead to injury. The first delegate takes the first wound. Injuries last two cycles.</p>
 <h3>${ic('book',21)} Remember the way</h3><p>Return to the same people to see how they remember you. The Journal records your route, gifts and seven city goals. Bring a living graft or earn the waders’ trust to open new construction.</p>
 <h3>${ic('eye',21)} Explore other city stages</h3><p>Each city view is a playable example. My city keeps your own progress. The Workshop holds the original building kit, lift and crossing studies.</p></div>
 ${button('Understood','close','primary block')}`,'explain')
}
function supplies(){
 const p=prod(),d=height('west')-height('east');
 popup(`${tag('Lif Khuf &nbsp; / &nbsp; Cycle '+pad(s.cycle))}<h2>The city ledger</h2>
 <div class="report">${goods.map(k=>`<div class="between"><b>${ic(k,20)} ${k[0].toUpperCase()+k.slice(1)}</b><span>${s[k]} stored &nbsp; ${el(sign(p[k])+' next cycle',p[k]<0?'bad':'good')}</span></div>`).join('')}</div>
 <h3>Provisions</h3><p>The Akhu produce ${p.food+hunger()} food. Regular demand is ${upkeep()}. ${storm()?'The storm adds '+Math.max(0,3-s.reserve)+' after reserves.':'The next storm arrives in '+(4-s.cycle%4)+' cycles.'} ${s.reserve} food is protected from the storm.</p>
 <h3>Weight of the Stair</h3><p>${height('west')} levels west and ${height('east')} east. ${d?'The '+(d>0?'west':'east')+' wing is heavier.':'The two wings are level.'} ${has('Hinge dies')?'The Hinge dies offset one level. ':''}Each crossing needs ${ballast()} iron and 1 food.</p>
 <h3>Population & shifts</h3><p>${num(heads())} Akhu live in ${s.rows.length} districts. ${staffed()} of ${shifts()} available shifts are on duty. Every second level adds a shift until all seven crews are available.</p>
 ${button('Close ledger','close','barBtn block')}`)
}
function settings(){
 popup(`${tag('Into the Void')}<h2>Game options</h2>
 <div class="report"><div class="between"><b>Current city</b><span>${dates[sandbox]}</span></div><div class="between"><b>Progress</b><span>${sandbox?'Sample · this session':persistent?'Saved on this device':'This session only'}</span></div></div>
 <p>My city saves automatically when your browser allows local storage. All four sample cities are independent and reset when this file reloads.</p>
 ${button(ic(motionOff?'play':'pause',17)+(motionOff?'Enable idle motion':'Pause idle motion'),'idle','barBtn block')}
 ${button(ic('expand',17)+(document.fullscreenElement?'Leave fullscreen':'Enter fullscreen'),'full','barBtn block',!document.fullscreenEnabled)}
 ${button(ic('reset',17)+(sandbox?'Restore this sample':'Start a new city'),'restart','light block')}
 `)
}
function logRecord(a){
 popup(`${tag((a.id?W[a.id].name:'Lif Khuf')+' &nbsp; / &nbsp; Cycle '+a.cycle)}<h2>${a.title}</h2>${a.id?artImg('near',a.id,'returnArt'):''}<p>${a.text}</p>
 ${a.party?`<h3>${a.party.map(i=>partyList[i][0]).join(' & ')}</h3><p>${a.path.join(' &nbsp; › &nbsp; ')||'The party withdrew.'}</p>`:''}
 ${a.haul?`${tag('Carried home')}${strip(a.haul)}<p class="gold">${[a.haul.fresh&&a.haul.token,memory[a.mem],a.haul.hurt?a.haul.hurt+' injured':''].filter(Boolean).join(' · ')}</p>`:''}
 ${a.changes?strip(a.changes):''}${a.evidence?.length?`<h3>Observations</h3>${a.evidence.map(t=>`<p>${t}</p>`).join('')}`:''}`)
}
function workshop(){
 popup(`<div class="mount"><b>${ic('workshop',20)} Art workshop</b>${button('Back to game','close','barBtn')}</div><iframe title="Building blocks, lift and Grand Void study" id="work"></iframe>`,'workshop');
 const frame=$('#work');
 frame.srcdoc=JSON.parse($('#legacy').textContent).replace(/@@asset:([a-z0-9-]+)@@/g,(_,k)=>art[k].src);
}
function enlarge(preview=false){
 let f=page==='city'?$('#city'):$('[data-scene]');
 if(!f)return;
 const caption=preview?`<div class="compareBar"><div>${tag(side+' wing · Level '+(level(focusId)+1))}<strong>${D[focusId].name}</strong></div>
 <div class="switchView"><button data-proposal="0">Before <span>${num(heads())}</span></button><button data-proposal="1">After <span>${num(heads()+2000)}</span></button></div></div>`:'';
 popup(`<div class="magnified ${preview?'proposal':''}">${caption}<div class="loupe"><canvas width="${f.width}" height="${f.height}"></canvas></div><div class="lensbar">${mini('minus','smaller','Zoom out')}${button('Fit to screen','fit','light')}${mini('plus','larger','Zoom in')}</div></div>`,'magnifier');
 const screen=$('.loupe canvas').getContext('2d');
 if(preview){
  // Both plates use the same moment of the city simulation. Only the proposed row differs.
  const rows=clone(s.rows),r=rows.find(v=>v.id===focusId);
  if(r)r.level++;
  else rows.push({id:focusId,side,level:1,staffed:worker(focusId)&&staffed()<shifts()});
  const proposed=canvas(f.width,f.height);
  window.paintCity(proposed.getContext('2d'),art,rows,lastTime);
  const buttons=$$('[data-proposal]');
  function show(i){
   screen.drawImage(i?proposed:f,0,0);
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  }
  buttons.forEach((b,j)=>b.onclick=()=>show(j));show(1)
 }else screen.drawImage(f,0,0);
 zoom=1;zoomView(1);
 const area=$('.loupe');
 let anchor;
 area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);anchor=[area.scrollLeft+e.clientX,area.scrollTop+e.clientY]};
 area.onpointermove=e=>{if(anchor){area.scrollLeft=anchor[0]-e.clientX;area.scrollTop=anchor[1]-e.clientY}};
 area.onpointerup=area.onpointercancel=()=>anchor=null;
 area.ondblclick=()=>zoomView(zoom===1?2:1)
}
function zoomView(v){
 const a=$('.loupe'),c=$('.loupe canvas'),width=a.clientWidth,height=a.clientHeight;
 let xpos=(a.scrollLeft+width/2)/a.scrollWidth,ypos=(a.scrollTop+height/2)/a.scrollHeight;
 zoom=Math.max(1,Math.min(v,4));
 c.style.width=Math.floor(zoom*Math.min(width,height*c.width/c.height))+'px';
 a.scrollLeft=xpos*a.scrollWidth-width/2;a.scrollTop=ypos*a.scrollHeight-height/2
}
function draw(reset=false){
 const scroll=$('.pane')?.scrollTop||0;
 $('#bar').innerHTML=drawHeader();
 root.className='page '+page;
 root.innerHTML=page==='city'?board()+panel():page==='plan'?plan():field();
 paintImages(root);cityRender();
 if(!reset&&$('.pane'))$('.pane').scrollTop=scroll;
 if(reset){window.scrollTo(0,0);if($('.pane'))$('.pane').scrollTop=0}
}
function selectId(id){
 focusId=id;side=row(id)?.side||availableSide();draw(true);
 if(matchMedia('(max-width: 860px)').matches) $('.homePanel').scrollIntoView({block:'start'})
}
function change(action){
 $('#notice').hidden=true;
 const [a,k]=action.split(':'),j=Number(k);
 if(cinema){
  if(a==='skip')filmEnd();else if(a==='toggle')filmToggle();
  return
 }
 let reset=false;
 switch(a){
 case 'close':hide();return;
 case 'guide':guide();return;
 case 'supply':supplies();return;
 case 'menu':settings();return;
 case 'idle':motionOff=!motionOff;settings();return;
 case 'full':hide();(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>snack('Fullscreen unavailable here.'));return;
 case 'restart':question(sandbox?'Restore this sample?':'Start over?',sandbox?'Changes to this sample will be lost. My city is safe.':'This replaces My city and its journal on this device.','reset','Start over');return;
 case 'reset':hide();s=seed(sandbox||1);page='city';tab='districts';focusId='';save();reset=true;break;
 case 'workshop':workshop();return;
 case 'enlarge':enlarge();return;
 case 'preview':if(page==='city'&&focusId&&level(focusId)<5)enlarge(true);return;
 case 'fit':case 'smaller':case 'larger':zoomView(a==='fit'?1:zoom+(a==='smaller'?-.5:.5));return;
 case 'age':
  if(j===sandbox)return;
  switchTo(j);tab='districts';focusId='';reset=true;
  snack(j?dates[j]+' · Playable sample. My city is safe.':'Resumed My city.');break;
 case 'pins':pins=!pins;break;
 case 'tab':tab=k;focusId='';reset=true;break;
 case 'record':logRecord(s.log[j]);return;
 case 'goals':tab='log';focusId='';logTab='goals';reset=true;break;
 case 'journal':logTab=k;reset=true;break;
 case 'inspect':selectId(k);return;
 case 'unfocus':focusId='';reset=true;break;
 case 'side':side=k;break;
 case 'offer':hide();tab='build';selectId(k);return;
 case 'build':{
  if(!build(k,side))return;
  const name=D[k].name;
  snack(`${name} ${level(k)===1?'founded':'expanded'} · +2,000 Akhu`);focusId='';tab='districts';reset=true;break
 }
 case 'shift':
  if(!toggle(k)){
   popup(`${tag('Work shifts')}<h2>Move a crew</h2><p>Choose which district will send its shift to the ${D[k].name}.</p>${s.rows.filter(r=>r.staffed).map(r=>button(`${D[r.id].name} · ${activity(r.id)}`,'move:'+r.id+','+k,'barBtn block')).join('')}`);return
  }
  snack(`${D[k].name} · ${activity(k)}`);break;
 case 'move':{
  const [src,dest]=k.split(',');hide();
  if(rate(src)&&!rate(dest)){toggle(src);toggle(dest);snack(`Crew moved to the ${D[dest].name}.`)}break
 }
 case 'grain':case 'ungrain':storeGrain(a==='grain');break;
 case 'host':host(k);snack('The court received a visitor. See your journal.');break;
 case 'relief':relief();break;
 case 'end':{
  const q=advance();snack(`Cycle ${s.cycle} &nbsp; ${strip(q.changes)}`);break
 }
 case 'plan':focusId='';page='plan';reset=true;break;
 case 'home':page='city';reset=true;break;
 case 'route':s.route=k;save();reset=true;break;
 case 'listen':listen();break;
 case 'crew':
  if(s.rest[j])return;
  s.crew=s.crew.includes(j)?s.crew.filter(i=>i!==j):[...s.crew.slice(-1),j];save();break;
 case 'swap':s.crew.reverse();save();break;
 case 'depart':if(depart()){filmStart()}return;
 case 'clue':{
  const obs=evidence()[j];if(!obs)return;
  if(!s.step.clues.includes(j)){s.step.clues.push(j);s.step.seen.push(obs.reading);save()}
  break
 }
 case 'choose':choose(j);reset=true;break;
 case 'retreat':question('Leave this world?','The delegates return with empty packs. Passage costs and one cycle are spent.','withdraw','Withdraw');return;
 case 'retry':question('Try another path?','Restart this encounter with the same party. Only the outcome you bring home will count.','again','Replay');return;
 case 'again':{
  hide();const p=s.step;p.key=W[p.id].start(s.mem[p.id],s.visits[p.id]||0);
  Object.assign(p,{first:true,clues:[],seen:[],path:[],defense:false});save();reset=true;break
 }
 case 'return':case 'withdraw':{
  hide();const q=advance(true,a==='withdraw');if(!q)return;
  page='city';tab='districts';focusId='';draw(true);review(q);return
 }
 default:return
 }
 draw(reset)
 if(['tab','goals','journal','unfocus'].includes(a)&&matchMedia('(max-width: 860px)').matches) $('.homePanel')?.scrollIntoView({block:'start'});
}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button[data-a]');
 if(btn&&!btn.disabled)change(btn.dataset.a)
});
const mark=(id,on)=>{if(!id)return;for(const x of $$(`[data-place="${id}"],[data-rowid="${id}"]`))x.classList.toggle('hover',on)};
for(const event of ['pointerover','pointerout','focusin','focusout'])root.addEventListener(event,e=>{
 const id=e.target.closest('[data-place],[data-rowid]')?.dataset;
 if(id)mark(id.place||id.rowid,event==='pointerover'||event==='focusin')
});
box.addEventListener('click',e=>{if(e.target===box)hide()});
box.addEventListener('close',()=>{if(!box.open)box.innerHTML=''});
$('#film').addEventListener('cancel',e=>{e.preventDefault();filmEnd()});
$('#filmSeek').oninput=e=>{
 if(cinema){filmToggle(true);cinema.time=Number(e.target.value);cinema.refresh()}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cinema)filmToggle(true)});
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||box.open)return;
 if(cinema){if(e.code==='Space'){e.preventDefault();filmToggle()}return}
 if(e.key==='Escape'){
  if(focusId)change('unfocus');else if(page==='plan')change('home');else if(page==='city'&&tab!=='districts')change('tab:districts')
 }
 if(e.key==='?')guide();
 if(page==='field'&&/^[1-5]$/.test(e.key)&&node().choices?.[+e.key-1])change('choose:'+(+e.key-1))
});
function idle(now){
 if(!document.hidden&&!cinema&&!box.open&&!motionOff&&cityC&&now-lastDraw>64){
   lastDraw=now;lastTime=now/1000;window.paintCity(cityC,art,s.rows,lastTime)
 }
 requestAnimationFrame(idle)
}
async function start(){
 await preload();page=s.step?'field':'city';
 draw(true);requestAnimationFrame(idle);$('#boot').remove();
 if(!persistent)snack('Progress is held in this tab only.');
}
start().catch(e=>{console.error(e);$('#boot').textContent='The illustrated assets could not load. Open the complete HTML file in a current browser.'})

