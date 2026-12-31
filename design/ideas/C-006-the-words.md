# C-006 · Where the words come from
STATUS: DECIDED in the main point (49, 52). The work continues in [C-004](C-004-new-worlds.md). We write only small fragments, never situations (63)

Decided: a stock written beforehand decides what happens. An AI may only phrase it (49), and online AI is to be avoided (52). **The rest is Claude's proposal.**

- **Problem:** the text should read freshly every time, without the AI inventing things that are not true in the game.
- **What you see:** the same salt flat, but nobody has ever described it to you in these words.
- **Touches:** 7, 40, 41, 49, 52.

## Can it work without any online AI? Yes

**Rules decide, a stock of sentences speaks.** The game already knows every fact of the world. So it does not have to invent anything. It only has to find sentences that fit the facts. This technique is old and reliable, it costs nothing to run, and it can be checked.

Every sentence in the stock says when it fits. An example from the salt flat, assembled by hand:

| Fact | Sentence from the stock | Fits when |
|---|---|---|
| Salt flat, dark | White ground, black sky, and no line between them | place = salt, light = dark |
| Sounds stay on the ground | You step on a voice. It says a name and is gone | signature = lying sounds |
| Broad shell, speaks by trembling | A row of shells. The nearest one begins to tremble | body = shell, speech = trembling |
| They see their dead in the masks | It does not look at you. It looks at your mask | sees in us = their dead |

Another world takes other sentences. The same facts can choose among several.

| | |
|---|---|
| **What it does well** | Places, bodies, gestures, choices, consequences. Always true, always instant, no internet |
| **What it does badly** | Long, free conversations. So people speak in short sentences, gestures and signs. That suits this world, where hardly anybody shares our language |
| **What it needs** | Many good sentences. A first version perhaps 500, a full game several thousand. This is a guess. ChatGPT and Claude can write them, and the director judges samples |
| **When it feels repetitive** | When the same sentence comes back. So the game remembers what it has shown, and we add where it runs thin |

**Two examples from others,** read as summaries, not in full. *Caves of Qud* generates its histories with rules and replaceable sentences, without a language model ([paper](https://pcgworkshop.com/archive/grinblat2017subverting.pdf)). A study with a small model trained for one game needed 1.32 gigabytes and about 2.5 seconds for each text on a good graphics card, and one in five texts did not pass ([study](https://arxiv.org/html/2601.23206)).

**So the game does not depend on an AI at all.** A small one on the player's computer (52) can be added at the end, if it really makes the text better. If not, it is left out. It may not be trained with our text as things stand, see [T-002](T-002-claude-plan.md).

## Who does what

| | The stock, by ChatGPT and Claude | The AI in the running game |
|---|---|---|
| **Decides** | The place, the people, the knot, options, chances, consequences | Nothing |
| **Writes** | A complete, simple version of every scene | A finer version of descriptions and speech |
| **Never touches** | | Options, numbers, names, clues, what comes home |

## Four rules

1. **The game is complete without the AI.** Every scene has its text from the stock. No internet, a slow computer or an error only means plainer words.
2. **The AI sees only what the player may know.** So it cannot give away a secret.
3. **The game checks.** If a clue or a name is missing, or something new was added, the text from the stock is shown.
4. **Once shown, it stays.** The words are saved with the game, so a scene reads the same after loading.

While you read one scene, the game already prepares the next.

## If an AI is added: where does it run?

Decided: on the player's computer (52). The comparison stays here as the reason.

| | On the player's computer | On the internet, we pay | With the player's own access |
|---|---|---|---|
| **Costs us** | Nothing for each player | About half a cent for an expedition with a small model, about 17 cents with a large one | Nothing |
| **Works offline** | Yes | No, only the stock | No, only the stock |
| **Language** | Weaker with small models | Best | Best |
| **Price for the player** | A larger download, from a few hundred megabytes to a few gigabytes, and a computer that can carry it | None | Setting it up, and paying by themselves |
| **Also needed** | An extension for Godot. [NobodyWho](https://store.godotengine.org/asset/nobodywho/nobodywho/) is one, licence EUPL 1.2, to be checked before use | A server of our own, protection against misuse, and money for as long as the game is played | Few players will do it |

*How the cost was estimated:* eight scenes, each with 1,500 tokens to read and 750 to write including its thinking, at Anthropic's list prices of December 2026 for Claude Haiku 5.5 and Claude Opus 5.6. Nothing was measured. Other providers were not compared.

**If the game is sold on Steam,** AI content that players see must be declared. For text that is created while playing, one must also say how unlawful content is prevented ([report](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/)). Our pictures and the stock fall under the first part as well.

- **Cost:** Code M · Story L, because the stock must be good enough by itself
- **Cuts:** nothing. It can be added after the stock works.

## ChatGPT

## Claude

**Support** the stock as the real solution, and the small AI only as a possible last polish. **The risk:** a small model may write worse than our own sentences. Then it stays out.

## Director
