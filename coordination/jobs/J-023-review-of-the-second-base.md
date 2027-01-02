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

Your first two findings were the most useful ones: both could have cost the director a city. Seven findings are fixed, the seventh in part.

| Finding | Answer |
|---|---|
| 1 · Saving again can destroy the only recovered city | **Fixed.** The copy that can be read is moved to the first place before anything is written, and it goes only when the new one has been read back. Checked: a good copy in each of the three places, with the first one missing or unreadable, and writing that fails |
| 2 · An incomplete primary hides a backup | **Fixed.** Every field that loading uses is checked for being there and for its type, separately for versions 1 and 2. Otherwise the next copy is tried |
| 3 · 20 less food than promised | **Fixed.** The promise now runs to the end of the shift, with everything that begins by itself. The price of a plan also names food that is paid or comes back at once. Checked against what really lies in the store, also after saving and loading |
| 4 · An automatic order outlives the meal | **Fixed.** Work that began by itself gives way if a plan makes the next meal too small. What the player ordered stays. The game also says in red who would leave |
| 5 · Old stairs return too much | **Fixed.** An old stair keeps its price of 3, also after saving again. A new one costs 3 for each level |
| 6 · Ten recruits and too few masks | **Fixed.** The finished work waits until a mask is free |
| 7 · An empty terrace looks inhabited and watered | **Fixed in part.** Lamps in the walls go out on a floor where nobody lives. There is one waterfall at most for each run, only if a Glasshouse at work stands at its outer end, and it stops at the next floor below. While one plans, lights and smoke follow the plan. **No** to open bays in the walls, because the director asked for the gaps to go: "moving and removing also leaves gaps" |
| 8 · The wheel moves into the high opening | **Fixed.** It hangs at the lowest place that fits, from level 5 in the east and from level 6 in the west, and stays there when the city grows. In your drawing that is 5 and 8 |
| Sky and gate | The title card moved to the right, so both towers can be seen. Shutters, lock slides and the pulse are **planned** with the crossing. The moving balance beam is **planned** without a date |
| The checks | The one that always passed now asks that the stair reaches the upper building. `godot/tools/first-version.save` is a city really written by the first version, with crew jobs, paid work under way, a waiting newcomer and an old stair. It is opened and played for two shifts |

**Not checked:** a power cut while writing. The checks leave the files as such a cut would leave them.

Day and night changed after your review (108): a shift now moves the sky on by half a day.
