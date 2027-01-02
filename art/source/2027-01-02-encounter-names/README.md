# Names beyond the Grand Void

**Handoff to Claude · 2 January 2027**  
The director approved all **1,200 encounter names in 47 lists** and asked how to connect them to procedural species generation and communication. The names are approved. The selection rules below are implementation guidance. This package changes no game code.

[Read the lists](Encounter-names.md) · [Name data](Encounter-names.json) · [Selection rules](Naming-rules.json) · [Offline browser](Encounter-names.html)

Download the HTML file and open it locally to browse, draw samples and save favourites. Its draws show the range of a list. The game has more information and should apply the conditions below.

## What the player sees

A row of shells flashes **white between two blue pulses**. For now the party sees *a row of shells*. Later one shell uses that pattern to introduce itself and the others use it to address that same individual. The Akhu record **White Between**. If the delegation learns to render the pattern in Akhu speech as **Loevi**, the profile can show **Loevi · previously White Between**. The report that first mentioned White Between still points to this contact.

The delegation may never learn a spoken equivalent. **White Between** can remain a complete and valid name for the entire visit.

## When to choose a name

1. **World first.** Resolve occupation, environment, strange property and current conditions before selecting any label. A bare salt flat can be **The Thin Floor**. It needs no local people, language or government. Ruins permit names for surviving traces. An animal can have a field name without a social title.
2. **Species capabilities.** Start with what the species notices, what it can produce and how a signal can travel between bodies. The proposal in [C-004](../../../design/ideas/C-004-new-worlds.md) has each species speak through its sense. The wider [G-001](../../../design/ideas/G-001-alien-worlds.md) model also allows multiple channels and different levels of communication. An ability to hear never by itself establishes speech.
3. **Language community.** For a community that uses personal names, choose one compatible local style and keep its set ID. Choose among compatible styles using the world seed and a stable community ID. A species may contain several communities. Two factions may share a language. Draw personal, people, world and settlement names independently from the corresponding lists of that style. Only draw for entities that exist.
4. **Individual identity.** Decide whether the speaker is an individual body, one mind distributed across bodies, an office holder or a machine. Select a whole entry for the correct identity. An office can change holders. A group can split without its collective speaker becoming several people.
5. **What reaches the delegation.** Resolve the signal and any interference before revealing a label. Track what the locals can perceive of the Akhu separately from what the Akhu can detect of the locals. Learning the name of a settlement does not reveal the name of its inhabitants.
6. **Keep the result.** Save the assigned entry and aliases against the same entity. Preserve names on return, in other worlds’ rumours and in the Archive. Changing weather changes who can hear an introduction. It never renames a contact.

## How a channel affects a name

Follow [C-004 tables 4, 5, 6, 10 and 12](../../../design/ideas/C-004-tables.md) when deciding whether a signal arrives. **Check the identity link as well as the signal.** An alarm, a state change, a greeting or a replay of an old signal can repeat perfectly. Look for an introduction, reliable translation or repeated use to address the same recipient.

| Species notices | Signal list | Evidence the delegation might have | Possible field name | What could give a false reading |
|---|---|---|---|---|
| Light | `light` | A line of red light, always narrow | Thin Red Line | The pattern is hidden or old light stays on the surface |
| Sound | `sound` | Two whistles, in that order, used to identify one caller | Whistle Twice | A wind swallows sound or an old call plays twice |
| Trembling | `vibration` | Three irregular contacts through one shared surface | Three Uneven Beats | A gesture that opens a gate could be a command |
| Smell | `scent` | A distinctive bitter opening to an identifiable trace | Bitter First | Wind interrupts the scent or an old trace lingers |
| Warmth | `heat` | A cool centre repeats within the same warm signal | Cool Centre | A hotter body hides the difference |
| Iron | `iron` | Two distinct pulls on the listening tool | The Double Pull | A tool left behind still attracts attention |

[Naming-rules.json](Naming-rules.json) gives matching cues for **all 72** signal labels and conditions for **all 16** styles. Use the actual observed pattern to filter the names. If several fit, draw once. If none fit, use a plain description such as *the one by the well*. Never generate a colour, a new sense or an event because a name requires it.

### Choosing a local style

- With speech, use the distinctions the speaker can make and the listener can retain. **T'ko** needs a click. **Póru** needs a pitch peak. **Druum** needs sustained low resonance. A quiet voice may still have precise pitch.
- Without speech, use the channel’s own signal name. A local spelling becomes available if the delegation learns a transcription or convention for rendering that pattern. Three discrete contacts might be written **PRT** under `knots`. Repeated pulses with a variation might be rendered **Boro-Buru** under `pairs`. Two coordinated streams could yield **Av·Len** under `braided`. A pulse by itself supplies none of those spellings.
- The channel hints in the rules file are examples. Filter by the distinction the community actually uses. Where the generator lacks that detail, retain what the delegation knows. For a known spoken language the generator can choose a compatible vocal convention once per community. For a silent language with no learned transcription, keep the field name.
- With several channels, retain the form used for the introduction and add any later equivalent as an alias. For gesture or electrical communication with no matching list, use an observed description until there is a known interpretation. Do not equate electricity with iron.
- Keep sound independent of appearance, friendliness, moral standing, danger and skill. A harsh voice can belong to a generous host. Keep politics independent too. A shared opening in a name is insufficient evidence of kinship.

## How to read the files

The JSON catalogue is the source. Find a set by `sets[].id`, then a list by `lists[].kind` and take a complete string from `names`. Display titles repeat across sections. The companion rules use these IDs as keys.

| Rules group | Entries | Selection |
|---|---:|---|
| `local_styles` | 576 | 16 styles, each with 24 personal names, four names for a people, four local world names and four settlements |
| `channels` | 72 | Six ways of communicating with 12 possible signal labels apiece |
| `address` | 96 | Eight conventions for epithets, observations, kin, origins, order, distributed minds, machines and offices |
| `environments` | 216 | Pick the matching habitat, then a world byname, landmark, built site, animal, growth or material that fits |
| `society` | 168 | Two sides, institutions, observances, objects and surviving traces. In `sides`, take the same index from both lists. Match both labels to known facts before using either |
| `properties` | 72 | Match the observed property and behaviour. Choose one of its two names. For example, sound that stays behind can be **Stored voices** |

The signal sets `sound`, `light` and `heat` identify a possible **speaker**. The property sets `echo`, `gleam` and `warmth` label a **world rule**. A recording in an empty place cannot introduce anybody.

## Persistence and collisions

- Keep the world, language community and entity IDs separate from the display text. A useful record includes the chosen style, original form, Akhu field name, any accepted form of address, aliases and what evidence made each form available.
- Use a separate deterministic draw for naming. Resolve requests in stable entity order, take unused entries from the eligible list and save each result. A new list version, a revisit or opening a menu must not reroll an existing name or change the expedition.
- Avoid identical visible names among contacts the player must tell apart. If a compatible list runs out, distinguish known people by an observed feature or a known location. Otherwise use a neutral numbered field label until identified. Never switch an entire community to another language because its pool is exhausted.
- Preserve accents, case, punctuation, spaces and leading zeroes. Do not apply [the Akhu familiar-name rule](https://github.com/k0zuki/IntotheVoid/blob/1d20127201ecc5c829c76c942956c2f306665660/art/source/2027-01-02-akhu-names/README.md) to a visitor. **Piri-Piri** stays **Piri-Piri** unless that speaker supplies another form.
