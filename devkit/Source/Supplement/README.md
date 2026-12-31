# Into the Void · Additional production sources

This folder preserves editable prototype modules, art dependencies and rendering tools that previously lived outside the published project kits. Start with the packaged playables if you only want to explore the game. Use these files to recover a system, inspect an earlier design or build a new variant.

## Rebuild eight standalone prototypes

From this directory, run the following with a current Python 3 interpreter. The default destination is a local `Rebuilt` directory. Each build prints `ORIGINAL` when its bytes match the corresponding release or `CHANGED` when they differ.

```sh
python3 rebuild.py
```

By default, the builder searches the handover’s `Art` directory recursively for original PNGs by file content. To use a separate collection of the art, give the output directory followed by the location of the original PNGs.

```sh
python3 rebuild.py ./Rebuilt /path/to/Art
```

The Python scripts use the standard library. The central builder supplies each local build script with paths and artwork, so run the central builder instead of running the individual scripts. It overwrites matching files in the chosen destination. The source modules retain the original logic. Paths and file encoding were adapted for a portable handover. The Growth template comes from the released version, including its final captions. All eight HTML files were rebuilt and matched the original releases byte for byte during packaging.

| Directory | Rebuilt page | Useful starting point |
| --- | --- | --- |
| `sill` | `Weighhouse.html` | The first illustrated campaign. Read `people.js`, `wilds.js` and `wonders.js` for early narratives, then `game.js` and `home.js` for city rules. |
| `atlas` | `Tideways.html` | `rules.js`, `raft.js` and `net.js` capture the settlement study. |
| `turn` | `Weighhouse-World-Kits.html` | Family-specific drawing routines, part rotations, palettes and layouts. `folk.js` is shared with the workshop source and is retained here as a local build dependency. |
| `soma` | `Weighhouse-Field-Guide.html` | `traits.js` maps anatomy to architecture. `gait.js` and `drawing.js` show locomotion and settlement rendering. |
| `landing` | `Weighhouse-Landfall.html` | `narrative.js` owns the choices. `architecture.js`, `facades.js`, `features.js` and `scene.js` develop the approach to a world. This build imports earlier modules from `turn` and `soma`. |
| `weighsteps` | `Weighhouse-Growth.html` | Three stages of growth and their original captions. |
| `nave` | `Nave.html` | The early spacecraft branch. `alt.js` and `tiles.js` cover hull and sector design. |
| `ink` | `Nave-Ink.html` | The refined shader and district rendering. This step consumes the freshly rebuilt Nave page. |

### How the story evolved

Run `node sill/storydev/build.cjs` to recreate the Crossings story file in `sill/storydev/story.js`. This reconstructs the transition from the early `sill` world scripts to the later arrival and memory system. The original assembly script stopped before the final edits. The handover captures the remaining editorial changes in `final-revisions.json`, including Warden interventions and revisions to the nursery encounter. The script checks the earlier lines before applying the changes. If you have altered those lines, review the indicated revision. The rebuilt story matched the released Crossings `story.js` byte for byte. For new story development, edit the released Crossings source directly.

## Art inventory

[Embedded-art.csv](Embedded-art.csv) maps all 62 inline raster references across the 16 original HTML deliverables to 41 unique files. The 24 distinct PNGs all match full original artworks. Find each named source in the main art catalogue by its original filename or SHA-256. The 17 distinct WebP images all match members of the distributed Crossings and Akhu source kits. Repeated occurrences are intentional. The CSV lists the archive and member when available. `bindings.json` contains the hashes for the eight rebuilds only.

[Renders](Renders/) contains 22 native PNGs from programmatic drawing passes. These are development studies of the earlier art direction. No browser controls or screenshot overlays are included.

| Directory | Images | Content |
| --- | ---: | --- |
| `Renders/City` | 2 | City assembly on the bare foundation before and after the Archive and Infirmary. |
| `Renders/Workshop` | 9 | The Weighhouse, Reedwater and Iron crawler at three native widths. |
| `Renders/World-Kits` | 3 | Tidebone high bridge, Loom market quay and Kiln flotilla. |
| `Renders/Field-Guide` | 4 | Four species and their settlements in the early medieval preset. |
| `Renders/Landfall` | 4 | Four early medieval approach scenes from the settlement generator. |

The art archive and primary source kits already include the native artwork, model files, masks, scenery, motion sheets and packaged releases. Temporary test captures, synthetic test loadouts, scratch iterations, video segments, dependency folders and import caches are excluded. The city renders and illustrated story studies are visual references. Current play rules come from Crossings.

## Reusing the production scripts

Use a **working copy** for these optional tools. Some write replacement scenes, atlases, intermediate files or films. They are historical production helpers. Only the eight HTML builds and the story reconstruction above were verified by byte comparison during this collection.

- **City assembly.** Place a working copy of the fixed Godot project at `City/Into-the-Void`, with `project.godot` at that level. In `City`, run `node atlas.cjs` to compute atlas regions and texture resources from the plates. Then run `node base.cjs` to compose the earlier street layout and its two renders. These scripts require `pngjs` and `@napi-rs/canvas`. The placement records are in `street.json`. The original building descriptions are in `catalogue-data.json`. Run `node catalogue/build.cjs` to make the earlier visual catalogue.
- **Fixed opening.** Copy the files in `Motion/Fixed` beside `grand-void.js` in the fixed project's `reference` folder. This expects its sibling `art` directory. In `reference`, run `node render.cjs 0 6 12` to render three stills. The full render runs through `bash export.sh 0 1 2 3 4`, followed by `bash finish.sh`. This uses Node.js, `@napi-rs/canvas` and FFmpeg.
- **Crossings tour.** The scripts in `Motion/Crossings` expect a local `demo.html` copy of the Crossings release, its source in `src` and the fixed-opening film alongside. They use Playwright with its Chromium runtime, `@napi-rs/canvas` and FFmpeg. The scripted captures separate city play, passage, destination and closing frames. `tour.sh` combines the segments.
- **Akhu films.** Place `Motion/Akhu-E/animation.cjs` in the original portrait studio root beside `samples` and `lineups`. It emits 1920 × 976 RGBA frames at 20 fps to standard output. Place the files from `Motion/Akhu-F` beside the six-role generator’s `sprites.js` and run `bash movie.sh`. Both versions use Node.js and `@napi-rs/canvas`. The movie script also uses FFmpeg.
- **Akhu tests.** Copy `Tests/Akhu-F` to a `tests` folder immediately inside the source folder containing `sprites.js`. Run `node tests/parties.cjs`, `node tests/check.cjs`, `node tests/retest.cjs --real` and `node tests/spots.cjs` from that source folder to exercise rolls, frame bounds, tool clearance and visual samples. The last test uses `@napi-rs/canvas`.
