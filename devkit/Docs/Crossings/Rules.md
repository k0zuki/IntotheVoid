# Crossings · rules and implementation

[Crossings](README.md) · [City catalogue](City.md) · [Encounter index](Encounter-index.md)

This document follows the playable browser build. Values come from [game.js](../../Source/Crossings/game.js). [ui.js](../../Source/Crossings/ui.js) displays the city and [field.js](../../Source/Crossings/field.js) displays expeditions. The story is authored, with deterministic gates and a small amount of persistent state per destination.

## Contents

- [Opening and samples](#opening-and-samples)
- [Construction and growth](#construction-and-growth)
- [Districts](#districts)
- [Provisions](#provisions)
- [Visitors](#visitors)
- [Departure and exploration](#departure-and-exploration)
- [Settlement](#settlement)
- [Lasting gifts](#lasting-gifts)
- [Goals and recovery](#goals-and-recovery)
- [Save model](#save-model)
- [Art and timing](#art-and-timing)
- [Engineering checks](#engineering-checks)

## Opening and samples

One turn is a **cycle**. Building, changing shifts, moving grain, hosting an eligible visitor and reading a signal leave the clock alone. A cycle closes on **End cycle**, a committed expedition return or a withdrawal. The player can neither build nor change city stages during an expedition.

The first street has 8,000 residents. Glasshouse and Orchard form the west wing. Foundry and Watch form the east wing. All start at level 1. Three shifts cover the first three producers. The Watch stands idle. Ilo and Kes are ready for Red Thread. At this point the city produces four food and consumes two, produces two iron and generates no lore. One food pays for a crossing. Equal wings keep the ballast fee at zero.

**A first decision with a real cost.** Move a shift from the Foundry to the Watch. The opening party now has force 3 instead of 2. That changes the result of dragging the catch ashore at Red Thread, but the city forgoes two iron for that cycle. A successful force check still leaves the children hurt and gets the party barred. Kes can instead free both children and catch without a strength test.

| Save or playable example | Cycle | Population | Food, iron, lore in store | Net yield now in the same order | Shifts on duty | Level pattern in catalogue order |
| --- | ---: | ---: | --- | --- | ---: | --- |
| New My city or Founding | 1 | 8,000 | 8, 4, 1 | +2, +2, 0 | 3 | Four at 1 |
| Expansion | 16 | 24,000 | 21, 17, 6 | +4, +4, +1 | 7 | Four at 2, four at 1 |
| High city | 84 | 56,000 | 35, 28, 9 | +8, +8, +3 | 7 | Four at 4, two at 3, two at 2, two at 1 |
| Metropolis | 482 | 112,000 | 78, 54, 24 | +14, +10, +5 | 7 | Eight at 5, four at 4 |

The four samples are independent simulations. Their cycle numbers illustrate different stages. Players can reach those population thresholds much earlier. Every sample starts balanced, with no pending ballast and no resting delegates. The three later samples each have three grain reserved.

| Sample | Seeded visits and world memories | Gifts already held |
| --- | --- | --- |
| Founding | None | None |
| Expansion | The Nail Sea once, Fishery | None |
| High city | Red Thread twice, Allies. Saffron Bridge once, Growers. The Nail Sea once, Fishery. | Tide kin, Sun garden |
| Metropolis | Red Thread three times and The Second Sea once, both Allies. Two visits apiece to The Nail Sea, Honeydark, The Ninth Kiln and Saffron Bridge. Their states are Fishery, Orchard, New council and Growers. | All eight except Freight stamp |

Each sample starts with a blank event log and zero for the separate crossing counter, even when it has a history in the visits map. The goal tracker counts keys in that map.

## Construction and growth

A **rank** is the sum of all district levels. Population equals rank × 2,000. Each wing holds up to six unique districts. Each district occupies just one place and can reach level 5. All twelve at level 5 make a **120,000-person ceiling**. A city has no individual bed assignments or population simulation. The rank change itself settles people.

The player chooses a wing when founding a district. The suggested wing is the lighter one by total levels, preferring west on a tie, subject to space. An upgrade stays on its original side. The preview compares possible changes without spending resources or checking every build requirement. Actual construction checks locks, cost, space and level cap. Districts cannot be duplicated, moved or demolished in this build.

| Action | Iron | Lore |
| --- | ---: | ---: |
| Found a normal district | 3 | 0 |
| First planting of either unlocked Nursery | 0 | 0 |
| Level 1 to 2 | 4 | 1 |
| Level 2 to 3 | 5 | 2 |
| Level 3 to 4 | 6 | 3 |
| Level 4 to 5 | 7 | 4 |

Far window removes one iron from each paid construction, to a minimum of one. Free plantings stay free. A new staffed district takes an unused shift if one is available after the population increase. Upgrading a stopped district leaves it stopped. Capacity is **1 + floor(rank ÷ 2)**, capped at seven shifts. A shift operates a whole district at its current level. The interface offers a transfer when no shift is free.

## Districts

The following table gives actual effects. The [catalogue](City.md#district-catalogue) preserves the descriptive writing and original level-one wording. Here L means the current level. Production and passive benefits apply every closing cycle unless stated otherwise.

| District | Shift | Access | Rule |
| --- | --- | --- | --- |
| Glasshouse | Yes | Founding, west | +2L food |
| Orchard | Yes | Founding, west | +2L food, plus one with Sun garden |
| Foundry | Yes | Founding, east | +2L iron |
| Watch | Yes | Founding, east | +1 force at L1–2, +2 at L3–5. From L2, one or more successful force checks can yield one lore on return |
| Archive | Yes | Available at opening | +L lore |
| Infirmary | Yes | Available at opening | Prevents up to L injuries per crossing. Two is the effective maximum with two delegates |
| Granary | No | Complete one crossing or reach 12,000 | Holds up to three storm rations. Also produces L − 1 food |
| Ballast House | Yes | Complete one crossing or reach 12,000 | Recovers up to L iron per cycle from outstanding ballast |
| Listening House | No | Complete one crossing or reach 12,000 | Reveals a route’s advance signal once. Costs one lore at L1–2, free from L3 |
| Guest Court | No | At least one eligible contact | One exchange every four cycles, receiving 2 + L goods |
| Graft Nursery | No | Honeydark graft | +L food, including after depletion at Honeydark |
| Tide Nursery | No | Tide kin | +L food on even cycles while Red Thread remembers an alliance |

There is one shared backlog of recoverable iron. Recovery at settlement uses only the backlog already present. The fee from the current crossing joins the queue afterward, even on withdrawal. Ordinary city turns can recover ballast too.

## Provisions

- Regular demand is **ceil(rank ÷ 3)** food. The header forecasts net city yield for the cycle being closed. It excludes the separate departure charge and any expedition outcome.
- A storm falls on every cycle divisible by four. Demand rises by **3 − protected grain**. Store grain transfers as much available food as will fit into a three-unit reserve. Returning grain empties the reserve back into ordinary stores. The storm consumes the reserve.
- Combine food on hand, production, demand and the expedition result. For any negative balance, record the full shortfall and burn one available iron for each missing food, up to the amount of iron present. Food stops at zero. There is no modeled death or loss of population.
- At exactly zero food, the winter vault grants two food, deducts one lore if present and adds two to the shortage counter. It does not advance the cycle. This is separate from the Granary.
- Example at maximum population with every shift staffed, Sun garden, a Red Thread alliance and both nurseries at five. Basic demand is 20. The two farms produce 21 combined, the Granary adds four and the Graft Nursery adds five. The Tide Nursery adds five on even cycles. Net food is +10 on an odd cycle, +15 on a regular even cycle, +12 in an unprotected storm and +15 in a fully protected storm.

## Visitors

A single four-cycle cooldown covers the entire Guest Court. It starts available. Trade costs one unit immediately and returns 2 + court level in the other good. The visitor does not use a turn. A relationship must still qualify at the time of trade. The building remains after a falling-out.

| Destination | Qualifying memories in this world | Pay | Receive |
| --- | --- | --- | --- |
| Red Thread | Allies, Guests | Iron | Food |
| The Ninth Kiln | Freight pact, New council | Food | Iron |
| Saffron Bridge | Growers, Apprentices, Teachers, Customers | Food | Lore |
| The Second Sea | Allies | Lore | Food |

Neither the Nail Sea fishery nor the Honeydark orchard counts as a diplomatic contact. See [the requests](City.md#requests-at-guest-court) for the words shown in the ledger.

## Departure and exploration

Choose one of six destinations and two available delegates from five. Selecting a third drops the first. Swap order to decide who risks injury first. There are ten unordered pairs and twenty lead orders. The later Akhu generator and Envoy study are separate from this executable.

| Delegate | Specialty | Direct mechanical change | Choices requiring the role |
| --- | --- | --- | ---: |
| Ilo | Reader | Language, signals, written records and small distinctions | 18 |
| Kes | Scout | Paths and behavior, +1 force | 9 |
| Orra | Mason | Mechanisms, structural interventions and repairs | 17 |
| Ven | Medic | Health, toxins, pulses and care | 13 |
| Tal | Warden | Defense and negotiation, +2 force | 5 |

**Passage fee.** Deduct one food and iron equal to the absolute difference in total wing levels. Hinge dies forgive one level, with a floor of zero. Both amounts must be available before departure. In the first street, a lone new Archive would spend three iron and leave an imbalance of one. The next crossing would cost the remaining iron until the wings are balanced.

**Force.** Start at one, add the Scout and Warden contributions when present, then add the staffed Watch contribution. The maximum is six. An unmet specialist requirement disables its option. A force check with an authored failure destination stays selectable and shows Outmatched. Strength is deterministic. A win at the stated threshold can still produce a morally costly outcome.

**Reading a world.** The destination card gives a teaser. A Listening House reveals its advance signal and remembers that reading permanently for the route. The first actual visit begins at the landscape. A first choice can lead to the close encounter or an alternate branch. Return visits consult the local memory and visit count. See [the six graphs](Encounter-index.md) for all starts.

The first landscape and the ordinary close encounter each have two observations. Bringing the matching specialist substitutes that specialist’s reading. Further scenes can offer extra assessments only to the appropriate specialist. Inspection is optional. Reading a clue records it in the journey log and does not unlock a gated choice by itself.

**Costs at decisions.** The destination node determines the price. A negative food, lore or iron amount must be affordable after paying the passage fee, even if the coming city yield would cover it. The price is applied once at settlement. Current stories have no intermediate inventory simulation.

## Settlement

1. **At an ending**, preview the result. Replay restarts the same world entry with the same party. It clears the recorded observations, choice path and Watch bonus. It neither pays a second fee nor turns the clock. Return commits the outcome. Withdrawal is offered while still making decisions and brings home nothing.
2. **Before applying the outcome**, calculate this cycle’s city production and recover prior ballast. Existing memory and existing gifts determine all bonuses. A new alliance starts affecting the next calculation. A betrayal can still receive an already due shipment on the cycle it happens.
3. **Modify the base haul** for the Watch and existing gifts. A successful force check with a staffed Watch level 2 or above sets one bonus flag worth +1 lore, regardless of how many such checks succeed. Apply the Gill filter before the Infirmary. The resulting injury count selects delegates from the front of the party.
4. **Commit the record.** A completed outcome increments both total crossings and that world’s visits, including an outcome with empty packs. Replace only the memory specified by the ending. Add each new named gift once. Record path, observations, party, haul and fee. A withdrawal records its own event and fee while leaving visits, gifts and relationship unchanged.
5. **Resolve time.** Add this passage’s ballast to the backlog. Reduce existing rest counters, set newly injured delegates to two remaining cycles, consume any storm reserve, apply net goods and pay shortage penalties. Increment the cycle, remove unavailable delegates from the selection and suggest the first unvisited world in route order. A wounded delegate becomes available after two more cycle advances.
6. **Read the report.** Change on return is measured from the stores *after* the fee. The ledger displays passage separately. Subtract the fee once to calculate the complete door-to-door change.

The return action can lead directly to placement of a newly unlocked nursery, but it does not place it automatically.

## Lasting gifts

| Gift | Source | Exact activation |
| --- | --- | --- |
| Tide kin | Red Thread | First Tide Nursery is free. Shipments require continued alliance, the nursery and even cycles |
| Freight stamp | The Ninth Kiln | +1 iron on positive Kiln iron hauls while the *previous* memory is Freight pact. Code checks the pact itself |
| Hinge dies | The Ninth Kiln | One wing level of imbalance is free on future passages |
| Salt calendar | The Nail Sea | +1 on positive iron hauls from the Nail Sea |
| Honeydark graft | Honeydark | First Graft Nursery is free. Output then follows its level |
| Gill filter | Honeydark | Prevents all subsequent Honeydark injuries |
| Sun garden | Saffron Bridge | +1 food at a staffed Orchard and +1 on positive food hauls from Saffron Bridge |
| Far window | The Second Sea | Permanent one-iron reduction on paid construction and upgrades |

Gifts stay in the journal even if a relationship changes. A world stores one current memory, which may represent diplomacy, an environmental change or the state of a settlement. The [gift index](Encounter-index.md#lasting-gifts) links to every acquisition scene.

## Goals and recovery

The [seven journal goals](City.md#journal-goals) check the first completed crossing, 12,000 population, both Archive and Infirmary, a gift, three destinations plus 24,000 population, all six destinations and 100,000 population. The interface shows the first unmet objective. These checks do not automatically award resources or end the campaign.

The build has no permanent death, separate combat simulation, siege defense, building destruction or final defeat screen. It also has no age progression for individual citizens, automatic character generation inside the campaign or new story generation on each run. Combat and contact resolve through authored decisions. The gate uses one visual sequence with destination-specific closing imagery. There is no audio track.

## Save model

My city serializes to browser local storage under `into.the.void.crossings.v3`. On startup the loader accepts version 3 with at least four rows and known district IDs. A pending expedition resumes at its field scene, skipping the gate playback. If storage is unavailable, state lives in the tab. Browser privacy settings, a different browser or moving an offline file can make a prior save unavailable.

| Fields | Meaning |
| --- | --- |
| `version`, `cycle`, `food`, `iron`, `lore` | Schema tag, current cycle and spendable stores |
| `rows` | Ordered district records with id, level, side and staffed flag. Level totals derive population, shift capacity and passage cost |
| `crew`, `rest`, `route` | Ordered delegate indices, one recovery timer per delegate and selected world |
| `step` | In-progress route id, node key, paid cost, current clue indices, action path, inspected readings, first-scene flag and optional defense flag |
| `visits`, `mem`, `tokens`, `listened` | World visit counts, current world memories, unique gifts and signals already read |
| `reserve`, `backlog`, `lastVisit` | Stored grain, reusable ballast still to be recovered and cycle of the most recent Guest Court deal |
| `shortages`, `crossed` | Cumulative shortages including vault relief, and completed expeditions since this save was seeded |
| `log`, optional `last` | Newest 100 events and most recently closed cycle summary |

The four sample slots have separate in-memory states and disappear on reload. Switching samples preserves My city. Reset applies only to the currently selected city after confirmation. The Workshop opens in its own embedded document. Idle animation preference, panel focus and magnification are interface state.

## Art and timing

[City rendering](../../Source/Crossings/city.js) uses a 1,672 × 941 plate. Each side has two founding anchors and four subsequent positions assigned in insertion order. The east side mirrors construction coordinates. Level changes drive raised decks, secondary galleries, roofs, homes, piers, service streets, stairways and counterweights. A wing with at least 14 levels and a third or fourth added district qualifies for the tall assembly. Generated figures and animated lights give scale. Their number on screen is illustrative.

The renderer caches a static plate keyed by ordered rows and staffing, draws movement separately and returns clickable regions. The art inventory and crop rectangles are in [City](City.md#art-coordinates). The magnifier has a fit setting, half-step zoom up to 4× and drag panning. A proposed construction reuses the same moment in city time for its before and after pictures.

[Grand Void animation](../../Source/Crossings/crossing.js) uses a fixed slot centered at x = 837.5, with a resting half-width of 19.2 in illustration space. The stationary pylons keep the same construction footprint.

| Elapsed time | What changes |
| --- | --- |
| 0 to 0.50 s | Establish Lif Khuf and the current city |
| From 0.50 s | Counterweights and a darkening city |
| Around 3.50 s | Pulse across the whole structure, followed by the traveling wave |
| 5.20 to 5.85 s | Shutters seal inside the original gap |
| 5.85 to 6.96 s | Impact, contact dust and a brief hold |
| 6.96 to 9.45 s | Unlock and retract to the original jambs |
| From 9.80 s | Move the camera through the opening |
| 13.55 to 15.50 s | Destination phase, followed by the encounter screen |

Space toggles playback. Escape skips. Seeking pauses at the requested time. Hiding the tab pauses the film. The city remains visible at full scale for the pulse. The animation keeps the slit itself clear of airborne debris.

## Engineering checks

Run these commands from [the source directory](../../Source/Crossings/README.md) with Node.js 18 or later. Give the build an output path to keep the unpacked templates untouched.

```sh
node build.cjs Into-the-Void-Crossings.html
node test/story.cjs
node test/branches.cjs
node test/campaign.cjs
```

All three tests passed on the handover snapshot. The story test found all 192 nodes reachable and all 11 force failure branches traversable. The branch test evaluated 36,128 choice attempts across the fixture runs, including 7,629 disabled actions, and settled 19,056 completed expeditions plus 10,803 trial withdrawals. These are test traversals through shared branches.

The campaign test starts from Founding, follows the example gift paths at Red Thread, Honeydark, the Nail Sea, the Second Sea, the Ninth Kiln and Saffron Bridge in that order, then develops the city. Place the Graft Nursery west and Tide Nursery east after the first two journeys. Add Archive west, Infirmary east, Granary west, Ballast House east, Listening House west and Guest Court east when affordable. Assign the last shift to Watch. The test visits the court, tries a protected storm and upgrades the whole district set in passes. It reaches 120,000 by cycle 41 with no shortage. It then verifies betrayal and renewed alliance at Red Thread, depletion and recovery in Honeydark, and later encounters at each of the other worlds. This is one reproducible progression path.

Use [main.js](../../Source/Crossings/main.js) for interactions, [the tests](../../Source/Crossings/test/campaign.cjs) for the exact route, and [the story transcription](Encounter-index.md) to check dialogue. The checks exercise the rule layer. Keep separate visual checks for asset alignment, story text wrapping and mobile controls.
