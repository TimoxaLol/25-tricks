const noop = () => {};
const grad = { addColorStop: noop };
const ctxProxy = () => new Proxy({ canvas: { width: 900, height: 1000 } }, {
  get(t, k) {
    if (k === 'measureText') return () => ({ width: 10, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 });
    if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(4, (w | 0) * (h | 0) * 4)), width: w, height: h });
    if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => grad;
    if (k in t) return t[k];
    return noop;
  },
  set(t, k, v) { t[k] = v; return true; },
});
globalThis.document = { createElement: () => ({ width: 900, height: 1000, style: {}, getContext: () => ctxProxy(), toDataURL: () => '' }) };
globalThis.window = globalThis; globalThis.self = globalThis;
const C = await import('../web/cast.js');
const g = ctxProxy();
let n = 0, bad = 0;
const poses = [...Object.keys(C.POSE), undefined];
const exprs = [...Object.keys(C.EXPR), undefined];
const layouts = [undefined, 'cradle', 'sit'];
for (const who of Object.keys(C.CAST)) {
  for (const pose of ['hang', 'point', 'hold', 'give', 'pocket', 'chest']) {
    for (const expr of ['neutral', 'laugh', 'shock', 'smirk']) {
      try { C.drawCast(g, who, { pose, expr, prop: null, layout: layouts[(n++) % 3] }, n); } catch (e) { bad++; console.log('drawCast FAIL', who, pose, expr, String(e).slice(0, 200)); if (bad > 12) process.exit(1); }
    }
  }
  for (const prop of Object.keys(C.PROPS)) {
    try { C.drawCast(g, who, { pose: 'hold', expr: 'grin', prop, talk: 0.6 }, n++); } catch (e) { bad++; console.log('drawCast PROP FAIL', who, prop, String(e).slice(0, 200)); if (bad > 12) process.exit(1); }
  }
}
for (const pose of poses) for (const expr of exprs) {
  try { C.drawCast(g, 'general', { pose, expr, prop: 'sack', look: 0.4, talk: 0.5 }, n++); } catch (e) { bad++; console.log('drawCast POSE/EXPR FAIL', pose, expr, String(e).slice(0, 200)); if (bad > 12) process.exit(1); }
}
console.log('drawCast tests:', n, 'bad:', bad, 'cast:', Object.keys(C.CAST).length, 'props:', Object.keys(C.PROPS).length);
