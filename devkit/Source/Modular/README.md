# The Weighhouse • Modular art kit

A construction study for a side-view colony game. The kit has three drawing scales, five materials, eight parts and six editable assemblies. The workshop uses original Canvas 2D drawing routines. The PNG files are transparent exports of those routines for testing in a game engine.

## Try a build

Open the companion HTML file in a browser. Choose **The Stair → Bare core → Assemblies**. Set a Tenement against each side of the Stair and put a Mill above one of them. Try a Hoist on the opposite side. Move an individual beam, swap a material or add a new floor. Use the same build to compare Chunky, Fine pixel and Ink. Drag to pan and pinch or scroll to zoom. The percentage button fits the build.

Only the central Stair is reserved. The scenes are independent. Paint a piece by picking a swatch, then tapping that piece. Paint all changes the whole structure. Browser storage keeps the layout locally when available. Save PNG exports the visible artwork. It does not create an editable save file.

The workshop is an art sandbox. It allows overhangs, arbitrary extensions and removal of supports. It has no structural physics, economy or expedition simulation.

## Use the sprites

The sprites directory has one folder per style. Every material has two transparent PNGs. The same layout applies to all materials. File names use the lowercase material name.

| Folder | One structural cell | Sprite frame | Bottom center pivot in frame |
| --- | --- | --- | --- |
| chunky | 12 px | 32 × 32 px | 16, 28 |
| fine | 24 px | 64 × 64 px | 32, 56 |
| ink | 72 px | 192 × 192 px | 96, 168 |

Use nearest-neighbor sampling and integer scaling for the pixel versions. Try linear sampling for Ink. Every frame includes a transparent margin. The connection grid is smaller than the full frame. In Fine pixel the standard Arcade takes 48 × 48 px on the grid, with its bottom center at pixel (32, 56) of the 64 × 64 frame.

### Parts

Each *-parts.png sheet has eight columns in a single row. The columns in order are Arcade, Beam, Pier, Wheel, Flue, Weight, Canopy and Brace. Sizes and identifiers are in sprites/kit.json.

### Motion

Each *-motion.png sheet has 12 columns and 10 rows. Read left to right with zero-based frame numbers. Play each sequence as a loop. The weight repeats positions on its way back up and the chunky lights use a stepped pulse.

| Frames | Loop | Function |
| --- | --- | --- |
| 0–23 | Winch | Braced flywheel in the citadel |
| 24–47 | Paddlewheel | Reversed drive at the tide line |
| 48–71 | Drive wheel | Rolling chassis in the badlands |
| 72–95 | Counterweight | Reciprocating lift on a chain |
| 96–119 | Arcade | Occupied gallery with breathing light |

The JSON records each loop’s frame rate and duration in seconds. A wheel loop covers one spoke interval. Identical spokes make the loop seamless. Scene-specific effects such as smoke, spray, dust, inhabitants and shadows are drawn separately in the source.

## Recombine the kit

In sprites/kit.json the lower left cell of a block is (x,y). X increases to the right, Y increases up. The example origin lies under the center of the gate. Width and height are in cells. A true f mirrors the piece horizontally. A negative p inherits the scene palette, otherwise p selects a material by zero-based index. Assemblies use a local origin. The three examples use the same coordinates as the workshop.

The PNGs contain the standard footprints. The code also draws variable-width pieces and adapts beams to their neighbors. Use source/model.js for the recipe definitions, source/kit.js for the drawing primitives and source/art.js for the assembly pass. The backdrop and miniature inhabitants are in sky.js and folk.js. For example, a roof beam gains a railing where the top is free. Place another room above it to turn it into a floor.

## Build from source

With Node.js, run `node source/build.cjs` from this folder to produce Weighhouse-Workshop.html. The HTML has no runtime dependencies. To regenerate the sprite sheets, install `@napi-rs/canvas@0.1.100` locally and run `node source/emit.cjs`. That command rewrites the PNGs and manifest under sprites.
