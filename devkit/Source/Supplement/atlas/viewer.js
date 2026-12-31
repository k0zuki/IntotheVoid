
const $=id=>document.getElementById(id);
let w,s,page=0,job,spot='',explain=false;
const glyphs={
 eye:'M2 12Q12 -2 22 12Q12 26 2 12 M9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12',
 replay:'M4 10A8.4 8.4 0 1 1 5 17 M4 3V10H11',
 right:'M3 12H21M15 5L22 12L15 19', lens:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L22 22 M7 10H13 M10 7V13',
 shuffle:'M2 6H5C11 6 13 18 19 18H22M18 14L22 18L18 22M2 18H5Q7 18 9 15M14 9Q16 6 19 6H22M18 2L22 6L18 10',
 code:'M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21',
 star:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z'
};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path d="${glyphs[n]}" /></svg>`;
const names={nursery:'The nursery',fish:'Winter catch',bank:'Shore witness',works:'Local works'};
function reset(seed,site=null,guest=null){
 w=generate(seed);
 if(site!==null){w.site=site;w.shore=shores[site];w.name=w.shore.name}
 job=guest||roles[w.preferred];s=start(w);page=0;spot='';paint()
}
function shadow(x,y,k){
 return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="2" rx="91" ry="9" fill="#121b21" opacity=".53"/>`+
 Array.from({length:15},(_,j)=>{
  let wid=(130-j*4)*(.33+hash(w.seed,'wave'+j)%60/100);
  return `<path d="M${-wid*.5+Math.sin(j)*18} ${j*1.6}h${wid}" stroke="${j%3?'#1a2129':'#fbe3ad'}" opacity="${.5-j*.023}" stroke-width="${j%3?2.3:1.2}"/>`
 }).join('')+'</g>'
}
function drawBoat(id,drift,body){
 if(['hidden','lost'].includes(drift))return '';
 let x=(id==='nursery'?w.nursery:w.net)*10,side=Math.sign(x-500),y=side<0?459:481;
 const near=drift==='moored',adrift=drift==='adrift',shelter=drift==='sheltered';
 if(adrift){y=365;x=side<0?201:868}
 if(shelter){y=476;x=side<0?170:830}
 const k=adrift?.46:shelter?.81:1;
 const cable=near?`M500 498Q${(x+500)/2-side*22} ${y+34} ${x-side*64} ${y-8}`:'';
 const rope=cable?`<path d="${cable}" fill="none" stroke="#1b191c" stroke-width="5"/><path d="${cable}" fill="none" stroke="#dbc594" stroke-width="2" stroke-dasharray="3 1"/>`:'';
 return `${shadow(x,y,k)}${rope}<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
}
function boom(){
 if(!w.boom)return '';
 const left=(w.boom===1)===w.nurseryLeft;
 return `<g transform="translate(${left?0:1000} 0) scale(${left?1:-1} 1)" stroke-linejoin="round"><path d="M6 433Q93 539 240 527" fill="none" stroke="#1e1a16" stroke-width="6"/><path d="M6 433Q93 539 240 527" fill="none" stroke="#cab791" stroke-width="2"/>`+Array.from({length:10},(_,i)=>{
 const t=i/9,x=6*(1-t)**2+186*t*(1-t)+240*t*t,y=433*(1-t)**2+1078*t*(1-t)+527*t*t;
 return `<g transform="translate(${x} ${y}) rotate(${48-57*t})"><rect rx="4" x="-10" y="-6" width="21" height="13" fill="#ce5a34" stroke="#241d19" stroke-width="2"/><path d="M-5 -5V5M5 -5V5" stroke="#ffe0a6" stroke-width="3"/></g>`
 }).join('')+'</g>'
}
function pin(){
 return `<g transform="translate(500 512)">${shadow(0,0,.35)}<g transform="rotate(${page?0:10})"><path d="M-9 0L-13-40L-5-45H10L12-39L8 0Z" fill="#322820" stroke="#140f12" stroke-width="2"/><path fill="#8d6946" d="M-9-28L-10-40L3-42L0-28Z"/><path d="M-10-33L9-35M-9-29L9-31M-9-25L9-27M-9-21L9-23M-9-17L9-19M-9-13L9-15" stroke="#efcc94" stroke-width="3"/></g></g>`
}
function box(id,x,y){
 return `<button aria-pressed="${spot===id}" aria-label="${names[id]}" title="${names[id]}" class="hot" style="left:${x}%;top:${y}%" data-inspect="${id}">${svg('lens')}</button>`
}
function scene(){
 const n=drawBoat('nursery',s.nursery,nursery(w.site,w.nurseryLoad)),f=drawBoat('fish',s.net,fishery(w.site,s.catch));
 const work=[[59,27],[32,25],[42,40],[70,32]][w.site];
 $('beach').className='s'+w.site;
 $('beach').innerHTML=`<svg aria-hidden="true" viewBox="0 0 1000 562.5" class="water">${n+f+boom()+pin()}</svg>`+(page?'':box('nursery',w.nursery,69)+box('fish',w.net,75)+box('bank',9,46)+box('works',...work))
}
function evidence(id){
 const fish=w.stock===1?'One basket left. A black knot marks the last of the winter food.':'Two baskets here. The granary on shore also holds a month of grain.';
 return {
  nursery:(w.nurseryLoad===1?'A family huddles':'Two families huddle')+' under the red pennant. '+(w.boom===1?'The floating boom lies in their path.':'Only open water lies between them and the far bank.'),
  fish:fish+' '+(w.boom===2?'The boom could catch this raft.':'No boom would stop this raft.'),
  bank:(w.witnesses==='fishers'?'The wader wears a fish hook through its collar. The fishing guild will have an eyewitness.':'The wader wears the same red thread as the nursery. The keeper can see what goes into your packs.'),
  works:w.shore.tool
 }[id]
}
function cost(n,name){
 const c=n>0?'plus':n<0?'minus':'';
 return `<span class="delta ${c}">${n>0?'+':''}${n} ${name}</span>`
}
function bottom(){
 const text=spot?evidence(spot):'Choose a marker to read the scene. The orange floats, if present, form a safety boom on one side of the channel.';
 const cash=`<div class="row gains">${cost(s.food,'food')}${cost(s.iron-2,'iron')}${cost(s.lore,'lore')}</div>`;
 const trust=n=>n===0?'Cautious':n>0?'Welcoming':n===-2?'Hostile':'Wary';
 const facts=`<div class="grid">${[['Nursery',s.nursery==='adrift'?'Outer bank':s.nursery==='sheltered'?'At the boom':s.nursery==='hidden'?'Out of sight':'Moored'],['Local catch',s.catch+' / '+w.stock+(w.stock===1?' basket':' baskets')],['Families',trust(s.family)],['Fishers',s.banned?'Barred entry':trust(s.fishers)]].map(([n,t])=>`<div><div class="label">${n}</div><b>${t}</b></div>`).join('')}</div>`;
 const markers=Object.keys(names).map(k=>`<button data-inspect="${k}" aria-pressed="${k===spot}">${names[k]}</button>`).join('');
 $('observations').innerHTML=!page?`<div class="tabs">${markers}</div><div class="note"><span class="label">${spot?names[spot]:'Field observation'}</span><p>${text}</p></div>`:`${facts}<div class="trade"><span class="label">Weighhouse stores · net change</span>${cash}</div>`;
 const why=page?s.events.map(t=>`<li>${t}</li>`).join(''):`<li>The post carries a single raft. A released raft stops only if there is a boom in its own channel.</li><li>The fisher and the keeper belong to different groups. Either can witness a theft.</li><li>When a whole catch goes missing, reserves determine whether the next scene concerns food or repairs.</li>`;
 $('why').innerHTML=`<div class="label">How this shore was assembled</div><div class="logic"><div><h3>World facts</h3>${w.shore.land} · ${w.shore.built}.<br>${w.nurseryLoad} ${w.nurseryLoad>1?'families':'family'} aboard. ${w.stock>1?'Grain in reserve.':'No reserve.'}<br>Boom · ${booms[w.boom]}.<br>Witness · ${w.witnesses}.</div><div><h3>${page?'What changed':'Encounter rules'}</h3><ul>${why}</ul></div></div><div class="small">The settlement fixes the available tool. You can switch settlements while keeping the same barrier, harvest and witness.</div><div class="pair"><div class="small">Try releasing the nursery in both versions of Reedwater.</div><button data-testseed="10">Seed 10</button><button data-testseed="193">Seed 193</button></div>`;
 $('why').hidden=!explain
}
function action(i,name,sub='',disabled=false){
 return `<button class="choice" data-move="${i}" ${disabled?'disabled':''}><span>${name}${sub?`<small>${sub}</small>`:''}</span>${svg('right')}</button>`
}
function paint(){
 $('seed').value=w.seed;
 $('site').value=w.site;
 $('status').textContent=w.shore.land;
 $('place').textContent=w.name;
 $('job').value=job;
 $('job').disabled=page>0;
 $('steps').innerHTML=['Arrival','Aftermath','Return visit','Record'].map((a,i)=>`<span class="${i===page?'now':''}">${a}</span>`).join('');
 scene();bottom();
 const flow=w.boom?`Orange floats guard the ${w.boom===1?'nursery':'fishery'} channel.`:'Both channels run to open water.';
 const first=`${w.shore.cause} It will hold one raft. ${flow}`;
 const v=page===2?followUp(w,s):null;
 $('story').innerHTML=`<div class="label gold">${['The decision','First crossing','Three nights later','After two visits'][page]}</div>
  <h2>${page===0?'One post, two rafts':page===2?v[2]:s.title}</h2><p>${page===0?first:page===2?v[3]:s.text}</p>
  <div class="moves">${page===0?choices(w,job).map(a=>action(...a)).join(''):page===1?action('return','Cross again','See who remembers and what they need.'):page===2?v[4].map(a=>action(...a)).join(''):action('repeat','Replay this seed','Change the delegation or try a different decision.')+action('new','Discover a new shore')}</div>`;
 $('logic').setAttribute('aria-pressed',String(explain));
 $('logic').innerHTML=svg('code')+(explain?'Hide rules':'Show rules');
}
function newSeed(){
 let seed;do{seed=Math.floor(Math.random()*999999)+1}while(generate(seed).site===w.site);
 reset(seed)
}
$('site').onchange=e=>reset(w.seed,+e.target.value,job);
$('job').onchange=e=>{if(!page){job=e.target.value;paint()}};
$('selectSeed').onsubmit=e=>{e.preventDefault();reset(+$('seed').value)};
$('new').onclick=newSeed;
$('replay').onclick=()=>reset(w.seed,w.site,job);
$('logic').onclick=()=>{explain=!explain;paint();if(explain)$('why').scrollIntoView({block:'nearest'})};
document.addEventListener('click',e=>{
 const compare=e.target.closest('button[data-testseed]');
 if(compare){reset(+compare.dataset.testseed,null,job);window.scrollTo(0,0);return}
 const focus=e.target.closest('button[data-inspect]');
 if(focus){
  spot=focus.dataset.inspect;bottom();
  document.querySelectorAll('.hot').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.inspect===spot)));
  return
 }
 const move=e.target.closest('button[data-move]');
 if(!move||move.disabled)return;
 const m=move.dataset.move;
 if(page===0){s=judge(w,job,m);page=1}
 else if(page===1)page=2;
 else if(page===2){s=resolve(w,s,m);page=3}
 else if(m==='repeat'){reset(w.seed,w.site,job);window.scrollTo(0,0);return}
 else{newSeed();window.scrollTo(0,0);return}
 spot='';paint();if(innerWidth<861)window.scrollTo(0,0)
});
$('site').innerHTML=shores.map((sh,i)=>`<option value="${i}">${sh.name}</option>`).join('');
$('job').innerHTML=roles.map(n=>`<option>${n}</option>`).join('');
reset(10);

