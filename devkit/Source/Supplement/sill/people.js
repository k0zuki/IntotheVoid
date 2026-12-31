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
        ['Cut off a loaded corner','theft']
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
    meal:{title:'Around the fire',text:'The children have grown. One ties your pack shut with the knot you used to teach them. Inside are six days of smoked meat.',end:{food:6}},
    barred:{
      title:'Every ladder is up',
      text:'A scrap of your coat hangs from each tower. A little boat drifts towards you, empty except for a broken bone needle and a length of torn net.',
      clues:[['Reader','The two loose ends are a request for repair.'],['Mason','Soft iron drawn thin will hold through a season.']],
      choices:[['Send back a coil of wire','mend'],['Splice the net yourself','pardon','Mason'],['Turn back','empty']]
    },
    mend:{title:'A first rung',text:'The boat comes back with a single ladder rung. On the far bank, someone is taking the warning strips down.',end:{iron:-2,mem:'guest'}},
    pardon:{title:'The long splice',text:'An old wader tests the splice, then reworks the rest of the net to match. It leaves you a meal at the foot of the ladder.',end:{food:3,lore:1,mem:'guest'}}
  }
})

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
      clues:[['Warden','The gallery has collapsed. One trained guard can hold the remaining line.'],['Scout','The culvert runs under the spikes.']],
      choices:[['Rush the line','yard','force:3','rout'],['Crawl through the culvert','whisper','Scout'],['Fall back immediately','back']]
    },
    back:{title:'Empty hands',text:'The last step closes over the smoke. You count two masks and two empty packs.',end:{}}
  }
})
