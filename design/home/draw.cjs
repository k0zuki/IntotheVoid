// Draws the pictures in this folder. Run: node design/home/draw.cjs [name]. Needs Playwright with Chromium.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { U, C, B, parts, defs, names, size } = require('./shapes.cjs');
const kit = path.join(__dirname, '../../devkit/Source/Grand-Void'), reg = JSON.parse(fs.readFileSync(kit + '/regions.json'));
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const sheets = {}; for (const s of ['structure', 'founding', 'expansion', 'fittings', 'foundation']) sheets[s] = b64(`${kit}/art/${s}.png`);
const old = { glasshouse:'glasshouse', orchard:'orchard', foundry:'foundry', granary:'granary', archive:'archive', infirmary:'infirmary', watch:'watch', workshop:'ballast', guest:'guest', listening:'listening', brought:'tide' };
const sprite = (id, x, y, w, h, flip) => { const { sheet, region: [a, b, c, d] } = reg[id]; const t = flip ? `translate(${x + w} ${y}) scale(-1 1)` : `translate(${x} ${y})`; return `<g transform="${t}"><svg width="${w}" height="${h}" viewBox="${a} ${b} ${c} ${d}" preserveAspectRatio="none"><image href="${sheets[sheet]}" width="1536" height="1024"/></svg></g>`; };
const g = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.f || 'DejaVu Sans'}" font-size="${o.s || 16}" font-weight="${o.w || 400}" fill="${o.c || '#fff'}" text-anchor="${o.a || 'start'}">${s}</text>`;
const label = (x, y, s, k = 15) => { const w = s.length * k * .63 + 18; return `<rect x="${x - w / 2}" y="${y - k - 4}" width="${w}" height="${k + 12}" rx="4" fill="#17131dee" stroke="${C.gold}"/>` + text(x, y + 1, s, { s: k, a: 'middle', c: '#ffe7bd' }); };

// The painting is 1672 x 941. The street lies at y 647. Each wing: 12 cells wide, 12 high, up to the tips of the pylons.
const Y0 = 647, WEST = 690 - 12 * U, EAST = 977, base = `<image href="${sheets.foundation}" width="1672" height="941"/>`;
const wing = s => s === 'w' ? WEST : EAST;
function put(it, look) { const [s, id, x, y, W, H] = it, [w, h] = size[id] || [W, H], X = wing(s) + x * U, Y = Y0 - (y + h) * U, pw = w * U, ph = h * U;
  if (look === 'kit') { const m = { lift: 'shaft', arch: 'arch', stair: 'stair', corbel: 'corbel' };
    if (id === 'terrace') return ''; if (id === 'maskhouse') return `<rect x="${X}" y="${Y}" width="${pw}" height="${ph}" fill="#2a2431" stroke="${C.gold}" stroke-dasharray="6 5" stroke-width="2"/>`;
    if (id === 'lift') { let o = ''; for (let k = 0; k < h; k++) o += sprite('shaft', X + 3, Y + k * U, U - 6, U); return o + sprite('cage', X + 11, Y + ph * .45, 26, 30); }
    return sprite(m[id] || old[id], X, Y, pw, ph); }
  return g(X, Y, (B[id] || parts[id])(pw, ph)); }
const start = [['w', 'orchard', 0, 0], ['w', 'glasshouse', 7, 0], ['e', 'maskhouse', 0, 0], ['e', 'foundry', 4, 0]];
const grown = [['w', 'glasshouse', 1, 0], ['w', 'lift', 5, 0, 1, 7], ['w', 'foundry', 6, 0], ['w', 'watch', 10, 0], ['w', 'arch', 1, 2, 4, 1], ['w', 'brought', 1, 3], ['w', 'workshop', 6, 3], ['w', 'glasshouse', 6, 6], ['w', 'listening', 2, 6],
  ['e', 'maskhouse', 0, 0], ['e', 'infirmary', 3, 0], ['e', 'lift', 7, 0, 1, 7], ['e', 'guest', 8, 0], ['e', 'archive', 2, 3], ['e', 'corbel', 1, 5, 1, 1], ['e', 'orchard', 1, 6], ['e', 'granary', 8, 3], ['e', 'terrace', 8, 6, 2, 0], ['e', 'corbel', 11, 5, 1, 1], ['e', 'watch', 10, 6]];
const flipCorbel = it => it[0] === 'e' && it[1] === 'corbel' && it[2] === 11;
const city = (list, look) => list.map(it => { if (!flipCorbel(it)) return put(it, look); const X = wing('e') + 11 * U; return `<g transform="translate(${2 * X + U} 0) scale(-1 1)">${put(it, look)}</g>`; }).join('');
const grid = () => { let o = ''; for (const s of ['w', 'e']) { const x = wing(s); for (let i = 0; i <= 12; i++) o += `<path d="M${x + i * U} ${Y0}v${-12 * U}M${x} ${Y0 - i * U}h${12 * U}" stroke="#2b1f4a" stroke-opacity=".38" stroke-width="1.2"/>`; } return o; };
const svg = (w, h, s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${s}</svg>`;

const pics = {
  '1-ground': () => { let o = base + grid();
    o += `<rect x="${WEST}" y="${Y0 - 6 * U}" width="${12 * U}" height="${6 * U}" fill="#5bd0a0" opacity=".2"/><rect x="${EAST}" y="${Y0 - 6 * U}" width="${12 * U}" height="${6 * U}" fill="#5bd0a0" opacity=".2"/>`;
    for (const x of [WEST, EAST]) o += `<path d="M${x} ${Y0 - 6 * U}h${12 * U}" stroke="#ffe7bd" stroke-width="3" stroke-dasharray="12 8"/>`;
    o += `<path d="M818 40H857V640H818Z" fill="#e0402a" opacity=".45"/><path d="M745 648H925L1060 941H610Z" fill="#e0402a" opacity=".28"/>`;
    o += label(400, 215, 'Later: better supports carry higher') + label(1265, 215, '12 cells up to the tips of the pylons') + label(400, 500, 'Start: 12 wide, 6 high') + label(1265, 500, 'Start: 12 wide, 6 high') + label(838, 330, 'The gap stays free') + label(838, 800, 'The main stair stays free');
    o += label(235, 700, 'The street = the ground floor') + label(1440, 760, 'Outward: set new arches first') + label(235, 760, 'Outward: set new arches first');
    return [1672, 941, o]; },
  '2-start': () => [1672, 941, base + city(start, 'akhu') + start.map(([s, id, x]) => label(wing(s) + (x + size[id][0] / 2) * U, Y0 + 44, names[id])).join('')],
  '3-grown': () => [1672, 941, base + city(grown, 'akhu')],
  '4-two-looks': () => { const v = [200, 250], cut = (l, y) => `<svg y="${y}" width="1672" height="620" viewBox="0 130 1672 620">${base}${city(grown, l)}</svg>`; return [1672, 1250, cut('kit', 0) + cut('akhu', 630) + `<rect y="619" width="1672" height="12" fill="#17131d"/>` + label(150, 36, 'A · As drawn so far', 17) + label(180, 668, 'B · The Akhu build like this', 17)]; },
  '5-buildings': () => { const rows = [['glasshouse', 'orchard', 'granary', 'foundry'], ['maskhouse', 'archive', 'infirmary', 'watch', 'brought'], ['workshop', 'guest', 'listening']]; const W = 1240; let o = `<rect width="${W}" height="900" fill="#d9b48f"/><rect width="${W}" height="900" fill="url(#sky)"/>`, y = 60;
    rows.forEach((r, i) => { const mh = Math.max(...r.map(n => size[n][1])), tw = r.reduce((a, n) => a + size[n][0] * U, 0), gp = Math.min(70, (W - 80 - tw) / (r.length - 1)); let x = (W - tw - gp * (r.length - 1)) / 2; const b = y + mh * U; for (const n of r) { const [w, h] = size[n]; o += g(x, b - h * U, B[n](w * U, h * U)); o += text(x + w * U / 2, b + 26, names[n], { a: 'middle', s: 18, w: 700, c: '#2a1c2e' }) + text(x + w * U / 2, b + 47, `${w} wide · ${h} high`, { a: 'middle', s: 14, c: '#4a3444' }); x += w * U + gp; } y = b + 92; });
    return [W, y - 20, o]; },
  '6-rules': () => { const W = 1500, pw = 292; let o = `<rect width="${W}" height="420" fill="#d9b48f"/>`; const F = 330;
    const p = (i, ok, t, u, s) => { const x = 10 + i * (pw + 4); o += `<rect x="${x}" y="10" width="${pw - 4}" height="400" fill="#ecd2b2" stroke="#8a6a58"/>` + `<path d="M${x} ${F}h${pw - 4}v9h-${pw - 4}Z" fill="${C.d1}"/>` + g(x, 0, s) + text(x + 14, 42, (ok ? '✓ ' : '✗ ') + t, { s: 18, w: 700, c: ok ? '#1e6b45' : '#a3271b' }) + text(x + 14, 385, u, { s: 14, c: '#3a2834' }); };
    const b = (n, x, y, dim) => g(x, F - (y + size[n][1]) * U, B[n](size[n][0] * U, size[n][1] * U)) + (dim ? `<rect x="${x}" y="${F - (y + size[n][1]) * U}" width="${size[n][0] * U}" height="${size[n][1] * U}" fill="#17131d" opacity=".62"/>` : '');
    p(0, 1, 'It stands and is reached', 'One lift serves both sides.', b('glasshouse', 20, 0) + b('maskhouse', 44, 2) + g(20 + 4 * U, F - 3 * U, parts.lift(U, 3 * U)));
    p(1, 0, 'No way down', 'It stands, but it stays dark.', b('glasshouse', 40, 0) + b('maskhouse', 64, 2, 1));
    p(2, 1, 'Across a bridge', 'The same level needs no second lift.', b('watch', 6, 0) + g(6 + 2 * U, F - 3 * U, parts.lift(U, 3 * U + 0)) + g(6 + 3 * U, F - 2 * U, parts.bridge(1.1 * U)) + g(6 + 4.1 * U, F - 2 * U, parts.arch(1.7 * U, 2 * U)) + `<g transform="translate(${6 + 4.1 * U} ${F - 4 * U})">${B.watch(1.65 * U, 2 * U)}</g>`);
    p(3, 1, 'One cell over the edge', 'A corbel carries it.', b('maskhouse', 80, 0) + g(80 - U, F - 3 * U, parts.corbel(U, U)) + g(80 - U, F - 5 * U, B.glasshouse(4 * U, 2 * U)) + g(80 + 3 * U, F - 4 * U, parts.lift(U, 4 * U)));
    p(4, 0, 'Nothing carries it', 'Set a pier or an arch beneath.', b('watch', 24, 0) + g(24 + U, F - 5 * U, B.glasshouse(4 * U, 2 * U)) + `<rect x="${24 + U}" y="${F - 5 * U}" width="${4 * U}" height="${2 * U}" fill="#a3271b" opacity=".35"/>`);
    return [W, 420, o]; },
  '7-danger': () => { let o = ''; const st = [['Danger 10', 0, .0, 1], ['Danger 40', 95, .16, .9], ['Danger 80', 195, .36, .6]]; st.forEach(([t, rise, dark, li], i) => { const x = i * 640; let m = ''; for (let k = 0; k < 34; k++) { const cx = (k * 397) % 1672, cy = 800 - rise * 1.05 + ((k * 73) % 60); m += `<ellipse cx="${cx}" cy="${cy}" rx="${130 + (k * 31) % 110}" ry="${34 + (k * 17) % 26}" fill="url(#mist${i})"/>`; } const c = ['#e9c9d4', '#a98fb4', '#4f3f63'][i];
      o += `<svg x="${x}" width="630" height="355" viewBox="0 0 1672 941"><defs><radialGradient id="mist${i}"><stop offset="0" stop-color="${c}"/><stop offset=".6" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>${base}<g>${city(grown, 'akhu')}</g><rect width="1672" height="941" fill="#1d1236" opacity="${dark}"/>${rise ? m + `<rect y="${815 - rise}" width="1672" height="400" fill="${c}" opacity=".9"/>` : ''}</svg>` + label(x + 78, 32, t); }); return [1910, 355, o]; },
};
(async () => { const br = await chromium.launch(), only = process.argv[2]; for (const n of Object.keys(pics)) { if (only && !n.startsWith(only)) continue; const [w, h, s] = pics[n](); const p = await br.newPage({ viewport: { width: w, height: Math.round(h) } }); await p.setContent(`<body style="margin:0;background:#17131d">${svg(w, Math.round(h), s)}</body>`); await p.waitForTimeout(400); await p.screenshot({ path: path.join(__dirname, n + '.jpg'), type: 'jpeg', quality: 86 }); await p.close(); } await br.close(); })();
