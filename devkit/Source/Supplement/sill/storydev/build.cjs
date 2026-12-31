const fs=require('fs');
process.chdir(__dirname);
const src=f=>fs.readFileSync('../'+f+'.js','utf8');
let source=['people','wilds','wonders'].map(f=>src(f).trim().replace(/\}\)\n\nworld/g,'});\n\nworld')).join(';\n\n')+';\n';
let additions=fs.readFileSync('arrivals.js','utf8');
const pairs=[
 ['The children have grown. One ties your pack shut with the knot you used to teach them.','One of the children ties your pack shut with the knot on your belt.'],
 ['The black crystals','The black crystals'],
 ['You cut a delegate free of the cord with two fingers dislocated.','The cord dislocates two fingers before you can cut it loose.'],
 ['The buckle pulls a black fist of iron through the crust.','Your bait pulls a black fist of iron through the crust.'],
 ['a child taps it on a spoon and every sample in the infirmary trembles.', 'a child taps it on a spoon and every sample jar on the table trembles.'],
 ['You dig two delegates out of the collapsed fans and carry them up the Stair.','Both of you crawl out from under the collapsed fans with bruised ribs.'],
 ['By evening your infirmary has a new way to store fresh broth.','By evening the kitchens have a new way to store fresh broth.'],
 ['Ask for a lesson instead','Ask if his family takes apprentices'],
 ['The child takes off a tall hat. Under it, two horns curl with age.', 'The small gardener takes off a tall hat. Under it, two horns curl with age.'],
 ['The last of its kind','One life among doubles'],
 ['Another delegate rises through the surface wearing your mask. The copy shows you a scar under its glove. You remember getting it. Inside your head, in your own voice, it asks which of you gets to go home.', 'Two figures rise through the surface wearing your masks. One shows you a scar under its glove. You remember getting it. Inside your head, in your own voice, it asks which of you gets to go home.'],
 ['Talk to the faces','Offer the faces a hand'],
 ['The rays remember the fight.', 'The rays remember the fight.'],
 ['The little pale shells are brood stock.', 'The little pale shells are brood stock.'],
 ['Study the nursery\',\'lesson\',\'Reader','Study the nursery\',\'nursery\',\'Reader'],
 ['    dive:{', "    nursery:{title:'One in six',text:'The families return every sixth mussel to the lines. You learn to spot the ones that will breed, and leave the nursery a little richer than you found it.',end:{food:3,lore:2,mem:'ally',token:'Tide kin'}},\n    dive:{"],
 ['The children want to take you diving for its first harvest.', 'The children want to take you diving for its first harvest.'],
 ['where your breath','where your breath'],
];
for(const [a,b] of pairs){if(a===b)continue;if(!source.includes(a))throw Error(a);source=source.replace(a,b)}
const mod=[
 ['[69,31,','[68,44,'],
 ['[36,75,','[40,78,'],
 ['[68,32,','[58,27,'],
 ['[28,73,','[39,86,'],
 ['[32,24,','[51,19,'],
 ['[66,73,','[42,76,'],
 ['[25,47,','[19,19,'],
 ['[73,62,','[85,49,'],
 ['[65,34,','[59,42,'],
 ['[30,69,','[22,62,'],
 ['[69,34,','[26,19,'],
 ['[38,78,','[39,86,'],
 ["'Hand back the reed','guest'","'Hand back the reed','bankGift'"],
 ['      breathe:{',"      bankGift:{title:'Two empty hands',text:'A wader closes your fingers over one shell. You find a whole season of tide marks in the ridges on its inner face.',end:{lore:2,mem:'guest'}},\n      breathe:{"],
 ['The handrail ends in a square socket beside a row of tide marks, every seventh one cut twice.','Every seventh tide mark on the handrail is cut twice. A square socket waits at the top.'],
 ['A clear tube runs between the roots. A bead of syrup inside it is moving uphill.', 'A bead of syrup creeps up a thin tube from the roots into a hanging pod.'],
 ['Amber roots','Amber pods'],
 ['You mark the socket with a cord so you can find it next time.', 'You tie a cord to the buckle and leave it fishing in the brine.'],
 ['The pulse in your reflected wrist runs a beat ahead of your own. It keeps going when you take off the glove.', 'A pulse beats in your reflected wrist. You are wearing a glove. The hand in the water is bare.'],
 ['The last step smells of salt and wet straw.', 'The last step smells of salt and wet straw.'],
 ['The handrail ends in a square socket','The handrail ends in a square socket']
];
for(const [a,b] of mod){if(a===b)continue;if(!additions.includes(a))throw Error(a);additions=additions.replace(a,b)}
const points=src('ui').match(/const points=\{[\s\S]*?\n\};/)[0];
const intro=`/* Into the Void • Crossing stories
   Each world is selected with WORLDS[id]. Use start(memory, previousVisits)
   on entry. The first page always has key "overview". The next choice
   leads to "land" or a distinct scene. Each spot's index pairs it with a
   clue [role, reading]. Keep the general reading for other delegates.

   Choices are [action, targetKey, optionalRequirement, optionalFailureKey].
   Reader, Mason, Medic, Warden and Scout require the matching delegate.
   A force:N check below N takes the failure branch. Spend negative food
   or iron only once, on settlement. A missing end.mem preserves memory.
   Memory is scoped per world. end.hurt counts injured delegates (0–2).

   The host applies token effects once per city. Tide kin depends on an
   active Red Thread alliance. Freight stamp depends on the Kiln pact.
   Hinge dies, Salt calendar, Honeydark graft, Gill filter, Sun garden
   and Far window persist after the first award.
*/
(()=>{
'use strict';
const worlds={};
function world(w){worlds[w.id]=w}
`;
const outro=`
for(const w of Object.values(worlds)){
  const {nodes,...extra}=arrivals[w.id];
  const revisit=w.start;
  Object.assign(w,extra);
  w.spots=points[w.id];
  w.nodes={...nodes,...w.nodes};
  w.start=(memory,visits=0)=>visits>0?revisit(memory,visits):'overview';
}
window.WORLDS=worlds;
})();
`;
const lines=(intro+source+'\n'+points+'\n'+additions+outro).match(/[^\n]*\n|[^\n]+$/g);
// Apply the final editorial changes in reverse so the line offsets survive.
for (const {start,before,after} of require('./final-revisions.json').slice().reverse()) {
 if(lines.slice(start,start+before.length).join('')!==before.join('')) throw Error('Review revision at line '+(start+1));
 lines.splice(start,before.length,...after)
}
fs.writeFileSync('./story.js',lines.join(''));
