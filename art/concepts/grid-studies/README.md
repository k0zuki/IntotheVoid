# Lif Khuf • The upper street

[Compare the three stacks and their grids](grid-studies.png)

The director asked for three new building designs using A52 as the visual reference and the existing stack as the placement guide. The first pass crowded the street with silhouettes. Simplifying the halls then took away the cues to their size. These studies use repeated small doors and windows, stairs, railings and work floors. The buildings contain no painted residents.

## Reading the options

| Set | Foundry | Mask House | Glasshouse |
| --- | --- | --- | --- |
| A · Vaults | A gallery crosses a tall casting vault | Benches and hanging masks under a fan vault | Two growing floors below one curved roof |
| B · Cascades | Molten iron descends in steps | A sloping drying line above a long bench | Water falls between three beds |
| C · Hollows | A suspended crucible pours into a basin | Two curved galleries curl around the kilns | Three connected growing bays |

A is closest to the occupied architecture in A52. At 48 px per square the stairs by its furnace and the windows above the vault give a strong sense of height. C's galleries are clear, though its small masks are harder to recognise. The face-like markings on the hanging masks in A and B need another pass if selected. The glass roofs are exposed upper silhouettes in this example. A further storey over the Glasshouse would need a covered version.

## Placement

The PNGs use four source pixels per screen pixel. The table gives screen positions measured from the top left of a 576 × 240 preview. Draw in this order, choosing any letter independently per building.

| Image | Left, top | Width × height | Columns |
| --- | --- | --- | --- |
| `*-foundry.png` | 0, 96 | 192 × 144 | 1–4 |
| `*-mask-house.png` | 192, 96 | 192 × 144 | 5–8 |
| `walk-and-lift.png` | 0, 96 | 432 × 144 | Deck across 1–8, lift in 9 |
| `*-glasshouse.png` | 96, 0 | 192 × 96 | 3–6 |

The thin deck covers the upper eight pixels of the lower buildings. The Glasshouse rests directly on it across the joint. There are two 2 × 2 spaces on the deck and three unused street columns. The shared bottom strip is nine screen pixels high. On A61 the preview starts at (94, 407) and the street meets the buildings at y = 647.

## Scope

These are static art studies awaiting direction. The dashed 2 × 1 rectangles mark where extra parts would fit. The interiors occupy those areas in the paintings. Separate work states, removable bays, covered roofs and structural supports still need production art. The concept tests different silhouettes from the current building sheet. It leaves the building rules unchanged.

Visually checked at 48 px per square and against the whole A61 city backdrop in a standalone viewer. All 27 mixes use the same positions. No engine test or approval is implied.
