import { installDom, strictCtx } from './domstub.mjs';
installDom();
const C = await import('../web/cast.js');
const gy = await import('../web/gen_episode_dummy.js').catch(() => null);
let n = 0, bad = 0;
const poses = [...Object.keys(C.POSE), undefined];
const exprs = [...Object.keys(C.EXPR), undefined];
const layouts = [undefined, 'cradle', 'sit'];
const g0 = strictCtx(900, 1000);
function attempt(label, who, o) {
  const g = strictCtx(900, 1000); g.__unknown.clear();
  try { C.drawCast(g, who, o, n++); } catch (e) { bad++; console.log('FAIL', label, who, JSON.stringify(o), String(e).slice(0, 200)); if (bad > 15) process.exit(1); }
  if (g.__unknown.size) { console.log('UNKNOWN ctx keys in', label, who, [...g.__unknown].slice(0, 6)); bad++; }
}
for (const who of Object.keys(C.CAST)) {
  for (const pose of ['hang', 'point', 'hold', 'give', 'pocket', 'chest', 'open', 'up', 'table', 'lean', 'shrug', 'palm', 'side', 'sip', 'cradle', 'cradleR', 'holdL', 'holdR', 'pointL']) attempt('pose', who, { pose, expr: 'neutral', layout: layouts[n % 3] });
  for (const prop of Object.keys(C.PROPS)) attempt('prop', who, { pose: 'hold', expr: 'grin', prop, propSide: n % 2 ? 'R' : 'L', talk: 0.6 });
}
for (const pose of poses) for (const expr of exprs) attempt('pe', 'general', { pose, expr, prop: 'sack', look: 0.4, talk: 0.5 });
console.log('drawCast tests:', n, 'bad:', bad, 'cast:', Object.keys(C.CAST).length, 'props:', Object.keys(C.PROPS).length);
