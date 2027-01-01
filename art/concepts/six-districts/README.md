# Lif Khuf · Six districts

[See the nine new variants](nine-new-variants.png) · [Compare four stacks](six-mixed-stacks.png) · [See two wings at game scale](six-city.png)

All eighteen alternatives remain available. A, B and C change the appearance of the same building. The [previous study](https://github.com/k0zuki/IntotheVoid/tree/5b81dbd9eccff76a784d88bd37068234dfbf844a/art/concepts/stacked-districts) keeps the original colours for comparison.

| Building | Squares | A | B | C |
| --- | --- | --- | --- | --- |
| Archive | 4 × 3 | Standing stones | Split vault | Tablet fan |
| Workshop | 4 × 2 | Wedge press | Double hood | Suspended jaws |
| Hinge House | 2 × 3 | Pivot court | Split tower | Spiral landing |
| Glasshouse | 4 × 2 | Vaults | Water gardens | Lanterns |
| Foundry | 4 × 3 | Twin flues | Spillway | Crucible |
| Mask House | 4 × 3 | Crescent | Jade folds | Ribbon court |

## What to look for

Study 01 puts the tablet fan against the sky. Study 04 fits the same fan under a Mask House, where it crosses the deck while leaving the masks visible. In 02 the middle Hinge House stands between the Foundry and the Archive above a Glasshouse and Workshop. In 03 the Workshop sits immediately over the flues. Check that the glowing horizontal jaws remain distinct from the furnace below.

## Colour and stacking

The Foundry A stone is the reference for the walls, supports and lift. The original stair gallery had a stronger blue cast in shadow. All pieces now use one charcoal ramp for the stone. The mean RGB values of the sampled dark masonry in the 32–48 brightness range match at (40, 38, 46) for Foundry A and the gallery. Warm light, copper, foliage, glass and ivory have their own colours. See [the manifest](manifest.json) for the ramp, source prompts, dimensions and projections.

At 48 pixels a square, display each PNG at one quarter of source size. Align the bottom left of each building to its occupied cells. Draw the rear galleries, side arches and lift first, then the upper façades and finally the lower ones. The transparent silhouettes include the projecting tips. A tip can cross the line of a street without consuming the cell above. Test visibility of doors and work cues with each future interior or upgrade.

## Layout key

[The twelve studies](layouts.json) use a bottom-left origin. Each build entry lists a two-letter building code, x and y in grid squares. The first letter identifies the building and the second its variant. The styles string follows Glasshouse, Foundry, Mask House, Archive, Workshop and Hinge House in that order. The sequence identifies the five movable buildings by floor from the bottom up and from left to right. The Hinge House fits in a fixed central slot between two four-square neighbours. The left wing in the city picture uses study 07 and the right wing uses 06.

The two upper street heights are lv1 and lv2. Back and span entries list x, y, height and edge treatment. A gallery covers four columns. An l or r span covers one, b covers two and long covers three. The lift sits in column 10, counting from zero. The game-scale study keeps the stairs and the Grand Void clear.

The geometry check covered 120 building orders across four layouts, including cell overlap, support under each upper column, the Hinge House neighbours and lift reach. These are static art studies. Working floors, Hinge House rotation, upgrade eligibility and paths still need review in the game.
