const order=['reed','salt','scale','kiln','lung','veil'];
const signals={
 reed:['A rhythm in water','A measured tapping. Something wet touches the step.'],
 salt:['A dark noon','Iron filings stand up. There is salt on the handrail.'],
 scale:['A brass chime','Two voices argue over the length of a shadow.'],
 kiln:['Nine whistles','Hot soot and the regular scrape of metal feet.'],
 lung:['A warm breath','The stone grows damp. A lick of syrup on the air.'],
 veil:['White interference','The hairs on your wrist lift. Your shadow lags behind.']
};
const team=[
 ['Reader','Ilo','Customs, speech and patterns.','Quiets a room by standing very still.'],
 ['Scout','Kes','Trails, wildlife and +1 force.','Once crossed the ash sea on stilts.'],
 ['Mason','Orra','Machinery, structures and salvage.','Hears a broken cog through seven floors.'],
 ['Medic','Ven','Wounds, toxins and living things.','Knows which masks hide a fever.'],
 ['Warden','Tal','Defences, tactics and +2 force.','Remembers the names on both sides.']
];
const district=[
 ['Archive','book','A city of copyists, translators and ink grinders. The oldest books are written on the backs of spent masks.'],
 ['Foundry','iron','The smelters make lifelines, tram rails and the expendable iron weights that keep the Stair true.'],
 ['Glasshouse','grain','Warm runoff from the furnaces keeps barley alive under glass. Whole streets turn the beds at dawn.'],
 ['Infirmary','cross','The high vault is a refuge for quarantine crews and the mask makers who set a broken face.'],
 ['Watch','shield','Wardens drill on the bridges. A crew on duty supplies armour and a fire team to both delegates.'],
 ['Orchard','bud','Dwarf pears grow on the old lift cables. The root cellars double as winter quarters for their keepers.']
];
const roles=team.map(t=>t[0]),goods=['food','iron','lore'];
const fmt=x=>x.toLocaleString('en-US'), sign=x=>x>0?'+'+x:x<0?'−'+(-x):'0';
const fresh=()=>({
 cycle:1,food:8,iron:4,lore:1,rank:[0,1,1,0,1,1],shift:[false,true,true,false,false,true],
 rest:[0,0,0,0,0],party:[0,1],route:'reed',mem:{},visits:{},tokens:[],entries:[],step:null,
 won:false,last:'',logged:0,loss:0
});
let s=fresh();
const storage='weighhouse.folio.1';
let offline=false;
try {const saved=JSON.parse(localStorage.getItem(storage));if(saved&&saved.rank?.length===6)s=saved}catch(e){offline=true}
function save(){try{localStorage.setItem(storage,JSON.stringify(s))}catch(e){offline=true}}
const sum=a=>a.reduce((x,y)=>x+y,0),rank=()=>sum(s.rank),west=()=>sum(s.rank.slice(0,3)),east=()=>rank()-west();
const has=t=>s.tokens.includes(t), hand=r=>s.party.includes(roles.indexOf(r)), post=i=>s.shift[i]?s.rank[i]:0;
const shifts=()=>Math.min(6,1+Math.floor(rank()/2)),assigned=()=>s.shift.filter(Boolean).length;
const force=()=>1+(hand('Warden')?2:0)+(hand('Scout')?1:0)+(post(4)?1:0);
const wgt=()=>Math.max(0,Math.abs(west()-east())-(has('Hinge dies')?1:0));
const eat=()=>Math.ceil(rank()/2)+(s.cycle%4===0?3:0);
const gap=()=>rank()>=8&&s.rank.every(Boolean)&&s.lore>=5&&s.food>=6&&Object.keys(s.visits).length>=3&&!s.won;
const production=()=>({
 food:(post(2)?1+post(2):0)+(post(5)?1+post(5):0)+Number(has('Honeydark graft'))+Number(s.mem.reed==='ally'&&s.cycle%2===0)+Number(has('Sun garden')&&post(5)>0)-eat(),
 iron:post(1)?1+post(1):0, lore:post(0)
});
const fees=()=>({food:1,iron:wgt()});
const reason=()=>s.food<1?'The delegation needs 1 food.':wgt()>s.iron?'You need '+wgt()+' iron to balance the Stair.':'';
function expandCost(i){
 const level=s.rank[i];
 return {iron:(level?5:3)-(has('Far window')?1:0),lore:level?2:0};
}
function canPay(delta){return goods.every(k=>(delta[k]||0)<=s[k])}
function expand(i){
 const d=expandCost(i);
 if(s.step||s.rank[i]>=2||!canPay(d))return;
 s.iron-=d.iron;s.lore-=d.lore;s.rank[i]++;
 if(assigned()<shifts())s.shift[i]=true;
 s.last='Two thousand Vey settle in the '+district[i][0]+'. '+(wgt()?'The next crossing needs '+wgt()+' iron in ballast.':'The Stair stands level.');
 save()
}
function toggleShift(i){
 if(s.step||!s.rank[i]||(!s.shift[i]&&assigned()>=shifts()))return;
 s.shift[i]=!s.shift[i];save()
}
function usePortal(){
 if(s.step||reason()||s.party.length!==2||s.party.some(i=>s.rest[i]>0))return false;
 const id=s.route, w=worlds[id], cost=fees();
 s.food-=cost.food;s.iron-=cost.iron;
 s.step={id,key:w.start(s.mem[id],s.visits[id]||0),clues:[],path:[],cost,first:true};
 save();return true
}
function here(){return worlds[s.step.id].nodes[s.step.key]}
function permit(choice){
 const [label,to,req,failure]=choice;
 if(!canPay(stepPrice(choice)))return false;
 if(!req)return true;
 return req.startsWith('force:')?(force()>=Number(req.split(':')[1])||!!failure):hand(req)
}
function follow(i){
 if(!s.step||here().end)return;
 const ch=here().choices[i];
 if(!ch||!permit(ch))return;
 const [label,to,req,failure]=ch;
 const lost=failure&&force()<+req.split(':')[1];
 if(!lost&&req&&req.startsWith('force:')&&post(4)===2)s.step.defense=true;
 const next=lost?failure:to;
 if(!worlds[s.step.id].nodes[next])return;
 s.step.path.push(label);s.step.key=next;s.step.first=false;s.step.clues=[];save()
}
function reward(end,id){
 const delta={food:0,iron:0,lore:0,hurt:end.hurt||0,...end};
 const note=[];
 function bonus(kind,amount,name){delta[kind]+=amount;note.push(name)}
 if(s.step?.defense)bonus('lore',1,'Watch');
 if(id==='salt'&&has('Salt calendar')&&delta.iron>0)bonus('iron',1,'Salt calendar');
 if(id==='kiln'&&s.mem.kiln==='pact'&&delta.iron>0)bonus('iron',1,'Freight stamp');
 if(id==='lung'&&has('Gill filter')&&delta.hurt>0){delta.hurt=0;note.push('Gill filter')}
 
 if(has('Sun garden')&&id==='scale'&&delta.food>0)bonus('food',1,'Sun garden');
 if(post(3)&&delta.hurt>0){delta.hurt=Math.max(0,delta.hurt-post(3));note.push('Infirmary')}
 if(delta.token&&!has(delta.token)){delta.newToken=true}
 delta.note=note;
 return delta
}
function tick(returning=false){
 if(!!s.step!==returning)return;
 const gross=production(), p=s.step,details=[];
 let injured=0,entry=null;
 if(p){
  const node=here(),d=reward(node.end,p.id);
  if(!node.end)return;
  s.visits[p.id]=(s.visits[p.id]||0)+1;
  if(d.mem)s.mem[p.id]=d.mem;
  if(d.newToken)s.tokens.push(d.token);
  for(const k of goods)gross[k]+=d[k];
  injured=d.hurt;
  entry={id:p.id,cycle:s.cycle,title:node.title,text:node.text,who:[...s.party],d,path:p.path,fee:p.cost};
  s.entries.unshift(entry);
  s.step=null
 }
 s.rest=s.rest.map(n=>Math.max(0,n-1));
 if(injured){
  for(const i of s.party.slice(0,injured))s.rest[i]=2;
  details.push(s.party.slice(0,injured).map(i=>team[i][1]).join(' & ')+' to recover for two cycles.');
 }
 for(const k of goods){
  s[k]+=gross[k];
  if(s[k]<0){
   const debt=-s[k];s[k]=0;
   if(k==='food'){
    s.loss+=debt;details.push('Short by '+debt+' food. Emergency kitchens consumed '+Math.min(s.iron,debt)+' iron in fuel.');
    s.iron=Math.max(0,s.iron-debt)
   }else if(k==='iron'){
    s.lore=Math.max(0,s.lore-debt);details.push('Short of iron. The archive sold its type.')
   }
  }
 }
 s.cycle++;
 const balance=goods.map(k=>[k,gross[k]]).filter(x=>x[1]).map(([k,v])=>sign(v)+' '+k).join(' · ');
 s.last=(entry?entry.title+'. ':'')+(balance||'Stores unchanged')+'. '+details.join(' ');
 if(!s.party.every(i=>!s.rest[i]))s.party=s.party.filter(i=>!s.rest[i]);
 const next=order.find(k=>!s.visits[k]);s.route=next||s.route;
 save()
}
function stepPrice(ch){
 const node=worlds[s.step.id].nodes[ch[1]],e=node?.end;
 return e?{food:Math.max(0,-(e.food||0)),iron:Math.max(0,-(e.iron||0))}:{}
}

function retreat(){
 if(!s.step||here().end)return;
 const path=s.step;
 const p=worlds[path.id];
 
 p.nodes.withdraw={title:'Empty packs',text:'You turn for the Stair while the treads still hold. The city has spent a cycle waiting.',end:{}};
 path.key='withdraw';tick(true);delete p.nodes.withdraw
}
function emergency(){
 if(s.step||s.food>0)return;
 s.food=2;s.loss+=2;
 s.last='The kitchens cut open the seed bank. +2 food'+(s.lore?' · −1 lore.':'.');
 if(s.lore)s.lore-=1;
 save()
}
