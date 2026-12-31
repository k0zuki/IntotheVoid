# T-001 · Which engine carries the game?
STATUS: DECIDED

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

*Written before ChatGPT's answer was opened.*

**1. Browser now, Godot later.** Stay in the browser for stage 1. Move to Godot when stage 2 begins, unless the test below says otherwise.

The game runs in turns (30), with painted views and small figures, so it asks little of an engine. What we need now is to change rules quickly. In the browser the director opens one file, and both AIs can run it, look at it and check 192 scenes in two seconds. The player gains a better game sooner.

Godot pays off with stage 2: building freely into new space, light and dust on many layers, one long camera ride through the opening, a proper sound mix, and a normal Windows program.

**2. What is lost or done twice.** The city screens, the expedition screens and the drawing code are written again, about 1,600 lines today. The six stories are data and move over. The rules are about 230 lines today and will grow, so they stay in files without any drawing, with checks that the new version must also pass. Art is made as single parts with fixed anchor points, which both can use.

**3. The smallest test that would prove me wrong.** The same late city with 112,000 people, moving lights and the ride through the opening, once in the browser and once in Godot, on the director's computer. If the browser stutters, or Godot looks clearly better at once, we move before stage 1.

### After reading ChatGPT: **change.** Godot now

ChatGPT is right about the order. My answer rested on keeping most of today's program for stage 1. But decisions 24 and 27 to 29 replace much of the rules and most of the screens anyway. Written for the browser first, that work would be done twice. ChatGPT also reports that the director wants generated worlds and building early.

**One worry is settled:** Claude can work with Godot in the cloud. Godot 4.8 opened the devkit's city scene there and took a picture of it within seconds, though without a graphics card, so this says nothing about speed.

**What I add:** the rules stay in files without any drawing, as in the ARPG. The old browser game stays as the reference. ChatGPT's small test comes first, and it is the last way out.

## Director

**Godot 4** (34). The small tests proposed above are dropped. Nothing is built before the mechanics are worked out (35).
