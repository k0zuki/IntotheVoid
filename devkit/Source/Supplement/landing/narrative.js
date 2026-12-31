const phenomenon=[
 ['The reef sings in short bursts. Its brightest pearls are strung along the outer branches.',
  'Each wave tensions a thread of pearls. One keeps sounding after the water drains away. A new coral bud has formed around it.',
  'Record the intervals','The reef’s pitch falls just before a surge. The recording buys a few seconds of warning on every future crossing.','Tide warning',
  'Cut out the largest pearl','A line of buds closes behind the knife. The pearl stays warm inside your sleeve.','Living pearl',
  'Wait for the reef to shed','A thread parts at low water. You take the loose pearls and leave the new growth untouched.','Pearl thread'],
 ['The vents go quiet together. A central rock brightens, then the whole ridge exhales.',
  'Every chimney feeds the same bed of coals. Rusty flakes collect on the cold side. Orra spots a sliver of metal suspended in the updraft.',
  'Time the breaths','The changing intervals tell you how to draw air through a furnace without bellows.','Furnace draft',
  'Break the glowing seam','The vent coughs black ash. The group recovers an ingot, but the pressure in the other chimneys drops.','Fire iron',
  'Skim the cold rim','The outer scales come free between breaths. The heart keeps beating.','Tempered scales'],
 ['Blue pods hover over a flower. Fine threads draw taut whenever the wind changes.',
  'A gust lifts the flower by its roots. The blue pods take turns filling. A small knot at the stem slips one turn each time.',
  'Draw the knot in motion','The knot works as a valve. A model made with cloak thread lifts the corner of your map.','Lift valve',
  'Sever a full pod','The pod carries your pack. The flower tilts sideways and its open seeds spill into the cloud bank.','Buoyant pod',
  'Catch a drifting seed','The small seeds on the leeward side are already loose. One unfurls a pale balloon in the specimen jar.','Floating seed'],
 ['A single drop hangs inside a honey-colored crystal. The wind has scoured a circle around it.',
  'The drop grows in dry air. A lattice of hairline cracks guides moisture to the hollow. The outer crust crumbles at a touch.',
  'Trace the capillaries','A shard of pottery cut to the same pattern collects dew before you leave.','Dew collector',
  'Pry out the inner crystal','The drop falls and the hollow goes dry. You carry away a thick lens, perfectly transparent.','Salt lens',
  'Collect the overflow','The drop finally splits. You catch its smaller half and the eye begins to fill again.','Clear brine']
];
const monuments=[
 ['A broken dial rises from the water. Its green weed hangs in neat bands.',
  'The brass hand has stuck between two worn marks. The weed above each mark is a different age. There are several flood lines above your heads.',
  'Copy the water marks','A generation of storm records fits on a roll of waxed cloth. The longest interval is almost over.','Flood almanac',
  'Salvage the brass hand','The dial turns freely as the hand comes off. A century of stored tension unwinds in the sea.','Clock brass',
  'Clear the pivot','The tide turns the freed hand. A compartment opens, full of stamped harbor passes.','Harbor seal'],
 ['A bronze bell hangs above an ember pit. Its broken lip glows with every tremor.',
  'The bell’s crack runs against the casting grain. A chain pulls it just wide enough to let the bronze bend. The pit below answers your footsteps.',
  'Listen to the pit','A second, lower tone reveals a concealed branch of the cavern. Your map now shows the thin rock.','Echo map',
  'Take the bronze lip','The bell splits with a sigh. The pit swallows the smaller half. The rest is enough to cast a hundred hinges.','Bell bronze',
  'Take up the slack','Tightening one link brings the two halves into tune. Fine brass scales fall from the chain into your hands.','Tuning scales'],
 ['A torn sail is turning in a wind you cannot feel. Gold tablets are stacked beneath it.',
  'The sail points into empty air. Each ribbon matches a groove on the nearest gold tablet. The grooves weave around holes the size of your thumb.',
  'Read the ribbons in order','Held against the sky, the holes reveal safe passages between updrafts.','Air chart',
  'Strip the gold leaves','The tablet folds like paper. The wind tears the exposed ribbons loose before anyone can catch them.','Gold foil',
  'Thread the loose ribbons','With the ribbons seated, the whole stack turns. A route to a higher shelf appears in shadow.','Upper route'],
 ['A dry channel runs into a stone spiral. Blue symbols still move along its rim.',
  'Sand runs uphill inside the cut. When it covers a mark, a different one lights up. The shallowest grooves are worn smooth by passing bodies.',
  'Trace the sequence','The marks describe a path back to the surface from any depth. The last one means daylight.','Well script',
  'Lift a luminous tile','The remaining lights go dark in sequence. Your tile shines through two layers of cloth.','Luminous tile',
  'Brush out the channel','The spiral fills with clear water. An etched token slides up against the newly cleared lip.','Water token']
];
const marketNames=[['Reed exchange','The tide hoist','Channel transit','Orbital quay'],['The roof path','Chain market','Freight gallery','Inverted dock'],['The landing fork','Wind market','Upper airfield','Solar roost'],['The salt path','Spiral court','Transit coils','Helical launchway']];
const siteName=s=>s.kind==='city'?marketNames[s.m][s.age]:siteTitle(s);
const signalByHead=[
 ['ochre chevron','red pennant','amber lamp','projected eye'],
 ['paired stones','twin pennants','paired lamps','twin beacons'],
 ['resin burner','scent vane','field antenna','induction coil'],
 ['stone pipes','reed pipes','loudspeaker','resonant plate']
];
const grips=[
 ['rope loop','braided loop','sealed ring','loop of light'],
 ['stone wedge','clamp','pressure lever','force yoke'],
 ['locking pegs','gear pins','keys','tracking points'],
 ['treadle','pressure bowl','touch plate','feedback membrane']
];
const approaches=['wades over','crosses the ceiling','glides in','slides up the ramp'];
const calls=['Hold up a strip of red cloth','Raise two lights above the party','Let the wind carry a trace of resin','Tap a low note on the railing'];
const commands=['Draw a small circle with the loop','Close the jaws one notch','Touch the outer pair together','Press both sides evenly'];
const echoText=['The keeper angles the signal toward your cloth.','Two high eyes turn, one to each light.','The keeper fans the trace back to you.','The whole court vibrates in reply.'];
const civicTexts=[
 ['A freight keeper has set an empty tray beside a full one. Every load stops here.','A trader taps the empty tray, then the clasp on your satchel. Three small bags of grain sit on the other side.','A measure for a measure','Offer a clasp for the grain','The keeper weighs the metal twice and sends three sacks across. A tiny copy of the clasp is stamped on each one.','Exchange mark','3 food'],
 ['An empty stretch of road splits the queue. Something small is trapped beside the crossing.','A young courier has caught its harness in a returning cable. A keeper holds the cable steady, watching your hands.','The caught courier','Cut your pack strap to make a sling','The courier slips free. It returns with a woven strip that tightens under load, a replacement for the one you cut.','Self-tightening web','2 lore'],
 ['The outer approach is empty. Sentinels follow your steps from sheltered positions.','A guard sets a boundary marker between you. The guard’s partner copies each motion you make, almost before you finish it.','A closed border','Step back and lower your standard','The second guard lowers its own marker. A thin map of the permitted route is pushed to your feet.','Safe conduct','1 lore'],
 ['A row of small tokens lies along the edge of the crossing. Nobody steps past them.','A keeper adds a token to the line and leaves a gap for yours. Each token bears a faint impression of its maker’s grip.','A place in the record','Press a mask seal into wet clay','The keeper files the impression and hands you a twin. You can now recognize the settlement’s mark on older objects.','Witness seal','2 lore']
];
const civicIndex=s=>pick(s,'story',4);
const observation=s=>s.kind==='city'?civicTexts[civicIndex(s)][0]:(s.kind==='wild'?phenomenon:monuments)[s.m][0];
const evidence=s=>s.kind==='city'?['The central roof repeats the sign on the keeper’s station.','The raised signals cover both sides of the crossing.','The signal changes as the wind changes direction.','The keeper answers vibrations through the deck.'][s.h]:
 s.kind==='wild'?['The loose pearls have no living buds.','Fallen scales cool in the lee of the vent.','Only the leeward seeds have opened.','Two tide lines sit inside the eye.'][s.m]:
 ['There is intact metal under the weed.','A slack link lies on the ledge.','The frayed ends fit the grooves.','Water stains begin beneath the sand.'][s.m];
function result(title,text,relic,gains,act,tone='good'){return {title,text,relic,gains,act,tone}}
function story(s,step,record){
 let a=s.age,m=s.m,g=s.g,h=s.h;
 if(s.kind!=='city'){
  let row=(s.kind==='wild'?phenomenon:monuments)[m],wild=s.kind==='wild';
  let opts=[
   [row[2],result('A field record',row[3],row[4],'2 lore','sample')],
   [row[5],result('A costly specimen',row[6],row[7],wild?'2 supplies':'3 iron','sample','scar')],
   ['Look closer','inspect']
  ];
  if(step==='inspect')return {title:'Closer inspection',text:evidence(s)+' '+(wild?'You have time for one careful collection.':'The mechanism still carries a load. You could try to set it right.'),opts:[
    [row[8],result(wild?'A clean sample':'Working again',row[9],row[10],wild?'1 supply · 1 lore':'1 iron · 1 lore','repair')],
    opts[0],opts[1]
  ]};
  return {title:siteTitle(s),text:row[1],opts}
 }
 const i=civicIndex(s),row=civicTexts[i],tech=grips[g][a],sig=signalByHead[h][a],rev=record?.tone==='scar',bond=record&&!rev;
 const success=result('An open crossing',row[4],row[5],row[6],'gift');
 const method=['Pull the '+tech,'Squeeze the '+tech,'Work the '+tech,'Press the '+tech][g];
 const cargo=['woven cradle','chain hoist','freight car','transfer capsule'][a];
 const ack=echoText[h]+' The keeper turns the '+tech+' toward you.';
 const unsafe=result('The crossing closes',['The full tray tips into the return chute. The keeper takes the empty one away.','The cable snaps taut. The keeper pushes you back and calls the others to lift the courier.','The outer guard brings down a shutter. You have time to retreat with your party intact.','The fresh mark splits the nearest token. The keeper gathers the pieces and retreats.'][i],'Passage refused','No cargo','blocked','scar');
 const learn=result('The keeper’s lesson','The '+cargo+' stops exactly level with your feet. The keeper repeats the motion until your mason can do it alone.', ['Counterweight','Ratchet','Relay sequence','Docking routine'][a],'2 lore','repair');
 if(step==='signal'||step==='reconcile')return {title:'An answer',text:(step==='reconcile'?'The keeper takes your salvage as restitution. ':'')+ack+' The '+cargo+' begins to move. A second touch will stop it.',opts:[[commands[g],learn],[row[3],success],['Try to board while it moves',unsafe]]};
 if(step==='inspect')return {title:'A moment to watch',text:evidence(s)+' '+knowledge.g[g][a+1],opts:[[calls[h],'signal'],[row[3],success],[method+' immediately',unsafe]]};
 if(step==='show')return {title:'A familiar mark',text:'The keeper recognizes the drawing of the '+siteTitle(minor(s)).toLowerCase()+'. A second line appears beside yours, extending into a place the delegation has yet to visit.',opts:[['Trade copies of the chart',result('A shared route','The keeper includes a local guide to reading the '+sig+'. The two halves of the chart fit together.','Joint survey','3 lore · 1 food','gift')],[row[3],success]]};
 if(rev)return {title:'The keeper knows',text:'The keeper touches the missing piece on a carving of the '+siteTitle(minor(s)).toLowerCase()+', then points directly at your pack. Everyone else has gone inside.',opts:[['Return the salvage','reconcile'],['Keep it and withdraw',result('A broken introduction','The keeper bars the crossing. The specimen stays in your pack.','Border closed','No trade','blocked','scar')]]};
 let opts=[[row[3],success],['Watch the '+sig,'inspect'],[method+' immediately',unsafe]];
 if(bond&&record.tone!=='returned')opts.unshift(['Show the field sketch','show']);
 return {title:row[2],text:'A local '+approaches[m]+'. '+row[1],opts}
}
