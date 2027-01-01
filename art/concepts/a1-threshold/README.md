# Lif Khuf · A1 at the threshold

The director chose [A1](https://github.com/k0zuki/IntotheVoid/tree/52c3997bd277d1cfcf60d1051247e563962378ad/art/concepts/base-city/a1-old-galleries.png) and asked for stairs that fit the Akhu, more structure at the foot of the gate and a visible route for the opening pulse. This is a concept revision for review.

[Compare the stairs](stair-scale.png) · [Empty street](a1-empty.png) · [First turn](a1-first-street.png) · [Grown city](a1-grown.png)

**Scale.** A single 15 px Akhu from the envoy sheet stands in the same place in the two comparison panels. This is the nominal street height in the city painting. The old bottom riser stood nearly waist high. Finer, closely spaced treads now lead from the street into the slit. The foreground approach narrows near the road and has three flights with two paved landings. The road still crosses between the flights and the gate at y = 647.

**How the gate reads at rest.** Stepped basalt feet settle the two pylons onto the landing. A pair of narrow brass recesses flank the short stair. Each connects to the inlaid street channel on its side. Six dark lock seats and the suspended weights are visible before anything lights up. The centre remains clear.

## Opening study

[Watch the short reference](opening-reference.mp4) · [Compare six cues](pulse-cues.png) · [Read the coordinates](pulse-layout.json)

The study follows the [existing crossing](https://github.com/k0zuki/IntotheVoid/blob/4c6f2dffb20411a68cf739ae24647f8ec1355dba/game/crossing.js) through the first 9.75 seconds. It keeps the original shutter travel, counterweight timing, locking sequence, light in the slit, impact and dust. It changes how the artwork receives that motion.

- The two plumb weights drop 102 px. Their rest positions sit 23 px higher than in A1 to keep the tips on screen at the brake.
- A pulse comes in from both ends of the street, meets at the landing at 2.46 s and runs up the short stair. It picks out the recessed brass and then releases the three pairs of locks from the bottom up.
- The echo traces one broad vault under each wing. A1 has two vaults in total. The older bridge drew four small half-circles.
- At 5.85 s the stone shutters meet. The seam starts to open at 6.96 s. Each shutter retracts 19.2 px to its original stop. The full opening is 38.4 px at 9.45 s. The outer pylons stay fixed.

## Layer order and handoff

The artwork uses 1672 × 941 coordinates. Place [base.png](base.png) and then [inlays.png](inlays.png) at the origin. Place the [west](weight-west.png) and [east](weight-east.png) weights and the two pairs of cables according to the layout file. The base has clear weight wells. Add the district sprites on the street. The flattened views already contain the weights and inlays.

The short stair face must remain in front of the shutters. The current crossing draws ten oversized courses over this area and masks the feet using the original street. A straight backdrop swap would cover the new treads and leave the old vault light in mid-air. For integration, use the new tread edge positions, the two vault paths and the A1 weight origins in the layout. Keep the existing slit geometry and pylon motion cues.

The static views and opening study were reviewed at city scale and with a close view of the landing. The camera dive from 9.80 s onward still needs its tread projection and close-up artwork checked against this design. The preview has no game integration and changes no game files. The [manifest](manifest.json) records the source plates and generation prompts.
