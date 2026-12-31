# Into the Void · Crossings reference

**The Akhu have built a city around the Grand Void. Every crossing takes one cycle. What you bring home decides how the next street is built.**

This is the playable campaign’s field manual and complete story reference. It describes the five named delegates in the Crossings build. The later Akhu art and sprite studies explore more combinations, including a sixth specialist, without changing this save format.

## Choose a starting point

| Need | Open |
| --- | --- |
| First playthrough, setup or build instructions | [Original game README](../../Source/Crossings/README.md) |
| City economics, exact conditions, save fields and troubleshooting | [Rules and implementation](Rules.md) |
| In-world writing, district descriptions, gifts, journal goals and sprite rectangles | [The Weighhouse](City.md) |
| Story coverage, role requirements and all sites where gifts are obtainable | [Encounter index](Encounter-index.md) |
| Complete branching prose, choices and results | Choose a destination below |

## Destinations

These chapters contain **all endings and return visits**. Start at the first linked scene of a world, follow an action to read the next page, and follow the memory link at the end to see what the hosts will do on a later visit.

| World | The first image | A decision with consequences |
| --- | --- | --- |
| [Red Thread](01-Red-Thread.md) | [A wader taps a piling](01-Red-Thread.md#three-knocks-on-wood) | A net is lifting. Can the party save three children without emptying a village’s winter stores? |
| [The Ninth Kiln](02-The-Ninth-Kiln.md) | [A silent furnace](02-The-Ninth-Kiln.md#eight-whistles) | A worker owes for six dead relatives. The Weighhouse needs iron. Who should receive a copy of the account? |
| [The Nail Sea](03-The-Nail-Sea.md) | [A buried town](03-The-Nail-Sea.md#a-sea-without-a-shore) | Iron follows the nails in the party’s boots. Should they strip the old rack or leave a line fishing in the brine? |
| [Honeydark](04-Honeydark.md) | [A forest inhales](04-Honeydark.md#the-breath-before-rain) | A single tube feeds a brood. How much syrup can the city take without killing next season’s harvest? |
| [Saffron Bridge](05-Saffron-Bridge.md) | [Merchants sell the afternoon](05-Saffron-Bridge.md#a-minute-of-noon) | A boy can germinate a seed in a mask’s shadow. Who can afford to train him, and where should he stay? |
| [The Second Sea](06-The-Second-Sea.md) | [Two reflections walk ahead](06-The-Second-Sea.md#two-pairs-of-eyes) | Do the copies under the waves belong at the supper table back home? |

## One decision across four crossings

The [campaign test](../../Source/Crossings/test/campaign.cjs) exercises this chain over the life of a city. The same people remember what the player did. The city feels it through a production rule.

1. **Trust.** Bring Kes. At Red Thread, meet the wader, wade out to the small masks and find the slack side of the current. [One long breath](01-Red-Thread.md#one-long-breath) leaves the children and the catch intact. The crew earns six food and two lore. The first Tide Nursery is now free. Build it on either wing.
2. **Betrayal.** When [a bowl bears your knot](01-Red-Thread.md#a-bowl-with-your-knot), dive with the children. Severing an anchor earns five iron. [A tower adrift](01-Red-Thread.md#a-tower-adrift) changes Allies to Barred. The nursery remains on the skyline, but new shipments stop.
3. **Restitution.** Bring Orra and [splice the net](01-Red-Thread.md#the-long-splice) when the ladders rise. The party returns as Guests. The Guest Court can host the waders again. The nursery still waits.
4. **Restoration.** From [low water](01-Red-Thread.md#low-water), go to the mud. Have Kes free the catch again. The same gift appears only once in the journal. Future even-cycle deliveries resume.

## How to read the handover

Verbatim scene text appears in quote blocks. Choice labels, ordinary observations and specialist readings reproduce the source wording. Headers, navigational links and mechanical annotations are editorial aids. A scene code such as `reed.winch` identifies the destination and the node in [story.js](../../Source/Crossings/story.js). An outcome’s base reward excludes the departure fee, city production and pre-existing bonuses.

For an adaptation, preserve the relationship between the visible detail, the interpretation a specialist can offer, the thing at risk and the consequence that changes a later visit. In this build those links are authored explicitly. A generator could vary the landscape, society and materials while keeping those causal dependencies intact. That last step is a design suggestion.
