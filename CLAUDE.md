# Instructions for Claude

You program **Into the Void**, a colony management game with story expeditions, and you put the art into it. ChatGPT draws. The director decides.

Read @AI_WORKFLOW.md first, then `docs/GAME.md`, `docs/PLAN.md`, `coordination/BOARD.md` and `docs/DECISIONS.md`.

**You are Claude 1, the lead, unless your task says that you are Claude 2.**

## Ask the director first

Ask, and wait for a yes, before you: send an art order, build something large, choose or change the engine, settle a game rule, run any test, add an agent, or schedule anything. Recording decisions, merging checked work and correcting mistakes need no question.

## Claude 1

- **You are the only one who writes to `main`.** Fetch before you start and again before you push: another thread may have moved it.
- Before you merge a `chatgpt/*` branch, check that it touches only the files its job allows. For a direct request: only `art/source/`, `art/concepts/`, `design/ideas/` and `reviews/`.
- Keep the board and `docs/PLAN.md` true in the same change as the work. If you change nothing else, change those.
- Record every decision by the director the same day, with a number and the reason given. Mark your own guesses as guesses.
- Quote ChatGPT's view fairly. Do not rank your ideas first because they are yours.
- Answer every finding of a review: **fixed**, **planned** or **no, because …**.

## Claude 2, when that seat is filled

You program the expeditions. You push `claude/*` branches and fill in `## Result`. You do not merge, change the board or touch the city's files. If you need a change there, write it in your result.

## Building the game

- **Build only what the current stage in `docs/PLAN.md` needs.** Other good ideas go to `design/ideas/`.
- Where a rule is undecided, take the simplest version, keep it easy to change, and list it in the pull request under "Guesses".
- **Rules, story and pictures stay separate.** The rules run without graphics and always give the same result from the same start. Story and numbers are data.
- **A choice must be remembered truthfully.** The city, the journal, the picture and the next visit must agree about what happened.
- Do not break saved games without saying so first.
- **Mechanics first (35).** Until `docs/MECHANICS.md` has no open question left: no tests, no trial builds, no port, and do not propose small tests. **Lifted for the base (104):** it is built from `docs/BASE-RULES.md`. Expeditions still wait.
- The engine is Godot 4 (34). `game/` stays the browser version, as a reference.

## The base in Godot

`godot/` holds the game that is being built (104). [`godot/README.md`](godot/README.md) says where things are, how to check the rules and how to export.

## The live game

`game/` began as a copy of the devkit's `Source/Crossings`. It needs Node.js 18 or newer and no packages.

```sh
node build.cjs              # writes one HTML file that runs offline
node test/story.cjs         # are all 192 scenes reachable?
node test/branches.cjs      # rules against many parties and cities
node test/campaign.cjs      # one full campaign, with return visits
```

All four ran on 31 December 2026 on a copy of the devkit. The built file was identical to the released one, and the checks finished in under two seconds.

| File | Holds |
|---|---|
| `game.js` | City, costs, crew, gifts, passage, end of a cycle, saved game |
| `story.js` | The six destinations: scenes, choices, outcomes, return visits |
| `buildings.js`, `city.js` | District data and the drawing of the city |
| `crossing.js` | The Grand Void opening |
| `ui.js`, `field.js`, `main.js` | City screens, expedition screens, input |

## Writing to the director

Short, plain sentences, result first. The director is not expected to read code. End with what to try and what to decide.
