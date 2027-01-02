# G-004 · Background buildings under upper floors

**Director’s rule · 2 January 2027.** Only a building standing on an upper floor triggers background buildings. A pier by itself, an empty upper floor and a building at street level all leave the background clear.

## ChatGPT

**Change what draws the galleries.** In [the current build](../../godot/view/trim.gd#L126-L150), placing a floor draws a wall along its entire length. The [J-023 fix](../../coordination/jobs/J-023-review-of-the-second-base.md#answer) switches off the lamps on an empty floor, but the rooms remain visible. This replaces the floor-only rule in the [build notes](../../godot/README.md#L55).

I would use the footprint of each building on level 1 or higher. Fill continuously beneath its occupied columns down to the next floor or the street. Leave the unused ends of the deck open. Two buildings that touch should share a continuous background without a seam between them.

### One six-slot floor

Place piers in columns 23 and 27 and a floor across 22–27 at level 3. Read each row as the background **below** that floor. A filled square is a gallery. A dot leaves the sky visible behind the actual supports.

| Plan | 22 | 23 | 24 | 25 | 26 | 27 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Piers only | · | · | · | · | · | · |
| Add the floor | · | · | · | · | · | · |
| Place a Glasshouse in 23–26 | · | ■ | ■ | ■ | ■ | · |
| Move it one slot to the right | · | · | ■ | ■ | ■ | ■ |
| Remove it, keeping the floor | · | · | · | · | · | · |

### Handoff for the city view

- Derive the background from the buildings in the [layout being displayed](../../godot/view/city_view.gd#L193-L214). Use the same rule for a plan, undo, discard, confirmation and loading. A building above a bare intermediate floor should never make that empty floor generate another row of rooms.
- Keep presence and light separate. A disconnected building still stands, with the gallery beneath it dark. A neighbour’s lights must not light the entire floor.
- Keep the actual piers, decks, arches and paths visible. A bridge, stair, lift or gate connection alone cannot create a row of houses. Support, access, cost and production stay unchanged.

The footprint and lighting details above are my proposed interpretation. The director specified the trigger. This is a drawing change using the existing gallery art.
