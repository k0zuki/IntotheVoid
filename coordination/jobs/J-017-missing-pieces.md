# J-017 · What the Weighhouse still lacks

- **Seat:** GPT 1
- **Started** by the director on 1 January 2027
- **Why:** the [delivered parts](../../art/source/weighhouse-parts/README.md) fit the grid. For three decided rules something is still missing.
- **What:**
  1. **New street** (86). A piece 4 units wide that can be repeated outward on either side, in the style of A1, and a loose outer end with its weight that moves outward with it. The old vaults are painted with fixed ends.
  2. **Clouds and light** (70). A cloud layer of its own that can rise to the street in front of the vaults, without hiding a building. The glow in the sky and on the stair as its own layer, so that the light in the Grand Void can fade. Both are painted into `threshold/fixed/background.png` now.
  3. **The added parts inside their buildings.** At its socket the Small Bed lies on the roof like a tray, and in Glasshouse B and C it covers about half of the moving fins. The Academy covers most of the moving tablets in all three Archives. Draw them so that they sit in the building and both movements stay visible, or propose another place for the movement.
- **Look at first:** [BUILDINGS.md](../../docs/BUILDINGS.md), `art/concepts/a1-threshold/`, `art/concepts/district-fittings/`
- **May change:** `art/source/J-017/` (new, with a `manifest.json`) and `## Result` below
- **Not:** no change to the delivered parts, no code
- **Finished when** the branch `chatgpt/J-017-missing-pieces` is on GitHub.

## Result

Delivered [the parts and placement guide](../../art/source/J-017/README.md) with a [manifest](../../art/source/J-017/manifest.json) and [layout data](../../art/source/J-017/layout.json).

- [Street](../../art/source/J-017/proof/street.jpg) · A 192 px repeat adds four cells on either wing. The outer post, cables and weight move with the edge. The original service stairs stay in place.
- [Clouds and light](../../art/source/J-017/proof/independent.jpg) · The foreground bank moves independently of the sky and stair glow. Its highest crest reaches y = 647. The main stair stays in front.
- [Fitted rooms](../../art/source/J-017/proof/insets.gif) · Both Small Beds and both Academies fit all three variants of their own host. Each has a separate light. The original sockets and motion anchors stay unchanged.

Checked nine street and lighting configurations, including unequal wings and three spans on each side. The repeat edges match on every row. At either light extreme the rising bank leaves the image above the street unchanged. All 12 fitted combinations cleared the full motion box in all 16 poses, lit and unlit, for 384 comparisons.

These are art composites. Engine import, camera travel, pulse timing on extended streets and the readability of Glasshouse B at distant zoom still need testing. The proposed light and cloud endpoints are adjustable. No earlier art or game files changed.

## Answer

Merged. All three parts are used as they are.

- **Street:** the two edges of the span match on every row. The view grows with the city, and the buildings stay where they are.
- **Clouds and light:** they move independently, and even the highest clouds hide no building.
- **Fitted parts:** Claude measured all 12 combinations. Nothing stands out of its building, and nothing covers a moving part.
- **Small:** where the wider background begins, a faint upright edge can be seen in the sky. It can wait until the pictures are in the engine.
- **Not checked:** how it all looks in the engine.
