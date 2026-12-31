# Into the Void
## The Weighhouse on Lif Khuf

A silent, single-player strategy and exploration preview for a modern browser. This folder contains the editable JavaScript, HTML, CSS, art sheets, campaign checks and a small packer. All game logic runs locally.

### Build and play

Use Node.js 18 or newer. From this directory, run the following command.

```sh
node build.cjs
```

Open the resulting **Into-the-Void-Crossings.html** in a recent browser. The browser needs no local server, network connection or package installation. The packer also accepts an output path. The two HTML files in the source folder are templates, so build them before playing.

The game begins with four districts and 8,000 Akhu. Select the question mark for the field manual. Select a resource to open the ledger. The original modular tower, lift, starting street, district studies and Grand Void sequence are available in the Workshop.

### Take a first expedition

1. Choose **Plan a crossing**. Each of the six destinations has its own landscape and story. Choose two of the five delegates. Tap a selected portrait to remove it. Choosing a third replaces the first. **Swap order** changes who risks the first wound.
2. **Open the Grand Void** spends the listed provisions and iron. Use Space to pause the sequence, drag the time slider to inspect it or press Escape to skip.
3. Examine the eye markers or the cards below the illustration. Some delegates notice different details. The first decision takes the party from a landscape to a closer encounter. Number keys 1–4 select available answers.
4. You can replay an outcome before committing it. **Return to Lif Khuf** resolves the expedition, applies its consequences and advances the city by one cycle. Withdrawing also advances time and consumes the passage fee.
5. The Journal keeps track of discoveries, return visits and goals. Revisit a world after making a promise or breaking one.

### Grow the city

- The four example cities hold 8,000, 24,000, 56,000 and 112,000 Akhu at the start. You can play in each one. Switch back to **My city** to resume your campaign.
- Start a district under **Build** or expand an existing district from the city or the list. Choose a wing for each new district. **Preview changes** compares both versions without spending anything. Each new level settles 2,000 Akhu. Six districts fit on each wing and each can have five levels.
- The city renderer assembles terraces, bridges, lifts, stairs and roofs from the order and level of the districts. It keeps both pylons in place. There is no freehand tile placement.
- A crew can run one staffed district. The Watch adds force to expeditions. The Archive produces lore for upgrades. A storm comes every fourth cycle. Reserve grain to offset the additional cost.
- Differences in the total levels between the wings cost iron at departure. The Ballast House recovers spent iron on subsequent cycles. Certain gifts can also reduce construction and passage costs.
- The eye button hides locations. Use the corners icon for a larger view, drag to pan, and use the plus and minus controls to adjust magnification.

### An example with a lasting effect

At **Red Thread**, send Ilo and Kes. Meet the wader, then wade out to the small masks. Let the Scout find the slack side of the current. Returning with **Tide kin** lets you build a free Tide Nursery. Check the ledger on an even cycle. A later betrayal can interrupt those deliveries.

### Save behaviour

**My city** uses local storage when the browser allows it. Open the same file at the same path in the same browser to continue. Depending on the browser, moving the file, clearing site data or using a private tab can make the save unavailable. The four samples are independent and last until the page reloads. Game options display the current save mode and provide a reset for the current city.

### Project layout

| File | What to edit |
| --- | --- |
| `game.js` | City state, costs, production, growth stages, crew abilities, gifts, passage and turn resolution |
| `buildings.js` | District names, descriptions and sprite rectangles |
| `city.js` | Construction layout, district hit areas, lifts, flags, smoke, inhabitants and lighting |
| `story.js` | The six authored story graphs, observations, outcomes and return visits |
| `crossing.js` | The fixed-width gate animation. The renderer takes a city plate, destination and time in seconds. |
| `ui.js` | Asset loading, district and journal panels, resource ledger helpers and city views |
| `field.js` | Destination selection, delegation, clues, decision panels, outcome and gate playback |
| `main.js` | Input, navigation, before-and-after views, Workshop and settings |
| `glyphs.js` | Vector icons |
| `art/` | Shared WebP sheets for construction, portraits, landscapes, encounters and the gate |
| `shell.html`, `style.css` | Main screen structure, responsive layout and visual styling |
| `workshop.html` | Earlier construction studies and standalone crossing, embedded on demand |
| `build.cjs` | Single-file bundler. It inlines all art and scripts, with no external requests. |

### Extending an encounter

The preview uses authored branches. Varying the party, city preparation or history changes the paths available. Each world has one overview and one closer illustration. Follow the comments in `story.js` for the node and choice formats. The initial visit begins at `overview`. The start function can redirect a later visit based on the saved relationship. Negative rewards act as costs. A new named gift also needs a description and an effect in the game rules.

### Run the checks

These checks use the built-in Node.js libraries. Run them separately from the project directory.

```sh
node test/story.cjs
node test/branches.cjs
node test/campaign.cjs
```

The first checks story links, attainable endings, party restrictions and encounter starts. The second runs the game rules against different parties, resource balances, sample cities, withdrawals and construction choices. The last plays through all six destinations, builds a 120,000-person city and tests several consequences on return visits. Update the expected counts and sample paths if you add worlds or change their structure.
