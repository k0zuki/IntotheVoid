const species=['Shoal strider','Vault clinger','Veilwing','Dune coil'];
const gait=['wade','cling','fly','coil'],body=['shell','plate','sail','sac'],head=['lens','stalks','crown','veil'],grip=['tendril','pincer','digits','pads'];
const traits=['Body','Movement','Head','Grip'];
const parts=[
 ['Shell mantle','Plated thorax','Streamlined','Gas bladder'],
 ['Stilt legs','Ceiling hooks','Membrane wings','Muscular coil'],
 ['Hooded eye','Eye stalks','Antennae','Resonant veil'],
 ['Tendrils','Pincers','Jointed digits','Pressure pads']
];
const tkeys=['b','m','h','g'];
const eras=['Ancient','Early medieval','Modern','Space age'];
const themes=[
 ['Pearl','201925 423039 72514a b18465 e1b88f f5dcc0 fff6dc 842a23 c24b2b f48752 f5ac43 fff1ac'],
 ['Basalt','130f1b 241d2c 38303f 524554 716073 a88674 fbd192 893021 d25c23 fb9946 e4a53e fff28f'],
 ['Lagoon','0c1b2b 142743 185262 157780 56b2b0 9de2d1 e7ffdd ad4526 e48527 ffce4a f4ba3e fff0a3'],
 ['Orchid','22122f 422453 695187 97639d ba90c7 f2bddb fff0e6 791c67 c13d93 ff88c8 feca89 fff7bb'],
 ['Oxide','271623 4b2435 792f37 a9413c d26943 f4ac67 fff0bc 063644 267574 5ed9c9 f7c877 fff8c9'],
 ['Frost','0d192e 232844 39486b 4a76a1 80b0d1 cce3ff ffffea 273566 4e79ca 6ad0fc a0ebff faffff']
].map(([name,s])=>Object.fromEntries([['name',name],...('ink deep dark mid face light rim shade accent bright gold glow'.split(' ').map((k,j)=>[k,'#'+s.split(' ')[j]]))]));
const titles=[
 ['Tidal terraces','The pulley port','Crossing the strait','The orbital quay'],
 ['Under the basalt','The hanging kilns','Overhead freight','Inverted drydock'],
 ['The high nests','The wind market','Vertical airfield','The solar roost'],
 ['Tracks in salt','The spiral court','Transit coils','Helical launchway']
];
function preset(j,age=1){return {b:j,m:j,h:j,g:j,p:j,age}}
function isPure(s){return [s.b,s.h,s.g].every(q=>q===s.m)}
function creatureName(s){return isPure(s)?species[s.m]:['Shell','Armored','Fin','Bladder'][s.b]+' '+['strider','clinger','glider','coil'][s.m]}
const knowledge={
 b:[
  ['Broad lintels','Entrances widen at shell height so two traders can pass each other.','Gate builders notch the jambs to clear the hard rim of a shell.','Cabins have shallow bays that cradle a shell from underneath.','Docking sleeves seal against the rigid rim of a shell.'],
  ['Heavy frame','A wide stone threshold spreads the weight of the plates.','Twin load beams replace ordinary planks at busy entrances.','Load sensors release a brake only after all the plates clear the doorway.','Docking shoes grip each ridge before the station spins up.'],
  ['Folded fins','Fins slide through narrow openings cut along the sides of each doorway.','Padded entry slots keep a trailing fin clear of the latch.','Flexible seals fold out of the way as the fins pass through.','Airlocks close in sections, following the last fin inside.'],
  ['Soft bladder','A deep recess in the lintel protects the inflated bladder.','Woven collars stretch as a bladder passes through the opening.','Soft door seals expand around the body without compressing it.','Airlocks match internal pressure before opening the outer seal.']
 ],
 m:[
  ['Flooded routes','Parallel channels let long legs pass through the shallows at low tide.','Water wheels lift cargo to dry floors above the tide line.','Elevated trains cross the shipping lanes. The streets below stay flooded.','An orbital lift rises from the quay. Shallow pools keep passengers stable.'],
  ['Overhead routes','Grooves cut into the roof give hooks a continuous path between shelters.','Chain lifts deliver ore from below, leaving the ceiling free for traffic.','Suspended railcars have boarding bars on their undersides.','Ships berth beneath the station and expose a ceiling of grip rails.'],
  ['Open airways','Outward-facing perches leave clear space for an approach from below.','Windmills power cargo hoists. Fliers land on forks above the stalls.','Stacked landing decks separate incoming and outgoing traffic by height.','Wing-shaped solar collectors shade perches on the orbital spindle.'],
  ['Continuous surfaces','Builders polish shallow grooves through the salt to protect the underside.','Spiral ramps connect the upper courts without interrupting the sliding surface.','Enclosed tubes carry riders through long, banked turns.','A helical launch track feeds sealed capsules into an orbital transfer ring.']
 ],
 h:[
  ['Direct sight','Ochre chevrons face the path at eye level.','A colored pennant shows when the crossing is open.','Directional lamps show the safe lane from a distance.','A projected sight line leads each arrival to its berth.'],
  ['All-around sight','A tall stone marker stays visible over a passing crowd.','Paired flags can be read from either side of the gate.','Raised lamps repeat the signal on both sides of each junction.','A beacon sends separate approach cues above and below the dock.'],
  ['Sensitive antennae','A scented resin marker identifies the stopping point in fog.','A wind vane releases a trace of resin when the gate opens.','A tuned electric field marks the edge of the safe approach.','Directional field pulses identify the berth through the hull.'],
  ['Acoustic veil','Hollow stone pipes sound a low note beside the entrance.','A reed whistle sounds a different pitch for each route.','Speakers emit a short chord when the lane is clear.','A resonant plate transmits docking instructions through the pressure hull.']
 ],
 g:[
  ['Pull loops','A tendril slips through a knotted loop to draw a fish trap or cargo sling.','A braided pull ring drives a ratchet without a rigid grip.','Short pulls on sealed rings select the load and direction.','The console tracks a tendril tracing a loop through a light field.'],
  ['Clamping jaws','A thick wedge can be gripped and twisted without fine finger control.','Squeezing two notched bars advances the hoist one tooth.','A broad lever reads the closing force of the pincers.','A force-sensitive yoke maps jaw pressure to docking thrust.'],
  ['Fine digits','Several narrow pegs lock a cord at a chosen length.','Three sliding pins select the gear ratio before the winch turns.','Separate keys let one hand enter a destination chord.','Fingers position several virtual navigation points at once.'],
  ['Contact pads','A broad stone treadle releases a gate under even pressure.','A shallow dish opens the gate when both pads press down.','A pressure map distinguishes a command from a resting limb.','A responsive membrane mirrors pad pressure back to the operator.']
 ]
};
