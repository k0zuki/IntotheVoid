# The buildings, for drawing

> The one list for the art, as of 1 January 2027 (decision 83). **The six buildings and what they do are decided.** The look is open: the director finds it with ChatGPT (67). Sizes are the joint proposal of both AIs. If one has to change, change it here before the final set is drawn.

**One unit is 48 × 48 pixels in the full view.** Finished art is drawn four times larger, so 192 pixels for each unit.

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

The shapes are ChatGPT's suggestions from [J-012](../design/ideas/T-003-chatgpt.md#4--scale-and-footprints), a place to start and not a rule. For the Hinge House nobody has suggested a shape yet.

| Building | Recognise it by | When it works | When it rests |
|---|---|---|---|
| **Glasshouse** | Three unequal fins that let light through | The glass vents stand apart | The vents are closed |
| **Foundry** | A heavy wedge over a bright trough | The wedge comes down, the trough glows | The wedge hangs high, the trough is dark |
| **Mask House** | Two pale moulds around a dark recess | The moulds draw together | The moulds stand apart |
| **Archive** | Deep tiers of upright tablets | Open | Open |
| **Workshop** | Short clamping jaws, moving sideways | Open | Open |
| **Hinge House** | Open. People live above, and the work floor below turns | The floor faces left, or it faces right | While it turns, the floor is between the two |

## The same for every building

- **People live in it.** There are no separate houses (53). About 200 Akhu live and work in each. In the full view one of them is about 5 pixels high, so doors and windows are tiny.
- **One shared base.** The same foot, one door to the street and strips of small windows. The trade stands above it.
- **Three signs, independent of each other:** small lights when somebody lives there, a moving part when it works, an open door on a bright walk when it can be reached. A building without a way is completely dark (85).
- **A place for the added part** (76): an opening of 2 × 1 units in the middle, directly above the bottom row. The Hinge House has none.
- **Nothing stands on a roof.** Buildings stand on the street or on a deck. A deck above hangs about 8 pixels down, so the top 8 pixels of a building 3 high stay plain (proposed).

## The added parts

| Part | Units | Finished art | For |
|---|---|---|---|
| **Small bed** | 2 × 1 | 384 × 192 | Glasshouse: a second, smaller place to grow |
| **Akhu Academy** | 2 × 1 | 384 × 192 | Archive: teaches the whole people (81) |
| **Side room** | 2 × 2 | 384 × 384 | An empty frame that joins any of them, left or right. The part moves from the opening into it |

Parts for the Foundry, the Mask House and the Workshop depend on what an expedition brings home. They cannot be drawn yet.

## Connecting parts

**Draw these after the buildings.** Both AIs propose these sizes in [T-006](../design/ideas/T-006-slots-and-ways.md#together) (84). The director has not confirmed them yet.

| Part | Units | What it does |
|---|---|---|
| **Pier** | 1 wide, in pieces of 1, up to 3 high | Carries a deck. Stands behind the buildings, with a small mark on the floor above it |
| **Deck** | 4 wide between two piers, up to 1 beyond the last | Carries buildings and people |
| **Bridge** | up to 3 wide | Carries only people |
| **Stair** | 1 across for 1 up | Leads up. Both directions are needed |
| **Lift** | 1 wide, up to 6 high | A shaft, a car that stands out from it, and a stop at every deck |

What each costs is in [T-003](../design/ideas/T-003-home-world.md#the-parts).

## What always holds

- The Grand Void stays empty and no wider than it is (14, 16). The main stair, its landing and the pylons stay free. Nothing is taller than the Grand Void (proposed).
- Nothing recalls Earth (19). That includes trees, shelves, pitched roofs, cranes and wheels.
- No faces on buildings. A mask belongs to one person.
- Fine pixel art with heavy shadows, large calm masses, worn stone, few ornaments.

**To correct in the J-012 pictures,** if that look is used: the masks have human faces, the pale doors look like small faces, the Archive has round arches with shelves, the growth in the Glasshouse looks like a tree from Earth, and the highest Foundry is nearly as tall as the Grand Void.

## Order and delivery

**Proposed order:** the Glasshouse alone, until the look is right. Then the shared base with the Foundry and the Mask House, which completes the first turn. Then the Archive, the Workshop, the added parts and the Hinge House. The connecting parts follow when T-006 is settled.

**First looks for the Glasshouse:** [three by ChatGPT](../art/concepts/glasshouse-looks/README.md). None is chosen yet.

- **Trying out looks:** `art/concepts/<topic>/`, on a branch `chatgpt/YYYY-MM-DD-topic`, with one line on what the director likes about it.
- **Finished pictures:** `art/source/<topic>/` with a `manifest.json`, as in [AGENTS.md](../AGENTS.md#art-for-the-game). One PNG for each building, whole, transparent, without text or ground shadow. Moving parts, window lights and doors are separate pictures of the same size.
