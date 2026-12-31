
const shores=[
 {name:"Reedwater",land:"Tidal marsh",built:"Reed towers on shallow piles",cause:"The tide turns against the river. A mooring post in the mud begins to lean.",tool:"The village has a spare length of braided sedge. A Reader can ask for it in the local knot language.",job:"Reader",act:"Tie a request for a second line",effect:"The weavers recognise the knot. A second hawser comes down from the houses. It smells of crushed grass.",teaching:"the three-turn splice",aid:"The weavers send a passenger sling to the outer bank."},
 {name:"Hanging Reach",land:"Flooded gorge",built:"Cliff cranes and woven lifts",cause:"Water thunders down the gorge. The cliff winch has seized, leaving the shore post to carry both loads.",tool:"The empty hook still sways. A Mason could clear the brake and use the crane.",job:"Mason",act:"Free the cliff winch",effect:"Your Mason taps a stone out of the brake. The crane takes the strain, creaking all the way up the cliff.",teaching:"the stone brake",aid:"A crane lowers a wicker cage for the stranded families."},
 {name:"The Sluices",land:"Desert reservoir",built:"Masonry locks and capstans",cause:"An upstream lock opens out of turn. Both barges jerk hard against a single iron post.",tool:"Two brass whistles hang beside the locks. A Warden can sound the emergency stop.",job:"Warden",act:"Signal the lock guard",effect:"Three shrill notes. The gate drops and the water settles so fast the rafts come knocking together.",teaching:"the lock calls",aid:"The keeper runs the gates backwards to bring the families in."},
 {name:"White Sound",land:"Sheltered lagoon",built:"Shell vaults on a tidal shelf",cause:"The wind swings round the palace. A sudden swell pulls the common mooring loose from the shell bed.",tool:"A section of living shell clamps shut when touched. A Medic could coax it around a new anchor.",job:"Medic",act:"Set an anchor in the living reef",effect:"A gentle touch under the lip of a shell and the reef folds around the anchor. Its slow pulse travels up the ropes.",teaching:"the pulse of living shell",aid:"The pilots guide the nursery through the hidden channels in the reef."}
];
const roles=['Reader','Mason','Warden','Medic'];
const booms=['Open water','Nursery side','Fishery side'];
function hash(seed,key){
 let v=2166136261;
 for(const c of seed+'|'+key)v=Math.imul(v^c.charCodeAt(0),16777619);
 v=Math.imul(v^(v>>>15),2246822519);
 return (v^(v>>>13))>>>0
}
function generate(seed){
 const pick=(key,n)=>hash(seed,key)%n, site=pick('coast',4), shore=shores[site];
 const stock=pick('harvest',2)+1, nurseryLoad=pick('families',2)+1, witnesses=pick('observer',2)?'fishers':'families';
 const nurseryLeft=pick('berth',2)===1;
 const boom=pick('breakwater',3);
 const preferred=pick('specialist',4);
 return {seed,site,shore,stock,nurseryLoad,witnesses,nurseryLeft,boom,preferred,
   nursery:nurseryLeft?27+pick('n',7):69+pick('n',7),net:nurseryLeft?69+pick('f',7):27+pick('f',7),
   name:shore.name}
}
function start(w){
 return {nursery:'moored',catch:w.stock,net:'moored',family:0,fishers:0,food:0,lore:0,iron:2,injury:0,act:'',events:[],resolved:false}
}
function choices(w,job){
 return [
  ['nursery','Release the nursery','Keep the food raft tied to shore.'],
  ['fish','Release the fishery','Keep the families tied to shore.'],
  ['take','Take the catch home','Load your packs and cut the empty raft free.'],
  ['special',w.shore.act,w.shore.job+' · Use local infrastructure.',job!==w.shore.job],
  ['brace','Brace the post with your iron','Spend both ingots reserved for the colony.']
 ]
}
function judge(w,job,act){
 const state=start(w),a=choices(w,job).find(c=>c[0]===act);
 if(!a||a[3])throw Error('choice unavailable');
 state.act=act;
 const record=t=>state.events.push(t);
 let result, title;
 if(act==='special'||act==='brace'){
  state.family=1;state.fishers=1;
  record(act==='special'&&w.site===2?'Closing the lock takes the strain off both lines.':'A second support carries the extra load. Both barges stay in their berths.');
  if(act==='special'){state.lore=1;title='Local knowledge';result=w.shore.effect}
  else {state.iron=0;title='Iron in the shallows';result='You drive both ingots deep alongside the post. At the height of the surge the iron bends. The post holds.'}
 }else if(act==='nursery'){
  state.fishers=1;
  if(w.boom===1){
   state.nursery='sheltered';state.family=1;title='A soft landing';
   result='The cradle swings into the floating fence. The youngest wader sleeps through the impact. A fisher reaches over to straighten its blanket.';
   record('A boom catches the nursery. The post can carry the fishery alone.')
  }else{
   state.nursery='adrift';state.family=-1;title='Beyond the channel';
   result='The red pennant shrinks to a fleck against the far bank. All the families make it ashore there. The catch hangs safely from the post beside you.';
   record('No boom lies in the nursery’s path. The current carries the families to the outer bank.')
  }
 }else{
  state.family=1;
  const safe=w.boom===2;
  state.net=safe?'sheltered':'lost';
  record(safe?'The fishery drifts up against the boom.':'The fishery passes the end of the pier and is swept away.');
  if(act==='take'){
    state.food=w.stock*3;state.catch=0;state.witness=w.witnesses;
    if(w.witnesses==='families')state.family=-1;
    state.fishers=w.witnesses==='fishers'?-2:0;
    title='Full packs';
    result='The fish go into your packs. The nursery settles against its mooring. '+(w.witnesses==='fishers'?'The fisher on shore presses a wet handprint onto your sleeve.':'The keeper folds a small wing across the eyes of the nearest child.');
    record('Your packs gain the exact stock removed. The '+w.witnesses+' can identify you.');
  }else if(safe){
    state.fishers=1;title='Caught by the boom';
    result='The fishery skims across the water. A float cracks against the boom. The baskets come to rest a little way downstream, still heavy with fish.';
    record('The boom preserves the entire harvest. Both groups benefit.')
  }else{
    state.catch=0;state.fishers=-1;title='An empty winter';
    result='A row of small faces rises above the cradle rail. Behind them the fish cages roll over one by one. A few silver backs break the surface, then vanish.';
    record('The catch was aboard the lost raft. The nursery is safe.')
  }
 }
 if(!state.catch)record(w.stock===1?'No reserve left. A food shortage follows.':'The reserve granary can feed the village for a month.');
 state.title=title;state.text=result;return state
}
function followUp(w,s){
 const list=[
  ['rescue',s.nursery==='adrift','The outer bank','The morning boats have landed. The fishers saved you a basket. Across the channel, the nursery is still on the same exposed spit of land where you left it.',[['tow','Spend a bar of iron on a towline'],['sell','Take the basket and leave them there']]],
  ['accused',s.witness==='fishers','Your handprint','The same fisher holds up a wet palm. '+(w.stock===1?'An empty ration line winds down to the shore.':'The reserve bins have been opened early.')+' A child sets a small bowl at your feet.',[['return','Return the entire catch'],['keep','Keep the food and accept a ban']]],
  ['secret',s.witness==='families','A private reckoning','The nursery keeper meets you alone. '+(w.stock===1?'The last communal pot has gone cold.':'The reserve will last a month.')+' The keeper draws a fish on your pack, then points to a line of empty bowls.',[['return','Return the entire catch'],['keep','Carry it home in silence']]],
  ['hunger',s.catch===0&&w.stock===1,'Bowls turned over','The cradle is safe. Every family has put its bowl upside down on the landing. The last fish went to the children yesterday.',[['kitchen','Send 2 food from the Weighhouse'],['trade','Give the fishers iron for new hooks']]],
  ['salvage',s.catch===0,'The spare harvest','The fishers opened their reserve. They have a month to rebuild. A parent brings you a jar of dark varnish and a sketch of a new hull.',[['trade','Give the fishers iron for new hooks'],['study','Copy the hull design and go']]],
  ['gift',s.family>0&&s.fishers>0,'An extra place','A tiny place has been set for each visitor. One fisher gestures to a fresh catch from the morning boats. A keeper offers to teach you '+w.shore.teaching+'. The Stair will close before you can do both.',[['share','Accept a share of the catch'],['learn','Spend the afternoon learning']]]
 ];
 return list.find(item=>item[1])
}
function resolve(w,s,move){
 const t={...s,resolved:true,events:s.events.slice()};
 const f=followUp(w,s);
 if(!f[4].some(c=>c[0]===move))throw Error('invalid follow-up');
 const actions={
 tow(){t.iron--;t.nursery='moored';t.family=0;t.text='Your iron anchors the towline. '+w.shore.aid+' The red pennant is back at the landing. The parents take their children indoors without looking back.'},
 sell(){t.food+=3;t.text='A basket of fresh fish feeds the lower terraces at home. Across the channel, someone lights a fire under the nursery roof.'},
 return(){t.food=0;t.catch=w.stock;t.fishers=0;t.family=0;t.text='You hand back every basket. The waders lay the catch on the shore racks to smoke. The keeper unties your boat, a courtesy you had not expected.'},
 keep(){t.banned=s.witness==='fishers';t.text=t.banned?'A watch takes up position at the landing. Your masks are carved into a warning board.':'The fishers still blame the water. The keeper moves the nursery out of sight of your landing.';if(!t.banned)t.nursery='hidden'},
 kitchen(){t.food-=2;t.fishers=0;t.text='Two sacks leave the Weighhouse. For the first time since your arrival there is steam on the landing.'},
 trade(){t.iron--;t.fishers=0;t.text='The first hooks are fitted to borrowed boats. You leave before the next tide.'},
 study(){t.lore+=2;t.text='At home the copyists build a scale model. Here, the fishers begin again with borrowed tools.'},
 share(){t.food+=3;t.text='Your delegation eats its first meal on the water. One basket from the dawn boats goes home, packed in wet leaves.'},
 learn(){t.lore+=3;t.text='By evening, both delegates can demonstrate '+w.shore.teaching+'. A small mask bobs in the water to see you off.'}
 };
 actions[move]();t.title='At the Weighhouse';const reason={rescue:'The nursery is still stranded, so its rescue takes priority.',accused:'A fisher saw the theft. The guild recognises you.',secret:'Only the keeper saw the theft. The guild still blames the current.',hunger:'The village has lost its catch and has no reserves.',salvage:'Grain in storage buys time to rebuild the fleet.',gift:'Both groups are safe and willing to share what they have.'};t.events.push('“'+f[2]+'” · '+reason[f[0]]);return t
}

