# J-017 · The Weighhouse

[Street growth](proof/street.jpg) · [Clouds and light separately](proof/independent.jpg) · [Moving parts with all 12 fittings](proof/insets.gif) · [Placement data](layout.json) · [Art manifest](manifest.json)

These are additional art assets for the [existing kit](../weighhouse-parts/README.md). Treat the PNGs as straight-alpha images and composite normally. The illustrations in proof show possible layouts at different scales. They contain no engine logic.

## Extend either wing

Use world pixels from the top left of the original 1672 × 941 plate. One cell measures 48 px. The street is at y = 647. The gate stays at x = 837.5. The original buildable intervals are [94, 670) and [1006, 1582). West expands towards negative x. For an export of the whole panorama, shift every world x right by 192 times the number of western spans.

| Draw | Rest position | Per new span on that side |
|---|---|---|
| Old vaults | (144, 636) | Fixed |
| West span | First at (−48, 636) | Continue 192 px left |
| East span | First at (1532, 636) | Continue 192 px right |
| West end and weight | (80, 636) and (81, 717) | Both move 192 px left |
| East end and weight | (1532, 636) and (1557, 717) | Both move 192 px right |

The artwork joins under the stone posts. The placement grid starts 50 px outside each join. The first new four-cell site therefore starts at x = −98 in the west or 1582 in the east. Do not shift existing buildings. The service stairs stay on the old vaults. The movable end, hub, channel endpoint, cables and weight travel together. The weight retains its separate vertical drop during a crossing. Use the existing [pulse timings](../weighhouse-parts/threshold/pulse-layout.json) and the anchor data in [layout.json](layout.json). The cable is drawn at four times display size. The street pieces and scenery use display pixels.

## Light and weather

1. Start with **light/sky.png** at (0, 0). It includes the dim slit and both fixed pylons. Draw **sky-glow.png** at the same origin with the desired fraction of Purpose light. These plates replace the old fixed background and gate painting for this view. Leave the shutters and moving locks independent.
2. Place the old vaults, new spans, end pieces, cables and weights. Use one **street/channel.png** per extension to carry the street line from the old inlay to the new end.
3. Draw **clouds/bank.png** in front of the vaults. For low Danger use y = 757. At the high end use y = 643. The top four rows are clear. The first crest touches 647. Round the translation to whole pixels and clip to y ≥ 647 to guard against texture filtering. Its movement is independent of the glow.
4. Draw **light/stair.png** at (516, 574), followed by **stair-glow.png** at the same position. Use the same light fraction as the sky. This keeps the approach and short stair in front of the weather and shutter faces. Add the existing inlays and crossing details. Draw buildings above the weather. Keep their lighting on the building controls.
5. For a wider view, the extra horizons meet the original sky at x = 0 and 1672. Move the matching outer cloud strips vertically with the centre. Crop each outer strip from the inner edge. Each covers three extensions. Beyond three, alternate mirrored and normal copies of that strip from the outer edge. Never repeat the entire central plate.

## Inset rooms

Look up the host and the desired upgrade in **layout.json**. Both files occupy a 384 × 192 canvas. Snap its top left to the host's unchanged **socketPx** in source pixels. Scale together with the host at 4 source pixels per display pixel. Draw the fitted shell, then its light while lit. Draw the current moving part at its existing anchor. Both the shell and the light stay outside every pixel of the motion box. The two small teaching bays on Archive C are a single Academy.

Use these pairs when the part is inside. For a side room, keep the earlier standalone [attachments](../weighhouse-parts/additions). Moving the upgrade out restores the original host by removing the inset pair. The animation proof runs all six host designs at a shared demonstration speed. In play keep the individual timing in the [original catalog](../weighhouse-parts/catalog.json).

## Checks and limits

- Rendered the original wings, one-sided and unequal extensions, and three spans on both sides. The span's opposing edges agree on every row. The original street core stays fixed. The same city at both cloud extremes has identical pixels above the walking line.
- Tested each of the 12 fitted combinations against all 16 poses in both lit and unlit states. The 384 motion-box comparisons were pixel-identical to the same render path with empty inset layers. All inserted pixels remain within their host silhouettes.
- The mappings from Danger and Purpose to these visual endpoints are proposals. The proof uses local art composites. Engine import, camera travel, pulse timing on longer streets and the readability of the small bay in Glasshouse B at distant zoom still need review in play.

