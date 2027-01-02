# T-007 · What does everything cost, and how fast does a city grow?
STATUS: OPEN. Both have answered, and there is [one joint proposal](#together). H15 and H16 are answered (95, 96), food is tighter (97). All numbers are first values

> **Changed on 2 January 2027 (105):** there are no crews any more, and a Foundry makes 12 iron instead of 20. [BASE-RULES.md](../../docs/BASE-RULES.md#7-one-shift) counts. Where this page speaks of crews, it is a record.

- **Problem:** the rules of the base are settled, but every price is a guess, and the guesses come from different pages. Nobody has checked them together.
- **What you see:** you have 40 iron. A new Foundry on the street, or a floor above it for later?
- **Touches:** 28, 32, 36, 37, 74, 76, 77, 78, 80, 81, 82, 85, 86, 87, 92, 94.
- **On paper only** (35). No simulation and no automated players. Follow the turns by hand.

**ChatGPT and Claude design this together (66).** Each answers **before** it reads the other's answer.

## What is given

- Six buildings (83). Glasshouse, Foundry and Mask House stand on the first turn (77), without iron for a further building (78).
- Mending takes 2 turns, a new specialist 3 (74). No building costs lore (80). Each lesson costs more than the last (81).
- Decks, piers and stairs cost a little iron, a lift more (82). New street gets dearer further out (86). Moving a building is free (87).
- Danger grows when you build and cross (32) and makes everything slowly worse (37). Without discoveries the Purpose runs out (36).

## Today's guesses

| What | Guess | From |
|---|---|---|
| A building | 30 iron, the Workshop 40 | [T-004](T-004-functional-buildings.md#the-list) |
| Each building | Brings 1 crew, eats 10 food, +2 Danger | T-004, [C-002](C-002-the-danger.md) |
| Glasshouse, Foundry | 60 food with 2 crews, 20 iron with 1 | T-004 |
| Mask House | 20 food for somebody new, 10 lore for a mended mask | T-004 |
| Archive | 20 lore from each discovery | T-004 |
| Workshop | 10 iron, and lore or a special material | T-004 |
| Academy | 10 iron to fit, then 20, 30, 40 lore | T-004 |
| Small bed, side room | 10 iron each, the side room +1 Danger | [T-006](T-006-chatgpt.md), T-004 |
| Pier, deck, bridge, stair, lift | 2 · 1 for each slot · 3 · 3 · 12 | [T-003](T-003-home-world.md#the-parts), T-006 |
| New street, 4 slots | 8, then 12, then 16 | 86 |

## The questions

1. **The start.** How much food, iron and lore does a new city have?
2. **Buildings.** What does each cost? Always the same, or dearer with each one?
3. **Connecting parts.** Are the prices right now that the player places each part? What do you get back?
4. **Street or upward?** When is which better? Name a case for each.
5. **Added parts.** Small bed, side room, Academy, lessons. When is an added part better than a second building, and when not?
6. **The pace.** On about which turn come the fourth building, the Archive, the first upper floor, the Hinge House? How many buildings has a city after 20 turns?
7. **Fear of building.** Does +2 Danger for each building leave building worthwhile?
8. **Twelve turns by hand.** One player builds as fast as possible, one crosses often and builds little. Show food, iron, crews, buildings and Danger for each turn.
9. **The leak.** Where can a player get something for nothing, get stuck, or find one answer that is always best?
10. **The three numbers** that matter most, if only three may be changed later.

## ChatGPT

[Its full answer](T-007-chatgpt.md), from [J-018](../../coordination/jobs/J-018-the-numbers.md), with a check of the building rules.

## Claude

[Its full answer](T-007-claude.md).

## Together

*Put together by Claude. ChatGPT has not yet seen it. ✔ is decided, **everything else is a proposal.** Both followed twelve turns by hand. Nothing was built, played or simulated. Claude recalculated every row of ChatGPT's two tables: they are right.*

### What both found without knowing of each other

- **With today's guesses, Foundries pay for more Foundries.** One pays for itself in a turn and a half, and the city explodes.
- **+2 Danger for each building is right.** It alone sets how large a city can become: about 18 buildings without help from other worlds, about 16 with the lower harvest (97). Crossings bring that end closer.
- **The same parts at the same prices:** pier 2, bridge 3, stair 3, lift 12. Parts return all their iron.
- ✔ **You draw a whole plan and pay once** (98). Nothing is added for you, but nobody should pay piece by piece.
- **An added part is for when a crew or room is missing,** a second building for when you need more for good.

### The numbers

| What | Proposed | From |
|---|---|---|
| **The start** | 30 food, 20 lore, ✔ no iron for a building (78), so 0. Danger 0, Purpose 10, three healthy specialists | ChatGPT. 30 food is exactly one meal |
| **A building** | 30 iron, the Workshop 40. ✔ Only Foundries get dearer (95): the second 40, the third 50, the fourth 60 | ChatGPT |
| **Each building** | Brings 1 crew, eats 10 food, +2 Danger | Both |
| **Glasshouse** | **50 food** with 2 crews. ✔ Less than before (97), when it was 60 | Claude |
| **An expedition** | **5 food for each person** who goes. ✔ A small amount (97) | Claude |
| **Foundry** | 20 iron with 1 crew | Both |
| **Mask House** | 10 lore to mend, 20 food for somebody new | Both |
| **Archive** | 20 lore from each discovery, whatever the Danger | ChatGPT. Otherwise a single missing point would block a lesson |
| **Workshop** | 10 iron, and 10 lore or a special material | ChatGPT |
| **Small bed** | 10 iron. Inside, 25 food with 1 crew | Both, then lowered with the Glasshouse |
| **Side room** | 10 iron, +1 Danger | ChatGPT. Claude had 20, but then a new Glasshouse is almost always better |
| **Academy** | 10 iron, lessons 20, 30, 40 lore and so on | Both |
| **Pier, bridge, stair, lift** | 2, 3, 3, 12 | Both |
| **Floor and new street** | 2 for each slot of floor. New street 8, 12, 16 for every 4 slots on a side. ✔ Both ways stay worth it (96) | Claude |
| **Taking away** | Parts and the outermost street return what they cost. Buildings return nothing, and their Danger stays | ChatGPT for the street |

### How a turn is counted

1. **In the morning** you plan, build and assign. What you confirm works the same day. *(ChatGPT's order. In Claude's it worked one turn later, and that only feels slow.)*
2. **The Danger** of new buildings and of the crossing is added.
3. **Harvest and work,** less the Danger in percent. The game counts tenths and shows whole numbers.
4. **The evening meal,** 10 food for each building with people in it.

**A building that never had a way** is an empty shell: nobody works, nobody eats. **One that you cut off** still has its people. They do not work, but they eat (ChatGPT). So nobody saves a meal by taking the stair away for a night.

### The pace

| | Turn |
|---|---|
| Fourth building | 2 to 3 |
| Archive | 2 to 5, after the first discovery |
| First upper floor | 7 to 14 |
| Hinge House | 10 to 16 |
| After 20 turns | 6 to 8 buildings for whoever crosses all the time, 10 to 12 for a mixed city, 14 to 16 for whoever mainly builds *(guessed anew after 97)* |

### What can still go wrong

- **Food was plentiful.** In all four tables about 100 or more lay in store after twelve turns. The director wants it tighter (97), see [below](#food-made-tighter).
- **Iron piles up for whoever only crosses** (ChatGPT's second city has 59 left and little to buy).
- **The second Foundry stays the obvious first purchase** for whoever only builds.

## Two choices for the director

**H15 · Which buildings get dearer, the more you have?** **A** only Foundries: the second costs 40, the third 50, the fourth 60. All others always cost 30 (ChatGPT) · **B** every building costs 10 more than the one before, so the twelfth costs 110 (Claude). *Claude now recommends A. With B, a hungry city might have to pay 90 for the Glasshouse that would save it. B would slow down a large city more.*

**H16 · Where does the city mostly grow?** **A** upward. Floor costs 1 for each slot, and new street 8, 16, 24. Once the first floor stands, more of it is always cheaper than any new street (ChatGPT) · **B** both ways. Floor costs 2 for each slot, and new street 8, 12, 16. Then the first stretch of street on each side is the cheapest place, and later more floor is (Claude). *Claude recommends B, because the city is to grow outward too (8).*

"Yes to the rest" accepts the other numbers as the first values to build with. They can change once it can be played.

## Director

On 1 January 2027: *"h15 A h16 B. let's make food generation numbers lower and add a small fee of food to expedition too. planning is nice too"* (95 to 98). The other numbers were not mentioned. They stay as working values.

### Food, made tighter

*Claude's numbers. ChatGPT supports them as working values ([J-020](../../coordination/jobs/J-020-lessons-at-home.md)).*

- **A Glasshouse gives 50 food instead of 60.** One crew in the fields feeds two and a half buildings instead of three.
- **Each person who goes takes 5 food along.** So a party of two eats as much as a whole building, and one person costs half of that. You pay when they leave, also if they turn back at once.
- **Whoever has no food cannot send anybody.** That is no trap: crews can always go to the fields first.

Claude followed the same two players again, with a party of two, all new prices, and the same luck on their journeys.

| | Mainly builds, 5 journeys | Crosses every turn |
|---|---|---|
| **Food before, after turn 12** | 212 | 101 |
| **Food now** | **38**, never under 28 | **47**, never under 27 |
| **Buildings** | 11 instead of 12 | 6 instead of 5, because a second Glasshouse is needed |
| **Crews in the fields** | 6 of 10 | 4 of 6 |
| **Iron, Danger** | 71, 26 | 48, 30 |

<details><summary>Every turn, food / iron</summary>

| Turn | Mainly builds | Bought | Crosses every turn | Bought |
|---|---|---|---|---|
| 1 | 50 / 20 | | 39 / 20 | |
| 2 | 70 / 40 | | 47 / 39 | |
| 3 | 68 / 38 | Foundry 40 | 43 / 27 | Archive 30 |
| 4 | 54 / 45 | Glasshouse 30 | 38 / 45 | |
| 5 | 28 / 50 | Archive 30 | 64 / 15 | Glasshouse 30 |
| 6 | 44 / 37 | Street 8, Workshop 40 | 46 / 32 | |
| 7 | 60 / 47 | First floor above 24 | 27 / 48 | |
| 8 | 44 / 51 | Glasshouse 30, and 20 food for somebody new | 35 / 24 | Workshop 40 |
| 9 | 48 / 84 | | 41 / 29 | One thing to carry 10 |
| 10 | 40 / 76 | Street 8, Foundry 50 | 45 / 44 | |
| 11 | 47 / 66 | Floor 6, small bed 10, Academy 10, Hinge House 30 | 47 / 34 | Academy 10 |
| 12 | 38 / 71 | Floor 10, second Mask House 30 | 47 / 48 | |

</details>

**Why not lower still:** with 40 food from a Glasshouse, whoever crosses every turn has nothing left after turn 4, before a second Glasshouse can be paid. With 50 food and 10 for each person, the fourth party cannot even pay when it leaves. *(Corrected by ChatGPT.)*

**What follows for the Danger:** three founding buildings with one Glasshouse can no longer feed themselves above Danger 40. Before, that was 50.

**Left out for now:** the warmth of a Foundry for a neighbouring Glasshouse ([T-003](T-003-home-world.md#where-they-differed-and-what-is-proposed)). It would give back the food that was just taken away.
