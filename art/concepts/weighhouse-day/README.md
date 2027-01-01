# A day over the Weighhouse

The director chose Last light for the backdrop and asked to see the city at different times of day. This is a lighting study. The clock, pace and colours are proposals for review. The game and its simulation are unchanged.

![The 11-building city at dawn, morning, high day, low sun, last light and midnight](six-hours.jpg)

## How to view it

Open `index.html` locally with `layers.js` beside it. Choose any of the six lights or drag the time slider. **Play day** runs a full cycle in about 48 seconds. **Hold time** leaves the wind running. **Wind** toggles the cloud layers independently. Use the same time and wind position to compare 3, 11 or 21 buildings.

## What changes

The same fixed panorama, city and gate are used throughout. The approved violet and coral palette is the 19:15 reference. A warm glow in the morning starts on the left. The midday sky gives the masonry a blue cast. Late sunlight warms the right side. The distant towers have no lights. A thin field of stars becomes visible after dusk.

The viewer blends eight lighting states, including two between the labelled presets. The sky, upper clouds, valley haze, low clouds and masonry each have their own treatment. Window light and the Grand Void remain warm. As in the previous study, the wind controls movement, Danger raises the lower bank and Purpose changes the light on the gate and stair.

## Notes for a game test

- Keep the 1672 × 941 registration from [Last light](https://github.com/k0zuki/IntotheVoid/tree/609b23ef7b071b3624f16045067e29bf06f0c7fd/art/concepts/weighhouse-skies). The terrain and towers are fixed. The plate is drawn at 2424 × 808 with its corner at (−197, −34).
- The review captures hold buildings, smoke, the pulse and water still. The viewer approximates lit windows from warm pixels in those captures. That also preserves some bright metal trim at night. In an engine test, apply the ambient light to stone and use the actual working-light layers for emission. A dark building should stay dark at night.
- The six labelled times are visual comparisons. No day length, labour schedule, production or calendar change is implied.
- The 17 unchanged source layers are embedded in `layers.js` for offline use. The manifest lists their original names, sizes and prompts. All new lighting is applied by the art viewer.

