// Batch QA preview: sample frames spread across all plans, check luminance / caption pixels /
// geometry audit, and write small JPEG previews (preview/fNNNN.jpg) for visual review.
// Usage: node preview.mjs   (env PREVIEW_N = number of sample frames, default 14)
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const N = Number(process.env.PREVIEW_N || 14);
const ROOT = path.resolve('web');
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/favicon.ico') { res.writeHead(204); res.end(); return; }
  const p = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(p) || !p.startsWith(ROOT)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const browser = await chromium.launch({
  executablePath: process.env.CHROME || chromium.executablePath(),
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader',
    ...(process.env.GL === 'none' ? [] : [`--use-gl=${process.env.GL || 'angle'}`, `--use-angle=${process.env.ANGLE || 'swiftshader'}`]),
    '--ignore-gpu-blocklist', '--disable-gpu-sandbox', '--disable-accelerated-2d-canvas', '--disable-gpu-watchdog', '--hide-scrollbars', ...(process.env.LOCAL_GL ? ['--disable-gpu-compositing'] : [])],
});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const errs = [];
page.on('console', m => { if (m.type() === 'error') { errs.push(m.text()); console.log('CONSOLE ERR:', m.text()); } });
page.on('pageerror', e => { errs.push(String(e)); console.log('PAGE ERR:', String(e)); });
await page.goto(`http://127.0.0.1:${port}/index.html?qa=1`, { waitUntil: 'load' });
try { await page.waitForFunction(() => window.__READY__ === true, null, { timeout: 600000 }); }
catch (e) { throw new Error('startup failed: ' + (errs.join(' | ') || String(e))); }
fs.mkdirSync('preview', { recursive: true });
const shots = await page.evaluate(() => window.__DBG__.SHOTS.map(s => ({ id: s.id, s: s.s, e: s.e, set: s.set })));
// sample: evenly spaced plans, prefer a frame that has an active caption
const frames = [];
const idxs = [];
for (let i = 0; i < N; i++) idxs.push(Math.min(shots.length - 1, Math.round((i + 0.5) * shots.length / N - 0.5)));
for (const k of idxs) {
  const s = shots[Math.max(0, k)];
  const f0 = Math.floor(s.s + (s.e - s.s) * 0.5);
  const f = Math.min(s.e - 3, Math.max(s.s + 3, await page.evaluate(n => {
    const C = window.__DBG__.CAPS;
    const near = C.find(c => c.start <= n && n < c.end);
    if (near) return Math.min(near.end - 2, Math.max(near.start + 1, n));
    const next = C.find(c => c.start > n);
    return next ? next.start + 2 : n;
  }, f0)));
  if (!frames.includes(f)) frames.push(f);
}
const problems = [];
let checkedCaps = 0;
for (const f of frames) {
  const r = await page.evaluate(async n => {
    await window.renderFrame(n);
    const c = document.getElementById('c');
    const W = c.width, H = c.height;
    const g = c.getContext('2d');
    const top = g.getImageData(0, 0, W, Math.round(H * 1500 / 1920)).data;
    let sum = 0, sum2 = 0;
    const cnt = top.length / 4;
    for (let i = 0; i < top.length; i += 4) { const v = (top[i] + top[i + 1] + top[i + 2]) / 3; sum += v; sum2 += v * v; }
    const mean = sum / cnt, std = Math.sqrt(Math.max(0, sum2 / cnt - mean * mean));
    const y0 = Math.round(H * 1480 / 1920), y1 = Math.round(H * 1740 / 1920);
    const band = g.getImageData(0, y0, W, y1 - y0).data;
    let gold = 0, white = 0;
    for (let i = 0; i < band.length; i += 4) {
      const R = band[i], G = band[i + 1], B = band[i + 2];
      if (R > 225 && G > 170 && G < 235 && B > 40 && B < 160) gold++;
      else if (R > 230 && G > 230 && B > 215) white++;
    }
    const cap = window.__DBG__.captionAt(n);
    return { url: c.toDataURL('image/jpeg', 0.82), mean, std, gold, white, cap };
  }, f);
  fs.writeFileSync(`preview/f${String(f).padStart(5, '0')}.jpg`, Buffer.from(r.url.split(',')[1], 'base64'));
  if (r.mean < 8 || r.std < 12) problems.push(`DULL frame ${f}: mean=${r.mean.toFixed(1)} std=${r.std.toFixed(1)}`);
  if (r.cap) { checkedCaps++; if (!(r.white + r.gold > 600)) problems.push(`CAPTION MISSING frame ${f} "${r.cap}": white=${r.white} gold=${r.gold}`); }
  const a = await page.evaluate(n => window.__AUDIT__(n), f);
  if (a.issues.length) console.log('AUDIT', f, a.shot, a.issues.join(' | '));
  console.log(`frame ${f} ${a.shot}#${a.plan} mean=${r.mean.toFixed(0)} std=${r.std.toFixed(0)} cap="${r.cap || ''}"`);
}
const all = await page.evaluate(() => {
  const out = [];
  for (const s of window.__DBG__.SHOTS) { const f = Math.floor((s.s + s.e) / 2); const a = window.__AUDIT__(f); if (a.issues.length) out.push({ f, shot: a.shot, plan: a.plan, issues: a.issues }); }
  return out;
});
console.log('SHOT AUDIT mid-plan issues:', JSON.stringify(all));
for (const x of all) for (const i of x.issues) problems.push(`AUDIT ${x.f} ${x.shot}#${x.plan} ${i}`);
if (errs.length) throw new Error('page errors: ' + errs.join(' | '));
console.log(`LUMINANCE/CAPTION CHECK: ${frames.length} frames, caption band verified on ${checkedCaps}`);
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); throw new Error(problems.length + ' preview problems'); }
await browser.close(); server.close();
