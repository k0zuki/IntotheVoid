
function plan(){
 const w=W[s.route],reason=block(),n=s.crew.length;
 return `<section class="view planView">
 ${sceneHead('Beyond the Grand Void',`${ic('compass',14)}Choose a destination`,button(ic('back',15)+' City','home','light'))}
 <div class="planInner">
 <div class="atlas">${routes.map((id,i)=>button(`${artImg('wide',id)}<span class="routeIndex">${s.visits[id]?ic('flag',15):pad(i+1)}</span><span class="routeTitle"><small>${memory[s.mem[id]]||W[id].tag}</small><b>${W[id].name}</b></span>${id===s.route?'<span class="tick">'+ic('check',15)+'</span>':''}`,'route:'+id,'routeCard '+(s.route===id?'chosen':''))).join('')}</div>
 <div class="between partyTitle">${tag('Delegation &nbsp; / &nbsp; '+n+' of 2')}<small>Choose two to cross</small></div>
 <div class="crewGrid">${partyList.map(([name,job,skill],j)=>button(`${face(j)}<span class="nameSlot"><b>${name}</b><small>${s.rest[j]?s.rest[j]+' to rest':job}</small></span>${s.crew.includes(j)?'<span class="tick">'+ic('check',15)+'</span>':''}`,'crew:'+j,'crewSlot '+(s.crew.includes(j)?'chosen':''),!!s.rest[j],name+' · '+job+' · '+skill)).join('')}</div></div></section>
 <aside class="panel planPanel"><div class="scroll pane">
 ${tag(`${w.tag} &nbsp;·&nbsp; ${s.visits[w.id]?'Visit '+(s.visits[w.id]+1):'Unvisited'}`)}
 <h2>${w.name}</h2><p>${w.teaser}</p>
 ${s.listened[w.id]?`<p class="listening">${ic('listen',17)} ${w.listen}</p>`:level('listening')?button(ic('listen',17)+'Read the signal · '+(level('listening')>=3?'Free':'1 lore'),'listen','barBtn',s.lore<1&&level('listening')<3):''}
 <div class="between duty">${tag('Chosen delegates')}<span>${ic('force',17)} Force ${force()}</span></div>
 <div class="skills">${s.crew.map(j=>`<div>${face(j,'avatar')}<span><b>${partyList[j][0]} <i>·</i> ${partyList[j][1]}</b><p>${partyList[j][2]}</p></span></div>`).join('')}${n<2?'<p>Choose another available delegate.</p>':''}</div>
 <p class="hint">The lead delegate risks injury first. ${n===2?button('Swap order','swap','inline'):''}</p>
 </div><div class="controls">
 <div class="between costs">${tag('Passage')}${strip(fees(),true)}</div>
 <p class="hint">${reason||'A cycle passes at home when you return.'}</p>
 ${button(signet(22)+'Open the Grand Void','depart','primary block',!!reason)}
 ${button('Back to the Weighhouse','home','light block')}</div></aside>`
}
function evidence(){
 const p=s.step,n=node(),w=W[p.id],set=p.key==='overview'?w.overviewSpots:w.spots;
 if(n.end)return [];
 const read=([x,y,label,text],j)=>{
  const clue=n.clues?.[j],role=clue&&hand(clue[0])?clue[0]:'';
  return {x,y,label,reading:role?clue[1]:text,role}
 };
 if(p.key==='overview'||p.key==='land')return set.map(read);
 return (n.clues||[]).map(([role,reading],j)=>({x:set[j%2][0],y:set[j%2][1],label:role+'’s assessment',reading,role})).filter(q=>hand(q.role))
}
function field(){
 const p=s.step,w=W[p.id],n=node(),wide=p.key==='overview',done=n.end,arrival=p.first;
 const clues=evidence(),haulage=done?haul(n.end,p.id):null;
 const any=clues.length>0;
 return `<section class="view fieldView">
 ${sceneHead(w.name,`${ic('compass',14)} ${w.tag} <span class="sep"></span> Visit ${pad(1+(s.visits[p.id]||0))}`,`<span class="crewFaces">${s.crew.map(j=>face(j,'avatar')).join('')}</span>${pinLabel()}${mini('expand','enlarge','Inspect the whole scene')}`)}
 <div class="pictureWrap"><div class="sceneField ${wide?'far':'near'}">
 ${artImg(wide?'wide':'near',p.id)}
 ${!pins?'':clues.map((a,j)=>`<button data-a="clue:${j}" class="evidence ${p.clues.includes(j)?'read':''}" style="left:${a.x}%;top:${a.y}%" aria-label="Inspect ${a.label}">${ic(p.clues.includes(j)?'check':'eye',20)}</button>`).join('')}
 </div></div>
 ${any?`<div class="observations">${clues.map((a,j)=>button(`${ic(p.clues.includes(j)?'check':'eye',18)}<span><strong>${a.label}${a.role?' · '+a.role:''}</strong><small>${p.clues.includes(j)?a.reading:'Inspect the scene'}</small></span>`,'clue:'+j,'note '+(p.clues.includes(j)?'read':''))).join('')}</div>`:
 `<div class="breadcrumbs">${tag(done?'Route taken':'Last decision')}<p>${p.path.slice(done?-3:-1).join(' &nbsp; › &nbsp; ')||'The Akhu come back to a familiar shore.'}</p></div>`}
 </section>
 <aside class="panel storyPanel">
 <div class="scroll pane">
 ${tag(done?'Outcome':wide?'First glimpse':arrival?'Return visit':'Encounter &nbsp; / &nbsp; '+pad(p.path.length))}
 <h2>${n.title}</h2><p class="prose">${n.text}</p>
 ${done?outcome(haulage):`<div class="between duty">${tag('Your decision')}<span>${ic('force',17)} Force ${force()}</span></div>
 <div class="options">${n.choices.map((ch,j)=>{
  const {allowed,price,req,forceTest,need,lost}=test(ch);
  const gates=[];
  if(req)gates.push(forceTest?`${need} force ${lost?'· Outmatched':'· Ready'}`:req+(hand(req)?'':' required'));
  for(const k of goods)if(price[k])gates.push(`${price[k]} ${k}`);
  return button(`<span class="index">${pad(j+1)}</span><span>${ch[0]}${gates.length?`<small class="${lost||!allowed?'warning':'gold'}">${gates.join(' · ')}</small>`:''}</span>${ic(!allowed?'lock':forceTest?'force':'next',17)}`,'choose:'+j,'choice',!allowed)
 }).join('')}</div>`}
 </div>
 <div class="controls">
 ${done?button(ic('city',21)+'Return to Lif Khuf','return','primary block')+button('Replay from arrival','retry','light block'):button(ic('back',16)+'Withdraw empty-handed','retreat','light block')}
 </div></aside>`
}
function outcome(d){
 const p=s.step;
 const items=goods.some(k=>d[k]);
 return `<div class="haul">${tag('Carried home')}${items?strip(d):'<p>No supplies recovered.</p>'}
 ${d.mem?`<div class="relation">${ic('flag',17)} ${memory[d.mem]}</div>`:''}
 ${d.fresh?`<div class="function"><b>${ic('lore',18)}${d.token}</b><p>${prizes[d.token]}</p></div>`:''}
 ${d.hurt?`<p class="danger">${s.crew.slice(0,d.hurt).map(k=>partyList[k][0]).join(' & ')} injured · 2 cycles of rest.</p>`:''}
 ${d.notes.length?`<p>Bonuses from ${d.notes.join(', ')}.</p>`:''}
 <div class="duty">${tag('City production this cycle')}</div>${strip(prod())}</div>`
}
function review(summary){
 const {changes,notes,entry:e,cycle,prod}=summary;
 const gift=e.haul.fresh&&e.haul.token;
 const unlock=gift==='Tide kin'?'tide':gift==='Honeydark graft'?'graft':null;
 popup(`${tag('Return • Cycle '+pad(cycle))}<h2>${e.withdraw?'The way back':W[e.id].name}</h2>
 ${artImg('near',e.id,'returnArt')}
 <div class="report">
 <div class="between"><b>Passage paid</b>${strip(e.fee,'paid')}</div>
 <div class="between"><b>Expedition</b>${strip(e.haul)}</div>
 <div class="between"><b>City production</b>${strip(prod)}</div>
 <div class="between"><b>Change on return</b>${strip(changes)}</div>
 </div>
 ${gift?`<p class="gold">${gift} · ${prizes[gift]}</p>`:''}
 ${notes.length?`<p>${notes.join(' ')}</p>`:''}
 ${unlock&&!row(unlock)?button(ic('build',18)+'Place the '+D[unlock].name,'offer:'+unlock,'barBtn block'):''}
 ${button('Resume city management','close','primary block')}`)
}
function filmStart(){
 const panel=$('#film'),tgt=$('#cinema'),id=s.step.id;
 const h=canvas(1672,941);window.paintCity(h.getContext('2d'),art,s.rows,lastTime);
 const c=tgt.getContext('2d',{alpha:false});
 tgt.width=innerWidth<600?800:innerWidth>1420?1600:1280;tgt.height=tgt.width*9/16;
 const draw=makeCrossing(c,h,art.threshold,plate(id),art.fittings,art.foundation,id,rank()>4);
 panel.showModal();
 const old=++cutId;
 $('#filmPlace').textContent=W[id].name;
 const progress=$('#filmSeek');
 cinema={origin:performance.now(),time:0,playing:true};
 function refresh(){
  const time=cinema.time;
  draw(time);progress.value=time;
  $('#filmPhase').textContent=[[13.55,W[id].name],[9.8,'Crossing'],[6.96,'Grand Void'],[5.85,'Impact'],[3.5,'The pulse'],[.5,'Counterweights'],[0,'Lif Khuf']].find(([t])=>time>=t)[1]
 }
 function step(now){
  if(old!==cutId||!cinema)return;
  if(cinema.playing&&!document.hidden){
   cinema.time=Math.max(0,Math.min(15.5,(now-cinema.origin)*.001));refresh();
   if(cinema.time>=15.5){filmEnd();return}
  }
  requestAnimationFrame(step)
 }
 cinema.refresh=refresh;
 $('#filmToggle').innerHTML=ic('pause',19);$('#filmToggle').setAttribute('aria-label','Pause');
 refresh();requestAnimationFrame(step)
}
function filmToggle(stop=false){
 if(!cinema)return;
 cinema.playing=stop?false:!cinema.playing;
 cinema.origin=performance.now()-cinema.time*1000;
 $('#filmToggle').innerHTML=ic(cinema.playing?'pause':'play',19);$('#filmToggle').setAttribute('aria-label',cinema.playing?'Pause':'Play')
}
function filmEnd(){
 ++cutId;cinema=null;$('#film').close();page='field';draw(true)
}

