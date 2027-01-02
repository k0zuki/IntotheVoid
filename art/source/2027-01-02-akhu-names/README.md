# Names of the Akhu of Lif-Khuf

**Approved for implementation · 2 January 2027**  
The director chose these 300 two-part personal names and the formal and informal uses below. Claude can integrate them into the specialist generator and the interface. This delivery contains the names, a visual example and implementation notes. It changes no game code.

[Full name pool](Akhu-names.txt) · [Current generator](../../../godot/people/akhu.gd) · [Current specialist cards](../../../godot/view/screen.gd)

![Ten examples paired with generated Akhu](Akhu-of-Lif-Khuf.png)

## One person, two ways of addressing them

Both parts belong to one personal name. The first part is also the familiar form. The second part carries no assigned family, rank, gender, mask or profession. Draw appearance, tool and name independently. The portraits above are examples only.

| Where | Form | Example |
|---|---|---|
| First introduction, new specialist announcement, individual profile | Formal, both parts | Maeru-Kha is ready. |
| Archive, expedition roster, report, record of a death or a return | Formal, both parts | Maeru-Kha returned with a cracked mask. |
| Compact specialist card, quick selection or familiar dialogue | Informal, first part | Maeru |
| One companion calling to another | Informal, first part | “Maeru, come and see.” |

A report can use a full name in its record and a short name in quoted speech. Keep the capital after the hyphen. **Oruun-Sef** becomes **Oruun**, **Thae-Rukh** becomes **Thae** and **Khevar-Ai** becomes **Khevar**.

## Handoff for Claude

- Use [Akhu-names.txt](Akhu-names.txt) as the source. It holds 300 approved spellings, on one line separated by single spaces, matching the current `NAMES.split(" ")` format. Keep each pair intact. Do not mix the halves or add the previous pool to new draws.
- Draw once when the specialist joins. Store the full name in the existing name field. Derive the familiar form from the text before the first ASCII hyphen when displaying it. Keep identity and game logic independent of the displayed form.
- Preserve established specialists in existing saves. For a legacy name without a hyphen, display the saved spelling in both contexts. A saved **Ilo** stays **Ilo**. While **Ilo** is present, exclude **Ilo-Thesh** from new draws to avoid two cards reading **Ilo**.
- Exclude both full and familiar matches among living specialists. The 300 first parts are distinct. Filter the available choices before the usual random draw so screen updates, reloads and switching forms never consume randomness.
- In the current Godot specialist label font at size 21 the longest measured first part takes 65 pixels and the widest full name takes 109. The 190-pixel card reserves 112 for the portrait, leaving 78 for text. The short form fits beside the portrait. Use the full form on the expanded profile.
- These rules cover the Akhu. A hyphen in a visitor’s name does not automatically make its first part a familiar form.

## What to check in the game

1. A new **Uraen-Mekh** shows **Uraen** on the compact card and **Uraen-Mekh** when selected. The same saved person keeps both forms after loading.
2. An existing single-part name remains unchanged. No two living specialists have the same compact label.
3. Full names remain whole in announcements and records. No extra random draw occurs when opening a card.
