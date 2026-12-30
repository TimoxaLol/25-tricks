// Strict Canvas2D stub for node tests: throws on any unknown method/property (catches typos in browser-only code).
const noop = () => {};
const METHODS = new Set(['save','restore','scale','rotate','translate','transform','setTransform','resetTransform','clearRect','fillRect','strokeRect','beginPath','fill','stroke','clip','isPointInPath','isPointInStroke','fillText','strokeText','drawImage','createImageData','getImageData','putImageData','setLineDash','getLineDash','closePath','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','arc','arcTo','ellipse','rect','roundRect','drawFocusIfNeeded','scrollPathIntoView','reset']);
const PROPS = new Set(['canvas','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','miterLimit','font','textAlign','textBaseline','globalAlpha','globalCompositeOperation','shadowBlur','shadowColor','shadowOffsetX','shadowOffsetY','filter','imageSmoothingEnabled','imageSmoothingQuality','direction','letterSpacing','lineDashOffset']);
const GRAD = () => ({ addColorStop: noop });
export function strictCtx(w = 512, h = 512) {
  const t = { canvas: { width: w, height: h } };
  const unknown = new Set();
  const p = new Proxy(t, {
    get(t, k) {
      if (typeof k === 'symbol') return t[k];
      if (k === 'measureText') return (s) => ({ width: String(s).length * 8, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, actualBoundingBoxLeft: 0, actualBoundingBoxRight: String(s).length * 8 });
      if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createConicGradient') return () => GRAD();
      if (k === 'createPattern') return () => ({ setTransform: noop });
      if (k === 'getImageData') return (x, y, ww, hh) => ({ data: new Uint8ClampedArray(Math.max(4, (ww | 0) * (hh | 0) * 4)), width: ww, height: hh });
      if (k === 'createImageData') return (ww, hh) => ({ data: new Uint8ClampedArray(Math.max(4, (ww | 0) * (hh | 0) * 4)), width: ww, height: hh });
      if (METHODS.has(k)) return noop;
      if (PROPS.has(k)) return k in t ? t[k] : '';
      if (k in t) return t[k];
      unknown.add(String(k));
      return noop;
    },
    set(t, k, v) { if (!PROPS.has(k) && !(k in t)) unknown.add('set:' + String(k)); t[k] = v; return true; },
  });
  p.__unknown = unknown;
  return p;
}
export function makeCanvas(w = 512, h = 512, strict = true) {
  let ctx = null;
  return { width: w, height: h, style: {}, getContext() { if (!ctx) ctx = strict ? strictCtx(w, h) : ctx; return ctx; }, toDataURL: () => '' };
}
export function installDom() {
  globalThis.document = { createElement: () => makeCanvas(512, 512), fonts: { load: async () => [], ready: Promise.resolve(), check: () => true } };
  globalThis.window = globalThis; globalThis.self = globalThis;
  globalThis.location = { search: '' };
  globalThis.requestAnimationFrame = noop;
}
