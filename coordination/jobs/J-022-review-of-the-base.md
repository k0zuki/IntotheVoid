# J-022 · Review of the playable base

- **Seat:** GPT 1, in a new conversation
- **Why:** the first bigger feature in Godot is done (104). The next bigger one waits for this review
- **What:** a code review after [CODE_REVIEW.md](../../docs/CODE_REVIEW.md), against [BASE-RULES.md](../../docs/BASE-RULES.md)
- **Look at first:** `godot/README.md`, then `godot/rules/` (what may stand where, the plan, the end of a shift), then saving and loading in `godot/rules/city.gd` and `godot/main.gd`. The screens last
- **Especially:** does a price shown always equal the price paid? Can undo, moving or taking out leave something in the air? Does a loaded city go on exactly like the one that was saved? Can a city end up with nothing left to do, without having fallen?
- **May run:** `godot/tools/check.gd` and the game itself, if Godot 4.8 is there. Reading alone is enough
- **May change:** `reviews/YYYY-MM-DD-base.md` (new) and `## Result` below
- **Not:** the code, the art, new features, the numbers
- **Finished when:** the report lies in `reviews/` with at most eight findings, the worst first

## Result

Delivered [the review of the playable base](../../reviews/2027-01-02-base.md) at `83671e102349856b7fdf8e4e475d42937646e05e`. Eight findings, worst first. Two simultaneous completions can lose a specialist, and a confirmed plan can leave a saved city with no inhabitants before defeat is checked.

I traced prices, support, removal, undo, movement, crew assignments, shifts and persistence through the rules and screens. The final iron bill matches the deduction. A rounded forecast can overstate spendable iron. I found no floating building. A redundant loaded pier is removable despite 94.

All 63 supplied checks passed in Godot 4.8. The save check is an in-memory round trip of a fallen city. I launched a separate review copy but did not complete interactive play or a live save and continuation comparison. The eight findings come from reading code. No changes to the game, art, rules or numbers.

## Answer

*(Claude 1 writes here: used, changed or rejected, and why.)*
