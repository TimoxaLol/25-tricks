// Reusable low-poly set pieces for the painted-diorama worlds (all baked vertex colour).
import { G, bx, cy, cn, sp, to, M, lit, glow, blobShadow, wallPlane, THREE, rng } from './wkit.js';

export function house(g, x, z, w, h, d, wall, roof, o = {}) {
  const y0 = o.y || 0;
  bx(g, w, h, d, x, y0, z, wall, { mul: o.mul ?? 1 });
  if (o.timber) {
    for (const sx of [-1, 1]) bx(g, 0.14, h, 0.1, x + sx * (w / 2 - 0.02), y0, z + d / 2 + 0.03, o.timber);
    for (let k = 0; k <= 3; k++) bx(g, w + 0.06, 0.12, 0.1, x, y0 + k * h / 3 - 0.05, z + d / 2 + 0.03, o.timber);
    bx(g, 0.12, Math.hypot(w, h) * 0.75, 0.1, x - w * 0.2, y0 + h * 0.1, z + d / 2 + 0.04, o.timber, { rz: 0.62 });
    bx(g, 0.12, Math.hypot(w, h) * 0.75, 0.1, x + w * 0.2, y0 + h * 0.1, z + d / 2 + 0.04, o.timber, { rz: -0.62 });
  }
  if (o.flat) { bx(g, w + 0.3, 0.25, d + 0.3, x, y0 + h, z, roof); }
  else if (o.dome) { sp(g, w * 0.52, x, y0 + h, z, roof, { sy: 0.8 }); cy(g, 0.08, 0.1, 0.5, x, y0 + h + w * 0.42, z, roof, { seg: 6 }); }
  else { cn(g, Math.max(w, d) * 0.72, w * 0.55, x, y0 + h, z, roof, { seg: 4, ry: Math.PI / 4 }); }
  // windows (lit or dark)
  const rows = o.rows || 1, cols = o.cols || 2, wc = o.win || '#ffd98a', dark = o.darkWin;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (o.skip && o.skip(r, c)) continue;
    const wx = x + (c - (cols - 1) / 2) * (w / (cols + 0.4)), wy = y0 + h * (0.34 + r * 0.42);
    if (dark) bx(g, w * 0.18, h * 0.22 / Math.max(1, rows * 0.7), 0.08, wx, wy, z + d / 2 + 0.02, '#1b2334');
    else {
      bx(g, w * 0.2, h * 0.24 / Math.max(1, rows * 0.7), 0.08, wx, wy, z + d / 2 + 0.02, wc, { mul: 1.05 });
      bx(g, w * 0.2 + 0.08, 0.07, 0.12, wx, wy - 0.06, z + d / 2 + 0.03, o.frame || '#3a2a20');
    }
  }
  if (o.door !== false && !o.doorX) bx(g, w * 0.2, h * 0.42, 0.1, x, y0, z + d / 2 + 0.03, o.door || '#3a2618');
  else if (o.doorX) bx(g, w * 0.2, h * 0.42, 0.1, x + o.doorX, y0, z + d / 2 + 0.03, o.door || '#3a2618');
  return g;
}
export function tower(g, x, z, r0, h, col, roof, o = {}) {
  const y0 = o.y || 0;
  cy(g, r0 * 0.88, r0, h, x, y0, z, col, { seg: o.seg || 10 });
  if (o.band) { cy(g, r0 * 0.96, r0 * 0.96, h * 0.1, x, y0 + h * 0.72, z, o.band, { seg: o.seg || 10 }); }
  if (roof) cn(g, r0 * 1.35, r0 * 2.6, x, y0 + h, z, roof, { seg: o.seg || 10 });
  else if (o.crenel) { for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bx(g, r0 * 0.45, h * 0.12, r0 * 0.35, x + Math.cos(a) * r0 * 0.82, y0 + h, z + Math.sin(a) * r0 * 0.82, col, { ry: -a }); } }
  return g;
}
export function tent(g, x, z, r, h, col, o = {}) {
  const y0 = o.y || 0;
  if (o.round) {
    cy(g, r * 0.8, r, h * 0.45, x, y0, z, col, { seg: 12 });
    sp(g, r * 0.82, x, y0 + h * 0.45, z, o.col2 || col, { sy: 0.55 });
    cy(g, 0.035, 0.035, h * 0.25, x, y0 + h * 0.9, z, o.pole || '#5a3a22', { seg: 5 });
  } else {
    cn(g, r, h, x, y0, z, col, { seg: o.seg || 4, ry: Math.PI / 4 });
    if (o.stripe) cn(g, r * 0.55, h * 0.62, x, y0 + h * 0.38, z, o.stripe, { seg: 4, ry: Math.PI / 4 });
    bx(g, 0.09, h * 0.2, 0.09, x, y0 + h - 0.05, z, o.pole || '#4a2e1e');
    if (o.flag) bx(g, 0.5, 0.3, 0.04, x + 0.25, y0 + h + 0.1, z, o.flag);
  }
}
export function tree(g, x, z, s = 1, leaf = '#3f8a3a', leaf2 = '#2e6e30', trunk = '#5a3e28') {
  cy(g, 0.09 * s, 0.14 * s, 1.1 * s, x, 0, z, trunk, { seg: 6 });
  sp(g, 0.72 * s, x, 1.55 * s, z, leaf, { sy: 0.92 });
  sp(g, 0.52 * s, x - 0.42 * s, 1.32 * s, z + 0.2 * s, leaf2, { sy: 0.9 });
  sp(g, 0.5 * s, x + 0.4 * s, 1.38 * s, z + 0.15 * s, leaf2, { sy: 0.9 });
  sp(g, 0.44 * s, x + 0.05 * s, 1.98 * s, z - 0.1 * s, leaf, { sy: 0.9 });
}
export function pine(g, x, z, s = 1, col = '#24583a', col2 = '#2f7048', snow = null) {
  cy(g, 0.07 * s, 0.1 * s, 0.55 * s, x, 0, z, '#4a3424', { seg: 6 });
  cn(g, 0.75 * s, 1.2 * s, x, 0.4 * s, z, col, { seg: 7 });
  cn(g, 0.58 * s, 1.05 * s, x, 1.05 * s, z, col2, { seg: 7 });
  cn(g, 0.4 * s, 0.9 * s, x, 1.7 * s, z, col, { seg: 7 });
  if (snow) { cn(g, 0.3 * s, 0.42 * s, x, 2.2 * s, z, snow, { seg: 7 }); cn(g, 0.44 * s, 0.3 * s, x, 1.52 * s, z, snow, { seg: 7 }); }
}
export function palm(g, x, z, s = 1, leaf = '#3a8a4a', trunk = '#7a5a38') {
  cy(g, 0.07 * s, 0.11 * s, 2.2 * s, x, 0, z, trunk, { seg: 6, rz: 0.07 });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2;
    bx(g, 1.25 * s, 0.07 * s, 0.28 * s, x + Math.cos(a) * 0.55 * s + 0.12 * s, 2.2 * s - 0.12 * s, z + Math.sin(a) * 0.55 * s, i % 2 ? leaf : '#2f7440', { ry: -a, rz: -0.42 });
  }
}
export function column(g, x, z, h = 3.4, col = '#e8dcc0', cap = '#c9a24a', o = {}) {
  const y0 = o.y || 0, r = o.r || 0.24;
  bx(g, r * 2.9, 0.22, r * 2.9, x, y0, z, o.base || col);
  cy(g, r * 0.86, r, h, x, y0 + 0.22, z, col, { seg: o.seg || 10 });
  bx(g, r * 2.9, 0.2, r * 2.9, x, y0 + h + 0.22, z, cap);
  if (o.flutes) for (let i = 0; i < 3; i++) bx(g, 0.035, h * 0.92, 0.035, x + (i - 1) * r * 0.9, y0 + 0.3, z + r * 0.86, o.shade || '#00000022');
}
export function banner(g, x, z, col, col2, h = 2.4, y0 = 0, pole = '#3a2a1c') {
  cy(g, 0.035, 0.045, h, x, y0, z, pole, { seg: 5 });
  bx(g, 0.85, 0.62, 0.04, x + 0.45, y0 + h - 0.72, z, col);
  bx(g, 0.85, 0.14, 0.05, x + 0.45, y0 + h - 0.78, z, col2);
  cn(g, 0.3, 0.3, x + 0.45, y0 + h - 1.02, z, col, { seg: 3, ry: Math.PI / 2, sx: 0.12 });
}
export function torch(g, x, z, h = 1.5, y0 = 0, flame = '#ffb23a') {
  cy(g, 0.035, 0.05, h, x, y0, z, '#4a3020', { seg: 5 });
  cn(g, 0.16, 0.42, x, y0 + h, z, '#ff7a22', { seg: 5 });
  cn(g, 0.09, 0.3, x, y0 + h + 0.1, z, flame, { seg: 5 });
}
export function lantern(g, x, y, z, col = '#ffc45a', s = 1) {
  bx(g, 0.03, 0.22, 0.03, x, y, z, '#2a2018');
  bx(g, 0.2 * s, 0.28 * s, 0.2 * s, x, y - 0.28 * s, z, col, { mat: glow(col, 1.25) });
  bx(g, 0.27 * s, 0.05 * s, 0.27 * s, x, y - 0.32 * s, z, '#2a2018');
}
export function barrel(g, x, z, s = 1, col = '#7a5230', hoop = '#3e3024') {
  cy(g, 0.26 * s, 0.24 * s, 0.62 * s, x, 0, z, col, { seg: 9 });
  cy(g, 0.27 * s, 0.27 * s, 0.05 * s, x, 0.14 * s, z, hoop, { seg: 9 });
  cy(g, 0.27 * s, 0.27 * s, 0.05 * s, x, 0.45 * s, z, hoop, { seg: 9 });
}
export function crate(g, x, y, z, s = 0.5, col = '#8a6238', o = {}) {
  bx(g, s, s, s, x, y, z, col, o);
  bx(g, s + 0.04, 0.06, s + 0.04, x, y + s * 0.44, z, o.band || '#c9a24a');
  bx(g, 0.06, s + 0.04, s + 0.04, x, y, z, o.band || '#c9a24a');
}
export function table(g, x, z, w = 2.2, d = 0.9, h = 0.8, col = '#6a4528', y0 = 0) {
  bx(g, w, 0.12, d, x, y0 + h - 0.12, z, col);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bx(g, 0.14, h - 0.12, 0.14, x + sx * (w / 2 - 0.15), y0, z + sz * (d / 2 - 0.12), col, { mul: 0.8 });
}
export function arch(g, x, y0, z, w, h, col, col2, o = {}) {
  // doorway / gate arch with two piers and a rounded top band
  bx(g, w * 0.28, h, 0.35, x - w * 0.42, y0, z, col);
  bx(g, w * 0.28, h, 0.35, x + w * 0.42, y0, z, col);
  to(g, w * 0.42, w * 0.14, x, y0 + h, z, col2 || col, { arc: Math.PI });
  if (o.door) bx(g, w * 0.6, h * 0.98, 0.12, x, y0, z - 0.15, o.door);
  if (o.portcullis) for (let i = 0; i < 5; i++) bx(g, 0.05, h * 0.92, 0.05, x - w * 0.24 + i * w * 0.12, y0, z + 0.05, '#3a3a40');
}
export function fortWall(g, x0, x1, z, h, col, col2, o = {}) {
  const w = x1 - x0, cx = (x0 + x1) / 2, y0 = o.y || 0;
  wallPlane(g, 'stone', col, o.acc || col, w, h, cx, y0 + h / 2, z, Math.max(2, w / 2.2), Math.max(1, h / 2.2));
  bx(g, w, 0.26, 0.5, cx, y0 + h, z, col2 || col);
  const n = Math.floor(w / 0.62);
  for (let i = 0; i < n; i += 2) bx(g, 0.38, 0.34, 0.46, x0 + 0.35 + i * 0.62, y0 + h + 0.26, z, col2 || col);
  bx(g, w, 0.18, 0.24, cx, y0 + h * 0.42, z + 0.16, col2 || col, { mul: 0.9 });
}
export function mountain(g, x, z, r, h, col, snow = null, o = {}) {
  cy(g, r * (o.flat ? 1 : 0.55), r, h * 0.45, x, (o.y || 0) - h * 0.05, z, col, { seg: o.seg || 7, ry: o.ry || 0 });
  cn(g, r * 0.72, h * 0.72, x, (o.y || 0) + h * 0.28, z, col, { seg: o.seg || 7, ry: o.ry || 0 });
  if (snow) cn(g, r * 0.33, h * 0.34, x, (o.y || 0) + h * 0.64, z, snow, { seg: o.seg || 7, ry: o.ry || 0 });
}
export function cloud(g, x, y, z, s, col) {
  sp(g, 0.7 * s, x, y, z, col, { sy: 0.6 }); sp(g, 0.55 * s, x - 0.7 * s, y - 0.08 * s, z, col, { sy: 0.6 });
  sp(g, 0.6 * s, x + 0.72 * s, y - 0.05 * s, z, col, { sy: 0.6 }); sp(g, 0.45 * s, x + 0.2 * s, y + 0.32 * s, z, col, { sy: 0.65 });
}
export function shipHull(g, x, y, z, s, hull = '#4a3020', trim = '#c9a24a', sail = '#efe6d0', sail2 = null, o = {}) {
  // stylised side-on sailing ship; deck line at local y + 0.55*s
  const d = o.depth || 1.6;
  bx(g, 3.6 * s, 0.9 * s, d * s, x, y, z, hull);
  bx(g, 4.1 * s, 0.22 * s, (d + 0.1) * s, x, y + 0.85 * s, z, trim);
  bx(g, 2.3 * s, 0.75 * s, (d - 0.25) * s, x, y + 1.05 * s, z, hull, { mul: 0.9 });
  bx(g, 2.6 * s, 0.16 * s, (d - 0.15) * s, x, y + 1.78 * s, z, trim);
  for (const mx of o.masts || [-0.95, 0.25, 1.25]) {
    const mh = (mx < 0 ? 4.3 : 3.5) * s;
    cy(g, 0.06 * s, 0.08 * s, mh, x + mx * s, y + 1.8 * s, z, '#4a3424', { seg: 6 });
    if (!o.noSails) for (let k = 0; k < 2; k++) {
      const sy = y + (2.5 + k * 1.45) * s, sw = (mx < 0 ? 1.7 : 1.4) * s * (1 - k * 0.18);
      bx(g, sw, 1.25 * s, 0.06 * s, x + mx * s, sy, z + (d - 0.15) * s * 0.5 + 0.06, (k && sail2) ? sail2 : sail, { rz: Math.sin(mx * 3 + k) * 0.05 });
      bx(g, sw + 0.15 * s, 0.07 * s, 0.07 * s, x + mx * s, sy + 1.25 * s, z + (d - 0.15) * s * 0.5 + 0.07, '#5a3e28');
    }
  }
  // portholes
  for (let i = 0; i < 4; i++) sp(g, 0.07 * s, x - 1.25 * s + i * 0.78 * s, y + 0.5 * s, z + (d / 2) * s + 0.02, o.win || '#ffd98a', { seg: 6 });
}
