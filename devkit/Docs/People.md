# The Akhu and the Grand Void

## How to recognize an Akhu

Three choices carry identity at different distances. A distant figure reads by mass, height, negative space and what they carry. A portrait reveals a face whose outline and apertures belong to an individual. Up close, a repaired edge or the way one half of a plate lifts supplies the emotion.

**Bodies.** Keep one humanoid base. A large Mason can fill an archway. A small Mason can use the same clamp. Build affects stance, sleeve volume, reach and gait. Height changes the armature independently. Do not assign new limbs, wings, tails or locomotion systems according to profession. Reserve the broader anatomical experiments for the people beyond the threshold.

**Masks.** Warm, worn ivory ceramic sits against a dark wrapped head. Preserve quiet areas on the surface. An opening may read as a black slot with a pinpoint of reflected honey. A small repair is enough to tell a story. A mask can be a lifelong possession. Unanswered questions about what is underneath it are useful. A small approachable disc can belong to a dangerous negotiator. Let an intimidating silhouette carry the most careful hands in the party.

**Clothing.** Build an outfit from weighty layers with their own cut, seams and underside. The edges stand apart down the front, framing an uninterrupted, improbably black void. A little amber light on the inner lips makes it visible at sprite scale. It can taper, step or bow. Preserve the gap when the figure lifts an object. Move closures off its centre. Avoid filling it with armor, a belt buckle, stars or a luminous zipper. The wrapped torso is still covered.

**Objects.** Look for what each instrument holds apart, draws together or keeps in suspension. A hand touching a plate, the stance required to carry a clamp and the lag of a hanging weight should reveal function. Favor tools that could have grown from Akhu practice. Remove familiar occupation badges and obvious Earth uniforms.

## How the plates changed

- **A48–A49.** The Vey study tried the Veiled, Plumb, Yoke and Fold as markedly different anatomies. The archive scene remains a reference for individuality, inherited objects, interiors and the row of hanging faces. The four body plans have been retired for the home people.
- **A63–A64.** The playable preview and first delegates explored more recognizable dress. Keep their narrative functions. Later art moved away from earthly tools and costume shorthand.
- **A65–A67.** Strata and tension-bound forms explored layered material and openings. The split-mask study let different edges move. These are exploratory shapes, particularly useful for material research.
- **A68–A70.** Plate D restores substantial outfits. The facial acting study shows Kes, Orra and Ven at two moments each. Plate E gives each delegate a tool and a purposeful pose. This remains the close-up reference for tool handling.
- **A71–A73.** The garment sheet, equipment sheet and open terrace are production inputs for the earlier portrait workflow. Their alpha and source coordinates matter.
- **A74–A76.** The archive returns as twelve face studies A–L. Plate F follows six people from head to ground. The final paired expedition illustration compares different people doing the same work. Use the actual 64 × 64 sheets to judge native pixels. The illustrated comparison is art direction.

## Tools and work

| First example | Work | Instrument | What it does in the fiction | What it contributes in Crossings |
| --- | --- | --- | --- | --- |
| Ilo | Reader | Echo panes | Align layers of a strange sound or signal until a pattern appears | Interprets behavior, timing, language and custom. Opens Reader choices. |
| Kes | Scout | Drift weights | Suspended bodies reveal changes in the pull of the Void | Traces paths, follows animals and reads a current. Adds one force. |
| Orra | Mason | Seam clamp | The opposed jaws bring fractured material back into register | Repairs unfamiliar structures and works out how moving parts fit. |
| Ven | Medic | Living veil | A pliable membrane makes a dressing that responds to tissue | Recognizes toxins and injuries, with contextual treatment choices. Passive party-wide protection comes from the Infirmary. |
| Siv | Envoy | Paired chimes | Proposal for exchanging timed signals with people who do not use speech | Implemented as a sprite and held instrument. No corresponding character, choices or bonus in the campaign. |
| Tal | Warden | Anchor fins | Several descending masses steady a passage long enough for a group to return | Adds two force. Some branches use the Warden to read a line of fire or offer terms. |

The five names are the original campaign cast. Siv is the first example in the proposed sixth slot. These examples do not assign hereditary professions to shapes. The day and dusk lineups are comparable because the implements stay in the same order.

## The archive at native resolution

| ID | Name in the roster | Primary read |
| --- | --- | --- |
| A | Drop | A thin, very long taper with a mended crown |
| B | Fourfold | Four small dark openings in a blunt rounded face |
| C | Flare | One swept plate with tips that rise away from the head |
| D | Sixfold | A quiet oval with three pairs of narrow apertures |
| E | Arch | A broad downward span enclosing a small recessed face |
| F | Crest | A long rearward sweep, clear even in profile |
| G | Disc | The two small features sit on a diagonal across the round surface |
| H | Pendants | Two unequal long blades with a slim dark divide |
| I | Span | An extremely wide horizontal brow with a row of openings |
| J | Notch | A rounded asymmetric plate with a deep bite out of one side |
| K | Strata | Three oblique ceramic layers with dark air between them |
| L | Fork | A deep open U at the crown and a pointed lower edge |
| M | Petals | Two unequal upright leaves around a central gap. Added from the sixth full-body study. |

Letters here identify individual masks. Plate E and plate F are whole art sheets. A mask labelled E or F has a different meaning. The six main figures of plate F use A, C, E, D, F and M in order.

## Two generators, two data models

| Part | Portrait generator, plate E | Expedition sprites, plate F |
| --- | --- | --- |
| Body | Five builds with height coupled to shape | Slender, wiry, heavy, rounded, broad, lithe |
| Height | Included in build | Five settings from very short to very tall. Rig heights are 45, 48, 51, 54 and 55 native units before motion, cowl and mask. |
| Face | Tapered, offset, amber mend, rounded, keystone | Thirteen masks A–M |
| Dress | Five cuts named after specialties | Stole, ridges, mantle, double fold, cascade, pleats |
| Color | Original, ink, cinder, ochre, lichen, plum | Slate, cinder, ochre, lichen, plum, verdigris, saffron, oxblood |
| Acting | Resting, open, closed | Sprite walk and breath. No independent selection of expression. |
| Tool | Five tools or empty hands, a Citizen | Six jobs, one tool per slot |
| Controls | Choose individual pieces, lock for shuffle, name, save, compare five, import a character, export portrait and animation | Keep individuals in the lower row, reroll the rest, compare to the founding group, undo or redo a roll, export both rows |
| Output | Transparent 680 × 850 illustration, frame and sheet, JSON, SpriteFrames | Transparent strips, SpriteFrames and numeric and readable party data. No regenerated full-size portraits. |

The portrait generator offers 13,500 parameter combinations including mood, dye and empty hands. A plate F figure has 6 × 5 × 13 × 6 × 8 = 18,720 appearance combinations before equipment, or 112,320 with six different jobs. These are counts of settings. Two tiny characters can still read alike at a distance.

### How the expedition draw works

The code lives in [party.js](../Source/Akhu-F/source/party.js). A seeded function takes the previous six and a set of held column positions. Held individuals keep all their data. Each new name comes from a pool excluding the previous names. For each of five visual fields, a free column cannot repeat its previous value. The draw favors less common values in the group. A mask already in use is excluded outright. Colors can repeat. The six positions each retain their assigned job.

Read a member's tool index before interpreting the role. The internal order is Reader, Scout, Mason, Medic, Warden, Envoy. The displayed columns use indices 0, 1, 2, 3, 5, 4. In the older portrait files a tool value of 5 means empty hands. Passing old numeric appearance data directly to the new renderer would change both the role and the face.

The two demonstration rows are art-directed examples. The next crew can be reproduced by passing the second row to the roll function with an empty lock set and seed 2745. The first six retain familiar names, the second run uses Neli, Ulo, Keth, Oru, Tevu and Aru, and the third uses Akur, Iku, Asha, Tuu, Iro and Oti. See the [complete party manifest](../Source/Akhu-F/parties.json) for all 18 combinations.

### Drawing and exporting

A native figure starts as joints and an animated pose. Draw the far arm, rear cloth and legs, then the main garment. The cowl and ivory face sit above the shoulders. Draw the tool, near arm and near shoulder fold. Keep a single dark contour. The masks use hand-placed color cells. Height and lean adjust the tool's position so a high object clears the face. The paired chimes hang at different lengths. The preview scrolls the near paving faster than the horizon.

Each PNG is 512 × 128. Eight 64 × 64 cells across the first row form idle at 4 fps. The second row is walk at 10 fps. The baseline is y = 60. The sprite faces right. Mirror the character to turn, use nearest filtering and test integer display scales. Start around 42 native pixels per second and tune gait to ground speed. The small samples carry their tools. Operation, hurt, work and crossing actions would require new frames.

For Godot 4, keep each character's `sprites.png` and `Akhu.tres` together in a unique folder. Attach the resource to an AnimatedSprite2D and play `idle` or `walk`. [The older portrait samples](../Source/Akhu-E/samples/project.godot) also include a working gallery. Space or click changes motion. The left and right arrows change direction. The new 18-character package contains reusable resources rather than a standalone colony scene.

## Continuity proposal

Keep identity distinct from assignment and random generation. Give each recruit a stable ID and a frozen appearance record when they first enter the roster. A person may change tools and clothing. Their height, mask silhouette and repairs should survive an expedition. Store injuries, learned signals, contacts, prior decisions and visible repairs against that ID. A saved veteran's gaze can mean something to a returning host.

A good first experiment is the same repaired face being recognized by a wader. Offer an additional observation, with the original risk and alternatives still present. Test how much recognition the player gets from a single gold seam at 1×. A scar may need a corresponding portrait or Journal entry. Permanent death, injury-driven repairs, experience, succession and an inherited mask are proposals. None of these are currently automatic consequences of a wound.
