// Fast startup smoke test: open the episode page, log every console line / page error, report __READY__ timing.
import { chromium } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve('web');
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); const p = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(p) || !p.startsWith(ROOT)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const t0 = Date.now();
const b = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), headless: true,
  args: ['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader',...(process.env.GL === 'none' ? [] : [`--use-gl=${process.env.GL || 'angle'}`,`--use-angle=${process.env.ANGLE || 'swiftshader'}`]),'--ignore-gpu-blocklist','--disable-gpu-sandbox','--disable-gpu-watchdog'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('console', m => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s console.${m.type()}]`, m.text().slice(0, 300)));
p.on("pageerror", e => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s PAGEERR]`, String(e.stack || e).slice(0, 900)));
p.on('requestfailed', r => console.log('[reqfail]', r.url()));
await p.goto(`http://127.0.0.1:${server.address().port}/index.html${process.env.QA ? '?qa=1' : ''}`, { waitUntil: 'load' });
const maxMs = Number(process.env.SMOKE_MS || 60000);
let ok = false;
for (let i = 0; i < maxMs / 2000; i++) {
  await new Promise(r => setTimeout(r, 2000));
  const st = await p.evaluate(() => ({ ready: window.__READY__ === true, err: window.err || null, rs: document.readyState, fonts: document.fonts ? document.fonts.status : 'n/a', hasScene: !!window.__DBG__ })).catch(e => ({ evalErr: String(e) }));
  console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, JSON.stringify(st));
  if (st.ready) { ok = true; break; }
  if (st.err) break;
}
if (ok) {
  const r = await p.evaluate(async () => {
    const t = performance.now(); await window.renderFrame(30); const dt = performance.now() - t;
    const d = window.__DBG__; return { frameMs: dt, shots: d.SHOTS.length, sets: [...new Set(d.SHOTS.map(s => s.set))], caps: d.CAPS.length, font: d.fontLoaded() };
  });
  console.log('READY in', ((Date.now() - t0) / 1000).toFixed(1) + 's', JSON.stringify(r));
}
await b.close(); server.close();
process.exit(ok ? 0 : 1);
