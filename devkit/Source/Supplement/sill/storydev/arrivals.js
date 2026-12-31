const arrivals = {
  reed:{
    teaser:'A line of stilt houses answers the tide with three knocks.',
    listen:'A bowl sinks just before the nets rise. A Scout could find the safe side of the current, or a Mason could raise the net.',
    overviewSpots:[
      [69,31,'Basket houses','Threads run from the high platforms to the water. They all tighten on the third knock.'],
      [36,75,'The shallows','A small reed basket is drifting towards the outlet. Something inside it is still moving.']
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
        choices:[['Blow in time with the wader','breathe'],['Listen to the pattern first','reedwork','Reader'],['Hand back the reed','guest']]
      },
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
      [68,32,'The ninth stack','A white puff rises from the shortest chimney every time a freight car rolls past.'],
      [28,73,'Freight tracks','One set of rails turns under the road. It passes below the field of fire.']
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
          ['Call over the officer','bounty']
        ]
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
      [32,24,'Black sun','A long blade of salt cuts across the bright rim. Water rises in its shadow.'],
      [66,73,'A straight seam','Six right angles break the crust. A line of paired holes continues under the salt.']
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
        text:'The salt peels off in sheets. Far below, rows of roofless houses have filled with white crystals. The handrail ends in a square socket beside a row of tide marks, every seventh one cut twice.',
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
        text:'You leave the teeth in place. By the time your sacks are full the comb has grown another dark fringe. You mark the socket with a cord so you can find it next time.',
        end:{iron:3,lore:1,mem:'line'}
      }
    }
  },
  lung:{
    teaser:'An entire forest breathes at once. The air tastes of burnt sugar.',
    listen:'The powder comes in short gusts. A Medic could copy the dry gills, and a Scout could bring back a living fan.',
    overviewSpots:[
      [25,47,'Layered fans','The ridges along the gills funnel white dust towards the floor of the forest.'],
      [73,62,'Amber roots','A clear tube runs between the roots. A bead of syrup inside it is moving uphill.']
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
      [65,34,'The awnings','A square of light creeps along a line of pots. A small figure moves each pot in turn.'],
      [30,69,'The lower gardens','Bee-sized sparks drift out of the cloth and go dark among the roots.']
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
      [69,34,'Suspended rooms','A single dark window moves between the towers. The white rays follow it.'],
      [38,78,'The tideline','Your reflection reaches towards the next stone before you take a step.']
    ],
    nodes:{
      overview:{
        title:'Two pairs of eyes',
        text:'The air tastes of snow. White wings circle the windows of a city suspended over still water. At the end of the pier, your reflections have already stepped off the edge.',
        clues:[
          ['Warden','Every blue stroke hits the surface. The rays leave the black causeway untouched.'],
          ['Medic','The pulse in your reflected wrist runs a beat ahead of your own. It keeps going when you take off the glove.']
        ],
        choices:[['Step into the shallows','land'],['Stay on the dry causeway','causeway']]
      },
      causeway:{
        title:'The last empty window',
        text:'A white ray waits at the foot of the nearest tower. It sets an empty frame on the black stone. Two little hands reach up inside the frame, wearing the finger guards of the Akhu.',
        choices:[
          ['Take the offered hands','touch'],
          ['Turn the frame towards the lit windows','lights'],
          ['Match the two pulses through the frame','greeting','Medic']
        ]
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
