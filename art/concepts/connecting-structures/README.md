# Connecting structures

The director asked for two to three looks per connector and a view of the buildings stacked on their grid. The director likes tight vertical joins, open corners, matching masonry and the A1 foundation. Both sets remain available. Dimensions follow the proposal in [T-006](../../../design/ideas/T-006-slots-and-ways.md) and [the drawing list](../../../docs/BUILDINGS.md).

![The same six buildings on two different sets of connectors with the pier layers exposed underneath](stacked-grid.png)

## Two sets

| Part | A | B | In the city |
| --- | --- | --- | --- |
| Pier | [Fork](pier-a.png) | [Swept corbel](pier-b.png) | One column behind the walls, up to three cells high |
| Deck | [Plain rim](deck-a.png) | [Slant cut](deck-b.png) | Repeated 48 px units, 8 px deep. A brass seat marks each support |
| Bridge | [Fine rail](bridge-a.png) | [Twin arcs](bridge-b.png) | Up to three cells between two decks. People only |
| Stair | [Open rail](stair-a.png) | [Pierced stone](stair-b.png) | One cell across and one up, repeated up to three times in either direction |
| Lift | [Lantern](lift-a.png) | [Ivory cup](lift-b.png) | One column up to six cells high, with stops at every adjoining deck |

![All ten connectors](connector-study.png)

I would try **B pier, A deck, B bridge, A stair and B lift** together. The curve under the deck echoes the foundation. The fine stair leaves the roof shapes visible and the ivory lift car stands out from the guide. The two deck faces are hard to distinguish at city scale. Keep the pier mark visible on both.

## Fit and handoff

The full view uses 48 px cells with 192 px per cell in the transparent artwork. In the 1672 × 941 scene the street is at y = 647. The west and east grids start at x = 94 and x = 1006. The seven central columns stay clear.

- **Support.** Start each pier on the street or on another pier in the same column. A deck needs at least two piers, at most four columns apart, with up to one column beyond either outer support. The pier sample is three cells high. For two cells keep its head and foot and shorten the middle. Turn B inward where needed.
- **Walk.** A deck starts on its floor line. In each bridge PNG the walk is at y = 28 of 64. The sample spans three cells. The shorter spans here use the same silhouette fitted between the abutments.
- **Stair.** The 192 × 256 source places the top landing at (192, 20) and the foot at (0, 212). Move by (+192, −192) for the next repeat. Reverse horizontally for the other direction. The extra pixels hold the rail and underside. The two landing shoes in the pictures use the plain deck trim.
- **Lift.** The six-cell sample carries one car at the third floor. Shorter shafts reuse the straight guide sections. A short deck strip provides each stop. These are static studies. Before animation, separate the car, guide, landing, head, foot and light.
- **Buildings.** These compositions fit the earlier silhouettes into the grid and tuck the tops under the deck edge. The earlier gallery fills selected spaces behind the trades. The roofs carry no weight. Final roof overlaps, independent light states and moving parts remain open.

[Layout coordinates](layouts.json) cover Crossing, High bridge, Switchback and Hinge court. I checked the four plans in both orientations with each building set and the mixed buildings. The checks cover occupied cells, pier alignment, deck support, bridge ends, stair landings, lift stops, Hinge House neighbours and walking paths to the street. These are art layout checks outside the game.

![Two different stacks on A1](weighhouse-connections.png)

Earlier artwork used here includes the [six building families](https://github.com/k0zuki/IntotheVoid/tree/d4a909aba300a1a8606a5d515664f5c3b46fa55a/art/concepts/six-districts), [district additions](https://github.com/k0zuki/IntotheVoid/tree/7b564947ba43ede5e2b8c6c1cbbe8468b0973e3f/art/concepts/district-fittings) and [A1 foundation](https://github.com/k0zuki/IntotheVoid/blob/f0885b7a7867145868047f122c92831cc9fd72f1/art/concepts/a1-threshold/a1-empty.png). [Generation prompts and source dimensions](manifest.json) accompany the ten PNGs.
