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

## Claude

*Written before ChatGPT's answer was opened.*

**1. Browser now, Godot later.** Stay in the browser for stage 1. Move to Godot when stage 2 begins, unless the test below says otherwise.

The game runs in turns (30), with painted views and small figures, so it asks little of an engine. What we need now is to change rules quickly. In the browser the director opens one file, and both AIs can run it, look at it and check 192 scenes in two seconds. The player gains a better game sooner.

Godot pays off with stage 2: building freely into new space, light and dust on many layers, one long camera ride through the opening, a proper sound mix, and a normal Windows program.

**2. What is lost or done twice.** The city screens, the expedition screens and the drawing code are written again, about 1,600 lines today. The six stories are data and move over. The rules are about 230 lines today and will grow, so they stay in files without any drawing, with checks that the new version must also pass. Art is made as single parts with fixed anchor points, which both can use.

**3. The smallest test that would prove me wrong.** The same late city with 112,000 people, moving lights and the ride through the opening, once in the browser and once in Godot, on the director's computer. If the browser stutters, or Godot looks clearly better at once, we move before stage 1.

## Director
