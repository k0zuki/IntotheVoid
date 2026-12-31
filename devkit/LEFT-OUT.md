# What was left out of this copy

This folder is the handover of 31 December 2026 as it was delivered. Only this note was added. Nothing here is changed afterwards; the live game is in [`game/`](../game/).

Left out, so some links on the original pages lead nowhere:

| Missing | Why |
|---|---|
| `Art/01-Ships/`, `History/Ships/`, `Docs/Prehistory.md`, `Source/Supplement/nave/`, `Source/Supplement/ink/` | The ships and their space game belong to a different project |
| `History/Gate/` | Two older versions of the opening. The current one is `Play/Into-the-Void-Fixed.html` |
| `Into-the-Void-Handover.md` | All chapters in one file of 430 KB. The same chapters are in `Docs/` and in the README files under `Source/` |

`Inventory/SHA256SUMS` still lists the missing files, so 84 of its 536 lines cannot be found here. `Inventory/restore.py --verify` and `Source/Supplement/rebuild.py` expect the complete handover.
