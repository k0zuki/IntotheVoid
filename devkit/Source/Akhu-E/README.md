# Into the Void · Akhu Studio

Open Akhu-Generator.html in a web browser. It works offline. The editor and the Godot sample project run independently.

## Try a design

1. Open Roster and choose Ilo, Kes, Orra, Ven or Tal. View plate E opens the original reference art.
2. Select a body, mask, outfit and tool. The tool sets the specialty. Empty hands gives the Citizen role. Each outfit fits all five builds.
3. Lock any parts you like and select Shuffle to vary the others. Dye and Expression stay as you set them. Select a part directly to change it even while locked.
4. Check the idle and walk loops at 1×, 2× or 3×. Use In the city to see the character on a Weighhouse terrace. Use the play control if your browser has reduced motion enabled.
5. Choose Save Akhu to name and keep a design. Open Roster and Compare lineup to select up to five characters, then Save PNG for a still comparison.

The roster uses local browser storage when available. Moving the HTML file or changing browsers can give you a new roster. Use Export and choose Character pack for a portable copy of a design. To bring one back, extract the pack and select its akhu.json under Roster → Import JSON. Save the imported design to keep it in the current roster.

## Godot 4

Import samples/project.godot in the Godot Project Manager, then run the project. The first row shows the five original delegates and the second row shows five new combinations. Click or press Space to switch between idle and walk. Use the left and right arrow keys to turn. Each example folder contains the associated editable akhu.json.

For your own game, extract an exported character pack into its own folder. Keep Akhu.tres beside sprites.png. Assign Akhu.tres to an AnimatedSprite2D node's Sprite Frames property. Set Texture Filter to Nearest and play idle or walk. Mirror horizontally to face left.

| Asset | Use |
| --- | --- |
| character.png | Transparent 680 × 850 full figure for menus |
| idle.png | One transparent 64 × 64 frame |
| sprites.png | 512 × 128 sheet, eight frames across, idle above walk |
| Akhu.tres | Godot 4 SpriteFrames with looping idle at 4 fps and walk at 10 fps |
| akhu.json | Appearance, name and animation metadata |

The pixel renderer builds the 64 × 64 figures from the same selections as the illustrated portrait. It draws the mask, layers of clothing, hands and tools at animated joints. Fine details change with scale. The full figure is a still illustration. This sample covers the two locomotion states only.

## Build the editor

Run the following command from the Akhu-Studio directory with a current Node.js installation. No package installation is required.

```sh
node src/build.cjs Akhu-Generator.html
```

The build embeds the local WebP artwork, styles and scripts in a single HTML file. The src directory contains the following components.

| File | Purpose |
| --- | --- |
| figure.js | Fits illustrated clothing, masks and tools to each body |
| sprites.js | Draws pixel shapes, gait, expression and dyes |
| export.js | Creates sprite sheets, packs, metadata and Godot resources |
| lineup.js | Renders a comparison of the selected Akhu |
| app.js | Connects the editor, roster, undo history and Weighhouse scene |
| shell.html, style.css, icons.js | Page structure, layout and controls |
| art/ | Clothing, gear, scenery and reference art |
