# T-007 · What the next floor costs

[Questions](T-007-the-numbers.md) · [J-018](../../coordination/jobs/J-018-the-numbers.md) · [Decisions](../../docs/DECISIONS.md)

## ChatGPT

### First, the changed building rules

**Support** [building by hand, from below](T-006-slots-and-ways.md#the-rules-in-order). **Change** how the player specifies the ends of a piece and sees the consequences. Keep decisions 92–94. Every pier, floor and way takes a deliberate stroke by the player. Roof tips always draw in front.

| Rule | Where it breaks | What I would show or allow |
|---|---|---|
| 2 · Fitting | A whole building, the foot of a pier and a lift line have different positions. A blocked square can make a piece jump to a place the player never meant. | Measure from the grabbed point of a building, the foot of a pier or the chosen end of a stroke. Snap to the closest matching grid position strictly within one cell, including blocked positions. On a tie prefer nearer the gate, then lower. Show the obstruction there. Keep the first end fixed while dragging the second. |
| 5 · Standing | “Pier to pier” leaves no way to draw the allowed overhang. An upper pier may look supported when there is only deck below it. | Draw the deck between its **two outside edges**. Check the continuous run, including touching deck already there. Show every bearing and allow one cell beyond each outer bearing. Trace upper piers down the same column all the way to street. Mark the first missing section. The player supplies it from below. |
| 5 · Joining | Two ends can meet in the picture without meeting on a walk. A lift behind a bridge end is especially misleading. | A bridge or stair ends on actual floor at both ends. Only a stair's ends join. A lift stops at each touching floor, including a new floor drawn later. A stop is part of that lift. A lift alone cannot hold up the end of a bridge. |
| 6 · Saying no | An unsupported building and a supported but unreachable one need opposite answers. A roof tip and a lift can both hide a door, with different consequences. | Block missing support, occupied space, a forbidden lift overlap or insufficient iron. Mark all affected cells, the first missing support and the exact shortfall. **Allow** a disconnected building with a dark preview. A roof tip covering the door changes neither fit nor access. Keep the door selectable through a marker on the walk. |
| 7 · Changing | A valid final drawing might require removing a loaded pier halfway through. A free move might also turn a Hinge House for free. | Check support at **each stroke**. Show every dependent floor and building. Move the load first, then dismantle from the top. Even a spare pier cannot release a pier with a deck still resting on it. An explicit swap may exchange buildings on two already supported sites. Preserve identities, variants, paid work and the Hinge House's chosen neighbour. If the pair breaks, suspend the extra job until it fits and turns again. |

**Chance and lifts.** Draw the variant once for the next purchase of each type (91). Keep it through cancelled previews, retries and moves. Check a lift against the actual door and the full sweep of the machinery, whichever piece came first. If they clash, mark the offending line before payment. Moving a building never rerolls it.

**The chore is going back to the palette after every stroke.** Over a full street I want to draw two piers, a deck, a lift and a house. Keep the pier tool and my chosen height after the first stroke. Leave the measurements visible, let me change tools over the plan, undo one stroke and confirm the whole bill once. Show, for example, “2 piers 4 · deck 4 · lift 12 · Glasshouse 30 · total 50 · short 10”. I can remove my lift from that draft and confirm a dark house for 38. The game spends only on the strokes I keep. No automatic route, purchase or removal.

**A draft produces nothing.** Until confirmation the old city works. Charge the confirmed change once. Assign crews and settle one final arrangement per turn. Show the last route lost, which doors go dark, the change in workers and tonight's meals before confirming. A detached stair or bridge must be removed or moved by hand before taking its landing away. An added room moves with its host only if I also choose a legal site for it. Otherwise I first return its fitting to the socket.

### 1 · Opening stores

**30 food, 0 iron, 20 lore.** One meal for the three founding communities lets the player miss a harvest. Two repairs buy time to read the first account. In [the earlier eight turns](T-005-chatgpt.md#eight-turns-with-one-mask-house), 40 lore paid for four repairs without an Archive. That was useful for studying the queue and too generous for the opening.

Start with the three decided buildings, three whole specialists in four places, 0 Danger and 10 Purpose. The roster and stores are proposals. No starting construction charge. The first three crews can harvest and cast iron, or trade one of those jobs for the Mask House.

### 2 · Buildings and work

**Of the six buildings, only the Foundry gets dearer with each copy.** The second costs 40 iron, the third 50, the fourth 60, then another 10 each time. Count the founding one. A new Foundry pays towards its own successor and brings the crew to run it. Flat prices make that chain too easy. Keep replacement food capacity affordable.

| Building | Iron to build | One staffed job |
|---|---:|---|
| Glasshouse | 30 | 2 crews grow 60 food |
| Foundry | 30 for the first, then +10 per house of this kind | 1 crew casts 20 iron |
| Mask House | 30 | 1 crew. Pay 10 lore once to mend in 2 turns, or 20 food once for a newcomer in 3 |
| Archive | 30 | 1 crew reads one previously unread discovery for 20 lore |
| Workshop | 40 | 1 crew for one turn. Pay 10 iron plus either 10 lore or one appropriate special material |
| Hinge House | 30 | 1 crew takes a turn to rotate the floor. The neighbour can run its extra job next turn with a separate crew |

No lore for construction. Each occupied building brings one crew and eats 10 food every turn, even if idle. New connected houses join both totals immediately. Keep paid progress through a pause. A second Mask House gives a second queue and the same four places (74). After total loss, waive the food for the first replacement and keep the three staffed turns.

### 3 · Connections and refunds

**Support the current prices** with a precise unit of sale. No Danger for infrastructure.

| Piece | Iron | What the price buys |
|---|---:|---|
| Pier | 2 | One supported section up to 3 high, floor to floor |
| Deck | 1 | Each new cell of walkable deck |
| Bridge | 3 | One gap up to 3 across |
| Stair | 3 | One complete diagonal flight up to 3 high, one cell across per rise |
| Lift | 12 | One vertical run up to 6 high, including its stops |
| Street | 8, 16, 24, 32, … | Four cells per stretch, +8 for each further stretch on **that wing** |

Return **all iron actually paid** for removable infrastructure. A shortened deck returns 1 per removed cell. A shortened lift is still one lift. Joining floors creates no refund for an imagined second lift. Count each paid piece once, including at a shared boundary. Retract only the outermost stretch, after clearing everything it carries. Return that stretch's own price. Cancel a draft for free. Moving a building or fitting costs zero iron and zero turns. Keep the same paid piece, with no sale for iron and no reversal of Danger.

### 4 · Street or upward

- **Out.** Both old streets are full. The first four cells on either wing cost 8. A new Glasshouse there costs **38** altogether. With no space for stairs a new independent floor needs two piers, four deck cells and a lift. That makes **50** with the same house.
- **Up.** A connected deck ends on a pier, with another supported column available four cells farther along. Extend at the same height for **6** using four cells and one more pier. The same house costs **36**. Even the cheapest fresh street loses. With space for stairs, a separate upper floor for 11 beats a second stretch for 16 on the same wing.

At 40 iron I can buy the second Foundry on an existing site or build a complete upper landing for 20 and keep half my iron. The lift gets more useful with every walk I connect to it.

### 5 · Fittings and lessons

- **Small Bed, 10 iron.** Inside, choose the main crop with two crews for 60 or the small crop with one for 30. One crew freed today can finish a repair. In a **side room, another 10 iron and +1 Danger**, run both for 90 with three crews. A room takes two cells and supplies no crew or mouths. A second Glasshouse takes four cells and costs 30 plus any floor. With the same three outside crews and its own new crew the two houses grow 120 and the new people eat 10. Buy it for sustained demand. Buy the room when only two cells fit.
- **Academy, 10 iron.** Once an account offers a practice, one crew teaches for two turns. Charge 20, 30, 40 lore and so on, rising by 10 citywide. Reserve the price and practice once when starting. A second school cannot restart the price ladder. Inside, reading pauses while teaching. A side room lets both run. A second Archive is worth 30 when a backlog needs two readers at once. With one account per turn and a free reader, it buys nothing. Each account pays once in the entire city.
- **Hinge House.** Two fitted neighbours and the House occupy ten columns. Two side rooms take twelve and cost 20 instead of 30. Both arrangements add 2 Danger. The House brings a crew and ten mouths and serves one neighbour at a time. Pay the premium when two columns or one crew make the difference. With room and workers, choose two rooms for simultaneous work.

### 6 · Pace

| Milestone | My target | Why |
|---|---|---|
| Fourth building | Turn 3 | Two early casts buy a 30-iron building even with crossings. Two quiet turns buy the second Foundry exactly. |
| Archive | Turns 3–5 | Offer after the first discovery. Starting lore covers two cracks. |
| First working upper floor | Turns 7–10 | Six ordinary buildings fill the original 24 cells. The first cheap extension can buy time. |
| Hinge House | Turns 10–15 | Offer once two four-wide neighbours can each bring a fitting. Require both fitted, directly adjacent to it on one level, to turn the floor. |
| City after turn 20 | About 10–12 buildings for a mixed city, 6–8 for frequent travellers, 16–18 for a determined builder | These are planning estimates. Feeding 18 at Danger 48 takes six full Glasshouses and twelve crews. Even if iron is plentiful, that leaves only six crews before losses. |

Keep the Workshop after discovery three. Unlock dates give opportunities. If a practice never comes home, the Academy and this route to the Hinge House wait.

### 7 · Fear of building

**Keep +2 Danger** per new building, once even if it stands dark. A room adds 1 once. An inside fitting or a free move adds none. Show the effect on **the whole city** before the player commits.

At Danger 28, two Glasshouses grow 86.4 food. Add a third with enough hands and they grow 126 at Danger 30. After the new mouths the gain is **29.6 food**. Add a non-food building instead and the same two fields grow 84. The city has **12.4 less food** available after meals. The useful question is whether its new job is worth that much.

Three Foundries at 28 make 43.2 iron. Four at 30 make 56. The fourth adds 12.8 per turn for a price of 60 plus support. It takes about five working turns to earn its own iron at that pressure. At high Danger the extra mouths can still make a working building a bad purchase.

### 8 · Twelve turns by hand

**The surprise is how close the treasuries finish.** Both cities end at 28 Danger and 7 Purpose. The builder has 58 iron and twelve buildings. The travellers have 58.8 iron and five buildings, two lessons and two items. Their last harvest falls 6.8 short of meals.

#### How to read the accounts

- Start from §1. Spend opening stocks before work. Construction comes first. New residents work and eat that turn. A crossing takes the turn while crews work at home. No material hauls, travel fee, harm to others, remedies or extra rest in either account. These are chosen examples, with no assumed wound rate.
- Add 2 Danger per new building and 2 per crossing **before** harvest and casting. Multiply both gross outputs by the remaining percentage, then eat. Keep tenths. I would keep a discovery worth a fixed 20 lore once read. Otherwise the first loss of a fraction can block an entire 20-lore lesson. Timed work keeps its stated duration.
- Use [C-002](C-002-the-danger.md) with Purpose capped at 10. Subtract 1 every turn, then add 4 for a trace, 1 for another discovery, zero for an empty return. Below 5 at dawn one fewer crew works. Neither reaches zero or completes a five-trace search.
- Give both parties the same returns **by trip number**. Trips 1, 3 and 7 bring ordinary accounts. Trips 2, 5 and 9 bring a trace and crack one whole mask. Trips 4, 6, 8 and 10–12 bring nothing. Each trace also supplies one readable account. Assume the first two accounts each suggest a distinct practice. Accounts and wounds enter the work queue next morning. A repair finishes after two staffed turns. Two other whole specialists can cover an absence.
- **Crews** shows assigned / available. A full crop takes two. A bed, cast, repair, recruitment, reading, lesson, turn of the floor or item takes one each. “Read 2” means the account from trip 2. Each row ends after meals. Purchases include every iron payment that morning.

#### A · Buy another working building as soon as the city can

| Turn | Trip | Purchases in iron | Jobs | Crews | Buildings | Food | Iron | Lore | Danger | Purpose |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | Stay | — | Crop, cast | 3/3 | 3 | 60 | 20 | 20 | 0 | 9 |
| 2 | Stay | — | Crop, cast | 3/3 | 3 | 90 | 40 | 20 | 0 | 8 |
| 3 | 1 | Foundry 40 | Crop, 2 casts | 4/4 | 4 | 107.6 | 38.4 | 20 | 4 | 8 |
| 4 | 2 | Glasshouse 30 | Crop, 2 casts | 4/5 | 5 | 112.8 | 45.2 | 20 | 8 | 10 |
| 5 | 3 | Archive 30 | Crop, 2 casts, mend 1/2, read 1 | 6/6 | 6 | 105.6 | 50.4 | 30 | 12 | 10 |
| 6 | Stay | West street 8, Workshop 40 | 2 crops, 2 casts, mend 2/2 | 7/7 | 7 | 138.8 | 36.8 | 30 | 14 | 9 |
| 7 | Stay | 2 piers 4, deck 4, lift 12 | 2 crops, 2 casts, read 2 | 7/7 | 7 | 172 | 51.2 | 50 | 14 | 8 |
| 8 | Stay | Foundry 50 | 2 crops, 3 casts, read 3 | 8/8 | 8 | 192.8 | 51.6 | 70 | 16 | 7 |
| 9 | Stay | Pier 2, deck 4, Glasshouse 30 | 2 crops, 3 casts, recruit 1/3 | 8/9 | 9 | 181.2 | 64.8 | 70 | 18 | 6 |
| 10 | Stay | Pier 2, deck 2, Bed 10, Academy 10, Hinge House 30 | 2 crops, 3 casts, recruit 2/3, turn floor, teach 1/2 | 10/10 | 10 | 177.2 | 58.8 | 50 | 20 | 5 |
| 11 | 4 | East street 8, Mask House 30 | 2 crops, bed, 3 casts, recruit 3/3, teach 2/2 | 10/11 | 11 | 181.2 | 66.4 | 50 | 24 | 4 |
| 12 | 5 | Pier 2, deck 4, Foundry 60 | 3 crops, bed, 4 casts | 11/11 | 12 | 212.4 | 58 | 50 | 28 | 7 |

**Where they stand.** Fill three old sites on each wing by turn 5. The Workshop uses the first western extension. Count the resulting 16 west cells from the outside, starting at 0. Above that street, place piers three high in columns 0 and 3, deck cells 0–3 and a lift at the outer edge. Add pier 7 and four deck cells on turn 9, pier 9 and two cells on turn 10, then pier 13 and four cells on turn 12. Every span reaches at most four. The second Mask House takes the first eastern extension.

On turn 10 slide the upper Glasshouse from cells 4–7 to 6–9. Swap the upper Foundry in 0–3 with the street Archive. Fit both parts, put the Hinge House in 4–5 and turn it towards the Glasshouse. The Archive can teach inside while the floor turns. From turn 11 that Glasshouse grows a full crop and the bed together. The final Foundry takes 10–13.

**Where the bill bites.** On turn 7 all 28 street cells are full. Even the cheapest four-wide house and the first eastern extension need 38. The player has 36.8, enough to prepare a floor. Turn 9 spends 20 food once on recruitment. Turn 12 starts at Purpose 4, so only eleven crews work. The new trace restores the missing crew tomorrow. The last harvest is 210 × 0.72 = 151.2. The last purchase leaves 0.4 iron before casting.

#### B · Cross every turn, build only the Archive and Workshop

| Turn | Trip | Purchases in iron | Jobs | Crews | Buildings | Food | Iron | Lore | Danger | Purpose |
|---:|---:|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | — | Crop, cast | 3/3 | 3 | 58.8 | 19.6 | 20 | 2 | 10 |
| 2 | 2 | — | Crop, cast | 3/3 | 3 | 86.4 | 38.8 | 20 | 4 | 10 |
| 3 | 3 | Archive 30 | Crop, cast, mend 1/2 | 4/4 | 4 | 101.6 | 27.2 | 10 | 8 | 10 |
| 4 | 4 | Bed 10 | Bed, cast, mend 2/2, read 1 | 4/4 | 4 | 88.6 | 35.2 | 30 | 10 | 9 |
| 5 | 5 | Academy 10 | Crop, cast, read 2 | 4/4 | 4 | 101.4 | 42.8 | 50 | 12 | 10 |
| 6 | 6 | — | Crop, mend 1/2, teach 1/2 | 4/4 | 4 | 113 | 42.8 | 20 | 14 | 9 |
| 7 | 7 | — | Crop, mend 2/2, teach 2/2 | 4/4 | 4 | 123.4 | 42.8 | 20 | 16 | 9 |
| 8 | 8 | Workshop 40 | Crop, cast, read 3 | 4/5 | 5 | 121.4 | 18.8 | 40 | 20 | 8 |
| 9 | 9 | Item 10 | Crop, cast, read 5, craft | 5/5 | 5 | 118.2 | 24.4 | 50 | 22 | 10 |
| 10 | 10 | — | Crop, cast, mend 1/2, teach 1/2 | 5/5 | 5 | 113.8 | 39.6 | 10 | 24 | 9 |
| 11 | 11 | — | Crop, cast, mend 2/2, teach 2/2 | 5/5 | 5 | 108.2 | 54.4 | 10 | 26 | 8 |
| 12 | 12 | Item 10 | Crop, cast, read 7, craft | 5/5 | 5 | 101.4 | 58.8 | 20 | 28 | 7 |

Both additions stay inside. Turn 4 pays for the bed so a reader can work while the House mends. Turn 6 spends 10 lore on the mask and 20 on the first lesson. Turn 10 spends 10 and 30. Each item also takes 10 lore. On turn 12 the last 10 opening lore pays for the item before reading replenishes it. The account from trip 9 remains unread.

**Twelve-turn totals, including the opening stores**

| Stock | A · Build | B · Cross |
|---|---|---|
| Food | 30 + 1,052.4 grown − 850 meals − 20 recruitment = **212.4** | 30 + 581.4 grown − 510 meals = **101.4** |
| Iron | 470 cast − 340 buildings − 20 fittings − 16 street − 36 upper works = **58** | 168.8 cast − 70 buildings − 20 fittings − 20 crafting = **58.8** |
| Lore | 20 + 60 read − 10 mending − 20 teaching = **50** | 20 + 100 read − 30 mending − 50 teaching − 20 crafting = **20** |
| Danger | 9 buildings × 2 + 5 trips × 2 = **28** | 2 buildings × 2 + 12 trips × 2 = **28** |

**The next decision differs.** A's fourth Foundry has just opened, yet its Workshop has made nothing and a new crack awaits repair. B has four street cells left. Moving the Bed into a new room for 10 iron raises Danger to 29. With a third grower the next quiet harvest would give 63.9 against 50 meals. Building another Glasshouse for 30 raises Danger to 30. Four growers would give 84 against 60 meals. Either can work. A room saves two cells and 20 iron. The larger harvest buys more time away from the fields.

### 9 · Where the economy leaks

| Temptation or trap | My proposal |
|---|---|
| Remove the only stair before supper and reconnect in the morning. | A disconnected building produces nothing and lends no crew. People already settled still eat. A new dark shell brings nobody until first connection. Count its construction Danger once. Show the meal bill before cutting a way. |
| Lift a paid room out, put it back or swap the neighbours for free output. | Tie the part, its price and progress to its identity. Each assigned crew advances one job once per turn. Only a paid room or an aligned Hinge House grants simultaneous work. Moving a specialist or a building never creates a second completion. |
| Turn cheap Foundries into dear refunds or buy the first street stretch repeatedly. | Keep the Foundry count through disconnection and moves. Use the actual paid street pieces on that wing. A retracted outer stretch must be bought back before extending past it. |
| Spend the last iron on a dark upper site and strand the only Foundry there. | Before confirming, show that no iron will be produced. Keep the prior layout until confirmation. A free move or an explicit swap onto an existing, connected four-wide site can restore production. Show supported sites without choosing one. |
| Lose a crew below 5 Purpose, then have too few hands to grow and mend. | Keep partial work. Show how long the food lasts if a crew leaves the fields. An inside Bed lets one grow while one mends. A completely lost roster keeps the three-turn rescue. Never award Purpose for rereading an account. |
| Always buy another Foundry because iron pays for everything. | Increase only the repeated Foundry price. Show the new net harvest and output per crew. Count the idle Workshop in A as a real cost. Its people ate for seven turns without making an item. |

### 10 · If only three numbers can move later

1. **10 food per inhabited building.** It decides when the next roof forces another field. At five buildings, a change of one costs or saves five food each turn.
2. **20 iron per staffed Foundry before Danger.** Two quiet casts exactly meet the second Foundry's 40. A small reduction costs the builder a morning and makes an early Archive more tempting.
3. **+2 Danger per new building.** One point more would add nine Danger to A and two to B by turn 12 with the same choices. It changes the value of the whole city each time it grows.

These are proposals on paper. I used [the six jobs](T-004-functional-buildings.md#together), [the two pressures](C-002-the-danger.md), [the current building rules](T-006-slots-and-ways.md#the-rules-in-order) and the [Academy](G-003-akhu-academy.md). No code, simulation, play or art. The expedition returns were chosen to expose the costs. They establish no frequency for discoveries, wounds or remedies.
