/* Run with Node.js 18+ in the full handover to refresh the story transcription.
   Optional arguments are the source folder and a different destination folder.
   Only the numbered chapters, City.md and Encounter-index.md are generated. */
const path=require('node:path'),fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const src=path.resolve(process.argv[2]||path.join(__dirname,'../../Source/Crossings'));
const dst=path.resolve(process.argv[3]||__dirname);
fs.mkdirSync(dst,{recursive:true});
const {g}=require(path.join(src,'test/state.cjs'));
const report=JSON.parse(cp.execFileSync(process.execPath,[path.join(src,'test/story.cjs')],{encoding:'utf8'}));
const get=f=>fs.readFileSync(path.join(src,f),'utf8');
const read=f=>'../../Source/Crossings/'+f;
const filenames=g.routes.map((id,i)=>'0'+(i+1)+'-'+g.W[id].name.replaceAll(' ','-')+'.md');
const ref=id=>filenames[g.routes.indexOf(id)];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9 -]/g,'').trim().replace(/ /g,'-');
const code=s=>String.fromCharCode(96)+s+String.fromCharCode(96);
const link=(text,url)=>'['+text+']('+url+')';
const write=(k,l)=>fs.writeFileSync(path.join(dst,k),l.join('\n\n').trim()+'\n');
function table(head,rows){return [head,head.map(()=>'---'),...rows].map(row=>'| '+row.map(v=>String(v).replaceAll('|','\\|')).join(' | ')+' |').join('\n')}
const list=a=>a.map(t=>'- '+t).join('\n');
const nav='[Crossings](README.md) · [Rules](Rules.md) · [City](City.md) · [Encounter index](Encounter-index.md)';
const effects=(n)=>g.goods.filter(k=>n[k]).map(k=>(n[k]>0?'+':'−')+Math.abs(n[k])+' '+k);
const scripts=g.routes.map(id=>g.W[id]);
const stats=(m)=>[m.nodes,m.decisions,m.choices,m.endings,m.clues,m.roleGates,m.failures,m.distinctStarts,m.enumeratedRoutes];
const tally=report.total;
const idx=['# Encounter index',nav,
'**Full spoilers.** Choose any world or gift below. Each world opens with its first visit, return conditions and a route to a lasting gift. Follow the links in each choice table to read the next scene. All player-facing passages, teasers, Listening House signals, observations, specialist readings and choice labels come directly from the shipped [story data]('+read('story.js')+'). The notes and summaries describe their use in play.',
'## Coverage',
table(['World','Nodes','Decisions','Choices','Outcomes','Clues','Role gates','Force checks','Starts','Paths'],[...scripts.map(w=>[link(w.name,ref(w.id)),...stats(report.worlds[w.id].metrics)]),['**All six**',...stats(tally)]]),
'Each decision has two to four choices. Force checks have separate success and failure targets. The 64 clues count specialist readings. There are also 24 general observations and six advance signals. A start is a distinct initial scene, including return visits. A path is a distinct sequence of nodes across starts, assuming the player can afford the actions. Different actions that lead through the same nodes count once. Outcome counts refer to story nodes. Withdrawal is a separate system action.',
'## Lasting gifts',
table(['Gift','Acquisition scenes'],Object.keys(g.prizes).map(k=>[k,scripts.flatMap(w=>Object.values(w.nodes).filter(n=>n.end?.token===k).map(n=>link(n.title,ref(w.id)+'#'+slug(n.title)))).join(' · ')])),
'See [Rules](Rules.md#lasting-gifts) for the effects and conditions of each gift.',
'## Specialist access',
table(['Role','Role-dependent choices','Specialist readings'],g.partyList.map(([_,k])=>[k,report.roleGates[k],scripts.flatMap(w=>Object.values(w.nodes).flatMap(n=>n.clues||[])).filter(([s])=>s===k).length])),
'In addition, eight choices test force 3 and three test force 4. Failing a test sends the party to a different node. The delegation can inspect a clue and choose an unrelated option.',
'## How to update these records',
'Run the following command from this directory in the extracted handover, using Node.js 18 or later.',
'```sh\nnode extract.cjs\n```',
'This runs the shipped story test, then replaces this index, the six numbered chapters and the city catalogue. Review the hand-written interpretation and the six example paths if the script changes. The implementation and the game tests remain in [Source/Crossings]('+read('README.md')+').'
];
write('Encounter-index.md',idx);
const notes=[
 'The waders use a sinking bowl to time a communal lift. A hand that stops the bowl can cause the very injury it meant to prevent. The same iron shells become a winter meal, a nursery or a building material depending on what the party takes.',
 'The ninth furnace keeps dead workers on the rolls. The crew can appeal to a rule of hospitality, take profitable freight or participate in a change of government. Choosing the quieter tunnel makes the accounting personal before the crew meets an officer.',
 'A buried town left behind a way to fish for moving metal. The metal follows the crew’s nails. Preserving a mechanism creates a repeatable fishery, while tearing it out can flood the shore even when the party wins the strength check.',
 'White dust, amber syrup and a synchronized brood share a breathing cycle. A large harvest can leave the forest empty. Protecting the brood can start a food district back on Lif Khuf. A depleted world still contains a way to restore it.',
 'At a market that sells sunlight, Eri wants to buy the shadow of a mask. His experiments open a second economy of shade. The party can serve as customer, sponsor, student, teacher, investigator or accomplice.',
 'The white rays fire at reflections that move before the travelers do. The apparent targets have an independent claim to life. A frame can become shelter, a way to listen or a route for additional visitors to Lif Khuf.'
];
const paths=[[0,2,1],[0,0,1,0],[1,1],[0,0,0,1],[0,2,2,0],[1,1,0,2]];
let totalBodies=0,totalLabels=0,totalReadings=0;
for(const [ix,w] of scripts.entries()){
 const m=report.worlds[w.id], first=w.start(null,0),nodes=w.nodes;
 function point(k){return link(nodes[k].title,'#'+slug(nodes[k].title))}
 const from=Object.fromEntries(Object.keys(nodes).map(k=>[k,new Set()]));
 for(const [k,n] of Object.entries(nodes))for(const [,target,,failure] of n.choices||[]){from[target].add(k);if(failure)from[failure].add(k)}
 let key=first;const sample=paths[ix].map(j=>{const [label,target]=nodes[key].choices[j];key=target;return label});
 assert(nodes[key].end.token);
 const crew=ix===5?'Orra and Kes':'Ilo and Kes';
 const next=w.start(null,1);
 const r=[['First crossing',point(first)],...m.memories.map(mem=>[g.memory[mem]+' '+code(mem),point(w.start(mem,1))]),['Any other return',point(next)]];
 const area=ix%2?'lower':'upper',col=ix%2?'right':'left',level=Math.floor(ix/2);
 const a=['# '+w.name,nav,
 '**'+w.tag+'** · '+code(w.id)+' · '+m.metrics.decisions+' decisions · '+m.metrics.endings+' outcomes',
 notes[ix],
 '## Approach',
 '**Before departure**',
 '> '+w.teaser,
 '**Listening House**',
 '> '+w.listen,
 '## Entry points',
 table(['World memory','Opening scene'],r),
 '**One tested route with '+crew+'**',
 sample.join(' → ')+' → '+point(key)+' → **'+nodes[key].end.token+'**.',
 '**Illustrations** · '+link('Landscape',read('art/arrivals.webp'))+' in row '+(level+1)+', '+col+' column · '+link('Encounter',read('art/meet'+level+'.webp'))+' in the '+area+' half'+(ix===0?' · '+link('Grand Void destination plate',read('art/red-thread.webp')):'')+'.',
 '## Decisions',
 'Read each choice across to its destination. Negative rewards appear as required supplies on the final choice. Positions use percentages from the left and top of the image. A matching delegate replaces the ordinary observation with a specialist reading. Additional assessments later in the story are only available to that delegate.'
 ];
 for(const ends of [false,true]){
  if(ends)a.push('## Outcomes','These amounts are the authored base values on return. Apply [existing gifts and city modifiers](Rules.md#settlement) afterward. When no change to world memory is listed, the old memory stays in effect. Completing even a zero-reward outcome counts as a visit.');
  for(const [k,n] of Object.entries(nodes)){
   if(Boolean(n.end)!==ends)continue;
   totalBodies++;
   a.push('### '+n.title,code(w.id+'.'+k)+' · '+(from[k].size?'From '+[...from[k]].map(point).join(' · '):'Entry point'),'> '+n.text);
   if(n.end){
    const e=n.end,u=effects(e);
    if(e.hurt)u.push(e.hurt+' '+(e.hurt===1?'injury':'injuries'));
    if(e.token)u.push('gift **'+e.token+'**');
    if(e.mem)u.push('set **'+g.memory[e.mem]+'** '+code(e.mem)+' → next visit '+point(w.start(e.mem,1)));
    a.push(u.length?u.join(' · ')+'.':'No change to supplies, injuries, gifts or memory.');
   }else{
    const clues=n.clues||[];totalReadings+=clues.length;
    if(k==='land'||k==='overview'){
     const spots=k==='land'?w.spots:w.overviewSpots;
     a.push(table(['Detail and position','Ordinary observation','Specialist reading'],spots.map(([x,y,label,reading],j)=>[label+' ('+x+'%, '+y+'%)',reading,'**'+clues[j][0]+'** · '+clues[j][1]])));
    }else if(clues.length){
     a.push(list(clues.map(([role,t])=>'**'+role+'** · '+t)));
    }
    const fail=n.choices.some(c=>c[3]);
    const cells=n.choices.map(([label,target,req,f],j)=>{
     totalLabels++;
     const gate=req?req.replace('force:','Force '):'';
     const cost=effects(nodes[target].end||{}).filter(t=>t.startsWith('−')).map(t=>t.slice(1));
     const limits=[gate,...cost].filter(Boolean).join(' · ');
     return [(j+1)+'. '+label,limits||'—',point(target),...fail?[f?point(f):'—']:[]]
    });
    a.push(table(['Action','Requires',fail?'Success or ordinary result':'Next',...fail?['Insufficient force']:[]],cells));
   }
  }
 }
 a.push('[Entry points](#entry-points) · [Decisions](#decisions) · [Outcomes](#outcomes) · [All worlds](Encounter-index.md)');
 const doc=a.join('\n\n');
 for(const n of Object.values(nodes)){
  assert(doc.includes(n.text));for(const c of n.choices||[])assert(doc.includes(c[0]));for(const c of n.clues||[])assert(doc.includes(c[1]));
 }
 write(ref(w.id),a);
}
assert.equal(totalBodies,tally.nodes);assert.equal(totalReadings,tally.clues);assert.equal(totalLabels,tally.choices);
console.log({totalBodies,totalReadings,totalLabels});
const vm=require('node:vm');
const env=vm.createContext({window:{}});
vm.runInContext(get('buildings.js'),env);
const U=get('ui.js'),M=get('main.js'),G=get('game.js');
const obj=U.slice(U.indexOf('function objectives()'),U.indexOf('function journal()'));
const goals=vm.runInNewContext(obj+'; objectives()',g);
const offers=vm.runInNewContext('('+U.match(/const hostDeals=(\{[^\n]+\})/)[1]+')');
const requests=vm.runInNewContext('('+G.match(/const asks=(\{[^\n]+\})/)[1]+')');
const panel=M.slice(M.indexOf('function guide()'),M.indexOf('function supplies()'));
const chapter=[...panel.matchAll(/<h3>\$\{ic\([^)]+\)\}([^<]+)<\/h3><p>([^<]+)<\/p>/g)];
assert.equal(chapter.length,6);
assert.equal(goals.length,7);
const city=['# The Weighhouse on Lif Khuf',nav,
'This is the wording of the Crossings build. Older district catalogue entries describe the initial level. For the exact in-game effects at higher levels, see [Rules](Rules.md#districts).',
'## Life on the Stair',
'> '+panel.match(/<p class="prose">([^<]+)<\/p>/)[1],
...chapter.flatMap(([,h,t])=>['### '+h.trim(),'> '+t]),
'## Delegation',
table(['Akhu','Specialty','In-game description'],g.partyList),
'The [portrait sheet]('+read('art/faces.webp')+') follows this order. The city sends two delegates. The Envoy belongs to the later sprite study.',
'## District catalogue',
'The [founding sheet]('+read('art/founding.webp')+') includes the first six districts and the [expansion sheet]('+read('art/expansion.webp')+') includes the next six. The stage label comes from the district data. Unlocks depend on the rules in the city.',
...Object.values(g.D).flatMap(d=>['### '+d.name,code(d.id)+' · '+d.stage,'> '+d.description,'> '+d.effect]),
'## Requests at Guest Court',
table(['World','Visit','Request','Give','Receive'],Object.entries(offers).map(([k,[pay,take,name]])=>[g.W[k].name,name,requests[k][2],'1 '+pay,'2 + court level in '+take])),
'Each alliance uses the same four-cycle cooldown. The [rules reference](Rules.md#visitors) specifies which relationships qualify.',
'## Lasting gifts',
table(['Gift','Journal text'],Object.entries(g.prizes)),
'See the [encounter index](Encounter-index.md#lasting-gifts) for every scene that can award a gift.',
'## Journal goals',
table(['Goal','Journal text'],goals.map(([title,ok,text])=>[title,text])),
'## Other journal passages',
'**Empty packs**',
'> The delegation retreated while the passage still held.',
'**The winter vault**',
'> The keepers opened the seed reserve to feed the street.',
'**Routine cycle**',
'> The shifts brought their yield to the Weighhouse.',
'**Journal copy with changing values**',
'The bracketed words stand in for the values supplied by the city at that moment.',
list([
 '2,000 Akhu settle in the [side] wing. The city now houses [population].',
 'The Ballast House recovered [amount] iron.',
 '[Names] out for two cycles.',
 'The Granary covered [amount] of the 3 extra rations needed during the storm.',
 'The storm consumed 3 extra food.',
 'The kitchens lacked [debt] food and burnt [paid] iron for heat.',
 'You traded 1 [resource] for [amount] [resource].'
]),
'## Art coordinates',
'The source uses top-left coordinates in pixels. Width and height describe the rectangle to crop. Choose a sheet to view its complete artwork. The live rendering table in [city.js]('+read('city.js')+') duplicates the district rectangles in [buildings.js]('+read('buildings.js')+'). Update both tables together if a sheet changes.',
table(['Item','Sheet','Left','Top','Width','Height'],Object.entries(env.window.SHEETS).map(([id,{sheet,region}])=>[code(id),link(sheet,read('art/'+sheet+'.webp')),...region])),
'## Encounter coordinates',
'The wide rectangles are 832 × 303. Close rectangles are 1,246 × 618. Input to the table is the zero-based route order in [game.js]('+read('game.js')+'). The portrait atlas uses five equal-width columns. The transition into Red Thread uses a separate [destination plate]('+read('art/red-thread.webp')+'). Other destinations use a centered 16∶9 crop of the wide art for the final part of the gate animation.',
table(['Destination','Wide sheet','Left','Top','Close sheet','Left','Top'],scripts.map((w,j)=>[link(w.name,ref(w.id)),link('arrivals',read('art/arrivals.webp')),4+840*(j%2),4+312*Math.floor(j/2),link('meet'+Math.floor(j/2),read('art/meet'+Math.floor(j/2)+'.webp')),4,4+627*(j%2)])),
'View the [first street]('+read('art/lif-khuf.webp')+'), [foundation]('+read('art/foundation.webp')+') and [threshold]('+read('art/threshold.webp')+') for the remaining city and crossing backgrounds.'
];
write('City.md',city);
