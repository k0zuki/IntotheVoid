// Two sizes for the Akhu beside ChatGPT's Glasshouse, for question H3. Run: node design/home/scale.cjs
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../..', f)).toString('base64');
const street = b64('devkit/Art/04-Threshold/A61-Empty-Golden-Viaduct-Beneath-Mountain-Peaks.png'), sheet = b64('art/concepts/J-012/c-building-parts.png');
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1640, height: 560 } });
  await p.setContent('<body style="margin:0"><canvas id=c width=1640 height=560></canvas>');
  await p.evaluate(async ([street, sheet]) => { const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; }); const A = await load(street), S = await load(sheet);
    const k = document.createElement('canvas'); k.width = 510; k.height = 330; const q = k.getContext('2d', { willReadFrequently: true }); q.drawImage(S, 40, 530, 510, 330, 0, 0, 510, 330);
    const d = q.getImageData(0, 0, 510, 330), a = d.data, st = [], seen = new Uint8Array(510 * 330), bg = i => Math.abs(a[i * 4] - a[0]) + Math.abs(a[i * 4 + 1] - a[1]) + Math.abs(a[i * 4 + 2] - a[2]) < 42; const ref = [a[0], a[1], a[2]];
    const isBg = i => Math.abs(a[i * 4] - ref[0]) + Math.abs(a[i * 4 + 1] - ref[1]) + Math.abs(a[i * 4 + 2] - ref[2]) < 42; for (let x = 0; x < 510; x++) st.push(x); for (let y = 0; y < 330; y++) st.push(y * 510, y * 510 + 509);
    while (st.length) { const i = st.pop(); if (i < 0 || i >= seen.length || seen[i] || !isBg(i)) continue; seen[i] = 1; const x = i % 510; if (x) st.push(i - 1); if (x < 509) st.push(i + 1); st.push(i - 510, i + 510); } for (let i = 0; i < seen.length; i++) if (seen[i]) a[i * 4 + 3] = 0; q.putImageData(d, 0, 0);
    const c = document.getElementById('c').getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    [[0, 15, 12, 'A · 15 pixels, as in the picture'], [826, 5, 110, 'B · 5 pixels']].forEach(([ox, h, n, t]) => { c.save(); c.beginPath(); c.rect(ox, 0, 814, 560); c.clip(); c.translate(ox, 0); c.scale(3, 3); c.imageSmoothingEnabled = false; c.drawImage(A, 300, 480, 272, 187, 0, 0, 272, 187); c.imageSmoothingEnabled = true; c.drawImage(k, 36, 163 - 124, 192, 124);
      for (let j = 0; j < n; j++) { const x = h > 9 ? 12 + j * 22 + r() * 8 : 4 + r() * 264, y = 164 + r() * (h > 9 ? 3 : 7), w = h * .4; c.fillStyle = ['#4a3a4a', '#6b3a2c', '#3c4460', '#6a5330'][j % 4]; c.beginPath(); c.moveTo(x - w * .35, y - h * .75); c.lineTo(x + w * .35, y - h * .75); c.lineTo(x + w / 2, y); c.lineTo(x - w / 2, y); c.fill(); c.fillStyle = '#f2e2cc'; c.fillRect(x - h * .1, y - h, h * .22, h * .27); }
      c.restore(); c.fillStyle = '#17131dee'; c.fillRect(ox + 16, 16, t.length * 12 + 30, 40); c.fillStyle = '#ffe7bd'; c.font = '20px DejaVu Sans'; c.fillText(t, ox + 30, 43); });
    c.fillStyle = '#17131d'; c.fillRect(814, 0, 12, 560); }, [street, sheet]);
  await p.screenshot({ path: path.join(__dirname, '8-scale.jpg'), type: 'jpeg', quality: 88 }); await br.close(); })();
