# Into the Void

## Lif Khuf • The Weighhouse

Import the folder containing `project.godot` in Godot 4. Tested with Godot 4.8. The project is an editable art study with three scenes. The original colony simulation is separate.

| Scene | What to try |
|---|---|
| Weighhouse.tscn | Press F5. Keys 1–4 toggle the Glasshouse, Orchard, Foundry and Watch. Keys 5–6 add or hide the Archive and Infirmary. Space toggles all structures. Move each group by its street-level origin. |
| Bays.tscn | Open the scene and press F6. Each bay has a support, one or two floors and a roof. Duplicate a floor and move it and the roof up by 180 px to add a storey. Keep the roof first and the foundation last in the child list for the correct overlap. |
| Hoist.tscn | Open the scene and press F6. The cage travels automatically. Press A to toggle automatic travel and Space to dispatch it from a landing. Adjust travel and dwell times on the Motor node. |

## Artwork

`art/lif-khuf.png` is the painted starting view. `art/foundation.png` is the clear street under the movable districts. The assembled scene deliberately gives each district its own silhouette and placement. The people and smoke in the opening painting are absent from this layout. The centre of the Grand Void stays empty.

Four transparent source sheets supply 27 reusable AtlasTexture resources under `pieces/`. Drag a .tres file onto a Sprite2D texture slot. Other engines can read `regions.json` using [left, top, width, height] in source pixels from the top left. The sheets use individual rectangles, so avoid cutting a uniform grid.

| Sheet | Contents |
|---|---|
| structure.png | Three supports, three occupied floors, three roof treatments. One floor gives 27 assemblies. |
| fittings.png | Wheel, counterweight, lift cage, stair, pedestrian bridge, lift shaft. |
| founding.png | Four original districts and two first expansions. |
| expansion.png | Six proposed buildings for later crossings and visits. |

The full building list and its game effects are in `reference/Buildings.md` and `reference/buildings.json`. These effects describe design intent. The scenes only test assembly and motion.

## Grand Void • Fixed pylons

Open `reference/Crossing.html` in a browser after extracting the kit. Select **Open the Grand Void**. Space pauses or resumes. Left and right step by a quarter second. Hold Shift for steps of 0.05 seconds. F toggles fullscreen on supported browsers.

### Building beside the gate

The outside of each pylon stays anchored. Two stone shutters run inside the opening. The pulses travel along the cut seams and across the bridge. Neither the pulses nor the shutters need extra building clearance. Keep the existing stair, its landing and the open centre clear when adding districts.

The painting measures 1672 by 941 pixels. Its centre line for the gate is at x = 837.5. The inner faces of the fixed pylons are at x = 818.3 and x = 856.7. Each shutter travels 19.2 pixels and retracts flush with the corresponding face. The maximum opening is 38.4 pixels. These are coordinates on the painting, independent of screen size and camera travel.

The crossing runs in Canvas independently of the three Godot scenes. Its animation code lives in `reference/grand-void.js`. Change it and reload the local preview. The preview loads five images from the adjacent art folder.

### Motion cues

At 48 frames per second the export lasts 744 frames. Frame numbers start at zero and show the closest frame to each cue. The sequence is silent.

| Seconds | Frame | Action |
|---|---:|---|
| 0.00 | 0 | Both tips and both ends of the street are visible. |
| 0.50 / 0.66 | 24 / 32 | The left and right weights begin to fall. |
| 1.54 / 1.70 | 74 / 82 | The brakes catch in turn. |
| 2.46 | 118 | Light from both wings meets at the stair. |
| 2.82 | 135 | The first pulse rises. Three pairs of locks release in sequence. |
| 4.09 | 196 | A second pulse travels back down and spreads along the street. |
| 5.20 | 250 | The shutters slide towards each other. |
| 5.85 | 281 | They strike. Grit falls back while dust lifts off the ledges. |
| 6.96 | 334 | The seam begins to open. |
| 7.47 | 359 | Light spills across the stone. The estuary appears. |
| 9.45 | 454 | The shutters reach their stops, restoring the original width. |
| 9.80 | 470 | The camera starts forward. |
| 13.55 | 650 | The sides of the gate clear the frame. |
| 13.90 | 667 | The last paving stones pass below the camera. |
| 15.50 | 744 | End of playback, ready for the first observation. |

### Changing the crossing

- `makeCrossing(context2d, home, threshold, destination, fittings, foundation)` returns a function that paints any time in seconds. Use a 16-by-9 canvas. The four landscape plates use 1672 by 941 source coordinates. Keep the fittings sheet layout intact.
- `aperture(t)` returns the half-width of the opening. Its range is zero to `REST`. Anchor the pylons to `X0 ± REST`. Only the shutters use `X0 ± gap`. In `state(t)`, the camera travels forward by `q` and vertically by `d`.
- The rows of `sockets` set each dust origin's distance from the middle, height on the painting, size, delay and number of puffs. The particles use a fixed seed so that pausing, scrubbing and replaying show the same impact.
- For another world, change the destination image at `src-red-thread` in the preview. Keep the first point of interest close to the middle so it appears in the narrow opening. Change the glints and ripples in `shore()` to match the new terrain.
