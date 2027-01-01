# T-006 · Claude's answer: slots and ways

> Written before ChatGPT delivered J-016, and merged only together with it. **All of it is a proposal, and every number is a guess.** The pictures are diagrams, not art. They come from `node design/home/slots.cjs`. Nothing was built or played.

## In short

1. **Only buildings, stairs and lifts fill slots.** Floors and piers lie on the lines between the slots and take no room.
2. **Everything on the same unbroken floor is connected.** People walk in front of the buildings, so nothing ever blocks a way.
3. **You place buildings. The game adds floor, piers and the cheapest way,** shows the price, and you turn the wheel for another way.
4. **Nothing ever collapses.** What carries something cannot be taken away.

![Clicking in](../home/9-clicking-in.png)

## 1. The slots

A slot is 48 × 48 pixels. It is invisible until you hold something.

| | Where it lies | Takes slots |
|---|---|---|
| **Building, side room** | In the slots | All of its own |
| **Lift** | In a column, 1 wide | 1 for each level |
| **Stair** | 1 across for 1 up, at most 3 at a time | The whole square, so 3 × 3 for 3 up |
| **Deck** | On the line **under** the slots | None |
| **Bridge** | On the line, at most 3 wide, without piers | None |
| **Pier** | On the upright line **between** two slots, up to 3 high | None |
| **Arch** | New street at either end, 4 wide | Adds 4 columns |

**The street** is the lowest floor, 12 slots on each side. **Nobody builds** in the gap, on the pylons, on the main stair or its landing, at any height. No floor lies higher than 6 at first, later 9 with better lifts. Then even a building of 3 ends at the tips of the Grand Void, 12 up.

## 2. Clicking in

You drag a building, and its outline jumps to the nearest place where it fits, at most one slot away. If two places are equally near, it prefers in this order: on a floor that is already there, flush against a neighbour, towards the main stair.

You see the outline, everything the game will add, and one price: *Archive 30 + 11*. If a neighbour matters, as with the Hinge House, both light up. Click once, and it all stands.

## 3. Standing

- **The street and the decks carry buildings, lifts, stairs and piers.** Roofs and bridges carry nothing.
- **A deck needs a pier at most every 4 slots** and may reach 1 beyond the last.
- **A pier stands on the street or on any deck.** It cannot pass through a building, only between two.

**The known kink disappears.** Over Glasshouse 4, Hinge House 2 and Archive 4, the piers stand on the lines 0, 4, 6 and 10. If a pier took a slot of its own, there would be no place for it, and a closed street could never be built over.

**It always works:** nothing is wider than 4, so above any row there is a free line at least every 4 slots. A building from another world that is wider than 4 must therefore carry itself.

## 4. The ways

**There is no road to lay.** The front edge of every floor is the road. The game asks one question:

> Can I get from this floor to the street over floors, bridges, stairs and lifts?

- Two pieces of floor side by side on the same level are one floor.
- A bridge joins two floors on the same level.
- A stair joins the floor at its foot with the floor at its head.
- A lift joins every floor that touches it, left or right. You can walk past it.
- The street and the landing of the main stair are one floor. So both sides are always connected.

**Yes:** lights and work. **No:** people still live there, but the building does not work and its door stays shut (43). Distance and crowding do not count.

## 5. The smart system

When you place something, the game decides in this order, and always the same way:

1. **Does it fit?** Free slots, not in the forbidden places, not too high.
2. **Does it stand?** If floor is missing, it adds deck below. The deck grows left and right only as far as the next line where a pier can stand. Piers that are already there are used.
3. **Can it be reached?** If not, it compares: a bridge to a reached floor, lengthening a lift, a stair, a new lift. **The cheapest wins.** If two cost the same, the one that takes less room.
4. **You decide.** The wheel goes through the other ways. You can also draw every part yourself.

**When it says no,** it marks exactly one thing in red, the nearest obstacle: *"The lift needs this column"*. A missing way is not a no. You may build first and connect later.

**What joins by itself:** decks grow together, a lift gets a stop wherever a floor touches it, ends become middles, and empty slots under a deck get a dark wall. So the city looks like one mass and not like shelves.

## 6. Changing things

- **Move a building:** free, but it does no work for one turn. Its floor stays. You can swap two buildings of the same size in one stroke.
- **Take a part away:** you get all its iron back. Parts are for trying out.
- **What carries something cannot be taken away.** The game shows what stands on it.
- **A way can be taken away.** First you see which buildings go dark.
- **Building in between** works wherever the slots are free. Nothing is ever pushed aside by itself.
- **Undo** everything until the end of the turn.

So nothing collapses, and no mistake is for good.

## 7. Growing

| | Iron |
|---|---|
| Deck | 1 for each slot of width |
| Pier | 2 |
| Bridge | 1 for each slot |
| Stair | 1 for each level |
| Lift | 4 for each level |
| Arch | 12, and 4 more for each further one on the same side |

These are the prices in T-003, counted by the slot. A first deck over a Foundry costs 8, with a stair 11, with a lift 20.

- **The stair is cheap but takes 3 slots of street. The lift is dear but takes 1.** So the stair comes first, and when the street is tight, you replace it and get its iron back.
- **Upward** gets cheaper with every building that shares a lift, but it ends at the highest floor.
- **Outward** never ends, but every arch costs more.
- **Room is tight after the sixth building.** The street has 24 slots, and three buildings take 12. That is when the Hinge House begins to matter.

## 8. Three cities

![Three cities](../home/10-three-cities.png)

| | Buildings | Parts | Iron for parts |
|---|---|---|---|
| **First turn** | 3 | None | 0 |
| **Middle** | 7 | Deck 10, 4 piers 8, lift 12 | 30, beside 130 for the 4 new buildings |
| **Late** | 13 | West: decks 20, 8 piers 16, lift 24. East: decks 16, 7 piers 14, lift 12, stair 3, bridge 3, arch 12 | 120, beside 310 for the 10 new buildings |

Counted by hand: every deck has its piers at most 4 apart, no pier goes through a building, and every floor reaches the street. In the late city the upper Glasshouse in the east goes down the stair, along the deck and down the lift. The one on the new arch crosses the bridge to the same lift.

**With nothing in store** the first new building goes onto the street and needs no part. So 78 cannot leave anybody stuck.

## 9. The pictures

The game picks the right piece by looking at the neighbours. It needs few:

- **Deck:** left end, middle, right end
- **Pier:** foot, shaft, head. About 16 pixels wide in the full view, not 48
- **Stair:** foot, one step piece, head, in both directions
- **Lift:** foot, shaft, top, a stop to the left, a stop to the right, the car
- **Bridge:** left end, middle, right end
- **Arch,** and the **dark wall** for empty slots

**For the buildings:** a deck hangs about 8 pixels down over the slots below it. So the top 8 pixels of a building 3 high must be plain.

## 10. The weakest

- **People walk in front of everything.** It takes every labyrinth away, and with it some of the puzzle. What remains is room and iron.
- **The stair may never be right** once the lift is affordable. Then it is only the beginner's way.
- **Floors every 3 slots may look like a shelf.** Floors can lie at any height, but the game will mostly suggest 3.
- **A lot of green at once.** If the game adds ten pieces, the player may not see why. Then it should add them one after the other, in half a second.
