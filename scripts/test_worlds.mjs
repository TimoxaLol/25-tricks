const noop = () => {};
const grad = { addColorStop: noop };
const ctxProxy = () => new Proxy({ canvas: { width: 512, height: 512 } }, {
  get(t, k) {
    if (k === 'measureText') return () => ({ width: 10, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 });
    if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(4, (w | 0) * (h | 0) * 4)), width: w, height: h });
    if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => grad;
    if (k === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h });
    if (k in t) return t[k];
    return noop;
  },
  set(t, k, v) { t[k] = v; return true; },
});
globalThis.document = { createElement: () => ({ width: 512, height: 512, style: {}, getContext: () => ctxProxy(), toDataURL: () => '' }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
const THREE = await import('../web/lib/three.module.js');
const worlds = await import('../web/worlds.js');
const t0 = Date.now();
const W = worlds.buildWorlds();
let total = 0;
for (const [k, w] of Object.entries(W)) {
  let meshes = 0; w.group.traverse(o => { if (o.isMesh) meshes++; });
  total += meshes;
  console.log(k.padEnd(16), 'meshes', String(meshes).padStart(4), 'update', typeof w.update);
}
console.log('worlds', Object.keys(W).length, 'meshes', total, 'in', ((Date.now() - t0) / 1000).toFixed(1) + 's');
