const el=x=>document.getElementById(x);
const icons={globe:'M2 12H22M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M12 2Q3 12 12 22Q21 12 12 2',bag:'M4 20V4Q4 2 7 2H20V18H6Q2 20 6 22H20M8 3V18M12 7H17M12 10H16',play:'M6 3L20 12L6 21Z',pause:'M6 4H9V20H6ZM15 4H18V20H15Z',png:'M12 3V16M7 11L12 16L17 11M4 16V21H20V16',mix:'M3 6H5C12 6 12 18 18 18H21M17 14L21 18L17 22M3 18H5Q8 18 10 15M14 9Q16 6 19 6H21M17 2L21 6L17 10',up:'M5 9L12 16L19 9',city:'M2 20H22M4 20V10H8V20M8 20V5H12V2M12 5H16V20M16 20V13H20V20M12 9V12',wild:'M2 21H22L15 10L11 15L7 9Z M15 3L16 6L19 7L16 8L15 11L14 8L11 7L14 6Z',ruin:'M3 21H21M5 19H19M7 17V9M12 17V9M17 17V9M4 7H20L12 2Z',forth:'M4 12H20M14 6L20 12L14 18',back:'M20 12H4M10 6L4 12L10 18',seed:'M9 3L6 21M18 3L15 21M3 8H22M2 16H21',help:'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M9 9A3 3 0 1 1 13 12Q12 12 12 15M12 18V17',grid:'M2 3H10V10H2ZM14 3H22V10H14ZM2 14H10V21H2ZM14 14H22V21H14Z',lens:'M9 3A7 7 0 1 0 9 17A7 7 0 1 0 9 3M14 15L21 22M6 10H12M9 7V13',edit:'M3 5H7M12 5H21M3 12H12M17 12H21M3 19H8M13 19H21M8 3H11V7H8ZM13 10H16V14H13ZM9 17H12V21H9Z',tick:'M3 12L9 18L21 6',reset:'M4 4V10H10M4 10Q7 1 15 4A8 8 0 1 1 5 17'};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
const field=el('field'),pen=field.getContext('2d',{alpha:false}),imgs=ART_IMAGES.map(src=>{let im=new Image();im.src=src;return im});
const keyName='weighhouse.landfall.exp.3';
let s={...preset(0),seed:2578,kind:'city'},mode='world',site=0,step='',comparing=false,rendered=[],tm=1.5,st=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,entries=[],memory=true,loaded=false;
const pads=seed=>String(seed).padStart(5,'0');
const key=(x)=>[x.seed,x.kind,x.b,x.m,x.h,x.g,x.p].join('-');
const recordId=(i,x=s)=>key(x)+'-'+(x.kind==='city'&&!i?x.age:'all')+'-'+i;
const findEntry=(i)=>entries.find(j=>j.id===recordId(i));
const target=i=>i?minor(s):s;
const sight=(i)=>siteName(target(i));
const phase=(x)=>x.kind==='city'?eras[x.age]:x.kind==='wild'?'Wilderness':'Ruins';
const saveBook=()=>{try{localStorage.setItem(keyName,JSON.stringify(entries))}catch(e){memory=false}};
const stateValid=v=>v&&Number.isInteger(v.seed)&&v.seed>=0&&v.seed<=999999&&['city','wild','ruin'].includes(v.kind)&&['m','b','g','h','p','age'].every(k=>Number.isInteger(v[k])&&v[k]>=0&&v[k]<(k==='p'?6:4));
const safe=str=>String(str??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]));
try{entries=(JSON.parse(localStorage.getItem(keyName))||[]).filter(j=>stateValid(j.s)&&[0,1].includes(j.site)&&j.out?.title&&j.id===recordId(j.site,j.s))}catch(e){memory=false}
function newMap(x){
 s={...x};mode='world';step='';site=0;comparing=false;hideMenu();
 rendered=s.kind==='city'?eras.map((_,age)=>prepare({...s,age},imgs)):[prepare(s,imgs)];
 if(s.kind!=='city')rendered=Array(4).fill(rendered[0]);
 update();window.scrollTo(0,0)
}
function generate(kind){
 let x;do{x=roll(Math.floor(Math.random()*999999)+1,kind,s.age)}while(x.seed===s.seed||x.kind==='city'&&s.kind==='city'&&(s.m===x.m||tkeys.every(k=>s[k]===x[k])));
 newMap(x)
}
function condition(){
 const report=findEntry(s.kind==='city'?1:0)?.out;
 return report?.tone==='scar'||report?.tone==='returned'?report.tone:report?.act
}
function cardArt(){
 if(s.kind!=='city')return;
 Array.from(el('strip').children).forEach((b,j)=>{
  let cc=b.firstChild.getContext('2d');cc.save();cc.scale(.5,.5);overview(cc,rendered[j],tm,true,condition());cc.restore();
  b.setAttribute('aria-pressed',j===s.age);b.lastChild.innerHTML=eras[j]+'<i>'+rendered[j].z.units+' bays</i>'
 })
}
function changeAge(j){s.age=j;step='';comparing=false;if(mode!=='world')st=tm-1;update()}
function go(i){
 site=i;mode='site';step='';st=tm;comparing=false;update();
 if(innerWidth<971)window.scrollTo(0,0)
}
function leave(){mode='world';step='';comparing=false;site=0;update();if(innerWidth<971)window.scrollTo(0,0)}
function art(c,q,t,full=false){
 let state={...(site?minor(q.s):q.s),condition:condition()};
 if(mode==='world')overview(c,q,t,true,condition());
 else approach(c,q,state,t,full||paused?1:1-Math.pow(Math.max(0,1-(tm-st)*1.7),3),findEntry(site)?.out?.act||step)
}
function paintView(){
 if(!loaded)return;
 if(field.width!==CW*(comparing?2:1)){field.width=CW*(comparing?2:1);field.height=CH*(comparing?2:1)}
 if(comparing){
  rendered.forEach((q,j)=>{
   pen.save();pen.translate(j%2*CW,(j>>1)*CH);pen.beginPath();pen.rect(0,0,CW,CH);pen.clip();
   art(pen,q,tm,true);pen.font='bold 31px monospace';let tag=eras[j].toUpperCase(),len=Math.ceil(pen.measureText(tag).width);
   pen.fillStyle='#11131ae8';pen.fillRect(0,0,len+54,60);pen.fillStyle='#ebbc79';pen.fillRect(0,0,7,60);
   pen.fillStyle='#fff0d6';pen.fillText(tag,25,42);pen.restore()
  });
  pen.fillStyle='#111315';pen.fillRect(0,CH-4,2*CW,8);pen.fillRect(CW-4,0,8,2*CH);
 }else art(pen,rendered[s.age],tm);
 let cv=el('specimen');if(cv)portrait(cv,s,tm,true);
 if(el('portraitEdit')&&el('modal').open)portrait(el('portraitEdit'),draft,tm,false)
}
function portrait(cv,x,t,move){
 let c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);
 at(c,x.m===3?172:156,[99,104,104,113][x.m],.95,.95,()=>animal(c,x,t,move));
}
function pins(){
 let host=el('pins');host.innerHTML='';
 if(mode!=='world'||comparing)return;
 const q=rendered[s.age],{x,y,ratio}=q.site;
 let list=[[x,y-ratio*198-37]];
 if(s.kind==='city'){
  let cl=q.z.clusters,mid=.5*(cl[0].x+cl[1].x);
  list.unshift([mid,invertY(s,(cl[0].y+cl[1].y)*.5)+(s.m===1?73:-91)])
 }
 list.forEach(([a,b],j)=>{
  let m=document.createElement('button');m.className='marker'+(findEntry(j)?' done':'');m.id='pin'+j;
  m.style.left=a/CW*100+'%';m.style.top=Math.max(8,Math.min(89,b/CH*100))+'%';m.innerHTML='<b><i>'+(findEntry(j)?'✓':'AB'[j])+'</i></b>';
  m.title=(findEntry(j)?'Revisit ':'Visit ')+sight(j);m.setAttribute('aria-label',m.title);m.onclick=()=>go(j);host.append(m)
 })
}
function routeMarkup(i){
 let x=target(i),rec=findEntry(i);
 let label=rec?'Read report':x.kind==='city'?'Meet the locals':x.kind==='ruin'?'Explore the ruins':'Study the formation';
 return '<button class="route '+(!i?'action':'')+'" id="route'+i+'"><span class="badge">'+(rec?'✓':'AB'[i])+'</span><span>'+label+'<small>'+sight(i)+'</small></span><span class="end">'+ico('forth')+'</span></button>'
}
function report(){
 const city=s.kind==='city',z=rendered[s.age].z,node=el('dossier');
 const place=['Three districts rise on tidal piers.','Three districts hang beneath the basalt.','Three districts occupy separate floating shelves.','Ramps wind between three salt terraces.'][s.m];
 const noOne=s.kind==='wild'?'The survey finds no buildings or answering signals.':'The structures are silent. Nothing moves between them.';
 
 let desc=city?place+' '+observation(s):noOne+' '+observation(s);
 node.className='';
 node.innerHTML='<div class="area"><div class="row"><span class="label">01 &nbsp; Arrival</span><span class="tag">'+(city?'Inhabited':s.kind==='ruin'?'Abandoned':'Uninhabited')+'</span></div><h2>'+worldName(s)+'</h2><div class="location">'+biomes[s.m]+' <em>·</em> '+phase(s)+'</div><p class="intro">'+desc+'</p></div>'+
 (city?'<div class="area sub profile"><div class="row"><span class="label">Local species</span><button class="plain" id="edit">'+ico('edit')+'Edit anatomy</button></div><div class="speciesline"><canvas width="308" height="196" id="specimen" aria-label="Animated species portrait"></canvas><div><b>'+speciesTitle(s)+'</b><p>'+parts[1][s.m]+' · '+parts[3][s.g]+'<br>'+parts[2][s.h]+'</p></div></div><p class="summary">'+knowledge.h[s.h][s.age+1]+' '+knowledge.g[s.g][s.age+1]+'</p></div>':
 '<div class="area sub profile"><span class="label">Site of interest</span><h3 style="margin-top:9px">'+siteTitle(s)+'</h3><p class="intro">'+evidence(s)+'</p></div>')+
 '<div class="area sub dest"><span class="label">Choose a destination</span>'+routeMarkup(0)+(city?routeMarkup(1):'')+'</div>';
 if(city)el('edit').onclick=()=>editor();
 for(let i=0;i<=(city?1:0);i++){
  let b=el('route'+i);
  b.onclick=()=>go(i);b.onmouseenter=()=>el('pin'+i)?.classList.add('on');b.onmouseleave=()=>el('pin'+i)?.classList.remove('on')
 }
}
function resolve(label,r){
 if(typeof r==='string'){step=r;update();return}
 let prev=findEntry(1);
 if(step==='reconcile'&&prev){
  prev.out={...prev.out,relic:'Returned to keeper',gains:'Salvage surrendered',tone:'returned',text:prev.out.text+' You later returned it at the crossing.'}
 }
 let mark={id:recordId(site),s:{...s},site,choice:label,out:{...r}};
 entries=[mark,...entries.filter(j=>j.id!==mark.id)].slice(0,120);saveBook();update()
}
function encounter(){
 const node=el('dossier'),x=target(site),city=x.kind==='city',rec=findEntry(site),prior=findEntry(1),title=city?'First contact':'Discovery';
 const stageData=rec?rec.out:story(x,step,prior?.out);
 node.className='detail';
 node.innerHTML='<div class="area"><div class="row"><span class="label">02 &nbsp; '+title+'</span><button class="back" id="back">'+ico('back')+'Overview</button></div><h2>'+safe(stageData.title)+'</h2><div class="location">'+worldName(s)+' <em>·</em> '+(city?siteName(s):biomes[s.m])+'</div><p class="intro">'+safe(stageData.text)+'</p>'+
 (rec?'<div class="prize"><span class="label">Field report</span><h3>'+safe(rec.out.relic)+'</h3><p>'+safe(rec.out.gains)+'</p></div>':'')+'</div><div class="area dest" id="choices"></div>';
 el('back').onclick=leave;
 const choices=el('choices');
 if(!rec){
  if(city&&!step&&!prior){
   let clue=document.createElement('div');clue.className='clue';
   clue.innerHTML='<span class="label">Ilo &nbsp;·&nbsp; Reader</span><p>'+['“Look at the marks on the tray. They repeat on the keeper’s side.”','“The harness is still tight. If we start the crossing now, it could pull the courier under.”','“They’re copying us. What happens if we lower our standard?”','“Each one leaves an impression. We could make ours with the seal.”'][civicIndex(s)]+'</p>';
   node.insertBefore(clue,choices)
  }
  choices.innerHTML='<span class="label">Your response</span>';
  stageData.opts.forEach(([label,r],i)=>{
    let b=document.createElement('button');b.className='choice';b.innerHTML='<span class="gold mono">0'+(i+1)+'</span>'+safe(label)+'<span class="end">'+ico('forth')+'</span>';
    b.onclick=()=>resolve(label,r);choices.append(b)
  });
  if(step&&step!=='reconcile'){let b=document.createElement('button');b.className='plain';b.innerHTML=ico('back')+'Reconsider';b.onclick=()=>{step='';update()};choices.append(b)}
 }else{
  const other=s.kind==='city'&&!findEntry(1-site);
  choices.innerHTML='<button class="choice action" id="return">'+(other?'Visit '+sight(1-site):'Return to overview')+'<span class="end">'+ico('forth')+'</span></button><button class="choice" id="elsewhere">'+ico('globe')+'Travel to a new world</button><button class="plain" id="replay">'+ico('reset')+'Replay this landing</button>';
  el('return').onclick=()=>other?go(1-site):leave();
  el('elsewhere').onclick=()=>generate('any');
  el('replay').onclick=()=>{
   modal('Replay this landing','<p>Replace this world’s reports across all four eras and make the choices again. Other worlds will keep their records.</p><div class="row" style="margin-top:20px"><button id="cancel">Keep reports</button><button id="confirm" class="action">Replay landing</button></div>');
   el('cancel').onclick=closeModal;el('confirm').onclick=()=>{entries=entries.filter(j=>key(j.s)!==key(s));saveBook();closeModal();leave()}
  }
 }
}
function update(){
 if(!loaded)return;
 let timeline=s.kind==='city'&&(mode==='world'||!site);
 if(!timeline)comparing=false;
 field.classList.toggle('compare',comparing);
 field.setAttribute('aria-label',worldName(s)+' · '+(mode==='world'?'Arrival':siteName(target(site)))+' · '+(comparing?'All four eras':phase(s)));
 el('eras').hidden=!timeline;
 el('under').hidden=timeline;
 el('compare').innerHTML=ico(comparing?'lens':'grid')+(comparing?'Single era':'Compare eras');
 el('compare').setAttribute('aria-pressed',comparing);
 if(timeline)cardArt();
 else{
  let x=target(site);
  el('under').innerHTML=ico(x.kind)+'<div><div class="label">'+(mode==='site'?'Discovery site':'Landing zone')+'</div><p>'+(mode==='site'?siteName(x)+' · '+(s.kind==='city'?'Within reach of the settlement':'No local contact detected'):'No active settlement to compare. Follow the marker to examine the site.')+'</p></div>'
 }
 el('seedLabel').innerHTML=ico('seed')+'Seed '+pads(s.seed);
 el('footText').textContent=s.kind==='city'?footings[s.m]+' · '+rendered[s.age].z.units+' bays':worldName(s)+' · '+biomes[s.m];
 el('journal').innerHTML=ico('bag')+'<span class="optional">Journal'+(entries.length?' ('+entries.length+')':'')+'</span>';
 pins();if(mode==='world')report();else encounter();paintView()
}
let draft;
function modal(title,html){
 hideMenu();el('modal').classList.toggle('workshop',title==='Species workshop');el('modalName').textContent=title;el('inside').innerHTML=html;el('modal').showModal();el('inside').scrollTop=0;el('modal').scrollTop=0
}
function closeModal(){el('modal').close();el('inside').innerHTML=''}
el('close').onclick=closeModal;el('modal').onclick=e=>{if(e.target===el('modal')&&e.target.getBoundingClientRect){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}};
function journal(){
 modal('Expedition journal','<p class="journal">'+(entries.length?'Reopen a report to revisit the seed, anatomy and era you explored.':'Your first completed encounter or discovery will be recorded here.')+'</p><div id="book"></div><p class="note">'+(memory?'The last 120 reports are stored in this browser.':'Reports will last for this session only.')+' These rewards belong to the expedition prototype and leave your colony save unchanged.</p>');
 entries.forEach(j=>{
  let b=document.createElement('button');b.className='log';
  b.innerHTML='<span><strong>'+worldName(j.s)+' · '+safe(j.out.title)+'</strong><small>'+siteName(j.site?minor(j.s):j.s)+' · '+phase(j.s)+'</small></span><span class="gain">'+safe(j.out.gains)+'</span>';
  b.onclick=()=>{closeModal();newMap(j.s);go(j.site)};el('book').append(b)
 })
}
function editor(seedOnly=false){
 draft={...s};
 const root=el('inside');
 modal(seedOnly?'World seed':'Species workshop',seedOnly?'<p>Rebuild a destination from its seed. Generate the original mix of traits or keep the current anatomy.</p>':'<p>Keep this world’s seed and era. Watch the settlement rebuild as you change the inhabitants.</p><div id="samples"></div><canvas width="480" height="270" id="draft"></canvas>');
 let choices=document.createElement('div');choices.id='edits';root.append(choices);
 function select(label,arr,j,f){
  let l=document.createElement('label'),q=document.createElement('select');l.className='edit';l.textContent=label;l.append(q);choices.append(l);
  arr.forEach((v,k)=>q.add(new Option(v,String(k))));q.value=String(j);q.onchange=()=>f(+q.value);q.setAttribute('aria-label',label);return q
 }
 if(seedOnly){
  choices.innerHTML='<label class="edit">Seed<input id="seedNum" type="number" value="'+draft.seed+'" min="0" max="999999" step="1" required></label>';
  select('Destination',['Settlement','Ancient ruins','Wilderness'],['city','ruin','wild'].indexOf(s.kind),i=>draft.kind=['city','ruin','wild'][i]);
  select('Inhabitants or terrain',['Generate from seed','Keep current traits'],1,i=>draft.keep=i);
  select('Era for settlements',eras,s.age,i=>draft.age=i);
  draft.keep=1;
  let b=document.createElement('button');b.className='action';b.textContent='Load world';root.append(b);
  b.onclick=()=>{if(!el('seedNum').reportValidity())return;draft.seed=+el('seedNum').value;if(!draft.keep)draft=roll(draft.seed,draft.kind,draft.age);delete draft.keep;closeModal();newMap(draft)};
  el('seedNum').onkeydown=e=>{if(e.key==='Enter')b.click()};el('seedNum').select();return
 }
 const presets=species.map((name,i)=>{
  let b=document.createElement('button');b.className='sample';b.innerHTML='<canvas width="308" height="196"></canvas>'+name;portrait(b.firstChild,preset(i),.32,false);
  b.onclick=()=>{Object.assign(draft,preset(i,s.age));refresh()};el('samples').append(b);return b
 });
 const ctrls=[...tkeys,'p'].map((k,i)=>select([...traits,'Pigment'][i],i===4?themes.map(p=>p.name):parts[i],draft[k],v=>{draft[k]=v;refresh()}));
 let rollBtn=document.createElement('button');rollBtn.style.alignSelf='end';rollBtn.className='plain';rollBtn.innerHTML=ico('mix')+'Shuffle traits';rollBtn.onclick=()=>{tkeys.forEach(k=>draft[k]=Math.floor(Math.random()*4));draft.p=Math.floor(Math.random()*6);refresh()};choices.append(rollBtn);
 const preview=document.createElement('div');preview.className='preview';preview.innerHTML='<div id="actorBar"><canvas id="portraitEdit" width="308" height="196"></canvas><div><h3 id="creature"></h3><span class="small" id="identity"></span></div></div><p class="note" id="science"></p><div class="row" style="margin-top:15px"><button id="cancel">Cancel</button><button id="apply" class="action">Use this species</button></div>';root.append(preview);
 el('cancel').onclick=closeModal;el('apply').onclick=()=>{closeModal();newMap(draft)};
 let left=document.createElement('div');left.className='editLeft';
 let right=document.createElement('div');right.className='editRight';
 left.append(el('samples'),el('draft'),el('actorBar'));right.append(choices,preview);root.append(left,right);
 function refresh(){
  let ctx=el('draft').getContext('2d');ctx.save();ctx.scale(.5,.5);overview(ctx,longView(draft,imgs),tm);ctx.restore();
  [...tkeys,'p'].forEach((k,i)=>ctrls[i].value=String(draft[k]));
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',isPure(draft)&&draft.m===i));
  portrait(el('portraitEdit'),draft,tm,false);
  el('creature').textContent=speciesTitle(draft);
  el('identity').textContent=biomes[draft.m]+' · '+eras[draft.age];
  el('science').textContent=['m','b','h','g'].map(k=>knowledge[k][draft[k]][draft.age+1]).join(' ')
 }
 refresh()
}
const hideMenu=()=>{el('menu').hidden=true;el('menuBtn').setAttribute('aria-expanded','false')};
function menu(){if(!el('menu').hidden){hideMenu();return}el('menu').hidden=false;el('menuBtn').setAttribute('aria-expanded','true')}
el('menu').innerHTML='<span class="label">New destination</span>';
for(let [n,v] of [['any','Surprise me'],['city','Inhabited settlement'],['ruin','Ancient ruins'],['wild','Wilderness']]){
 let b=document.createElement('button');b.innerHTML=ico(n==='any'?'globe':n)+v;b.onclick=()=>generate(n);el('menu').append(b)
}
el('menuBtn').innerHTML=ico('up');el('menuBtn').onclick=menu;
document.addEventListener('click',e=>{if(!e.target.closest('#menuBtn')&&!e.target.closest('#menu'))hideMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el('modal').open){if(!el('menu').hidden)hideMenu();else if(comparing){comparing=false;update()}else if(mode==='site')leave()}});
el('seedLabel').onclick=()=>editor(true);el('journal').onclick=journal;
el('newSpecies').innerHTML=ico('mix')+'New species';el('newSpecies').onclick=()=>generate('city');
el('how').innerHTML=ico('help')+'Field guide';el('how').onclick=()=>{
 modal('Field guide','<p><span class="label">01 &nbsp; Arrival</span>New species creates inhabitants and a settlement in the selected era. Use the arrow beside it to visit ancient ruins or wilderness without a living settlement. New world chooses at random.</p><p style="margin-top:16px"><span class="label">Settlement history</span>All four eras share a founding plan. Pick an era, or compare the four together and tap a scene to enlarge it. These are alternate visits, so you can meet the keeper in each age.</p><p style="margin-top:16px"><span class="label">Species workshop</span>Edit anatomy to try different combinations. Movement determines the habitat and routes, body shape sets the entrances, sensory organs shape the signals and grips set the controls.</p><p style="margin-top:16px"><span class="label">02 &nbsp; Fieldwork</span>Tap a marker to send the delegation. You can return to the overview until you commit to an outcome. On inhabited worlds the second site can change the keeper’s response across all unvisited eras. Replay clears this landing’s reports.</p><p style="margin-top:16px"><span class="label">Sketchbook</span>Save PNG exports the current artwork without the interface. The journal stores expedition outcomes locally, separate from the colony game.</p>')
};
el('reroll').innerHTML=ico('globe')+'New world';el('reroll').onclick=()=>generate('any');
el('png').innerHTML=ico('png');el('png').onclick=()=>{
 if(!loaded)return;
 let out=stage(1920,1080),c=out.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(field,0,0,out.width,out.height);
 let name=['Weighhouse',worldName(s),s.seed,comparing?'Four-eras':phase(s),mode==='world'?'Arrival':siteName(target(site))].join('-').replaceAll(' ','-');
 out.toBlob(blob=>{if(!blob)return;let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)})
};
function pauseLabel(){
 let b=el('pause');b.title=paused?'Play animation':'Pause animation';b.setAttribute('aria-label',b.title);b.innerHTML=ico(paused?'play':'pause')
}
el('pause').onclick=()=>{paused=!paused;pauseLabel();paintView()};
el('compare').onclick=()=>{comparing=!comparing;update()};
field.onclick=e=>{if(!comparing)return;let r=field.getBoundingClientRect();changeAge((e.clientX-r.left>r.width/2?1:0)+(e.clientY-r.top>r.height/2?2:0))};
eras.forEach((name,j)=>{
 let b=document.createElement('button');b.className='card';b.innerHTML='<canvas aria-hidden="true" width="480" height="270"></canvas><span></span>';b.onclick=()=>changeAge(j);b.setAttribute('aria-label',name);el('strip').appendChild(b)
});
let last=0;
function tick(now){
 if(!document.hidden&&!paused&&now-last>=(comparing?87:49)){
  tm+=Math.min(.125,(now-last)/1000);last=now;paintView()
 }else if(paused||document.hidden)last=now;
 requestAnimationFrame(tick)
}
pauseLabel();el('dossier').innerHTML='<div class="area label">Preparing the crossing…</div>';
Promise.all(imgs.map(im=>im.decode())).then(()=>{loaded=true;newMap(s);requestAnimationFrame(tick)}).catch(e=>{el('dossier').innerHTML='<div class="area"><h3>Unable to load artwork</h3><p>Open the complete file in a browser with JavaScript enabled.</p></div>';console.error(e)});
