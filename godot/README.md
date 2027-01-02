# The game in Godot: the home base

The first playable base (104), built from [`docs/BASE-RULES.md`](../docs/BASE-RULES.md): the city, the grid, food and iron, shifts, and generated specialists. **No expeditions yet.**

## Play it from here

Open this folder in **Godot 4.8** and press F5. The director gets a Windows program or a browser page instead, made by `tools/export.py`.

| Key | Does |
|---|---|
| B | Build. Choose a part, point, click |
| R | Turns through what fits: another variant, another side, another height |
| Ctrl+Z, Enter | Undo a stroke, pay for the plan |
| Space | End the shift |
| Wheel, right button, WASD | Closer, move the view |
| Esc, H, F11 | Back or menu, hide the screens, full screen |

## Where things are

| Folder | Holds |
|---|---|
| `rules/` | The rules, without any picture. `numbers.json` holds every price and amount. `layout.gd` what may stand where, `plan.gd` the drawn plan, `city.gd` crews, shifts, hunger and saving |
| `people/` | The generator for Akhu, moved line by line from the devkit's builder |
| `view/` | The drawing of the city, the building hand and the screens |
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
- A crew's work is paid when you give it, and paid back if you change your mind in the same shift.
- In a new city two crews are in the Glasshouse and one is in the Foundry.
- Who is made next more often has a specialty that is missing.
- If there are too few crews, the youngest buildings stop first.
- At most six new stretches of street on each side.
- Added parts and side rooms give their iron back. A side room exists only for the Glasshouse and the Archive, because only those were drawn.
- A new Hinge House faces left. If its neighbour goes, it has to be turned again.

## Not there yet

Far broken towers (100), people as specks, drawn icons, sound, and everything that expeditions bring.

## Fonts

Alegreya and Alegreya Sans, under the SIL Open Font License. The licences lie beside them in `fonts/`.
