// Takes the thirteen masks out of the devkit's builder, so nobody copies them by hand.
//   node godot/tools/make_masks.cjs
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(root, 'devkit/Source/Akhu-F/source/masks.js'), 'utf8')
  .replace('const tiles=', 'host.found={glaze,archive};const tiles=');
const host = {};
new Function('globalThis', src)(host);
const masks = host.found.archive.map(([x, y, rows]) => ({x, y, rows}));
fs.writeFileSync(path.join(root, 'godot/people/masks.json'), JSON.stringify({glaze: host.found.glaze, masks}, null, 1));
