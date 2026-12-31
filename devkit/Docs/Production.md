# Art direction and development plan

## What the camera must communicate

Use fine pixel art as the dominant language with the stronger shadow shapes and selective outlines from the ink study. The creative choice was the first and third city approaches blended toward the first. The chunky version remains useful for testing distant silhouettes. Deliberate clusters of light should survive reduction. Keep large planes calm enough to read a route through them.

The original references each answer a narrower question. The recent Dune films informed material weight and negative space. The Chronicles of Riddick informed monumental silhouettes. Warhammer 40,000 informed the social scale of entire communities serving one function. Dome Keeper informed economical side views. Borderlands and Deadlock informed the economy of drawn edges and grouped shadow. An early Team Fortress 2 muzzle flash suggested that light could be drawn as a solid changing shape. Carry that last idea into the moving seams of the Grand Void. All are visual references. The project's own plates and exports are the working assets.

| Distance | Read first | Approach |
| --- | --- | --- |
| Whole city | The uninterrupted slot, two connected wings, inhabited area, weight and the next possible extension | Large static masses, layered haze, coherent windows, a few animated lift paths. Group traffic into light and movement. |
| District | Its function, accessible landing, supports and staffed state | Painted bays with interchangeable floors, silhouette-defining roof and one meaningful activity. Show an idle machine slowing as a shift leaves. |
| Street or encounter | The person or object whose behavior matters | Bespoke illustration with restrained layered motion, a readable hand or implement and native character sprites where they fit. Never depend on seeing every resident. |

**Home.** Use dark mineral stone and worked metal, the warmth of inhabited windows, muted ceramic, oxidized fittings and dusty sidelight. Preserve near-black in the opening and along clothing seams. Put the warmest accent where work or contact is happening. Keep small human-scale references at landings and stairs to make the opposite wall immense.

**Away.** Keep the same shadow logic, edge treatment, camera discipline and small scale cues. Change the local support system, dominant material, hue relationships, atmospheric depth, growth habit and movement. The style can survive a vivid foreign palette. The natural horizon and local architecture should explain one another.

**Interface.** At home, reserve space for population, cycle, stocks, staffing, predicted balance and the action that advances time. Show the marginal cost of a new level or departure before acceptance. Keep the stairs and gap visible. Away, give the image the first read, followed by short observations, delegation options and consequences. Distinguish an unavailable action from an unknown consequence. Use text and shape as well as color for warnings. At small widths let detail panels move out of the picture.

## Keep the kit coherent

Create structural pieces with known footprints, anchor points, load direction, traversable edges, allowed rotations, reflection rules, palette regions, attachment points, occlusion order and optional animation. Keep a shadow separate where a neighboring module changes it. Rotate a modular plan freely where legal. For asymmetric lighting, letters, gravity-bound objects or directional wind, supply a purpose-drawn facing. A reversed highlight is immediately visible on a long terrace.

Build a bay from a foundation, floor group, cap and fittings. Join bays into a district and place a landing, support and route back to the Stair. Use an occasional whole authored facade to break repetition. Preserve the authored silhouette of the early street while allowing the player to create more buildable space beyond it. Free construction and path validation are still separate development work.

For a new world, start with one set of interchangeable supports, rooms, roofs and hanging parts, then define a grammar for each settlement type. Port, lagoon and storm flotilla should differ in spatial organization even when using identical parts. Apply limited palettes to material groups. Lamps and steam can run on offset loops. A signal, changing tide or failing lock needs its own timed, readable movement.

## Engine and assets

The practical production proposal is a layered 2.5D project in Godot. Keep the working browser builds as references for rules and pacing. Use painted foregrounds and depth layers for the city and landing views, orthographic renders of modular 3D pieces for repeated geometry, native sprites for people, and live lighting, dust and camera travel where motion earns its cost. Hand-author contact vignettes. A plate can establish the standard of finish without already being a separated asset.

| Route considered | Strength | Cost or limitation |
| --- | --- | --- |
| Painted scenes with limited animation | Fastest way to preserve the quality of a specific vista | Hard to rearrange, relight or reveal unseen geometry |
| Pure tile and sprite workflow | Direct placement and a predictable pixel grid | Many hand-drawn variants and transitions for complex scales |
| Pre-rendered modules with 2D assembly | Repeatable perspective, silhouettes and baked light | Requires controlled anchors, consistent camera and export discipline |
| Fully real-time 3D | Continuous camera motion and physical lighting | Higher modeling, shader, rigging and art integration burden |
| Canvas or WebGL prototypes | Immediate iteration and convenient local distribution | Browser-specific shaders, drawing code and saves need an explicit port or a browser runtime |

The included Godot projects test art assembly and asset reuse. The campaign logic is JavaScript. No single project currently combines the full campaign, pre-rendering pipeline, free placement and expedition generator. WebGL is a renderer. Carry meshes across via GLB, sprites via PNG and frame data, and rules via explicit data contracts or a tested port. Post-processing and game behavior need their own implementation.

## Where to make a change

| Task | File or directory | Check |
| --- | --- | --- |
| Balance a cycle, departure, availability or injury | [game.js](../Source/Crossings/game.js) | Run all three campaign tests. Compare before and after city totals. |
| Change a destination, clue, check or outcome | [story.js](../Source/Crossings/story.js) | Walk the route, return, then regenerate the encounter reference using the instructions in the campaign manual. |
| Adjust city art or field presentation | [city.js](../Source/Crossings/city.js), [field.js](../Source/Crossings/field.js), [ui.js](../Source/Crossings/ui.js) | Check four city examples, long labels and a narrow display. |
| Change the crossing | [Standalone motion](../Source/Grand-Void/reference/grand-void.js) and [campaign motion](../Source/Crossings/crossing.js) | Compare both versions. One file does not automatically update the other. |
| Cut a new building | [Godot kit](../Source/Grand-Void/README.md) | Check the region, transparent margins, baseline, stair clearance and draw order. |
| Change a recruit or role | [Field kit source](../Source/Akhu-F/source/) | Check hands, masks, gait, gap and tool occlusion in idle and walk. Check the campaign separately for new roles. |

## A first integration milestone

This is a recommended next step. It is intentionally limited to one continuous trip.

1. Start a new city of 8,000. Build one new supported bay on either wing and connect it to the stair. Preview the balance cost. Save and reload with the exact same district and route.
2. Give the original five named delegates stable appearances from the newer system. Keep the two-place choice and first-wound order. Track injury without rerolling identity. Evaluate the Envoy afterward with an authored nonverbal choice.
3. Play the full wide pulse, shutter contact, dust and dive with buildings immediately beside both pylons. Compare the entire sequence with the fixed-width film. Retain the option to skip or shorten a repeat trip.
4. Play Red Thread twice. Build the earned nursery, save, return and test how changed access affects its supply. Confirm that home, picture, Journal, injury and subsequent visit all agree.
5. Only after the authored case works, substitute one seeded variation with a known answer, observable clues and two distinct legitimate interventions. Verify that changing cosmetic dressing cannot change its answer.

**Still open.** Decide whether any fixed space beyond the landing is sacred, how far the skyline can grow, what failure means after a prolonged shortage, whether campaigns end, when veterans retire, how fresh recruits enter a named cast, which world events persist without a visit and how much information the player has before committing. Sound remains a future pass. Aim for monumental mass, delayed engagement, pressure, stone contact, grit coming free and a sudden change in acoustic space. The reference films are silent.
