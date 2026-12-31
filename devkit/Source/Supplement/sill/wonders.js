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
      choices:[['Buy the afternoon','sun'],['Ask who grew it','garden'],['Ask for a lesson instead','student']]
    },
    lease:{
      title:'A choice of skies',
      text:'“A patch for a season costs two girders. Or you could sell me the shade under your Stair.” His ears prick up. “My youngest is trying to grow a mushroom that has never seen the sun.”',
      choices:[['Lease a patch for the Weighhouse','sun'],['Offer a cellar to his youngest','student'],['Ask the growers what they pay','garden']]
    },
    garden:{
      title:'The oldest gardener',
      text:'The child takes off a tall hat. Under it, two horns curl with age. “My knees gave out last winter. Would your house buy the fruit, or could you give my grandson a place to learn your ways?”',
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
      choices:[['Take the hush money','hush'],['Insist he reset the scales','fair'],['Call the towns to witness','witness','Reader']]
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
    store:{title:'A cool dark shelf',text:'The white caps keep the jars cool all the way home. By evening your infirmary has a new way to store fresh broth.',end:{food:5,lore:2}},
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
})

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
      text:'Another delegate rises through the surface wearing your mask. The copy shows you a scar under its glove. You remember getting it. Inside your head, in your own voice, it asks which of you gets to go home.',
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
      title:'The last of its kind',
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
      choices:[['Follow the tower lights','lights'],['Talk to the faces','touch'],['Draw in the sand','lines','Reader']]
    }
  }
})
