# Last light over the Weighhouse

The director asked for an idle sky over the base, with moving clouds, the ruined towers from B and the colours from C. This is a concept for review. The game is unchanged.

![Founding view with the twin ruins on the west ridge](founding.jpg)

Open [index.html](index.html) locally with the artwork beside it. **B + C · Last light** opens first. A, B and C remain available for comparison. Switch between the bare foundation and 3, 11 or 21 buildings. **Sky only** removes the city at the same crop. **Panorama** reveals the full landscape. Wind changes drift speed. Pause holds the weather while you compare views. The viewer respects reduced motion.

## What to look for

The taller ruin stays visible through the opening just under the small west bridge in the 21-building example. Both towers stand on a single ridge with no lights. The ridge stays still as mist moves across it. The gap between the gate pylons stays empty.

![A glimpse through the west bridge at full build](full.jpg)

## Layer order for a game test

The review canvas is 1672 × 941. Positions below use its upper left corner. Motion is in pixels per second at 1×. These are art test values.

| Pass | Files | Placement and behaviour |
| --- | --- | --- |
| Far landscape | `sky-d.png` | Draw the 2172 × 724 painting at 2424 × 808, origin (−197, −34). Keep the same crop through growth. Towers, rocks and high blue veil share this plate. |
| Upper air | `wind-0.webp` through `wind-3.webp` | Separate transparent wisps. Drift right at 6.1 to 14. Vary opacity gently and wrap individual groups off screen. |
| Haze | `mist.webp`, `current.webp` | Repeat horizontally at y = 275, 322 and 467. Speeds are 8.25, 15.2 and 18.75. Fade the bases of distant features as the mist passes. |
| Distant cloud tops | `cloud-sea.webp` | A violet copy at y = 610 drifts behind the foundation at 10.5. It covers the lower edge of the landscape. |
| Gate and street | `gate-dim.png`, `gate-lit.png`, `arches.webp` | Gate at (678, 0). Purpose controls warm glow and lit exposure. Street at (0, 0). |
| Near cloud bank | `cloud-sea.webp` | In front of the vaults, behind the stair. Drift at 19.7. Danger moves its origin from y = 757 to 643. Clip to y ≥ 647. The wind never changes elevation. |
| Foreground | `stair.png`, `stair-glow.png`, `inlays.png`, `stage-*.webp` | Both stair layers at (516, 574). Scale stair glow with Purpose. Other overlays at (0, 0). |

The city and gate are registration references assembled from earlier art. Building activity, smoke, waterfalls and the opening pulse are held still for this sky study. Keep the existing game parts for those. The cloud tints, phases and speeds are in the viewer for comparison. [Manifest](manifest.json) records dimensions, sources and generation prompts.

