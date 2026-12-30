// Shared helpers for v2 story-stage props (large animated 3D emblems floating behind the actors).
import * as THREE from './lib/three.module.js';
import { bx, cy, cn, sp, to, M, G, glow } from './wkit.js';

export const PI = Math.PI;

export function sub(g, x = 0, y = 0, z = 0, s = 1) {
  const h = new THREE.Group(); h.position.set(x, y, z); h.scale.setScalar(s); g.add(h); return h;
}

// small upright coin facing the camera (cylinder axis along Z)
export function coin(g, x, y, z, r = 0.2, col = '#f2c84a', o = {}) {
  return cy(g, r, r, o.t ?? 0.07, x, y, z - (o.t ?? 0.07) / 2, col, { seg: o.seg || 12, rx: PI / 2, rz: o.rz || 0 });
}

// arrow pointing along +Y from its base at the origin; wrap in a group to rotate / move it
export function makeArrow(len = 1.2, shaft = '#b88a56', tip = '#d4dae0', fletch = '#d8403a') {
  const g = new THREE.Group();
  bx(g, 0.045, len * 0.78, 0.045, 0, 0, 0, shaft);
  cn(g, 0.085, len * 0.22, 0, len * 0.78, 0, tip, { seg: 4, ry: PI / 4 });
  bx(g, 0.12, len * 0.14, 0.03, 0.06, len * 0.03, 0, fletch, { rz: -0.5 });
  bx(g, 0.12, len * 0.14, 0.03, -0.06, len * 0.03, 0, fletch, { rz: 0.5 });
  bx(g, 0.1, len * 0.12, 0.032, 0.05, len * 0.16, 0, fletch, { rz: -0.5 });
  bx(g, 0.1, len * 0.12, 0.032, -0.05, len * 0.16, 0, fletch, { rz: 0.5 });
  return g;
}

export function flame(g, x, y, z, s = 1, c1 = '#ff8426', c2 = '#ffd24a') {
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 0.52 * s, 5), glow(c1, 1.05));
  f1.position.set(x, y + 0.26 * s, z); g.add(f1);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.09 * s, 0.34 * s, 5), glow(c2, 1.12));
  f2.position.set(x, y + 0.28 * s, z); g.add(f2);
  return [f1, f2];
}
export function flicker(flames, sec, i = 0, amp = 0.16) {
  for (let k = 0; k < flames.length; k++) {
    const [a, b] = flames[k];
    const s = 1 + Math.sin(sec * 9 + i * 2.1 + k * 1.3) * amp + Math.sin(sec * 15.7 + k) * 0.07;
    a.scale.set(0.95 + (s - 1) * 0.7, s, 0.95); b.scale.set(0.95 + (s - 1) * 0.5, 0.9 + (s - 1) * 1.1, 0.95);
  }
}

// wavy cloth flag: pivot group at the mast point, flag hangs to +X; returns { g, strips }
export function clothFlag(g, x, y, z, w, h, cols, o = {}) {
  const pivot = sub(g, x, y, z);
  const n = Math.max(5, Math.round(w / 0.22));
  const strips = [];
  const sw = w / n;
  for (let i = 0; i < n; i++) {
    const c = typeof cols === 'function' ? cols(i, n) : (Array.isArray(cols) ? cols[i % cols.length] : cols);
    const hh = h * (o.taper ? 1 - i / n * o.taper : 1);
    const m = bx(pivot, sw + 0.01, hh, 0.035, i * sw, -hh / 2, 0, c);
    m.userData.stripH = hh;
    strips.push(m);
  }
  return { g: pivot, strips, sw };
}
export function waveCloth(cloth, sec, speed = 4.2, amp = 0.16) {
  const { strips, sw } = cloth;
  for (let i = 0; i < strips.length; i++) {
    const m = strips[i];
    m.position.z = Math.sin(sec * speed - i * 0.75) * amp * (i + 1) / strips.length;
    m.position.y = -(m.userData.stripH / 2) + Math.sin(sec * speed * 0.8 - i * 0.6) * 0.04 * (i + 1) / strips.length;
  }
}

// zig-zag "soldier row" marks on a paper / scroll
export function lines(g, x, y, z, w, rows, cols, col, o = {}) {
  const out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const px = x - w / 2 + (c + 0.5) * (w / cols), py = y - r * (o.dy || 0.11);
    out.push(bx(g, (o.dw || 0.055), (o.dh || 0.06), 0.02, px, py, z, col));
  }
  return out;
}

// paper sheet with simple printed lines and a seal
export function sheet(g, x, y, z, w, h, o = {}) {
  const p = sub(g, x, y, z, 1); p.rotation.z = o.rz || 0; p.rotation.y = o.ry || 0; p.rotation.x = o.rx || 0;
  bx(p, w, h, 0.03, 0, -h / 2, 0, o.col || '#f4ecd8');
  if (o.lines !== false) {
    const rows = o.rows ?? 4, cols = o.cols ?? 3;
    for (let r = 0; r < rows; r++) {
      const lw = w * (0.62 - r * 0.05) * (o.cols ? 1 : 1);
      bx(p, lw, 0.035, 0.02, -w / 2 + w * 0.12 + lw / 2, h * 0.68 - r * h * 0.15, 0.03, o.ink || '#6a6258');
    }
  }
  if (o.seal) { coin(p, w * 0.28, -h * 0.28, 0.05, Math.min(w, h) * 0.16, o.seal, { t: 0.04 }); }
  if (o.ribbon) bx(p, w * 0.3, h * 0.14, 0.05, w * 0.18, -h * 0.16, 0.055, o.ribbon);
  return p;
}

export { THREE, bx, cy, cn, sp, to, M, G, glow };
