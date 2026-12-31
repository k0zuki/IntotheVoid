process.chdir(__dirname);require('../party.js');const assert=require('node:assert/strict');
const {fields,tools,examples,roll}=Parties;let prev=examples[0],rolls=0,n=0;
const tested=new Set(),masks=new Set(),shapes=new Set();
for(let i=0;i<16384;i++){
 const locked=new Set([0,1,2,3,4,5].filter(n=>(i & (1<<n))!==0));tested.add([...locked].join(''));
 const before=JSON.stringify(prev),seed=(Math.imul(i,1234567)^0xbadf00d)>>>0;
 const next=roll(prev,locked,seed);
 assert.equal(JSON.stringify(prev),before);assert.equal(JSON.stringify(next),JSON.stringify(roll(prev,locked,seed)));
 assert.equal(next.length,6);assert.equal(new Set(next.map(p=>p.name)).size,6);
 assert.equal(new Set(next.map(p=>p.mask)).size,6);
 next.forEach((p,j)=>{
   assert.equal(p.tool,tools[j]);assert.ok(p.name&&typeof p.name==='string');
   if(locked.has(j))assert.deepEqual(p,prev[j]);
   else{
     for(let [field,choices] of Object.entries(fields)){
       assert.ok(choices[p[field]]);assert.notEqual(p[field],prev[j][field]);
     }
     assert.notEqual(p.name,prev[j].name);masks.add(p.mask);shapes.add(p.height+','+p.body);n++;
   }
 });
 prev=next;rolls++;
}
console.log({rolls,lockPatterns:tested.size,unlockedCharRolls:n,masks:masks.size,buildHeightPairs:shapes.size});
