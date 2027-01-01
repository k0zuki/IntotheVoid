# The Weighhouse · Individual parts

[Catalog for Claude](catalog.json) · [Component index](layout/modules.json) · [Working and dark](../../concepts/building-loops/Weighhouse-18.gif) · [Viewer](../../concepts/building-loops/index.html)

Use the files in this folder for the first engine trial. The [earlier studies and city viewers](../../concepts/city-archive) are visual references. This delivery contains artwork and layout data only. The six trades, the grid and the chosen BABBA connectors follow the project brief. The timing and detail of these loops are proposals.

## Assemble one building

Start with [Foundry B](buildings/foundry-b). The shell, windows, door, work light and stationary mechanism all use the same transparent canvas. Keep their margins. Draw with normal alpha compositing. There are no text labels, road tiles or ground shadows in these layers.

1. Find the entry with id `foundry-b` in [catalog.json](catalog.json). Its footprint is four cells by three. Its 768 × 664 image includes the chimney above that footprint. Snap the bottom left to the floor. At street scale draw it at 192 × 166, including the 22 px projection.
2. Draw `shell.png` once. Draw `windows.png` for occupation, `door.png` for access and `work-light.png` during production. Each has the same origin as the shell.
3. For motion, use [working.png](mechanisms/foundry/working.png). Cut a 144 × 144 frame from the 4 × 4 sheet in row-major order. Draw at (180, 420) in the source canvas. Play the 30 entries of `sequence` at 84 ms per entry. Use each variant's own `motion.boxPx` and `stepMs`.
4. When dark, hide the three light layers. Hold the frame number and draw it from [unlit.png](mechanisms/foundry/unlit.png). Keep the shell unchanged. Resume from that frame when active. These sheets contain only the mechanism and its immediate surroundings.
5. For a stationary connected building, keep the occupied windows and accessible door. Use the full-size `mechanism.png` in place of the moving sheet. The dark thumbnails in [previews](previews) show that stationary pose. The individual transparent WebP loops show the working state at game scale.

| Trade | Cells | A | B | C | Working cue |
|---|---|---|---|---|---|
| Glasshouse | 4 × 2 | Vaults | Water gardens | Lanterns | Unequal fins part |
| Foundry | 4 × 3 | Twin flues | Spillway | Crucible | Wedge hits the trough |
| Mask House | 4 × 3 | Crescent | Jade folds | Ribbon court | Ivory moulds close |
| Archive | 4 × 3 | Standing stones | Split vault | Tablet fan | Tablets rise in sequence |
| Workshop | 4 × 2 | Wedge press | Double hood | Suspended jaws | Jaws close sideways |
| Hinge House | 2 × 3 | Pivot court | Split tower | Spiral landing | Work floor turns across the lower bay |

The Hinge House loop demonstrates the turn. For a neighbour-driven view, hold pose 0 at the left or pose 15 at the right and play the intervening poses on a change. The [loose tools](tools) are source elements for further art passes. The matched sheets already contain the moving artwork.

## Fit the grid

A cell is 192 source pixels and 48 display pixels. The two 12 × 12 wings start at (94, 647) and (1006, 647) on the 1672 × 941 plate. For a placement (x, level), add 48x to the wing's left edge and subtract 48 times the level from 647. The result is the bottom-left anchor. The seven columns between wings stay reserved. Keep anchors and transparent margins when packing textures.

Draw the upper buildings first so lower tips cross in front of the upper façades. Only `cells` occupies grid space. Decks and piers carry the next storey. The [3 to 21 building study](layout/growth.json) is a test arrangement. Its counts label examples of growth. Trigger a connection when that deck actually reaches the pylon. Earlier concept sheets compressed a few roof tips. Use the unscaled proportions in this kit and check those overlaps in the engine.

[Additions](additions) includes both versions of the Small Bed, Akhu Academy and Side Room. Each full picture has a matching shell and removable light in [layers](additions/layers). Use either the pair or the full picture. The 2 × 1 socket sits above the street row at the centre of each four-column host. Its rectangle is in `socketPx`. A 2 × 2 Side Room can carry it on its upper row. The Hinge House has no socket. Check the socket against the work cue in the host before enabling a combination.

## Connect the city

| Default piece | Assembly |
|---|---|
| B swept pier | Start at a supported floor behind the façade. Preserve head and foot and stretch the shaft to the required height. Mirror to turn inward. |
| A plain deck | Repeat the 192 × 32 trim from the walking line. End it at the next change of height. |
| B twin-arc bridge | Use short pedestrian spans. Match the two ends at source y = 28. |
| B pierced stair | The foot is (0, 212). The upper landing is (192, 20). Mirror horizontally to descend the other way. |
| A lantern lift | Place on the front at a grid line. Use guide, stops, head, foot, cable, car and car light. Move the car and light together. Shorten the cable at each rise. The lift takes no building column. |

Both connector sets are in [connectors](connectors). The whole lift and pier PNGs are assembly references. Use the corresponding subfolders for moving lifts and variable heights. For the preferred lift the catalog gives example boxes in display pixels. For B use the matching ivory car and its own bottom anchor. [Masonry](masonry) fills selected gaps in back. [Edges](edges) breaks up the front of a deck with landings, planted terraces, stairs and cascades. The rear lift is retained as an earlier option.

## Foundation and crossing

- [Fixed A1 parts](threshold/fixed) reassemble exactly at their `origin` values in [modules.json](layout/modules.json). Draw them at native 1× in one coordinate system. They form a continuous painting with cutouts for the adjoining pieces. Keep them registered. There is no hidden scenery behind the pylons. [base.png](threshold/base.png) provides the equivalent single plate.
- [Pulse layout](threshold/pulse-layout.json) uses the current east grid edge. The two painted street channels retain their original endpoints. Use the full inlay or the separate rails and six instances of the lock seat. Add the slides, lights, cables and two independent weights. The timings are from the opening study.
- Clip the shutters to the fixed slit from x = 818.3 to 856.7 and y = 53 to 575. At closure their inner edges meet at 837.5. Move each outwards by up to 19.2 px to open. Keep the stair in front. The opening never widens beyond its resting width. The foreground camera move after 9.75 seconds is still open.
- [Gate contacts](layout/shoulders.json) places the seven arches, fitted galleries and outer arms. Coordinates refer to display pixels. The split bearing uses the same pivot for wheel and bracket. The split balance uses its beam, repeated rope and two weights in the full balance's coordinate system. Keep the long weight in front. The complete bearing and balance images are also supplied for comparison.

## Review

Open the [local comparison page](../../concepts/building-loops/index.html) from a checkout or extracted archive with the art folders together. Click one building to cut its light and freeze its pose. Select a trade for close-ups. The comparison GIF cycles through A, B and C at a common speed. The individual WebPs and viewer use the catalog timing.

The first engine checks are roof overlap under a deck, the contrast of the Glasshouse fins, the Hinge House turn and the visibility of the work cue behind a socket. The opening, materials and movement remain subject to in-game review. [Manifest](manifest.json) records dimensions and provenance.

