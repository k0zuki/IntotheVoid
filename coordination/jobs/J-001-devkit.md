# J-001 · The devkit comes to GitHub

- **Seat:** Claude 1
- **Why:** decisions 2 and 21. ChatGPT can only work with what is in the repository.
- **What:**
  - `devkit/` holds the handover as delivered, unchanged and read-only.
  - `game/` holds a working copy of `Source/Crossings`, the live game.
  - A short note in `devkit/` says what was left out, because some links in the devkit's own pages will then lead nowhere.
- **Left out:** the ships (`Art/01-Ships`, `History/Ships`, `Docs/Prehistory.md`, the two ship prototypes in `Source/Supplement`), the two superseded gate versions (`History/Gate`), and the 430 KB combined handover, whose chapters are all in `Docs/`.
- **May change:** `devkit/`, `game/`, `README.md`, the board, the plan
- **Finished when:** every copied file matches the devkit's checksum list, the game built from `game/` is identical to the released one, and no private detail is in any copied text.

## Result

- `devkit/` holds 452 files of the handover, about 325 MB, and one added note, [LEFT-OUT.md](../../devkit/LEFT-OUT.md). `game/` is a copy of its `Source/Crossings`.
- **Checked:** all 452 files that `Inventory/SHA256SUMS` lists and this copy keeps match it, also after a fresh checkout. The game built from `game/` is identical to the released page. The texts were searched for names, addresses, keys and paths from a computer; nothing was found.
- **Not checked:** the pictures and films were not looked at one by one for private details. Nobody has played the game from this copy.

## Answer
