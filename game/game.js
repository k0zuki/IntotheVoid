
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const W=window.WORLDS, D=Object.fromEntries(window.DISTRICTS.map(d=>[d.id,d])), keys=Object.keys(D);
const routes=['reed','kiln','salt','lung','scale','veil'], goods=['food','iron','lore'];
const partyList=[
 ['Ilo','Reader','Reads hidden signals and interprets local customs.'],
 ['Kes','Scout','Finds safe paths and reads animal behaviour. +1 force.'],
 ['Orra','Mason','Opens mechanisms and repairs unfamiliar structures.'],
 ['Ven','Medic','Treats wounds and recognises toxins before contact.'],
 ['Tal','Warden','Sees openings in a defence and knows when to parley. +2 force.']
];
const prizes={
 'Tide kin':'Build the Tide Nursery for free. While you are allies, the waders send food every even cycle.',
 'Freight stamp':'Gain 1 extra iron with iron shipments while your pact with the Kiln holds.',
 'Hinge dies':'One level of imbalance no longer needs ballast.',
 'Salt calendar':'Gain 1 extra iron whenever you bring iron from the Nail Sea.',
 'Honeydark graft':'Plant a free Graft Nursery in either wing for a steady supply of food.',
 'Gill filter':'Your delegates can breathe safely in Honeydark, preventing injuries there.',
 'Sun garden':'The working Orchard produces 1 extra food. Food hauls from Saffron Bridge also gain 1.',
 'Far window':'Building and upgrading districts costs 1 less iron.'
};
const memory={ally:'Allies',ban:'Barred',guest:'Guests',pact:'Freight pact',strike:'New council',seen:'Witnesses',line:'Fishery',breach:'Flooded',orchard:'Orchard',husk:'Depleted',pupil:'Apprentices',teacher:'Teachers',shade:'Growers',twins:'Doubles',wound:'Hunted',customer:'Customers'};
const speak={reed:'Waders',salt:'The Nail Sea',lung:'Honeydark',kiln:'The Kiln',scale:'The growers',veil:'The rays'};
const dates=['My city','Founding','Expansion','High city','Metropolis'];
const epHeads=['','8,000','24,000','56,000','112,000'];
const worker=id=>['glasshouse','orchard','foundry','watch','archive','infirmary','ballast'].includes(id);
const sign=x=>x>0?'+'+x:x<0?'−'+(-x):'0',num=x=>x.toLocaleString('en-US');
const sum=a=>a.reduce((x,y)=>x+y,0);
const STORE='into.the.void.crossings.v3';
const clone=o=>JSON.parse(JSON.stringify(o));
const activeSet=['glasshouse','orchard','foundry'];
const values=[[],[1,1,1,1],[2,2,2,2,1,1,1,1],[4,4,4,4,3,3,2,2,1,1],[5,5,5,5,5,5,5,5,4,4,4,4]];
function seed(i=1){
 const levels=values[i];
 const west=['glasshouse','orchard','archive','granary','listening','graft'];
 return {
  version:3, cycle:[0,1,16,84,482][i], food:[0,8,21,35,78][i],iron:[0,4,17,28,54][i],lore:[0,1,6,9,24][i],
  rows:levels.map((level,k)=>({id:keys[k],level,side:west.includes(keys[k])?'west':'east',staffed:activeSet.includes(keys[k])||(i>1&&worker(keys[k]))})),
  crew:[0,1],rest:[0,0,0,0,0],route:'reed',step:null,log:[],reserve:i>1?3:0,lastVisit:-10,
  visits:i===4?{reed:3,veil:1,salt:2,lung:2,kiln:2,scale:2}:i===3?{reed:2,scale:1,salt:1}:i===2?{salt:1}:{},
  mem:i===4?{reed:'ally',veil:'ally',lung:'orchard',kiln:'strike',scale:'shade',salt:'line'}:i===3?{reed:'ally',scale:'shade',salt:'line'}:i===2?{salt:'line'}:{},
  tokens:i===4?['Tide kin','Sun garden','Honeydark graft','Salt calendar','Hinge dies','Gill filter','Far window']:i===3?['Tide kin','Sun garden']:[],
  listened:{},shortages:0,backlog:0,crossed:0
 }
}
let persistent=true, home=seed(), s, sandbox=0, demos={};
try{let v=JSON.parse(localStorage.getItem(STORE));if(v?.version===3&&v.rows?.length>=4&&v.rows.every(r=>D[r.id]))home=v}catch{persistent=false}
s=home;
function save(){
 if(sandbox){demos[sandbox]=s;return}
 home=s;try{localStorage.setItem(STORE,JSON.stringify(home))}catch{persistent=false}
}
function switchTo(i){
 if(s.step)return;
 save(); sandbox=i;s=i?(demos[i]||seed(i)):home;
}
const row=id=>s.rows.find(r=>r.id===id), level=id=>row(id)?.level||0;
const rate=id=>row(id)?.staffed?level(id):0;
const rank=()=>sum(s.rows.map(r=>r.level)), heads=()=>rank()*2000;
const has=name=>s.tokens.includes(name),hand=role=>s.crew.some(k=>partyList[k][1]===role);
const countSide=side=>s.rows.filter(r=>r.side===side).length;
const height=side=>sum(s.rows.filter(r=>r.side===side).map(r=>r.level));
const shifts=()=>Math.min(7,1+Math.floor(rank()/2)), staffed=()=>s.rows.filter(r=>worker(r.id)&&r.staffed).length;
const storm=()=>s.cycle%4===0, upkeep=()=>Math.ceil(rank()/3), hunger=()=>upkeep()+(storm()?Math.max(0,3-s.reserve):0);
const ballast=()=>Math.max(0,Math.abs(height('west')-height('east'))-Number(has('Hinge dies')));
const watch=l=>l>=3?2:l?1:0;
const force=()=>1+(hand('Warden')?2:0)+(hand('Scout')?1:0)+watch(rate('watch'));
const fees=()=>({food:1,iron:ballast()});
const cover=cost=>goods.every(k=>s[k]>=(cost[k]||0));
const contacts=()=>routes.filter(id=>['ally','pact','strike','shade','guest','teacher','pupil','customer'].includes(s.mem[id]));
const leftTillGuest=()=>Math.max(0,4-(s.cycle-s.lastVisit));
const availableSide=()=>height('west')<=height('east')?(countSide('west')<6?'west':'east'):(countSide('east')<6?'east':'west');
function output(id,l){
 switch(id){
 case 'glasshouse':return {food:l*2};
 case 'orchard':return {food:2*l+Number(has('Sun garden'))};
 case 'foundry':return {iron:l*2};
 case 'archive':return {lore:l};
 case 'granary':return {food:l-1};
 case 'graft':return {food:l};
 case 'tide':return {food:s.mem.reed==='ally'&&s.cycle%2===0?l:0};
 default:return {}
 }
}
function prod(){
 const p={food:-hunger(),iron:Math.min(s.backlog,rate('ballast')),lore:0};
 for(const r of s.rows)if(r.staffed||!worker(r.id)){
  const amount=output(r.id,r.level);for(const k of goods)p[k]+=amount[k]||0
 }
 return p
}
function lock(id){
 if(row(id))return '';
 if(id==='graft'&&!has('Honeydark graft'))return 'Bring home a living graft from Honeydark.';
 if(id==='tide'&&!has('Tide kin'))return 'Befriend the waders at Red Thread.';
 if(id==='guest'&&!contacts().length)return 'Make a friend or a trading partner beyond the Void.';
 if(['listening','granary','ballast'].includes(id)&&!Object.keys(s.visits).length&&rank()<6)return 'Complete a crossing or reach 12,000 Akhu.';
 return ''
}
function cost(id){
 const l=level(id);
 if(!l&&['graft','tide'].includes(id))return {iron:0,lore:0};
 return {iron:Math.max(1,(l?3+l:3)-Number(has('Far window'))),lore:l}
}
function canBuild(id,side){
 return !s.step&&!lock(id)&&level(id)<5&&cover(cost(id))&&(row(id)||(['west','east'].includes(side)&&countSide(side)<6))
}
function note(title,text,extra={}){
 s.log.unshift({title,text,cycle:s.cycle,...extra});s.log=s.log.slice(0,100)
}
function build(id,side){
 if(!canBuild(id,side))return;
 const c=cost(id),old=level(id);
 s.iron-=c.iron;s.lore-=c.lore;
 if(old)row(id).level++;
 else s.rows.push({id,level:1,side,staffed:false});
 if(worker(id)&&!old&&staffed()<shifts())row(id).staffed=true;
 note(D[id].name+(old?' expanded':' founded'),`2,000 Akhu settle in the ${row(id).side} wing. The city now houses ${num(heads())}.`,{build:id});
 save();return true
}
function toggle(id){
 const r=row(id);if(s.step||!r||!worker(id)||(!r.staffed&&staffed()>=shifts()))return false;
 r.staffed=!r.staffed;save();return true
}
function storeGrain(add){
 if(!level('granary')||s.step)return;
 const v=add?Math.min(s.food,3-s.reserve):-s.reserve;s.food-=v;s.reserve+=v;save()
}
function host(id){
 if(s.step||!contacts().includes(id)||!level('guest')||leftTillGuest())return;
 const asks={reed:['iron','food','The waders ask for hooks to mend the winter nets.'],scale:['food','lore','The growers want to try your barley under the awnings.'],kiln:['food','iron','The families by the furnace need flour for the night shift.'],veil:['lore','food','A ray asks to see a memory of the first harvest.']};
 const [k,out,request]=asks[id]||asks.reed, amount=2+level('guest');
 if(s[k]<1)return;
 s[k]--;s[out]+=amount;s.lastVisit=s.cycle;
 note('A guest from '+W[id].name,request+` You traded 1 ${k} for ${amount} ${out}.`,{id});save()
}
function listen(){
 const id=s.route, price=level('listening')>=3?0:1;
 if(s.step||!level('listening')||s.lore<price||s.listened[id])return;
 s.lore-=price;s.listened[id]=true;save()
}
function block(){
 if(s.crew.length!==2||s.crew.some(i=>s.rest[i]))return 'Choose two available delegates.';
 if(s.food<1)return 'The party needs 1 food.';
 if(s.iron<ballast())return `The heavier wing needs ${ballast()} iron in ballast.`;
 return ''
}
function depart(){
 if(s.step||block())return false;
 const id=s.route,c=fees();
 s.food-=c.food;s.iron-=c.iron;
 const key=W[id].start(s.mem[id],s.visits[id]||0);
 s.step={id,key,cost:c,clues:[],path:[],seen:[],first:true};
 save();return true
}
const node=()=>W[s.step.id].nodes[s.step.key];
function test(choice){
 const [label,to,req,fail]=choice, forceTest=req?.startsWith('force:'), need=forceTest?Number(req.slice(6)):0, lost=forceTest&&force()<need;
 const dest=lost&&fail?fail:to, e=W[s.step.id].nodes[dest].end||{};
 const price=Object.fromEntries(goods.filter(k=>e[k]<0).map(k=>[k,-e[k]]));
 const allowed=cover(price)&&(!req||(forceTest?(!lost||!!fail):hand(req)));
 return {price,allowed,req,forceTest,need,lost,dest}
}
function choose(j){
 const ch=node().choices?.[j];if(!ch)return;
 const t=test(ch);if(!t.allowed)return;
 const p=s.step;
 if(t.forceTest&&!t.lost&&rate('watch')>=2)p.defense=true;
 p.path.push(ch[0]);p.key=t.dest;p.first=false;p.clues=[];save()
}
function haul(end,id){
 const d={food:0,lore:0,iron:0,hurt:0,...end,notes:[]};
 function buff(k,v,n){d[k]+=v;d.notes.push(n)}
 if(s.step.defense)buff('lore',1,'Watch');
 if(id==='salt'&&has('Salt calendar')&&d.iron>0)buff('iron',1,'Salt calendar');
 if(id==='kiln'&&s.mem.kiln==='pact'&&d.iron>0)buff('iron',1,'Freight stamp');
 if(id==='lung'&&has('Gill filter')&&d.hurt)buff('hurt',-d.hurt,'Gill filter');
 if(id==='scale'&&has('Sun garden')&&d.food>0)buff('food',1,'Sun garden');
 if(rate('infirmary')&&d.hurt)buff('hurt',-Math.min(d.hurt,rate('infirmary')),'Infirmary');
 d.fresh=d.token&&!has(d.token);
 return d
}
function advance(ret=false,withdraw=false){
 if(!!s.step!==ret)return;
 if(s.step&&!withdraw&&!node().end)return;
 const p=s.step, a=prod(), gross={...a}, notes=[], prev=Object.fromEntries(goods.map(k=>[k,s[k]]));
 const cycle=s.cycle;
 let injured=[],entry;
 const recovered=Math.min(rate('ballast'),s.backlog);s.backlog-=recovered;
 if(recovered)notes.push(`The Ballast House recovered ${recovered} iron.`);
 if(p){
  const n=withdraw?{title:'Empty packs',text:'The delegation retreated while the passage still held.',end:{}}:node();
  if(!n.end)return;
  const d=withdraw?{food:0,iron:0,lore:0,hurt:0}:haul(n.end,p.id);
  if(!withdraw){s.visits[p.id]=(s.visits[p.id]||0)+1;s.crossed++}
  if(d.mem)s.mem[p.id]=d.mem;
  if(d.fresh)s.tokens.push(d.token);
  for(const k of goods)gross[k]+=d[k];
  injured=s.crew.slice(0,d.hurt);
  entry={id:p.id,party:[...s.crew],haul:d,path:p.path,fee:p.cost,mem:s.mem[p.id],evidence:p.seen,withdraw};
  note(n.title,n.text,entry);
  s.backlog+=p.cost.iron;s.step=null;
 }
 s.rest=s.rest.map(n=>Math.max(0,n-1));
 for(const k of injured)s.rest[k]=2;
 if(injured.length)notes.push(injured.map(i=>partyList[i][0]).join(' & ')+' out for two cycles.');
 if(storm()){
  notes.push(s.reserve?`The Granary covered ${s.reserve} of the 3 extra rations needed during the storm.`:'The storm consumed 3 extra food.');
  s.reserve=0
 }
 for(const k of goods)s[k]+=gross[k];
 if(s.food<0){
  const debt=-s.food, paid=Math.min(s.iron,debt);
  s.shortages+=debt;s.iron-=paid;s.food=0;
  notes.push(`The kitchens lacked ${debt} food and burnt ${paid} iron for heat.`)
 }
 s.cycle++;
 if(!s.crew.every(i=>!s.rest[i]))s.crew=s.crew.filter(i=>!s.rest[i]);
 const changes=Object.fromEntries(goods.map(k=>[k,s[k]-prev[k]]));
 if(!p)note('Cycle '+cycle+' closed',notes.join(' ')||'The shifts brought their yield to the Weighhouse.',{cycle,changes});
 s.last={changes,notes,cycle};
 if(p)s.route=routes.find(k=>!s.visits[k])||s.route;
 save();return {changes,notes,entry,cycle,prod:a}
}
function relief(){
 if(s.food!==0||s.step)return;
 s.food=2;s.lore=Math.max(0,s.lore-1);s.shortages+=2;
 note('The winter vault','The keepers opened the seed reserve to feed the street.');save()
}

