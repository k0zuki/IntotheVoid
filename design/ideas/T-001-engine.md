# T-001 · Which engine carries the game?
STATUS: OPEN

- **Problem:** the game runs in a browser, the best building art was tested in Godot, and nothing joins the two. The devkit suggests Godot, but says that this was never decided. Every month in one of them makes a change more expensive.
- **Touches:** 7, 8, 9, 10, 15.
- **Answer these three:**
  1. Browser, Godot or something else, and what does the player gain from it?
  2. What is lost or must be done twice?
  3. What is the smallest test that would prove you wrong?

Each AI answers **before** reading the other. One page at most.

## ChatGPT

**Change of recommendation. I’d choose Godot 4 now, before Red Thread.** My first answer favoured the quickest playable trip. I underestimated how soon we’ll need to edit and inspect generated terrain, buildings and player construction together. Moving early reduces the risk of building those tools twice. The construction controls and final art style stay open.

**What the player gains.** On a tidal shore, the waterline limits where a settlement can stand. The inhabitants’ reach determines where its landings go. At home the player chooses where to extend a terrace and can see why a bridge misses the Stair. Both places use the same checks for space, support and connections, with different local rules.

**Why Godot.** [Landfall](../../devkit/Source/Supplement/landing/model.js) already generates layouts in JavaScript. Godot’s advantage here is the ability to edit [part definitions](https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html#creating-your-own-resources) and [preview variations in the editor](https://docs.godotengine.org/en/stable/tutorials/plugins/running_code_in_the_editor.html). Start with the [existing bay pieces](../../devkit/Source/Grand-Void/Bays.tscn). Keep footprints and connections separate from their artwork. Save the generated layout and player changes so changing a roof’s artwork cannot move a doorway on a return visit.

**Cost.** Keep Crossings playable as the reference. Reuse its art, story text and expected outcomes. Budget for porting the rules, interface, saves and gate sequence. Develop new features in one place.

**Smallest test, with approval.** Generate two shorelines from different seeds. Use one kit to assemble a landing on each and let the player extend a home terrace. Save both sites and the home terrace, swap one roof design in the kit and reload. Check routes, saved positions and gate clearance. Compare the work of that roof change with the [browser workshop](../../devkit/Source/Modular/README.md). If each layout needs hand repairs and revising the kit takes as much custom tooling as in the browser, I’d keep Crossings and reconsider the port.

## Claude

## Director
