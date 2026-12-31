# Encounter index

[Crossings](README.md) · [Rules](Rules.md) · [City](City.md) · [Encounter index](Encounter-index.md)

**Full spoilers.** Choose any world or gift below. Each world opens with its first visit, return conditions and a route to a lasting gift. Follow the links in each choice table to read the next scene. All player-facing passages, teasers, Listening House signals, observations, specialist readings and choice labels come directly from the shipped [story data](../../Source/Crossings/story.js). The notes and summaries describe their use in play.

## Coverage

| World | Nodes | Decisions | Choices | Outcomes | Clues | Role gates | Force checks | Starts | Paths |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Red Thread](01-Red-Thread.md) | 33 | 12 | 36 | 21 | 12 | 10 | 1 | 4 | 39 |
| [The Ninth Kiln](02-The-Ninth-Kiln.md) | 31 | 14 | 45 | 17 | 14 | 10 | 3 | 5 | 89 |
| [The Nail Sea](03-The-Nail-Sea.md) | 25 | 13 | 42 | 12 | 6 | 10 | 4 | 4 | 72 |
| [Honeydark](04-Honeydark.md) | 32 | 16 | 53 | 16 | 5 | 10 | 1 | 4 | 98 |
| [Saffron Bridge](05-Saffron-Bridge.md) | 35 | 15 | 47 | 20 | 14 | 10 | 0 | 6 | 113 |
| [The Second Sea](06-The-Second-Sea.md) | 36 | 19 | 60 | 17 | 13 | 12 | 2 | 5 | 235 |
| **All six** | 192 | 89 | 283 | 103 | 64 | 62 | 11 | 28 | 646 |

Each decision has two to four choices. Force checks have separate success and failure targets. The 64 clues count specialist readings. There are also 24 general observations and six advance signals. A start is a distinct initial scene, including return visits. A path is a distinct sequence of nodes across starts, assuming the player can afford the actions. Different actions that lead through the same nodes count once. Outcome counts refer to story nodes. Withdrawal is a separate system action.

## Lasting gifts

| Gift | Acquisition scenes |
| --- | --- |
| Tide kin | [The moving knot](01-Red-Thread.md#the-moving-knot) · [A song for two](01-Red-Thread.md#a-song-for-two) · [A place on the rope](01-Red-Thread.md#a-place-on-the-rope) · [The sixth share](01-Red-Thread.md#the-sixth-share) · [One long breath](01-Red-Thread.md#one-long-breath) · [A new stitch](01-Red-Thread.md#a-new-stitch) |
| Freight stamp | [The whistle restored](02-The-Ninth-Kiln.md#the-whistle-restored) · [Bread for girders](02-The-Ninth-Kiln.md#bread-for-girders) · [Payment in full](02-The-Ninth-Kiln.md#payment-in-full) · [Nine generations of bread](02-The-Ninth-Kiln.md#nine-generations-of-bread) |
| Hinge dies | [An absent family](02-The-Ninth-Kiln.md#an-absent-family) · [A hundred empty hooks](02-The-Ninth-Kiln.md#a-hundred-empty-hooks) |
| Salt calendar | [The missing seventh](03-The-Nail-Sea.md#the-missing-seventh) |
| Honeydark graft | [An orchard in two worlds](04-Honeydark.md#an-orchard-in-two-worlds) |
| Gill filter | [A dry breath](04-Honeydark.md#a-dry-breath) |
| Sun garden | [The double harvest](05-Saffron-Bridge.md#the-double-harvest) · [A loom for the roof](05-Saffron-Bridge.md#a-loom-for-the-roof) · [Another chair at the table](05-Saffron-Bridge.md#another-chair-at-the-table) |
| Far window | [The newest citizens](06-The-Second-Sea.md#the-newest-citizens) · [A voice at either end](06-The-Second-Sea.md#a-voice-at-either-end) · [A pair of blue eyes](06-The-Second-Sea.md#a-pair-of-blue-eyes) · [A permanent address](06-The-Second-Sea.md#a-permanent-address) · [A change of escort](06-The-Second-Sea.md#a-change-of-escort) |

See [Rules](Rules.md#lasting-gifts) for the effects and conditions of each gift.

## Specialist access

| Role | Role-dependent choices | Specialist readings |
| --- | --- | --- |
| Reader | 18 | 13 |
| Scout | 9 | 17 |
| Mason | 17 | 14 |
| Medic | 13 | 13 |
| Warden | 5 | 7 |

In addition, eight choices test force 3 and three test force 4. Failing a test sends the party to a different node. The delegation can inspect a clue and choose an unrelated option.

## How to update these records

Run the following command from this directory in the extracted handover, using Node.js 18 or later.

```sh
node extract.cjs
```

This runs the shipped story test, then replaces this index, the six numbered chapters and the city catalogue. Review the hand-written interpretation and the six example paths if the script changes. The implementation and the game tests remain in [Source/Crossings](../../Source/Crossings/README.md).
