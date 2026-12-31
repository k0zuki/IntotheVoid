
const points={
 reed:[[37,85,'The bowl','Old tide lines mark its inside. Someone uses this bowl again and again.'],[70,33,'The towers','Thin cords connect each home to the water. Three of the lines are taut.']],
 kiln:[[19,42,'The checkpoint','The rifles follow every step you take. A hand signal from the officer stills them.'],[69,33,'The furnaces','Small figures are walking into a loading pen. The empty carts come back.']],
 salt:[[51,70,'The fissure','The dark crystals gather around metal, even the buckles on your packs.'],[28,22,'The eclipse','A line of foam has dried along the edge of the shadow.']],
 lung:[[72,29,'Seed pods','The same pale root runs through several skins. The largest shudders when a neighbour bursts.'],[21,40,'Fan gills','The drifting dust settles on the upper surface. Beneath the ribs the air is clear.']],
 scale:[[32,70,'The scales','A second hand on the scales marks minutes. It moves only in direct sun.'],[75,39,'The awnings','A line of peas is planted exactly where the holes let the light through.']],
 veil:[[69,46,'White wings','The membranes are spotless. A pair of blue eyes is fixed on the water near your feet.'],[38,85,'The mirror','Ripples run against the wind. Something just below the surface is reaching up.']]
};
const prizes={
 'Tide kin':'+1 food on even cycles while the family still welcomes you.',
 'Freight stamp':'+1 iron with iron shipments while your freight pact holds.',
 'Hinge dies':'The first floor of imbalance costs no ballast.',
 'Salt calendar':'+1 iron on iron hauls from the Nail Sea.',
 'Honeydark graft':'+1 food each cycle from living fans.',
 'Gill filter':'Delegates return from Honeydark uninjured.',
 'Sun garden':'+1 food while the Orchard works and +1 on food hauls from Saffron Bridge.',
 'Far window':'All construction costs 1 less iron.'
};
const memo={ally:'Welcomed',ban:'Barred',guest:'Guests',pact:'Pact',strike:'New council',seen:'Witness',line:'Fishery',breach:'Flooded',orchard:'Orchard',husk:'Depleted',pupil:'Apprentice',teacher:'Training',shade:'Growers',twins:'Doubles',wound:'Hunted'};
function outfield(){
 const p=s.step,id=p.id,w=worlds[id],node=here(),d=node.end?reward(node.end,id):null;
 const obs=(p.first&&p.key==='land'?points[id].map(([x,y,name,general],j)=>{
 const clue=node.clues?.[j];const know=clue&&hand(clue[0]);
 return [x,y,name,know?clue[1]:general,know?clue[0]:'']
 }):(node.clues||[]).filter(pair=>hand(pair[0])).map(([role,detail],j)=>[points[id][j%2][0],points[id][j%2][1],role,detail,role]));
 const seen=j=>p.clues.includes(j);
 const spot=obs.map(([x,y,n],j)=>`<button data-do="look:${j}" class="spot ${seen(j)?'seen':''}" style="top:${y}%;left:${x}%;--y:${y}%" title="${n}">${ic(seen(j)?'check':'glass')}</button>`).join('');
 const discover=obs.map(([x,y,n,detail,role],j)=>`<button data-do="look:${j}" class="lookcloser ${seen(j)?'done':''}"><span class="mini">${ic(seen(j)?'check':'glass')}${n}${role&&role!==n?' · '+role:''}</span><span>${seen(j)?detail:role?'Hear what your '+role.toLowerCase()+' noticed.':'Inspect the scene.'}</span></button>`).join('');
 const notes=obs.length?`<div class="observations ${obs.length===1?'single':''}">${discover}</div>`:
 `<div class="outset"><div class="mini mb">Route taken</div><p>${p.path.length?p.path.join(' &nbsp; › &nbsp; '):'Your delegates wait on the first step.'}</p></div>`;
 const options=(node.choices||[]).map((ch,j)=>{
  const [label,to,req,fail]=ch,price=stepPrice(ch);
  let constraints=[];
  if(req)constraints.push(req.startsWith('force:')?'Force '+force()+' / '+req.split(':')[1]+(fail&&force()<+req.split(':')[1]?' · Outmatched':''):req+(hand(req)?'':' required'));
  for(const k of goods)if(price[k])constraints.push('Spend '+price[k]+' '+k);
  return `<button class="action" data-do="next:${j}" ${permit(ch)?'':'disabled'}><span class="ordinal">0${j+1}</span><span class="atext">${label}${constraints.length?`<span class="req">${constraints.join(' · ')}</span>`:''}</span>${ic(req?.startsWith('force:')?'shield':'right')}</button>`
 }).join('');
 const payoff=d?`<div class="mb">${cap('Carried home')}</div>${tags(d)}
 ${d.hurt?`<p class="note mt down">${s.party.slice(0,d.hurt).map(i=>team[i][1]).join(' & ')} injured · 2 cycles in recovery</p>`:''}
 ${d.newToken?`<div class="ending mt"><h3>${d.token}</h3><p>${prizes[d.token]}</p></div>`:''}
 ${d.note.length?`<div class="smalltxt mt">Includes ${d.note.join(' · ')}</div>`:''}
 <div class="grow"></div><div class="mt mb"><div class="mini mb">At home this cycle</div>${tags(production())}</div><div class="mt">${cta('Return to the Weighhouse','return','', 'stair')}</div>`:
 `<div class="mini mb">${p.first?'First move':'Your move'}</div>${options}<div class="grow"></div><div class="mt"><button class="subtle" data-do="retreat">Leave empty-handed</button></div>`;
 return `<div class="scene foreign"><div class="landscape outside ${clean?'bare':''}"><div role="img" aria-label="${w.tag}" class="picture ${id} ${['kiln','lung','veil'].includes(id)?'low':''}"></div>${spot}${labelsOn()}</div>
 <div class="survey"><div class="between"><div><div class="mini gold mb">${w.tag} · Visit ${(s.visits[id]||0)+1}</div><h2>${w.name}</h2></div>${roster()}</div>${notes}</div></div>
 <aside>${cap(d?'Outcome':p.first?'First glimpse':'Beyond the Stair',d?'flag':'eye')}<h1>${node.title}</h1><p>${node.text}</p>${rule}${payoff}</aside>`
}
function draw(scroll=false){
 bar();
 $('main').innerHTML=s.step?outfield():building()+(view==='prepare'?prepare():view==='district'?room():overview());
 if($('signal'))$('signal').onchange=e=>{s.route=e.target.value;save();draw()};
 if(scroll)window.scrollTo({top:0,behavior:'instant'})
}
function modal(title,html){
 const d=$('dialog');
 d.innerHTML=`<div class="dhead between"><h2>${title}</h2><button class="square" aria-label="Close" data-do="close">${ic('close')}</button></div><div class="dbody">${html}</div>`;
 if(!d.open)d.showModal();
 d.scrollTop=0
}
function journal(){
 const items=s.entries.map(({id,title,text,cycle,who,d,path})=>`
  <div class="log">${cap('Cycle '+cycle+' · '+worlds[id].name+' · '+who.map(i=>team[i][1]).join(' & '))}
  <h3>${title}</h3><p>${text}</p>${tags(d)}
  ${path.length?`<p class="smalltxt">${path.join(' → ')}</p>`:''}
  ${d.hurt?`<p class="alert">${d.hurt} injured</p>`:''}</div>`).join('');
 modal('Expedition journal',`${cap('Records of the Stair','book')}<p class="mt mb">${Object.keys(s.visits).length} of 6 worlds visited · ${s.entries.length} crossings completed</p>
 ${order.filter(id=>s.visits[id]).map(id=>`<div class="between goal"><span>${worlds[id].name} · ${s.visits[id]} visits</span><span class="tiny gold">${memo[s.mem[id]]||'Charted'}</span></div>`).join('')}
 ${s.tokens.length?`<h3>Gifts and discoveries</h3>${s.tokens.map(t=>`<p><b>${t}</b> · ${prizes[t]}</p>`).join('')}`:''}
 ${items||'<p class="note">A record is made each time the delegation returns. The other side remembers too.</p>'}`)
}
function guide(){
 modal('The Vey and the Stair',`
 <h3>The city is the mechanism</h3><p>The Vey wear the masks of the dead until their own porcelain faces harden. They have built their last city on the two arms of a balance. When the arms are level, a flight of stairs extends beyond the mountain. Nobody knows who laid the first stone.</p>
 <h3>Open the winter refuge</h3><p>House 16,000 Vey across all six districts, visit three worlds and set aside 6 food and 5 lore. You can keep playing after opening the refuge. There is no deadline.</p>
 <h3>Assign the city’s shifts</h3><p>Select a floor in either tower. A gold diamond marks a working district. Each new tier shelters 2,000 residents. Every two tiers support one more shift. Only staffed floors produce resources or supply guards and medics. Press Work a cycle to produce goods, eat and heal without travelling.</p>
 <h3>Food and ash</h3><p>Each pair of tiers eats 1 food per cycle, rounded up. Every fourth cycle an ash storm costs 3 more. Shortages consume iron for the emergency kitchens. If stores run dry, open reserves to recover 2 food at the cost of 1 lore if available.</p>
 <h3>Open the Stair</h3><p>Select a signal and two delegates. Each crossing costs 1 food, plus 1 iron for every unmatched tier between the wings. These weights are spent as the treads fall away. Every return advances production and upkeep by one cycle.</p>
 <h3>Read the scene</h3><p>Inspect the markers before choosing. Different people notice different clues. Skills can open new approaches. Force starts at 1. The Warden adds 2, the Scout adds 1 and a staffed Watch adds 1. Choosing an outmatched fight means defeat. Retreat costs the full crossing. Injured people miss two cycles.</p>
 <h3>Revisit a place</h3><p>A decision can outlast the expedition. Check your journal for changes, unique discoveries and their effects. Their benefits usually start on the next cycle.</p>
 ${rule}<div class="between"><span class="note">${offline?'Saving unavailable · session only':'Autosaves in this browser when local storage is available.'}</span></div>
 <div class="mt">${btn('Start a new settlement','new')}</div>`)
}
function win(){
 if(!gap())return;
 s.won=true;s.lore-=5;s.food-=6;
 s.last='The refuge is open. The next winter will find us here.';save();draw(true);
 const verdict=s.mem.reed==='ally'?'Red knots hang from the rail. The waders have sent a boatload of mussels.':s.mem.kiln==='strike'?'A hundred iron hinges, each with a child’s mark, turn without a sound.':s.mem.scale==='teacher'?'Eri stands on the top step in a sash of woven noon.':'Every window on the mountain lights at once.';
 modal('The long winter',`${cap('Refuge established','flag')}<p class="mt">A procession of people still wearing their parents’ masks files through the high doors. ${verdict}</p><p class="mt">${s.loss?'At supper the seed keepers mark the lean cycles on the table with a knife.':'For the first time in living memory, every kitchen is serving a full bowl.'} Far below, the Stair takes another step.</p><div class="mt">${cta('Continue the settlement','close')}</div>`)
}
function handle(cmd){
 const [op,n]=cmd.split(':'),i=+n;
 switch(op){
 case 'close':$('dialog').close();return;
 case 'journal':journal();return;
 case 'guide':guide();return;
 case 'new':modal('Begin again?',`<p>This erases the settlement and its journal on this device.</p><div class="mt">${cta('Start over','reset')}</div><div class="mt">${btn('Keep playing','close')}</div>`);return;
 case 'reset':s=fresh();view='home';clean=false;$('dialog').close();save();draw(true);return;
 case 'clean':clean=!clean;document.querySelector('.landscape').classList.toggle('bare',clean);return;
 case 'home':view='home';clean=false;break;
 case 'district':view='district';active=i;break;
 case 'prepare':view='prepare';break;
 case 'shift':toggleShift(active);break;
 case 'reassign':modal('Transfer a work shift',`<p class="mb">Which district should stand down to staff the ${district[active][0]}?</p>`+s.shift.map((on,j)=>on?btn(district[j][0]+' · '+benefit(j,s.rank[j]),'transfer:'+j):'').join(''));return;
 case 'transfer':if(s.shift[i]&&!s.shift[active]){s.shift[i]=false;s.shift[active]=true;save()}$('dialog').close();break;
 case 'expand':expand(active);break;
 case 'pick':
  if(s.rest[i])return;
  if(s.party.includes(i))s.party=s.party.filter(j=>i!==j);
  else {if(s.party.length===2)s.party.shift();s.party.push(i)}
  save();break;
 case 'random':{
  const freshRoutes=order.filter(x=>!s.visits[x]&&x!==s.route);
  const routes=freshRoutes.length?freshRoutes:order.filter(id=>id!==s.route);
  s.route=routes[Math.floor(Math.random()*routes.length)];save();break
 }
 case 'wait':tick(false);break;
 case 'relief':emergency();break;
 case 'cross':if(usePortal()){clean=false;view='home';draw(true)}return;
 case 'look':if(!s.step.clues.includes(i))s.step.clues.push(i);save();draw();return;
 case 'next':follow(i);clean=false;draw(true);return;
 case 'retreat':if(here().end)return;modal('Leave this world?',`<p>You will forfeit the crossing supplies and return with empty packs. A full cycle passes at home.</p><div class="mt">${cta('Return empty-handed','retreatyes')}</div><div class="mt">${btn('Stay and explore','close')}</div>`);return;
 case 'retreatyes':$('dialog').close();if(here().end)return;retreat();view='home';draw(true);return;
 case 'return':tick(true);view='home';draw(true);return;
 case 'win':win();return
 }
 draw();
 if(['district','prepare'].includes(op)&&innerWidth<801)document.querySelector('aside').scrollIntoView({block:'start'})
}
document.addEventListener('click',e=>{const el=e.target.closest('button[data-do]');if(el&&!el.disabled)handle(el.dataset.do)});
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog'))$('dialog').close()});
draw();

