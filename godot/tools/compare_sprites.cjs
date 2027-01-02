// Draws 200 Akhu with the devkit's builder and compares them with the game's.
//   node godot/tools/compare_sprites.cjs <godot program>
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const src = path.join(__dirname, '../../devkit/Source/Akhu-F/source');
for (const f of ['masks', 'garments', 'sprites']) new Function(fs.readFileSync(path.join(src, f + '.js'), 'utf8'))();
let seed = 5;
const pick = n => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0, Math.floor(seed / 4294967296 * n));
const people = [], lines = [];
for (let i = 0; i < 200; i++) {
  const who = {body: pick(6), height: pick(5), mask: pick(13), outfit: pick(6), dye: pick(8), tool: pick(6)};
  who.walk = i % 2; who.frame = pick(8); people.push(who);
  const px = new Uint32Array(4096);
  const ctx = {fillStyle: '', fillRect(x, y, w) {
    for (let k = 0; k < w; k++) px[y * 64 + x + k] = parseInt(this.fillStyle.slice(1), 16) + 1;
  }};
  drawAkhuSprite(ctx, who, who.walk ? 'walk' : 'idle', who.frame);
  lines.push(px);
}
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'akhu-'));
fs.writeFileSync(path.join(tmp, 'people.json'), JSON.stringify(people));
execFileSync(process.argv[2], ['--headless', '--path', path.join(__dirname, '..'), '--script', 'res://tools/draw_sprites.gd', '--', tmp], {stdio: 'inherit'});
const out = fs.readFileSync(path.join(tmp, 'pixels.bin'));
let wrong = 0;
people.forEach((who, i) => {
  let d = 0;
  for (let k = 0; k < 4096; k++) if (out.readUInt32LE((i * 4096 + k) * 4) !== lines[i][k]) d++;
  if (d) { wrong++; if (wrong < 9) console.log(d, 'pixels differ', JSON.stringify(who)); }
});
console.log(`${200 - wrong} of 200 are identical`);
process.exit(wrong ? 1 : 0);
