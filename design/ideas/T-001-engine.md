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

**Support keeping Crossings in the browser with JavaScript and Canvas.** Use it for the Red Thread round trip and keep it unless Godot wins the comparison below. Make that comparison before investing in a construction editor or a full set of building art. Construction and the final look stay open.

**What the player gains.** A generated Scout can make the whole trip in the existing offline game, with its journal, saves and return visits. Save the catch, build the Tide Nursery, then betray the waders on a return visit. On the next delivery day the nursery should remain standing with its hoist idle. Today [the food stops](../../game/game.js#L81), but [the city view](../../game/ui.js#L79) never receives the alliance status. Switching engines alone would leave that gap.

**What we keep and risk.** All 27 pieces in the [Godot kit](../../devkit/Source/Grand-Void/regions.json) have matching sheet names and crop rectangles in [Crossings](../../game/city.js#L6-L16). Keep source images and attachment points together. Save the random appearance with the specialist’s identity. Only the tool signals the role. Godot already offers [visual assembly](../../devkit/Source/Grand-Void/Bays.tscn). We could waste time recreating that editor. A later port would also mean rebuilding the interface and gate sequence, migrating saves and checking the stories again. Maintain one campaign.

**What would change my vote.** With approval, try one nursery beside the gate using the same artwork in both versions. Let the player add a floor and move a bridge. At normal zoom, can they select the nursery, trace the route to the stair and see the gap stay clear? Then give the artist a taller roof to fit to both layouts. Count setup and revision time. If Godot is quicker overall and one scene edit works for both layouts while Canvas needs new code per layout, I’d switch before stage 2. If both fail, revisit the parts first.

## Claude

## Director
