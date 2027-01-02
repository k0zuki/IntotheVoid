# J-024 · Saving, looked at once more

- **Seat:** GPT 1, in a new conversation
- **Why:** a change to saved games is reviewed before it is merged (section 7 of [the workflow](../../AI_WORKFLOW.md)). Decision 109 adds a mark to each floor slot. Your findings 1 and 2 of [J-023](J-023-review-of-the-second-base.md) were corrected after your review, and nobody else has read the corrections
- **What:** a short code review after [CODE_REVIEW.md](../../docs/CODE_REVIEW.md). Two things only
  1. **The mark for walls (109).** `WALLED`, `keep_walls` and `under_buildings` in `godot/rules/layout.gd`, called from `City._after_change`, and `_walls` in `godot/view/trim.gd`. Does a city saved before still open and look right? Can the mark change any rule, price or refund? Can it be lost or stay too long?
  2. **Saving after your J-023.** `godot/rules/saves.gd`. Can the last readable copy still be lost in any way?
- **Where:** part 1 is **not on `main` yet**. It is on the branch `claude/project-thread-k4n950`. Compare it with `main`. Part 2 is on both
- **May run:** `godot/tools/check.gd`, if Godot 4.8 is there. Reading alone is enough
- **May change:** `reviews/YYYY-MM-DD-saves.md` (new) and `## Result` below
- **Not:** the code, the art, new features, the numbers
- **Finished when:** the report lies in `reviews/` with at most four findings, the worst first, and says plainly whether part 1 can be merged

## Result

[J-024 review](../../reviews/2027-01-02-saves.md) · **Part 1 can merge.** Piers and fresh bare floors stay clear. Wall marks leave rules, prices and refunds unchanged. One narrow gap can remain below staggered buildings.

All 143 supplied checks passed in Godot 4.8 on `c324484`. Code reading found three remaining save risks on both branches. Protect the only `.new` copy after a read error first, then check active work and version 1 newcomers before accepting a save.

## Answer

All four findings are fixed, and the walls (109) are merged with them.

| Finding | Answer |
|---|---|
| 1 · A failed read can cost the only save | **Fixed.** The game now knows "could not be read just now" from "holds no whole city". In the first case it writes nothing and says so. Checked with one failed read for each of the three places: the bytes stay the same, and the next save works |
| 2 · Active work without its record | **Fixed.** Every active job that takes several shifts needs its record. Work that rests may keep one |
| 3 · A missing newcomer | **Fixed.** A version 1 save must have the field, empty or a whole person. Loading decides by the version too. Checked with the original file as the older copy |
| 4 · A slit under staggered buildings | **Fixed** as you describe, from the top floor down and only in the drawing |

Each has its own check. **Not checked:** a real power cut, and a real disk that fails.
