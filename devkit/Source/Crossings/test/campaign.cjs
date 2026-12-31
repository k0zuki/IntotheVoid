const {g,copy,eq,assert}=require('./state.cjs');
function okay(){
 assert.equal(g.s.step,null);
 for(let good of g.goods)assert(g.s[good]>=0&&Number.isInteger(g.s[good]));
 assert(new Set(g.s.rows.map(r=>r.id)).size===g.s.rows.length);
 assert(g.shifts()>=g.staffed());
 assert(g.countSide('west')<=6&&g.countSide('east')<=6);
}
function visit(route,crew,actions,last){
  g.s.route=route;g.s.crew=crew;assert.equal(g.block(),'');assert(g.depart());const initial=g.s.step.key;
  for(let j of actions){assert(g.node().choices[j]);assert(g.test(g.node().choices[j]).allowed,'Choice '+g.s.step.key+' '+j);g.choose(j)}
  assert.equal(g.s.step.key,last);assert(g.node().end);
  const c=g.advance(true);okay();
  return {route,from:initial,to:last,amt:c.changes}
}
let played=[];
played.push(visit('reed',[0,1],[0,2,1],'winch'));assert(g.has('Tide kin'));
played.push(visit('lung',[0,1],[0,0,0,1],'graft'));assert(g.has('Honeydark graft'));
assert(g.build('graft','west'));assert(g.build('tide','east'));assert.equal(g.heads(),12000);
played.push(visit('salt',[0,1],[1,1],'calendar'));assert(g.has('Salt calendar'));
played.push(visit('veil',[2,1],[1,1,0,2],'bridge'));assert(g.has('Far window'));
played.push(visit('kiln',[0,1],[0,0,1,0],'free'));assert(g.has('Hinge dies'));
played.push(visit('scale',[0,1],[0,2,2,0],'pair'));assert(g.has('Sun garden'));
assert.equal(g.s.crossed,6);assert.deepEqual(Object.keys(g.s.visits).sort(),['kiln','lung','reed','salt','scale','veil']);
const snapshots=[{p:g.heads(),cycle:g.s.cycle}];
function record(){if([24000,56000,112000,120000].includes(g.heads()))snapshots.push({p:g.heads(),cycle:g.s.cycle,prod:g.prod()})}
function settle(id,side){
 let turns=0;
 while(!g.cover(g.cost(id))){g.advance();okay();assert(++turns<25,'not enough resources for '+id)}
 assert(g.build(id,side),id+' failed');okay();record();
}
for(let [id,side] of [['archive','west'],['infirmary','east'],['granary','west'],['ballast','east'],['listening','west'],['guest','east']])settle(id,side);
assert(g.toggle('watch'));assert.equal(g.staffed(),7);
let before=g.s.lore;g.s.route='veil';g.listen();g.listen();assert.equal(g.s.lore,before-1);assert(g.s.listened.veil);
before=g.s.food;let iron=g.s.iron;g.host('reed');assert.equal(g.s.iron,iron-1);assert.equal(g.s.food,before+3);g.host('reed');assert.equal(g.s.food,before+3);
before=g.s.food;g.storeGrain(true);g.storeGrain(true);assert.equal(g.s.food,before-3);assert.equal(g.s.reserve,3);g.storeGrain(false);assert.equal(g.s.food,before);g.storeGrain(true);
while(!g.storm())g.advance();assert.equal(g.upkeep(),g.hunger());g.advance();assert.equal(g.s.reserve,0);
for(let tier=2;tier<=5;tier++){
 for(let id of ['glasshouse','foundry','archive','infirmary','orchard','watch','granary','ballast','listening','guest','graft','tide'])settle(id,g.row(id).side)
}
assert.equal(g.heads(),120000);assert.equal(g.s.shortages,0);assert.equal(g.s.rows.length,12);
played.push(visit('reed',[2,1],[0,1],'betray'));assert.equal(g.output('tide',5).food,0);assert(!g.contacts().includes('reed'));
played.push(visit('reed',[2,1],[1],'pardon'));assert(g.contacts().includes('reed'));
played.push(visit('reed',[2,1],[0,1],'winch'));assert.equal(g.s.mem.reed,'ally');assert(g.has('Tide kin'));assert.equal(g.s.tokens.filter(v=>v==='Tide kin').length,1);
played.push(visit('lung',[3,1],[0,2],'strip'));assert.equal(g.s.mem.lung,'husk');
played.push(visit('lung',[3,1],[0,1],'revive'));assert.equal(g.s.mem.lung,'orchard');
played.push(visit('scale',[3,1],[0],'feast'));
played.push(visit('kiln',[2,1],[1],'oven'));
played.push(visit('veil',[2,1],[1],'divide'));
played.push(visit('salt',[3,1],[0,0],'setline'));
console.log('played',played,'snapshots',snapshots);
