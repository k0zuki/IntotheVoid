# The buildings, for drawing

> The one list for the art, as of 1 January 2027 (decision 83). **The six buildings and what they do are decided.** **The look is chosen too (88 to 90), and [the parts are drawn](../art/source/weighhouse-parts/README.md).** All 18 pictures have the sizes below.

**One unit is 48 × 48 pixels in the full view.** Finished art is drawn four times larger, so 192 pixels for each unit.

**What they cost, make and need** is in [BASE-RULES.md](BASE-RULES.md).

## The six buildings

| | Building | Units, wide × high | Full view | Finished art | What it does | When |
|---|---|---|---|---|---|---|
| 1 | **Glasshouse** | 4 × 2 | 192 × 96 | 768 × 384 | Grows all the food | First turn |
| 2 | **Foundry** | 4 × 3 | 192 × 144 | 768 × 576 | Makes iron | First turn |
| 3 | **Mask House** | 4 × 3 | 192 × 144 | 768 × 576 | Makes new specialists and mends cracked masks | First turn |
| 4 | **Archive** | 4 × 3 | 192 × 144 | 768 × 576 | Reads what came home, and can teach the whole people | After the first discovery |
| 5 | **Workshop** | 4 × 2 | 192 × 96 | 768 × 384 | Makes things to carry and better parts | After the third discovery |
| 6 | **Hinge House** | 2 × 3 | 96 × 144 | 384 × 576 | Turns its work floor between two neighbours | Last |

There are no other buildings. Orchard, Granary, Infirmary, Watch, Guest Court, Ballast House and Listening House are gone, also where older pages and pictures still show them. Rare buildings from other worlds (45) come later and are on no list (63).

## What each picture has to show

Each building has three variants, A, B and C. They look different and do the same. Chance decides which one you get (91). The movements are ChatGPT's proposal.

| Building | Recognise it by | When it works | When it rests |
|---|---|---|---|
| **Glasshouse** | Green glass and gardens | The glass vents stand apart | The vents are closed |
| **Foundry** | A heavy wedge over a bright trough | The wedge comes down, the trough glows | The wedge hangs high, the trough is dark |
| **Mask House** | Pale sails, and two pale moulds around a dark recess | The moulds draw together | The moulds stand apart |
| **Archive** | Deep tiers of upright tablets | The tablets rise one after the other | The tablets stand level |
| **Workshop** | Short clamping jaws under a copper hood | The jaws close sideways | The jaws stand apart |
| **Hinge House** | A narrow tower over a round floor that turns | The floor faces left, or it faces right | While it turns, the floor is between the two |

## The same for every building

- **People live in it.** There are no separate houses (53). About 200 Akhu live and work in each. In the full view one of them is about 5 pixels high, so doors and windows are tiny.
- **Steps and open corners.** Small rooms and stairs climb to one side, and the sky shows at the other. One door to the street.
- **Three signs, independent of each other (101):** small lights when somebody lives there, a moving part when it works, an open door on a bright walk when it can be reached. A building without a way is completely dark (85).
- **A place for the added part** (76): an opening of 2 × 1 units in the middle, directly above the bottom row. The Hinge House has none.
- **Nothing stands on a roof.** Buildings stand on the street or on a deck. The tips of a roof may stand up to 24 pixels above its own slots and cross in front of the floor above. They always do, also where they cover a door or a moving part (93).

## The added parts

| Part | Units | Finished art | For |
|---|---|---|---|
| **Small bed** | 2 × 1 | 384 × 192 | Glasshouse: a second, smaller place to grow |
| **Akhu Academy** | 2 × 1 | 384 × 192 | Archive: teaches the whole people (81) |
| **Side room** | 2 × 2 | 384 × 384 | An empty frame that joins any of them, left or right. The part moves from the opening into it |

Parts for the Foundry, the Mask House and the Workshop depend on what an expedition brings home. They cannot be drawn yet.

## Connecting parts

**Drawn and chosen** (89). The player places each of them, and the game adds none (92). How they fit together is in [T-006](../design/ideas/T-006-slots-and-ways.md#the-rules-in-order).

| Part | Units | What it does |
|---|---|---|
| **Pier** | 1 wide, in pieces of 1, up to 3 high | Carries a deck. Stands behind the buildings, with a small mark on the floor above it |
| **Deck** | 4 wide between two piers, up to 1 beyond the last | Carries buildings and people |
| **Bridge** | up to 3 wide | Carries only people |
| **Stair** | 1 across for 1 up | Leads up. Both directions are needed |
| **Lift** | On a line of the grid, up to 6 high. Takes no slot | Runs in front of the buildings, with a stop at every deck. Must not cover a door or a moving part |

What each costs is in [T-007](../design/ideas/T-007-the-numbers.md#the-numbers). Special materials improve them later (102).

## What always holds

- The Grand Void stays empty and no wider than it is (14, 16). The main stair, its landing and the pylons stay free. Nothing is taller than the Grand Void (99).
- The Akhu and their tools recall nothing from Earth (19). For the city, the chosen look counts, with its arches, gardens and wheels (88, 90).
- No faces on buildings. A mask belongs to one person.
- Fine pixel art with heavy shadows, worn dark stone and warm light.

## Nothing is missing for the first city

[J-017](../coordination/jobs/J-017-missing-pieces.md) added the last pieces: new street to build outward (86), clouds and light as layers of their own (70), and the added parts inside their buildings (76, 81).

**Later:** the people as specks in the full view (69), and the parts for Foundry, Mask House and Workshop, which depend on expeditions.

## Where the art is

- **Parts for the game:** [`art/source/weighhouse-parts/`](../art/source/weighhouse-parts/README.md), with a catalog of every layer, and [`art/source/J-017/`](../art/source/J-017/README.md) for street, clouds, light and fitted parts
- **How the city grows,** from 3 to 21 buildings: [gate growth](../art/concepts/gate-growth/README.md)
- **All studies, in order:** [the archive](../art/concepts/city-archive/README.md)
- **New studies** go to `art/concepts/<topic>/`, new parts to `art/source/<topic>/` with a `manifest.json`, as in [AGENTS.md](../AGENTS.md#art-for-the-game)
