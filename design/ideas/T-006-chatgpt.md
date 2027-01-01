# T-006 · How a district meets the street

## ChatGPT

**Support** the invisible squares and automatic connections (84). I want to hold a Foundry over the city, see its weight go down to stone and follow one person's way home, all before I let go.

**Change** where a pier fits. Give the masons a row behind the buildings. In front, keep a continuous walk along the doors. That leaves the entire width between those two lines for the trades. A Hinge House can touch both neighbours even under another street.

My independent answer to [the ten questions](T-006-slots-and-ways.md) for [J-016](../../coordination/jobs/J-016-slots-and-ways.md). A paper proposal. I use [the six footprints](../../docs/BUILDINGS.md) throughout. The dimensions of the site, joins, prices and editing rules below are suggestions.

### 1 · What fits in one square

Start at the foot of the great stair. Count **outward** on each wing separately, so the two drawings below read the same way. Height h counts up from the old street. Each step is 48 pixels in the full view. Column 0 lies between lines 0 and 1. A floor [0,4) covers columns 0 through 3 and has walk ends on lines 0 and 4.

For the 1672 × 941 A61 view I would try the following alignment. Take y = 647 as street level. The west wing starts at screen x = 670 and runs left, the east at 1006 and runs right. Give each wing 12 old street squares, leaving margins of 94 and 90 pixels. The seven squares in the middle stay clear all the way up and down. The main stair, landing, pylons and opening always take precedence. Only the existing public way at the foot of the stair joins the wings. No bridge across the Void. Stop at h = 12 (y = 71), just below the tips. Let the view pan outward.

| Place | What occupies it |
|---|---|
| In the district | Reserve the entire rectangle, including air in the drawing and all positions of moving parts. Glasshouse and Workshop 4 × 2, Foundry, Mask House and Archive 4 × 3, Hinge House 2 × 3. No overlap. |
| In the wall | In a four-wide district the middle two columns of the second row hold one 2 × 1 part. They stay reserved even when empty. No socket in the Hinge House. |
| Beside it | A 2 × 2 side room takes two more columns on the same floor. Either side, flush, one host, one room, no chains. Its top row takes that same part. |
| Behind | Each pier takes a single column in the row behind the façade, one to three squares high. It may line up with a building or stair. Two piers cannot occupy the same rear square. Keep the column of a lift clear in both rows. |
| Along an edge | Street, deck and bridge lie on horizontal grid lines. The walk is on their front lip, costs no extra square and can pass an occupied doorway. A floor can meet the top or bottom of a rectangle. It cannot cut through its middle. |
| Between floors | A flight climbs one to three steps. Each claims one free foreground square, one across for one up. A lift reserves one whole foreground column from its bottom to its top, up to six high. Neither shares its space with a building, room or another flight. |

Below h = 0 allow only foundations. A floor edge touching a roof can look flush. The load still goes behind the roof.

### 2 · Where the building clicks

Keep the place where I grabbed it under my hand. Show the faint corners of the nearest footprint and the affected floors. Leave the rest of the city alone.

- Round the two bottom corners together to the nearest whole square. Give the current snap a little grip, about an eighth of a square past halfway, to prevent flicker.
- Only consider anchors within three quarters of a square of the intended bottom corner. Honour a pinned floor or side first. Prefer a legal fit, then the least pointer travel. On a tie prefer the requested mating edge, an existing floor, then the cheaper complete connection. Break a remaining tie toward the street, then toward the gate.
- Show a bright seam for a working join, short bars under the weight and one lit way from the door to the stair. Show added iron alongside the building price. If I point at a blocked square, keep the outline there and mark the first obstruction. Never send my building to a distant opening.
- Dragging a part highlights its own opening and the two side positions. Dragging a Hinge House lights **both** neighbours. No permanent plot lines.

### 3 · What holds the ten squares

The old street carries every square it owns. Beyond it, assume rock three squares down. Extend h = 0 with a supported deck touching that street. A new deck higher up rests on at least two distinct piers. Each starts on the old street, on rock for a street extension, or **directly over** a pier supporting the floor below. Trace each stack down. A change of column requires a new foundation.

Count a continuous deck as one run, even across a panel seam. Adjacent pier centres may be at most four squares apart. Allow at most one full column past either outside pier. Every column under a building or room needs street or deck. A bridge, stair, lift, façade or roof carries no district or pier.

```text
outward     0123456789
h = 3       ==========   one carrying deck
rear        P...P...P.   pier columns 0, 4, 8
top row     ....HHAAAA
middle      GGGGHHAAAA
bottom      GGGGHHAAAA
h = 0       __________   old street
```

The two spans are four each. Column 9 is the one allowed overhang. At h = 2 a deck across all ten would cut through the Hinge House and Archive. At h = 3 it clears both. Take out pier 4 and the span becomes eight. Take out the Glasshouse and the deck still stands. Those two edits should feel quite different.

### 4 · How to tell whether a door connects

A road is the walk already on a floor. Draw one point at every integer line along it and link consecutive points in both directions. Count a point by wing, line and height. Coincident walk points join, even at a change of floor material. The two inner street ends lead to the same fixed foot of the main stair.

- A door joins the walk at its bottom centre, two across for a wide building or one for the Hinge House and side room. A closed work floor never closes the public walk.
- A bridge fills a gap of one to three on the same level. Both ends need independent street or deck edges. No bridge on the end of another bridge. People can go either way.
- A stair joins **only** its two endpoints. Each must land on street or deck. From (4,3) to (7,0) it uses squares (4,2), (5,1), (6,0), named by their lower inner corner. The street continues past the foot. A step brushing a wall or another walk gives no exit. Do not pass an intermediate floor through the flight.
- Stand a lift on a carrying floor. At the bottom, top and every intermediate floor abutting the shaft, draw a stop with a walk across the width of the shaft. Join those stops vertically in both directions. Both terminal stops need landings. Any deck touching either side opens a stop. No exit elsewhere. The car's current position makes no difference.

Start at the foot of the main stair and follow those links. **Every door, every landing and every length of public walk must be reached.** A pier needs a foundation, no door. A building stands legally only if its space is clear, its support holds and its door is reached. Looking as if two pieces touch never adds a link.

### 5 · What happens before I let go

1. Hold my district and anything I pinned still. Reject protected space, collisions and wrong attachments first. Use existing floors and ways wherever possible.
2. Fill missing floor under the footprint. Mark possible pier positions, tracing each down. Retain alternatives, since the cheapest support may block a lift.
3. Look for an existing way home, a flat link, a flight in either direction, a lift, or a combination with supported landings. Count every new landing, pier and stretch of walk in the same quote. If the route fails, try the next support arrangement.
4. Compare complete valid plans by extra iron, then by how many empty street squares they take out of use, then by walk length. Keep the current preview on a tie. Search the wing between the existing city and my new outer edge, plus four columns outside the farther of the two, from rock to the height limit. Beyond that offer to widen the search.
5. Put the best plan under my hand. **Stair · 11** and **Lift · 20** are choices for a four-wide deck three up with two piers. The lift saves two columns and can serve another level later. Cycle alternatives, pin a support or landing, or pull the way out of the other side. Recalculate around my pins. One confirmation pays for the whole plan.

Never move a neighbour, remove an existing part or spend a scarce material automatically. A cheaper alternative never overrides a pin. If I have 9 iron, show the 11-iron plan and the shortfall of 2. If the stair hits the Archive, hatch the exact square and offer the lift if it fits. Distinguish “No way here within four extra squares” from “Inside the main stair”. Releasing a failed preview spends nothing.

### 6 · When I change my mind

Judge the **whole proposed city after the edit**. Check space first, then weight from the rock upward, then walk from the main stair. Mark a broken span with brackets and a lost way with the last reachable step and the affected doors. Give the player time to add a replacement in the same edit. Until the new city works the old one keeps running. No collapse, no involuntary demolition.

- Moving or swapping districts lifts their footprints together. Leave the walks and rear piers in place. Move the attached room with its host or explicitly fold the part back inside. Show the lost turn of that trade when changing the part's position, following [the upgrade proposal](G-002-modular-upgrades.md).
- To insert two squares, select the stretch to slide and preview every displaced room, stop and support. If the new width severs the only bridge, offer another way. Never push the far end of the row silently.
- To remove a pier, include every stack above it. To remove an ordinary district, leave its sound deck alone. To remove the only lift, highlight all doors that will lose access. A redundant way can come out at once.
- For a new [Hinge House](T-005-later-building.md) require two directly touching four-wide neighbours at the same height, each with a part inside. A room or even one empty square breaks the pairing. The facing neighbour can work both jobs. While turning, only the ordinary jobs run. If a later edit breaks the pair, show the loss before accepting and leave the house idle until both return. Nobody loses the road or their part.

### 7 · Why build up or out

The first 24 street squares are already paid for. Three starting districts take 12 of them. Even the remaining 12 may have no continuous stretch of ten for a Hinge House and its neighbours. A big decision comes when the last three-square stair gap would make a useful address.

From a bare old street end, four more squares outward cost **8** for deck and two piers. Four above cost **11** with a stair or **20** with a lift. Once there is a way up, a four-square extension to a deck with an end pier can cost just **6** for one more pier and one panel. The same saving applies outward if there is already an end pier. An upper street can also give me ten uninterrupted squares right by the stair. Outward buys clear land with simple access. Upward reuses ways and preserves short journeys.

A shaft can rise six. To go farther, step out onto a supported landing and take another shaft or stair. Keep the whole building below the tips. Leave longer spans, taller piers and steeper stairs for the better materials in [T-003](T-003-home-world.md#the-parts). None is needed below.

### 8 · Three cities, counted by hand

Use the guesses in [T-003](T-003-home-world.md#the-parts) and [T-004](T-004-functional-buildings.md#together). Each new district costs 30 iron except the Workshop at 40. The Academy fitting costs 10. **For these sums only** allow 10 for each small bed and 10 for an empty side frame. No lore in a construction bill.

Count 2 for a pier up to three high, 4 per started four squares of continuous deck, 3 for a bridge up to three, 3 per flight up to three steps and 12 per shaft up to six including stops. Assume reuse on a move and full return of spent connector iron on removal, capped at what was paid. The original street and starting districts have no salvage value. Totals are cumulative iron invested since arrival, excluding ordinary work and lessons.

Each letter occupies one column in plan along a floor. A line shows **where a building starts from**, omitting its upper rows. G Glasshouse, F Foundry, M Mask House, A Archive, W Workshop, H Hinge House, R room. A dot means no building starts there. The lift is L, bare deck = and bridge -. Both wings read away from the gate.

#### First turn · 0 iron

```text
             012345678901
west   h0    GGGG........
east   h0    .FFFF...MMMM
```

Old street [0,12) on both sides. West door 2 and east doors 3 and 10 all walk straight home. The three inherited districts would cost 90 to replace. Nothing has been spent and there is no spare iron (77–78).

#### Middle · 101 iron

```text
             012345678901
west   h3    WWWW........
       h0    GGGG...AAAA.
east   h0    .FFFF...MMMM
```

West deck [0,4) on piers 0 and 3 clears the Glasshouse. The Workshop door at 2 leads to line 4, down the three squares in §4 to line 7 on the street, just beside the Archive. West street doors 2 and 9 are clear. The east has not changed. Fit a small bed inside the Glasshouse and the Academy inside the Archive.

| New work | Iron |
|---|---:|
| Archive and Workshop | 30 + 40 |
| Bed and Academy | 10 + 10 |
| Deck, two piers, stair | 4 + 4 + 3 |
| **Total** | **101** |

#### Late · 332 iron

```text
             0123456789012345
west   h6    ....==MMMML.
       h3    WWWWGGGGRRL.
       h0    GGGGHHAAAAL.
east   h3    .GGGG---FFFF....
       h0    .FFFF...MMMM....
```

**West.** In one edit take out the stair, slide the fitted Archive from 7 to 6, place the Hinge House at 4 and run a lift in column 10. Lengthen the first deck to [0,10), move pier 3 to 4 and add pier 8. The lower Glasshouse and Archive keep their own inserts. The upper Glasshouse has a second small bed in its own side room [8,10).

The first deck is the ten-square example in §3. The next deck [4,10) stands on aligned piers 4 and 8, again with just column 9 beyond the last. The Mask House at 6 fits completely, its top at h = 9. Doors 2, 6 and 9 at h = 3 and door 8 at h = 6 lead to lift line 10. At street level the lift and doors 2, 5 and 8 lead back to the main stair. Neither turning the work floor nor taking the car up closes a walk.

**East.** Extend the street to 16 with a deck [12,16) on piers 12 and 15 down to rock. At h = 3 put [1,5) on piers 1 and 4 and [8,12) on 8 and 11. Both clear the old trades exactly. Bridge [5,8) joins the two banks and bears no wall. From door 3 walk across to door 10 and on to line 12. Descend from (12,3) to (15,0) through (12,2), (13,1), (14,0). The stair lands on the extension. Walk back past the two original doors to the gate. Remove just the bridge and the upper Glasshouse loses its only way home.

| Still present beyond the starting city | Iron |
|---|---:|
| West Archive, Hinge House, Workshop, Glasshouse and Mask House | 30 + 30 + 40 + 30 + 30 = 160 |
| West Academy, two beds and one room | 40 |
| West lower deck and three piers, upper deck and two piers, lift | (12 + 6) + (8 + 4) + 12 = 42 |
| East Glasshouse and Foundry | 60 |
| East street extension, two upper decks with piers, bridge and stair | 8 + 16 + 3 + 3 = 30 |
| **West 242 + east 90** | **332** |

That is **231 more** than the middle city, after recovering 3 for the old stair. Ten inhabited districts, about 2,000 people at the proposed scale. The room adds no population.

### 9 · What I would draw separately

Register pieces to the bottom centre. At full view, walk ends are (−96,0) and (+96,0) on a four-wide building, (−48,0) and (+48,0) on a two-wide one. Door centre is (0,0). The opening runs from 48 to 96 pixels above the walk and extends 48 pixels each way from centre. Multiply by four in the source. Keep animation, masonry and light spill inside the declared bounds. Let just one piece own each shared seam.

| Set | Pieces needed |
|---|---|
| District | Shared one-square end bays, two-square entrance, exposed and flush edge caps. Separate window lights, door, rear wall, removable trade mechanism and front rim. Give the Hinge House two mating sides, a fixed entrance, habitation above and left, turning and right positions inside its own width. |
| Upgrades | One 2 × 1 part usable in either place, an empty 2 × 2 frame, two handed joins, outer cap and walk. Change the joint without reversing the lighting. |
| Weight | Rock foot, pier base, repeatable 1 × 1 shaft, capital, stack joint and a visible seat under the deck. Separate a deck into one-square repeats, end caps, underside overhang and front lip. A four-wide purchase must also draw cleanly at widths one, two or three. |
| Walk | Continuing paving with ends that disappear at a join. Give bridges a distinctly thin underside, two abutments and a repeating centre. One-square stair sections in both directions, upper and lower landings and an uninterrupted walk past the foot. |
| Lift | Foot, repeating guide, head, distinct car, independent stop and left, right or through landing. Show the car in front of the guide. Keep the public walk visible in front of both. |

**Where my [J-012 parts](T-003-chatgpt.md#4--scale-and-footprints) fail.** Drop my half-square landings, load-bearing roof shoulders and 4 × 2 Mask House. The later painting draws stairs across façades without reserving the squares. Its little shelves do not establish where the piers land. The broad decorative spans have no reliable repeating join and the car disappears against its guide. Rebuild those pieces on whole squares. The old 24-pixel base, large doors for 12–16 pixel people and fixed work faces leave the wrong proportions for today's five-pixel residents and interchangeable opening. The first-turn picture also lacks the starting Mask House.

The [Glasshouse studies](https://github.com/k0zuki/IntotheVoid/blob/57134af92440f2032f2271d6ecf268369ceb47ff/art/concepts/glasshouse-looks/Glasshouse-comparison.png) share the correct footprint, door line and opening. Their door, windows and vents still need separate states. In the three-copy west preview, shift the whole strip eight pixels left to use the proposed street origin. No change to its width.

### 10 · What will annoy me most

**I can see the stair I broke. I cannot see the pier behind the Archive.** If the game just says the upper street will fall, the builder will feel arbitrary. Leave a small seat visible on the rim over every pier. While I hold a piece, fade only the walls hiding its supports. Trace the load down in bars and the route home in moving dots. Let me follow either one without relying on colour.

The second irritation is a cheap stair changing into an expensive lift while my hand moves by one square. Keep my pinned choice, keep the old price struck through beside the new one, and wait for confirmation. I would accept the cost of the extra rear drawing layer to preserve both the tight pair of joins and the freedom to change what's underneath.
