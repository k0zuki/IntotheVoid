# J-004 · Portraits for generated Akhu, first sample

> **On hold since 31 December 2026** (decision 26). Do not start.

- **Seat:** GPT 1
- **Why:** decision 23. Each Akhu is put together from body, height, mask, outfit, colour and specialty. The [builder](../../devkit/Play/Akhu-Expeditions.html) can already draw the small figure for every combination, but no large picture. The game shows large portraits, so it needs parts that fit together like the small ones. It replaces J-002, which asked for one fixed person.
- **What:** two figures without a mask and two loose masks, so that Claude can make four different people from them. This tests whether parts work at all before many are drawn.

| File | Shows |
|---|---|
| `slender-stole.png` | Body *Slender*, outfit *Stole* |
| `heavy-mantle.png` | Body *Heavy*, outfit *Mantle* |
| `mask-a-drop.png` | Mask A, long and narrow |
| `mask-c-flare.png` | Mask C, wide, the tips sweep up |

- **Look at first,** in `devkit/`:
  - `Art/05-Akhu/A75-Many-faces-one-Void.png`: figures 01 and 03 for body, clothing and the black gap
  - `Art/05-Akhu/A74-Akhu-Mask-Archive-Twelve-Forms.png`: masks A and C
  - `Art/05-Akhu/A71-Five-Faceless-Guardians-in-Pixel-Art.png` and `A72-Fantasy-mask-and-tool-inventory.png`: how the older set was split into parts. Copy the method, not the clothes: those are closed with clasps across the front
  - `Source/Akhu-F/Expedition-01/`: Ilo and Orra as small figures
- **Format:** transparent PNG.
  - Figures 680 × 850, whole, soles at y = 816, turned as in A71, dark wrapped head without a mask, one hand held out and empty as in A71, so that the existing tools fit into it
  - Masks 400 × 400, turned like the head, both at the scale of the same head
  - The dyed cloth in one middle grey with its full light and shadow, because the game colours it in eight ways. Lining, wraps, boots and the amber edge keep their own colour
- **In `manifest.json`** also give, in pixels: the centre and width of the head and the palm of the open hand for each figure, and the point of each mask that lies on the centre of the head.
- **May change:** `art/source/J-004/`, and `## Result` below
- **Not:** nothing across the black gap, no clasps, buckles or straps, no face, no tools, no other combinations yet.
- **Finished when** both masks sit well on both figures in a quick preview (`preview.png`, four people), all four are told apart at 120 pixels high, and the branch `chatgpt/J-004-portrait-parts` is on GitHub.

## Result

## Answer
