
const $=id=>document.getElementById(id);
let view='home',active=0,clean=false;
const icons={
 food:'M12 22V2M12 18Q4 17 4 11Q10 11 12 16Q14 11 20 11Q20 17 12 18M12 11Q4 10 5 4Q10 5 12 10Q14 5 19 4Q20 10 12 11',
 iron:'M2 14L7 6H18L22 14L17 19H6ZM2 14H22 M6 18L10 11H15L18 18',
 lore:'M12 2L22 9L12 22L2 9Z M2 9H22 M12 2L7 9L12 22L17 9Z',
 book:'M12 7Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 7V21 M6 8H8 M16 8H18 M6 12H8 M16 12H18',
 cross:'M9 2H15V9H22V15H15V22H9V15H2V9H9Z M12 9V15 M9 12H15',
 people:'M3 21V17Q3 13 10 13Q17 13 17 17V21 M6 7A4 4 0 1 1 14 7A4 4 0 1 1 6 7 M17 4Q22 7 17 10 M18 14Q22 14 22 21',
 shield:'M12 2L21 6V12Q20 18 12 22Q4 18 3 12V6Z M12 6V18M8 9H16',
 bud:'M12 22V14Q10 6 3 7Q3 15 12 14 M12 12Q12 2 22 3Q22 13 12 12 M6 20H18',
 help:'M12 22A10 10 0 1 1 12 2A10 10 0 1 1 12 22 M9 9A3 3 0 1 1 14 11Q12 12 12 14 M12 17V17.2',
 balance:'M12 2V22M8 22H16 M3 6H21 M6 6L2 15H10L6 6 M18 6L14 15H22L18 6 M4 17H8 M16 17H20',
 stair:'M2 21H22 M4 17H20 M6 13H18 M8 9H16 M12 2V6 M10 4H14',
 plus:'M4 12H20 M12 4V20',right:'M4 12H20 M14 6L20 12L14 18',left:'M20 12H4 M10 6L4 12L10 18',
 close:'M4 4L20 20 M4 20L20 4',check:'M4 12L10 18L21 6',eye:'M2 12Q12 -2 22 12Q12 26 2 12 M9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12',
 sun:'M12 1V4M12 20V23 M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4M6 12A6 6 0 1 0 18 12A6 6 0 1 0 6 12',
 glass:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L22 22 M7 10H13 M10 7V13',
 flag:'M5 22V3H20L16 9L20 15H5'
};
icons.grain=icons.food;
function ic(name){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`}
const portrait=i=>`<div class="portrait"><svg viewBox="0 0 48 56" aria-hidden="true">
<path fill="#101214" stroke="#847861" d="M3 54L4 42L12 36L9 19L14 8L24 2L34 8L39 19L36 36L44 42L45 54Z"/>
<path fill="#39393b" stroke="#68605a" d="M5 52L11 39L22 47L36 38L42 52ZM11 21L18 7L28 5L35 11L31 12L24 9L17 14Z"/>
<path fill="#cfbfa6" stroke="#f5e1b5" stroke-width="1" d="M15 19L19 13L28 12L34 18L31 28L24 37L18 30Z"/>
<path fill="#9b8165" stroke="none" d="M26 13L33 19L30 28L24 36L24 23Z"/>
<path stroke="#18181a" stroke-width="2.4" d="M19 21L21 22M27 22L29 21"/>
<path stroke="#5d4831" d="${['M24 13V32M20 27L24 30L28 27','M15 19H33M20 13L28 18','M17 23L22 27V33M32 23L27 27V33','M21 17H27M24 14V20M24 27V34','M16 17H32M17 24L24 29L31 24M22 30V34M26 30V34'][i]}"/>
<path stroke="#e0b577" d="${['M9 43L24 53L39 43','M7 43L33 55M18 54L37 40','M7 46H17L24 53L31 46H41','M12 44H20M16 40V48','M6 42L24 50L42 42M8 47L23 54L40 47'][i]}"/></svg></div>`;
function tags(obj,abs=false){return `<div class="tags">${goods.map(k=>obj[k]?`<span class="gain ${abs?'':obj[k]<0?'down':'up'}">${ic(k)}${abs?obj[k]:sign(obj[k])} ${k}</span>`:'').join('')||'<span class="note">No change in stores</span>'}</div>`}
const rule='<div class="rule"></div>';
const cap=(str,symbol='')=>`<div class="mini gold">${symbol?ic(symbol):''}${str}</div>`;
const back=()=>`<button class="back" data-do="home">${ic('left')} Overview</button>`;
const cta=(name,action,off=false,icon='right')=>`<button class="cta" data-do="${action}" ${off?'disabled':''}>${name}${ic(icon)}</button>`;
const btn=(name,action,off=false,icon='right')=>`<button class="btn" data-do="${action}" ${off?'disabled':''}>${name}${ic(icon)}</button>`;
function bar(){
 $('stats').innerHTML=[['sun','Cycle',String(s.cycle).padStart(2,'0')],['people','Residents',fmt(rank()*2000)],['food','Food',s.food],['iron','Iron',s.iron],['lore','Lore',s.lore]].map(([icon,label,value])=>`<div class="stat">${ic(icon)}<div><span>${label}</span><b>${value}</b></div></div>`).join('');
 $('tools').innerHTML=`<button class="minor" id="journal" title="Expedition journal" data-do="journal">${ic('book')}<span>Journal</span></button><button class="square" title="How to play and settings" aria-label="How to play and settings" data-do="guide">${ic('help')}</button>`
}
const siteName=i=>['Upper west','Middle west','Lower west','Upper east','Middle east','Lower east'][i];
const numeral=n=>['','I','II'][n];
const labelsOn=()=>`<button data-do="clean" title="Toggle labels" aria-label="Toggle labels" class="square clean">${ic('eye')}</button>`;
function building(){
 const wards=district.map(([name,icon],i)=>{
  const lv=s.rank[i],x=i<3?26:74,y=[24.8,46.6,64.9][i%3];
  return `${lv?'':`<div class="closed" style="left:${x-16.2}%;top:${[10.9,33.2,54.1][i%3]}%"></div>`}
  <button class="ward ${lv?'':'locked'} ${view==='district'&&i===active?'selected':''}" data-do="district:${i}" style="top:${y}%;left:${x}%" title="${siteName(i)} · ${lv?(s.shift[i]?'Working':'Idle'):'Restore'}">${ic(lv?icon:'plus')}<b>${name} ${numeral(lv)}</b>${lv?`<i class="lamp ${s.shift[i]?'on':''}"></i>`:''}</button>`
 }).join('');
 const status=offline?'Session only':s.cycle%4===0?'Ash storm · 3 extra food':`Ash storm in ${4-s.cycle%4} cycle${s.cycle%4===3?'':'s'}`;
 return `<div class="scene homeScene"><div class="landscape home ${clean?'bare':''}">
 <div class="homeArt" role="img" aria-label="The Weighhouse, a dark mountain city suspended from counterweights on either side of the Stair"></div>
 ${wards}<button data-do="prepare" title="Prepare a crossing" aria-label="Prepare a crossing" class="gate">${ic('stair')}</button>${labelsOn()}</div>
 <div class="statusbar"><div><div class="mini">${assigned()} / ${shifts()} shifts assigned  · ${status}</div><div class="brief">${s.last||'Select a district to open new floors and assign workers.'}</div></div>
 <button class="minor" data-do="${s.food===0?'relief':'wait'}">${ic('sun')}${s.food===0?'Open reserves':'Work a cycle'}</button></div></div>`
}
function scaleBar(){
 const bar=n=>Array.from({length:6},(_,i)=>`<i class="${i<n?'active':''}"></i>`).join('');
 return `<div class="balance"><span style="flex-direction:row-reverse;justify-content:flex-start">${bar(west())}</span>${ic('balance')}<span>${bar(east())}</span></div>
 <div class="meters"><span>WEST ${west()}</span><span>${wgt()?wgt()+' IRON IN BALLAST':'BALANCED'}</span><span>${east()} EAST</span></div>`
}
function economy(){
 return `<div class="mini mb">Next cycle, after upkeep</div>${tags(production())}<div class="smalltxt mt">Food upkeep ${eat()}${s.cycle%4===0?' · includes 3 for the storm':''}</div>`
}
function checks(){
 const n=s.rank.filter(Boolean).length,m=Object.keys(s.visits).length;
 return [[n===6,'Inhabited districts',n+' / 6'],[rank()>=8,'People under shelter',fmt(rank()*2000)+' / 16k'],[m>=3,'Worlds visited',m+' / 3'],[s.food>=6&&s.lore>=5,'Winter stores','6 food · 5 lore']].map(([ok,text,q])=>`<div class="goal"><i class="${ok?'done':''}"></i>${text}<span class="q ${ok?'gold':''}">${q}</span></div>`).join('')
}
function overview(){
 return `<aside>${cap('The mountain city','stair')}<h1>${wgt()?'A city off balance':'The Stair awaits'}</h1>
 <p>${s.cycle===1&&rank()===4&&!Object.keys(s.visits).length?'The masked Vey live in two hanging towers. When both sides weigh the same, the next stair becomes the first step of another world.':wgt()?`The ${east()>west()?'east':'west'} wing hangs low. Raise a floor in the other wing or spend ${wgt()} iron on ballast each time you cross.`:'The two wings hang level. Choose a signal and send two delegates up the Stair, or keep everyone home to work.'}</p>
 <div class="mt">${scaleBar()}</div><div class="mt">${cta('Choose delegation','prepare')}</div>${rule}${economy()}${rule}
 ${s.won?`<div class="ending"><h3>The doors are open</h3><p>You have a winter refuge. The Stair remains yours to explore.</p></div>`:
 `${cap('Before the long winter','flag')}<p class="note mt">Open all six districts and stock the mountain refuge.</p>${checks()}${gap()?`<div class="mt">${cta('Open the refuge','win')}</div>`:''}`}
 </aside>`
}
function benefit(i,n){
 return [`+${n} lore per cycle`,`+${n+1} iron per cycle`,`+${n+1} food per cycle`,`Prevent ${n} ${n===1?'injury':'injuries'} per crossing`,`+1 force${n===2?' and +1 lore on a successful force check':''}`,`+${n+1} food per cycle`][i]
}
function room(){
 const i=active,[name,icon,copy]=district[i],n=s.rank[i],cost=expandCost(i),busy=assigned()>=shifts()&&!s.shift[i];
 return `<aside>${back()}<div class="mt">${cap(siteName(i)+' · '+(n?'Tier '+numeral(n):'Sealed'),icon)}</div><h1>${name}</h1><p>${copy}</p>
 ${rule}
 ${n?`<div class="between mb"><div class="mini">${fmt(2000*n)} residents</div><div class="mini ${s.shift[i]?'gold':''}">${s.shift[i]?'On shift':'Idle'}</div></div>
 <p class="mb">${benefit(i,n)}</p>${btn(s.shift[i]?'Stand down this shift':busy?'Reassign a shift':'Assign a shift',busy?'reassign':'shift',false,'people')}${rule}`:''}
 ${n===2?'<div class="mini mb">Both tiers occupied</div>':
 `${cap(n?'Expand to tier II':'Restore the district')}<p class="note mt mb">+2,000 residents · ${benefit(i,n+1)} while staffed.</p>${tags(cost,true)}
 <div class="mt">${cta(n?'Build another tier':'Open the district','expand',!canPay(cost),'plus')}</div>
 ${canPay(cost)?'':`<p class="note mt">Build up your stores at the Foundry and Archive or bring materials back through the Stair.</p>`}`}
 <div class="grow"></div>${rule}${scaleBar()}<div class="mt">${economy()}</div></aside>`
}
function roster(){
 return `<div class="roster">${s.party.map(i=>`${portrait(i)}<div class="who">${team[i][1]}<div class="tiny">${team[i][0]}</div></div>`).join('')}<span class="force mini gold">${ic('shield')} ${force()} force</span></div>`
}
function prepare(){
 const opt=order.map(id=>`<option value="${id}" ${s.route===id?'selected':''}>${s.visits[id]?worlds[id].name+' · Return':signals[id][0]+' · Unknown'}</option>`).join('');
 const choices=team.map(([role,name,desc],i)=>{
 const want=s.party.includes(i),rest=s.rest[i];
 return `<button class="crewButton ${want?'active':''}" aria-pressed="${want}" ${rest?'disabled':''} data-do="pick:${i}">${portrait(i)}<span><span class="named">${name}<i>${role.toUpperCase()}</i></span><span class="desc">${rest?'Recovering · '+rest+' cycle'+(rest>1?'s':''):desc}</span></span><span class="state">${ic(want?'check':'plus')}</span></button>`
 }).join('');
 const id=s.route,known=s.visits[id],last=s.entries.find(e=>e.id===id);
 return `<aside>${back()}<div class="between mt"><label class="mini gold" for="signal">Listen to the Stair</label><button class="subtle" data-do="random">Random signal</button></div><select id="signal">${opt}</select>
 <p class="note">${known?`Last visit · ${last?.title||worlds[id].tag}`:signals[id][1]}</p>
 ${rule}<div class="between mb">${cap('Choose two · '+s.party.length+'/2')}<span class="mini">${ic('shield')}${force()} force</span></div>${choices}
 <div class="grow"></div><div class="mt mb">${tags(fees(),true)}</div>${cta('Open the Stair','cross',s.party.length!==2||!!reason(),'stair')}
 <p class="note mt">${reason()||'One cycle passes at home when the party returns.'}</p></aside>`
}

