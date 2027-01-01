# Lif Khuf • Stacked districts

The director asked to see the three buildings in different orders, especially with the Glasshouse at street level. These studies keep the open corners and overlapping roofs of the [previous study](https://github.com/k0zuki/IntotheVoid/tree/89858a5af886fef5d2891a79bac8de2c27517c74/art/concepts/rooflines).

## Plates

| Study | What to compare |
| --- | --- |
| [01–06 · Two levels](stack-combinations.png) | The first two place the upper building directly above the Glasshouse. In 03 and 04 the raised street spans two buildings of different heights. The last two put the Glasshouse on top. |
| [07–12 · Towers](three-storeys.png) | All six orders of the three trades in the same four columns. The adjacent lift runs up to the highest occupied deck. |
| [13–16 · Steps](stepped-stacks.png) | The middle building starts two columns further right. The third moves two more. |
| [The nine variants](building-variants.png) | A keeps the original roof, B and C change its form. Letters indicate alternate appearances with the same footprint and function. |
| [Two wings](two-wings.png) | Ten buildings together at 48 px per square. The main stair and gate remain clear. |

## Building pieces

| Footprint | A | B | C |
| --- | --- | --- | --- |
| Glasshouse · 4 × 2 | Vaults | Water gardens | Lanterns |
| Foundry · 4 × 3 | Twin flues | Spillway | Crucible |
| Mask House · 4 × 3 | Crescent | Jade folds | Ribbon court |

The short codes on the two-level plate identify the Glasshouse, Foundry and Mask House variants in that order. On the other sheets the arrows read from bottom to top.

The PNGs have transparent backgrounds. Anchor each at the bottom left of the occupied cells. Scale to a width of 192 screen pixels, preserving the aspect ratio. Source art is four times display size. The full silhouettes include projecting roof tips. Draw the rear support and lift first, then the upper floor and finally the nearer lower façades. This gives the lower pieces visual priority where they cross the deck. The manifest lists the extra height of each tip. The grid remains rectangular.

In 01 and 02 the gallery carries the deck at the top of row two. In 03 and 04 the deck moves to the top of row three. The gallery occupies the extra height behind the Glasshouse. The glass never needs to take the load. The half arches under the deck ends leave sky visible around the shoulders of the buildings.

## Notes from the comparison

I favour 04 for the common street. The furnace vents and workshop canopy frame the central stair. For a taller wing, 14 shows a clear progression from green to amber to ivory. In a straight stack a tall flue can obscure the mask rack immediately above it. In 08 the offset flues keep the masks readable. Review that overlap before assigning random variants in the game.

These are static art studies. The separate offline viewer checks five layouts, six building orders and 27 style combinations per order. The footprint checks cover occupied cells, deck position and lift height. Visual inspection included the selected plates and representative viewer states. Support spans, access, animation, the shared threshold, upgrades and automatic visibility of upper doors still need work in the engine. Familiar roof details and the lift pulley also need an Akhu art pass.

The layout data uses screen-grid coordinates with the origin at street level and positive height upwards. Building entries give the art ID, first column and floor height. Columns start at zero. Initials g, f and m stand for Glasshouse, Foundry and Mask House. The second letter selects A, B or C. Gallery and arch entries give left column, base and height, with an optional edge treatment. Lift entries give column, top landing and intermediate stop. The viewer is a standalone design aid. This branch contains art and data only.
