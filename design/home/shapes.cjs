// Shape sketches for the buildings of the Akhu. They show outline, size and idea. They are not game art.
// One cell is 48 units. Every function draws into a box of w x h cells, origin top left.
const U = 48;
const C = { ink:'#19141f', d2:'#2a2431', d1:'#3b3443', s:'#51485a', l:'#6d6274', pale:'#ead8c3', pshade:'#bfa48f', gold:'#d8962a', glow:'#ffcf6b', hot:'#ff8f2e',
  rust:'#a1472e', indigo:'#485577', ochre:'#b37d2c', moss:'#6d7a55', plum:'#5d3f5c' };
const P = (pts) => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';
const path = (d, f, s = C.ink, w = 2, x = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
const line = (d, s = C.gold, w = 1.6, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const slab = (pts, f = C.s) => path(P(pts), f);
const eye = (x, y, rx, ry, a = 0, lit = true) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="${lit ? C.glow : C.ink}" stroke="${C.ink}" stroke-width="2.4"/>`;
// Tiny lights: a building houses thousands, so windows are specks.
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function specks(x, y, w, h, n) { let o = ''; for (let i = 0; i < n; i++) { const a = x + Math.round(rnd() * w / 4) * 4, b = y + Math.round(rnd() * h / 6) * 6; o += `<rect x="${a}" y="${b}" width="1.8" height="2.6" fill="${rnd() > .3 ? C.glow : C.hot}" opacity="${.6 + rnd() * .4}"/>`; } return o; }
const gap = (x, y0, y1, w, lit = true) => `<path d="M${x - w * .35} ${y0}L${x + w * .35} ${y0}L${x + w / 2} ${y1}L${x - w / 2} ${y1}Z" fill="${C.ink}"/>` + (lit ? `<path d="M${x - w * .1} ${y0 + 6}L${x + w * .1} ${y0 + 6}L${x + w * .22} ${y1}L${x - w * .22} ${y1}Z" fill="${C.glow}" opacity=".9"/>` : '');
const joints = (x, y, w, h, step = 14) => { let o = ''; for (let b = y + step; b < y + h; b += step) o += `<path d="M${x} ${b}H${x + w}" stroke="${C.ink}" stroke-width=".8" opacity=".45"/>`; return o; };
const foot = (W, H) => slab([[0, H - 9], [W, H - 9], [W, H], [0, H]], C.d1) + line(`M1 ${H - 9}H${W - 1}`);

const B = {
  glasshouse(W, H) { // two ribbed half shells, a glowing crop between them
    const L = `M8 ${H - 9}C2 ${H * .35} ${W * .2} 6 ${W * .46} 5L${W * .46} ${H - 9}Z`, R = `M${W - 8} ${H - 9}C${W - 2} ${H * .35} ${W * .8} 12 ${W * .54} 11L${W * .54} ${H - 9}Z`;
    let o = path(L, '#7d6a4a') + path(R, '#7d6a4a');
    o += `<path d="${L}" fill="url(#crop)"/><path d="${R}" fill="url(#crop)"/>`;
    for (const k of [.14, .27, .38]) o += line(`M${W * (k + .02)} ${H - 9}C${W * k} ${H * .4} ${W * (k + .06)} 14 ${W * .46} 7`, C.pale, 3) + line(`M${W * (.98 - k)} ${H - 9}C${W * (1 - k)} ${H * .4} ${W * (.94 - k)} 20 ${W * .54} 13`, C.pale, 3);
    for (let x = 16; x < W - 12; x += 7) if (Math.abs(x - W / 2) > 12) o += line(`M${x} ${H - 10}q${2 - rnd() * 4} -${8 + rnd() * 9} ${3 - rnd() * 6} -${15 + rnd() * 14}`, '#d9c25f', 2);
    return o + gap(W / 2, 4, H - 9, W * .07) + foot(W, H); },
  orchard(W, H) { // long low trough, one wide mask, pods hanging from cords
    let o = slab([[4, H - 9], [10, H * .62], [W - 10, H * .62], [W - 4, H - 9]], C.s) + joints(9, H * .62, W - 18, H * .3, 10) + specks(18, H * .7, W - 40, H * .16, 46);
    for (const x of [22, W * .34, W * .66, W - 22]) o += slab([[x - 6, H * .64], [x - 4, 12], [x + 4, 12], [x + 6, H * .64]], C.d1);
    o += path(`M2 22C${W * .2} 2 ${W * .36} 4 ${W * .485} 7L${W * .485} 21C${W * .3} 22 ${W * .15} 26 6 34Z`, C.pale) + path(`M${W - 2} 22C${W * .8} 2 ${W * .64} 4 ${W * .515} 7L${W * .515} 21C${W * .7} 22 ${W * .85} 26 ${W - 6} 34Z`, C.pale);
    for (const k of [.16, .28, .4, .6, .72, .84]) o += eye(W * k, 15.5, 8, 2.6, (k - .5) * 14);
    for (let x = 34; x < W - 24; x += 13) { if (Math.abs(x - W * .34) < 10 || Math.abs(x - W * .66) < 10) continue; const l = 12 + rnd() * 18; o += line(`M${x} 26v${l}`, '#4d5a3a', 1.6) + `<ellipse cx="${x}" cy="${28 + l}" rx="4.4" ry="6.6" fill="${rnd() > .45 ? '#8fa05c' : '#e0903a'}" stroke="${C.ink}" stroke-width="1.4"/>`; }
    return o + foot(W, H); },
  foundry(W, H) { // heavy block mask with four burning eyes, heat leaves through standing plates
    let o = ''; for (const [x, t] of [[.1, .2], [.2, .06], [.3, .14]]) o += slab([[W * x, H * .6], [W * x + 3, H * t], [W * (x + .07), H * (t + .05)], [W * (x + .085), H * .6]], C.d1) + line(`M${W * x + 4} ${H * t + 4}L${W * x + 2} ${H * .55}`, C.hot, 1.4);
    o += slab([[3, H - 9], [12, H * .44], [W * .4, H * .36], [W * .62, H * .3], [W - 14, H * .42], [W - 3, H - 9]], C.s) + joints(12, H * .46, W - 26, H * .45, 12) + specks(16, H * .56, W * .22, H * .32, 26) + specks(W * .78, H * .56, W * .15, H * .32, 20);
    o += path(`M${W * .33} ${H * .38}L${W * .7} ${H * .26}L${W * .79} ${H * .4}L${W * .74} ${H * .8}L${W * .56} ${H * .87}L${W * .54} ${H * .62}L${W * .5} ${H * .62}L${W * .49} ${H * .87}L${W * .35} ${H * .8}L${W * .28} ${H * .5}Z`, C.pale) + line(`M${W * .7} ${H * .27}l-6 12 7 9 -5 10`, C.gold, 3);
    for (const [x, y] of [[.4, .48], [.4, .64], [.65, .45], [.65, .62]]) o += `<ellipse cx="${W * x}" cy="${H * y}" rx="13" ry="7" fill="${C.hot}" opacity=".45"/>` + eye(W * x, H * y, 9, 4.6);
    return o + `<path d="M${W * .495} ${H * .64}h${W * .045}l4 ${H * .3}h-${W * .09}Z" fill="${C.hot}"/>` + foot(W, H); },
  granary(W, H) { // stacked, overlapping bands around a full middle
    let o = slab([[W * .1, H - 9], [W * .16, H * .16], [W * .84, H * .1], [W * .9, H - 9]], C.d1);
    const b = (y, h, k, t) => path(`M${W * (.03 + k)} ${y + h}C${W * (.08 + k)} ${y + 4} ${W * .4} ${y - 7 + t} ${W * (.95 - k)} ${y + t}L${W * (.97 - k)} ${y + h * .55 + t}C${W * .5} ${y + h * .55} ${W * .3} ${y + h * .8} ${W * (.03 + k)} ${y + h}Z`, C.pale) + line(`M${W * (.12 + k)} ${y + h * .62}C${W * .35} ${y + h * .2} ${W * .6} ${y + h * .2 + t} ${W * (.9 - k)} ${y + h * .25 + t}`, C.pshade, 2);
    o += b(16, 36, .09, -4) + b(H * .36, 38, .04, -4) + b(H * .63, 38, 0, -4) + line(`M${W * .78} ${H * .64}l-7 9 5 9`, C.gold, 3);
    for (const y of [.33, .6]) o += `<rect x="${W * .2}" y="${H * y - 1}" width="${W * .6}" height="4" fill="${C.glow}" opacity=".9"/>`;
    return o + specks(W * .16, H * .86, W * .68, 8, 14) + foot(W, H); },
  archive(W, H) { // standing slabs like pages, the masks of the dead hang between them
    let o = slab([[6, H - 9], [12, H * .62], [W - 12, H * .62], [W - 6, H - 9]], C.s) + joints(12, H * .62, W - 24, H * .3, 11) + specks(20, H * .72, W - 44, H * .17, 60);
    const t = [.42, .24, .32, .1, .0, .07, .27, .2, .4], n = t.length, s = (W - 28) / n;
    t.forEach((k, i) => { const x = 14 + i * s; o += slab([[x, H * .68], [x + 2, H * k + 5], [x + s * .56, H * k + 11], [x + s * .62, H * .68]], i % 2 ? C.s : C.l) + line(`M${x + 3} ${H * k + 7}L${x + 1.6} ${H * .66}`, C.gold, 1.2) + `<rect x="${x + s * .68}" y="${H * .4}" width="${s * .26}" height="${H * .27}" fill="${C.glow}" opacity=".75"/>`; });
    for (const [i, k] of [[1, .52], [2, .58], [5, .56], [6, .5]]) { const x = 14 + i * s + s * .8; o += line(`M${x} ${H * .36}v${H * (k - .36)}`, C.ink, 1) + path(`M${x - 6} ${H * k - 3}q6 -7 12 0q0 9 -6 14q-6 -5 -6 -14Z`, C.pale, C.ink, 1.4) + eye(x - 2.4, H * k + 1, 1.2, .8) + eye(x + 2.4, H * k + 1, 1.2, .8); }
    return o + gap(W * .5, H * .66, H - 9, 13) + foot(W, H); },
  maskhouse(W, H) { // one great split mask, the new face waits in the gap
    let o = slab([[4, H - 9], [16, H * .36], [W * .4, H * .2], [W * .6, H * .2], [W - 16, H * .36], [W - 4, H - 9]], C.s) + joints(14, H * .4, W - 28, H * .5, 12) + specks(12, H * .62, 18, H * .26, 14) + specks(W - 32, H * .62, 18, H * .26, 14);
    o += path(`M${W * .46} 5C${W * .26} 8 ${W * .15} ${H * .3} ${W * .19} ${H * .5}C${W * .23} ${H * .7} ${W * .36} ${H * .84} ${W * .45} ${H * .92}Z`, C.pale) + path(`M${W * .55} 14C${W * .76} 14 ${W * .86} ${H * .32} ${W * .81} ${H * .52}C${W * .77} ${H * .7} ${W * .65} ${H * .8} ${W * .56} ${H * .86}Z`, C.pale);
    o += eye(W * .33, H * .43, 5, 12, 14) + eye(W * .69, H * .43, 5, 12, -14) + gap(W * .505, 10, H - 9, 14) + line(`M${W * .24} ${H * .62}l9 4 4 10 8 4`, C.gold, 3);
    return o + path(`M${W * .505 - 6} ${H * .5}q6 -8 12 0q0 10 -6 16q-6 -6 -6 -16Z`, '#fff3df', C.ink, 1.6) + foot(W, H); },
  infirmary(W, H) { // a round, mended mask under drawn cloth
    let o = slab([[4, H - 9], [10, H * .5], [W * .3, H * .4], [W * .7, H * .4], [W - 10, H * .5], [W - 4, H - 9]], C.s) + joints(10, H * .5, W - 20, H * .42, 12) + specks(16, H * .72, W * .2, H * .18, 24) + specks(W * .76, H * .72, W * .17, H * .18, 24);
    o += path(`M6 ${H * .52}Q${W * .16} ${H * .3} ${W * .36} ${H * .26}L${W * .34} ${H * .46}Q${W * .2} ${H * .62} 8 ${H * .66}Z`, C.moss) + path(`M${W - 6} ${H * .52}Q${W * .84} ${H * .3} ${W * .64} ${H * .26}L${W * .66} ${H * .46}Q${W * .8} ${H * .62} ${W - 8} ${H * .66}Z`, C.moss);
    o += line(`M${W * .1} ${H * .55}Q${W * .22} ${H * .42} ${W * .33} ${H * .36}M${W * .9} ${H * .55}Q${W * .78} ${H * .42} ${W * .67} ${H * .36}`, '#465038', 2);
    o += `<circle cx="${W / 2}" cy="${H * .45}" r="${H * .37}" fill="${C.pale}" stroke="${C.ink}" stroke-width="2"/>` + line(`M${W * .56} ${H * .09}l-10 17 13 13 -9 16 11 15 -5 13`, C.gold, 5) + eye(W * .41, H * .42, 7, 5) + eye(W * .44, H * .57, 5.5, 4) + eye(W * .62, H * .37, 6, 4.4);
    return o + gap(W / 2, H * .8, H - 9, 16) + foot(W, H); },
  watch(W, H) { // two horns, open between them, looking at the stair
    let o = slab([[8, H - 9], [16, H * .5], [W - 16, H * .5], [W - 8, H - 9]], C.s) + joints(14, H * .5, W - 28, H * .42, 11) + specks(18, H * .74, W - 40, H * .16, 18);
    o += path(`M${W * .2} 3L${W * .36} 10C${W * .38} ${H * .28} ${W * .44} ${H * .33} ${W * .5} ${H * .33}C${W * .56} ${H * .33} ${W * .62} ${H * .28} ${W * .64} 14L${W * .8} 8C${W * .86} ${H * .3} ${W * .82} ${H * .5} ${W * .5} ${H * .8}C${W * .18} ${H * .5} ${W * .14} ${H * .3} ${W * .2} 3Z`, C.pale);
    o += eye(W * .33, H * .4, 3.6, 8, -18) + eye(W * .67, H * .4, 3.6, 8, 18) + eye(W * .42, H * .55, 2.6, 5, -14) + eye(W * .58, H * .55, 2.6, 5, 14) + line(`M${W * .5} ${H * .35}V${H * .78}`, C.ink, 2) + line(`M${W * .22} 14l8 9 -5 9`, C.gold, 3);
    return o + foot(W, H); },
  workshop(W, H) { // two jaws holding a piece in the air
    let o = slab([[4, H - 9], [8, H * .2], [W * .2, H * .06], [W * .3, H * .16], [W * .33, H - 9]], C.s) + slab([[W - 4, H - 9], [W - 8, H * .14], [W * .8, H * .02], [W * .7, H * .12], [W * .67, H - 9]], C.s) + joints(8, H * .2, W * .24, H * .7, 12) + joints(W * .69, H * .2, W * .26, H * .7, 12) + specks(16, H * .4, W * .14, H * .46, 34) + specks(W * .75, H * .4, W * .16, H * .46, 34);
    o += slab([[W * .3, H * .72], [W * .7, H * .72], [W * .67, H - 9], [W * .33, H - 9]], C.d1) + specks(W * .37, H * .77, W * .26, H * .12, 22);
    o += path(`M${W * .24} ${H * .24}L${W * .43} ${H * .3}L${W * .39} ${H * .43}L${W * .43} ${H * .57}L${W * .24} ${H * .64}Z`, C.pale) + path(`M${W * .76} ${H * .22}L${W * .57} ${H * .28}L${W * .61} ${H * .42}L${W * .57} ${H * .56}L${W * .76} ${H * .62}Z`, C.pale);
    for (const y of [.33, .4, .47]) o += line(`M${W * .4} ${H * y}H${W * .6}`, C.gold, 3);
    return o + slab([[W * .455, H * .29], [W * .55, H * .27], [W * .565, H * .53], [W * .44, H * .55]], C.indigo) + line(`M${W * .5} ${H * .3}V${H * .52}`, C.glow, 2) + eye(W * .3, H * .42, 5, 3) + eye(W * .7, H * .4, 5, 3) + foot(W, H); },
  guest(W, H) { // an open place, a wide mask as a roof, one table
    let o = `<path d="M${W * .12} ${H * .3}H${W * .88}V${H - 9}H${W * .12}Z" fill="${C.d2}"/><path d="M${W * .2} ${H * .4}H${W * .8}V${H - 9}H${W * .2}Z" fill="url(#warm)"/>`;
    for (const x of [.05, .81]) o += slab([[W * x, H - 9], [W * (x + .02), H * .34], [W * (x + .12), H * .3], [W * (x + .14), H - 9]], C.s) + specks(W * (x + .035), H * .46, W * .07, H * .42, 16);
    o += path(`M2 ${H * .34}C${W * .2} ${H * .1} ${W * .34} ${H * .04} ${W * .487} ${H * .05}L${W * .487} ${H * .36}C${W * .34} ${H * .28} ${W * .2} ${H * .34} 6 ${H * .46}Z`, C.pale) + path(`M${W - 2} ${H * .34}C${W * .8} ${H * .1} ${W * .66} ${H * .04} ${W * .513} ${H * .05}L${W * .513} ${H * .36}C${W * .66} ${H * .28} ${W * .8} ${H * .34} ${W - 6} ${H * .46}Z`, C.pale);
    for (const k of [.16, .28, .4, .6, .72, .84]) o += eye(W * k, H * (.27 - .13 * (1 - Math.abs(k - .5) * 2)), 8, 3, (k - .5) * 40);
    o += path(`M${W * .2} ${H * .36}Q${W * .24} ${H * .6} ${W * .2} ${H * .8}L${W * .29} ${H * .74}Q${W * .33} ${H * .5} ${W * .3} ${H * .33}Z`, C.rust) + path(`M${W * .8} ${H * .36}Q${W * .76} ${H * .6} ${W * .8} ${H * .8}L${W * .71} ${H * .74}Q${W * .67} ${H * .5} ${W * .7} ${H * .33}Z`, C.rust);
    return o + slab([[W * .38, H * .8], [W * .62, H * .8], [W * .56, H * .85], [W * .54, H - 9], [W * .46, H - 9], [W * .44, H * .85]], C.l) + line(`M${W * .38} ${H * .8}H${W * .62}`) + foot(W, H); },
  listening(W, H) { // a sickle turned towards the Grand Void, small weights hang still beneath it
    let o = slab([[8, H - 9], [16, H * .66], [W * .4, H * .52], [W * .62, H * .56], [W - 16, H * .68], [W - 8, H - 9]], C.s) + joints(14, H * .66, W - 28, H * .27, 12) + specks(20, H * .76, W - 44, H * .14, 30);
    o += slab([[W * .4, H * .6], [W * .45, H * .24], [W * .57, H * .24], [W * .62, H * .6]], C.d1);
    o += path(`M3 ${H * .2}C${W * .26} ${H * -.01} ${W * .74} ${H * -.01} ${W * .9} ${H * .23}C${W * .97} ${H * .36} ${W * .93} ${H * .46} ${W * .88} ${H * .54}C${W * .72} ${H * .47} ${W * .62} ${H * .38} ${W * .48} ${H * .28}C${W * .34} ${H * .2} ${W * .18} ${H * .18} 3 ${H * .2}Z`, C.pale);
    o += eye(W * .73, H * .3, 10, 3.6, 42) + eye(W * .84, H * .37, 8, 3, 50) + line(`M${W * .5} ${H * .055}l5 11 -6 10`, C.gold, 3);
    for (const [k, l] of [[.12, .16], [.22, .24], [.32, .12]]) o += line(`M${W * k} ${H * .19}v${H * l}`, C.gold, 1.4) + `<circle cx="${W * k}" cy="${H * (.19 + l)}" r="4.4" fill="${C.d1}" stroke="${C.gold}" stroke-width="1.6"/>`;
    return o + gap(W * .51, H * .68, H - 9, 12) + foot(W, H); },
  brought(W, H) { // something no Akhu would build: round, wet, leaning
    let o = `<path d="M10 ${H - 9}C-4 ${H * .5} ${W * .2} ${H * .3} ${W * .32} ${H * .5}C${W * .3} ${H * .1} ${W * .62} -6 ${W * .66} ${H * .36}C${W * .82} ${H * .2} ${W + 4} ${H * .5} ${W - 10} ${H - 9}Z" fill="#2f7f78" stroke="${C.ink}" stroke-width="2.4"/>`;
    for (const [x, y, r] of [[.2, .62, 12], [.48, .34, 16], [.8, .56, 12], [.38, .72, 8], [.62, .68, 10]]) o += `<circle cx="${W * x}" cy="${H * y}" r="${r}" fill="#7fe0c4" opacity=".85" stroke="${C.ink}" stroke-width="2"/><circle cx="${W * x}" cy="${H * y}" r="${r * .45}" fill="#e8fff0"/>`;
    return o + foot(W, H); },
};
const parts = {
  arch(W, H) { return slab([[0, 0], [W, 0], [W, H], [W - 13, H], [W * .53, 13], [W * .47, 13], [13, H], [0, H]], C.d1) + line(`M0 2H${W}`) + line(`M15 ${H - 1}L${W * .47} 14M${W - 15} ${H - 1}L${W * .53} 14`, C.l, 1.4); },
  pier(W, H) { return slab([[W * .28, 0], [W * .72, 0], [W * .82, H], [W * .18, H]], C.d1) + line(`M${W * .5} 5V${H - 5}`, C.gold, 1.4); },
  corbel(W, H) { return slab([[0, 0], [W, 0], [W, H * .9]], C.d1) + line(`M0 2H${W}`); },
  lift(W, H) { let o = `<rect x="5" y="0" width="${W - 10}" height="${H}" fill="${C.ink}" opacity=".82"/>` + slab([[4, 0], [12, 0], [12, H], [4, H]], C.s) + slab([[W - 12, 0], [W - 4, 0], [W - 4, H], [W - 12, H]], C.s) + line(`M${W / 2} 2V${H - 2}`, C.gold, 1.2);
    for (let y = H; y > 0; y -= U) o += line(`M4 ${y - 1}H${W - 4}`, C.gold, 1.2); const cy = H * .42; return o + slab([[14, cy], [W - 14, cy], [W - 14, cy + 19], [14, cy + 19]], C.pale) + `<rect x="18" y="${cy + 6}" width="${W - 36}" height="6" fill="${C.glow}"/>`; },
  stair(W, H) { let d = `M0 ${H}`; const n = 9; for (let i = 0; i < n; i++) d += `V${H - (i + 1) * H / n}H${(i + 1) * W / n}`; return path(d + `V${H * .22}L${W * .26} ${H}Z`, C.s) + line(d, C.gold, 1.3); },
  bridge(W) { return slab([[0, 0], [W, 0], [W, 7], [W * .5, 13], [0, 7]], C.s) + line(`M0 0H${W}`) + line(`M0 -8H${W}`, C.gold, 1.1) + line(`M4 0v-8M${W * .25} 0v-8M${W * .5} 0v-8M${W * .75} 0v-8M${W - 4} 0v-8`, C.gold, 1.1); },
  terrace(W) { return slab([[0, 0], [W, 0], [W, 6], [0, 6]], C.s) + line(`M0 0H${W}`); },
};
const defs = `<linearGradient id="crop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0" stop-opacity=".25"/><stop offset="1" stop-color="#ffb93c" stop-opacity=".8"/></linearGradient><linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2a1c"/><stop offset="1" stop-color="#f0a040"/></linearGradient>`;
const names = { glasshouse:'Glasshouse', orchard:'Orchard', foundry:'Foundry', granary:'Granary', archive:'Archive', maskhouse:'Mask House', infirmary:'Infirmary', watch:'Watch', workshop:'Workshop', guest:'Guest Court', listening:'Listening House', brought:'Brought home' };
const size = { glasshouse:[4,2], orchard:[6,2], foundry:[4,3], granary:[3,3], archive:[5,3], maskhouse:[3,3], infirmary:[4,3], watch:[2,3], workshop:[4,3], guest:[4,3], listening:[3,4], brought:[4,3] };
module.exports = { U, C, B, parts, defs, names, size };
