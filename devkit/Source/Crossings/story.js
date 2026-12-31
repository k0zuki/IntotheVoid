/* Into the Void • Crossing stories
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
world({
  id:'reed', name:'Red Thread', tag:'Tidal delta',
  start:(mem,visits)=>mem==='ban'?'barred':mem==='ally'?'kin':visits?'again':'land',
  nodes:{
    land:{
      title:'The sinking bowl',
      text:'A tall wader folds its wings. A bowl floats between you, taking on water through a pinhole. Red thread circles its rim. Above, the basket towers pull up their ladders. Three small masks still bob on the mudflats.',
      clues:[
        ['Reader','Each tower has a bowl. The last one to sink is here, beside your feet.'],
        ['Scout','The tide is coming up the channels behind the small figures. Their way home will flood first.']
      ],
      choices:[
        ['Fold your arms and watch','watch'],
        ['Lift the bowl clear','lift'],
        ['Wade out to the small masks','flats']
      ]
    },
    watch:{
      title:'A signal travels upriver',
      text:'The red thread dips under. Your host opens both wings. A line of dark sails answers. The rising water lifts a vast net of iron-shelled mussels. Three children are caught on its far side.',
      choices:[
        ['Cut the net beside the children','rescue'],
        ['Raise the net from the pulley','winch','Mason'],
        ['Cut off a loaded corner','theft'],
        ['Signal the boats to ease off together','winch','Warden']
      ]
    },
    lift:{
      title:'The missing beat',
      text:'A hundred pale masks turn your way. The wader reaches past your hands, tips the bowl over and spreads its wings. A net rises late. One strand catches the soft flesh under its shell.',
      choices:[
        ['Unwind the strand by hand','unwind'],
        ['Seal the wound with clean silk','doctor','Medic'],
        ['Retreat up the Stair','empty']
      ]
    },
    flats:{
      title:'Six hands on one rope',
      text:'The small waders are children. Each has a loop of net around one wrist. They push a bone knife towards you as the flood picks up the weight of the catch.',
      clues:[['Medic','The cords have cut to the shell. Pull the net tighter and the loops will shear the wrists.']],
      choices:[
        ['Cut their wrists free','rescue'],
        ['Find the slack side of the current','winch','Scout'],
        ['Drag the catch ashore','torn','force:3','swept']
      ]
    },
    rescue:{
      title:'The cost of a cut',
      text:'The children scramble up your coats. A winter’s catch pours through the cut. In the tower, the wader divides one bowl of broth among five. A sixth bowl waits in the middle.',
      choices:[
        ['Fill it from your rations','kinship'],
        ['Copy the host’s share exactly','lesson','Reader'],
        ['Leave your bowl untouched','guest']
      ]
    },
    kinship:{
      title:'A place on the rope',
      text:'The children tie a wet red thread through each of your masks. On the way out you see your knots worked into the family ropes. The tower now counts you among its mouths.',
      end:{food:-2,lore:3,mem:'ally',token:'Tide kin'}
    },
    lesson:{
      title:'The sixth share',
      text:'Every sixth portion goes back into the water. In a reed tray under the floor, infant mussels open to feed. Your hosts send the tray home with you.',
      end:{food:3,lore:2,mem:'ally',token:'Tide kin'}
    },
    guest:{
      title:'A polite distance',
      text:'The sixth bowl is poured into the nursery under the floor. A child presses a shell into your palm. Its inner ridges record an entire year of tides.',
      end:{lore:2,mem:'guest'}
    },
    winch:{
      title:'One long breath',
      text:'You take the strain off the children. The net rises with its catch intact. A wader touches its forehead to each of your masks and shows you which mussels to keep alive for breeding.',
      end:{food:6,lore:2,mem:'ally',token:'Tide kin'}
    },
    unwind:{
      title:'Salt in the cut',
      text:'Your host folds a wing around your shoulders until the shaking stops. You learn to loosen their clever knots. One delegate carries a deep cut across the palm.',
      end:{lore:2,hurt:1,mem:'guest'}
    },
    doctor:{
      title:'A new stitch',
      text:'The wounded wader tries your stitch on a torn sail. By dusk, every family has sent a small basket of smoked mussels down to the Stair.',
      end:{food:4,lore:1,mem:'ally',token:'Tide kin'}
    },
    theft:{
      title:'The severed rope',
      text:'Enough meat for days. Behind you, the waders knot strips of your coat into the ladder ropes. At the sight of that colour, each ladder rises.',
      end:{food:7,iron:2,mem:'ban'}
    },
    torn:{
      title:'The price of the catch',
      text:'You haul the net clear. It takes the skin from two small wrists. The children flee. Nobody comes down to claim the harvest, even when you call.',
      end:{iron:4,food:4,mem:'ban'}
    },
    swept:{
      title:'Under the mesh',
      text:'The current rolls you under. A bone knife parts the net above your heads. By the time you can stand, the children have gone and the ladders are up.',
      end:{hurt:2,mem:'guest'}
    },
    empty:{
      title:'Dry ground',
      text:'One by one, the white wings close. You reach the Stair before the flood with both packs empty.',
      end:{}
    },
    again:{
      title:'Low water',
      text:'A ladder hangs just out of reach. Three small masks watch from above. Down on the flats, a new winter net is already drawing tight.',
      clues:[['Mason','One long lever could lift the outer edge.'],['Scout','There is still a dry path to the children.']],
      choices:[['Go down to the mud','flats'],['Wait for the wing signal','watch'],['Return while it is dry','empty']]
    },
    kin:{
      title:'A bowl with your knot',
      text:'The first ladder drops before you reach the flats. Your red knots are on a new nursery tower. The children want to take you diving for its first harvest.',
      clues:[['Scout','A line of bubbles marks a deep seam of shell iron.'],['Medic','The little pale shells are brood stock.']],
      choices:[['Dive with the children','dive'],['Join the communal meal','meal'],['Study the nursery','lesson','Reader']]
    },
    dive:{
      title:'What the ropes hold',
      text:'Empty iron shells hold the nursery down. A child offers you a knife. You can take the loose shells scattered in the silt, or cut a whole anchor free.',
      choices:[['Gather the loose shells','shells'],['Sever the heavy anchor','betray'],['Map the seam below','seam','Scout']]
    },
    shells:{title:'Discarded armour',text:'You come home with a sack of hollow shells and a long rope of young mussels to feed on scraps.',end:{iron:2,food:3}},
    betray:{title:'A tower adrift',text:'The current carries the nursery beyond the reef. On the shore, the children pull your red knots apart.',end:{iron:5,mem:'ban'}},
    seam:{title:'The buried reef',text:'The shells lie twenty deep under the black sand. You show the families a way to take iron without disturbing the live beds.',end:{iron:4,lore:2}},
    meal:{title:'Around the fire',text:'One of the children ties your pack shut with the knot on your belt. Inside are six days of smoked meat.',end:{food:6}},
    barred:{
      title:'Every ladder is up',
      text:'A scrap of your coat hangs from each tower. A little boat drifts towards you, empty except for a broken bone needle and a length of torn net.',
      clues:[['Reader','The two loose ends are a request for repair.'],['Mason','Soft iron drawn thin will hold through a season.']],
      choices:[['Send back a coil of wire','mend'],['Splice the net yourself','pardon','Mason'],['Turn back','empty']]
    },
    mend:{title:'A first rung',text:'The boat comes back with a single ladder rung. On the far bank, someone is taking the warning strips down.',end:{iron:-2,mem:'guest'}},
    pardon:{title:'The long splice',text:'An old wader tests the splice, then reworks the rest of the net to match. It leaves you a meal at the foot of the ladder.',end:{food:3,lore:1,mem:'guest'}}
  }
});

world({
  id:'kiln',name:'The Ninth Kiln',tag:'Industrial canyon',
  start:(mem,visits)=>mem==='ban'?'ambush':mem==='strike'?'strike':mem==='pact'?'pact':visits?'again':'land',
  nodes:{
    land:{
      title:'Declare your owner',
      text:'Armoured beetles level their rifles across the spikes. A horn crackles. “State your weight and the furnace that owns you.” Behind the checkpoint, a worker scratches a word in the slag with one hind leg. GUEST.',
      clues:[
        ['Reader','The worker has copied the word from a brass plaque above a narrow side gate.'],
        ['Warden','A second firing line covers the road from the stack gallery. A charge needs overwhelming force.']
      ],
      choices:[
        ['Claim the rights of a guest','guest'],
        ['Declare the Weighhouse as owner','manifest'],
        ['Break through the spikes','yard','force:4','rout'],
        ['Ask the worker to explain','whisper','Reader']
      ]
    },
    guest:{
      title:'Three minutes of hospitality',
      text:'The rifles lift. A clerk stamps a brass pass and starts a sandglass. “Visitors may buy, witness or petition.” The worker points to a line of small beetles filing into the mouth of a furnace.',
      choices:[['Buy a consignment of iron','trade'],['Follow the worker','whisper'],['Read the furnace rolls','rolls','Reader']]
    },
    manifest:{
      title:'An offer in duplicate',
      text:'The commandant offers you two ingots per visitor who comes through the Stair to work here. Her clerk has already added both your names to a column marked PERMANENT.',
      clues:[['Mason','The gate drive has a mechanical release beside the scales.']],
      choices:[
        ['Demand a visitor’s pass','guest'],
        ['Wedge open the scales','yard','Mason'],
        ['Hold the clerk and back away','escape','force:3','rout']
      ]
    },
    whisper:{
      title:'A name worth a body',
      text:'“Every shed shell still owes a shift. Our children serve the debts.” The worker slips you a mould for the commandant’s seal. “Stamp the rolls with this and a hundred of us walk free.”',
      choices:[
        ['Stamp the release orders','free'],
        ['Deliver the mould to the guards','inform'],
        ['Find a lawful release','rolls','Reader']
      ]
    },
    rolls:{
      title:'A debt paid twice',
      text:'The law counts each empty shell as a worker. It also entitles each worker to a ration. Nine generations of grain are waiting on paper.',
      choices:[['Trade the grain claim for freedom','free'],['Collect the arrears yourself','collect'],['Copy the records and leave','records']]
    },
    yard:{
      title:'The silent whistles',
      text:'The portcullis jams halfway down. The squad drops its rifles. Behind them, ranks of young workers wait in harness. A freight crawler loaded with pig iron is still running.',
      choices:[['Take the crawler through the Stair','raid'],['Break open the harnesses','free'],['Treat the wounded on both sides','truce','Medic']]
    },
    trade:{
      title:'Bread for girders',
      text:'The commandant tastes your bread through a slit in her plate. “Bring more.” The guards load two long bundles of iron on your backs and stamp your masks for the freight lane.',
      end:{food:-2,iron:5,mem:'pact',token:'Freight stamp'}
    },
    free:{
      title:'A hundred empty hooks',
      text:'The children walk out first. Their elders stop the furnaces one by one. The last stack coughs up a plume of white ash. The workers give you the dies for their weightless hinges.',
      end:{iron:2,lore:3,mem:'strike',token:'Hinge dies'}
    },
    inform:{
      title:'Payment in full',
      text:'The commandant pays in steel and grain. The worker goes into a cage above the gate. As you depart, a hind leg scratches your mask into the floor.',
      end:{iron:5,food:3,mem:'pact',token:'Freight stamp'}
    },
    collect:{
      title:'Nine generations of bread',
      text:'Every sack bears a family name. You can carry seven. From the other side of the spikes, the worker watches you leave with the first.',
      end:{food:7,mem:'pact',token:'Freight stamp'}
    },
    records:{title:'A copy in soot',text:'You bring back the laws of a city that conscripts its own dead. One line grants visitors a right of appeal.',end:{lore:3,mem:'seen'}},
    escape:{title:'An even exchange',text:'At the last step you release the clerk. She tears your indenture in half. The rifles follow you until the Stair goes dark.',end:{mem:'ban'}},
    raid:{title:'The last freight car',text:'The crawler stalls halfway home. You strip it for parts while shots ring off the armour. The checkpoint now has orders to shoot on sight.',end:{iron:5,lore:1,mem:'ban'}},
    rout:{title:'Crossfire',text:'The stack gallery opens fire. Both delegates make it back on their knees, leaving a trail of ivory splinters down the Stair.',end:{hurt:2,mem:'ban'}},
    truce:{title:'The white bandage',text:'An old sergeant takes the second roll of gauze from you and starts on the workers. She teaches you how to set a cracked shell before you leave.',end:{lore:2,mem:'seen'}},
    again:{
      title:'The visitor’s wicket',
      text:'Your masks are on a poster beside the scales. The clerk recognises you and reaches for her stamp. A worker below the gate gives you a quick nod.',
      clues:[['Reader','You can still demand a look at the ledger.'],['Warden','The stack gallery is manned.']],
      choices:[['Enter as guests','guest'],['Slip into the shift line','whisper'],['Leave before inspection','back']]
    },
    strike:{
      title:'The cold stacks',
      text:'All nine chimneys stand cold. The former child workers sit around the commandant’s empty desk. They have iron to spare. Their bread ovens ran on waste heat from the furnaces.',
      clues:[['Mason','A small return flue could feed all the ovens from one fire.'],['Medic','A cold nursery is the most urgent problem.']],
      choices:[['Share your grain','relief'],['Build a common oven','oven','Mason'],['Buy the old rifles as scrap','scrap'],['Leave the council to deliberate','back']]
    },
    relief:{title:'Bread queue',text:'The new council pays you in iron from the debt cages. For the first time, all the children eat before the adults.',end:{food:-2,iron:5}},
    oven:{title:'One clean chimney',text:'A loaf rises under the first working flue. The council sends you home with warm bread and a set of heat exchangers.',end:{food:4,iron:3}},
    scrap:{title:'Hollow stocks',text:'You trade a single ration for a crate of broken rifles. The stocks contain tiny folded letters to families on the far side of the canyon.',end:{food:-1,iron:3}},
    pact:{
      title:'A return freight',
      text:'Your stamp gets you through the spikes. A locked freight wagon is waiting. Someone inside taps a slow rhythm against the floor. The commandant offers you five ingots to take it away.',
      clues:[['Medic','The tapping follows a laboured breath.'],['Warden','The squad has orders to keep the wagon sealed.']],
      choices:[['Open the wagon','whisper'],['Decline and trade for iron','trade'],['Withdraw under guard','back']]
    },
    ambush:{
      title:'Rifles before words',
      text:'Shots chip the step under your boots. A firing line blocks the freight yard. Steam pours from a fractured pipe, hiding a maintenance culvert on your left.',
      clues:[['Warden','The gallery has collapsed. A lone officer is still returning the old two-knuckle salute.'],['Scout','The culvert runs under the spikes.']],
      choices:[['Rush the line','yard','force:3','rout'],['Crawl through the culvert','whisper','Scout'],['Salute and offer a ceasefire','parley','Warden'],['Fall back immediately','back']]
    },
    parley:{title:'Two knuckles',text:'The officer salutes. Each side gives up a firing pin and the patrol opens a path for the next delegation. Your copy of the agreement fits inside a cartridge case.',end:{iron:1,lore:1,mem:'seen'}},
    back:{title:'Empty hands',text:'The last step closes over the smoke. You count two masks and two empty packs.',end:{}}
  }
});

world({
  id:'salt',name:'The Nail Sea',tag:'Salt basin',
  start:(mem,visits)=>mem==='line'?'line':mem==='breach'?'breach':visits?'again':'land',
  nodes:{
    land:{
      title:'Seven black threads',
      text:'Your boot sticks. A thick black vein under the clear salt has forked, one thread for each iron nail in your heel. The first footprint behind you fills with brine. A fallen blade of silver salt spans the next vein.',
      clues:[
        ['Mason','The vein is iron sand. A small piece of steel could draw a whole pocket to the surface.'],
        ['Scout','The footprints only flood while the black sun is hidden behind the salt blades.']
      ],
      choices:[
        ['Pull the nails and walk','bare'],
        ['Lower a buckle on a cord','bait'],
        ['Cross on the silver blade','bridge'],
        ['Return while the crust holds','leave']
      ]
    },
    bare:{
      title:'A road for bare feet',
      text:'The sand releases you. At the lip of a rift, brine rises and falls in a slow pulse. Each time the sun slips behind a blade, the water reaches a little higher. Your boots drift away on the rising brine.',
      choices:[
        ['Use the boot nails as bait','bait'],
        ['Measure the tide against the blades','tide'],
        ['Cut a channel at low water','sluice','Mason'],
        ['Run for the boots','dunk']
      ]
    },
    bait:{
      title:'A catch',
      text:'Your bait pulls a black fist of iron through the crust. A second fist follows it up the cord. The knot is slipping. Three empty clefts in the salt would take a line each.',
      clues:[['Scout','Brace the cord across two clefts and you can fish here again.']],
      choices:[
        ['Tie off a permanent line','setline','Scout'],
        ['Pull in just the first lump','lump'],
        ['Haul until the crust gives','bonanza','force:3','torn'],
        ['Rig a self-draining sluice','sluice','Mason']
      ]
    },
    bridge:{
      title:'An hour in every inch',
      text:'Through the blade you can see hundreds of fine bands. A dark layer in every seventh band has the exact width of the eclipse overhead. Beneath the blade, a bulge of ore strains against its thin white shell.',
      choices:[
        ['Copy the pattern of bands','tide'],
        ['Read the gaps between eclipses','calendar','Reader'],
        ['Crack the shell and pry out the ore','bonanza','force:3','torn'],
        ['Fish from the far bank','bait']
      ]
    },
    line:{
      title:'Something on the line',
      text:'Your cord has gone stiff with iron. At its lower end, black grains have grown round the buckle in the shape of a giant pear. Small ones are forming further up.',
      choices:[
        ['Test the anchor','check'],
        ['Read the growth rings','bridge'],
        ['Leave it to ripen','leave']
      ]
    },
    check:{
      title:'One cord left',
      text:'The salt around the knot is crumbling. The top fruit comes loose in your hand. The heavy one below could pull the whole ledge down.',
      choices:[
        ['Take the small fruit and retie','crop'],
        ['Fit a counterweight','balance','Mason'],
        ['Take the whole string','bonanza','force:3','torn']
      ]
    },
    breach:{
      title:'The hole we made',
      text:'An inlet of black water fills the old approach. Under the surface your snapped gear scrapes against the salt with each wave. A new shelf is growing round the edge.',
      choices:[
        ['Examine the growing shelf','mend'],
        ['Listen to the submerged metal','listen'],
        ['Go home dry','leave']
      ]
    },
    mend:{
      title:'A fresh seam',
      text:'The fresh salt is thin enough to bend. If you spread your weight, you can get a line round the old gear. A stone wedged in the gap might stop the surge.',
      choices:[
        ['Set a stone and hook the gear','sluice','Mason'],
        ['Crawl out on a coat','setline','Scout'],
        ['Step out in single file','dunk']
      ]
    },
    listen:{
      title:'Sounding the inlet',
      text:'A deep note rises from the flooded crack. Every seventh wave goes dead quiet. In the silence the loose iron rests on the bank, well within reach.',
      choices:[
        ['Take what the wave leaves','lump'],
        ['Decode the long interval','calendar','Reader'],
        ['Wait for a bigger wave','dunk']
      ]
    },
    again:{
      title:'Fresh salt',
      text:'A new sheet of salt covers your old tracks. In it the iron has kept a perfect impression of every object you carried here. The sun is sliding behind the long blades again.',
      choices:[
        ['Cast a line into a footprint','bait'],
        ['Walk the raised blade','bridge'],
        ['Leave your iron on the Stair','bare']
      ]
    },
    leave:{title:'Clean soles',text:'You come home empty. A neat fan of black grains stands up on the last step, then falls flat as the Stair closes.',end:{}},
    tide:{title:'Tide marks',text:'Your charcoal rubbing crosses three tides. Back home, a keeper lays it over a chart of the Stair’s movement. The peaks match.',end:{lore:2}},
    calendar:{title:'The missing seventh',text:'Every seventh eclipse stalls the tide. Your delegation returns with a way of predicting the still water down to a single breath.',end:{lore:3,token:'Salt calendar'}},
    lump:{title:'A pocket of iron',text:'The iron comes apart like wet sugar. In the dry air of the Weighhouse it sets into a single ingot, buckle and all.',end:{iron:3}},
    setline:{title:'The first iron fishery',text:'You carry one lump home and leave a stout line stretched across the rift. Before the Stair closes, the cord twitches twice.',end:{iron:2,lore:1,mem:'line'}},
    sluice:{title:'A self-baiting hook',text:'The tide carries the black sand into your trough. You tie a line across it and take the first few cakes of ore. The current is already filling the trough again.',end:{iron:3,lore:1,mem:'line'}},
    crop:{title:'A modest catch',text:'You mend the knot and leave the great pear growing. The small lumps yield enough iron to replace every nail you sacrificed, a thousand times over.',end:{iron:3,mem:'line'}},
    balance:{title:'A patient machine',text:'A stone sinks as the iron rises. The two weights trade places all afternoon. You carry home dry ore and drawings of the mechanism.',end:{iron:4,lore:2,mem:'line'}},
    bonanza:{title:'A broken shore',text:'The delegation drags the last lump over the top step as the ledge falls away. A new tide races up a channel where you walked minutes ago.',end:{iron:5,mem:'breach'}},
    torn:{title:'Taken by the wrist',text:'The ledge breaks under the strain. The cord dislocates two fingers before you can cut it loose. The whole approach floods behind you.',end:{hurt:1,iron:1,mem:'breach'}},
    dunk:{title:'Salt in the seams',text:'A skin of white salt gives way. The brine burns through a coat lining before you can drag its owner clear. You leave the gear behind.',end:{hurt:1}}
  }
});

world({
  id:'lung',name:'Honeydark',tag:'Fungal forest',
  start:(mem,visits)=>mem==='orchard'?'orchard':mem==='husk'?'husk':visits?'again':'land',
  nodes:{
    land:{
      title:'The forest inhales',
      text:'When the great fans fold, every moth ducks under a rib. White dust sweeps through the clearing. One moth struggles in a bead of nectar. Each beat of its wings shakes another drop from the orange pod overhead.',
      clues:[
        ['Medic','The white powder swells like dough wherever your breath dampens the mask. Keep it dry.'],
        ['Scout','Moths rising from shelter rub the undersides of two different pods before they feed.']
      ],
      choices:[
        ['Shelter under the fans','shelter'],
        ['Lift the struggling moth','moth'],
        ['Catch the falling nectar','cup'],
        ['Cut a full pod loose','cut']
      ]
    },
    shelter:{
      title:'Between breaths',
      text:'Under the fans the air is clear. Moths rest side by side, dust on their backs. When the wind dies, a few brush against the pale tips of the pods. Each touched tip turns gold.',
      choices:[
        ['Carry dust between two pods','garden'],
        ['Listen for a repeating rhythm','score','Reader'],
        ['Copy the layered gills for a filter','filter','Medic'],
        ['Wait below a golden tip','cup']
      ]
    },
    moth:{
      title:'Two colours of dust',
      text:'The moth clings to your sleeve. Its forewings carry fine white powder, its hindwings yellow. A curl of sugar has dried hard around its feet. The fans begin to fold again.',
      choices:[
        ['Loosen the sugar drop by drop','flight','Medic'],
        ['Set it under a rib and wait','shelter'],
        ['Brush both colours onto a pod','garden'],
        ['Blow the dust from its wings','cough']
      ]
    },
    flight:{
      title:'The nursery',
      text:'The freed moth climbs into a hollow fan. A thousand soft eggs glisten inside. The orange pod lower down feeds the entire brood through a single fine tube.',
      choices:[
        ['Take a cast eggshell and a tube','study'],
        ['Help the moth tend the next pod','garden'],
        ['Sever the tube for its honey','strip']
      ]
    },
    garden:{
      title:'The second bloom',
      text:'The pod opens along a seam. A little fan unfurls inside, already bearing fruit the size of your thumb. You have time to tend a second row before the next gust.',
      choices:[
        ['Tend a row and take the windfalls','sow'],
        ['Lift a living fan with its roots','graft','Scout'],
        ['Empty all the open pods','strip']
      ]
    },
    cup:{
      title:'A cupful of noise',
      text:'The nectar drums against your tin. A crowd of moths descends on the sound. When you close your hand round the tin they settle. The fans behind you shudder.',
      choices:[
        ['Cushion the tin in a sleeve','meal'],
        ['Build a silent wick','wick','Mason'],
        ['Tap the tin again and record the answer','score','Reader'],
        ['Fill every flask before the gust','cough']
      ]
    },
    cut:{
      title:'One shared root',
      text:'The cut pod sags. A cord runs from its stem through every pod on the branch. As you lift it, the next six begin to shrivel. A sweet fog beads on your masks.',
      choices:[
        ['Clamp the cord and save the branch','wick','Mason'],
        ['Drain the branch into the packs','strip'],
        ['Bind the cut and shelter','shelter'],
        ['Carry the whole branch through','burst','force:3','crush']
      ]
    },
    orchard:{
      title:'A path of gold',
      text:'A row of small fans grows from the pods you tended. A cloud of moths rises as you approach. In the middle of the row a narrow pool has formed, clear and amber.',
      choices:[
        ['Inspect the amber pool','pool'],
        ['Tend another row','garden'],
        ['Trace the feeding tubes','flight']
      ]
    },
    pool:{
      title:'A thin skin',
      text:'The surface bows under a moth’s feet. A dozen faint shadows move under the film. On the bank, amber flakes have curled into dry ribbons.',
      choices:[
        ['Lift the dry ribbons','ribbons'],
        ['Identify the young below the film','study','Medic'],
        ['Roll up the whole skin','strip']
      ]
    },
    husk:{
      title:'No wings',
      text:'The old feeding branch hangs in strips. Without its moths the fans have filled with powder. A single egg case on the highest rib rattles in the breeze.',
      choices:[
        ['Reach the last egg case','eggs'],
        ['Study the empty gills','dead'],
        ['Leave the branch alone','nothing']
      ]
    },
    eggs:{
      title:'A soft knock',
      text:'Something taps from inside the eggs. The feeding tube is dry. One drop from a flask would be enough to soften it. Your mask is beginning to clog.',
      choices:[
        ['Feed the brood a little of your ration','restore'],
        ['Open the tube with a clean needle','revive','Medic'],
        ['Break the shells by hand','cough']
      ]
    },
    dead:{
      title:'What the moths carried',
      text:'The gills hold two kinds of powder, white and yellow. You can trace the old routes of the moths by the bright streaks on the ribs.',
      choices:[
        ['Map their routes','study'],
        ['Follow the last streak to the eggs','eggs'],
        ['Try the air beyond the gills','cough']
      ]
    },
    again:{
      title:'A familiar note',
      text:'Your tin strikes a buckle. High in the fans a hundred pairs of wings answer it. Nectar gathers along an orange seam. You feel the wind shift.',
      choices:[
        ['Wait under a fan','shelter'],
        ['Catch a drop in the tin','cup'],
        ['Cut the fruit down','cut']
      ]
    },
    ribbons:{title:'Amber ribbons',text:'The dried syrup peels cleanly from the bank. You stack it between sheets of paper. The moths below the film barely stir.',end:{food:5,mem:'orchard'}},
    meal:{title:'Nectar for the queues',text:'The tin stays quiet. A spoonful stirred into the communal porridge is enough to turn a hundred bowls the colour of the sun.',end:{food:4}},
    wick:{title:'A silent harvest',text:'The wick feeds a steady thread of syrup into a lined pack. The moths sleep through the whole harvest.',end:{food:5,lore:1}},
    sow:{title:'An orchard by the Stair',text:'You leave the new fans in the ground. By the time the last windfall is packed, the moths have begun to work the row behind you.',end:{food:3,lore:1,mem:'orchard'}},
    graft:{title:'An orchard in two worlds',text:'The lifted fan survives the crossing. By morning the colony growers have coaxed a single orange bud from it. A planted row still waits on the far side.',end:{food:3,lore:2,mem:'orchard',token:'Honeydark graft'}},
    score:{title:'Six quiet beats',text:'The pattern has six beats and a rest. You bring home the score. At supper, a child taps it on a spoon and every sample jar on the table trembles.',end:{lore:3}},
    filter:{title:'A dry breath',text:'The outer gills catch the powder. A second layer gathers moisture far below. You carry home a paper model with the two chambers stitched apart.',end:{lore:2,token:'Gill filter'}},
    study:{title:'The moth atlas',text:'The delegation returns with drawings from egg to wing. For the first time, the colony has a chart of an entire life lived beyond the Stair.',end:{lore:2}},
    strip:{title:'A feast, once',text:'The packs bulge with honey. Behind you, one by one, the fans go slack. By the time the Stair shuts, the wingbeats have stopped.',end:{food:7,mem:'husk'}},
    burst:{title:'Burst fruit',text:'You drag the heavy branch through. It splits on the landing and soaks the steps in syrup. The first shift arrives with buckets. The root on the far side has torn away.',end:{food:6,lore:1,mem:'husk'}},
    crush:{title:'Pinned',text:'The fruit bursts before anyone can get a grip. Both of you crawl out from under the collapsed fans with bruised ribs. The root comes loose behind you.',end:{hurt:2,mem:'husk'}},
    cough:{title:'A wet mask',text:'A breath turns the fine powder to paste. You cut away a mask lining and hurry back with a coughing delegate. The sample tins stay behind.',end:{hurt:1}},
    restore:{title:'The first flutter',text:'A drop of broth slides down the tube. By the fifth drop a moth crawls out and dusts the next pod. Your delegation comes home hungry.',end:{food:-1,lore:1,mem:'orchard'}},
    revive:{title:'The brood hatches',text:'The first moth carries yellow dust to a neighbouring branch. As the next one emerges, the old row stirs again.',end:{lore:2,mem:'orchard'}},
    nothing:{title:'Empty hands',text:'You scrape the powder off your boots on the lowest step and go home. The rattle of the egg case follows you all the way up.',end:{}}
  }
});;

world({
  id:'scale',name:'Saffron Bridge',tag:'Highland confederacy',
  start:(mem,visits)=>mem==='pupil'?'graduate':mem==='teacher'?'school':mem==='shade'?'rain':mem==='ban'?'shunned':visits?'market':'land',
  nodes:{
    land:{
      title:'Daylight by the ounce',
      text:'A three-eyed merchant sets a red seed on his scales. “One minute of noon. Taste it.” Sunlight leaks between his claws. Above the bridge, the saffron awnings have little square holes. A child moves a pot of beans to follow each patch of light.',
      clues:[
        ['Reader','Each little square carries the seal of a different hill town. The holes are property.'],
        ['Mason','Watch the needle when the seed passes into shade. A full minute has weight.']
      ],
      choices:[
        ['Take the free sample','taste'],
        ['Ask what a square of sun costs','lease'],
        ['Follow the child under the bridge','garden'],
        ['Test the balance in shadow','balance','Mason']
      ]
    },
    taste:{
      title:'Summer behind the eyes',
      text:'The seed bursts on your tongue. Through shut eyes you see a field of barley at noon. “North terrace, last Tuesday,” the merchant says. “I have a whole afternoon if you have the iron.”',
      choices:[['Buy the afternoon','sun'],['Ask who grew it','garden'],['Ask if his family takes apprentices','student']]
    },
    lease:{
      title:'A choice of skies',
      text:'“A patch for a season costs two girders. Or you could sell me the shade under your Stair.” His ears prick up. “My youngest is trying to grow a mushroom that has never seen the sun.”',
      choices:[['Lease a patch for the Weighhouse','sun'],['Offer a cellar to his youngest','student'],['Ask the growers what they pay','garden']]
    },
    garden:{
      title:'The oldest gardener',
      text:'The small gardener takes off a tall hat. Under it, two horns curl with age. “My knees gave out last winter. Would your house buy the fruit, or could you give my grandson a place to learn your ways?”',
      choices:[['Buy the fruit','fruit'],['Offer the grandson a place','student'],['Examine the red seeds','germ','Scout']]
    },
    student:{
      title:'A bed for Eri',
      text:'Eri arrives with six empty jars and a blanket. He wants to learn how the Weighhouse feeds its lowest floors. You could pay his board at home, or spend the iron on his tuition with the sun growers here.',
      choices:[
        ['Pay his board at home','board'],
        ['Sponsor his training here','tuition'],
        ['Show him the planting calendar','calendar','Reader'],
        ['Leave him with his jars','leave']
      ]
    },
    balance:{
      title:'A crooked minute',
      text:'The seed loses half its weight in shadow. You turn the brass scale over. A little mirror beneath the pan is cooking the sample. The merchant lowers both ears. “How much to keep this between us?”',
      choices:[['Take the hush money','hush'],['Insist he reset the scales','fair'],['Call the towns to witness','witness','Reader'],['Hold the scale for a hearing','hearing','Warden']]
    },
    germ:{
      title:'Roots in the dark',
      text:'A red seed has split in a crack. Its roots are growing up towards the cloth. Below it a mushroom fattens in the dark. A single thread joins them.',
      choices:[['Copy the paired planting','pair'],['Give Eri a place to experiment','student'],['Buy the mushrooms for supper','fruit']]
    },
    sun:{title:'A window for one afternoon',text:'At home, the night shift opens the packet in the lowest dining hall. A rectangle of highland sky warms the floor. By the time the last shift eats, the barley is ripe.',end:{iron:-2,food:7,mem:'customer'}},
    fruit:{title:'Late peaches',text:'You trade a strip of iron for peaches. The cook saves the stones. After supper, every pocket on the lower floors smells of summer.',end:{iron:-1,food:5}},
    board:{title:'The cupboard under the Stair',text:'Eri takes the smallest bed. By morning the colony baker has found him a dark cupboard and six different kinds of mould. He labels the best jar for his grandmother.',end:{food:-2,lore:2,mem:'pupil'}},
    tuition:{title:'Two brass rings',text:'The guild takes two girders and gives Eri his apprentice rings. One fits his smallest horn. He sends the other home with you, wrapped around a sample of the new crop.',end:{iron:-2,food:3,mem:'teacher'}},
    calendar:{title:'Two growing seasons',text:'Eri draws your underground crops beside his hill crops. His grandmother finds a fortnight in which the same patch of cloth can feed both. They set a place for you at the next harvest.',end:{lore:2,food:2,mem:'teacher'}},
    fair:{title:'A true minute',text:'The merchant unscrews the mirror. He pays you in full minutes for the repair and spends one of his own showing you how to tell the difference.',end:{food:3,lore:2,mem:'customer'}},
    hearing:{title:'In plain sight',text:'The merchant agrees to weigh the next harvest in front of the growers. For your first shift as witnesses they send up loaves baked in stolen minutes.',end:{food:2,lore:1,mem:'customer'}},
    witness:{title:'A public scale',text:'The hill towns set a common scale in the centre of the bridge. Your copy of the new standard fits in a waistcoat pocket. It gives off a little heat.',end:{iron:2,lore:3,mem:'customer'}},
    hush:{title:'Heavy pockets',text:'You take four iron weights. A gardener sees the exchange from below. By the time you reach the Stair, every stall has pulled its cloth shut.',end:{iron:4,mem:'ban'}},
    pair:{title:'The double harvest',text:'The first tower bed grows mushrooms below and red seeds above. A gardener at home puts a saucer beneath the leaves to catch the falling minutes.',end:{food:4,lore:2,mem:'shade',token:'Sun garden'}},
    leave:{title:'The long walk back',text:'Eri screws a lid on each empty jar. You hear him humming under the awning until the Stair shuts.',end:{}},
    graduate:{
      title:'A jar for grandmother',
      text:'Eri comes home to the bridge with your delegation. Every jar is full. His grandmother asks if he will stay. “I have a bed in two houses now,” he says. “Which one needs me?”',
      clues:[['Scout','There are red roots twined through the mould. The two crops can share a bed.'],['Reader','A bed in two houses gives Eri a vote in two towns.']],
      choices:[['Offer him the cellar keys back home','pair'],['Ask him to represent both houses','seventh','Reader'],['Let him open a stall here','stall']]
    },
    school:{
      title:'The sun grower’s bench',
      text:'Eri now has three apprentices. Each has made a different gift for the people who paid for his schooling. He asks you to choose before the shadows move.',
      clues:[['Mason','The silver loom will cast very small squares of light.'],['Scout','The root ball contains two crops.']],
      choices:[['Take the loom','loom'],['Take the living roots','pair'],['Take the jars of dried fruit','stall']]
    },
    loom:{title:'A loom for the roof',text:'A shutter opens for one minute every hour. Under it, a tray of red seeds ripens. The apprentices send you the drawings for a second loom.',end:{iron:3,lore:2,mem:'shade',token:'Sun garden'}},
    stall:{title:'The first sale',text:'Eri hands you the first box from his own stall. A painted ivory mask hangs beside the scales. Anyone wearing its twin will always have a seat.',end:{food:6,mem:'shade'}},
    seventh:{title:'Another chair at the table',text:'Eri takes his seat for the Weighhouse. His first motion grants every low garden a square of free light. The next sack of seeds bears your seal.',end:{lore:3,food:4,mem:'shade',token:'Sun garden'}},
    rain:{
      title:'Market in the rain',
      text:'Clouds hide the sun. Eri and the growers uncork yesterday’s light one jar at a time. Under the bridge they are setting out two tables, one for supper and one for cuttings.',
      clues:[['Medic','The pale mushrooms keep well in a sickroom.'],['Scout','The red cuttings have started growing roots.']],
      choices:[['Eat with the growers','feast'],['Exchange cuttings','pair'],['Pack a cold store','store','Medic']]
    },
    feast:{title:'Soup for the Stair',text:'The growers fill both your flasks with thick mushroom soup. Eri slips a packet of pepper under the strap.',end:{food:4}},
    store:{title:'A cool dark shelf',text:'The white caps keep the jars cool all the way home. By evening the kitchens have a new way to store fresh broth.',end:{food:5,lore:2}},
    shunned:{
      title:'Every cloth drawn',
      text:'The merchant’s little mirror hangs from a nail. Nobody speaks to you. Four empty circles have been chalked on the counter where his weights once stood.',
      clues:[['Mason','Two bars of iron would make a replacement set.'],['Reader','Each circle bears the mark of a family that lost a crop.']],
      choices:[['Replace the weights','repair'],['Pay the growers in grain','repay'],['Leave the bridge','refused']]
    },
    repair:{title:'A careful measure',text:'A brassworker sets your iron on the scales. Above you, a first square of saffron cloth opens.',end:{iron:-2,lore:1,mem:'customer'}},
    repay:{title:'Four baskets',text:'You divide your grain among the four families. The smallest basket comes back with an invitation to the next market.',end:{food:-3,mem:'customer'}},
    refused:{title:'No sale',text:'The bridge stays silent until the last tread slips away.',end:{}},
    market:{
      title:'The first customers',
      text:'The merchant is laying out the scales. “A beautiful morning,” he says. “Almost five pounds of it.” Eri is carrying empty jars to the gardens below.',
      clues:[['Mason','A bright glint comes from the underside of the pan.'],['Scout','The gardeners have planted two crops together.']],
      choices:[['Buy stored daylight','taste'],['Walk down to the gardens','garden'],['Test the balance','balance','Mason']]
    }
  }
});

world({
  id:'veil',name:'The Second Sea',tag:'Suspended metropolis',
  start:(mem,visits)=>mem==='ally'?'returning':mem==='twins'?'visitors':mem==='wound'?'hunt':visits?'second':'land',
  nodes:{
    land:{
      title:'An inch ahead',
      text:'A white ray dives straight at you. A blue stroke splits the water at your feet. Another opens a sleeve from cuff to elbow. Your reflection flinches a moment before you do. More white wings peel away from the floating towers.',
      clues:[
        ['Warden','Each attack crosses the water at the throat of a reflection. The ray is avoiding your actual throats.'],
        ['Scout','The black rocks cast no reflections. The rays leave them alone.']
      ],
      choices:[
        ['Climb onto the black rocks','rock'],
        ['Reach for your reflection','touch'],
        ['Bring the lead ray down','fall','force:4','cut'],
        ['Break the surface with your coat','cloth']
      ]
    },
    rock:{
      title:'Four sets of footprints',
      text:'The attack stops. Two wet handprints climb the dry rock beside you. A second pair follows. Across the water the towers light up, one window for every white wing in the air.',
      choices:[['Offer the handprints a grip','touch'],['Count the lights in the towers','lights'],['Go back while the water is calm','quiet']]
    },
    cloth:{
      title:'A little patch of night',
      text:'The rays circle over the dark cloth. From beneath it a hand fastens a button on your coat. It knows which button is loose. A pale wingtip draws two long lines and a single short one in the sand.',
      choices:[['Let the hand out','touch'],['Study the marks','lines','Reader'],['Keep the water covered','dark']]
    },
    touch:{
      title:'Someone knows your name',
      text:'Two figures rise through the surface wearing your masks. One shows you a scar under its glove. You remember getting it. Inside your head, in your own voice, it asks which of you gets to go home.',
      clues:[['Medic','Both pulses are steady. One heart skips whenever the other beats.']],
      choices:[['Pull both copies onto dry land','twins'],['Ask what it remembers of the towers','lights'],['Let the rays finish their work','erase']]
    },
    lights:{
      title:'A city without funerals',
      text:'The sea keeps a living copy of everyone above it. When a tower light goes out, a white ray lifts its replacement from below. A ray shows you the empty sky over the Stair. Your copies have no windows.',
      choices:[['Offer to make a place for them','window'],['Ask the sea to forget you','erase'],['Find out who tends the rays','keeper','Medic']]
    },
    lines:{
      title:'The missing floor',
      text:'Two lines for two travellers. One short line for a journey without a return. You draw two houses. The ray adds a window to each house, then taps the water under your boots.',
      choices:[['Draw a window on the Stair','window'],['Trace the tower lights','lights'],['Rub out both houses','erase']]
    },
    dark:{
      title:'Emergency shelter',
      text:'A ray settles beside you. It covers its own eyes with the edge of your coat. In the sudden dark you hear a thin voice from the water asking if the danger has passed.',
      choices:[['Lift the coat to answer','touch'],['Share the dark with the ray','keeper'],['Back out under cover','quiet']]
    },
    keeper:{
      title:'One life among doubles',
      text:'There is no second ray in the water. The white caste lives once. Its members destroy every unclaimed copy before it wakes, or spend the rest of their lives hearing it call from below.',
      choices:[['Offer the ray a window of its own','archive'],['Help it quiet the new voices','erase'],['Give the copies a home','window']]
    },
    window:{
      title:'A home above the water',
      text:'The ray brings two empty window frames. One can face the city, the other the Stair. You can house the copies above this sea, carry them home, or find a way for both sides to hear one another.',
      choices:[['Fit both frames to a tower','house'],['Take the copies home','twins'],['Join the frames with a speaking tube','bridge','Mason'],['Set both frames down','quiet']]
    },
    fall:{
      title:'Weight of a wing',
      text:'The ray hits the beach. A second sheet of white drapes itself across the fallen body. Its blue eyes fade in time with the first. There is a warm metal spine beneath the silk.',
      choices:[['Strip out the spine','pluck'],['Lift them both back into the air','spare'],['Study the joined pulses','keeper','Medic']]
    },
    house:{title:'The newest citizens',text:'Two windows light up over the shore. Your doubles wave from a breakfast table. The ray leaves a thin pane in your hands. Through it you can see the room from home.',end:{iron:-1,lore:3,mem:'ally',token:'Far window'}},
    bridge:{title:'A voice at either end',text:'You build the first speaking window. On the other side someone is already asking for news of home. The white caste sends plans for a larger one.',end:{iron:2,lore:3,mem:'ally',token:'Far window'}},
    archive:{title:'A pair of blue eyes',text:'You lift a frame until the ray sees itself in the sea. For the first time a white wing rises from below. Its twin leads you safely past the towers and gives you the frame.',end:{lore:3,mem:'ally',token:'Far window'}},
    twins:{title:'Four at the supper table',text:'The Stair strains under the extra weight. At home the copies each claim a bed they remember sleeping in. The steward opens the guest room. Nobody agrees on who should sleep there.',end:{food:-2,lore:3,mem:'twins'}},
    pluck:{title:'A heavy prize',text:'The spine folds into bars the moment you sever it. Behind you, every white shape in the sky turns towards the Stair.',end:{iron:5,lore:1,mem:'wound'}},
    cut:{title:'Crossed wings',text:'The next pair scissor through your coats. You make the crossing on hands and knees. For days, one delegate hears knocking from the bottom of the washbasin.',end:{hurt:2,mem:'wound'}},
    spare:{title:'Lift',text:'Both rays climb away. One drops a thin silver filament across your shoulders. It pulls upward with enough force to lift an iron bucket.',end:{iron:2,lore:1,mem:'seen'}},
    erase:{title:'Still water',text:'Two clean strokes. Beneath the surface your other hands let go. On the way home one delegate realises they have forgotten the face of the person who gave them their coat.',end:{lore:1,mem:'seen'}},
    quiet:{title:'No wake',text:'Each of you checks the other’s mask at the top step. There are exactly two of you.',end:{}},
    returning:{
      title:'A visitor at the window',
      text:'The white rays have built a dry landing for you. This time an old ray brings a pane full of blue water. A tower has fallen silent. It asks you to help choose who wakes inside.',
      clues:[['Medic','Two heartbeats share the pane. One is very faint.'],['Mason','A partition could turn the empty room into two small rooms.']],
      choices:[['Hear both lives','pane'],['Divide the room','divide','Mason'],['Ask the ray to choose','guide']]
    },
    pane:{
      title:'An hour apart',
      text:'Two copies of the same potter, an hour apart. The first is holding a finished cup. The second has just dropped it. “I know what I did wrong,” says the second. The first wants a chance to keep it whole.',
      choices:[['Wake the potter with the cup','cup'],['Wake the potter who remembers','shards'],['Steady the weaker pulse','divide','Medic']]
    },
    divide:{title:'Two narrow beds',text:'The potters move into a tiny room each. By the time you leave they have knocked a hole through the wall to pass the wet clay back and forth.',end:{iron:-1,food:4,lore:2}},
    guide:{title:'The keeper’s fee',text:'The ray sets the pane in the dark. By morning only one voice answers. A crate of provisions waits beside the dry landing.',end:{food:4}},
    cup:{title:'The unbroken cup',text:'The potter sends you home with the cup. It holds a whole meal in the space of a mouthful. The delegates take turns carrying it.',end:{food:6}},
    shards:{title:'A better clay',text:'The potter grinds the broken cup into the next batch of clay. Your new bowls survive a drop from the highest gallery.',end:{iron:2,lore:3}},
    visitors:{
      title:'The guests arrive first',
      text:'Your doubles have walked down to the landing ahead of you. They have packed a single suitcase. One wants to live above this sea. The other has found work in the colony kitchens.',
      clues:[['Reader','The ray signals that one empty window remains.'],['Medic','The pair have begun to sleep and wake independently.']],
      choices:[['Let the two decide','choose'],['Ask how the towers work','lights'],['Invite both to stay home','stay']]
    },
    choose:{title:'A permanent address',text:'One copy takes the window. The other heads back to the ovens. Every evening the two trade recipes across a pane of water.',end:{food:4,lore:2,mem:'ally',token:'Far window'}},
    stay:{title:'An extra pair of hands',text:'Both agree to another season at home. They take opposite shifts. Fresh bread comes out of the ovens all night.',end:{food:5}},
    hunt:{
      title:'The whole sky descends',
      text:'The rays remember the fight. Wings sweep the shore before your first boot touches water. A single ray hangs low over the rocks, one side of its body dragging a white seam through the sea.',
      clues:[['Medic','The wing has come loose at a joint.'],['Scout','The rocks will hide you from the upper flight.']],
      choices:[['Set the injured wing','mercy','Medic'],['Hide among the rocks','rock','Scout'],['Fight through the flight','fall','force:4','cut'],['Climb back up','quiet']]
    },
    mercy:{title:'A change of escort',text:'The joint clicks into place. A dozen wings turn together to shield you from the spray. The mended ray takes you to the lights and opens a window.',end:{lore:2,mem:'ally',token:'Far window'}},
    second:{
      title:'The other shore',
      text:'A ray hovers above your old footprints. Under the surface two new faces are already taking shape. A strip of dry rock runs to the foot of the nearest tower.',
      clues:[['Scout','The rock path stays dry all the way.'],['Reader','The marks in the sand are a count of the travellers.']],
      choices:[['Follow the tower lights','lights'],['Offer the faces a hand','touch'],['Draw in the sand','lines','Reader']]
    }
  }
});

const points={
 reed:[[37,85,'The bowl','Old tide lines mark its inside. Someone uses this bowl again and again.'],[70,33,'The towers','Thin cords connect each home to the water. Three of the lines are taut.']],
 kiln:[[19,42,'The checkpoint','The rifles follow every step you take. A hand signal from the officer stills them.'],[69,33,'The furnaces','Small figures are walking into a loading pen. The empty carts come back.']],
 salt:[[51,70,'The fissure','The dark crystals gather around metal, even the buckles on your packs.'],[28,22,'The eclipse','A line of foam has dried along the edge of the shadow.']],
 lung:[[72,29,'Seed pods','The same pale root runs through several skins. The largest shudders when a neighbour bursts.'],[21,40,'Fan gills','The drifting dust settles on the upper surface. Beneath the ribs the air is clear.']],
 scale:[[32,70,'The scales','A second hand on the scales marks minutes. It moves only in direct sun.'],[75,39,'The awnings','A line of peas is planted exactly where the holes let the light through.']],
 veil:[[69,46,'White wings','The membranes are spotless. A pair of blue eyes is fixed on the water near your feet.'],[38,85,'The mirror','Ripples run against the wind. Something just below the surface is reaching up.']]
};
const arrivals = {
  reed:{
    teaser:'A line of stilt houses answers the tide with three knocks.',
    listen:'A bowl sinks just before the nets rise. A Scout could find the safe side of the current, or a Mason could raise the net.',
    overviewSpots:[
      [68,44,'Basket houses','Threads run from the high platforms to the water. They all tighten on the third knock.'],
      [40,78,'The shallows','A small reed basket is drifting towards the outlet. Something inside it is still moving.']
    ],
    nodes:{
      overview:{
        title:'Three knocks on wood',
        text:'The last step smells of salt and wet straw. A wader below the basket houses taps a piling three times and folds its wings. Across the channel a reed basket slips its mooring.',
        clues:[
          ['Reader','Each tower answers in turn. The wader has left a space in the sequence for a tower downstream.'],
          ['Scout','The basket is heading for the open sea. There is still time to catch it from the sandbar.']
        ],
        choices:[['Meet the wader in the channel','land'],['Run for the drifting basket','basket']]
      },
      basket:{
        title:'A nursery afloat',
        text:'The basket bumps your knees. Inside, hundreds of tiny iron shells open to drink. Two waders on the bank are pulling an empty line hand over hand. A long red cord trails from the basket.',
        clues:[['Mason','The torn ends fit together. A loose splice would let the nursery rise with the tide.']],
        choices:[
          ['Carry the nursery to the bank','bank'],
          ['Splice the line in the water','mooring','Mason'],
          ['Keep the shells and sink the basket','poach']
        ]
      },
      bank:{
        title:'A gift of breath',
        text:'One wader pours seawater through the shells. The other gives you a hollow reed and taps your mask. Each time it blows into its own reed, the bottom of the basket bubbles.',
        choices:[['Blow in time with the wader','breathe'],['Listen to the pattern first','reedwork','Reader'],['Hand back the reed','bankGift']]
      },
      bankGift:{title:'Two empty hands',text:'A wader closes your fingers over one shell. You find a whole season of tide marks in the ridges on its inner face.',end:{lore:2,mem:'guest'}},
      breathe:{
        title:'Taking turns',
        text:'You take a turn at the reed until the tide returns. The waders keep the little shells and send you home with a basket of the big ones.',
        end:{food:4,mem:'guest'}
      },
      mooring:{
        title:'The moving knot',
        text:'The last knot slips along the line as the water climbs. At dusk the families tie the same knot into your belts, with a handful of young mussels tucked into each loop.',
        end:{food:3,lore:2,mem:'ally',token:'Tide kin'}
      },
      reedwork:{
        title:'A song for two',
        text:'The notes alternate so the shells can breathe without a pause. A little wader learns your part. When you leave, your reed hangs beside its own on the family rope.',
        end:{lore:3,mem:'ally',token:'Tide kin'}
      },
      poach:{
        title:'The next winter',
        text:'The shells set hard on the way home. Back on the bank the two waders draw your coats in the mud. An hour later the same warning flies from every tower.',
        end:{iron:5,mem:'ban'}
      }
    }
  },
  kiln:{
    teaser:'Nine furnaces burn above a canyon. Only eight sound the shift whistle.',
    listen:'The guard repeats the word “guest” before lifting the spikes. A Reader could turn that privilege into a hearing.',
    overviewSpots:[
      [58,27,'The ninth stack','A white puff rises from the shortest chimney every time a freight car rolls past.'],
      [39,86,'Freight tracks','One set of rails turns under the road. It passes below the field of fire.']
    ],
    nodes:{
      overview:{
        title:'Eight whistles',
        text:'Soot falls hot on your shoulders. Eight whistles sound along the canyon, then the ninth chimney exhales in silence. A line of beetles with rifles guards the road above an unlit freight tunnel.',
        clues:[
          ['Warden','The squad holds its fire until the officer lowers one foreleg. There is time to talk at the spikes.'],
          ['Mason','A treadle under the rails vents the ninth furnace. Walk on the sleepers and the stack will stay quiet.']
        ],
        choices:[['Approach the checkpoint in sight of the guards','land'],['Enter the freight tunnel','tunnel']]
      },
      tunnel:{
        title:'A name on each shell',
        text:'A trolley rolls out of the dark. Six empty beetle shells hang from hooks and a living worker crouches under the seventh. “They still charge us for the empty ones,” she whispers. “Give me a hand.”',
        clues:[['Reader','The same family name appears on every hook. Six dates go back more than a hundred years.']],
        choices:[
          ['Help her down and ask about the hooks','whisper'],
          ['Lift the trolley off the track','siding','Mason'],
          ['Call over the officer','bounty'],
          ['Mark the trolley for inspection','inspection','Warden']
        ]
      },
      inspection:{
        title:'The inspector’s mark',
        text:'The Warden hangs a blade across the rails. Two sentries stop the trolley and fetch a book of safety rules. Inside the cover someone has written the number of every shell on the hooks.',
        choices:[['Ask to check the names against the rolls','rolls'],['Let the worker speak in private','whisper'],['Call the officer back to the trolley','bounty']]
      },
      siding:{
        title:'A train that never arrived',
        text:'The worker shows you an inspection pit where every trolley must stop to stamp its load. Without that stamp, the furnace clerk will assume the shells have gone into the fire.',
        choices:[['Hide all seven hooks in the pit','absence'],['Ask who else is on the roll','rolls'],['Trade the empty shells for scrap','broker']]
      },
      absence:{
        title:'An absent family',
        text:'The worker rubs six names off the slate. By morning the inspection pit is full of hooks and the furnaces have shut down for lack of hands. Someone leaves a packet of hinge dies at the Stair.',
        end:{iron:1,lore:3,mem:'strike',token:'Hinge dies'}
      },
      broker:{
        title:'A receipt in ash',
        text:'A dealer weighs the carapaces. You get three bars of steel, the worker gets a receipt for six dead relatives, and the dealer gets six new ration books.',
        end:{iron:3,lore:1,mem:'seen'}
      },
      bounty:{
        title:'The whistle restored',
        text:'A patrol takes the worker back to the stack. The officer presses a freight stamp into each mask. As you leave, a ninth whistle sounds for the first time.',
        end:{iron:4,mem:'pact',token:'Freight stamp'}
      }
    }
  },
  salt:{
    teaser:'Under a black sun, veins of iron follow the shadows of travellers.',
    listen:'The knocking stops every seventh wave. A Reader could put a date to the silence. A Scout could set a line for iron.',
    overviewSpots:[
      [51,19,'Black sun','A long blade of salt cuts across the bright rim. Water rises in its shadow.'],
      [42,76,'A straight seam','Six right angles break the crust. A line of paired holes continues under the salt.']
    ],
    nodes:{
      overview:{
        title:'A sea without a shore',
        text:'Salt crackles under the Stair. There are no tracks in any direction, but black grains are creeping towards your boots. Under the clear crust a flight of steps goes down into the dark.',
        clues:[
          ['Mason','The buried steps run beside an old sluice. A square socket at the top might still take a handle.'],
          ['Scout','The grains keep pace with your iron boot nails. On the flats a piece of metal could serve as bait.']
        ],
        choices:[['Test the open salt with one boot','land'],['Clear the top of the buried stair','gauge']]
      },
      gauge:{
        title:'A town below the tide',
        text:'The salt peels off in sheets. Far below, rows of roofless houses have filled with white crystals. A square socket sits beside a row of tide marks on the rail, every seventh one cut twice.',
        clues:[['Reader','The double marks are all on the dry side. Someone planned their crossings around a pause in the flood.']],
        choices:[
          ['Take a rubbing of the tide marks','tide'],
          ['Read the double cuts against the eclipse','calendar','Reader'],
          ['Turn the socket with a belt buckle','cistern']
        ]
      },
      cistern:{
        title:'The last working gate',
        text:'A gate opens below the steps. Cold brine drains past a rack of iron teeth. The teeth catch black grains like a comb. A crack runs from the heaviest tooth to the lip of the stair.',
        choices:[
          ['Sweep off the loose grains','sweep'],
          ['Fit a trough under the rack','sluice','Mason'],
          ['Pry the whole rack loose','bonanza','force:3','torn']
        ]
      },
      sweep:{
        title:'An iron comb',
        text:'You leave the teeth in place. By the time your sacks are full the comb has grown another dark fringe. You tie a cord to the buckle and leave it fishing in the brine.',
        end:{iron:3,lore:1,mem:'line'}
      }
    }
  },
  lung:{
    teaser:'An entire forest breathes at once. The air tastes of burnt sugar.',
    listen:'The powder comes in short gusts. A Medic could copy the dry gills, and a Scout could bring back a living fan.',
    overviewSpots:[
      [19,19,'Layered fans','The ridges along the gills funnel white dust towards the floor of the forest.'],
      [85,49,'Amber pods','A bead of syrup creeps up a thin tube from the roots into a hanging pod.']
    ],
    nodes:{
      overview:{
        title:'The breath before rain',
        text:'A warm draught lifts the hems of your coats. High above, a thousand moths fold their wings at once. The ground falls away under the nearest fan, exposing a passage between amber roots.',
        clues:[
          ['Medic','The moths have a dry pocket of air under each rib. Your masks are already damp in the open.'],
          ['Scout','The moths leave their young between the roots. Taking too much syrup could starve a brood.']
        ],
        choices:[['Follow the moths into the clearing','land'],['Duck into the passage under the roots','wax']]
      },
      wax:{
        title:'The knocking wall',
        text:'The passage ends in a wall of wax. Behind it a soft knocking passes from cell to cell. One thin amber tube feeds the entire wall. A drop leaks from an old puncture.',
        clues:[['Medic','The knocks grow fainter when you press on the tube. Something inside is feeding.']],
        choices:[
          ['Warm one cell between your palms','hatch'],
          ['Catch only what leaks out','meal'],
          ['Drain the tube into your packs','strip']
        ]
      },
      hatch:{
        title:'A wing in your hand',
        text:'A damp moth works its way free. It climbs your sleeve and fans its wings until the powder on your mask falls off. Another hundred cells begin to tap.',
        choices:[
          ['Map the stages of the brood','study'],
          ['Fold a new mask lining like the wing','filter','Medic'],
          ['Carry the moth up to the pods','garden'],
          ['Open all the cells at once','cloud']
        ]
      },
      cloud:{
        title:'The second breath',
        text:'Every wing opens at once. The powder swells inside your masks. You stumble back with a pocketful of old wax and one delegate gasping for air.',
        end:{hurt:1,lore:1}
      }
    }
  },
  scale:{
    teaser:'Merchants on a high bridge sell the afternoon in little red seeds.',
    listen:'One trader keeps a hot mirror under his scales. Send a Mason to test the balance or a Scout to examine the roots.',
    overviewSpots:[
      [59,42,'The awnings','A square of light creeps along a line of pots. A small figure moves each pot in turn.'],
      [22,62,'The lower gardens','Bee-sized sparks drift out of the cloth and go dark among the roots.']
    ],
    nodes:{
      overview:{
        title:'A minute of noon',
        text:'A bell rings every time a square of sunlight falls through the yellow awnings. On the bridge, merchants call out prices for the afternoon. Down below, a boy with curled horns is trying to catch the light in a jar.',
        clues:[
          ['Mason','One set of scales gives off a second glint beneath the pan. A mirror would explain the heat.'],
          ['Reader','The boy holds a jar stamped with the seal of another hill town. He may be looking for a sponsor.']
        ],
        choices:[['Walk up to the merchant’s scales','land'],['Help the boy with his jar','jars']]
      },
      jars:{
        title:'Six jars of shade',
        text:'“You’re standing in the way,” the boy says. Then he inspects the sharp shadow your mask makes. “Could I buy that bit?” His name is Eri. Five other jars sit in a row at his feet.',
        choices:[
          ['Ask what he grows in the dark','cellar'],
          ['Offer to take him to the Weighhouse','student'],
          ['Ask him to fetch the oldest gardener','garden']
        ]
      },
      cellar:{
        title:'Something to trade',
        text:'Eri rolls a jar between his palms. Where your shadow fell a red seed has split and sent down a white thread. “Grandmother says we waste half our land on the wrong side of things.”',
        choices:[
          ['Follow the white thread','germ','Scout'],
          ['Teach him to read a planting calendar','calendar','Reader'],
          ['Trade your shadow for a tray of spores','shadebox']
        ]
      },
      shadebox:{
        title:'A shadow that feeds you',
        text:'You stand very still until all six jars are full. Eri gives you a tray of pale spores. By the time the night shift comes on, the little crop has taken the shape of your mask.',
        end:{food:3,lore:1,mem:'customer'}
      }
    }
  },
  veil:{
    teaser:'A city hangs over a sea where every reflection moves a moment early.',
    listen:'The rays aim at the water. A dark coat can cover a reflection. A Mason could join two of the city’s window frames.',
    overviewSpots:[
      [26,19,'Suspended rooms','A single dark window moves between the towers. The white rays follow it.'],
      [39,86,'The tideline','Your reflection reaches towards the next stone before you take a step.']
    ],
    nodes:{
      overview:{
        title:'Two pairs of eyes',
        text:'The air tastes of snow. White wings circle the windows of a city suspended over still water. At the end of the pier, your reflections have already stepped off the edge.',
        clues:[
          ['Warden','Every blue stroke hits the surface. The rays leave the black causeway untouched.'],
          ['Medic','A pulse beats in your reflected wrist. You are wearing a glove. The hand in the water is bare.']
        ],
        choices:[['Step into the shallows','land'],['Stay on the dry causeway','causeway']]
      },
      causeway:{
        title:'The last empty window',
        text:'A white ray waits at the foot of the nearest tower. It sets an empty frame on the black stone. Two little hands reach up inside the frame, wearing the finger guards of the Akhu.',
        choices:[
          ['Take the offered hands','touch'],
          ['Turn the frame towards the lit windows','lights'],
          ['Match the pulses through the frame','greeting','Medic'],
          ['Give the signal to halt','signals','Warden']
        ]
      },
      signals:{
        title:'Orders in the sand',
        text:'The ray stops in midair. It draws two long lines and a single short one with its wingtip. It waits for you to finish the order.',
        choices:[['Study the marks','lines','Reader'],['Point to the tower windows','lights'],['Signal a withdrawal','quiet']]
      },
      greeting:{
        title:'A third pulse',
        text:'As your two heartbeats fall into step, you feel a third through the stone. The ray presses one wing to the frame. Nothing rises to meet it.',
        choices:[['Look for the ray beneath the water','keeper'],['Offer it a place in the frame','archive'],['Carry the frame back for study','glass']]
      },
      glass:{
        title:'A visitor at the shutters',
        text:'The frame comes home empty. At night the windows of the Weighhouse turn blue, one by one. A white wing has learnt to knock.',
        end:{lore:3,mem:'seen'}
      }
    }
  }
};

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
