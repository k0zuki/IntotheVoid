# Tideways · the floating nursery

**Historical two-visit scenario** — `Tideways.html`. One post can carry one raft. A nursery and a fishery are moored to it. The player can see which channel is safe, how deep the local reserves are, who is watching and which public work could change the choice.

## How to reproduce a case

The initial seed is **10**. It puts a Mason in Reedwater with two families on the right, two baskets of fish on the left, a fishing-guild witness and a fishery-side boom. Release the fishery. The catch survives and both groups offer hospitality. Replay with a Reader to see the local solution. Replay with the same environment and take the fish instead. Three nights later the handprint identifies the delegation.

The scene runs through Arrival, Aftermath, Return visit and Record. Seed values from 0 to 9999999 independently choose shore, harvest, families, witness, side, boom, preferred specialist and small berth shifts. A shore override preserves the layout. Families and fishers have separate relations. One or two families change the raft and description. One or two baskets change resources and whether a grain reserve exists.

## Local knowledge

### Reedwater · Tidal marsh

Reed towers on shallow piles. The tide turns against the river. A mooring post in the mud begins to lean.

> The village has a spare length of braided sedge. A Reader can ask for it in the local knot language.

**Reader** — Tie a request for a second line

> The weavers recognise the knot. A second hawser comes down from the houses. It smells of crushed grass.

The lesson is the three-turn splice. The local rescue response reads “The weavers send a passenger sling to the outer bank.”

### Hanging Reach · Flooded gorge

Cliff cranes and woven lifts. Water thunders down the gorge. The cliff winch has seized, leaving the shore post to carry both loads.

> The empty hook still sways. A Mason could clear the brake and use the crane.

**Mason** — Free the cliff winch

> Your Mason taps a stone out of the brake. The crane takes the strain, creaking all the way up the cliff.

The lesson is the stone brake. The local rescue response reads “A crane lowers a wicker cage for the stranded families.”

### The Sluices · Desert reservoir

Masonry locks and capstans. An upstream lock opens out of turn. Both barges jerk hard against a single iron post.

> Two brass whistles hang beside the locks. A Warden can sound the emergency stop.

**Warden** — Signal the lock guard

> Three shrill notes. The gate drops and the water settles so fast the rafts come knocking together.

The lesson is the lock calls. The local rescue response reads “The keeper runs the gates backwards to bring the families in.”

### White Sound · Sheltered lagoon

Shell vaults on a tidal shelf. The wind swings round the palace. A sudden swell pulls the common mooring loose from the shell bed.

> A section of living shell clamps shut when touched. A Medic could coax it around a new anchor.

**Medic** — Set an anchor in the living reef

> A gentle touch under the lip of a shell and the reef folds around the anchor. Its slow pulse travels up the ropes.

The lesson is the pulse of living shell. The local rescue response reads “The pilots guide the nursery through the hidden channels in the reef.”

## What the visitor can see

- A red pennant marks the nursery. Orange floats mark a boom. A released raft stops only when its own channel has one.
- A black knot marks the last basket. Two baskets indicate a month of grain on shore.
- A fish hook on the observer’s collar means the fishing guild can identify a thief. A red thread means the nursery keeper will know.
- Local works tell the player which of four specialist responses is available before committing. A manual selection is allowed until the first decision.

| Decision | In-game hint |
| --- | --- |
| Release the nursery | Keep the food raft tied to shore. |
| Release the fishery | Keep the families tied to shore. |
| Take the catch home | Load your packs and cut the empty raft free. |
| Use the local solution | Requires the shore’s specialist from the list above. |
| Brace the post with your iron | Spend both ingots reserved for the colony. |

## First crossing

Both trust values begin at zero. The delegation brings two iron. The resource display shows net change. The local intervention preserves both barges and grants 1 lore. Spending two ingots also preserves both barges. Either makes both groups welcoming. Releasing the nursery protects the fishers. Releasing the catch protects the families. A boom can keep both groups safe. Taking the catch yields 3 food per basket and removes all local fish.

These are all distinct opening outcomes, with Reedwater representing the local solution. Other shores substitute their own specialist text from the list above.

| Outcome | Authored text | Families / fishers |
| --- | --- | --- |
| Beyond the channel | The red pennant shrinks to a fleck against the far bank. All the families make it ashore there. The catch hangs safely from the post beside you. | -1 / 1 |
| An empty winter | A row of small faces rises above the cradle rail. Behind them the fish cages roll over one by one. A few silver backs break the surface, then vanish. | 1 / -1 |
| Full packs | The fish go into your packs. The nursery settles against its mooring. The fisher on shore presses a wet handprint onto your sleeve. | 1 / -2 |
| Iron in the shallows | You drive both ingots deep alongside the post. At the height of the surge the iron bends. The post holds. | 1 / 1 |
| Local knowledge | The weavers recognise the knot. A second hawser comes down from the houses. It smells of crushed grass. | 1 / 1 |
| Full packs | The fish go into your packs. The nursery settles against its mooring. The keeper folds a small wing across the eyes of the nearest child. | -1 / 0 |
| A soft landing | The cradle swings into the floating fence. The youngest wader sleeps through the impact. A fisher reaches over to straighten its blanket. | 1 / 1 |
| Caught by the boom | The fishery skims across the water. A float cracks against the boom. The baskets come to rest a little way downstream, still heavy with fish. | 1 / 1 |

Values greater than zero mean Welcoming, 0 means Cautious, −1 means Wary and −2 means Hostile. A ban overrides the label. The reserve and witness facts control separate outcomes.

## Three nights later

The check order is rescue, public accusation, private reckoning, hunger, salvage, then gift. The first matching result wins. A witness has priority over hunger. The rest of the text below uses Reedwater where a local term varies. An empty reserve and a stocked reserve change the witness scenes.

### The outer bank

The nursery is still stranded, so its rescue takes priority.

> The morning boats have landed. The fishers saved you a basket. Across the channel, the nursery is still on the same exposed spit of land where you left it.

| Action | Effect | Return text |
| --- | --- | --- |
| Spend a bar of iron on a towline | −1 iron and restore nursery, family trust 0 | Your iron anchors the towline. The weavers send a passenger sling to the outer bank. The red pennant is back at the landing. The parents take their children indoors without looking back. |
| Take the basket and leave them there | +3 food, families remain stranded | A basket of fresh fish feeds the lower terraces at home. Across the channel, someone lights a fire under the nursery roof. |

### Your handprint

A fisher saw the theft. The guild recognises you.

> The same fisher holds up a wet palm. An empty ration line winds down to the shore. A child sets a small bowl at your feet.

> The same fisher holds up a wet palm. The reserve bins have been opened early. A child sets a small bowl at your feet.

| Action | Effect | Return text |
| --- | --- | --- |
| Return the entire catch | Give back all fish and reset both trust values | You hand back every basket. The waders lay the catch on the shore racks to smoke. The keeper unties your boat, a courtesy you had not expected. |
| Keep the food and accept a ban | Keep food, guild bans entry | A watch takes up position at the landing. Your masks are carved into a warning board. |

### A private reckoning

Only the keeper saw the theft. The guild still blames the current.

> The nursery keeper meets you alone. The last communal pot has gone cold. The keeper draws a fish on your pack, then points to a line of empty bowls.

> The nursery keeper meets you alone. The reserve will last a month. The keeper draws a fish on your pack, then points to a line of empty bowls.

| Action | Effect | Return text |
| --- | --- | --- |
| Return the entire catch | Give back all fish and reset both trust values | You hand back every basket. The waders lay the catch on the shore racks to smoke. The keeper unties your boat, a courtesy you had not expected. |
| Carry it home in silence | Keep food, nursery hidden | The fishers still blame the water. The keeper moves the nursery out of sight of your landing. |

### Bowls turned over

The village has lost its catch and has no reserves.

> The cradle is safe. Every family has put its bowl upside down on the landing. The last fish went to the children yesterday.

| Action | Effect | Return text |
| --- | --- | --- |
| Send 2 food from the Weighhouse | −2 food, fishers return to cautious | Two sacks leave the Weighhouse. For the first time since your arrival there is steam on the landing. |
| Give the fishers iron for new hooks | −1 iron, fishers return to cautious | The first hooks are fitted to borrowed boats. You leave before the next tide. |

### The spare harvest

Grain in storage buys time to rebuild the fleet.

> The fishers opened their reserve. They have a month to rebuild. A parent brings you a jar of dark varnish and a sketch of a new hull.

| Action | Effect | Return text |
| --- | --- | --- |
| Give the fishers iron for new hooks | −1 iron, fishers return to cautious | The first hooks are fitted to borrowed boats. You leave before the next tide. |
| Copy the hull design and go | +2 lore | At home the copyists build a scale model. Here, the fishers begin again with borrowed tools. |

### An extra place

Both groups are safe and willing to share what they have.

> A tiny place has been set for each visitor. One fisher gestures to a fresh catch from the morning boats. A keeper offers to teach you the three-turn splice. The Stair will close before you can do both.

| Action | Effect | Return text |
| --- | --- | --- |
| Accept a share of the catch | +3 food | Your delegation eats its first meal on the water. One basket from the dawn boats goes home, packed in wet leaves. |
| Spend the afternoon learning | +3 lore | By evening, both delegates can demonstrate the three-turn splice. A small mask bobs in the water to see you off. |

## What this experiment establishes

The boom is drawn from the same world fact used by the outcome rule. The collar tells the player who can testify. The next scene addresses what remains unresolved. A writer can change the culprit, setting, local tool and response text while keeping the physical outcome consistent. This prototype closes after its second consequence. It models no further winter or settlement economy.
