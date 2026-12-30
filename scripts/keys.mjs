// Prints the real registries (CAST / PROPS / POSE / EXPR / world sets) as JSON, with a DOM stub.
const noop = () => {};
const ctxProxy = () => new Proxy({ canvas: { width: 8, height: 8 } }, {
  get(t, k) {
    if (k === 'measureText') return () => ({ width: 10 });
    if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
    if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => ({ addColorStop: noop });
    if (k in t) return t[k];
    return noop;
  },
  set(t, k, v) { t[k] = v; return true; },
});
globalThis.document = { createElement: () => ({ width: 8, height: 8, style: {}, getContext: () => ctxProxy(), toDataURL: () => '' }) };
globalThis.window = globalThis;
const cast = await import('../web/cast.js');
const worlds = await import('../web/worlds.js');
console.log(JSON.stringify({ cast: Object.keys(cast.CAST), props: Object.keys(cast.PROPS), pose: Object.keys(cast.POSE), expr: Object.keys(cast.EXPR || {}), sets: Object.keys(worlds.WORLD_DEFS), posesExtra: Object.keys(cast.POSES || {}) }));
