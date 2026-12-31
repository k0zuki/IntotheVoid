# G-001 · Generating alien worlds, people and settlements

STATUS: OPEN

- **Problem** — If every detail is rolled separately, a lift can have a handle nobody can reach. If one roll decides everything, a player can guess who will attack by looking at a silhouette.
- **What you see** — A worn groove runs along the ceiling of a ruined station. Across the river, a living settlement hangs its freight doors from the same kind of rail.
- **Touches** — [Decisions 5–11, 18 and 27–35](../../docs/DECISIONS.md). No change to a decision is proposed.
- **What could go wrong** — Treating every example as a mandatory roll could produce thousands of combinations that play alike. Use a field when it changes a visible clue, a possible action, the shape of the place or a lasting consequence.
- **Cost** — Code L · Art L for the full proposal. This document covers mechanics only.
- **Cuts** — Share checks for supports, clearance and connections between generated buildings and player construction. Drop the shortcut that makes a species’ movement pick its whole biome.

## ChatGPT

**Support generating the facts of a place before choosing an encounter.** This reference covers **140 variables in five groups** plus seven fields of technological advancement. The director asked for concrete values for all five groups of variables, including which should influence each other and which should stay independent. This is a menu for Claude and the director to review. Godot 4 is decided. The [open mechanics](../../docs/MECHANICS.md) come first. The construction method, final art, access to return visits and changes during an absence remain open.

[Environment](#1-alien-environment) · [Appearance](#2-alien-species-appearance) · [Uninhabited sites](#3-uninhabited-sites) · [Mentality and society](#4-mentality-and-society) · [Architecture](#5-inhabited-architecture) · [Influences](#which-variables-should-influence-each-other) · [Independence](#what-stays-independent) · [Worked example](#one-shore-three-histories)

### How to read the tables

Each row gives candidate values and **incoming influences**. Read “Fit the grip” on a control as **grip → control**. A change to a lever cannot reroll the creature holding it.

| Term | Rule |
| --- | --- |
| Free | Pick independently within the applicable group. An author may set the value. |
| Fit | A hard constraint. Reject an incompatible choice or supply a visible way it works. |
| Bias | Change the odds while retaining alternatives. No weights have been decided. |
| Record | Derive from established facts, history or actions. Save the result for later visits. |

**Default to independence.** Only use the stated links. A shared cause can still connect two results indirectly. Values are examples, including all numbers in the candidate lists. They carry no implied ranking or equal likelihood. Lists marked **many** allow several entries. An explicit “none” excludes all other entries in its list. Update trust when something happens. A new visit alone should leave it intact.

**◆** means a study or campaign already shows an example of that variable, including authored examples. Individual options can be new proposals even in a marked row. The proposed dependencies below may differ from the studies.

| Existing evidence | What it establishes |
| --- | --- |
| [Field Guide](../../devkit/Docs/Explorations/Field-Guide.md) | Four body choices × four movements × four heads × four grips × six pigments give 1,536 settings. Several share a silhouette. |
| [Landfall](../../devkit/Docs/Explorations/Landfall.md) | Four biomes, eight discovery sites, four eras and return consequences. Movement currently selects the biome. |
| [World Kits and Workshop](../../devkit/Docs/Explorations/Construction.md) | Three building families, interchangeable parts, rotations, materials and settlement plans. |
| [Tideways](../../devkit/Docs/Explorations/Tideways.md) | Fishers and nursery families can react differently. Witnesses and reserves affect a return. |
| [Crossings](../../devkit/Docs/Crossings/README.md) | Six authored worlds with persistent outcomes. The studies are separate from this campaign. |

### 1. Alien environment

Describe a **region** first. A world can contain occupied and empty regions. Within one region a city can border a ruin. Gravity, pressure and temperature are local reference conditions. Use one map scale across the region. All physical values are design samples. The unit g denotes standard gravity.

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Occupation | Barren, living wilderness, abandoned, seasonally occupied, inhabited | Record current residents, prior settlement and local life. Resolve at site level too. |
| ◆ Biome | Tidal reach, basalt vault, cloud shelf, salt flats, ice basin, fungal forest | Fit terrain, liquid, temperature and ecology. A tidal reach needs a moving liquid. |
| Geography | Plain, mountain, valley, canyon, archipelago, cavern, floating shelf | Bias by geology and gravity. Floating terrain needs support or an anomaly. |
| Dominant material | Stone, metal, crystal, organic matter, ice, sand | Bias by geology, temperature and ecology. |
| Gravity | 0.05 g, 0.3 g, 1 g, 1.8 g, 3 g | Free. Use apparent local acceleration. |
| Gravity variation | Steady, periodic reversal, directional pockets, brief surges | Free. Record where and when a change occurs. |
| Atmosphere | Absent, breathable for Akhu, inert, toxic, corrosive, spore-bearing | Fit pressure. Record the hazard separately from the inhabitants’ tolerance. |
| Atmospheric pressure | 0, 0.1, 0.5, 1, 3, 10 bar | Free. Zero means no ambient atmosphere. |
| Temperature | −120, −30, 5, 25, 55, 180, 700 °C | Bias by energy source, atmosphere and geological activity. Use local exceptions near vents. |
| Liquid composition | None, fresh water, brine, acidic solution, molten metal, unfamiliar fluid | Fit local temperature and pressure, or give the liquid a sealed reservoir or other explanation. |
| Surface liquid coverage | 0%, 5%, 25%, 60%, 95%, 100% | Fit composition and relief. A buried source can exist at 0%. |
| Tide or level change | Still, 0.5 m, 3 m, 12 m, irregular surges | Fit exposed liquid. Record safe intervals and high-water marks. |
| Weather · many | Calm, rain, fog, ashfall, dust storm, electrical storm, gale | Fit the medium. Bias by liquid, wind and geology. Calm excludes a simultaneous storm. |
| Light sources · many | One sun, twin suns, reflected light, luminous life, glowing rock, darkness | Free for external light. Fit local light to its source. Darkness excludes active sources. |
| Day and night cycle | 6 h, 24 h, 90 h, continuous daylight, continuous darkness, irregular pulses | Fit the local light pattern. Independent of a turn at home. |
| Celestial features · many | None, rings, large moon, twin moons, eclipses, close neighbouring world | Free. Fit visible features to the sightline. |
| Geological activity | Dormant, occasional tremors, frequent quakes, shifting crust, active vents, eruptions | Free. Bias local hazards and slope stability. |
| ◆ Colour palette | Basalt and amber, pearl and vermilion, teal and coral, violet and gold, ash and cyan | Bias by light and surface material. Reserve contrast for evidence. |
| Ecological richness | Sterile, microbial, sparse, diverse, dense, overgrown | Fit available energy, shelter and usable medium. |
| Dominant life | None, microbial mats, plant-like growth, fungi, animal colonies, mineral-based organisms, symbiotic networks | Fit richness. Sterile sites have no active native life. |
| Resource type · many | None, water, food, fibres, metal, minerals, fuel, living material | Bias by ecology and geology. Record accessible deposits per site. |
| Resource abundance | Absent, trace, scarce, adequate, plentiful, concentrated surplus | Record per resource. Bias initial stock by local production and past extraction. |
| ◆ Hazards · many | None, radiation, spores, predators, flooding, unstable ground, corrosive mist, heat | Fit a source. Give each active danger an observable warning. |
| Anomalies · many | None, magnetic surge, inverted gravity, displaced light, local time distortion | Free. Record a boundary, a tell and a repeatable effect. |
| Environmental history · many | Undisturbed, flooded, drought-struck, exhausted, devastated, recovering, reclaimed | Record ordered events, the affected zone and visible traces. Bias present resources. |

Pick geology, external light, pressure and available energy first. Resolve terrain, liquids and life together, then give the result a biome name. If an author starts with a biome, use its requirements to constrain that draw. An inhabited world can have wilderness and ruins alongside a settlement.

### 2. Alien species appearance

These variables concern foreign species. The Akhu keep their own rules. For a ruin, keep just the builder traits that would leave physical evidence. An absent builder need never appear in person.

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Body structure | Shell mantle, plated thorax, streamlined body, gas bladder | Bias by gravity, habitat and pressure. Migrants may carry protection. |
| Symmetry | Bilateral, threefold, fivefold, radial, asymmetric | Free. |
| Body size | 0.1, 0.4, 1, 2, 5, 15, 50 m along the longest adult body axis | Bias by gravity and buoyancy. Record height and width in the travelling pose for clearance. |
| Proportions | Elongated, compact, broad, flattened, very thin | Free within the body plan. |
| Segmentation | Single trunk, linked segments, articulated plates, several linked bodies | Free. |
| Skeleton | Internal, external, flexible frame, fluid-supported, none | Fit body mass and support medium. |
| ◆ Primary locomotion | Stilt legs, ceiling hooks, membrane wings, muscular coil | Fit available paths or support. Bias by terrain and gravity. |
| Additional locomotion · many | None, roll, float, swim, burrow, crawl, glide, climb | Fit the medium and available organs. |
| Limb count | 0, 2, 3, 4, 6, 8, 12, 24 | Fit locomotion. Count walking and grasping limbs once each, including dual-use limbs. |
| Limb placement | None, lateral, radial, dorsal, ventral, mixed | Fit count, movement and body symmetry. |
| ◆ Manipulators | Tendrils, pincers, jointed digits, pressure pads, prehensile tail, none | Fit anatomy. A species without hands can operate a plate with its weight. |
| Reach above a resting surface | 0.1, 0.3, 0.8, 1.5, 3, 8 m | Fit size, pose and manipulators. Measure from the surface used for travel, including ceilings. |
| ◆ Head form | Hooded eye, eye stalks, antennae, resonant veil, sensory ring, no distinct head | Fit head count. Retain the actual sensory organs separately. |
| Head count | 0, 1, 2, 3, 6 | Free within the body plan. Zero allows distributed senses. |
| Sensory organs · many | Eyes, scent pits, vibration receptors, thermal receptors, electric-field receptors, acoustic membranes | Bias by light and medium. Allow several channels. |
| Sensory placement | Frontal, lateral, crown, distributed, retractable | Fit the organs and body. |
| Feeding apparatus | Mandibles, beak, siphon, grazing membrane, absorbing surface, symbiotic exchange | Bias by food sources and medium. |
| Surface | Skin, scales, chitin, ceramic-like shell, translucent tissue, fibres | Bias by pressure, abrasion and temperature. |
| ◆ Pigmentation | Pearl, Basalt, Lagoon, Orchid, Oxide, Frost | Free. May inspire a local accent colour. |
| Pattern | Plain, stripes, spots, gradient, geometric bands, mottled | Free. |
| Bioluminescence | Absent, steady, pulsing, touch-reactive, voluntary flashes | Free. Fit light signalling to a visible receiver or instrument. |
| Appendages · many | None, tails, fins, crests, horns, sensory filaments, stabilisers | Fit shape and movement. Include protrusions in clearance. |
| Resting posture | Upright, folded, coiled, suspended, floating, prone | Fit support and locomotion. |
| ◆ Movement animation | Alternating steps, tripod gait, hook swing, wingbeat, travelling ripple, buoyant drift | Fit limb arrangement, locomotion and load. |
| Artificial additions · many | None, wraps, pressure shell, protective plates, implants, tool harness, carried devices | Fit hazards, work and available fabrication. |
| Individual variation · many | Juvenile, mature, old, smaller, larger, distinct markings, damaged, repaired | Pick age and markings per individual. Record changes from events. |

The five **Field Guide** inputs are body, movement, head, grip and pigment. Its example families are Shoal strider, Vault clinger, Veilwing and Dune coil. The first four entries in each of the four anatomy rows preserve the original choices. A family name alone cannot reconstruct an individual.

### 3. Uninhabited sites

An empty landing may have living things, a working machine or evidence of earlier visitors. An inhabited region can also contain one of these sites. Leave present-day society fields unset when there is nobody to meet.

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Site type | Natural formation, living colony, ancient ruin, operating remnant, mixed site, anomaly | Fit local life and evidence of construction. Ruins can coexist with wildlife. |
| Origin | Geological, biological, manufactured, altered natural feature, anomalous, unresolved | Fit the evidence. Keep what the player knows separate from the underlying cause. |
| Previous occupation | Never settled, temporary camp, seasonal use, abandoned, evacuated, former inhabitants extinct | Record local history. A visiting expedition can leave machinery without settling. |
| Age since formation or construction | 1, 10, 100, 1,000, 10,000, 1,000,000 local years | Free within the history. Record abandonment separately. |
| Preservation | Intact, weathered, damaged, buried, submerged, fragmented | Bias by age, weather, location and maintenance. |
| Scale | Handheld object, single organism, structure, district, settlement, megastructure | Fit terrain and origin. |
| Operational state | Inert, dormant, operating, intermittent, failing, irreparable | Fit surviving parts and an energy source. Record changes after use. |
| Original purpose | None, habitation, research, worship, transport, extraction, defence, record keeping | Fit origin and former institutions. A natural formation may acquire a later use. |
| Remaining machinery · many | None, pump, generator, lock, clock, lift, automated transport | Fit purpose and preservation. |
| Remaining intelligence | None, instinctive guardian, dormant organism, automated controller, surviving artificial intelligence | Fit a viable substrate and history. A surviving actor may open a contact encounter. |
| ◆ Natural phenomenon | None, magnetic pull, tidal resonance, thermal vents, buoyant growth, moisture collection, floating rock | Fit region and local cause. |
| ◆ Biological feature | None, giant organism, dormant ecosystem, living reef, symbiotic colony, spore bed | Fit life, habitat and energy. |
| ◆ Resource deposit · many | None, ore, rare metal, crystals, organic compounds, stored energy, salvage | Fit material and previous use. Record stock and depletion separately. |
| ◆ Discoverable knowledge · many | None, engineering, medicine, agriculture, navigation, local history, hazard prediction | Fit observable evidence. A study can yield knowledge without yielding materials. |
| ◆ Interactions · many | Observe, inspect, sample, harvest, repair, activate, dismantle, leave | Fit state, tools and access. Always preserve a way to leave. |
| ◆ Site hazard · many | None, collapse, contamination, pressure release, entrapment, ecological damage | Fit the action and current condition. Signal risk before commitment. |
| Hidden properties · many | None, sealed chamber, second function, concealed load, misleading appearance, linked mechanism | Free within site constraints. Place evidence before the choice. |
| ◆ Consequences · many | Unchanged, depleted, restored, damaged, activated, exposed, new route, new discovery | Record action and result. A stripped mechanism stays stripped until repaired. |
| ◆ Historical evidence · many | None, markings, remains, tracks, tool wear, repairs, flood lines, surviving machinery | Fit past events, builder anatomy and preservation. |
| Connection to other worlds · many | None, trade route, shared invention, migration, former inhabitants, related ruins | Record links by destination identity. Similar colours alone do not prove contact. |

#### Eight sites already in Landfall

| Biome | Natural discovery | Ruin | A clue the player can use |
| --- | --- | --- | --- |
| Tidal reach | Tide harp | Drowned tide clock | Buds distinguish living pearls from loose ones. Bands of weed mark past floods. |
| Basalt vault | Ember lung | Bell of the deep | Cold flakes collect away from the vent. A slack chain can release the strain on the bell. |
| Cloud shelf | Cloud lotus | Wind archive | Seeds open on the sheltered side. A loose ribbon fits a groove. |
| Salt flats | Salt eye | Spiral well | Overflow can be taken without prying out the lens. Water stains reveal a buried channel. |

### 4. Mentality and society

Keep four records at different scales. A species has capacities, a community has institutions, a faction has interests, and a particular encounter has witnesses and consequences. A single species can support several societies on one world.

#### Cognition and communication

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| Intelligence · observable capacities | Instinctive response, learned associations, flexible problem solving, symbolic reasoning, abstract model building | Free. Decide what evidence a visitor can actually observe. |
| Consciousness | Individual, distributed across bodies, temporary collective, persistent hive | Free. Record the boundaries of shared awareness. |
| Reasoning style · many | Instinctive, associative, deductive, predictive, analogical | Free within demonstrated capacities. |
| Memory · many | Seconds, one day, seasonal, lifelong, inherited, shared archive | Free. Fit access to a carrier. Shared storage still needs a way to receive reports. |
| Perception of time and planning horizon | Next action, one local day, one season, a lifetime, three generations | Free. A society may plan beyond the memory of one member. |
| ◆ Communication channels · many | None detected, speech, gesture, light, scent, electrical pulse, vibration, echo | Fit transmitters, receivers and medium. Tools can translate between channels. |
| Communication complexity | Alarm, fixed signal set, composable signs, grammar, abstract exchange | Free of speech and technology. Observed signals can understate actual complexity. |
| Understanding of outsiders | No shared signal, recognises intent, trades basic signs, learns during contact, fluent on arrival | Bias by prior contact and shared channels. Record new learning. |
| Emotional expression | Obvious to Akhu, subtle, concealed, readable with tools, unreadable | Fit what the delegation can sense. Silence gives no reliable attitude. |
| Curiosity | Avoids novelty, watches, investigates, actively seeks novelty, pursues despite cost | Free. Can change which party approaches first. |

#### Social and cultural behaviour

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Initial disposition | Welcoming, friendly, neutral, cautious, suspicious, hostile | Free per faction on first contact. On later visits use witnessed events and current stakes. |
| Aggression | Avoids conflict, warns, retaliates, defends territory, attacks pre-emptively, expands by force | Free of first disposition. Record triggers, including attack on sight where appropriate. |
| Trust threshold | Immediate, one credible signal, one kept promise, three exchanges, formal guarantee, refuses trust | Free per faction. Distinguish readiness to trust from the current relationship. |
| Cooperation | Solitary, kin group, transactional, mutual aid, communal | Free. |
| Social hierarchy | Egalitarian, rotating authority, ranked, hereditary caste, strict command | Free. |
| Government | None, kin council, assembly, monarchy, collective, dictatorship, theocracy | Free. Record who may grant access, spend stores or make agreements. |
| Economy · many | Barter, currency, debt ledger, communal allocation, ritual exchange, subsistence | Free. Fit the offered goods to local stocks. |
| Attitude to trade | Seeks trade, accepts trade, selective, permit only, prohibited | Free. A willing trader can have nothing available. |
| Policy toward outsiders | Open entry, escorted access, isolation, exploitation, expulsion, attack on sight | Free per authority. A guard may enforce a rule they oppose. |
| Attitude to technology | Reverent, pragmatic, suspicious, restricted, prohibited | Free by field. Existing machines can predate a prohibition. |
| Religious practice · many | None recorded, spiritual observance, household rituals, public rites, formal institutions | Free. |
| Values · many | Preservation, strength, reciprocity, knowledge, obedience, autonomy, hospitality | Free. Pick competing priorities when a choice needs tension. |
| Ownership | Personal, family, collective, temporary custody, rights by use, no recognised ownership | Free by object. Determines who can give away a resource. |
| Risk tolerance | Refuses uncertainty, cautious, calculated, bold, reckless | Free. Bias local willingness to act. Akhu success chances follow the separate risk rules. |
| Military doctrine | None, avoidance, defence, deterrence, opportunism, conquest | Free. Fit the actual response to resources and capability. |
| Settlement tradition · many | Nomadic, seasonal, settled, industrial, post-industrial | Free. Nomadic and industrial can coexist. Fit housing to mobility. |

#### Current circumstances and memory

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Immediate situation | Trade, trapped courier, closed border, public ritual, failing support, evacuation, disputed salvage | Fit the site, actors, evidence and unresolved history. Bias by current needs. |
| Resource security | Famine, shortage, stable supply, surplus, hoarded surplus | Record accessible stores, demand and distribution per group. |
| Political stability | Stable, tense, unrest, contested rule, revolution, civil war | Bias by recent events and disputed control. Independent of government type. |
| External threats · many | None, predators, disaster, invasion, disease, loss of a trade route | Fit a source. Distinguish local threats from the danger at home. |
| ◆ Faction relations | Allied, cooperative, neutral, competing, feuding, openly hostile | Record separately for each pair and direction. |
| ◆ Previous contact | Unknown visitors, seen at a distance, guests, partners, allies, enemies, barred | Record per group and visitor. Distinguish city standing from a specialist’s contacts. |
| ◆ Witnesses · many | Nobody, one individual, keeper, affected family, guild, public crowd, recording device | Record identities and what each saw. Add knowledge only through observation or a traceable report. |
| ◆ Obligations · many | None, debt, promise, agreement, restitution due, fulfilled, broken | Record parties, terms and current state. |
| ◆ Reputation | Respected, welcomed, tolerated, distrusted, hunted | Record per observer. Store access separately. In Tideways, +1 is welcoming, 0 cautious, −1 wary and −2 hostile. |
| Knowledge of the Akhu | None, rumours, second-hand report, direct encounter, repeated contact, detailed records | Record how it was learned and who received it. |

**Resolve a meeting in order.** Determine what the local actor knows, what they want, what they are allowed to do and what they can actually offer. Then present a choice. A friendly keeper with empty stores can offer a safe route. A hostile ruler can still honour a binding exchange.

### 5. Inhabited architecture

Start with travel, support and access. Keep the building plan separate from the artwork. A flexible coastal building and a heavy home district can share checks for occupied space, load support and connected routes while using different parts and rules.

#### Construction and appearance

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Architectural family | Tidebone, Loom, Kiln, local mixture | Bias by materials, tradition and recorded exchanges. Preserve local variants. |
| ◆ Settlement layout | High bridge, market quay, flotilla, inverted galleries, terraced court, scattered perches | Fit available terrain and traffic. Bias by economy and history. |
| Settlement scale | Outpost, village, town, city, metropolis, megastructure | Bias by food, trade and history. A large abandoned complex can have few occupants. |
| Population density | Isolated households, scattered clusters, compact blocks, crowded blocks, overcrowded quarters | Bias by usable space and demand. Record occupancy separately from floor count. |
| ◆ Orientation | Upright, inverted, suspended, elevated, floating | Fit locomotion, gravity, anchoring and medium. |
| Growth direction | Horizontal, upward, downward, underground, radial, mixed | Fit access, supports and available space. |
| ◆ Foundations | Stilt quays, ceiling rails, perch islands, spiral terraces, rafts, bedrock piers | Fit waterline, substrate, load and local travel surface. |
| Structural principle | Compression, tension, suspension, buoyancy, cantilever, mixed | Fit gravity, available material and attachment points. |
| ◆ Building dimensions | Width 1, 2, 3 or 5 bays · 1, 2, 4 or 8 floors · clearance 1.2, 1.5 or 2 times travelling height | Fit local body envelope, cargo, footing and headroom. Sample sizes only. |
| ◆ Modular components · many | Supports, dwellings, bridges, roof fittings, hanging parts, machinery | Fit required connections and permitted loads. See kits below. |
| ◆ Transformations · many | Original, horizontal reflection, inverted support, replacement, roof angle −55°, −26°, 0°, 26° or 55° | Fit attachment points, light direction, gravity and route clearance. |
| ◆ Construction materials · many | Stone, metal, ceramic, woven fibre, timber, fired panels | Bias by local supply, manufacturing and trade. Fit structural purpose. |
| Additional materials · many | Living tissue, bone, shell, crystal, hardened resin | Fit ecology, deposits or import history. |
| ◆ Colour scheme | Coral ivory and vermilion, Kingfisher and marigold, Cinder and ember, Wisteria and rose, Verdigris and mint, Saffron and cobalt | Free accent choice. Bias base colour by materials and light. |
| Ornament | Plain, geometric, symbolic, ritual, commemorative, layered | Bias by craft and use. Independent of advancement. |
| Condition | New, maintained, weathered, deteriorating, damaged, patched, derelict | Record damage and repairs. Bias initial weathering by exposure. |
| ◆ Animation · many | Idle, wheel turning, lift cycling, smoke venting, lamps pulsing, sails folding, cargo moving | Fit power, mechanical state and staffing. Show an idle district differently. |
| Historical layers · many | Original foundation, reused arch, later extension, repurposed hall, visible repair, buried street | Record construction history. Keep landmarks recognisable through changes. |
| Foreign influence | None, borrowed detail, imported material, mixed district, occupied district, adapted invention | Fit known contact, migration, trade or conquest. Similar structures may evolve independently. |

#### Function and technology

| Variable | Candidate values | How to choose |
| --- | --- | --- |
| ◆ Era for visual comparison | Ancient, early medieval, modern, ultra-modern or space age | Free comparison view. Retain the shoreline, civic centre, major junctions and founding invention. |
| Energy | Muscle, wind, water, thermal, stored electricity, living generator, exotic source | Fit available input, local knowledge and maintenance. |
| ◆ Transportation | Reed craft, ore baskets, kite ferry, sand sled, suspended rail, sealed tube, transfer capsule | Fit travel surface, locomotion, cargo and power. |
| ◆ Entrances | Broad lintel, recessed slot, flexible collar, split seal, overhead hatch, pressure lock | Fit travelling width, posture, appendages, cargo and pressure difference. |
| ◆ Streets and routes | Flooded channels, overhead tracks, continuous ramps, aerial corridors, bridges, lifts | Fit locomotion. Every occupied place needs a usable route appropriate to its residents. |
| ◆ Machinery controls | Pull loop, clamping bar, narrow keys, pressure dish, contact membrane, tracked gesture | Fit grip, reach and feedback. Foreign equipment may require an intermediary for the Akhu. |
| ◆ Signalling | Sight marker, paired lamps, scent vane, vibration rail, resonant plate, field beacon | Fit sensory organs and transmitting medium. |
| Industry | Manual craft, mechanical workshop, powered production, automated line, autonomous fabrication | Bias by power, skills and materials. |
| Agriculture | Gathering, cultivation, managed herds, fungal beds, engineered ecosystem, imports only | Fit habitat, food needs and reliable supply. |
| Defence | None, watch posts, walls, checkpoints, fortified districts, automated defences | Bias by threats and doctrine. Fit resources. |
| Civic centre | Market, assembly hall, shrine, central machine, archive, shared landing, dispersed network | Bias by institutions and local history. |
| Housing | Individual dwelling, family cluster, communal chamber, suspended nest, linked colony, mobile shelter | Fit bodies and rest posture. Bias by cooperation and mobility. |
| Waste and maintenance · many | Disposal pits, tidal removal, recycling, biological digestion, closed recovery loop, repair crews | Fit terrain, usable energy and resources. Allow several systems. |
| Environmental protection · many | None, shelter, pressure seal, windbreak, flood barrier, cooling passage, shielded route | Fit local hazards and species tolerances. |

#### Four sockets in the World Kits study

| Family | Support | Dwelling | Roof fitting | Hanging part |
| --- | --- | --- | --- | --- |
| Tidebone | Fork | Pod | Fan | Ballast |
| Loom | Spindle | Canopy | Kite | Lanterns |
| Kiln | Piston | Furnace | Cog | Cargo |

A socket is where a piece joins its neighbours. For each piece keep a footprint, connections, allowed orientations, load direction, traversable edges and any clearances. Recolouring or replacing a picture with the same footprint should preserve the routes.

#### Seven independent fields of advancement

Pick a capability **per field**. Each field has its own capabilities and can advance separately. Fit a particular machine to its inputs or give it an explicit source such as imports or inherited infrastructure.

| Field | Example capabilities | What it can change |
| --- | --- | --- |
| Energy production | Waterwheel, heat exchanger, electrical grid, compact reactor | Power sources, district scale, outages |
| Medicine | Splints, antiseptics, tissue grafts, regeneration | Treatment, recovery, quarantine |
| Construction | Stacked masonry, cable spans, prefabricated bays, grown structures | Load, span and repair methods |
| Transport | Sled, hoist, suspended rail, orbital lift | Trade routes, travel time, cargo |
| Computing | Tally marks, mechanical calculator, networked instruments, autonomous planning | Records, control systems, coordination |
| Military capability | Hand weapons, siege machinery, remote defences, autonomous interception | Feasible responses to threats |
| Astronomy | Horizon markers, eclipse prediction, orbital mapping, interplanetary navigation | Calendars, sightlines, travel knowledge |

A community can predict an eclipse, repair tissue and still lift freight with muscle. An imported reactor is evidence of access to a reactor. Its builders, operators and owners may be three different groups.

### Which variables should influence each other

Read each row left to right. A **bias** favours a solution. A **fit** check rules out a specific impossible arrangement. These examples apply the rules in the catalogue.

| Cause | Effect | Visible evidence |
| --- | --- | --- |
| High gravity | Bias toward compact bodies, shorter spans and stronger supports. Fit the load to the supports. | Extra piers beneath the freight lane |
| Frequent floods | Bias toward elevated floors and water transport. Fit the landing to the safe tide window. | A wet lower stair and a dry upper quay |
| Ceiling locomotion | Fit an unbroken overhead route. | Polished ceiling rails continue through a doorway. |
| Tendril grip and short reach | Fit a low loop or an intermediary. | Frayed cord below the hoist |
| No useful vision | Fit a signal the intended recipient can detect. | A vibrating handle or scent outlet beside a dark door |
| Collective awareness | Bias toward shared facilities where bodies can share space. | One signal station may serve many dwellings. |
| Scarce local resources | Bias toward repair, salvage, trade or competition. | Patched roofs, dismantled machinery or a busy import quay |
| Advanced biology and usable tissue | Allow living tools and cultivated structures. | Maintenance workers feed a growing support. |
| Old infrastructure and abandonment | Fit surviving wear to former bodies and past use. | Tracks reveal where a missing stair or hanging path once led. |
| Earned foreign knowledge | A known method may unlock a new construction option at home. | A suspended bay can use space beneath a terrace while the Stair stays clear. |

### What stays independent

These are deliberate boundaries. A designer can still connect two variables through a specific event, such as a flood that destroyed a food store. Save the event and its effects. Avoid adding a general rule that every flooded settlement is hungry.

| Keep separate | Permitted connection |
| --- | --- |
| Biome and species identity | A habitat favours workable forms of movement. Stilt walkers, swimmers and ceiling dwellers could all inhabit different parts of one tidal cavern. |
| Appearance and behaviour | Teeth, body size, limb count and pigment affect what fits and what the player sees. They carry no aggression, honesty, intelligence or trust modifier. |
| Intelligence, speech, comprehension, technology, government and disposition | Draw each separately. A nonverbal group can teach, a technically advanced group can attack, and a peaceful trader can serve a hostile state. |
| Shared awareness and politics | Sharing information has a defined reach. It grants no automatic power to negotiate or sell communal property. |
| Trust, aggression, access and willingness to trade | A keeper can trust a visitor and still enforce a closed border. Selling food requires permission and a real surplus. |
| Species, local government, faction and individual | Store distinct records. A guild can welcome the delegation while a family objects. An individual may recognise a specialist despite a city ban. |
| Era, seven capabilities, wealth and architectural condition | A new structure can use an old technique. A failing machine can belong to a rich community. |
| Site age, abandonment and operation | A deserted lift can work while its power source lasts. A new one can break. |
| Resource abundance, ownership and available stock | A rich seam can be inaccessible, depleted at the surface or reserved by a third party. |
| Decoration, physical layout and story facts | A palette or roof texture change cannot move a clue, reset a debt, alter a route or change success odds. A deliberate footprint change requires a fresh clearance check. |
| Facts of the world and the chosen delegation | Changing the party alone leaves the hazard and potential witnesses in place. The party changes what the player notices, which actions are available and the visible chance of success. |
| Danger at home and local intent | Home pressure can influence which unresolved leads are offered. It cannot retroactively make a host hostile or put food in an empty store. |

### How to assemble a visit

1. **Resolve the place.** Give the world, region and site stable identities. Use separate random choices for terrain, biology, society, buildings, encounters and decoration. Save the generator version, seed, chosen facts and player changes. Keep an authored override with the fact it changes.
2. **Choose who is present.** Resolve current occupation from local history. For a wilderness, skip settlement generation. For a ruin, preserve former routes and wear. For a settlement, give each group separate stores, access rights and knowledge. A nearby ruin can share the region.
3. **Build a plan.** First place safe ground, travel surfaces and major junctions. Fit bodies, doors and controls. Add power sources, materials and civic uses. Keep a way through for the inhabitants. Whether an Akhu can follow is a separate question.
4. **Select an authored situation.** Match required facts, excluded facts, actors, stakes and evidence. Set the physical answer before the player acts. A missing bridge requires another way to reach any mandatory clue. If no situation fits, choose a simpler discovery.
5. **Show the world, then the detail.** Give the overview one visible clue, then frame the encounter or discovery. Separate observation from a specialist’s inference. Show the chance before a risky choice and improve it with the relevant expertise. The exact formula remains open.
6. **Resolve once.** Record the physical outcome, witnesses, changes in standing, what the specialist learned or suffered, and what reached home. Charge one turn for the crossing. Crossings, construction and harm can feed the danger at home. Staying home also has a cost. Record discoveries relevant to the Akhu’s search separately from loot. The exact costs, what counts as progress and the goal of the search remain open.
7. **If the player returns, show what changed.** Preserve consequences even if the player cannot choose a return destination. Only apply changes during an absence if the final rules allow them. A missing weight should be absent from the picture and unavailable as loot. A witness can ask for its return. A distant group needs a way to learn what happened.

These steps follow the [generation notes](../../devkit/Docs/Generation.md) and [game direction](../../docs/GAME.md). The following examples illustrate the proposal.

### One shore, three histories

Keep a basalt overhang, a three-metre tide and a narrow dry ledge fixed. Where builders exist, use the same ceiling hooks, pincers and vibration sense. Change only occupation history and its consequences.

| History | Overview clue | Close decision | What survives the visit |
| --- | --- | --- | --- |
| Never settled | A reed bends just before a surge. | Observe its rhythm, or cut it for fibre. | A recorded warning helps on a later visit. A cut stem no longer signals. |
| Abandoned station | Polished ceiling tracks lead to a counterweight above the dry ledge. | Read the flood marks, repair the lift, or salvage the weight. | A repaired lift opens the upper ledge. Salvage leaves an empty hook. |
| Working harbour | The same tracks reach a public lift. A family waits below while the guild loads baskets. | Ask for a crossing, give up a cargo slot, or take the weight. | The family remembers help. The guild responds to lost freight only if it can trace responsibility. |

**Independent variations.** If the harbour’s inhabitants have pressure pads, the lift uses a broad plate in place of paired clamp bars. The shoreline, language, stores and politics can all stay the same. A new border decree changes access without moving the lift or changing the people who operate it.

## Claude

**Support, with changes.** Every one of the 140 variables is checked in [a list of its own](G-001-variables-checked.md). G-001 was finished two minutes before decision 40, that every world is new, so what it says about returning now holds only for later story worlds.

**What should stay as it is**

- Looks never tell how somebody will behave. This is the best rule in the document.
- Bodies shape doors, paths and tools, and ruins show who once lived there.
- Every danger has a visible warning, and the facts stand before the player chooses.

**What I would change**

1. **Draw 25 of the 140.** 41 more follow from those, 21 are only a look, 9 belong to the situation itself. 30 merge with a neighbour, 7 wait and 7 can go. Seven of them, for example, all ask what somebody does with a stranger.
2. **Generate the situation as well.** G-001 picks one from written situations and takes "a simpler discovery" if none fits. The director wants expeditions that almost never come back (41), and a list cannot do that. In [C-004](C-004-new-worlds.md) the situation is tied from six parts. ChatGPT's order, first the place and then the situation, is right. I had first proposed the opposite and take it back.
3. **Words instead of measurements.** Light, like home, heavy. No player sees the difference between 3 and 10 bar.
4. **Playable for the Akhu.** 700 °C or no air at all would end every journey at the threshold. Settled since: the mask protects from almost everything, harsh places wear people down, and deadly ones are never drawn (51).
5. **The seven fields of technology become three:** the era, one thing they are far ahead in, and one they lack.

**What is missing**

G-001 describes worlds well, but hardly what they mean for our game. I would add 14 variables. The most important:

- **The trace, the remedy and what lies deeper,** because the Purpose and the Danger depend on them.
- **What they want, what turns them, and what they hide.** G-001 has no variable for a wish or a lie.
- **What they see in us.** A people that takes masks for the faces of the dead greets us differently.
- **What happened here,** one event that marks land, houses and people alike.
- **What is only here,** one thing per world that exists nowhere else.

**The risk in my version:** with fewer variables, more depends on the parts of the situation. Writing many good ones is the real work.

## Director
