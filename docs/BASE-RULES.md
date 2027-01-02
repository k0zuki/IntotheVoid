# The base, ready to build

> All rules and numbers of the base on one page, for the first playable version (104), as of 2 January 2027. **✔** is decided, with its number. Everything else is a working value or a guess: keep it in data, so that it is easy to change. Where this page and an idea page differ, this page counts, and [DECISIONS.md](DECISIONS.md) counts above both.

**In this build:** the city, the grid, the economy, the shifts and the generated specialists. **Not in it:** expeditions, the lessons of the Academy, special materials, the story.

## 1. A new city

- ✔ Glasshouse, Foundry and Mask House stand on the street (77). Proposed places, as drawn: Glasshouse west 0 to 3, Mask House west 8 to 11, Foundry east 0 to 3.
- **30 food, 0 iron, 20 lore, Danger 0, Purpose 10.** ✔ No iron for a further building (78).
- **Three healthy specialists** in the 4 places.

## 2. The grid

- **A slot is 48 × 48 pixels** in the full view. ✔ Slots are seen only while you build (84).
- **Two wings of 12 slots,** west and east, 12 high. In both, x counts from left to right. ✔ The seven slots between them stay free at every height (14, 16).
- **New street** is added in stretches of 4 slots at the outer end of a wing, at most six on each side.
- ✔ Any building may stand anywhere (43, 84). Nothing rises above the Grand Void (99).

| Building | Wide × high | | Building | Wide × high |
|---|---|---|---|---|
| Glasshouse | 4 × 2 | | Archive | 4 × 3 |
| Foundry | 4 × 3 | | Workshop | 4 × 2 |
| Mask House | 4 × 3 | | Hinge House | 2 × 3 |

A side room is 2 × 2 and stands directly left or right of its building, on the same level. So far only the Glasshouse and the Archive can have one, because only their added parts are drawn.

## 3. What may stand where

1. **Only buildings and side rooms fill slots.** Floors, piers, bridges, ✔ lifts (89) and ✔ stairs (106) fill none. Lifts and stairs run in front of the buildings.
2. **Under every slot of a building there is street or floor.** Roofs, bridges, stairs and lifts carry nothing.
3. **A floor rests on at least two piers.** From one pier to the next are at most 4 slots, so a pier in column 0 and one in column 4 is the limit. The floor reaches at most 1 slot beyond the outermost pier on each side. Floors that touch count as one.
4. **A pier stands in a column, behind the buildings,** and is 1 to 3 high. It begins on the street, or on a floor exactly above another pier in the same column. Like this it goes down to the street without a gap. A pier never passes through a floor: it ends below it, and the next one begins on top.
5. ✔ **The tips of a roof** may rise above the slots of a building. They claim nothing and are always drawn in front of the floor above (93).

## 4. When a building has a way

Two floors are connected if they touch on the same level, or through one of these:

| Part | Reach | Needs |
|---|---|---|
| **Bridge** | up to 3 wide | Street or floor at both ends, same level |
| **Stair** | up to 3 high | Street or floor at both ends. Joins only these two. ✔ Two kinds (106): diagonal, one slot across for each level, or straight, to and fro above the same slot. Must not cover a door or a moving part |
| **Lift** | up to 6 high | Runs on a line between two columns. Stops at every floor that touches the line. Must not cover a door or a moving part. It may touch the edge of a moving part by up to 8 pixels |

- **A building has a way** if its floor is connected to the street. The street leads to the main stair.
- ✔ **Without a way it may stand, but it is dark and does not work** (85).
- **Never connected:** an empty shell. Nobody lives there, nobody eats. **Cut off later:** its people no longer work, but they still eat.

## 5. How one builds

- ✔ **The player places every part.** The game never adds, chooses or pays for one (92). It only shows what fits, what is missing and what it costs.
- ✔ **From below:** first piers, then floor, then the building (94). The way can come before or after.
- ✔ **One plan:** each part is one stroke, each stroke can be undone, and the whole sum is paid once at the end (98). Until then the old city goes on.
- ✔ **The limit for piers is shown while one builds** (106): how far each pier reaches, how far apart two are, and that one more between them helps. Nobody may find out only after paying.
- **Each part clicks** to the nearest place less than one slot away. If that place is blocked, it stays there and marks what is in the way.
- **Not allowed:** overlap, missing support, a lift or a stair over a door or a moving part, too little iron. **Allowed, with a hint:** no way, and a roof tip over a door.
- ✔ **Nothing that carries something can be taken out** (94). The game shows what rests on it.
- ✔ **Moving a building is free** (87), onto street or floor that is already there (94). Two buildings of the same width can be swapped.
- **Connecting parts, added parts, side rooms and the outermost street give back what they cost.** A building gives nothing back. The Danger of a building or a side room stays.
- ✔ **Chance picks variant A, B or C** (91). It is drawn before you place the building and stays, also when you cancel or move it.

## 6. What it costs

| What | Iron |
|---|---|
| Any building | 30 |
| Workshop | 40 |
| ✔ Foundries get dearer (95) | the second 40, the third 50, the fourth 60, and so on |
| Small bed, Academy | 10 each |
| Side room | 10, and +1 Danger |
| Pier, up to 3 high | 2 |
| Floor, each slot | 2 |
| Bridge, up to 3 wide | 3 |
| Stair, each level | **3** |
| Lift, up to 6 high | 12 |
| ✔ New street, 4 slots, dearer further out (86) | 8, then 12, then 16 on the same side |

**Why a stair now costs 3 for each level** and not 3 in all: it no longer takes any room (106). At the old price, two stairs for 6 iron would do nearly everything that a lift does for 12, and nobody would need a lift.

## 7. One shift

A shift is one turn. ✔ One shift is a day, the next one a night (108). That is only to be seen: a night makes and costs the same. *Guess: the first shift is a day.*

1. **Plan, build and choose.** What you confirm works in the same shift.
2. **Danger** of new buildings is added: +2 for each, +1 for a side room.
3. **Work.** ✔ Every building that stands and has a way works by itself (105). Food and iron shrink by the Danger in percent: at Danger 30 a Glasshouse makes 35 instead of 50. Count in tenths, show whole numbers. Lore does not shrink.
4. **The evening meal:** 10 food for each building with people in it.
5. **Purpose** falls by 1, unless it stands still (see 10).

**There are no crews.** The people of a building live and work in it (53). Nobody is assigned anywhere.

| Building | Every shift | What the player chooses |
|---|---|---|
| **Glasshouse** | ✔ 50 food (97) | Nothing |
| **Small bed** in a side room | 25 food more | Nothing |
| **Foundry** | **12 iron** | Nothing |
| **Mask House** | Goes on with what was chosen. *Guess: with nothing chosen it begins by itself, mending first, then somebody new, if a place is free and the food still suffices.* Otherwise it rests | ✔ Somebody new, after 3 shifts (74), for 20 food. Or mend a mask, ✔ after 2 shifts (74), for 10 lore |
| **Archive** | Reads a discovery if there is one: 20 lore | With an Academy: read or teach |
| **Workshop** | Goes on with what was chosen, then rests | One thing to carry, for 10 iron and 10 lore |
| **Hinge House** | The neighbour it faces does two jobs at once | Which side it faces. In the shift in which it turns, nobody gets the room |

- ✔ The Mask House does one job at a time (74). Work that is interrupted, because the way is missing, keeps its progress.
- **Work that costs something is paid when it is chosen.** Whoever changes their mind in the same shift gets it back.
- ✔ An added part works inside its building **instead of** the usual work, or in a side room **together** with it (76). **So a small bed inside a Glasshouse helps only if the Hinge House faces it.** The game must say so before one pays.
- **The Hinge House** needs a building 4 wide directly on each side, on the same level, each with its part inside. A new one faces left. If the neighbour it faces leaves, it has to be turned again.
- **Always visible:** how much food and iron the next shift brings and takes, also while one is still drawing a plan. That sum is now the main thing the player steers by.

## 8. When things go wrong

- **Not enough food for the meal:** what is there is eaten, and one building empties. *Guess: the one built last, but a Glasshouse only when nothing else is left.* Otherwise hunger would take the food away as well, and nobody can send workers to the fields any more.
- **Purpose below 5:** one building stands still, chosen in the same way. **At 0:** one building empties each shift.
- **An empty building** eats nothing and makes nothing. *Guess: 20 food settle it again, once food is there and the Purpose is above 0.*
- ✔ **The city falls** when no inhabited building is left (28).
- ✔ **Save and load at any time** (56).

## 9. Specialists

- ✔ **Everybody is generated** from body, height, mask, outfit, colour and specialty (23). Chance decides the look, and only the tool shows the specialty (25). The builder from the devkit is `devkit/Source/Akhu-F/source/party.js`.
- **Six specialties:** Reader, Scout, Mason, Medic, Envoy, Warden. Chance decides, but one that is missing among the four comes more often. *(A guess.)*
- **One person stays the same person:** name and look are drawn once. No mask appears twice among the living.
- ✔ **4 places.** If all are taken when somebody new is ready, you may exchange one of the four or keep them all (74).
- **If nobody is left,** the next one costs no food but still takes 3 shifts.
- Experience, wounds and death come from expeditions and are in [C-001](../design/ideas/C-001-specialists.md). In this build nobody gets hurt.

## 10. What is missing without expeditions

By the rules, only discoveries fill the Purpose. **Without expeditions every city dies by about turn 14,** the Archive has nothing to read, no mask needs mending, and the Archive and the Workshop never appear, because they wait for the first and the third discovery.

**Suggested for this build only, each as one switch in the data:**

- The Purpose stands still at 10.
- All six buildings can be built from the first shift.
- The Archive, the Workshop and the Academy can be built, but say plainly that they wait for expeditions.

So the first version shows whether **building, food, iron and Danger** hold together. It does not yet show why one goes through the Void.

## 11. What the city shows

- ✔ **Each building:** small lights when people live there, a moving part when it works, an open door when it can be reached (101).
- ✔ **Around the city:** the clouds rise with the Danger, and the light in the Grand Void fades with the Purpose (70).
- ✔ **Far away:** faint, broken towers (100).
- **How the art fits together** is in the [parts](../art/source/weighhouse-parts/README.md) and the [street, clouds and light](../art/source/J-017/README.md). Sizes and states are in [BUILDINGS.md](BUILDINGS.md). [growth.json](../art/source/weighhouse-parts/layout/growth.json) holds a city from 3 to 21 buildings that keeps rules 3 and 4 above.

## 12. Two cities to compare with

[T-007](../design/ideas/T-007-the-numbers.md#food-made-tighter) follows two cities for twelve turns on paper, with food and iron for each. They were calculated with workers and with 20 iron from a Foundry, so they no longer fit exactly (105).

## 13. Why a Foundry makes 12 iron and not 20

Until 105, workers were scarce, and that slowed a city down. Without them only food, iron and Danger do. Claude calculated one simple builder again, who always builds as soon as there is iron:

| Foundry makes | Buildings after shift 10 | 20 | 30 | |
|---|---|---|---|---|
| **20,** as before | 11 | 32 | starves | The city explodes, then falls |
| **14** | 8 | 21 | 30 | Still too fast |
| **12** | 7 | 17 | 24 | Proposed. The first further building comes in shift 3 |
| **10** | 6 | 13 | 18 | Good later, but the first five shifts bring one building |

Whoever also crosses every second shift, without any remedy from outside, has 11 buildings after shift 20 with 12 iron. **With 12, iron no longer piles up:** there are never more than about 70 in store.

*This is a calculation with one simple player, not a game that was played. The first build, still with workers, had 18 buildings by shift 18 and 590 iron by shift 30.*

## Where it comes from

[T-003](../design/ideas/T-003-home-world.md) layout and parts · [T-004](../design/ideas/T-004-functional-buildings.md) buildings · [T-006](../design/ideas/T-006-slots-and-ways.md) grid and ways · [T-007](../design/ideas/T-007-the-numbers.md) numbers · [C-001](../design/ideas/C-001-specialists.md) specialists · [C-002](../design/ideas/C-002-the-danger.md) Danger and Purpose. **The files ending in `-claude.md` and `-chatgpt.md` are only a record.** They still describe a game that builds by itself, which the director rejected (92).
