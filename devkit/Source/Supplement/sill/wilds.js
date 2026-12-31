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
      text:'The buckle pulls a black fist of iron through the crust. A second fist follows it up the cord. The knot is slipping. Three empty clefts in the salt would take a line each.',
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
    torn:{title:'Taken by the wrist',text:'The ledge breaks under the strain. You cut a delegate free of the cord with two fingers dislocated. The whole approach floods behind you.',end:{hurt:1,iron:1,mem:'breach'}},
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
    score:{title:'Six quiet beats',text:'The pattern has six beats and a rest. You bring home the score. At supper, a child taps it on a spoon and every sample in the infirmary trembles.',end:{lore:3}},
    filter:{title:'A dry breath',text:'The outer gills catch the powder. A second layer gathers moisture far below. You carry home a paper model with the two chambers stitched apart.',end:{lore:2,token:'Gill filter'}},
    study:{title:'The moth atlas',text:'The delegation returns with drawings from egg to wing. For the first time, the colony has a chart of an entire life lived beyond the Stair.',end:{lore:2}},
    strip:{title:'A feast, once',text:'The packs bulge with honey. Behind you, one by one, the fans go slack. By the time the Stair shuts, the wingbeats have stopped.',end:{food:7,mem:'husk'}},
    burst:{title:'Burst fruit',text:'You drag the heavy branch through. It splits on the landing and soaks the steps in syrup. The first shift arrives with buckets. The root on the far side has torn away.',end:{food:6,lore:1,mem:'husk'}},
    crush:{title:'Pinned',text:'The fruit bursts before anyone can get a grip. You dig two delegates out of the collapsed fans and carry them up the Stair. The root comes loose behind you.',end:{hurt:2,mem:'husk'}},
    cough:{title:'A wet mask',text:'A breath turns the fine powder to paste. You cut away a mask lining and hurry back with a coughing delegate. The sample tins stay behind.',end:{hurt:1}},
    restore:{title:'The first flutter',text:'A drop of broth slides down the tube. By the fifth drop a moth crawls out and dusts the next pod. Your delegation comes home hungry.',end:{food:-1,lore:1,mem:'orchard'}},
    revive:{title:'The brood hatches',text:'The first moth carries yellow dust to a neighbouring branch. As the next one emerges, the old row stirs again.',end:{lore:2,mem:'orchard'}},
    nothing:{title:'Empty hands',text:'You scrape the powder off your boots on the lowest step and go home. The rattle of the egg case follows you all the way up.',end:{}}
  }
});
