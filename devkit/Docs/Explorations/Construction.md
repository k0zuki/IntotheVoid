# Construction · making more city with fewer parts

**Historical studies** — free construction, architecture and city-scale painting were explored in three separate files. The dimensions below belong to these tests. Later production kits may use different grids.

## Workshop

`Weighhouse-Workshop.html` uses the art exported in `Weighhouse-Parts.zip`. Choose The Stair, Bare core and Assemblies. Build one Tenement on each side, stack a Mill over one side and a Hoist on the other. Move a beam or add a new floor. The same layout can be compared at three rendering scales.

The scenes are The Weighhouse, Reedwater and Iron crawler. Each retains independent changes. The five material families are Basalt, Verdigris, Oxide, Limestone, Indigo. Drag to pan, pinch or scroll to zoom, fit to reframe. Move, erase, mirror, paint, undo and redo are editing tools. Save PNG captures the artwork. Layouts persist locally where supported under `weighhouse-workshop-01`.

| Style | Cell | Sprite | Bottom-centre pivot |
| --- | --- | --- | --- |
| Chunky | 12 px | 32 × 32 | 16, 28 |
| Fine pixel | 24 px | 64 × 64 | 32, 56 |
| Ink | 72 px | 192 × 192 | 96, 168 |

The pivot is relative to the frame, which includes transparent margins. Use whole-number zoom and nearest sampling for the pixel versions. The grid origin lies beneath the gate centre. X increases right. Y increases up. The horizontal flip flag mirrors a piece. Negative material indices inherit from the scene.

### Eight parts

| Key | Part | Default size in cells |
| --- | --- | --- |
| `hall` | Arcade | 2 × 2 |
| `deck` | Beam | 2 × 1 |
| `pier` | Pier | 1 × 2 |
| `wheel` | Wheel | 2 × 2 |
| `flue` | Flue | 1 × 2 |
| `lift` | Weight | 1 × 2 |
| `roof` | Canopy | 2 × 1 |
| `truss` | Brace | 1 × 1 |

A compact variant can use one cell. The drawing code also stretches beams and inserts railings only where the top is free. A new room above changes a railing into a floor.

### Six assemblies

Coordinates are local lower-left corners. Each part is listed with its origin and occupied size. Mirroring reverses placement within the recipe and toggles each part’s orientation.

| Recipe | Footprint | Contents |
| --- | --- | --- |
| Tenement | 4 × 4 | Arcade (0, 0) 2 × 2<br>Arcade (2, 0) 2 × 2<br>Arcade (1, 2) 2 × 2<br>Beam (0, 2) 1 × 1<br>Beam (3, 2) 1 × 1 |
| Mill | 4 × 4 | Wheel (0, 0) 3 × 3<br>Pier (3, 0) 1 × 3<br>Beam (0, 3) 4 × 1 |
| Foundry | 3 × 4 | Arcade (0, 0) 3 × 2<br>Flue (0, 2) 1 × 2<br>Flue (1, 2) 1 × 2<br>Beam (2, 2) 1 × 1 |
| Hoist | 4 × 4 | Pier (0, 0) 1 × 3<br>Brace (1, 2) 1 × 1<br>Beam (0, 3) 4 × 1<br>Weight (3, 0) 1 × 3 |
| Belfry | 3 × 5 | Arcade (0, 0) 3 × 2<br>Pier (0, 2) 1 × 2<br>Weight (1, 2) 1 × 2<br>Pier (2, 2) 1 × 2<br>Canopy (0, 4) 3 × 1 |
| Viaduct | 5 × 3 | Pier (0, 0) 1 × 2<br>Pier (4, 0) 1 × 2<br>Beam (0, 2) 5 × 1<br>Brace (1, 1) 1 × 1<br>Brace (3, 1) 1 × 1 mirrored |

### Placement and motion

Every part must be above the ground and clear existing occupied cells. The home scene reserves the central rectangle at (−1, 0) measuring 3 × 10 cells. It also keeps column zero clear all the way up. At least one part of a proposed assembly must touch the ground or an existing structure on an edge. Overhangs and removing supporting blocks are permitted. Physical load, work shifts, upkeep and trips are outside the sandbox.

A parts atlas contains one row of eight frames. A motion atlas has 12 columns and 10 rows. Each 24-frame loop uses the same zero-based ordering across materials. The manifest in the parts kit records timings.

| Frames | Loop | Use |
| --- | --- | --- |
| 0–23 | Winch | Braced flywheel in the citadel |
| 24–47 | Paddlewheel | Reversed drive at the tide line |
| 48–71 | Drive wheel | Rolling chassis in the badlands |
| 72–95 | Counterweight | Reciprocating lift on a chain |
| 96–119 | Arcade | Occupied gallery with breathing light |

## World Kits

`Weighhouse-World-Kits.html` decouples the plan from its material and cultural fittings. The default is seed 752 on the Sunlit strait using the High bridge and Tidebone. The four settings are Sunlit strait, Moon lake, Caldera, Green delta. The three families supply a compatible piece for each of four sockets.

| Family | Supports | Dwellings | Roof fittings | Hanging parts |
| --- | --- | --- | --- | --- |
| Tidebone | Fork | Pod | Fan | Ballast |
| Loom | Spindle | Canopy | Kite | Lanterns |
| Kiln | Piston | Furnace | Cog | Cargo |

- Forks lift the floors above the tide. Turn them over to cradle a lower deck.
- Crossed spars carry woven rooms. Suspended lamps mark the way across.
- Pistons carry the upper works. Geared arms and hanging cargo keep the quay moving.

### Plans and visual continuity

- High bridge leaves a central gap in a nine-column plan. Two support columns reach the same deck height. The generator chooses a bank for a four-storey landmark.
- Market quay starts with nine low columns. A four-storey centre, three-storey secondary focus and smaller neighbours break up the roofline.
- Flotilla partitions the same nine columns across three hulls. Separate lifts and horizontal offsets give each hull its own mass. Larger hulls receive towers and shoulders.
- The layout uses names for each random decision. Column and storey identify a cell. It knows whether its sides are exposed, whether it is on top and which hull it belongs to. Open spaces, booths, homes and roof fittings vary with those facts.
- Gesture rules preserve the joints. Invert supports, mirror dwellings and turn roof fittings through −55°, −26°, 0°, 26° or 55°. A single element can instead cycle through the three families. Per-element overrides are discarded on regeneration.
- Split districts changes upper parts by bridge side, quay band or hull. Supports keep the common family. Lock colors to preserve a palette through family changes. The tour changes sets every five seconds. Undo keeps 70 edits.

| Material palette | Accent |
| --- | --- |
| Coral ivory | Vermilion |
| Kingfisher | Marigold |
| Cinder | Ember |
| Wisteria | Rose |
| Verdigris | Mint |
| Saffron | Cobalt |

## Growth plates

`Weighhouse-Growth.html` contains three painted comparisons with a draggable divider. The surviving UI depicts Vey, crew controls and resource values. The captions are scale cues from the art direction stage. Their values exceed the original six-district game and do not define its balance.

| Stage | Cycle | Vey | Food | Iron | Lore | Visual cues |
| --- | --- | --- | --- | --- | --- | --- |
| First settlement | 1 | 8,000 | 8 | 4 | 1 | Left Glasshouse, right Foundry, central stair joining both decks. |
| Expansion | 125 | 36,000 | 620 | 184 | 73 | Terraced crops, hoists, cranes, a right-side Archive and chimneys. |
| Late game | 482 | 126,400 | 24,860 | 8,420 | 516 | Cascades, heavy lifts, outward gantries, hanging weights, large industrial roofs. |

The painted toolbar suggests Build, Districts, Workforce, Research and Delegation. The actual controls switch stages, compare and enter full screen. Floating fragments survive in this older gate artwork. The later direction removes them and keeps the central gap unobstructed.
