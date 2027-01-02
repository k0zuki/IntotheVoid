# The game in Godot: the home base

## Architect comparison branch

Open the project in Godot 4.8 and play the main scene. **Try both builders** opens a temporary city with the Archive selected. The **12 buildings** and **21 buildings** buttons open the project's growth examples. Press **B** there to edit them. Each trial starts with 600 iron and 600 food. Menu lets you restart the same trial or return to the title. Saving is off in trials. New city uses the regular starting economy and separate saves in `IntoTheVoid-Architect`.

**F6** or the button at the top switches between Architect and Classic on the same live city. Classic uses the original building hand, palette and frontage rules from `d9620f5`. Switching keeps drawn pieces, the camera, costs and history. It releases a pending sketch or move. Both modes use the same structure, reachability, prices, simulation and save format. This is a comparison build. No migration of existing saves is required.

### Try the same construction in both modes

1. In Architect, point at the gap between the Glasshouse and Mask House on the left, halfway between levels 3 and 6. Look for an Archive above a four-slot floor with two piers. **R** changes the proposed spacing when there is another arrangement.
2. Click to pin the sketch. This draws nothing yet. Click each highlighted piece or tap **Space** once per piece. The four strokes total 42 iron. **Esc** drops the remaining guide while keeping drawn pieces.
3. Press **3** and point at the disconnected Archive. **R** cycles through legal single links. Click the first lift to bring the total to 54 iron. Previewing a removal also shows buildings that would lose access.
4. Try **Ctrl+Z** and **Ctrl+Y** in Architect. Switch with **F6** to inspect the same plan in Classic. **Enter** pays once. To build it from scratch in Classic, restart the trial there and draw the two piers in columns 4 and 7, a floor at level 3 from 4 through 7, the Archive and a lift at line 4.

Architect offers four groups. **1** selects buildings, **2** structure, **3** connections and **4** changes. Drag a floor across empty space to preview its supports. You can also draw every part by hand. The guide solves one floor at a time. If there are no usable pier heads within three levels, build a supporting level first. Find a link searches for one connecting piece on the selected terrace. Longer paths can be built manually.

The support search is in `rules/terrace.gd`, the links in `rules/links.gd`, the control flow in `view/architect.gd` and the temporary examples in `rules/trial.gd`. The latter follows `art/source/weighhouse-parts/layout/growth.json` with the same ground-floor Workshop substitution as the existing checks. Architect draws stepped edges at occupied frontages. It shares the saved wall history of decision 109 with Classic.

Run both `godot --headless --path godot --script res://tools/check.gd` and `godot --headless --path godot --script res://tools/check_architect.gd` after import.

The first playable base (104), built from [`docs/BASE-RULES.md`](../docs/BASE-RULES.md): the city, the grid, food and iron, shifts, and generated specialists. **No expeditions yet.**

## Play it from here

Open this folder in **Godot 4.8** and press F5. The director gets a Windows program or a browser page instead, made by `tools/export.py`.

| Key | Does |
|---|---|
| B | Build. Choose a part, point, click |
| R | Turns through what fits: another side, another height, or what lies behind the nearest thing |
| Ctrl+Z, Enter | Undo a stroke, pay for the plan |
| Space | End the shift |
| Wheel, right button, WASD | Closer, move the view |
| Esc, H, F11 | Back or menu, hide the screens, full screen |

## Where things are

| Folder | Holds |
|---|---|
| `rules/` | The rules, without any picture. `numbers.json` holds every price and amount. `layout.gd` what may stand where, `plan.gd` the drawn plan, `city.gd` work, shifts and hunger, `saves.gd` the files of saved games |
| `people/` | The generator for Akhu, moved line by line from the devkit's builder |
| `view/` | `city_view.gd` draws what the player builds, `trim.gd` the masonry that grows around it, `landscape.gd` the sky and the hour of the day. `day.json` holds the colours of the eight hours. Then the building hand and the screens |
| `main.gd` | Joins them: mouse, keys, view and saved games |
| `art/` | **Made by a script.** Never change it by hand. The originals are in `art/source/` |
| `tools/` | Makes the art, checks the rules, exports |

Three switches in `rules/numbers.json`, under `only_this_build`, go when expeditions come: the Purpose stands still, all buildings can be built at once, and the Archive, the Workshop and the Academy say that they wait.

## Commands

```sh
godot --headless --path godot --import                      # once after a fresh copy
godot --headless --path godot --script res://tools/check.gd # the rules, a few seconds
python3 godot/tools/make_art.py                             # art/ again from art/source/ (needs Pillow)
node godot/tools/make_masks.cjs                             # the masks again from the devkit
node godot/tools/compare_sprites.cjs <godot>                # 200 Akhu against the devkit's builder
python3 godot/tools/export.py <godot> <output folder>       # Windows program and browser page
```

## Chosen while building, without the director's word

- A pier cannot pass through a floor. It ends under the floor, and the next one begins on top, in the same column.
- A lift may brush the edge of a moving part, by about a sixth of a slot, because the drawn city does.
- Work that costs something is paid when it begins, and paid back if you change your mind in the same shift.
- A Mask House with nothing to do begins by itself. It mends first. Somebody new only comes if a place is free and the next meal is still safe. Whoever stops it by hand lets it rest.
- Who is made next more often has a specialty that is missing.
- With little Purpose the youngest building stands still, and hunger empties the youngest first. Glasshouses come last.
- A Foundry makes 12 iron, and a stair costs 3 for each level ([why](../docs/BASE-RULES.md)).
- One shift is a day, the next one a night (108). Ending a shift lets the sky run on quickly to the next half. Within its half the light goes on by itself, for about two minutes, then it waits. It is only to be seen.
- If the next meal is too small, the game says in red who would leave, before the shift ends and while a plan is drawn.
- Somebody new whom the Mask House began by itself gives way if a plan makes the next meal too small. What the player ordered stays.
- No two people wear the same mask. If all thirteen are taken, the finished work waits until one is free.
- Which masonry, terraces, greenery and wheels appear where. They follow ChatGPT's drawn city of 21 buildings, but the game chooses the places, because every player's city is different. Walls come only with a building on an upper floor, below its slots and down to the street (109). Piers and bare floors stay open. Walls that have appeared stay while their floor stands, and the saved game remembers them. Their lamps go out where nobody lives. They fade while one builds.
- A waterfall runs from a floor on level 4 or higher if a Glasshouse at work stands at its outer end, smoke rises from a Foundry at work with nothing above it, arms with weights stand out from a floor on level 9 or higher.
- At most six new stretches of street on each side.
- Added parts and side rooms give their iron back. A side room exists only for the Glasshouse and the Archive, because only those were drawn.
- A new Hinge House faces left. If its neighbour goes, it has to be turned again.

## Not there yet

People as specks, drawn icons, sound, and everything that expeditions bring.

## Fonts

Alegreya and Alegreya Sans, under the SIL Open Font License. The licences lie beside them in `fonts/`.
