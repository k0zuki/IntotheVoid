const {g,copy,eq,assert}=require('./state.cjs');
let samples=[],stats={seeds:0,episodes:0,choices:0,decisions:0,lockTests:0,unaffordable:0,injuries:0,prevented:0,retreats:0,builds:0,refusedBuilds:0,nodes:new Set(),rests:new Set(),tokens:new Set(),sides:new Set(),starts:new Set()};
function stable(){
 assert(g.s.crew.length<=2&&new Set(g.s.crew).size===g.s.crew.length);
 assert(g.s.crew.every(k=>g.s.rest[k]===0));
 assert(g.staffed()<=g.shifts());assert(g.s.reserve>=0&&g.s.reserve<=3);
 assert(g.s.rows.every(r=>g.D[r.id]&&r.level>=1&&r.level<=5&&['west','east'].includes(r.side)));
 assert(new Set(g.s.rows.map(r=>r.id)).size===g.s.rows.length);assert(g.countSide('west')<=6&&g.countSide('east')<=6);
 assert(g.s.tokens.every(t=>g.prizes[t]));assert(new Set(g.s.tokens).size===g.s.tokens.length);
 for(let k of [...g.goods,'cycle','backlog','shortages'])assert(Number.isInteger(g.s[k])&&g.s[k]>=0,k+' is invalid: '+g.s[k]);
}
const parties=g.partyList.flatMap((p,i)=>g.partyList.slice(i+1).map((q,j)=>[i,i+j+1]));
function settle(withdraw){
 const prev=copy(g.s),crew=[...prev.crew],n=g.node(),id=prev.step.id;
 const base=g.prod(),raw=withdraw?{}:n.end,d=withdraw?{food:0,lore:0,iron:0,hurt:0}:g.haul(n.end,id);
 const game=g.advance(true,withdraw);assert(game);
 assert.equal(g.s.step,null);
 const balance={food:prev.food+base.food+d.food,iron:prev.iron+base.iron+d.iron,lore:prev.lore+base.lore+d.lore};
 if(balance.food<0){balance.iron=Math.max(0,balance.iron+balance.food);balance.food=0}
 for(let k of g.goods)assert.equal(g.s[k],balance[k],k+' wrong after '+id+' '+prev.step.key);
 assert.equal(g.s.backlog,Math.max(0,prev.backlog-g.rate('ballast'))+prev.step.cost.iron);
 assert.equal(g.s.cycle,prev.cycle+1);
 assert.equal(g.s.reserve,prev.cycle%4===0?0:prev.reserve);
 assert.equal(g.s.log.length,Math.min(100,prev.log.length+1));assert.equal(g.s.log[0].cycle,prev.cycle);
 assert.equal(g.s.visits[id]||0,(prev.visits[id]||0)+(withdraw?0:1));
 assert.equal(g.s.crossed,prev.crossed+(withdraw?0:1));
 assert.equal(g.s.mem[id],raw.mem||prev.mem[id]);
 if(raw.mem)assert(g.memory[raw.mem]);
 if(raw.token){assert(g.has(raw.token));stats.tokens.add(raw.token)}
 if(!withdraw){
   stats.episodes++;
   if(!seenStarts.has(g.W[id].start(g.s.mem[id],g.s.visits[id])+':'+id))nextSeeds.push(copy(g.s));
 }else stats.retreats++;
 stats.injuries+=d.hurt;stats.prevented+=(raw.hurt||0)-d.hurt;
 let hurt=raw.hurt||0;
 if(id==='lung'&&prev.tokens.includes('Gill filter'))hurt=0;
 hurt=Math.max(0,hurt-g.rate('infirmary'));assert.equal(d.hurt,hurt);
 for(let i=0;i<5;i++){const expected=crew.slice(0,hurt).includes(i)?2:Math.max(0,prev.rest[i]-1);assert.equal(g.s.rest[i],expected)}
 stable();
 if(hurt){
   const snapshot=copy(g.s);g.s.crew=crew;assert.equal(g.depart(),false);g.s=snapshot;
   const injured=crew[0];g.advance();assert.equal(g.s.rest[injured],1);g.advance();assert.equal(g.s.rest[injured],0);stable();
 }
}
function walk(){
 const p=g.s.step,n=g.node();stats.nodes.add(p.id+'.'+p.key);assert(n);
 if(n.end){settle(false);return}
 const snapshot=copy(g.s);stats.decisions++;
 settle(true);g.s=copy(snapshot);
 let cnt=0;
 for(const [j,ch] of n.choices.entries()){
  stats.choices++;
  const [label,to,req,fail]=ch,t=g.test(ch),isForce=req?.startsWith('force:'),roleOk=!req||isForce||g.hand(req);
  const target=isForce&&g.force()<Number(req.slice(6))?fail:to;
  assert.equal(t.dest,target);
  const affordable=g.goods.every(k=>g.s[k]+(g.W[p.id].nodes[target].end?.[k]||0)>=0);
  assert.equal(t.allowed,!!(roleOk&&affordable));if(!affordable)stats.unaffordable++;
  g.choose(j);
  if(!t.allowed){eq(g.s,snapshot);stats.lockTests++;continue}
  cnt++;
  assert.equal(g.s.step.key,target);eq(g.s.step.path,[...snapshot.step.path,label]);assert.equal(g.s.step.first,false);
  assert.equal(g.s.step.clues.length,0);
  walk();g.s=copy(snapshot)
 }
 assert(cnt>0,p.id+' '+p.key+' dead end');
}
function begin(){
 const pre=copy(g.s),cost=copy(g.fees()),key=g.W[g.s.route].start(g.s.mem[g.s.route],g.s.visits[g.s.route]||0);
 assert.equal(g.block(),'');assert(g.depart());assert.equal(g.s.step.key,key);
 assert.equal(g.s.food,pre.food-cost.food);assert.equal(g.s.iron,pre.iron-cost.iron);assert.equal(g.s.lore,pre.lore);
 assert.equal(g.depart(),false);assert.equal(g.s.step.first,true);
 const snap=copy(g.s);g.toggle('glasshouse');g.build('archive','west');g.listen();g.host('reed');g.storeGrain(true);g.advance();g.switchTo(2);eq(g.s,snap);
 stats.starts.add(g.s.route+'.'+key)
}
let nextSeeds=[],seenStarts=new Set();
for(let i=1;i<=4;i++){
 g.switchTo(i);const v=g.seed(i);g.s=copy(v);stable();
 samples.push({pop:g.heads(),food:g.s.food,iron:g.s.iron,lore:g.s.lore,c:g.s.cycle,staff:g.staffed(),max:g.shifts(),prod:g.prod(),force:g.force(),fees:g.fees(),unlocked:Object.keys(g.D).filter(k=>!g.lock(k)&&!g.level(k))});
 assert.equal(g.heads(),[0,8000,24000,56000,112000][i]);stats.seeds++;
 for(const id of g.routes)for(const members of parties){
  g.s=copy(v);g.s.route=id;g.s.crew=[...members];begin();walk()
 }
 for(let id of Object.keys(g.D))for(let side of ['west','east']){
  g.s=copy(v);let r=g.row(id);const c=g.cost(id),allowed=g.canBuild(id,side),before=g.heads();const built=g.build(id,side);
  if(allowed){assert(built);stats.builds++;assert.equal(g.s.iron,v.iron-c.iron);assert.equal(g.s.lore,v.lore-c.lore);assert.equal(g.heads(),before+2000);assert.equal(g.row(id).side,r?.side||side)}
  else{assert(!built);eq(g.s,v);stats.refusedBuilds++}
  stable();
  g.s=copy(v);g.s.iron=0;g.s.lore=0;if(c.iron>0||c.lore>0){assert(!g.build(id,side));assert.equal(g.heads(),before)}
 }
 g.s=copy(v);g.s.food=0;assert(g.block());assert(!g.depart());g.relief();assert.equal(g.s.food,2);stable();
}
console.log('Seed info',samples);
for(let id of g.routes){
 let v=copy(g.seed(1));v.route=id;nextSeeds.push(v);
}
while(nextSeeds.length){
 const v=nextSeeds.shift(),last=v.log?.[0],id=last?.id||v.route,key=g.W[id].start(v.mem[id],v.visits[id]||0),keyId=key+':'+id;
 if(seenStarts.has(keyId))continue;seenStarts.add(keyId);
 for(const crew of parties)for(const scarce of [false,true])for(const watch of [false,true]){
  g.s=copy(v);g.s.route=id;g.s.crew=[...crew];g.s.rest=[0,0,0,0,0];g.s.food=scarce?1:25;g.s.iron=scarce?g.ballast():25;g.s.lore=scarce?0:12;
  if(g.rate('watch')&&!watch)g.toggle('watch');
  if(!g.rate('watch')&&watch){if(g.staffed()===g.shifts())g.toggle('orchard');g.toggle('watch')}
  begin();walk()
 }
}
assert.equal(stats.nodes.size,Object.values(g.W).reduce((a,w)=>a+Object.keys(w.nodes).length,0));
assert.equal(stats.starts.size,28);assert.equal(stats.tokens.size,8);
const report={...stats,nodes:stats.nodes.size,tokens:[...stats.tokens],starts:stats.starts.size,rests:undefined,sides:undefined,samples};

console.log(JSON.stringify({...report,samples:undefined}));
