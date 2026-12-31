# C-004 · How an expedition is generated
STATUS: OPEN

Decided: every world is unknown and new (40). An expedition is a small role-playing adventure with choices in words and deeds. Specialists reveal extra options or change the chances. You should almost never see the same one again, and that needs a complex generator (41). You choose who goes before you know anything (42). **How the generator works is Claude's proposal.** It builds on ChatGPT's catalogue [G-001](G-001-alien-worlds.md) and on the devkit's [Generation.md](../../devkit/Docs/Generation.md).

- **Problem:** a list of written situations runs out, however long it is. So the situation itself must be generated.
- **What you see:** the gap opens. You know who stands beside you, and nothing else.
- **Touches:** 5, 6, 7, 11, 24, 29, 36, 40 to 46.

**The game knows everything before the first choice. The player knows nothing.** The truth is fixed at the start, so clues never lie. You may load whenever you like (56), but the same gap then opens on the same world. Nobody can fish for a kinder one.

## The six steps

### 1. The place and its people

Drawn from the variables in [Claude's check of G-001](G-001-variables-checked.md): the kind of place, who is there, their body, how they speak, how they meet strangers, what happened here, and one thing that exists nowhere else.

### 2. The knot

The heart of the adventure is not picked from a list. It is tied from six parts:

| Part | Examples |
|---|---|
| **Who** | One to three sides from step 1 |
| **Wants what** | Get somebody back, be left alone, keep something running, be forgiven, find an heir |
| **What stands in the way** | A law, a broken machine, a feud, a body that cannot reach, shame |
| **What presses** | The tide, a hunger, a vote, a dying light, a hunt |
| **What is hidden** | They caused it themselves. The enemy is right. It is already too late. The helper is the thief |
| **What it has to do with you** | You are mistaken for somebody. You carry what they need. You are the only witness |

Each part says what it needs. "The tide" needs a shore, "a vote" needs a people. What does not fit is drawn again. With only 12 wants, 12 obstacles, 10 pressures, 12 secrets and 8 links to you, there are about 138,000 knots on paper. Most of them will not fit together, and two different knots can still feel alike. So the number promises nothing by itself.

### 3. The scenes

Five to eight, or two to four in a small or empty world (47), in an order that changes: threshold, first step, meeting, a turn when something hidden comes out, turn back or go deeper, the end. Not every expedition has a meeting, and not every one has a turn.

### 4. The options

The options come from **what is there**, not from a fixed list for each scene:

- **from the place:** a rope hangs there, so it can be climbed, cut or repaired
- **from the people:** they want something, so you can offer, ask, promise, refuse or threaten
- **from what you found out:** a secret you know becomes something you can say
- **from whom you brought:** an extra option, or a better chance

Two to five options at a time, and always one way home.

### 5. What follows

Each option changes a fact, and the people react to the fact by what they want and what turns them. Nobody writes "if A, then B" for every case. If you cut the rope, everything that hung on it falls, whoever it belongs to.

### 6. What comes home

It depends on the place and on what happened there (45):

| How often | What |
|---|---|
| **Usually** | Food, iron or lore, and special materials that only such places have (48) |
| **Often** | A trace, a remedy, something learned, a friend, a wound |
| **Rarely** | A special building, something unlocked, or a new ability for a building you already have |

## So that nothing comes back

- The same want, obstacle and secret never meet twice in one city.
- A single part rests for ten expeditions after it was used.
- **Each larger search (38) brings new parts into play** that could not appear before.
- Every world has one thing that exists nowhere else.
- Sentences come from a large stock, and an AI may phrase them anew (49, [C-006](C-006-the-words.md)).

## So that a blind choice is fair

You send people without knowing where (42). Therefore:

- **Each world has something for at least five of the six specialties.** Two different specialists always find at least one extra option, a single one nearly always. Whoever goes alone risks less, and also sees less (50).
- **Harsh places wear people down (51).** Every scene there lowers all chances by 5, and afterwards they rest one turn longer. The threshold shows that a place is harsh.
- The world never changes because of whom you sent. Only what they notice changes.
- There is always a way on without the right specialist. It is dearer or riskier.

## One example, tied by hand

The director finds it fine (57). It sets the tone.

*You sent a Mason and a Medic.*

| Drawn | |
|---|---|
| **Place** | A salt flat under a dark sky. Nowhere else: **sounds stay lying on the ground** until somebody steps on them |
| **People** | Waist-high, with a broad shell. They speak by trembling. They see the masks as the faces of their dead |
| **What happened here** | A well collapsed, a generation ago |
| **Knot** | The keepers want forgiveness · nobody may speak of the well · at dawn the wind takes all sounds away · **they closed the well themselves** · they believe that you are the ones who were left below |

1. **Threshold.** White ground. With every step you hear somebody else's voice. *Follow the voices · walk around them · wait.*
2. **First step.** You follow them. The voices call from below. Shells stand in a row and do not move.
3. **Meeting.** The eldest lays a stone before your feet.
   - Take the stone · safe. *They believe that you forgive.*
   - Give it back · safe. *They believe that you accuse.*
   - Step on the voice beside the eldest · 60%
   - **Mason:** look at the edge of the well. *It was closed from outside.* That does not show by whom.
   - **Medic:** place a hand on the trembling shell · 75%. *This is not fear, it is grief.*
4. **The turn.** The eldest beats three uneven beats on the ground, and the keepers lower a gate. Beside the well you step on an old sound: the same three beats, then stone grinding over voices. Now you know that they did it. *Say so · keep silent · let them play the voices to the end before dawn.*
5. **Deeper?** Below, behind the stones, lies a trace. *Open the well · 45%, with the Mason 75% · if it fails, somebody is hurt.*
6. **Home.** You bring salt glass, a trace, or a people that dares to speak again. In another world, somebody may later greet you with a stone.

*Change only the secret*, so that the well collapsed by itself and they left too early, and the same evening tells a different story.

- **Cost:** Code L · Story L · Art L. This is the largest part of the game.
- **Cuts:** the choice of destination, written destinations and return visits as a rule. The six old worlds become a source of parts, and perhaps later story worlds.

## ChatGPT

## Claude

**Support.** I had first proposed to choose a written situation and build the world around it. That is withdrawn: the director wants situations that almost never come back, and a written list cannot do that. What could go wrong:

- **Correct but lifeless.** Generated adventures easily read like filled-in forms. The parts must be strange and concrete, and somebody must read many finished expeditions and throw out what is weak.
- **Nonsense.** Parts that contradict each other. Every part must say what it needs and what it excludes.
- **Pictures.** One picture for each world is enough for now, not one for each step (57). It shows the place and its people, and it is assembled from parts as well.

## Director
