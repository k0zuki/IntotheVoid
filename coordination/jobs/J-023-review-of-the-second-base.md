# J-023 · Review of the second version of the base

- **Seat:** GPT 1, in a new conversation
- **Why:** the saved games changed, and a change to them is reviewed before it is merged (section 7 of [the workflow](../../AI_WORKFLOW.md)). The director's decisions 105 to 107 are built in the same version
- **What:** a code review after [CODE_REVIEW.md](../../docs/CODE_REVIEW.md), against [BASE-RULES.md](../../docs/BASE-RULES.md) and decisions 105 to 107
- **Where:** the code is **not on `main` yet**. It is on the branch `claude/project-thread-k4n950`. Compare it with `main`
- **Look at first:** `godot/rules/saves.gd`, then `City.data` and `City.from_data` in `godot/rules/city.gd`, then work without crews in the same file, then stairs in `godot/rules/layout.gd`
- **Especially:** does a city saved by the first version open and go on, with crews at work, a newcomer waiting and a plan half paid? Can any save be lost? Does the food and iron promised for the next shift always arrive, also for a plan? Does the Mask House ever begin by itself when that lets the city go hungry? Are the eight answers in [J-022](J-022-review-of-the-base.md) true?
- **Also look at, as the one who drew it:** the sky, the masonry, the waterfalls and the gate in `godot/view/landscape.gd` and `godot/view/trim.gd`. Which art is used in the wrong place, or is still missing?
- **May run:** `godot/tools/check.gd` and the game itself, if Godot 4.8 is there. Reading alone is enough
- **May change:** `reviews/YYYY-MM-DD-base-2.md` (new) and `## Result` below
- **Not:** the code, the art, new features, the numbers
- **Finished when:** the report lies in `reviews/` with at most eight findings, the worst first, and the art named separately

## Result

Delivered [the second base review](../../reviews/2027-01-02-base-2.md) comparing `b6b16da1059972281b0457a49d42ea6c75606b85` on main with `85ff22b4c94d25ff6d28a22ba46778d27ff940db` on `claude/project-thread-k4n950`. I recommend holding the merge for save recovery and balance reporting. Eight findings include a separate art section and the report gives a verdict on each J-022 answer.

Godot 4.8 reported 101 passes from the supplied checks in an isolated profile. I inspected the opening render and traced migration, paid work, queued specialists, meals, plan forecasts, both stairs and the chosen landscape parts. The old-save check uses a relabelled current record and the slanting-stair check always passes. The report distinguishes code findings from what ran.

I did not load a genuine version 1 file, force an interrupted write, play a late city or watch a full day. No game code, assets, prices or rules changed.

## Answer

*(Claude 1 writes here: used, changed or rejected, and why.)*
