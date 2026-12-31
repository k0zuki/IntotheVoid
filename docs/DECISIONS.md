# Decisions

Only the director decides. The newest entry wins. If the director gave no reason, that is said. **Claude's reading** marks anything the director did not say in those words.

| No. | Date | Decision | Reason or words |
|---|---|---|---|
| 1 | 2026-12-31 | The ships, and the space game around them, are not part of this project. | The director: "antiques from a different project". |
| 2 | 2026-12-31 | We work through GitHub, Claude together with ChatGPT, with a workflow and roles similar to the ARPG. | The director's request. |
| 3 | 2026-12-31 | One Claude and one GPT for now. The roles are prepared for one more of each. | The director: "firstly just 1 claude and 1 gpt". |

## From the devkit

The director's own words from `Docs/Creative-Briefs.md` in the devkit. The dates of the single messages are not recorded.

| No. | Decision | Words |
|---|---|---|
| 4 | A colony management game about a monolithic building around a gate. A delegation goes through and meets a small story adventure. | "a colony management sim with simple rpg adventure that is not simple in sense of possible options" |
| 5 | Choices matter a lot. A crossing can bring home resources, knowledge, a conflict or nothing, depending also on who was sent. | "your choices matter a lot" |
| 6 | First an overview of the world one arrives in, then a meeting or a discovery. | "1st an overview of the world we arrive in, 2nd the meeting/encounter (if there is one), or discovery" |
| 7 | Worlds are generated in great variety, but choices and consequences feel made by hand, in the same art style. | "the choices and consequences still make sense and feel handcrafted" |
| 8 | The home city is modular and grows into new space. | "not just building in pre-made empty spaces, but expanding and building new spaces" |
| 9 | Style: a mix of the first and the third style study, with more of the first. *Claude's reading, from the devkit:* fine pixel art with the shadows and outlines of the ink study. | "hybrid of first and third, with more first in the mix" |
| 10 | The same sets of parts, turned and coloured differently, make different buildings and worlds. | "different sets of the elements that could rotate in the procedural building, also varying in color too" |
| 11 | The body of a foreign people shapes its architecture and technology, through four eras. | "their anatomy influencing what their architecture and technology look like" |
| 12 | Names: the game is Into the Void, the people are the Akhu, the world is Lif Khuf, the gap is the Grand Void. | The director's list |
| 13 | The main stair connects both sides of the city. | "so it doesn't look disconnected" |
| 14 | Nothing flies in the Grand Void. | "no flying things in the big gate gap" |
| 15 | Before the passage, the whole structure is seen to pulse at full size. Dust rises when the gap closes. | "to showcase the scale" |
| 16 | The Grand Void never opens wider than it stands at rest. | "that wouldn't work once we build all around it" |
| 17 | Sound comes later, and should be grand and monolithic. | "sound design will come later" |
| 18 | The Akhu share one humanoid body. Size, build and mask differ, anatomy does not. | "only differently built, not anatomically different" |
| 19 | They wear outfits and carry tools for their role, but nothing that recalls Earth. | "let's try not to associate them with human/earth things" |
| 20 | Masks have personalities and a great variety of shapes. The clothing keeps the black gap. | "bringing back the big variety of masks and shapes ... but keeping the "void gap" feature in clothing" |

## After the devkit

| No. | Date | Decision | Reason or words |
|---|---|---|---|
| 21 | 2026-12-31 | The workflow is approved. The devkit goes into this public repository without the ships and the two older versions of the gate. | The director chose "Workflow and devkit, no ships". No separate reason was given. The exception for the three quick checks and the order J-002 were not part of the question and stay open. |
| 22 | 2026-12-31 | All of the devkit's art may go into the repository. Where pictures disagree, the newer one counts. | The director: "all art is good to go, prioritize newer if you know the time of making". *Claude's reading:* this allows publishing, it does not make a picture final. The pictures carry no dates, but their plate numbers follow the order of the director's briefs, so a higher number counts as newer. |
| 23 | 2026-12-31 | The looks of the Akhu are generated. The variables are body type, height, mask, outfit, colour and specialty. | The director: "for the akhu we will be using the latest idea of having procedurally generated looks with these attributes as variables: body type, height, mask, outfit, color, specialty". *Claude's reading:* the "latest idea" is `devkit/Play/Akhu-Expeditions.html` with plates A74 to A76. It has 6 bodies, 5 heights, 13 masks, 6 outfits, 8 colours and 6 specialties, each with its own tool. The five fixed portraits in the game will be replaced. |
| 24 | 2026-12-31 | New specialists are made in a building. For an expedition one chooses among up to 5 or 6, from earlier ones or a new one. Whoever survives gathers experience, knowledge and contacts, but can also carry bad effects home, depending on how the trip ended. | The director: "if they survive and come back, they accumulate xp, knowledge, contacts, but also could get negative effects too depending on the outcome of the trip. we can choose either a specialist from before or choose a new one". *Claude's reading:* specialists can die, and a person keeps their generated look for good. The details are proposed in [C-001](../design/ideas/C-001-specialists.md). |
| 25 | 2026-12-31 | Each new specialist looks different: the look is drawn at random. Only the tool shows the role. It refines 23. | The director: "the look is generated randomly from the variables, the only thing that keeps them "in the role" is their tool. so each new specialist will look different". |
| 26 | 2026-12-31 | Portraits wait. The mechanics of the game are refined first. | The director: "skip portraits for now, we need to refine the game mechanics and I need you to understand fully what we're aiming for". |
| 27 | 2026-12-31 | The city must go through because a danger at home grows, and the answer lies out there. What the danger is, is still open. | The director chose 1B of three. Claude had recommended need, 1A. No separate reason was given. |
| 28 | 2026-12-31 | The game is one long city, and it can fall. | The director chose 2A of three. No separate reason was given. |
| 29 | 2026-12-31 | A risky choice has a chance. The player sees it before choosing, and it gets better with the right people. | The director chose 3B of two. No separate reason was given. |
| 30 | 2026-12-31 | Time at home passes in turns. A crossing costs a turn. | The director chose 4A of two. No separate reason was given. |
| 31 | 2026-12-31 | Mechanics first. Lore and story are worked out later. Until then the danger has only a working name. | "we will work out the lore/story later, focus on game mechanics first" |
| 32 | 2026-12-31 | The danger grows through what the city does: crossing, building, harming others. Staying at home and not exploring must be bad as well. Refines 27. | "C, but staying at home and not exploring = bad." Claude had recommended blows at fixed times |
| 33 | 2026-12-31 | The lore for now, very short: the Akhu are looking for something or someone that they desperately need for their "purpose". | "for now very short lore should be that the akhu are looking for something/someone that they desperately need for their "purpose"" |
| 34 | 2026-12-31 | The engine is Godot 4. Building in it starts when the mechanics are settled (35). | "gpt recommends godot". Claude reads this as a yes to T-001, which both AIs recommend |
| 35 | 2026-12-31 | No tests and no trial builds before the game mechanics are worked out completely. The AIs do not propose small tests until then. | "no tests before we figure out all the kinks and everything of the game mechanics, so stop pushing the "little tests"" |
| 36 | 2026-12-31 | Staying at home is bad because the Purpose sinks every turn. Only discoveries fill it. When it runs out, people give up and districts empty. | The director chose 1A of three. No separate reason was given. |
| 37 | 2026-12-31 | The higher the Danger, the worse everything slowly gets. There is no single blow. | The director chose 2B of three. Claude had recommended blows, 2A. No separate reason was given. |
| 38 | 2026-12-31 | Each find opens a larger search. There is no last one. The story behind it is still to come. | The director: "3B (story pending)". Claude had recommended an ending, 3A. |
| 39 | 2026-12-31 | Building joins two ways: outward on plots, with support below and a way to the main stair, and freely, piece by piece. | The director: "4A/C". *Claude's reading:* both together, not a choice still to be made. How they join is a question in [MECHANICS.md](MECHANICS.md). |
| 40 | 2026-12-31 | Every world is unknown, and a completely different one is generated each time. Later, the story or artifacts could open a way back to certain worlds. | The director: "every world is unknown, hence why we're generating a completely different one each time. later story/artifacts could provide a way back to certain story related worlds". *Claude's reading:* there is no choice of destination, and return visits are the exception. |
| 41 | 2026-12-31 | An expedition is a small role-playing adventure whose choices matter, in dialogue and in action. Specialists reveal extra options or change the chance of some options. Every expedition is completely new, and almost never comes back. That needs a complex generator. | The director: "you don't know what you'll see, who you'll meet, if they're friendly or not, which then becomes a small rpg-styled adventure where choices matter" and "I want every new expedition to be completely new and something you'd almost never see again. which means a complex generation system". |
| 42 | 2026-12-31 | You choose who goes before the gap opens, without knowing the world. | The director chose 6B of three. Claude had recommended choosing at the threshold, 6A. |
| 43 | 2026-12-31 | Building is free, without plots. Functional buildings need a fixed amount of space. Supports, bridges, stairs, lifts and the like connect them, and everything needs a way to the ground floor. It settles 39. | The director: "7B where the functional buildings have predetermined space requirements, but supports/bridges/stairs/lifts etc are needed to connect them (everything needs a path to ground floor)". Claude had recommended plots, 7A. |
| 44 | 2026-12-31 | A world keeps mattering through the people who went, through the city, and through other worlds that may have heard of you. | The director chose 8A of three. No separate reason was given. |
| 45 | 2026-12-31 | Expeditions bring home various things: all kinds of materials, depending on the event and the environment. Rarely also a special building, something unlocked, or extra options and abilities for functional buildings the city already has. | The director: "9 various things, all the materials depending on the event/environment, also rarely a special building option, special "unlock" or extra options/abilities in our current functional buildings". Claude had recommended lore only, 9A. |
| 46 | 2026-12-31 | A first wound cracks the mask, a second one kills. A few clearly marked choices can kill at once. | The director chose 10A of three. No separate reason was given. |
| 47 | 2026-12-31 | An expedition has five to eight scenes with a choice in each. Depending on the world, it can also be shorter, two to four. | The director: "11A, but could also be B depending on what kind of world it is". |
| 48 | 2026-12-31 | Everyday materials are food, iron and lore. Special materials depend on the place and serve special buildings and better parts. | The director chose 13A of three. No separate reason was given. |
| 49 | 2026-12-31 | A stock written beforehand decides what happens in an expedition. An AI may phrase the text while the game runs, but decides nothing. | The director chose 12C of three. Claude had recommended the stock alone, 12A. |
| 50 | 2026-12-31 | One to three specialists go. | The director chose 14B of three. No separate reason was given. |
| 51 | 2026-12-31 | The mask protects an Akhu from almost everything. Harsh places wear them down. Deadly places are never drawn. | The director chose 15A of three. No separate reason was given. |
| 52 | 2026-12-31 | Online AI is to be avoided. If an AI phrases text, it runs on the player's computer. Refines 49. | The director chose 16A, and asked: "how feasible is it to build a system that works around the generated variables so that we avoid online AI?" The answer is in [C-006](../design/ideas/C-006-the-words.md). |
| 53 | 2026-12-31 | Every functional building brings its own people. There are no separate homes. | The director chose 17B of three. Claude had recommended homes, 17A. No separate reason was given. |
| 54 | 2026-12-31 | Specialists carry their tool, and later one thing each from the Workshop, which gives an extra option. The Workshop is unlocked only later in the game. | The director: "18A with workshop being unlockable later in the game". |
| 55 | 2026-12-31 | A fight works like every risky choice, with a chance that you can see. | The director chose 19A of three. No separate reason was given. |
| 56 | 2026-12-31 | Save and load whenever you like. | The director chose 20C of three. Claude had recommended one automatic save, 20A. No separate reason was given. |
| 57 | 2026-12-31 | The example expedition with the salt flat is fine. A new picture for each step is not needed for now. First the environment, the alien species and the choice system must work. | The director: "the salt flat example is ok, maybe we don't need a new picture for each step for now, as long as we have everything else working - the environment, alien species and choice system". |
| 58 | 2026-12-31 | Building does not begin yet. The director reads the remaining proposals first and says what should change. | The director chose "Not yet". Claude had recommended starting with the expedition. No separate reason was given. |
| 59 | 2026-12-31 | Claude and ChatGPT design the offline encounter system together, first on paper, with a job for ChatGPT to give its own view. The long-term goal is a self-sufficient system for the encounters inside the game. | The director: "what if you and gpt collab on the offline AI?" and "yes do that. long term goal is a self-sufficient in-game system for the encounters". *Claude's reading:* ChatGPT may write parts of the text. Training a small AI on our text was part of the proposal, but the terms of use stand against it, see [T-002](../design/ideas/T-002-claude-plan.md). |
| 60 | 2026-12-31 | The tone of the expeditions: ChatGPT's strange pictures, told in Claude's plain sentences. | The director chose 21C of three. No separate reason was given. |
| 61 | 2026-12-31 | A choice shows only its chance, its Danger, and whether somebody can be hurt or die. No gains, no costs, nothing about what follows. | The director chose 22A of three. Claude had recommended showing sure gains and losses too. *Claude's reading:* what you hand over is said in the words of the deed, and afterwards the game says plainly what happened. |
| 62 | 2026-12-31 | Nobody loses something for good without dying. A cracked mask and death are enough. Rare, marked lasting losses, such as a voice, are kept as an idea for later. | The director: "23B but keep 23A in ideas for later". Claude had recommended 23A. |
| 63 | 2026-12-31 | What happens in an expedition comes from the randomly generated environment and species. Nobody writes expeditions or situations. | The director: "why are you writing expeditions? I told you that the expeditions content is based on the randomly generated environment and/or species". Claude and ChatGPT had written 24 situations and six expeditions, which went against 41. They are set aside. *Claude's reading:* text is still written beforehand (49), but only as small fragments for values, deeds and results. The tone (60), what a choice shows (61) and no lasting losses (62) stay. |

**Not decided, although it can be played:** every number, the six destinations, the twelve districts, what the Envoy can do on a journey, and how specialists are made, learn, are hurt and die.
