process.chdir(__dirname);
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={window:{}};vm.runInNewContext(fs.readFileSync('../story.js','utf8'),context);
const worlds=context.window.WORLDS;
const allRoles=['Reader','Mason','Medic','Warden','Scout'];
const parties=allRoles.flatMap((r,i)=>allRoles.slice(i+1).flatMap(a=>[0,1].map(s=>({roles:[r,a],force:1+Number([r,a].includes('Scout'))+2*Number([r,a].includes('Warden'))+s}))));
const field=Object.keys(worlds);
assert.equal(field.length,6);
const total={worlds:0,nodes:0,decisions:0,choices:0,endings:0,failures:0,roleGates:0,clues:0,tokenSources:0,memoryChanges:0,distinctStarts:0,enumeratedRoutes:0};
const tokens=new Set();
const roleGates={};const limitBlocked=new Set();
const result={};
for(const [id,w] of Object.entries(worlds)){
  assert.equal(id,w.id);assert.equal(w.start(),'overview');assert.equal(w.start(null,0),'overview');
  assert(w.teaser.length);assert(w.listen.length);
  for(const [spots,n] of [[w.overviewSpots,'overview'],[w.spots,'land']]){
    assert.equal(spots.length,2);
    assert.equal(w.nodes[n].clues.length,2);
    for(const [x,y,label,text] of spots){assert(x>0&&x<100&&y>0&&y<100&&label.length&&text.length)}
  }
  const metrics={...total};for(const k of Object.keys(metrics))metrics[k]=0;metrics.worlds=1;
  const nodes=Object.entries(w.nodes);
  for(const [key,n] of nodes){
    const ref=id+' '+key+' ';
    metrics.nodes++;
    assert(n.title.length&&n.text.length,ref);


    assert(!!n.end!==!!n.choices,ref);
    if(n.clues){
      for(const [role,clue] of n.clues){assert(allRoles.includes(role)&&clue.length);metrics.clues++}
    }
    if(n.choices){
      metrics.decisions++;
      assert(n.choices.length>=2&&n.choices.length<=4,ref);
      assert.equal(new Set(n.choices.map(ch=>ch[0])).size,n.choices.length);
      for(const c of n.choices){
        metrics.choices++;
        const [label,to,req,fail]=c;
        assert(label.length&&w.nodes[to],ref+label+' -> '+to);
        if(req){
          assert(allRoles.includes(req)||/^force:[1-5]$/.test(req),ref+req);
          roleGates[req]=(roleGates[req]||0)+1;
          if(req.startsWith('force:')){metrics.failures++;assert(w.nodes[fail],ref+fail)}
          else{metrics.roleGates++;assert(!fail)}
        }
        assert(!/[;:]/.test(label),ref+label);
      }
    }else{
      metrics.endings++;
      if(n.end.token){tokens.add(n.end.token);metrics.tokenSources++}
      if(n.end.mem)metrics.memoryChanges++;
      for(const [k,val] of Object.entries(n.end)){
        assert(['food','iron','lore','hurt','mem','token'].includes(k),ref+k);
        if(!['mem','token'].includes(k))assert(Number.isInteger(val)&&val>=-4&&val<=9);
        if(k==='hurt')assert([1,2].includes(val));
      }
    }
  }
  const queue=[[null,0]];
  const starts=new Set(),visited=new Set(),taken=new Set(),contexts=new Set();
  const maxes={steps:0,title:0,text:0,choice:0};
  const seenPaths=new Set();
  const travel=(key,party,path=[],root=key)=>{
    const n=w.nodes[key];
    assert(n, id+' missing '+key);
    assert(!path.includes(key),id+' loop '+key);
    contexts.add(root+' '+party.roles.join('-')+' '+party.force);
    visited.add(key);
    maxes.steps=Math.max(maxes.steps,path.length);
    maxes.title=Math.max(maxes.title,n.title.length);maxes.text=Math.max(maxes.text,n.text.length);
    if(n.end){seenPaths.add([...path,key].join('->'));if(n.end.mem)queue.push([n.end.mem,1]);else queue.push([null,1]);return}
    let free=false,any=false;
    for(const [i,[label,to,req,fail]] of n.choices.entries()){
      maxes.choice=Math.max(maxes.choice,label.length);
      if(req&&!req.startsWith('force:')&&!party.roles.includes(req))continue;
      const miss=fail&&party.force<Number(req.split(':')[1]);
      let next=miss?fail:to;
      const price=w.nodes[next].end;
      any=true;
      if(!(price?.iron<0||price?.food<0))free=true;
      taken.add(key+' '+i+(miss?'F':''));
      travel(next,party,[...path,key],root);
    }
    assert(any,id+' '+key+' blocked for '+party.roles);
    if(!free)limitBlocked.add(id+' '+key);
  };
  while(queue.length){const [mem,num]=queue.shift();const k=w.start(mem,num);if(starts.has(k))continue;starts.add(k);for(const party of parties)travel(k,party)}
  assert.equal(visited.size,nodes.length,id+' unreachable '+nodes.filter(([k])=>!visited.has(k)).map(([k])=>k));
  for(const [key,n] of nodes)for(const [i,c] of (n.choices||[]).entries()){
    assert(taken.has(key+' '+i),id+' '+key+' '+i+' unreachable'); if(c[3])assert(taken.has(key+' '+i+'F'),id+' '+key+' '+i+' fail unreachable')
  }
  metrics.distinctStarts=starts.size;
  metrics.enumeratedRoutes=seenPaths.size;
  result[id]={maxes,starts:[...starts],memories:[...new Set(nodes.map(([k,n])=>n.end?.mem).filter(Boolean))],metrics};
  for(const k of Object.keys(total))total[k]+=metrics[k];
}
assert.equal(tokens.size,8);
const report={total,roleGates,tokens:[...tokens],limitBlocked:[...limitBlocked],worlds:result};

console.log(JSON.stringify(report,null,1))
