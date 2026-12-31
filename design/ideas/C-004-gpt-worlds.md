# C-004 · Three draws with nobody to meet

[Job J-010](../../coordination/jobs/J-010-break-the-rules.md) · [Rules as drawn](https://github.com/k0zuki/IntotheVoid/blob/c425c5952ac469d172b4d2a870a379b7332e3519/design/ideas/C-004-new-worlds.md) · [Claude’s earlier draws](C-004-three-worlds.md) · [Corrections](#proposed-corrections) · [Twenty fragments](#twenty-fragments)

**The world comes first. Keep that.** Two draws say *nobody*. The third gives us what a people left behind. All three past events affect a source. The species draw gives us a need. It cannot tell us what depends on that source **now**. In B, rule 10 even asks for a second need after the draw specified one side.

## Draw record

I used `Math.random()` to roll 25 times for A, then 25 for B, then 25 for C. I multiplied each result by 420, rounded down and added one. I split that range into equal consecutive blocks in the order printed in [C-004 §1](C-004-new-worlds.md#1-what-is-drawn), using §3 for the verbs. With six values, 1–70 means the first and 351–420 the last. For the second need I removed the first need and used five equal blocks. The numbers below are the original rolls.

I reserved each slot even when unused, so a missing field never shifts the rest. A dash means the slot does not apply. I kept all three worlds and the first result for rule 5, including failures. No party, earlier city history or extra scenery was drawn.

| Slot in draw order | A | B | C |
|---|---|---|---|
| Who is here | 2 · nobody | 73 · nobody | 320 · what a people left behind |
| Place | 175 · cloud shelf | 11 · tidal reach | 166 · cloud shelf |
| What moves | 80 · cold | 254 · wind | 363 · spores |
| Gravity | 36 · light | 270 · like home | 62 · light |
| Air | 324 · harsh | 328 · harsh | 309 · harsh |
| Only here · subject | 343 · shadow | 361 · liquid | 396 · liquid |
| Only here · effect | 86 · arrives late | 350 · turns round from time to time | 21 · stays where it was left |
| Find | 325 · special material | 371 · special material | 382 · special material |
| Trace | 141 · yes | 384 · no | 270 · no |
| Lives on | 355 · nearness of its own kind | 126 · liquid | 93 · liquid |
| Size | 223 · twice an Akhu | 416 · a house | 95 · a hand |
| Body | 125 · plates | 344 · bladder | 78 · shell |
| Moves by | 120 · ceiling hooks | 94 · stilt legs | 402 · a coil |
| Grips with | 111 · pincers | 10 · tendrils | 168 · fingers |
| Notices | 89 · sound | 416 · iron | 26 · light |
| Meets us | 161 · friendly | 234 · wary | 329 · demanding |
| Sacred | 403 · — | 187 · — | 362 · strength |
| Decides | 219 · — | 374 · — | 244 · one |
| Custom | 27 · — | 317 · — | 118 · forbids |
| Verb | 99 · — | 121 · — | 246 · warm |
| Sides | 340 · two | 35 · one | 252 · two |
| Other need | 23 · warmth | 289 · — | 341 · nearness of its own kind |
| What happened | 216 · some went away | 283 · somebody came and took | 14 · it ran low |
| It hit | 115 · source | 117 · source | 98 · source |
| Where now | 24 · close by | 132 · close by | 353 · — |

**Reading the tables.** As in Claude’s empty basin, a species roll can describe a past body. A roll alone puts no body on screen. Only C establishes a former people, so I kept its social draws as historical values. *Close by* never overrides *nobody*. **gap** means a required link is missing. **Off** means the rule’s own condition is false. I followed all eleven in order, even after a gap. All three draw harsh air, so §8 applies its wear to the Akhu in every case. The rules never say that light gravity makes every object light enough for wind to carry. None of the proposed fixes below supplies facts to these tables.

## A · Cloud shelf, delayed shadow

| Rule | What follows | From |
|---|---|---|
| 1 · Source | Nearness requires at least two of the same kind together. **gap** · No pair or distance is given. The shelf leaves proximity unspecified. One guarded thing cannot establish a relationship by itself. | nearness of own kind, nobody, cloud shelf |
| 2 · Break | Some left. The source was affected. **gap** · We do not know which bodies were together, or whether anyone remained within reach. | some went away, source, nearness |
| 3 · Why they cannot | Hooks require overhead support. The shelf gives height and edges. **gap** · No overhead route is specified either way. No repair is defined against which to check grip, clearance or sense. | cloud shelf, ceiling hooks, pincers, twice an Akhu, sound |
| 4 · Too late | Cold returns and stiffens things. The plates are already stiff. The shelf has no liquid to harden. **gap** · No effect on distance or the way home follows. | cold, plates, cloud shelf, nobody |
| 5 · Only here | Shadows lag. **gap** · Nearness, departure and cold have no stated dependence on a shadow. No new deed follows. Rule 5 would redraw. | shadow arrives late, 1, 2, 4 |
| 6 · Price | Rule 6 points to the second side, which needs warmth. **gap** · No stated repair consumes warmth. | two sides, warmth, 3, 5 |
| 7 · Us | Nobody here hears us. The drawn sense could pick up a call, never a face. No meeting or disturbance of a pair follows. | nobody, sound, friendly, Akhu voice, 1 |
| 8 · Trace | A trace exists. **gap** · Neither the last visitor nor a surface beyond that visitor’s reach is fixed. A visible edge alone cannot locate the trace. | yes, nobody, hooks, cloud shelf |
| 9 · Custom | **Off** · No people established. | nobody, some went away |
| 10 · Absent side | The leavers are close by. The rule assigns them warmth and requires one bodily sign. **gap** · Are they the second side or an extra side? No rule assigns a body to that side or a surface to its sign. | went away, close by, two sides, warmth |
| 11 · Deeds | Leaving is guaranteed. Waiting lets time pass. **gap** · Neither the delayed shadow nor the unplaced trace supplies a second distinct, reachable outcome. | §3, 4, 5, 8, special material |

## B · Tidal reach, reversing liquid

| Rule | What follows | From |
|---|---|---|
| 1 · Source | The reach supplies the liquid the drawn species needs. Little ground is firm. | tidal reach, liquid |
| 2 · Break | Somebody took something. The source was affected. **gap** · Neither the object nor the change in supply is specified. The find alone cannot identify what was taken. | somebody came and took, source, 1, special material |
| 3 · Why they cannot | Stilt legs work in liquid. Tendrils are fine and weak. **gap** · No load, required grip, opening or signal is specified. Nothing establishes a first failed ability. | stilt legs, tidal reach, tendrils, house size, iron |
| 4 · Too late | Wind returns. It carries light things and swallows smell and sound. A bladder is light. **gap** · No such body is present. No effect on the supply or exit is given. | wind, bladder, nobody, 1 |
| 5 · Only here | The liquid turns round at intervals. **gap** · The direction, what travels with it and its timing against the wind are undefined. No exclusive deed follows. Rule 5 would redraw. | liquid turns round, tidal reach, 2, wind |
| 6 · Price | **gap** · No repair or competing use follows. The absent side has not been introduced at this step. | one side, 2, 3, 5 |
| 7 · Us | No meeting. The drawn sense could detect an iron tool. A call would be lost on it. Nothing says the Akhu disturb the liquid supply. | nobody, notices iron, wary, §3 iron assumption, 1 |
| 8 · Trace | **Off** · No trace. | trace no |
| 9 · Custom | **Off** · No people established. | nobody, somebody came and took |
| 10 · Absent side | The taker is close by and must leave a bodily sign. **gap** · The rule asks for a second need. Only one side was drawn. The rules never say whether the first body belongs to the taker. The required sign has no specified form. The unused roll 289 cannot retroactively create a side. | took, close by, one side |
| 11 · Deeds | Leave. Calling into wind loses sound. **gap** · No listener, movable load or usable change in the liquid is specified. No distinct second outcome is guaranteed. | §3, wind, nobody, 2, 5 |

## C · Cloud shelf, fixed liquid

| Rule | What follows | From |
|---|---|---|
| 1 · Source | The shelf explicitly has no liquid. Rule 1 therefore requires one guarded source. **gap** · Its form, contents and guard are unspecified. | what a people left behind, cloud shelf, lives on liquid |
| 2 · Break | A source ran low. For the first side that would mean liquid. **gap** · No field says which of the two sides the shortage hit. | ran low, source, liquid, nearness, two sides |
| 3 · Why they cannot | A coil can pass through cracks and cannot cross gaps. **gap** · A shelf edge establishes neither a required crossing nor a repair. There is no target for the fingers, size or sight checks. | coil, edges, fingers, hand size, light, 2 |
| 4 · Too late | Spores return, settle and grow on stationary things. **gap** · The remains have no specified moving or fixed parts. Growth has no defined effect on the shortage or exit. | spores, remains, 2 |
| 5 · Only here | Liquid stays where left. **gap** · The shelf supplies none. Even if the guarded source contains liquid, no rule exposes a movable quantity or says what its fixed position would change. Rule 5 would redraw. | liquid stays, cloud shelf, 1, 2, spores |
| 6 · Price | The other side would pay. **gap** · The affected side is unresolved and no transfer connects liquid with proximity. | two sides, liquid, nearness, 2, 3 |
| 7 · Us | No current observer is given. The past body could detect light alone. Nothing makes the remains react or demand anything. | what a people left behind, light, demanding |
| 8 · Trace | **Off** · No trace. | trace no |
| 9 · Custom | The literal combination is “forbid warming strength.” **gap** · Strength names no warmable target. No link to the shortage or surviving enforcement follows. | forbids, warm, strength, one decides, remains |
| 10 · Absent side | **Off** · Low supply alone establishes neither departure nor taking. | ran low |
| 11 · Deeds | Leave. Standing still gives the spores a surface on an Akhu. **gap** · No downstream effect of growth, access to the source or way to use fixed liquid is given. | §3, spores, 1, 4, 5 |

## Proposed corrections

These are changes for discussion. None was used to complete a draw.

**First, give empty sites their own starting point.** Keep the same environment rules. With living occupants, follow a need. Without them, follow a **present property that can change**. A former body can explain a mark or a limit on reach. By itself it supplies no present need, price, order or response. For what a people left behind, first establish whether anything still works. A bare site needs no invented predecessor.

### What the picture must settle

| Draw | Correction to place and body | What should be readable |
|---|---|---|
| A | Give a shelf separate values for **support above** (none, broken, continuous) and **clearance** (less than, equal to, greater than the body’s hanging length). Compare both with the hooks. | Show the upper surface and the space below it in the same view. A high edge tells us nothing about the underside. Grooves require contact with a surface that keeps marks. |
| B | For a reach, draw **depth relative to the legs** (within reach, beyond reach) and **footing** (firm, yielding). A bladder can drift while free. Stilt legs can brace only where they reach support. Give tendrils separate reach (near, extended) and pull (weak, strong). | Show where the liquid meets the legs and whether the tips touch. Show the scale against an Akhu only if there is evidence of that size. |
| C | Separate **ambient liquid** (absent, exposed, enclosed) from a **local reserve** (none, sealed, accessible). A shelf can be dry and still contain a sealed reserve. Compare the narrowest opening with the widest rigid part of the shell. Replace “fingers do everything” with pinch, pull and a reach limit. | Draw the opening and the shell to one scale. A coil can bend through a turn that the shell still cannot enter. Show the boundary of any reserve. |

### Which rules need work

| Rules | Change |
|---|---|
| 1 · Source | Distinguish **present**, **absent** and **unspecified**. Give a material a quantity and a location, a condition an area and duration, and nearness a pair and maximum separation. Drop the automatic guard. A guard needs an actual body or a working barrier. |
| 2 and 10 · Past | Resolve who acted, who was affected and who remains **before** asking about repair or price. Attach the change to one property with a before and an after. A taker can be the sole known visitor. Draw another need only for a distinct second side. Make signs from contact, a surface and what survives the clock. |
| 3 and 8 · Reach | First name a required movement or change. Compare its route, grip, clearance and signal with the relevant body, in that order. A missing measurement is unknown. A capable body needs no invented prohibition. Put a trace only where the previous reach ends and an Akhu route still exists. With no previous body, use the terrain alone. |
| 4 · Clock | Give the returning force a phase, a visible warning and a property it changes at the next boundary. Apply it separately to the affected thing, any present body and the exit. Record “unchanged” where supported. Harsh air already wears down the party under §8. It cannot supply the missing effect of cold, wind or spores. |
| 5 · Only here | Keep a pairing only if a particular deed becomes possible with it and impossible when that one property is removed. Compare in the **same world**. For example, to hold a surface in shade after moving clear requires a surface that reacts to shade and a delay long enough to matter. To carry against the usual flow requires a defined current and a load it can move. To hold liquid without support requires exposed liquid. If none fits, report the gap before any redraw. |
| 6 · Price | Trace the changed property to its other users. Charge a price only where a dependency actually breaks. A second side can be unaffected. In an empty place, track changes to access, time or material. If nothing is lost, the deed is free. |
| 7 and 9 · Perception and custom | Require a present observer, a signal and a clear path between them. For custom, separate the value held sacred from a concrete target that accepts the verb. Record who enforces it. A past custom can explain surviving marks without giving remains a will. |
| 11 · Deeds | For each verb state the reachable target, required property, change and visible sign. Keep a way home and at least one other action that changes something. Check that the ordinary route works before adding specialist options. For each specialty, identify the property it can read or change. Count it toward the five required in §8 only if that property is present. |

**Two limits beyond the eleven.** Six subjects times six effects give at most 36 unique pairs before exclusions. For a longer search, track the subject, effect and the property they change together. Expand that set before exhaustion. Also, a special material has no weight, grip, location or use just because it is called special. Give it those properties before it can support a deed.

## Twenty fragments

Each line belongs to the one or two values beside it. The letter tells where I drew them. These are separate descriptions. Use a body line only when that body is actually visible or known. None of these draws proves a living speaker is present. The liquid lines require visible liquid. Line 12 takes “turns round” to mean a reversal of flow, a reading the rule still needs to specify.

| # | Draw | Values | Words |
|---|---|---|---|
| 01 | A, C | Cloud shelf | The shelf ends in a bright, dry lip. |
| 02 | A, C | Light gravity | Your mask weighs less on your face. |
| 03 | A, B, C | Harsh air | Even behind the mask, every breath is work. |
| 04 | A | Shadow arrives late | Under your closed fist, the shadow of your hand is still open. |
| 05 | A | Cold | The cold makes your fingers hard to bend. |
| 06 | A | Plates + pincers | Pincers jut out between the stiff plates. |
| 07 | A | Ceiling hooks + twice an Akhu | It hangs by its hooks, twice your height from end to end. |
| 08 | A | Needs nearness | It sickens away from its own kind. |
| 09 | A | Notices sound | It can hear your breathing. It cannot see your mask. |
| 10 | B | Tidal reach | Only scraps of firm ground show through the liquid. |
| 11 | B | Wind | Even your own voice is lost in the wind. |
| 12 | B | Liquid turns round from time to time | The current runs both ways, each in its turn. |
| 13 | B | Bladder + house size | A body as big as a house, light enough to drift. |
| 14 | B | Stilt legs + bladder | A swollen body balanced high on thin legs. |
| 15 | B | Tendrils | The tendrils are thin as threads. Their pull is weak. |
| 16 | B | Notices iron | It senses iron. Light means nothing to it. |
| 17 | C | Spores | A skin of spores covers every surface that stands still. |
| 18 | C | Liquid stays where left | Each drop keeps its place, even in midair. |
| 19 | C | Shell + hand size | The whole shell fits in your palm. |
| 20 | C | Coil | Its coil can work through a crack. It cannot span a gap. |
