// Plain diagrams of the slots for T-006. Blocks, not art. Run: node design/home/slots.cjs. Needs Playwright with Chromium.
const path = require('path'), { chromium } = require('playwright');
const K = { Glasshouse:['#4f8f78',4,2], Foundry:['#b5562c',4,3], 'Mask House':['#cdb694',4,3], Archive:['#566aa0',4,3], Workshop:['#8a6fa8',4,2], 'Hinge House':['#b08a2e',2,3] };
const U = 40, T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="DejaVu Sans" font-size="${o.s || 14}" font-weight="${o.w || 400}" fill="${o.c || '#1d1722'}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const R = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
// One wing. X0 is its left edge, Y0 the street. Everything is given in slots.
function wing(X0, Y0) { const X = a => X0 + a * U, Y = b => Y0 - b * U; return {
  grid: (w, h) => { let o = ''; for (let i = 0; i <= w; i++) o += `<path d="M${X(i)} ${Y(0)}V${Y(h)}" stroke="#8d7c8e" stroke-opacity=".35"/>`; for (let j = 0; j <= h; j++) o += `<path d="M${X(0)} ${Y(j)}H${X(w)}" stroke="#8d7c8e" stroke-opacity=".35"/>`; return o; },
  street: (a, w) => R(X(a), Y(0), w * U, 16, '#3b3443') + R(X(a), Y(0), w * U, 4, '#d8962a'),
  arch: (a, n) => R(X(a), Y(0), 4 * U, 16, '#3b3443') + R(X(a), Y(0), 4 * U, 4, '#d8962a') + `<path d="M${X(a)} ${Y(0) + 16}v44h16q0 -36 ${2 * U - 16} -36t${2 * U - 16} 36h16v-44Z" fill="#3b3443"/>` + (n ? T(X(a + 2), Y(0) + 78, n, { s: 13 }) : ''),
  b: (n, a, b, o = {}) => { const [c, w, h] = K[n]; return `<g opacity="${o.ghost ? .5 : 1}">` + R(X(a) + 2, Y(b + h) + 2, w * U - 4, h * U - 4, c, `rx="5" stroke="#1d1722" stroke-width="2" ${o.ghost ? 'stroke-dasharray="6 4"' : ''}`) + n.split(' ').map((s, i, l) => T(X(a + w / 2), Y(b + h / 2) + 5 + (i - (l.length - 1) / 2) * 17, s, { c: '#fff', w: 700, s: 14 })).join('') + '</g>'; },
  deck: (a, w, b, g) => R(X(a), Y(b), w * U, 7, g ? '#2f9e6e' : '#1d1722') + R(X(a), Y(b), w * U, 3, g ? '#2f9e6e' : '#d8962a'),
  pier: (a, b, h, g) => R(X(a) - 5, Y(b + h) + 7, 10, h * U - 7, g ? '#2f9e6e' : '#1d1722'),
  back: (a, b, h) => R(X(a) + 9, Y(b + h) + 7, U - 18, h * U - 7, '#a5929c') + R(X(a) + 4, Y(b + h) + 7, U - 8, 8, '#a5929c'),
  seat: (a, b) => R(X(a) + 10, Y(b) + 1, U - 20, 9, '#ffcf6b', 'stroke="#1d1722"'),
  bridge: (a, w, b) => R(X(a), Y(b), w * U, 4, '#d8962a') + `<path d="M${X(a)} ${Y(b) + 4}q${w * U / 2} 14 ${w * U} 0" fill="#6d6274"/>`,
  lift: (a, b, h, g) => R(X(a) + 8, Y(b + h) - 12, U - 16, h * U + 12, g ? '#2f9e6e' : '#4a4152', 'rx="3"') + `<path d="M${X(a) + U / 2} ${Y(b + h)}V${Y(b)}" stroke="#ffcf6b" stroke-width="3" stroke-dasharray="5 5"/>`,
  stair: (a, b, h, up, g) => { let d = up === 'left' ? `M${X(a + h)} ${Y(b)}` : `M${X(a)} ${Y(b)}`; for (let i = 0; i < h * 3; i++) d += `v${-U / 3}h${(up === 'left' ? -1 : 1) * U / 3}`; d += `V${Y(b)}Z`; return `<path d="${d}" fill="${g ? '#2f9e6e' : '#6d6274'}" stroke="#1d1722" stroke-width="1.5"/>`; },
  X, Y }; }
const svg = (w, h, s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${R(0, 0, w, h, '#efe2d3')}${s}</svg>`;
const pics = {
  '9-clicking-in': () => { let o = ''; const H = 372, cell = (i, t, u, f) => { const x = 12 + i * 372, w = wing(x + 26, 304); o += R(x, 12, 360, H - 24, '#f8f0e6', 'stroke="#8d7c8e"') + T(x + 16, 38, t, { a: 'start', w: 700, s: 16 }) + T(x + 16, 346, u, { a: 'start', s: 12.5 }) + w.grid(8, 6) + w.street(0, 8) + w.b('Foundry', 0, 0) + f(w); };
    cell(0, '1 · You hold an Archive', 'It clicks onto the slots above the Foundry.', w => `<g transform="translate(10 -8)">${w.b('Archive', 0, 3, { ghost: 1 })}</g>`.replace('translate(10 -8)', 'translate(0 22)'));
    cell(1, '2 · The game adds what carries it', 'Green: a deck and two piers, 8 iron.', w => w.b('Archive', 0, 3, { ghost: 1 }).replace(/<g/, '<g transform="translate(0 0)"') + w.deck(0, 4, 3, 1) + w.pier(0, 0, 3, 1) + w.pier(4, 0, 3, 1));
    cell(2, '3 · … and the cheapest way', 'A stair for 3 iron. It needs 3 slots of street.', w => w.b('Archive', 0, 3, { ghost: 1 }) + w.deck(0, 4, 3, 1) + w.pier(0, 0, 3, 1) + w.pier(4, 0, 3, 1) + w.stair(4, 0, 3, 'left', 1));
    cell(3, '4 · You turn the wheel: a lift', 'A lift for 12 iron. It needs only 1 slot.', w => w.b('Archive', 0, 3, { ghost: 1 }) + w.deck(0, 4, 3, 1) + w.pier(0, 0, 3, 1) + w.pier(4, 0, 3, 1) + w.lift(4, 0, 3, 1));
    return [1500, H, o]; },
  '10-three-cities': () => { let o = ''; const row = (y, h, t, w, e, ex) => { const W = wing(40, y), E = wing(660, y); o += T(40, y - h * U - 18, t, { a: 'start', w: 700, s: 18 }) + W.grid(12, h) + E.grid(ex, h) + W.street(0, 12) + E.street(0, 12) + `<path d="M520 ${y}h140l30 56H490Z" fill="#c9a36a"/>` + R(560, y - h * U, 10, h * U, '#3b3443') + R(610, y - h * U, 10, h * U, '#3b3443') + w(W) + e(E); };
    row(200, 3, 'First turn: three buildings, no parts', w => w.b('Glasshouse', 4, 0), e => e.b('Mask House', 0, 0) + e.b('Foundry', 4, 0), 12);
    row(520, 5, 'Middle: seven buildings, 30 iron for parts', w => w.b('Glasshouse', 0, 0) + w.b('Hinge House', 4, 0) + w.b('Archive', 6, 0) + [0, 4, 6, 10].map(a => w.pier(a, 0, 3)).join('') + w.deck(0, 10, 3) + w.lift(10, 0, 3) + w.b('Glasshouse', 0, 3) + w.b('Workshop', 6, 3), e => e.b('Mask House', 0, 0) + e.b('Foundry', 4, 0), 12);
    row(1000, 9, 'Late: thirteen buildings, 120 iron for parts', w => w.b('Glasshouse', 0, 0) + w.b('Hinge House', 4, 0) + w.b('Archive', 6, 0) + [0, 4, 6, 10].map(a => w.pier(a, 0, 3) + w.pier(a, 3, 3)).join('') + w.b('Glasshouse', 0, 3) + w.b('Workshop', 6, 3) + w.b('Foundry', 0, 6) + w.b('Mask House', 6, 6) + w.deck(0, 10, 3) + w.deck(0, 10, 6) + w.lift(10, 0, 6),
      e => e.arch(12, 'a new arch') + e.b('Mask House', 0, 0) + e.b('Foundry', 4, 0) + e.b('Foundry', 12, 0) + [0, 4, 8, 12, 16].map(a => e.pier(a, 0, 3)).join('') + e.pier(0, 3, 3) + e.pier(4, 3, 3) + e.b('Archive', 0, 3) + e.b('Glasshouse', 0, 6) + e.b('Glasshouse', 12, 3) + e.stair(4, 3, 3, 'left') + e.deck(0, 8, 3) + e.deck(0, 4, 6) + e.deck(12, 4, 3) + e.lift(8, 0, 3) + e.bridge(9, 3, 3), 16);
    return [1340, 1095, o]; },
  // ChatGPT's late city by the joint rules. West counts outward from the gate in its text, so it is mirrored here.
  '11-together': () => { const y = 430, h = 9, W = wing(40, y), E = wing(800, y); let o = T(40, 34, 'Ten buildings by the joint rules', { a: 'start', w: 700, s: 18 }) + W.grid(12, h) + E.grid(16, h);
    o += `<path d="M520 ${y}h280l60 56H460Z" fill="#c9a36a"/>` + R(628, y - h * U, 12, h * U, '#3b3443') + R(680, y - h * U, 12, h * U, '#3b3443');
    const m = (a, w) => 12 - a - w, wp = [0, 4, 8], up = [4, 8];
    o += W.street(0, 12) + E.street(0, 12) + wp.map(a => W.back(m(a, 1), 0, 3)).join('') + up.map(a => W.back(m(a, 1), 3, 3)).join('') + [1, 4, 8, 11].map(a => E.back(a, 0, 3)).join('') + [12, 15].map(a => R(E.X(a) + 9, y + 8, U - 18, 62, '#a5929c')).join('');
    o += [['Glasshouse', 0, 0], ['Hinge House', 4, 0], ['Archive', 6, 0], ['Workshop', 0, 3], ['Glasshouse', 4, 3], ['Mask House', 6, 6]].map(([n, a, b]) => W.b(n, m(a, K[n][1]), b)).join('');
    o += R(W.X(m(8, 2)) + 2, W.Y(5) + 2, 2 * U - 4, 2 * U - 4, '#4f8f78', 'rx="5" stroke="#1d1722" stroke-width="2"') + T(W.X(m(8, 2)) + U, W.Y(4) + 5, 'Room', { c: '#fff', w: 700 });
    o += W.deck(m(0, 10), 10, 3) + W.deck(m(4, 6), 6, 6) + wp.map(a => W.seat(m(a, 1), 3)).join('') + up.map(a => W.seat(m(a, 1), 6)).join('') + W.lift(m(10, 1), 0, 6);
    o += E.b('Foundry', 1, 0) + E.b('Mask House', 8, 0) + E.b('Glasshouse', 1, 3) + E.b('Foundry', 8, 3) + E.deck(1, 4, 3) + E.deck(8, 4, 3) + [1, 4, 8, 11].map(a => E.seat(a, 3)).join('') + E.bridge(5, 3, 3) + E.stair(12, 0, 3, 'left') + E.deck(12, 4, 0) + [12, 15].map(a => E.seat(a, 0)).join('');
    o += T(E.X(14), y + 90, 'new street', { s: 13 }) + R(40, 500, 22, 14, '#a5929c') + T(70, 512, 'Pier, behind the buildings', { a: 'start', s: 13 }) + R(300, 502, 20, 9, '#ffcf6b', 'stroke="#1d1722"') + T(328, 512, 'Mark on the floor above each pier', { a: 'start', s: 13 });
    return [1480, 540, o]; },
};
(async () => { const br = await chromium.launch(), only = process.argv[2]; for (const n in pics) { if (only && !n.startsWith(only)) continue; const [w, h, s] = pics[n](), p = await br.newPage({ viewport: { width: w, height: h } }); await p.setContent(`<body style="margin:0">${svg(w, h, s)}</body>`); await p.screenshot({ path: path.join(__dirname, n + '.png') }); await p.close(); } await br.close(); })();
