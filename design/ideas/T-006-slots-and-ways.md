# T-006 · How do the buildings click together, and how does everything connect?
STATUS: OPEN. The direction is decided (84). Both have answered, and there is [one joint proposal](#together). H11 to H13 are answered (85 to 87), lifts run outside (89), nothing builds itself (92), you build from below (94). The limits are working values until the director changes them

- **Problem:** building should feel like Lego. But everything must stand, and everything needs a way to the ground floor (43). Nobody should have to fiddle with single steps.
- **What you see:** you hold a Foundry over the city. It clicks into place, and you see what it still lacks. *Changed by 92: at first the missing parts were to appear by themselves.*
- **Touches:** 13, 14, 16, 43, 53, 69, 76, 79, 82, 83. It continues [the parts of T-003](T-003-home-world.md#the-parts).
- **On paper only** (35). No look (67).

The director on 1 January 2027: *"work on the layout of the base and the mechanics of it all. should be sort of invisible little square slots where buildings fit in like legos, but there should be a smart system so that everything connects, the roads/stairs/lifts etc work and so forth"*

**What is given:** the six buildings with their sizes in [BUILDINGS.md](../../docs/BUILDINGS.md), the side room of 2 × 2, a slot of 48 × 48 pixels, and that connecting parts cost a little iron (82).

**ChatGPT and Claude design this together (66).** Each answers **before** it reads the other's answer.

1. **The slots.** What fills a slot, and what does not? Where exactly do floors, piers, stairs, lifts and bridges lie in the grid? Where can nobody build?
2. **Clicking in.** You drag a building over the city. Where does it snap to, what does it prefer, what do you see?
3. **Standing.** What carries what? *A known kink:* Glasshouse 4, Hinge House 2 and Archive 4 stand side by side without a gap. A pier is 1 wide, and a deck reaches 4. How does a deck get over these ten units?
4. **The ways.** When is a building connected? Where do people walk? What is a road here? Write the rule so exactly that the game can always answer yes or no.
5. **The smart system.** What does the game add by itself when you place something, in which order does it choose, and how do you change its choice? When does it say no, and how does it show why?
6. **Changing things.** Move, swap, remove, build in between. What happens to what stands above or behind it? Can something collapse or be cut off?
7. **Growing.** How does the city get upward and outward? What makes upward worth it, and what outward? When does room get tight?
8. **Three cities.** Lay out the first turn, a middle city and a late one in slots, and check each by your own rules. Count the iron.
9. **The pictures.** Which single pieces does the art need, so that everything joins without a seam?
10. **The weakest.** Where will it annoy the player?

## ChatGPT

[Its full answer](T-006-chatgpt.md), from [J-016](../../coordination/jobs/J-016-slots-and-ways.md).

## Claude

[Its full answer](T-006-claude.md), with diagrams.

## Together

*Put together by Claude. ChatGPT has not yet seen it. ✔ is decided, **everything else is a proposal, and all prices are guesses.** Nothing was built or played.*

![Ten buildings by the joint rules](../home/11-together.png)

### What both wrote without knowing of each other

- **You place the building, and the game adds the rest.** *Rejected by the director (92): you place every part yourself.*
- **The front edge of every floor is the road.** People walk past the buildings, so a building never blocks a way.
- **Floors, piers and bridges take no slots.** Only buildings, side rooms, stairs and lifts do.
- **Nothing collapses, and nothing is pushed aside** without asking. Parts give their iron back.
- **A stair is cheap but takes three slots of street, a lift is dear but takes one.** *Changed by 89: a lift takes none.*

### Where they differed, and what is proposed

| | ChatGPT | Claude | Proposed |
|---|---|---|---|
| **Piers** | In a row of their own **behind** the buildings | On the lines **between** the buildings | **Behind.** Then a building may stand anywhere, and there is always room for a pier |
| **Upper piers** | Exactly above a lower pier, down to the street | Anywhere on a deck | **Exactly above.** One sees where the weight goes |
| **Seeing the piers** | A small mark on the floor above each. While you build, walls fade | They stand in the open | **ChatGPT's mark,** and in empty slots one sees the pier itself |
| **How high** | Up to the tips of the Grand Void. Above 6, a second lift | The highest floor is 6, later 9 | **Up to the tips,** 12 slots, with a second lift |
| **A lift costs** | 12, whether 3 or 6 high | 4 for each level | **12.** Simpler, and it rewards building on above it |
| **A deck costs** | 4 for every started 4 slots | 1 for each slot | ✔ **2 for each slot** (96). Nobody has to count in fours |
| **Without a way** | Not possible | Possible, but the building is dark | ✔ **Possible, but dark** (85) |
| **New street** | Always the same price | Each stretch dearer | ✔ **Each stretch dearer** (86) |

### The rules in order

> **[BASE-RULES.md](../../docs/BASE-RULES.md) counts.** Since 2 January 2027 a stair also takes no slot, and it can go straight up (106).

1. **The slots.** 48 × 48 pixels, 12 to each side of the old street, 12 high. The seven slots in the middle stay free at every height, for the gap, the pylons and the stair. They are seen only while you build.
2. **Fitting.** A building clicks to the nearest place where it fits, less than one slot away. If two are equal, the one closer to the gate, then the lower one. If that place is blocked, it stays there and shows what is in the way. Floors, piers, bridges, stairs and lifts click in the same way. Nothing jumps to a distant gap.
3. **Standing.** Under every slot of a building there is street or deck. A deck rests on at least two piers, at most 4 slots apart, and reaches at most 1 beyond the last. A pier is at most 3 high from floor to floor. Roofs, bridges and stairs carry nothing.
4. **Ways.** Two floors are connected if they touch on the same level, or through a bridge (up to 3 wide), a stair (up to 3 high) or a lift (up to 6 high). ✔ A lift runs in front of the buildings on a line of the grid and takes no slot (89). It must not cover a door or a moving part. A bridge or a stair needs street or deck at both ends, a lift is not enough. A lift stops at every floor that touches it. A stair joins only its two ends. From every door one must reach the main stair. Distance does not count. ✔ A building without a way may stand, but it is dark and does not work (85).
5. **Placing.** ✔ You place every part yourself. The game never adds, chooses or pays for one (92). You draw a part in one stroke: a pier up from the floor, a deck from its one outer end to the other, a bridge, a stair or a lift from floor to floor. Ends that meet join at once. ✔ You build from below (94): first piers, then the deck, then the building. The way can come before or after. ✔ All strokes together are one plan (98): the tool stays in your hand, you can undo each stroke, and you pay the whole sum once.
6. **Saying no.** It marks the slot that is in the way, or the place where a pier or a deck is missing, and the iron you lack. It only shows this and builds nothing. A missing way is never a no: you may place the building and connect it later (85). Neither is a roof tip over a door (93): a small mark on the walk shows where the door is.
7. **Changing.** You judge the whole new city before you confirm it. Until then the old one goes on. ✔ A pier or a deck cannot be taken out while something rests on it, and the game shows what does (94). If you take out a way, you see which buildings go dark. ✔ Moving a building is free (87). Its new place needs street or deck first, and its old parts stay where they are until you take them out (94). You can also swap two buildings that both stand.
8. **The Hinge House** needs a building 4 wide directly on each side, on the same level, each with its part inside. A side room or an empty slot between them breaks the pair.

### Checked by hand

- **ChatGPT's three cities are right:** Claude recalculated the fits, piers, ways and sums. They cost 0, 101 and 332 iron, including the buildings.
- **The late one in the picture,** by the joint prices of that day, with a deck at 1: decks 28, eleven piers 22, one lift 12, one bridge 3, one stair 3. That is **68 iron for parts** for ten buildings. ChatGPT counted 72.
- **Claude's own diagrams** have the piers between the buildings. With the piers behind, they stand too, with one exception: in the late city the bridge in the east begins at a lift. By the joint rule it needs a piece of floor there.

### For the art

- **The pier stays one slot wide** and stands behind the buildings, as in [BUILDINGS.md](../../docs/BUILDINGS.md). Every floor gets a small mark above it.
- **A deck hangs about 8 pixels down.** The tips of the lower buildings may cross in front of it, up to 24 pixels, as in the delivered art.
- Every floor, stair and lift is made of pieces of one slot, with ends that vanish where they join. [ChatGPT's list](T-006-chatgpt.md#9--what-i-would-draw-separately) has them all.

### What can still annoy

**You cannot see what a hidden pier carries** (ChatGPT). While you hold something, the game shows one line of weight down to the street and one line of light home to the stair.

**Building upward takes several strokes** (Claude). A first building above the street needs two piers, a deck and a stair or a lift before it works. That is why every part is one stroke, however long it is.

## Three choices for the director

**H11 · Can a building stand without a way?** **A** no. The game always builds a way with it, and the last way cannot be taken out (ChatGPT) · **B** yes, but it stays dark until it has one (Claude). *Claude now recommends A. It is simpler, and it is what 43 says: everything needs a way.*

**H12 · Does new street get dearer the further out it goes?** **A** no, always about 8 iron for 4 slots (ChatGPT) · **B** yes, 8, then 12, then 16 on the same side (Claude). *Claude recommends B. With A there is always cheap room, and then nobody needs upper floors or the Hinge House.*

**H13 · What does it cost to move a building?** **A** nothing · **B** one turn of its work, but no iron. *Claude recommends B. With A one could rearrange the city every turn. ChatGPT names the lost turn only for moving an added part.*

"Yes to the rest" accepts the rules above. The prices stay open in any case.

## Director

On 1 January 2027: *"h11 B h12 B h13 A"* (85, 86, 87). The rest was not mentioned and stays open.

### What follows from the answers

*Claude's proposals. ChatGPT has not seen them.*

- **A dark building has nobody in it.** Its 200 people move in when the way is there. Until then it brings no crew and eats nothing. Its Danger counts from the day it is built.
- **Work in progress moves along.** A mask that is half mended stays half mended.
- **An added part moves for free too.** Until now that was to cost one turn of work. It would be odd if the small part cost more than the whole building.
- **The Hinge House keeps its neighbour, not its side.** Otherwise one could swap the two neighbours for free instead of turning the floor, and the crew for turning would be pointless. If that neighbour leaves, the floor has to be turned again.

### What the chosen art changes

The director and ChatGPT settled the look on the same day (88 to 90).

- **A lift takes no slot.** A stair is still the cheapest way for one step up or down. For three levels the lift now also saves room, and only its price speaks against it.
- **The drawn city follows these rules.** Claude checked the [layout from 3 to 21 buildings](../../art/source/weighhouse-parts/layout/growth.json): nothing overlaps, every floor has its piers, every pier stands on another or on the street, and every floor reaches the street. No lift covers a door, but one runs across the moving jaws of a Workshop A in the east.
- **Tall roofs can cover the door above.** Claude measured all pairs of buildings 4 wide, one straight above the other. The fan of Archive C hides the door of nearly every building above it. Foundry A, Foundry C, Mask House A, Workshop C and Archive A do it in one case each. That is accepted (93).

**H14 · Who picks the variant of a building, A, B or C?** **A** the game picks one that leaves the door and the work above it visible, and you can switch it at any time for free · **B** you always pick yourself · **C** chance. *Claude recommended A.*

On 1 January 2027: *"h14 C"* (91).

**The tips of a roof always cross in front of the floor above** (93), also where they cover a door or a moving part. Claude had proposed to draw them behind in those cases. The director: *"no, tips in front, behind doesn't make any sense"*. If a covered door bothers you, moving the building is free (87).

![Left in front, as decided. Right behind, rejected](../home/12-roof-tips.png)

### No automatic building

On 1 January 2027, to the rules above: *"no automatic building"* (92). Claude changed rules 2, 5, 6 and 7 to fit. ChatGPT has not seen the new version. The two full answers by ChatGPT and Claude still describe the automatic way and are only kept as a record.

On the same day, to the three new rules in 5 and 7: *"yes, build from below. yes again. yes"* (94). The limits were not answered. They stay as they are until the director wants them changed.

**ChatGPT checked the new version** in [J-018](../../coordination/jobs/J-018-the-numbers.md) and supports building by hand. Its additions are worked into the rules: drawing a deck by its outer ends, otherwise nobody could draw the overhang, one plan with one payment, the mark for a hidden door, swapping two buildings, and floor at both ends of a bridge. One more: **the variant is drawn before you place a building and stays when you cancel,** so that nobody draws again and again until they like it.

The numbers are in [T-007](T-007-the-numbers.md#together).
