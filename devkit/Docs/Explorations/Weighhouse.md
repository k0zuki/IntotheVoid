# The original Weighhouse · winter and the Stair

**Historical build** — `Weighhouse.html`. The Vey and the Stair belong to this version. Later design work names the playable people the Akhu, their home Lif Khuf and the opening the Grand Void. The mask inheritance story below is preserved as written. Its status in the later setting is undecided.

## The story players first encountered

### The city is the mechanism

> The Vey wear the masks of the dead until their own porcelain faces harden. They have built their last city on the two arms of a balance. When the arms are level, a flight of stairs extends beyond the mountain. Nobody knows who laid the first stone.

### Open the winter refuge

> House 16,000 Vey across all six districts, visit three worlds and set aside 6 food and 5 lore. You can keep playing after opening the refuge. There is no deadline.

### Assign the city’s shifts

> Select a floor in either tower. A gold diamond marks a working district. Each new tier shelters 2,000 residents. Every two tiers support one more shift. Only staffed floors produce resources or supply guards and medics. Press Work a cycle to produce goods, eat and heal without travelling.

### Food and ash

> Each pair of tiers eats 1 food per cycle, rounded up. Every fourth cycle an ash storm costs 3 more. Shortages consume iron for the emergency kitchens. If stores run dry, open reserves to recover 2 food at the cost of 1 lore if available.

### Open the Stair

> Select a signal and two delegates. Each crossing costs 1 food, plus 1 iron for every unmatched tier between the wings. These weights are spent as the treads fall away. Every return advances production and upkeep by one cycle.

### Read the scene

> Inspect the markers before choosing. Different people notice different clues. Skills can open new approaches. Force starts at 1. The Warden adds 2, the Scout adds 1 and a staffed Watch adds 1. Choosing an outmatched fight means defeat. Retreat costs the full crossing. Injured people miss two cycles.

### Revisit a place

> A decision can outlast the expedition. Check your journal for changes, unique discoveries and their effects. Their benefits usually start on the next cycle.

## People and work

| Delegate | Specialty | Skill text | Personal note |
| --- | --- | --- | --- |
| Ilo | Reader | Customs, speech and patterns. | Quiets a room by standing very still. |
| Kes | Scout | Trails, wildlife and +1 force. | Once crossed the ash sea on stilts. |
| Orra | Mason | Machinery, structures and salvage. | Hears a broken cog through seven floors. |
| Ven | Medic | Wounds, toxins and living things. | Knows which masks hide a fever. |
| Tal | Warden | Defences, tactics and +2 force. | Remembers the names on both sides. |

| District | Position | Cycle 1 | Tier I / II while staffed | District text |
| --- | --- | --- | --- | --- |
| Archive | Upper west | Sealed | 1 / 2 lore | A city of copyists, translators and ink grinders. The oldest books are written on the backs of spent masks. |
| Foundry | Middle west | I · active | 2 / 3 iron | The smelters make lifelines, tram rails and the expendable iron weights that keep the Stair true. |
| Glasshouse | Lower west | I · active | 2 / 3 food | Warm runoff from the furnaces keeps barley alive under glass. Whole streets turn the beds at dawn. |
| Infirmary | Upper east | Sealed | Prevent 1 / 2 injuries | The high vault is a refuge for quarantine crews and the mask makers who set a broken face. |
| Watch | Middle east | I · idle | +1 force / also +1 lore on a successful force check | Wardens drill on the bridges. A crew on duty supplies armour and a fire team to both delegates. |
| Orchard | Lower east | I · active | 2 / 3 food | Dwarf pears grow on the old lift cables. The root cellars double as winter quarters for their keepers. |

## Economy and order of resolution

Cycle 1 opens with 8,000 residents, 8 food, 4 iron and 1 lore. The first party is Ilo and Kes. The first route is Red Thread. The starting three shifts generate 4 food and 2 iron before 2 food upkeep. The west and east each carry two tiers.

- Each district has two tiers. Restore for 3 iron or add a second tier for 5 iron and 2 lore. Far window reduces the iron cost of either build by one. A tier houses 2,000, so a completely occupied build reaches 24,000. Building may activate the district when staffing capacity allows.
- Available shifts equal one plus the whole number of tier pairs, capped at six. One shift operates the whole district. Active food producers each add one plus their tier count. The Foundry uses that same rule for iron. The staffed Archive gives its tier count in lore.
- Ballast equals the absolute difference in occupied tiers between wings, reduced by one with Hinge dies, to a minimum of zero. It is spent immediately alongside the travel ration. The fiction describes level arms. The code allows an uneven settlement to cross by paying ballast.
- Two distinct rested delegates cross. Their skills unlock options and provide private observations. The first arrival offers general details for each marker if the skill is missing. Later scenes show observations to matching roles. Choices leading directly to a negative food or iron result check affordability. A listed defeat branch lets players try an outmatched fight.
- Tick production from the previous world state, then resolve the encounter payout, discoveries, memories and visit count. Returning also saves a journal entry. Successful force with a staffed tier II Watch adds a single lore bonus for the crossing. Apply Gill filter before the Infirmary. Decrease existing rest timers by one, set new casualties to two in party order and remove recovering members from the next party.
- Settle food, iron, then lore. Each food shortfall removes available iron before that cycle’s new iron is credited. Negative iron uses lore. Stores bottom out at zero. The loss tally records missing food and emergency withdrawals. Opening reserves at zero food immediately grants 2 food and adds 2 loss, spending 1 lore if available.
- Increment the cycle. The first unvisited world becomes the suggested route. A withdrawal still resolves a visit, pays the full fee and records “Empty packs”. The withdrawal text reads “You turn for the Stair while the treads still hold. The city has spent a cycle waiting.”
- Opening the refuge requires all six districts, at least eight occupied tiers and three different recorded worlds. It consumes 6 food and 5 lore, marks the win and leaves play open. Progress is local to this prototype under `weighhouse.folio.1`.

### Discoveries and continuing relationships

| Journal entry | In-game description |
| --- | --- |
| Tide kin | +1 food on even cycles while the family still welcomes you. |
| Freight stamp | +1 iron with iron shipments while your freight pact holds. |
| Hinge dies | The first floor of imbalance costs no ballast. |
| Salt calendar | +1 iron on iron hauls from the Nail Sea. |
| Honeydark graft | +1 food each cycle from living fans. |
| Gill filter | Delegates return from Honeydark uninjured. |
| Sun garden | +1 food while the Orchard works and +1 on food hauls from Saffron Bridge. |
| Far window | All construction costs 1 less iron. |

The program checks the Red Thread alliance and Ninth Kiln pact directly for those bonuses. A past token can remain visible after a relationship has changed. A return outcome with no memory field preserves the prior memory. Other rewards depend on possession of the named token.

### Winter ending

> The refuge is open. The next winter will find us here.

> A procession of people still wearing their parents’ masks files through the high doors.

The first matching condition supplies the next line.

| Condition in priority order | Text |
| --- | --- |
| Red Thread · ally | Red knots hang from the rail. The waders have sent a boatload of mussels. |
| Ninth Kiln · strike | A hundred iron hinges, each with a child’s mark, turn without a sound. |
| Saffron Bridge · teacher | Eri stands on the top step in a sash of woven noon. |
| Otherwise | Every window on the mountain lights at once. |

Any shortage or seed-bank withdrawal triggers “At supper the seed keepers mark the lean cycles on the table with a knife.” Otherwise the text reads “For the first time in living memory, every kitchen is serving a full bowl.” Both end with “Far below, the Stair takes another step.”

## Six-world script archive

The original script contains 158 scenes, including 89 ending nodes, 223 choice rows and 48 specialist clues. The following entries retain each authored scene and choice. An arrow leads to the named scene key within the same world. Any listed rewards are base values before home bonuses. The shared emergency withdrawal is described above.

| World | Setting | Incoming signal | First scene | Ending nodes |
| --- | --- | --- | --- | --- |
| Red Thread | Tidal delta | A rhythm in water | [`land`](#reed-land) | 16 |
| The Nail Sea | Salt basin | A dark noon | [`land`](#salt-land) | 11 |
| Saffron Bridge | Highland confederacy | A brass chime | [`land`](#scale-land) | 18 |
| The Ninth Kiln | Industrial canyon | Nine whistles | [`land`](#kiln-land) | 13 |
| Honeydark | Fungal forest | A warm breath | [`land`](#lung-land) | 15 |
| The Second Sea | Suspended metropolis | White interference | [`land`](#veil-land) | 16 |

## Red Thread · Tidal delta

**A rhythm in water** — A measured tapping. Something wet touches the step.

| Marker | General observation |
| --- | --- |
| The bowl | Old tide lines mark its inside. Someone uses this bowl again and again. |
| The towers | Thin cords connect each home to the water. Three of the lines are taut. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#reed-land) |
| Prior visit with no special flag | Charted | [`again`](#reed-again) |
| `ally` | Welcomed | [`kin`](#reed-kin) |
| `guest` | Guests | [`again`](#reed-again) |
| `ban` | Barred | [`barred`](#reed-barred) |

<a id="reed-land"></a>

### Red Thread · The sinking bowl `land`

> A tall wader folds its wings. A bowl floats between you, taking on water through a pinhole. Red thread circles its rim. Above, the basket towers pull up their ladders. Three small masks still bob on the mudflats.

- **Reader** — Each tower has a bowl. The last one to sink is here, beside your feet.
- **Scout** — The tide is coming up the channels behind the small figures. Their way home will flood first.

- Fold your arms and watch → [`watch`](#reed-watch)
- Lift the bowl clear → [`lift`](#reed-lift)
- Wade out to the small masks → [`flats`](#reed-flats)

<a id="reed-watch"></a>

### Red Thread · A signal travels upriver `watch`

> The red thread dips under. Your host opens both wings. A line of dark sails answers. The rising water lifts a vast net of iron-shelled mussels. Three children are caught on its far side.

- Cut the net beside the children → [`rescue`](#reed-rescue)
- Raise the net from the pulley ◇ Mason → [`winch`](#reed-winch)
- Cut off a loaded corner → [`theft`](#reed-theft)

<a id="reed-lift"></a>

### Red Thread · The missing beat `lift`

> A hundred pale masks turn your way. The wader reaches past your hands, tips the bowl over and spreads its wings. A net rises late. One strand catches the soft flesh under its shell.

- Unwind the strand by hand → [`unwind`](#reed-unwind)
- Seal the wound with clean silk ◇ Medic → [`doctor`](#reed-doctor)
- Retreat up the Stair → [`empty`](#reed-empty)

<a id="reed-flats"></a>

### Red Thread · Six hands on one rope `flats`

> The small waders are children. Each has a loop of net around one wrist. They push a bone knife towards you as the flood picks up the weight of the catch.

- **Medic** — The cords have cut to the shell. Pull the net tighter and the loops will shear the wrists.

- Cut their wrists free → [`rescue`](#reed-rescue)
- Find the slack side of the current ◇ Scout → [`winch`](#reed-winch)
- Drag the catch ashore ◇ Force 3 → [`torn`](#reed-torn) · below threshold → [`swept`](#reed-swept)

<a id="reed-rescue"></a>

### Red Thread · The cost of a cut `rescue`

> The children scramble up your coats. A winter’s catch pours through the cut. In the tower, the wader divides one bowl of broth among five. A sixth bowl waits in the middle.

- Fill it from your rations → [`kinship`](#reed-kinship)
- Copy the host’s share exactly ◇ Reader → [`lesson`](#reed-lesson)
- Leave your bowl untouched → [`guest`](#reed-guest)

<a id="reed-kinship"></a>

### Red Thread · A place on the rope `kinship`

> The children tie a wet red thread through each of your masks. On the way out you see your knots worked into the family ropes. The tower now counts you among its mouths.

**Return** · -2 food · +3 lore · remember `ally` · gain Tide kin

<a id="reed-lesson"></a>

### Red Thread · The sixth share `lesson`

> Every sixth portion goes back into the water. In a reed tray under the floor, infant mussels open to feed. Your hosts send the tray home with you.

**Return** · +3 food · +2 lore · remember `ally` · gain Tide kin

<a id="reed-guest"></a>

### Red Thread · A polite distance `guest`

> The sixth bowl is poured into the nursery under the floor. A child presses a shell into your palm. Its inner ridges record an entire year of tides.

**Return** · +2 lore · remember `guest`

<a id="reed-winch"></a>

### Red Thread · One long breath `winch`

> You take the strain off the children. The net rises with its catch intact. A wader touches its forehead to each of your masks and shows you which mussels to keep alive for breeding.

**Return** · +6 food · +2 lore · remember `ally` · gain Tide kin

<a id="reed-unwind"></a>

### Red Thread · Salt in the cut `unwind`

> Your host folds a wing around your shoulders until the shaking stops. You learn to loosen their clever knots. One delegate carries a deep cut across the palm.

**Return** · +2 lore · 1 injured · remember `guest`

<a id="reed-doctor"></a>

### Red Thread · A new stitch `doctor`

> The wounded wader tries your stitch on a torn sail. By dusk, every family has sent a small basket of smoked mussels down to the Stair.

**Return** · +4 food · +1 lore · remember `ally` · gain Tide kin

<a id="reed-theft"></a>

### Red Thread · The severed rope `theft`

> Enough meat for days. Behind you, the waders knot strips of your coat into the ladder ropes. At the sight of that colour, each ladder rises.

**Return** · +7 food · +2 iron · remember `ban`

<a id="reed-torn"></a>

### Red Thread · The price of the catch `torn`

> You haul the net clear. It takes the skin from two small wrists. The children flee. Nobody comes down to claim the harvest, even when you call.

**Return** · +4 iron · +4 food · remember `ban`

<a id="reed-swept"></a>

### Red Thread · Under the mesh `swept`

> The current rolls you under. A bone knife parts the net above your heads. By the time you can stand, the children have gone and the ladders are up.

**Return** · 2 injured · remember `guest`

<a id="reed-empty"></a>

### Red Thread · Dry ground `empty`

> One by one, the white wings close. You reach the Stair before the flood with both packs empty.

**Return** · No base reward or new flag.

<a id="reed-again"></a>

### Red Thread · Low water `again`

> A ladder hangs just out of reach. Three small masks watch from above. Down on the flats, a new winter net is already drawing tight.

- **Mason** — One long lever could lift the outer edge.
- **Scout** — There is still a dry path to the children.

- Go down to the mud → [`flats`](#reed-flats)
- Wait for the wing signal → [`watch`](#reed-watch)
- Return while it is dry → [`empty`](#reed-empty)

<a id="reed-kin"></a>

### Red Thread · A bowl with your knot `kin`

> The first ladder drops before you reach the flats. Your red knots are on a new nursery tower. The children want to take you diving for its first harvest.

- **Scout** — A line of bubbles marks a deep seam of shell iron.
- **Medic** — The little pale shells are brood stock.

- Dive with the children → [`dive`](#reed-dive)
- Join the communal meal → [`meal`](#reed-meal)
- Study the nursery ◇ Reader → [`lesson`](#reed-lesson)

<a id="reed-dive"></a>

### Red Thread · What the ropes hold `dive`

> Empty iron shells hold the nursery down. A child offers you a knife. You can take the loose shells scattered in the silt, or cut a whole anchor free.

- Gather the loose shells → [`shells`](#reed-shells)
- Sever the heavy anchor → [`betray`](#reed-betray)
- Map the seam below ◇ Scout → [`seam`](#reed-seam)

<a id="reed-shells"></a>

### Red Thread · Discarded armour `shells`

> You come home with a sack of hollow shells and a long rope of young mussels to feed on scraps.

**Return** · +2 iron · +3 food

<a id="reed-betray"></a>

### Red Thread · A tower adrift `betray`

> The current carries the nursery beyond the reef. On the shore, the children pull your red knots apart.

**Return** · +5 iron · remember `ban`

<a id="reed-seam"></a>

### Red Thread · The buried reef `seam`

> The shells lie twenty deep under the black sand. You show the families a way to take iron without disturbing the live beds.

**Return** · +4 iron · +2 lore

<a id="reed-meal"></a>

### Red Thread · Around the fire `meal`

> The children have grown. One ties your pack shut with the knot you used to teach them. Inside are six days of smoked meat.

**Return** · +6 food

<a id="reed-barred"></a>

### Red Thread · Every ladder is up `barred`

> A scrap of your coat hangs from each tower. A little boat drifts towards you, empty except for a broken bone needle and a length of torn net.

- **Reader** — The two loose ends are a request for repair.
- **Mason** — Soft iron drawn thin will hold through a season.

- Send back a coil of wire → [`mend`](#reed-mend)
- Splice the net yourself ◇ Mason → [`pardon`](#reed-pardon)
- Turn back → [`empty`](#reed-empty)

<a id="reed-mend"></a>

### Red Thread · A first rung `mend`

> The boat comes back with a single ladder rung. On the far bank, someone is taking the warning strips down.

**Return** · -2 iron · remember `guest`

<a id="reed-pardon"></a>

### Red Thread · The long splice `pardon`

> An old wader tests the splice, then reworks the rest of the net to match. It leaves you a meal at the foot of the ladder.

**Return** · +3 food · +1 lore · remember `guest`

## The Nail Sea · Salt basin

**A dark noon** — Iron filings stand up. There is salt on the handrail.

| Marker | General observation |
| --- | --- |
| The fissure | The dark crystals gather around metal, even the buckles on your packs. |
| The eclipse | A line of foam has dried along the edge of the shadow. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#salt-land) |
| Prior visit with no special flag | Charted | [`again`](#salt-again) |
| `line` | Fishery | [`line`](#salt-line) |
| `breach` | Flooded | [`breach`](#salt-breach) |

<a id="salt-land"></a>

### The Nail Sea · Seven black threads `land`

> Your boot sticks. A thick black vein under the clear salt has forked, one thread for each iron nail in your heel. The first footprint behind you fills with brine. A fallen blade of silver salt spans the next vein.

- **Mason** — The vein is iron sand. A small piece of steel could draw a whole pocket to the surface.
- **Scout** — The footprints only flood while the black sun is hidden behind the salt blades.

- Pull the nails and walk → [`bare`](#salt-bare)
- Lower a buckle on a cord → [`bait`](#salt-bait)
- Cross on the silver blade → [`bridge`](#salt-bridge)
- Return while the crust holds → [`leave`](#salt-leave)

<a id="salt-bare"></a>

### The Nail Sea · A road for bare feet `bare`

> The sand releases you. At the lip of a rift, brine rises and falls in a slow pulse. Each time the sun slips behind a blade, the water reaches a little higher. Your boots drift away on the rising brine.

- Use the boot nails as bait → [`bait`](#salt-bait)
- Measure the tide against the blades → [`tide`](#salt-tide)
- Cut a channel at low water ◇ Mason → [`sluice`](#salt-sluice)
- Run for the boots → [`dunk`](#salt-dunk)

<a id="salt-bait"></a>

### The Nail Sea · A catch `bait`

> The buckle pulls a black fist of iron through the crust. A second fist follows it up the cord. The knot is slipping. Three empty clefts in the salt would take a line each.

- **Scout** — Brace the cord across two clefts and you can fish here again.

- Tie off a permanent line ◇ Scout → [`setline`](#salt-setline)
- Pull in just the first lump → [`lump`](#salt-lump)
- Haul until the crust gives ◇ Force 3 → [`bonanza`](#salt-bonanza) · below threshold → [`torn`](#salt-torn)
- Rig a self-draining sluice ◇ Mason → [`sluice`](#salt-sluice)

<a id="salt-bridge"></a>

### The Nail Sea · An hour in every inch `bridge`

> Through the blade you can see hundreds of fine bands. A dark layer in every seventh band has the exact width of the eclipse overhead. Beneath the blade, a bulge of ore strains against its thin white shell.

- Copy the pattern of bands → [`tide`](#salt-tide)
- Read the gaps between eclipses ◇ Reader → [`calendar`](#salt-calendar)
- Crack the shell and pry out the ore ◇ Force 3 → [`bonanza`](#salt-bonanza) · below threshold → [`torn`](#salt-torn)
- Fish from the far bank → [`bait`](#salt-bait)

<a id="salt-line"></a>

### The Nail Sea · Something on the line `line`

> Your cord has gone stiff with iron. At its lower end, black grains have grown round the buckle in the shape of a giant pear. Small ones are forming further up.

- Test the anchor → [`check`](#salt-check)
- Read the growth rings → [`bridge`](#salt-bridge)
- Leave it to ripen → [`leave`](#salt-leave)

<a id="salt-check"></a>

### The Nail Sea · One cord left `check`

> The salt around the knot is crumbling. The top fruit comes loose in your hand. The heavy one below could pull the whole ledge down.

- Take the small fruit and retie → [`crop`](#salt-crop)
- Fit a counterweight ◇ Mason → [`balance`](#salt-balance)
- Take the whole string ◇ Force 3 → [`bonanza`](#salt-bonanza) · below threshold → [`torn`](#salt-torn)

<a id="salt-breach"></a>

### The Nail Sea · The hole we made `breach`

> An inlet of black water fills the old approach. Under the surface your snapped gear scrapes against the salt with each wave. A new shelf is growing round the edge.

- Examine the growing shelf → [`mend`](#salt-mend)
- Listen to the submerged metal → [`listen`](#salt-listen)
- Go home dry → [`leave`](#salt-leave)

<a id="salt-mend"></a>

### The Nail Sea · A fresh seam `mend`

> The fresh salt is thin enough to bend. If you spread your weight, you can get a line round the old gear. A stone wedged in the gap might stop the surge.

- Set a stone and hook the gear ◇ Mason → [`sluice`](#salt-sluice)
- Crawl out on a coat ◇ Scout → [`setline`](#salt-setline)
- Step out in single file → [`dunk`](#salt-dunk)

<a id="salt-listen"></a>

### The Nail Sea · Sounding the inlet `listen`

> A deep note rises from the flooded crack. Every seventh wave goes dead quiet. In the silence the loose iron rests on the bank, well within reach.

- Take what the wave leaves → [`lump`](#salt-lump)
- Decode the long interval ◇ Reader → [`calendar`](#salt-calendar)
- Wait for a bigger wave → [`dunk`](#salt-dunk)

<a id="salt-again"></a>

### The Nail Sea · Fresh salt `again`

> A new sheet of salt covers your old tracks. In it the iron has kept a perfect impression of every object you carried here. The sun is sliding behind the long blades again.

- Cast a line into a footprint → [`bait`](#salt-bait)
- Walk the raised blade → [`bridge`](#salt-bridge)
- Leave your iron on the Stair → [`bare`](#salt-bare)

<a id="salt-leave"></a>

### The Nail Sea · Clean soles `leave`

> You come home empty. A neat fan of black grains stands up on the last step, then falls flat as the Stair closes.

**Return** · No base reward or new flag.

<a id="salt-tide"></a>

### The Nail Sea · Tide marks `tide`

> Your charcoal rubbing crosses three tides. Back home, a keeper lays it over a chart of the Stair’s movement. The peaks match.

**Return** · +2 lore

<a id="salt-calendar"></a>

### The Nail Sea · The missing seventh `calendar`

> Every seventh eclipse stalls the tide. Your delegation returns with a way of predicting the still water down to a single breath.

**Return** · +3 lore · gain Salt calendar

<a id="salt-lump"></a>

### The Nail Sea · A pocket of iron `lump`

> The iron comes apart like wet sugar. In the dry air of the Weighhouse it sets into a single ingot, buckle and all.

**Return** · +3 iron

<a id="salt-setline"></a>

### The Nail Sea · The first iron fishery `setline`

> You carry one lump home and leave a stout line stretched across the rift. Before the Stair closes, the cord twitches twice.

**Return** · +2 iron · +1 lore · remember `line`

<a id="salt-sluice"></a>

### The Nail Sea · A self-baiting hook `sluice`

> The tide carries the black sand into your trough. You tie a line across it and take the first few cakes of ore. The current is already filling the trough again.

**Return** · +3 iron · +1 lore · remember `line`

<a id="salt-crop"></a>

### The Nail Sea · A modest catch `crop`

> You mend the knot and leave the great pear growing. The small lumps yield enough iron to replace every nail you sacrificed, a thousand times over.

**Return** · +3 iron · remember `line`

<a id="salt-balance"></a>

### The Nail Sea · A patient machine `balance`

> A stone sinks as the iron rises. The two weights trade places all afternoon. You carry home dry ore and drawings of the mechanism.

**Return** · +4 iron · +2 lore · remember `line`

<a id="salt-bonanza"></a>

### The Nail Sea · A broken shore `bonanza`

> The delegation drags the last lump over the top step as the ledge falls away. A new tide races up a channel where you walked minutes ago.

**Return** · +5 iron · remember `breach`

<a id="salt-torn"></a>

### The Nail Sea · Taken by the wrist `torn`

> The ledge breaks under the strain. You cut a delegate free of the cord with two fingers dislocated. The whole approach floods behind you.

**Return** · 1 injured · +1 iron · remember `breach`

<a id="salt-dunk"></a>

### The Nail Sea · Salt in the seams `dunk`

> A skin of white salt gives way. The brine burns through a coat lining before you can drag its owner clear. You leave the gear behind.

**Return** · 1 injured

## Saffron Bridge · Highland confederacy

**A brass chime** — Two voices argue over the length of a shadow.

| Marker | General observation |
| --- | --- |
| The scales | A second hand on the scales marks minutes. It moves only in direct sun. |
| The awnings | A line of peas is planted exactly where the holes let the light through. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#scale-land) |
| Prior visit with no special flag | Charted | [`market`](#scale-market) |
| `customer` | Charted | [`market`](#scale-market) |
| `pupil` | Apprentice | [`graduate`](#scale-graduate) |
| `teacher` | Training | [`school`](#scale-school) |
| `ban` | Barred | [`shunned`](#scale-shunned) |
| `shade` | Growers | [`rain`](#scale-rain) |

<a id="scale-land"></a>

### Saffron Bridge · Daylight by the ounce `land`

> A three-eyed merchant sets a red seed on his scales. “One minute of noon. Taste it.” Sunlight leaks between his claws. Above the bridge, the saffron awnings have little square holes. A child moves a pot of beans to follow each patch of light.

- **Reader** — Each little square carries the seal of a different hill town. The holes are property.
- **Mason** — Watch the needle when the seed passes into shade. A full minute has weight.

- Take the free sample → [`taste`](#scale-taste)
- Ask what a square of sun costs → [`lease`](#scale-lease)
- Follow the child under the bridge → [`garden`](#scale-garden)
- Test the balance in shadow ◇ Mason → [`balance`](#scale-balance)

<a id="scale-taste"></a>

### Saffron Bridge · Summer behind the eyes `taste`

> The seed bursts on your tongue. Through shut eyes you see a field of barley at noon. “North terrace, last Tuesday,” the merchant says. “I have a whole afternoon if you have the iron.”

- Buy the afternoon → [`sun`](#scale-sun)
- Ask who grew it → [`garden`](#scale-garden)
- Ask for a lesson instead → [`student`](#scale-student)

<a id="scale-lease"></a>

### Saffron Bridge · A choice of skies `lease`

> “A patch for a season costs two girders. Or you could sell me the shade under your Stair.” His ears prick up. “My youngest is trying to grow a mushroom that has never seen the sun.”

- Lease a patch for the Weighhouse → [`sun`](#scale-sun)
- Offer a cellar to his youngest → [`student`](#scale-student)
- Ask the growers what they pay → [`garden`](#scale-garden)

<a id="scale-garden"></a>

### Saffron Bridge · The oldest gardener `garden`

> The child takes off a tall hat. Under it, two horns curl with age. “My knees gave out last winter. Would your house buy the fruit, or could you give my grandson a place to learn your ways?”

- Buy the fruit → [`fruit`](#scale-fruit)
- Offer the grandson a place → [`student`](#scale-student)
- Examine the red seeds ◇ Scout → [`germ`](#scale-germ)

<a id="scale-student"></a>

### Saffron Bridge · A bed for Eri `student`

> Eri arrives with six empty jars and a blanket. He wants to learn how the Weighhouse feeds its lowest floors. You could pay his board at home, or spend the iron on his tuition with the sun growers here.

- Pay his board at home → [`board`](#scale-board)
- Sponsor his training here → [`tuition`](#scale-tuition)
- Show him the planting calendar ◇ Reader → [`calendar`](#scale-calendar)
- Leave him with his jars → [`leave`](#scale-leave)

<a id="scale-balance"></a>

### Saffron Bridge · A crooked minute `balance`

> The seed loses half its weight in shadow. You turn the brass scale over. A little mirror beneath the pan is cooking the sample. The merchant lowers both ears. “How much to keep this between us?”

- Take the hush money → [`hush`](#scale-hush)
- Insist he reset the scales → [`fair`](#scale-fair)
- Call the towns to witness ◇ Reader → [`witness`](#scale-witness)

<a id="scale-germ"></a>

### Saffron Bridge · Roots in the dark `germ`

> A red seed has split in a crack. Its roots are growing up towards the cloth. Below it a mushroom fattens in the dark. A single thread joins them.

- Copy the paired planting → [`pair`](#scale-pair)
- Give Eri a place to experiment → [`student`](#scale-student)
- Buy the mushrooms for supper → [`fruit`](#scale-fruit)

<a id="scale-sun"></a>

### Saffron Bridge · A window for one afternoon `sun`

> At home, the night shift opens the packet in the lowest dining hall. A rectangle of highland sky warms the floor. By the time the last shift eats, the barley is ripe.

**Return** · -2 iron · +7 food · remember `customer`

<a id="scale-fruit"></a>

### Saffron Bridge · Late peaches `fruit`

> You trade a strip of iron for peaches. The cook saves the stones. After supper, every pocket on the lower floors smells of summer.

**Return** · -1 iron · +5 food

<a id="scale-board"></a>

### Saffron Bridge · The cupboard under the Stair `board`

> Eri takes the smallest bed. By morning the colony baker has found him a dark cupboard and six different kinds of mould. He labels the best jar for his grandmother.

**Return** · -2 food · +2 lore · remember `pupil`

<a id="scale-tuition"></a>

### Saffron Bridge · Two brass rings `tuition`

> The guild takes two girders and gives Eri his apprentice rings. One fits his smallest horn. He sends the other home with you, wrapped around a sample of the new crop.

**Return** · -2 iron · +3 food · remember `teacher`

<a id="scale-calendar"></a>

### Saffron Bridge · Two growing seasons `calendar`

> Eri draws your underground crops beside his hill crops. His grandmother finds a fortnight in which the same patch of cloth can feed both. They set a place for you at the next harvest.

**Return** · +2 lore · +2 food · remember `teacher`

<a id="scale-fair"></a>

### Saffron Bridge · A true minute `fair`

> The merchant unscrews the mirror. He pays you in full minutes for the repair and spends one of his own showing you how to tell the difference.

**Return** · +3 food · +2 lore · remember `customer`

<a id="scale-witness"></a>

### Saffron Bridge · A public scale `witness`

> The hill towns set a common scale in the centre of the bridge. Your copy of the new standard fits in a waistcoat pocket. It gives off a little heat.

**Return** · +2 iron · +3 lore · remember `customer`

<a id="scale-hush"></a>

### Saffron Bridge · Heavy pockets `hush`

> You take four iron weights. A gardener sees the exchange from below. By the time you reach the Stair, every stall has pulled its cloth shut.

**Return** · +4 iron · remember `ban`

<a id="scale-pair"></a>

### Saffron Bridge · The double harvest `pair`

> The first tower bed grows mushrooms below and red seeds above. A gardener at home puts a saucer beneath the leaves to catch the falling minutes.

**Return** · +4 food · +2 lore · remember `shade` · gain Sun garden

<a id="scale-leave"></a>

### Saffron Bridge · The long walk back `leave`

> Eri screws a lid on each empty jar. You hear him humming under the awning until the Stair shuts.

**Return** · No base reward or new flag.

<a id="scale-graduate"></a>

### Saffron Bridge · A jar for grandmother `graduate`

> Eri comes home to the bridge with your delegation. Every jar is full. His grandmother asks if he will stay. “I have a bed in two houses now,” he says. “Which one needs me?”

- **Scout** — There are red roots twined through the mould. The two crops can share a bed.
- **Reader** — A bed in two houses gives Eri a vote in two towns.

- Offer him the cellar keys back home → [`pair`](#scale-pair)
- Ask him to represent both houses ◇ Reader → [`seventh`](#scale-seventh)
- Let him open a stall here → [`stall`](#scale-stall)

<a id="scale-school"></a>

### Saffron Bridge · The sun grower’s bench `school`

> Eri now has three apprentices. Each has made a different gift for the people who paid for his schooling. He asks you to choose before the shadows move.

- **Mason** — The silver loom will cast very small squares of light.
- **Scout** — The root ball contains two crops.

- Take the loom → [`loom`](#scale-loom)
- Take the living roots → [`pair`](#scale-pair)
- Take the jars of dried fruit → [`stall`](#scale-stall)

<a id="scale-loom"></a>

### Saffron Bridge · A loom for the roof `loom`

> A shutter opens for one minute every hour. Under it, a tray of red seeds ripens. The apprentices send you the drawings for a second loom.

**Return** · +3 iron · +2 lore · remember `shade` · gain Sun garden

<a id="scale-stall"></a>

### Saffron Bridge · The first sale `stall`

> Eri hands you the first box from his own stall. A painted ivory mask hangs beside the scales. Anyone wearing its twin will always have a seat.

**Return** · +6 food · remember `shade`

<a id="scale-seventh"></a>

### Saffron Bridge · Another chair at the table `seventh`

> Eri takes his seat for the Weighhouse. His first motion grants every low garden a square of free light. The next sack of seeds bears your seal.

**Return** · +3 lore · +4 food · remember `shade` · gain Sun garden

<a id="scale-rain"></a>

### Saffron Bridge · Market in the rain `rain`

> Clouds hide the sun. Eri and the growers uncork yesterday’s light one jar at a time. Under the bridge they are setting out two tables, one for supper and one for cuttings.

- **Medic** — The pale mushrooms keep well in a sickroom.
- **Scout** — The red cuttings have started growing roots.

- Eat with the growers → [`feast`](#scale-feast)
- Exchange cuttings → [`pair`](#scale-pair)
- Pack a cold store ◇ Medic → [`store`](#scale-store)

<a id="scale-feast"></a>

### Saffron Bridge · Soup for the Stair `feast`

> The growers fill both your flasks with thick mushroom soup. Eri slips a packet of pepper under the strap.

**Return** · +4 food

<a id="scale-store"></a>

### Saffron Bridge · A cool dark shelf `store`

> The white caps keep the jars cool all the way home. By evening your infirmary has a new way to store fresh broth.

**Return** · +5 food · +2 lore

<a id="scale-shunned"></a>

### Saffron Bridge · Every cloth drawn `shunned`

> The merchant’s little mirror hangs from a nail. Nobody speaks to you. Four empty circles have been chalked on the counter where his weights once stood.

- **Mason** — Two bars of iron would make a replacement set.
- **Reader** — Each circle bears the mark of a family that lost a crop.

- Replace the weights → [`repair`](#scale-repair)
- Pay the growers in grain → [`repay`](#scale-repay)
- Leave the bridge → [`refused`](#scale-refused)

<a id="scale-repair"></a>

### Saffron Bridge · A careful measure `repair`

> A brassworker sets your iron on the scales. Above you, a first square of saffron cloth opens.

**Return** · -2 iron · +1 lore · remember `customer`

<a id="scale-repay"></a>

### Saffron Bridge · Four baskets `repay`

> You divide your grain among the four families. The smallest basket comes back with an invitation to the next market.

**Return** · -3 food · remember `customer`

<a id="scale-refused"></a>

### Saffron Bridge · No sale `refused`

> The bridge stays silent until the last tread slips away.

**Return** · No base reward or new flag.

<a id="scale-market"></a>

### Saffron Bridge · The first customers `market`

> The merchant is laying out the scales. “A beautiful morning,” he says. “Almost five pounds of it.” Eri is carrying empty jars to the gardens below.

- **Mason** — A bright glint comes from the underside of the pan.
- **Scout** — The gardeners have planted two crops together.

- Buy stored daylight → [`taste`](#scale-taste)
- Walk down to the gardens → [`garden`](#scale-garden)
- Test the balance ◇ Mason → [`balance`](#scale-balance)

## The Ninth Kiln · Industrial canyon

**Nine whistles** — Hot soot and the regular scrape of metal feet.

| Marker | General observation |
| --- | --- |
| The checkpoint | The rifles follow every step you take. A hand signal from the officer stills them. |
| The furnaces | Small figures are walking into a loading pen. The empty carts come back. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#kiln-land) |
| Prior visit with no special flag | Charted | [`again`](#kiln-again) |
| `pact` | Pact | [`pact`](#kiln-pact) |
| `strike` | New council | [`strike`](#kiln-strike) |
| `seen` | Witness | [`again`](#kiln-again) |
| `ban` | Barred | [`ambush`](#kiln-ambush) |

<a id="kiln-land"></a>

### The Ninth Kiln · Declare your owner `land`

> Armoured beetles level their rifles across the spikes. A horn crackles. “State your weight and the furnace that owns you.” Behind the checkpoint, a worker scratches a word in the slag with one hind leg. GUEST.

- **Reader** — The worker has copied the word from a brass plaque above a narrow side gate.
- **Warden** — A second firing line covers the road from the stack gallery. A charge needs overwhelming force.

- Claim the rights of a guest → [`guest`](#kiln-guest)
- Declare the Weighhouse as owner → [`manifest`](#kiln-manifest)
- Break through the spikes ◇ Force 4 → [`yard`](#kiln-yard) · below threshold → [`rout`](#kiln-rout)
- Ask the worker to explain ◇ Reader → [`whisper`](#kiln-whisper)

<a id="kiln-guest"></a>

### The Ninth Kiln · Three minutes of hospitality `guest`

> The rifles lift. A clerk stamps a brass pass and starts a sandglass. “Visitors may buy, witness or petition.” The worker points to a line of small beetles filing into the mouth of a furnace.

- Buy a consignment of iron → [`trade`](#kiln-trade)
- Follow the worker → [`whisper`](#kiln-whisper)
- Read the furnace rolls ◇ Reader → [`rolls`](#kiln-rolls)

<a id="kiln-manifest"></a>

### The Ninth Kiln · An offer in duplicate `manifest`

> The commandant offers you two ingots per visitor who comes through the Stair to work here. Her clerk has already added both your names to a column marked PERMANENT.

- **Mason** — The gate drive has a mechanical release beside the scales.

- Demand a visitor’s pass → [`guest`](#kiln-guest)
- Wedge open the scales ◇ Mason → [`yard`](#kiln-yard)
- Hold the clerk and back away ◇ Force 3 → [`escape`](#kiln-escape) · below threshold → [`rout`](#kiln-rout)

<a id="kiln-whisper"></a>

### The Ninth Kiln · A name worth a body `whisper`

> “Every shed shell still owes a shift. Our children serve the debts.” The worker slips you a mould for the commandant’s seal. “Stamp the rolls with this and a hundred of us walk free.”

- Stamp the release orders → [`free`](#kiln-free)
- Deliver the mould to the guards → [`inform`](#kiln-inform)
- Find a lawful release ◇ Reader → [`rolls`](#kiln-rolls)

<a id="kiln-rolls"></a>

### The Ninth Kiln · A debt paid twice `rolls`

> The law counts each empty shell as a worker. It also entitles each worker to a ration. Nine generations of grain are waiting on paper.

- Trade the grain claim for freedom → [`free`](#kiln-free)
- Collect the arrears yourself → [`collect`](#kiln-collect)
- Copy the records and leave → [`records`](#kiln-records)

<a id="kiln-yard"></a>

### The Ninth Kiln · The silent whistles `yard`

> The portcullis jams halfway down. The squad drops its rifles. Behind them, ranks of young workers wait in harness. A freight crawler loaded with pig iron is still running.

- Take the crawler through the Stair → [`raid`](#kiln-raid)
- Break open the harnesses → [`free`](#kiln-free)
- Treat the wounded on both sides ◇ Medic → [`truce`](#kiln-truce)

<a id="kiln-trade"></a>

### The Ninth Kiln · Bread for girders `trade`

> The commandant tastes your bread through a slit in her plate. “Bring more.” The guards load two long bundles of iron on your backs and stamp your masks for the freight lane.

**Return** · -2 food · +5 iron · remember `pact` · gain Freight stamp

<a id="kiln-free"></a>

### The Ninth Kiln · A hundred empty hooks `free`

> The children walk out first. Their elders stop the furnaces one by one. The last stack coughs up a plume of white ash. The workers give you the dies for their weightless hinges.

**Return** · +2 iron · +3 lore · remember `strike` · gain Hinge dies

<a id="kiln-inform"></a>

### The Ninth Kiln · Payment in full `inform`

> The commandant pays in steel and grain. The worker goes into a cage above the gate. As you depart, a hind leg scratches your mask into the floor.

**Return** · +5 iron · +3 food · remember `pact` · gain Freight stamp

<a id="kiln-collect"></a>

### The Ninth Kiln · Nine generations of bread `collect`

> Every sack bears a family name. You can carry seven. From the other side of the spikes, the worker watches you leave with the first.

**Return** · +7 food · remember `pact` · gain Freight stamp

<a id="kiln-records"></a>

### The Ninth Kiln · A copy in soot `records`

> You bring back the laws of a city that conscripts its own dead. One line grants visitors a right of appeal.

**Return** · +3 lore · remember `seen`

<a id="kiln-escape"></a>

### The Ninth Kiln · An even exchange `escape`

> At the last step you release the clerk. She tears your indenture in half. The rifles follow you until the Stair goes dark.

**Return** · remember `ban`

<a id="kiln-raid"></a>

### The Ninth Kiln · The last freight car `raid`

> The crawler stalls halfway home. You strip it for parts while shots ring off the armour. The checkpoint now has orders to shoot on sight.

**Return** · +5 iron · +1 lore · remember `ban`

<a id="kiln-rout"></a>

### The Ninth Kiln · Crossfire `rout`

> The stack gallery opens fire. Both delegates make it back on their knees, leaving a trail of ivory splinters down the Stair.

**Return** · 2 injured · remember `ban`

<a id="kiln-truce"></a>

### The Ninth Kiln · The white bandage `truce`

> An old sergeant takes the second roll of gauze from you and starts on the workers. She teaches you how to set a cracked shell before you leave.

**Return** · +2 lore · remember `seen`

<a id="kiln-again"></a>

### The Ninth Kiln · The visitor’s wicket `again`

> Your masks are on a poster beside the scales. The clerk recognises you and reaches for her stamp. A worker below the gate gives you a quick nod.

- **Reader** — You can still demand a look at the ledger.
- **Warden** — The stack gallery is manned.

- Enter as guests → [`guest`](#kiln-guest)
- Slip into the shift line → [`whisper`](#kiln-whisper)
- Leave before inspection → [`back`](#kiln-back)

<a id="kiln-strike"></a>

### The Ninth Kiln · The cold stacks `strike`

> All nine chimneys stand cold. The former child workers sit around the commandant’s empty desk. They have iron to spare. Their bread ovens ran on waste heat from the furnaces.

- **Mason** — A small return flue could feed all the ovens from one fire.
- **Medic** — A cold nursery is the most urgent problem.

- Share your grain → [`relief`](#kiln-relief)
- Build a common oven ◇ Mason → [`oven`](#kiln-oven)
- Buy the old rifles as scrap → [`scrap`](#kiln-scrap)
- Leave the council to deliberate → [`back`](#kiln-back)

<a id="kiln-relief"></a>

### The Ninth Kiln · Bread queue `relief`

> The new council pays you in iron from the debt cages. For the first time, all the children eat before the adults.

**Return** · -2 food · +5 iron

<a id="kiln-oven"></a>

### The Ninth Kiln · One clean chimney `oven`

> A loaf rises under the first working flue. The council sends you home with warm bread and a set of heat exchangers.

**Return** · +4 food · +3 iron

<a id="kiln-scrap"></a>

### The Ninth Kiln · Hollow stocks `scrap`

> You trade a single ration for a crate of broken rifles. The stocks contain tiny folded letters to families on the far side of the canyon.

**Return** · -1 food · +3 iron

<a id="kiln-pact"></a>

### The Ninth Kiln · A return freight `pact`

> Your stamp gets you through the spikes. A locked freight wagon is waiting. Someone inside taps a slow rhythm against the floor. The commandant offers you five ingots to take it away.

- **Medic** — The tapping follows a laboured breath.
- **Warden** — The squad has orders to keep the wagon sealed.

- Open the wagon → [`whisper`](#kiln-whisper)
- Decline and trade for iron → [`trade`](#kiln-trade)
- Withdraw under guard → [`back`](#kiln-back)

<a id="kiln-ambush"></a>

### The Ninth Kiln · Rifles before words `ambush`

> Shots chip the step under your boots. A firing line blocks the freight yard. Steam pours from a fractured pipe, hiding a maintenance culvert on your left.

- **Warden** — The gallery has collapsed. One trained guard can hold the remaining line.
- **Scout** — The culvert runs under the spikes.

- Rush the line ◇ Force 3 → [`yard`](#kiln-yard) · below threshold → [`rout`](#kiln-rout)
- Crawl through the culvert ◇ Scout → [`whisper`](#kiln-whisper)
- Fall back immediately → [`back`](#kiln-back)

<a id="kiln-back"></a>

### The Ninth Kiln · Empty hands `back`

> The last step closes over the smoke. You count two masks and two empty packs.

**Return** · No base reward or new flag.

## Honeydark · Fungal forest

**A warm breath** — The stone grows damp. A lick of syrup on the air.

| Marker | General observation |
| --- | --- |
| Seed pods | The same pale root runs through several skins. The largest shudders when a neighbour bursts. |
| Fan gills | The drifting dust settles on the upper surface. Beneath the ribs the air is clear. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#lung-land) |
| Prior visit with no special flag | Charted | [`again`](#lung-again) |
| `orchard` | Orchard | [`orchard`](#lung-orchard) |
| `husk` | Depleted | [`husk`](#lung-husk) |

<a id="lung-land"></a>

### Honeydark · The forest inhales `land`

> When the great fans fold, every moth ducks under a rib. White dust sweeps through the clearing. One moth struggles in a bead of nectar. Each beat of its wings shakes another drop from the orange pod overhead.

- **Medic** — The white powder swells like dough wherever your breath dampens the mask. Keep it dry.
- **Scout** — Moths rising from shelter rub the undersides of two different pods before they feed.

- Shelter under the fans → [`shelter`](#lung-shelter)
- Lift the struggling moth → [`moth`](#lung-moth)
- Catch the falling nectar → [`cup`](#lung-cup)
- Cut a full pod loose → [`cut`](#lung-cut)

<a id="lung-shelter"></a>

### Honeydark · Between breaths `shelter`

> Under the fans the air is clear. Moths rest side by side, dust on their backs. When the wind dies, a few brush against the pale tips of the pods. Each touched tip turns gold.

- Carry dust between two pods → [`garden`](#lung-garden)
- Listen for a repeating rhythm ◇ Reader → [`score`](#lung-score)
- Copy the layered gills for a filter ◇ Medic → [`filter`](#lung-filter)
- Wait below a golden tip → [`cup`](#lung-cup)

<a id="lung-moth"></a>

### Honeydark · Two colours of dust `moth`

> The moth clings to your sleeve. Its forewings carry fine white powder, its hindwings yellow. A curl of sugar has dried hard around its feet. The fans begin to fold again.

- Loosen the sugar drop by drop ◇ Medic → [`flight`](#lung-flight)
- Set it under a rib and wait → [`shelter`](#lung-shelter)
- Brush both colours onto a pod → [`garden`](#lung-garden)
- Blow the dust from its wings → [`cough`](#lung-cough)

<a id="lung-flight"></a>

### Honeydark · The nursery `flight`

> The freed moth climbs into a hollow fan. A thousand soft eggs glisten inside. The orange pod lower down feeds the entire brood through a single fine tube.

- Take a cast eggshell and a tube → [`study`](#lung-study)
- Help the moth tend the next pod → [`garden`](#lung-garden)
- Sever the tube for its honey → [`strip`](#lung-strip)

<a id="lung-garden"></a>

### Honeydark · The second bloom `garden`

> The pod opens along a seam. A little fan unfurls inside, already bearing fruit the size of your thumb. You have time to tend a second row before the next gust.

- Tend a row and take the windfalls → [`sow`](#lung-sow)
- Lift a living fan with its roots ◇ Scout → [`graft`](#lung-graft)
- Empty all the open pods → [`strip`](#lung-strip)

<a id="lung-cup"></a>

### Honeydark · A cupful of noise `cup`

> The nectar drums against your tin. A crowd of moths descends on the sound. When you close your hand round the tin they settle. The fans behind you shudder.

- Cushion the tin in a sleeve → [`meal`](#lung-meal)
- Build a silent wick ◇ Mason → [`wick`](#lung-wick)
- Tap the tin again and record the answer ◇ Reader → [`score`](#lung-score)
- Fill every flask before the gust → [`cough`](#lung-cough)

<a id="lung-cut"></a>

### Honeydark · One shared root `cut`

> The cut pod sags. A cord runs from its stem through every pod on the branch. As you lift it, the next six begin to shrivel. A sweet fog beads on your masks.

- Clamp the cord and save the branch ◇ Mason → [`wick`](#lung-wick)
- Drain the branch into the packs → [`strip`](#lung-strip)
- Bind the cut and shelter → [`shelter`](#lung-shelter)
- Carry the whole branch through ◇ Force 3 → [`burst`](#lung-burst) · below threshold → [`crush`](#lung-crush)

<a id="lung-orchard"></a>

### Honeydark · A path of gold `orchard`

> A row of small fans grows from the pods you tended. A cloud of moths rises as you approach. In the middle of the row a narrow pool has formed, clear and amber.

- Inspect the amber pool → [`pool`](#lung-pool)
- Tend another row → [`garden`](#lung-garden)
- Trace the feeding tubes → [`flight`](#lung-flight)

<a id="lung-pool"></a>

### Honeydark · A thin skin `pool`

> The surface bows under a moth’s feet. A dozen faint shadows move under the film. On the bank, amber flakes have curled into dry ribbons.

- Lift the dry ribbons → [`ribbons`](#lung-ribbons)
- Identify the young below the film ◇ Medic → [`study`](#lung-study)
- Roll up the whole skin → [`strip`](#lung-strip)

<a id="lung-husk"></a>

### Honeydark · No wings `husk`

> The old feeding branch hangs in strips. Without its moths the fans have filled with powder. A single egg case on the highest rib rattles in the breeze.

- Reach the last egg case → [`eggs`](#lung-eggs)
- Study the empty gills → [`dead`](#lung-dead)
- Leave the branch alone → [`nothing`](#lung-nothing)

<a id="lung-eggs"></a>

### Honeydark · A soft knock `eggs`

> Something taps from inside the eggs. The feeding tube is dry. One drop from a flask would be enough to soften it. Your mask is beginning to clog.

- Feed the brood a little of your ration → [`restore`](#lung-restore)
- Open the tube with a clean needle ◇ Medic → [`revive`](#lung-revive)
- Break the shells by hand → [`cough`](#lung-cough)

<a id="lung-dead"></a>

### Honeydark · What the moths carried `dead`

> The gills hold two kinds of powder, white and yellow. You can trace the old routes of the moths by the bright streaks on the ribs.

- Map their routes → [`study`](#lung-study)
- Follow the last streak to the eggs → [`eggs`](#lung-eggs)
- Try the air beyond the gills → [`cough`](#lung-cough)

<a id="lung-again"></a>

### Honeydark · A familiar note `again`

> Your tin strikes a buckle. High in the fans a hundred pairs of wings answer it. Nectar gathers along an orange seam. You feel the wind shift.

- Wait under a fan → [`shelter`](#lung-shelter)
- Catch a drop in the tin → [`cup`](#lung-cup)
- Cut the fruit down → [`cut`](#lung-cut)

<a id="lung-ribbons"></a>

### Honeydark · Amber ribbons `ribbons`

> The dried syrup peels cleanly from the bank. You stack it between sheets of paper. The moths below the film barely stir.

**Return** · +5 food · remember `orchard`

<a id="lung-meal"></a>

### Honeydark · Nectar for the queues `meal`

> The tin stays quiet. A spoonful stirred into the communal porridge is enough to turn a hundred bowls the colour of the sun.

**Return** · +4 food

<a id="lung-wick"></a>

### Honeydark · A silent harvest `wick`

> The wick feeds a steady thread of syrup into a lined pack. The moths sleep through the whole harvest.

**Return** · +5 food · +1 lore

<a id="lung-sow"></a>

### Honeydark · An orchard by the Stair `sow`

> You leave the new fans in the ground. By the time the last windfall is packed, the moths have begun to work the row behind you.

**Return** · +3 food · +1 lore · remember `orchard`

<a id="lung-graft"></a>

### Honeydark · An orchard in two worlds `graft`

> The lifted fan survives the crossing. By morning the colony growers have coaxed a single orange bud from it. A planted row still waits on the far side.

**Return** · +3 food · +2 lore · remember `orchard` · gain Honeydark graft

<a id="lung-score"></a>

### Honeydark · Six quiet beats `score`

> The pattern has six beats and a rest. You bring home the score. At supper, a child taps it on a spoon and every sample in the infirmary trembles.

**Return** · +3 lore

<a id="lung-filter"></a>

### Honeydark · A dry breath `filter`

> The outer gills catch the powder. A second layer gathers moisture far below. You carry home a paper model with the two chambers stitched apart.

**Return** · +2 lore · gain Gill filter

<a id="lung-study"></a>

### Honeydark · The moth atlas `study`

> The delegation returns with drawings from egg to wing. For the first time, the colony has a chart of an entire life lived beyond the Stair.

**Return** · +2 lore

<a id="lung-strip"></a>

### Honeydark · A feast, once `strip`

> The packs bulge with honey. Behind you, one by one, the fans go slack. By the time the Stair shuts, the wingbeats have stopped.

**Return** · +7 food · remember `husk`

<a id="lung-burst"></a>

### Honeydark · Burst fruit `burst`

> You drag the heavy branch through. It splits on the landing and soaks the steps in syrup. The first shift arrives with buckets. The root on the far side has torn away.

**Return** · +6 food · +1 lore · remember `husk`

<a id="lung-crush"></a>

### Honeydark · Pinned `crush`

> The fruit bursts before anyone can get a grip. You dig two delegates out of the collapsed fans and carry them up the Stair. The root comes loose behind you.

**Return** · 2 injured · remember `husk`

<a id="lung-cough"></a>

### Honeydark · A wet mask `cough`

> A breath turns the fine powder to paste. You cut away a mask lining and hurry back with a coughing delegate. The sample tins stay behind.

**Return** · 1 injured

<a id="lung-restore"></a>

### Honeydark · The first flutter `restore`

> A drop of broth slides down the tube. By the fifth drop a moth crawls out and dusts the next pod. Your delegation comes home hungry.

**Return** · -1 food · +1 lore · remember `orchard`

<a id="lung-revive"></a>

### Honeydark · The brood hatches `revive`

> The first moth carries yellow dust to a neighbouring branch. As the next one emerges, the old row stirs again.

**Return** · +2 lore · remember `orchard`

<a id="lung-nothing"></a>

### Honeydark · Empty hands `nothing`

> You scrape the powder off your boots on the lowest step and go home. The rattle of the egg case follows you all the way up.

**Return** · No base reward or new flag.

## The Second Sea · Suspended metropolis

**White interference** — The hairs on your wrist lift. Your shadow lags behind.

| Marker | General observation |
| --- | --- |
| White wings | The membranes are spotless. A pair of blue eyes is fixed on the water near your feet. |
| The mirror | Ripples run against the wind. Something just below the surface is reaching up. |

| Entry condition | Journal label | Next opening |
| --- | --- | --- |
| First visit | — | [`land`](#veil-land) |
| Prior visit with no special flag | Charted | [`second`](#veil-second) |
| `ally` | Welcomed | [`returning`](#veil-returning) |
| `twins` | Doubles | [`visitors`](#veil-visitors) |
| `wound` | Hunted | [`hunt`](#veil-hunt) |
| `seen` | Witness | [`second`](#veil-second) |

<a id="veil-land"></a>

### The Second Sea · An inch ahead `land`

> A white ray dives straight at you. A blue stroke splits the water at your feet. Another opens a sleeve from cuff to elbow. Your reflection flinches a moment before you do. More white wings peel away from the floating towers.

- **Warden** — Each attack crosses the water at the throat of a reflection. The ray is avoiding your actual throats.
- **Scout** — The black rocks cast no reflections. The rays leave them alone.

- Climb onto the black rocks → [`rock`](#veil-rock)
- Reach for your reflection → [`touch`](#veil-touch)
- Bring the lead ray down ◇ Force 4 → [`fall`](#veil-fall) · below threshold → [`cut`](#veil-cut)
- Break the surface with your coat → [`cloth`](#veil-cloth)

<a id="veil-rock"></a>

### The Second Sea · Four sets of footprints `rock`

> The attack stops. Two wet handprints climb the dry rock beside you. A second pair follows. Across the water the towers light up, one window for every white wing in the air.

- Offer the handprints a grip → [`touch`](#veil-touch)
- Count the lights in the towers → [`lights`](#veil-lights)
- Go back while the water is calm → [`quiet`](#veil-quiet)

<a id="veil-cloth"></a>

### The Second Sea · A little patch of night `cloth`

> The rays circle over the dark cloth. From beneath it a hand fastens a button on your coat. It knows which button is loose. A pale wingtip draws two long lines and a single short one in the sand.

- Let the hand out → [`touch`](#veil-touch)
- Study the marks ◇ Reader → [`lines`](#veil-lines)
- Keep the water covered → [`dark`](#veil-dark)

<a id="veil-touch"></a>

### The Second Sea · Someone knows your name `touch`

> Another delegate rises through the surface wearing your mask. The copy shows you a scar under its glove. You remember getting it. Inside your head, in your own voice, it asks which of you gets to go home.

- **Medic** — Both pulses are steady. One heart skips whenever the other beats.

- Pull both copies onto dry land → [`twins`](#veil-twins)
- Ask what it remembers of the towers → [`lights`](#veil-lights)
- Let the rays finish their work → [`erase`](#veil-erase)

<a id="veil-lights"></a>

### The Second Sea · A city without funerals `lights`

> The sea keeps a living copy of everyone above it. When a tower light goes out, a white ray lifts its replacement from below. A ray shows you the empty sky over the Stair. Your copies have no windows.

- Offer to make a place for them → [`window`](#veil-window)
- Ask the sea to forget you → [`erase`](#veil-erase)
- Find out who tends the rays ◇ Medic → [`keeper`](#veil-keeper)

<a id="veil-lines"></a>

### The Second Sea · The missing floor `lines`

> Two lines for two travellers. One short line for a journey without a return. You draw two houses. The ray adds a window to each house, then taps the water under your boots.

- Draw a window on the Stair → [`window`](#veil-window)
- Trace the tower lights → [`lights`](#veil-lights)
- Rub out both houses → [`erase`](#veil-erase)

<a id="veil-dark"></a>

### The Second Sea · Emergency shelter `dark`

> A ray settles beside you. It covers its own eyes with the edge of your coat. In the sudden dark you hear a thin voice from the water asking if the danger has passed.

- Lift the coat to answer → [`touch`](#veil-touch)
- Share the dark with the ray → [`keeper`](#veil-keeper)
- Back out under cover → [`quiet`](#veil-quiet)

<a id="veil-keeper"></a>

### The Second Sea · The last of its kind `keeper`

> There is no second ray in the water. The white caste lives once. Its members destroy every unclaimed copy before it wakes, or spend the rest of their lives hearing it call from below.

- Offer the ray a window of its own → [`archive`](#veil-archive)
- Help it quiet the new voices → [`erase`](#veil-erase)
- Give the copies a home → [`window`](#veil-window)

<a id="veil-window"></a>

### The Second Sea · A home above the water `window`

> The ray brings two empty window frames. One can face the city, the other the Stair. You can house the copies above this sea, carry them home, or find a way for both sides to hear one another.

- Fit both frames to a tower → [`house`](#veil-house)
- Take the copies home → [`twins`](#veil-twins)
- Join the frames with a speaking tube ◇ Mason → [`bridge`](#veil-bridge)
- Set both frames down → [`quiet`](#veil-quiet)

<a id="veil-fall"></a>

### The Second Sea · Weight of a wing `fall`

> The ray hits the beach. A second sheet of white drapes itself across the fallen body. Its blue eyes fade in time with the first. There is a warm metal spine beneath the silk.

- Strip out the spine → [`pluck`](#veil-pluck)
- Lift them both back into the air → [`spare`](#veil-spare)
- Study the joined pulses ◇ Medic → [`keeper`](#veil-keeper)

<a id="veil-house"></a>

### The Second Sea · The newest citizens `house`

> Two windows light up over the shore. Your doubles wave from a breakfast table. The ray leaves a thin pane in your hands. Through it you can see the room from home.

**Return** · -1 iron · +3 lore · remember `ally` · gain Far window

<a id="veil-bridge"></a>

### The Second Sea · A voice at either end `bridge`

> You build the first speaking window. On the other side someone is already asking for news of home. The white caste sends plans for a larger one.

**Return** · +2 iron · +3 lore · remember `ally` · gain Far window

<a id="veil-archive"></a>

### The Second Sea · A pair of blue eyes `archive`

> You lift a frame until the ray sees itself in the sea. For the first time a white wing rises from below. Its twin leads you safely past the towers and gives you the frame.

**Return** · +3 lore · remember `ally` · gain Far window

<a id="veil-twins"></a>

### The Second Sea · Four at the supper table `twins`

> The Stair strains under the extra weight. At home the copies each claim a bed they remember sleeping in. The steward opens the guest room. Nobody agrees on who should sleep there.

**Return** · -2 food · +3 lore · remember `twins`

<a id="veil-pluck"></a>

### The Second Sea · A heavy prize `pluck`

> The spine folds into bars the moment you sever it. Behind you, every white shape in the sky turns towards the Stair.

**Return** · +5 iron · +1 lore · remember `wound`

<a id="veil-cut"></a>

### The Second Sea · Crossed wings `cut`

> The next pair scissor through your coats. You make the crossing on hands and knees. For days, one delegate hears knocking from the bottom of the washbasin.

**Return** · 2 injured · remember `wound`

<a id="veil-spare"></a>

### The Second Sea · Lift `spare`

> Both rays climb away. One drops a thin silver filament across your shoulders. It pulls upward with enough force to lift an iron bucket.

**Return** · +2 iron · +1 lore · remember `seen`

<a id="veil-erase"></a>

### The Second Sea · Still water `erase`

> Two clean strokes. Beneath the surface your other hands let go. On the way home one delegate realises they have forgotten the face of the person who gave them their coat.

**Return** · +1 lore · remember `seen`

<a id="veil-quiet"></a>

### The Second Sea · No wake `quiet`

> Each of you checks the other’s mask at the top step. There are exactly two of you.

**Return** · No base reward or new flag.

<a id="veil-returning"></a>

### The Second Sea · A visitor at the window `returning`

> The white rays have built a dry landing for you. This time an old ray brings a pane full of blue water. A tower has fallen silent. It asks you to help choose who wakes inside.

- **Medic** — Two heartbeats share the pane. One is very faint.
- **Mason** — A partition could turn the empty room into two small rooms.

- Hear both lives → [`pane`](#veil-pane)
- Divide the room ◇ Mason → [`divide`](#veil-divide)
- Ask the ray to choose → [`guide`](#veil-guide)

<a id="veil-pane"></a>

### The Second Sea · An hour apart `pane`

> Two copies of the same potter, an hour apart. The first is holding a finished cup. The second has just dropped it. “I know what I did wrong,” says the second. The first wants a chance to keep it whole.

- Wake the potter with the cup → [`cup`](#veil-cup)
- Wake the potter who remembers → [`shards`](#veil-shards)
- Steady the weaker pulse ◇ Medic → [`divide`](#veil-divide)

<a id="veil-divide"></a>

### The Second Sea · Two narrow beds `divide`

> The potters move into a tiny room each. By the time you leave they have knocked a hole through the wall to pass the wet clay back and forth.

**Return** · -1 iron · +4 food · +2 lore

<a id="veil-guide"></a>

### The Second Sea · The keeper’s fee `guide`

> The ray sets the pane in the dark. By morning only one voice answers. A crate of provisions waits beside the dry landing.

**Return** · +4 food

<a id="veil-cup"></a>

### The Second Sea · The unbroken cup `cup`

> The potter sends you home with the cup. It holds a whole meal in the space of a mouthful. The delegates take turns carrying it.

**Return** · +6 food

<a id="veil-shards"></a>

### The Second Sea · A better clay `shards`

> The potter grinds the broken cup into the next batch of clay. Your new bowls survive a drop from the highest gallery.

**Return** · +2 iron · +3 lore

<a id="veil-visitors"></a>

### The Second Sea · The guests arrive first `visitors`

> Your doubles have walked down to the landing ahead of you. They have packed a single suitcase. One wants to live above this sea. The other has found work in the colony kitchens.

- **Reader** — The ray signals that one empty window remains.
- **Medic** — The pair have begun to sleep and wake independently.

- Let the two decide → [`choose`](#veil-choose)
- Ask how the towers work → [`lights`](#veil-lights)
- Invite both to stay home → [`stay`](#veil-stay)

<a id="veil-choose"></a>

### The Second Sea · A permanent address `choose`

> One copy takes the window. The other heads back to the ovens. Every evening the two trade recipes across a pane of water.

**Return** · +4 food · +2 lore · remember `ally` · gain Far window

<a id="veil-stay"></a>

### The Second Sea · An extra pair of hands `stay`

> Both agree to another season at home. They take opposite shifts. Fresh bread comes out of the ovens all night.

**Return** · +5 food

<a id="veil-hunt"></a>

### The Second Sea · The whole sky descends `hunt`

> The rays remember the fight. Wings sweep the shore before your first boot touches water. A single ray hangs low over the rocks, one side of its body dragging a white seam through the sea.

- **Medic** — The wing has come loose at a joint.
- **Scout** — The rocks will hide you from the upper flight.

- Set the injured wing ◇ Medic → [`mercy`](#veil-mercy)
- Hide among the rocks ◇ Scout → [`rock`](#veil-rock)
- Fight through the flight ◇ Force 4 → [`fall`](#veil-fall) · below threshold → [`cut`](#veil-cut)
- Climb back up → [`quiet`](#veil-quiet)

<a id="veil-mercy"></a>

### The Second Sea · A change of escort `mercy`

> The joint clicks into place. A dozen wings turn together to shield you from the spray. The mended ray takes you to the lights and opens a window.

**Return** · +2 lore · remember `ally` · gain Far window

<a id="veil-second"></a>

### The Second Sea · The other shore `second`

> A ray hovers above your old footprints. Under the surface two new faces are already taking shape. A strip of dry rock runs to the foot of the nearest tower.

- **Scout** — The rock path stays dry all the way.
- **Reader** — The marks in the sand are a count of the travellers.

- Follow the tower lights → [`lights`](#veil-lights)
- Talk to the faces → [`touch`](#veil-touch)
- Draw in the sand ◇ Reader → [`lines`](#veil-lines)
