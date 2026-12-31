window.SHEETS={"arch":{"sheet":"structure","region":[27,141,459,169]},"truss":{"sheet":"structure","region":[538,152,460,158]},"corbel":{"sheet":"structure","region":[1050,152,460,158]},"homes":{"sheet":"structure","region":[25,455,462,188]},"workshop":{"sheet":"structure","region":[537,455,462,188]},"stacks":{"sheet":"structure","region":[1050,455,461,188]},"slate":{"sheet":"structure","region":[25,774,463,173]},"barley":{"sheet":"structure","region":[537,791,463,156]},"pears":{"sheet":"structure","region":[1051,806,460,141]},"glasshouse":{"sheet":"founding","region":[18,156,468,284]},"orchard":{"sheet":"founding","region":[511,193,458,247]},"foundry":{"sheet":"founding","region":[1002,84,519,357]},"watch":{"sheet":"founding","region":[71,532,250,415]},"archive":{"sheet":"founding","region":[378,632,584,315]},"infirmary":{"sheet":"founding","region":[995,612,506,335]},"granary":{"sheet":"expansion","region":[21,51,490,413]},"ballast":{"sheet":"expansion","region":[551,70,517,394]},"listening":{"sheet":"expansion","region":[1131,16,377,447]},"guest":{"sheet":"expansion","region":[10,600,508,363]},"graft":{"sheet":"expansion","region":[535,569,488,392]},"tide":{"sheet":"expansion","region":[1050,623,465,338]},"wheel":{"sheet":"fittings","region":[76,73,380,391]},"weight":{"sheet":"fittings","region":[604,88,329,377]},"cage":{"sheet":"fittings","region":[1108,35,336,431]},"stair":{"sheet":"fittings","region":[40,574,446,390]},"bridge":{"sheet":"fittings","region":[545,686,452,175]},"shaft":{"sheet":"fittings","region":[1065,528,422,445]}};
window.DISTRICTS=[
  {
    "id": "glasshouse",
    "name": "Glasshouse",
    "stage": "Founding",
    "description": "Water from the Foundry runs beneath beds of barley. On cold mornings the glass steams over before the first shift.",
    "effect": "Produces 2 food per cycle while staffed."
  },
  {
    "id": "orchard",
    "name": "Orchard",
    "stage": "Founding",
    "description": "Dwarf pears grow along retired lift cables. The growers sleep in the warm vaults behind the fruit cellars.",
    "effect": "Produces 2 food per cycle while staffed. The Sun Garden adds 1."
  },
  {
    "id": "foundry",
    "name": "Foundry",
    "stage": "Founding",
    "description": "Smelters cast rails, lifelines and the iron weights that balance the Stair whenever one wing grows faster than the other.",
    "effect": "Produces 2 iron per cycle while staffed."
  },
  {
    "id": "watch",
    "name": "Watch",
    "stage": "Founding",
    "description": "The lookout starts empty. To send a fire team with the first delegation, pull a shift off the furnaces or the terraces.",
    "effect": "Adds 1 force per crossing while staffed."
  },
  {
    "id": "archive",
    "name": "Archive",
    "stage": "First expansion",
    "description": "Copyists lay recovered maps beside accounts from earlier crossings. The oldest records cover the backs of spent masks.",
    "effect": "Costs 3 iron. Produces 1 lore per cycle while staffed."
  },
  {
    "id": "infirmary",
    "name": "Infirmary",
    "stage": "First expansion",
    "description": "Quarantine crews meet returning delegates on a side stair. Behind the canvas shades, mask makers repair fractured faces.",
    "effect": "Costs 3 iron. Prevents 1 injury per crossing while staffed."
  },
  {
    "id": "granary",
    "name": "Granary",
    "stage": "Beyond the gate",
    "description": "A storm reaches Lif Khuf every fourth cycle. Seal grain in the towers before the passes close.",
    "effect": "Reserve up to 3 food to cover the next storm’s extra demand."
  },
  {
    "id": "ballast",
    "name": "Ballast House",
    "stage": "Beyond the gate",
    "description": "A double drum hauls trial weights back out of the mist. The Foundry can melt them down or the city can reuse them.",
    "effect": "Spend a shift to recover 1 iron from the last crossing’s ballast."
  },
  {
    "id": "listening",
    "name": "Listening House",
    "stage": "Beyond the gate",
    "description": "The brass horn turns toward the Grand Void. A regular tapping beneath the surf might be the only warning a party gets.",
    "effect": "Spend 1 lore to hear an extra clue before choosing delegates."
  },
  {
    "id": "guest",
    "name": "Guest Court",
    "stage": "Beyond the gate",
    "description": "A shared table stands on the landing. The first delegation to return with an ally earns the right to set a place here.",
    "effect": "Host one ally to arrange a visit with a specific request."
  },
  {
    "id": "graft",
    "name": "Graft Nursery",
    "stage": "Beyond the gate",
    "description": "A living fan from Honeydark takes root under glass. Its first orange bud becomes the centre of a new growing district.",
    "effect": "The Honeydark graft supplies 1 food per cycle while planted."
  },
  {
    "id": "tide",
    "name": "Tide Nursery",
    "stage": "Beyond the gate",
    "description": "After an alliance at Red Thread, the waders teach the Akhu to rear iron-shelled mussels in knotted baskets.",
    "effect": "The alliance supplies 1 food every second cycle. The baskets show when it arrives."
  }
];