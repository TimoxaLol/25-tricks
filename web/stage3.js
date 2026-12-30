// v2 story-stage acts, part 3 (episodes 19-25).
import { THREE, PI, sub, coin, makeArrow, flame, flicker, clothFlag, waveCloth, lines, sheet, bx, cy, cn, sp, to, M, glow } from './stagekit.js';

function catBody(g, x, y, z, s = 1, col = '#e8c07a', collar = '#3aa0a0') {
  const c = sub(g, x, y, z, s);
  sp(c, 0.46, 0, 0.42, 0, col, { sx: 0.95, sy: 1.25, sz: 0.82, seg: 12 });
  sp(c, 0.22, 0, 0.5, 0.26, '#f4e2c0', { sx: 0.95, sy: 1.05, sz: 0.55, seg: 10 });
  sp(c, 0.38, 0, 1.02, 0.04, col, { sx: 1.1, sy: 0.92, seg: 12 });
  for (const sx of [-1, 1]) { cn(c, 0.16, 0.24, sx * 0.26, 1.38, 0.04, col, { seg: 5, rz: sx * -0.12 }); sp(c, 0.09, sx * 0.26, 1.34, 0.16, '#f0a8a0', { sx: 0.7, sy: 1.1, seg: 7 }); }
  for (const sx of [-1, 1]) { sp(c, 0.105, sx * 0.16, 1.08, 0.36, '#4ad06a', { sx: 0.8, sy: 1.1, seg: 9 }); sp(c, 0.035, sx * 0.15, 1.08, 0.43, '#1a1a1e', { sx: 0.5, sy: 1.55, seg: 6 }); }
  sp(c, 0.055, 0, 0.94, 0.38, '#d87a6a', { seg: 7 });
  for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) bx(c, 0.34, 0.022, 0.022, sx * 0.32, 0.94 - k * 0.06, 0.4, '#f4ecd8', { rz: sx * (0.12 - k * 0.22) });
  to(c, 0.19, 0.07, 0, 0.66, 0.06, collar, { rx: PI / 2 }); sp(c, 0.08, 0, 0.58, 0.36, '#f2c84a', { seg: 7 });
  for (const sx of [-0.24, 0.24]) sp(c, 0.2, sx, 0.02, 0.12, '#f4e2c0', { sx: 0.9, sy: 0.6, sz: 1.2, seg: 8 });
  const tail = to(c, 0.24, 0.07, 0.42, 0.8, -0.1, col, { arc: PI * 1.1, rz: PI * 0.5 }); tail.rotation.y = 0.4;
  return c;
}

export const ACTS3 = {
  // ---------- ep19 cats against arrows ----------
  e19_cat: {
    make() {
      const g = new THREE.Group();
      sp(g, 0.95, 0, 0.05, 0, '#dcc08a', { sx: 1.7, sy: 0.28, sz: 0.9, seg: 10 });
      const c = catBody(g, 0, 0.12, 0.1, 1.25, '#e8c07a', '#2fa0a8');
      return { g, update(sec) { c.rotation.z = Math.sin(sec * 1.5) * 0.035; c.position.y = 0.12 + Math.sin(sec * 2.2) * 0.04; } };
    },
  },
  e19_bow: {
    make() {
      const g = new THREE.Group();
      // big curved bow, drawn, arrow across
      const b = sub(g, 0, 0.1, 0.2, 1.15); b.rotation.z = 0.25;
      to(b, 0.82, 0.12, 0, 0, 0, '#c99a4a', { arc: PI * 0.95, rz: -PI * 0.48, seg: 14 });
      to(b, 0.76, 0.045, 0, 0, 0, '#c99a4a', { arc: PI * 0.95, rz: -PI * 0.48, seg: 14 });
      bx(b, 0.035, 1.62, 0.035, 0, 0.0, 0.02, '#f4ecd8');
      const ar = sub(b, -0.35, 0, 0.12); ar.rotation.z = -PI / 2; ar.add(makeArrow(1.9, '#b88a56', '#d4dae0', '#c9483a'));
      for (const sx of [-1, 1]) bx(b, 0.2, 0.16, 0.16, 0, sx * 0.84, 0, '#e6c25a');
      const sparks = []; for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.075, -1.35 + i * 0.9, 1.9, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { b.rotation.z = 0.25 + Math.sin(sec * 1.6) * 0.05; ar.position.x = -0.35 + Math.sin(sec * 2.2) * 0.14; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.4)))); } };
    },
  },
  e19_cats_row: {
    make() {
      const g = new THREE.Group();
      sp(g, 1.35, 0, 0.05, 0, '#dcc08a', { sx: 2.0, sy: 0.24, sz: 0.9, seg: 10 });
      const cs = [];
      for (let i = 0; i < 3; i++) { const c = catBody(g, -1.25 + i * 1.25, 0.1, 0.1 + (i % 2) * 0.06, 0.95, i === 1 ? '#d8b06a' : '#e8c07a', i === 1 ? '#b85a4a' : '#2fa0a8'); cs.push(c); }
      // little shields behind cats (Persian line)
      for (let i = 0; i < 4; i++) { bx(g, 0.62, 0.78, 0.12, -1.65 + i * 1.1, 0.52, -0.32, i % 2 ? '#c9a24a' : '#b8862e'); sp(g, 0.1, -1.65 + i * 1.1, 0.56, -0.2, '#f4ecd8', { seg: 6 }); }
      return { g, update(sec) { cs.forEach((c, i) => { c.position.y = 0.1 + Math.abs(Math.sin(sec * 2.1 + i * 0.8)) * 0.05; c.rotation.z = Math.sin(sec * 1.4 + i) * 0.04; }); } };
    },
  },

  // ---------- ep20 Parthian shot ----------
  e20_horse: {
    make() {
      const g = new THREE.Group();
      const h = sub(g, 0, 0.05, 0.2, 1.05);
      // horse body & legs
      sp(h, 0.44, 0, 0.92, 0, '#b8865a', { sx: 1.7, sy: 0.82, seg: 12 });
      sp(h, 0.28, 0.72, 1.12, 0, '#b8865a', { sx: 0.85, sy: 1.35, seg: 11 });
      sp(h, 0.24, 1.0, 1.5, 0.02, '#c99a6a', { sx: 1.15, sy: 0.82, seg: 10 });
      sp(h, 0.12, 1.0, 1.38, -0.08, '#5a3e2a', { sx: 0.6, sy: 1.4, seg: 7 });
      sp(h, 0.07, 1.08, 1.62, 0.14, '#1e1a18', { seg: 6 });
      cn(h, 0.1, 0.2, 0.86, 1.78, 0, '#b8865a', { seg: 5, rz: -0.2 });
      for (const [x, z, rz] of [[-0.45, 0.24, 0.1], [-0.3, -0.2, 0.04], [0.38, 0.22, -0.08], [0.48, -0.18, 0.06]]) bx(h, 0.11, 0.72, 0.11, x, 0.36, z, '#a8764e', { rz });
      cn(h, 0.1, 0.4, -0.82, 0.98, 0, '#5a3e2a', { rz: -0.5 });
      // saddle blanket
      bx(h, 0.62, 0.1, 0.5, 0, 1.22, 0, '#b83a30'); bx(h, 0.62, 0.06, 0.52, 0, 1.2, 0, '#e6c25a');
      // rider twisting back
      const r = sub(h, -0.18, 1.28, 0.0);
      sp(r, 0.3, 0, 0.34, 0, '#7a5a3a', { sx: 0.95, sy: 0.95, seg: 10 });
      sp(r, 0.19, 0, 0.78, 0, '#e6c49c', { seg: 10 });
      sp(r, 0.22, 0, 0.86, 0, '#8a5a32', { sx: 1.15, sy: 0.55, seg: 9 });
      cn(r, 0.09, 0.28, -0.2, 0.92, 0, '#8a5a32', { seg: 5, rz: PI });
      bx(r, 0.14, 0.6, 0.14, -0.25, 0.36, 0.12, '#7a5a3a', { rz: 0.5 });
      // backwards bow
      const bow = sub(r, -0.5, 0.5, 0.2); bow.rotation.z = PI * 0.5 + 0.3;
      to(bow, 0.5, 0.055, 0, 0, 0, '#c99a4a', { arc: PI * 0.95, rz: -PI * 0.48, seg: 12 }); bx(bow, 0.025, 1.0, 0.025, 0, 0, 0.02, '#f4ecd8');
      // released arrows
      const arm = []; for (let i = 0; i < 3; i++) { const a = sub(h, 0, 1.75, 0.3); const ar = makeArrow(0.9); a.add(ar); arm.push(a); }
      return { g, update(sec) { h.rotation.z = Math.sin(sec * 2.4) * 0.03; r.rotation.z = -0.18 + Math.sin(sec * 2.4 + 0.6) * 0.06; arm.forEach((a, i) => { const ph = (sec * 0.85 + i / 3) % 1; a.position.x = -0.6 - ph * 2.6; a.position.y = 1.62 + ph * 0.35; a.rotation.z = -PI / 2 - 0.18; a.visible = ph < 0.95; }); } };
    },
  },
  e20_arrows: {
    make() {
      const g = new THREE.Group();
      sp(g, 1.15, 0, 0.05, 0, '#dcc08a', { sx: 1.9, sy: 0.22, sz: 0.9, seg: 10 });
      const arrows = [];
      for (let i = 0; i < 6; i++) { const a = sub(g, 0, 0.7 + (i % 3) * 0.26, 0.2 + (i % 2) * 0.12); a.add(makeArrow(1.5)); a.rotation.z = PI / 2; arrows.push(a); }
      // dust puffs at landing
      const puffs = []; for (let i = 0; i < 4; i++) puffs.push(sp(g, 0.2, 0, 0.2, 0.3, '#e8d2a2', { sx: 1.3, sy: 0.6, seg: 8 }));
      return { g, update(sec) { arrows.forEach((a, i) => { const ph = (sec * 0.75 + i / 6) % 1; a.position.x = 2.2 - ph * 4.4; a.position.y = 1.45 - ph * 0.75; a.rotation.z = PI / 2 + Math.sin(i) * 0.1; a.visible = ph < 0.96; }); puffs.forEach((p, i) => { const ph = (sec * 0.75 + i / 4) % 1; p.position.x = -1.7 + ph * 3.4; p.position.y = 0.3; p.scale.setScalar(0.3 + ph * 0.5); p.visible = ph < 0.55; }); } };
    },
  },
  e20_formation: {
    make() {
      const g = new THREE.Group();
      // two lines: legion block (red shields) and horse archers small silhouettes
      for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) {
        const x = -1.6 + c * 0.36 + r * 0.12, y = 0.32 + r * 0.3;
        bx(g, 0.26, 0.5, 0.12, x, y, 0.1 + r * 0.08, '#8a3a30'); sp(g, 0.1, x, y + 0.42, 0.1 + r * 0.08, '#e8c9a4', { seg: 7 }); bx(g, 0.24, 0.1, 0.14, x, y + 0.3, 0.1 + r * 0.08, '#d8b45a');
      }
      bx(g, 0.44, 0.16, 0.06, 0, 0.42, 0.36, '#e6c25a'); coin(g, 0, 0.42, 0.4, 0.11, '#e6c25a');
      // Parthian riders on the right
      for (let i = 0; i < 2; i++) { const s = sub(g, 1.2 + i * 0.45, 0.1, 0.1 - i * 0.08, 0.72); sp(s, 0.36, 0, 0.55, 0, '#b8865a', { sx: 1.5, sy: 0.8, seg: 9 }); bx(s, 0.09, 0.5, 0.09, -0.3, 0.25, 0.1, '#a8764e'); bx(s, 0.09, 0.5, 0.09, 0.3, 0.25, -0.1, '#a8764e'); sp(s, 0.16, 0.36, 0.98, 0, '#e6c49c', { seg: 8 }); bx(s, 0.22, 0.42, 0.2, 0.28, 0.72, 0, '#7a5a3a'); }
      return { g, update(sec) { const k = (sec * 0.5) % 1; g.children.forEach((m, i) => { if (i < 12) m.position.x += 0; }); g.rotation.z = Math.sin(sec * 1.2) * 0.015; } };
    },
  },

  // ---------- ep21 Cannae ring ----------
  e21_ring: {
    make() {
      const g = new THREE.Group();
      const ring = to(g, 0.95, 0.11, 0.2, 1.46, 0, '#e6b84a', { seg: 16 }); ring.material = glow('#e6b84a', 1.08);
      const inner = to(g, 0.8, 0.07, 0.25, 1.46, 0, '#c9922e', { seg: 16 });
      // closing blocks around the ring (arcs swinging inward)
      const left = sub(g, 0, 0.55, 0.25, 1.0), right = sub(g, 0, 0.55, 0.25, 1.0);
      for (let k = 0; k < 4; k++) { const ang = -0.9 + k * 0.28; const x = -Math.cos(ang) * 1.55, y = Math.sin(ang) * 0.9; bx(left, 0.28, 0.5, 0.24, x, y, 0, k % 2 ? '#b83a30' : '#8a3a30'); sp(left, 0.1, x, y + 0.36, 0.12, '#e8c9a4', { seg: 6 }); const x2 = Math.cos(ang) * 1.55; bx(right, 0.28, 0.5, 0.24, x2, y, 0, k % 2 ? '#8a3a30' : '#b83a30'); sp(right, 0.1, x2, y + 0.36, 0.12, '#e8c9a4', { seg: 6 }); }
      // center weak block
      for (let k = 0; k < 3; k++) { const x = -0.36 + k * 0.36; bx(g, 0.24, 0.42, 0.2, x, 0.55, 0.1, '#c9a24a'); sp(g, 0.09, x, 0.85, 0.1, '#e8c9a4', { seg: 6 }); }
      return { g, update(sec) { const k = (Math.sin(sec * 1.8) + 1) / 2; left.position.x = 0.14 - k * 0.12; right.position.x = -0.14 + k * 0.12; left.rotation.z = -0.14 * (1 - k); right.rotation.z = 0.14 * (1 - k); ring.scale.setScalar(1 + Math.sin(sec * 2.2) * 0.015); } };
    },
  },
  e21_shields: {
    make() {
      const g = new THREE.Group();
      sp(g, 1.15, 0, 0.05, 0, '#c9b08a', { sx: 2.0, sy: 0.22, sz: 0.9, seg: 10 });
      const makeShield = (x, y, z, s, rz) => { const h = sub(g, x, y, z, s); h.rotation.z = rz; bx(h, 0.6, 0.86, 0.14, 0, 0, 0, '#b83a30'); sp(h, 0.44, 0, 0, 0.02, '#a8322a', { sz: 0.22, sx: 0.72, sy: 1.02, seg: 12 }); sp(h, 0.14, 0, 0, 0.12, '#e6b84a', { sx: 0.95, sy: 0.95, seg: 10 }); bx(h, 0.66, 0.08, 0.16, 0, 0.44, 0, '#e6b84a'); bx(h, 0.66, 0.08, 0.16, 0, -0.44, 0, '#d8a83a'); for (const sx of [-1, 1]) bx(h, 0.08, 0.86, 0.16, sx * 0.3, 0, 0, '#e6b84a'); return h; };
      const s1 = makeShield(-0.75, 0.72, 0.2, 0.9, 0.42); const s2 = makeShield(0.12, 0.62, 0.22, 0.86, -0.3); const s3 = makeShield(0.92, 0.68, 0.2, 0.88, 1.2);
      // broken arrow stuck in shield
      const a = makeArrow(0.9); a.position.set(-0.8, 0.7, 0.34); a.rotation.z = -0.9; g.add(a);
      return { g, update(sec) { s1.rotation.z = 0.42 + Math.sin(sec * 1.5) * 0.04; s2.rotation.z = -0.3 + Math.sin(sec * 1.7 + 1) * 0.05; s3.rotation.z = 1.2 + Math.sin(sec * 1.3 + 2) * 0.04; } };
    },
  },

  // ---------- ep22 soldiers in baskets ----------
  e22_basket: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, 0, 0.05, 0.2, 1.15);
      cy(b, 0.88, 0.82, 0.72, 0, 0, 0, '#b88a4a', { seg: 14 });
      for (let k = 0; k < 4; k++) to(b, 0.87 - k * 0.045, 0.04, 0, 0.16 + k * 0.17, 0, '#8e6836', { rx: PI / 2, seg: 16 });
      for (let k = 0; k < 9; k++) { const a = k * PI * 2 / 9; bx(b, 0.05, 0.72, 0.05, Math.cos(a) * 0.78, 0, Math.sin(a) * 0.38, '#9a703a'); }
      to(b, 0.76, 0.07, 0, 0.84, 0, '#8e6836', { arc: PI }); to(b, 0.68, 0.06, 0, 0.16, 0, '#8e6836', { arc: PI, rx: PI / 2 });
      // open lid leaning
      const lid = sub(b, 0.86, 0.86, 0, 1.0); lid.rotation.z = 0.9; cy(lid, 0.7, 0.16, 0, 0, 0, 0, '#c99a5a', { seg: 14 }); for (let k = 0; k < 3; k++) to(lid, 0.62 - k * 0.12, 0.035, 0, 0.14, 0, '#a87c42', { rx: PI / 2 });
      // soldier peeking out
      const sol = sub(b, 0, 0.44, 0.08, 1.0);
      sp(sol, 0.24, 0, 0.3, 0, '#e8c9a4', { seg: 10 }); sp(sol, 0.27, 0, 0.56, 0, '#c9a24a', { sx: 1.1, sy: 0.5, seg: 10 }); bx(sol, 0.06, 0.26, 0.16, 0, 0.62, 0, '#b83a30');
      sp(sol, 0.05, -0.07, 0.33, 0.26, '#1e1a18', { seg: 5 }); sp(sol, 0.05, 0.07, 0.33, 0.26, '#1e1a18', { seg: 5 });
      cy(sol, 0.025, 0.03, 0.8, 0.3, 0.28, 0, '#6a4a2a', { seg: 5 }); sp(sol, 0.085, 0.3, 0.66, 0, '#c8ccd0', { seg: 4 });
      return { g, update(sec) { b.rotation.z = Math.sin(sec * 1.4) * 0.035; b.position.y = 0.05 + Math.sin(sec * 2) * 0.03; sol.position.y = 0.44 + Math.max(0, Math.sin(sec * 0.9)) * 0.14; lid.rotation.z = 0.9 + Math.sin(sec * 1.6) * 0.05; } };
    },
  },
  e22_row: {
    make() {
      const g = new THREE.Group();
      sp(g, 1.3, 0, 0.02, 0, '#b8a48a', { sx: 2.0, sy: 0.22, sz: 0.9, seg: 10 });
      const bs = [];
      for (let i = 0; i < 3; i++) { const b = sub(g, -1.35 + i * 1.35, 0.12, 0.1 + (i % 2) * 0.08, 0.95); cy(b, 0.62, 0.6, 0.54, 0, 0, 0, i === 1 ? '#c4964e' : '#b88a4a', { seg: 12 }); for (let k = 0; k < 3; k++) to(b, 0.61 - k * 0.06, 0.035, 0, 0.12 + k * 0.16, 0, '#8e6836', { rx: PI / 2, seg: 14 }); to(b, 0.55, 0.055, 0, 0.58, 0, '#8e6836', { arc: PI }); sp(b, 0.24, 0, 0.62, 0.04, '#dcc8a0', { sy: 0.6, seg: 9 }); sp(b, 0.14, 0.06, 0.66, 0.14, '#f2c84a', { seg: 7 }); sp(b, 0.11, -0.14, 0.66, 0.14, '#b83a30', { seg: 7 }); bs.push(b); }
      return { g, update(sec) { bs.forEach((b, i) => { b.position.y = 0.12 + Math.abs(Math.sin(sec * 2 + i * 0.8)) * 0.045; b.rotation.z = Math.sin(sec * 1.4 + i) * 0.045; }); } };
    },
  },
  e22_gate: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0, 0.2, 1.05);
      // city wall + towers
      for (const sx of [-1.25, 1.25]) { bx(c, 1.05, 1.8, 0.6, sx, 0.5, 0, '#c9a878'); bx(c, 1.15, 0.16, 0.68, sx, 1.46, 0, '#b08e62'); for (let k = 0; k < 3; k++) bx(c, 0.26, 0.22, 0.64, sx - 0.34 + k * 0.34, 1.62, 0, '#c9a878'); bx(c, 0.3, 0.4, 0.06, sx, 1.0, 0.32, '#3a4a6a'); }
      bx(c, 1.45, 0.42, 0.55, 0, 1.45, 0, '#c9a878'); for (let k = 0; k < 4; k++) bx(c, 0.24, 0.2, 0.58, -0.54 + k * 0.36, 1.72, 0, '#c9a878');
      // dark opening + open gates
      cn(c, 0.74, 0.55, 0, 1.15, 0.26, '#2e2620', { seg: 12 }); bx(c, 1.48, 1.15, 0.1, 0, 0.42, 0.26, '#2e2620');
      const dl = sub(c, -0.74, 0.05, 0.36), dr = sub(c, 0.74, 0.05, 0.36);
      for (const [h, s] of [[dl, -1], [dr, 1]]) { bx(h, 0.7, 1.1, 0.1, -s * 0.35, 0.56, 0, '#7a4a2a'); for (let k = 0; k < 3; k++) bx(h, 0.62, 0.08, 0.12, -s * 0.35, 0.2 + k * 0.34, 0, '#5a3620'); h.rotation.y = s * 1.0; }
      const sparks = []; for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.07, -1.2 + i * 0.8, 2.0, 0.3, '#ffe27a', { mat: glow('#ffe27a', 1.2), seg: 4 }));
      return { g, update(sec) { dl.rotation.y = -1.0 - Math.sin(sec * 1.7) * 0.12; dr.rotation.y = 1.0 + Math.sin(sec * 1.7) * 0.12; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.3)))); } };
    },
  },

  // ---------- ep23 vinegar and rocks ----------
  e23_vinegar: {
    make() {
      const g = new THREE.Group();
      // amphora tilted pouring
      const a = sub(g, -0.95, 1.15, 0.2, 1.15); a.rotation.z = -1.05;
      sp(a, 0.44, 0, 0.42, 0, '#c9784a', { sx: 1.02, sy: 1.12, seg: 12 }); cy(a, 0.18, 0.26, 0.34, 0, 0.94, 0, '#b8683e', { seg: 9 }); cy(a, 0.24, 0.24, 0.07, 0, 1.12, 0, '#a85a32', { seg: 9 });
      to(a, 0.3, 0.05, 0, 0.58, -0.08, '#b8683e', { arc: PI, rz: PI * 0.5 }); bx(a, 0.86, 0.08, 0.08, 0, 0.28, 0, '#e6c25a');
      // pouring stream
      const stream = cy(g, 0.055, 0.085, 1.0, -0.42, 0.52, 0.34, '#6a3a5a', { seg: 6, rz: -0.75 });
      // rock boulder with crack
      const rock = sub(g, 0.62, 0.0, 0.1, 1.15);
      sp(rock, 0.95, 0, 0.58, 0, '#8a8174', { sx: 1.25, sy: 0.9, sz: 0.8, seg: 7, ry: 0.3 }); sp(rock, 0.56, -0.5, 0.42, 0.14, '#9a9184', { sx: 1.1, sy: 0.75, sz: 0.8, seg: 6 }); sp(rock, 0.5, 0.48, 0.42, 0.12, '#787064', { sx: 1.0, sy: 0.8, seg: 6 });
      const crack = sub(rock, 0.1, 0.6, 0.62, 1.0); bx(crack, 0.07, 0.5, 0.04, 0, 0, 0, '#ffb43a', { rz: 0.35 }); bx(crack, 0.07, 0.55, 0.04, 0.14, -0.42, 0, '#ffb43a', { rz: -0.3 }); bx(crack, 0.06, 0.44, 0.04, -0.06, 0.42, 0, '#ffb43a', { rz: 0.65 }); crack.traverse(o => { if (o.isMesh) o.material = glow('#ffb43a', 1.2); });
      // steam puffs / sizzles
      const puffs = []; for (let i = 0; i < 5; i++) puffs.push(sp(g, 0.13, 0.2 + (i - 2) * 0.2, 1.8, 0.32, '#e8e2dc', { mat: new THREE.MeshBasicMaterial({ color: '#e8e2dc', transparent: true, opacity: 0.55, depthWrite: false }), seg: 8 }));
      return { g, update(sec) { stream.scale.y = 0.92 + Math.sin(sec * 9) * 0.08; a.rotation.z = -1.05 + Math.sin(sec * 1.6) * 0.03; puffs.forEach((p, i) => { const ph = (sec * 0.55 + i / 5) % 1; p.position.y = 1.75 + ph * 0.65; p.position.x = 0.2 + (i - 2) * 0.18 + Math.sin(ph * 5 + i) * 0.1; p.scale.setScalar(0.4 + ph * 0.75); p.material.opacity = 0.6 * (1 - ph); }); } };
    },
  },
  e23_crack: {
    make() {
      const g = new THREE.Group();
      const l = sub(g, -0.52, 0.1, 0.2, 1.2); l.rotation.z = 0.16; sp(l, 0.72, 0, 0.68, 0, '#8a8174', { sx: 0.95, sy: 1.15, sz: 0.8, seg: 6, ry: 0.2 }); sp(l, 0.5, 0.1, 0.2, 0.2, '#787064', { sx: 1.0, sy: 0.8, seg: 6 });
      const r = sub(g, 0.52, 0.1, 0.2, 1.2); r.rotation.z = -0.16; sp(r, 0.72, 0, 0.68, 0, '#9a9184', { sx: 0.95, sy: 1.15, sz: 0.8, seg: 6, ry: -0.2 }); sp(r, 0.5, -0.1, 0.2, 0.2, '#8a8174', { sx: 1.0, sy: 0.8, seg: 6 });
      // glowing seam inside the split
      const seam = bx(g, 0.16, 1.45, 0.24, 0, 0.72, 0.16, '#ffb43a'); seam.material = glow('#ffb43a', 1.15);
      // little flames in the crack
      const f1 = [flame(g, -0.12, 1.4, 0.28, 1.0)], f2 = [flame(g, 0.1, 1.55, 0.28, 0.8)], f3 = [flame(g, 0, 0.75, 0.3, 0.7)];
      const sparks = []; for (let i = 0; i < 6; i++) sparks.push(sp(g, 0.06, -0.3 + i * 0.12, 1.5, 0.3, '#ffd45a', { mat: glow('#ffd45a', 1.2), seg: 4 }));
      return { g, update(sec) { const k = (Math.sin(sec * 2.2) + 1) / 2; l.rotation.z = 0.1 + k * 0.1; r.rotation.z = -0.1 - k * 0.1; l.position.x = -0.48 - k * 0.08; r.position.x = 0.48 + k * 0.08; flicker(f1, sec, 1); flicker(f2, sec, 2); flicker(f3, sec, 3); sparks.forEach((m, i) => { const ph = (sec * 0.7 + i / 6) % 1; m.position.y = 1.5 + ph * 0.6; m.visible = ph < 0.9; m.scale.setScalar(1 - ph * 0.5); }); } };
    },
  },
  e23_fire: {
    make() {
      const g = new THREE.Group();
      const rock = sub(g, 0.3, 0.0, 0.15, 1.2); sp(rock, 0.95, 0, 0.72, 0, '#8a8174', { sx: 1.2, sy: 0.95, sz: 0.8, seg: 7, ry: 0.4 });
      for (let k = 0; k < 3; k++) cy(g, 0.1, 0.11, 0.9, -1.0 + k * 0.14, 0.12, 0.3 + k * 0.08, '#6a4a2c', { seg: 6, rz: 1.2, ry: k * 0.7 });
      const f1 = [flame(g, -0.75, 0.2, 0.3, 1.55)], f2 = [flame(g, -0.35, 0.18, 0.34, 1.2)], f3 = [flame(g, -1.08, 0.17, 0.3, 0.95)];
      const embers = []; for (let i = 0; i < 6; i++) embers.push(sp(g, 0.055, -0.9, 1.5, 0.32, '#ffd45a', { mat: glow('#ffd45a', 1.2), seg: 5 }));
      return { g, update(sec) { flicker(f1, sec, 1, 0.2); flicker(f2, sec, 2, 0.22); flicker(f3, sec, 3, 0.18); embers.forEach((m, i) => { const ph = (sec * 0.75 + i / 6) % 1; m.position.y = 1.45 + ph * 0.9; m.position.x = -0.8 + Math.sin(i * 2 + sec * 3) * 0.32; m.visible = ph < 0.9; m.scale.setScalar(1 - ph * 0.55); }); } };
    },
  },

  // ---------- ep24 straw boats ----------
  e24_boats: {
    make() {
      const g = new THREE.Group();
      bx(g, 1.5, 0.5, 0.7, 0, -0.22, 0.2, '#2f6a98'); for (let k = 0; k < 3; k++) bx(g, 1.5, 0.06, 0.72, 0, -0.34 + k * 0.14, 0.2, '#4a8ab8');
      const boats = [];
      for (let i = 0; i < 2; i++) {
        const b = sub(g, -0.75 + i * 1.5, 0.02, 0.2 + i * 0.06, 0.98 - i * 0.1);
        bx(b, 1.7, 0.3, 0.52, 0, 0, 0, '#6a4226'); bx(b, 0.44, 0.22, 0.5, 0.72, 0.24, 0, '#7a4e2c'); cn(b, 0.1, 0.26, -0.86, 0.24, 0, '#6a4226', { seg: 5, rz: -0.6 });
        // straw dummy in the boat
        const d = sub(b, 0.05, 0.2, 0.05, 1.0); bx(d, 0.3, 0.62, 0.26, 0, 0.34, 0, '#d8b86a'); sp(d, 0.2, 0, 0.82, 0, '#e6c87a', { seg: 9 }); sp(d, 0.24, 0, 0.98, 0, '#c9a04a', { sx: 1.2, sy: 0.42, seg: 9 });
        for (let k = 0; k < 4; k++) cy(d, 0.03, 0.035, 0.34, -0.22 + k * 0.14, 0.4 + (k % 2) * 0.2, 0.18, '#f0d890', { seg: 4, rz: 0.4 + k * 0.2 });
        // arrows stuck in dummy
        for (let k = 0; k < 5; k++) { const a = makeArrow(0.52); a.position.set(-0.28 + k * 0.14, 0.34 + (k % 2) * 0.22, 0.22); a.rotation.z = -PI / 2 + (k - 2) * 0.16; d.add(a); }
        boats.push({ b, d });
      }
      return { g, update(sec) { boats.forEach(({ b, d }, i) => { b.position.y = 0.02 + Math.sin(sec * 2.2 + i * 1.5) * 0.055; b.rotation.z = Math.sin(sec * 1.6 + i * 1.2) * 0.05; d.rotation.z = Math.sin(sec * 1.9 + i) * 0.035; d.position.y = 0.2 + Math.sin(sec * 2.6 + i) * 0.02; }); } };
    },
  },
  e24_rain: {
    make() {
      const g = new THREE.Group();
      // one straw dummy on a post, arrows raining into it
      const d = sub(g, 0, 0.05, 0.2, 1.25);
      cy(d, 0.07, 0.08, 1.15, 0, 0, 0, '#8a6238', { seg: 6 }); bx(d, 0.44, 0.36, 0.16, 0, 0.92, 0, '#d8b86a'); sp(d, 0.36, 0, 1.28, 0, '#d8b86a', { sx: 1.2, sy: 0.95, sz: 0.8, seg: 10 }); sp(d, 0.2, 0, 1.62, 0, '#e6c87a', { seg: 9 }); sp(d, 0.26, 0, 1.79, 0, '#c9a04a', { sx: 1.25, sy: 0.42, seg: 9 });
      for (let k = 0; k < 6; k++) cy(d, 0.028, 0.032, 0.5, -0.34 + k * 0.14, 0.9 + (k % 2) * 0.16, 0.2, '#f0d890', { seg: 4, rz: 0.5 + k * 0.18 });
      const stuck = []; for (let k = 0; k < 6; k++) { const a = makeArrow(0.62); a.position.set(-0.3 + (k % 3) * 0.3, 1.0 + Math.floor(k / 3) * 0.36, 0.3); a.rotation.z = -PI / 2 + (k - 2.5) * 0.14; d.add(a); stuck.push(a); }
      const fall = []; for (let i = 0; i < 6; i++) { const a = makeArrow(0.8); a.position.set(-1.2 + i * 0.46, 2.0, 0.32 + (i % 2) * 0.08); a.rotation.z = PI; fall.push(a); g.add(a); }
      return { g, update(sec) { d.rotation.z = Math.sin(sec * 1.8) * 0.035; fall.forEach((a, i) => { const ph = (sec * 1.05 + i / 6) % 1; a.position.y = 2.5 - ph * 1.35; a.visible = ph < 0.9; a.rotation.z = PI + Math.sin(i * 1.7) * 0.14; }); stuck.forEach((a, i) => { a.position.z = 0.3 + Math.max(0, Math.sin(sec * 3 + i)) * 0.03; }); } };
    },
  },
  e24_strawman: {
    make() {
      const g = new THREE.Group();
      sp(g, 0.8, 0, 0.05, 0, '#dcc08a', { sx: 1.7, sy: 0.25, sz: 0.9, seg: 10 });
      const d = sub(g, 0, 0.05, 0.2, 1.35);
      bx(d, 0.3, 0.7, 0.26, 0, 0.36, 0, '#d8b86a'); sp(d, 0.22, 0, 0.9, 0, '#e6c87a', { seg: 9 }); sp(d, 0.28, 0, 1.08, 0, '#c9a04a', { sx: 1.25, sy: 0.42, seg: 9 });
      for (let k = 0; k < 8; k++) cy(d, 0.028, 0.03, 0.36, -0.28 + (k % 4) * 0.18, 0.5 + Math.floor(k / 4) * 0.36, 0.2, '#f0d890', { seg: 4, rz: 0.4 + k * 0.16 });
      for (let k = 0; k < 7; k++) { const a = makeArrow(0.72); a.position.set(-0.36 + (k % 4) * 0.24, 0.38 + Math.floor(k / 4) * 0.42, 0.28); a.rotation.z = -PI / 2 + (k - 3) * 0.16; d.add(a); }
      return { g, update(sec) { d.rotation.z = Math.sin(sec * 1.9) * 0.045; d.position.y = 0.05 + Math.abs(Math.sin(sec * 2.4)) * 0.025; } };
    },
  },

  // ---------- ep25 white flag pirates ----------
  e25_white: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.95, 0, 0.15, 1.0); cy(m, 0.065, 0.085, 2.1, 0, 0.05, 0, '#7a5632', { seg: 7 }); sp(m, 0.1, 0, 2.2, 0, '#e6b84a', { seg: 8 });
      const fl = clothFlag(g, -0.95, 2.12, 0.15, 2.25, 1.35, '#f6f3ea', { taper: 0.22 });
      // faint red cross emblem of a surrender flag? keep plain white with soft fold stripes
      for (let k = 0; k < 4; k++) bx(g, 1.6 + k * 0.12, 0.05, 0.045, 0.12 + k * 0.12, 1.62 - k * 0.12, 0.17, '#ddd8ca', { rz: -0.16 });
      // rope coil + deck strip
      bx(g, 3.6, 0.28, 0.7, 0, -0.16, 0.2, '#8a5a34'); for (let k = 0; k < 5; k++) bx(g, 3.6, 0.045, 0.72, 0, -0.07 + k * 0.06, 0.2, k % 2 ? '#a8763e' : '#7a4e2c');
      return { g, update(sec) { waveCloth(fl, sec, 3.4, 0.2); m.rotation.z = Math.sin(sec * 1.3) * 0.025; } };
    },
  },
  e25_hooks: {
    make() {
      const g = new THREE.Group();
      // ship rail on the left, rope lines with hooks flying to it
      const rail = sub(g, -0.9, 0, 0.2, 1.05); bx(rail, 2.0, 0.24, 0.6, 0, 0.7, 0, '#8a5a34'); bx(rail, 2.05, 0.14, 0.66, 0, 0.86, 0, '#a8763e'); for (let k = 0; k < 4; k++) cy(rail, 0.07, 0.09, 0.6, -0.75 + k * 0.5, 0.4, 0, '#6a4226', { seg: 6 });
      const hooks = [];
      for (let i = 0; i < 3; i++) {
        const h = sub(g, 1.5, 0.6 + i * 0.38, 0.2 + (i % 2) * 0.08, 0.95);
        // rope
        bx(h, 2.6, 0.045, 0.045, 0.9, 0, 0, '#c9a26a');
        // hook (three prongs)
        const hk = sub(h, -0.7, 0, 0);
        cy(hk, 0.055, 0.06, 0.65, 0, 0, 0, '#9aa0a8', { seg: 6 }); cy(hk, 0.055, 0.06, 0.48, 0.34, -0.28, 0, '#a8aeb6', { seg: 6, rz: 0.85 }); cy(hk, 0.055, 0.06, 0.48, -0.34, -0.28, 0, '#a8aeb6', { seg: 6, rz: -0.85 }); cy(hk, 0.055, 0.06, 0.5, 0, 0.36, 0, '#b8bec6', { seg: 6 }); sp(hk, 0.1, 0, 0, 0, '#7a8088', { seg: 7 });
        hooks.push(h);
      }
      return { g, update(sec) { hooks.forEach((h, i) => { const k = (Math.sin(sec * 1.6 + i * 0.9) + 1) / 2; h.position.x = 0.75 + k * 0.45; h.rotation.z = 0.28 - k * 0.2; h.position.y = 0.6 + i * 0.36 + Math.sin(sec * 2.2 + i) * 0.05; }); } };
    },
  },
  e25_bouquet: {
    make() {
      const g = new THREE.Group();
      // bouquet wrapped in paper with a bow
      const b = sub(g, 0, 0.22, 0.2, 1.25); b.rotation.z = 0.16;
      cn(b, 0.62, 0.9, 0, 0.4, 0, '#f0e6d2', { seg: 10 }); cn(b, 0.5, 0.82, 0, 0.42, 0.04, '#d8c8a8', { seg: 10 });
      bx(b, 0.34, 0.5, 0.26, 0, -0.42, 0, '#e8dcc4', { rz: 0 }); bx(b, 0.52, 0.14, 0.3, 0, -0.3, 0, '#c9483a');
      const cols = ['#d8403a', '#f2a03a', '#e86a9a', '#f4d24a', '#b85ad8', '#f4f0e6', '#d8403a'];
      const heads = [];
      for (let i = 0; i < 7; i++) { const a = -1.15 + i * 0.38, r = 0.46; const hx = Math.sin(a) * 0.72, hy = 0.6 + Math.cos(a) * 0.62; cy(b, 0.035, 0.04, 0.5, hx * 0.55, 0.15 + hy * 0.45, 0.1, '#4a8a4a', { seg: 5, rz: -a }); const f = sub(b, hx, hy, 0.22, 1.0); for (let k = 0; k < 5; k++) { const pa = k * PI * 0.4; sp(f, 0.13, Math.cos(pa) * 0.11, Math.sin(pa) * 0.11, 0.02, cols[i], { sx: 1.0, sy: 0.72, sz: 0.5, seg: 7, rz: pa }); } sp(f, 0.09, 0, 0, 0.08, '#ffe27a', { seg: 7 }); heads.push(f); }
      // small gift card + burglar mask peeking behind
      const card = sheet(g, 0.85, 1.15, 0.3, 0.5, 0.4, { seal: '#c9483a', rows: 2, rz: 0.18 });
      const mask = sub(g, -0.95, 0.85, 0.15, 0.95); sp(mask, 0.3, 0, 0, 0, '#22242c', { sx: 1.55, sy: 0.72, sz: 0.3, seg: 10 }); for (const sx of [-1, 1]) sp(mask, 0.09, sx * 0.24, 0.02, 0.12, '#f4ecd8', { seg: 7 });
      const sparks = []; for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.075, -1.3 + i * 0.65, 2.0, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { b.rotation.z = 0.16 + Math.sin(sec * 1.5) * 0.04; b.position.y = 0.22 + Math.sin(sec * 2) * 0.035; heads.forEach((f, i) => { f.rotation.z = Math.sin(sec * 2 + i * 0.8) * 0.14; }); mask.position.y = 0.85 + Math.sin(sec * 1.8 + 1) * 0.06; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.4)))); } };
    },
  },
  e25_black: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.95, 0, 0.15, 1.0); cy(m, 0.065, 0.085, 2.15, 0, 0.05, 0, '#4a3626', { seg: 7 }); sp(m, 0.1, 0, 2.25, 0, '#c9483a', { seg: 8 });
      const fl = clothFlag(g, -0.95, 2.16, 0.15, 2.3, 1.42, '#1c1c22', { taper: 0.28 });
      // skull & crossbones emblem on the black flag
      const sk = sub(g, 0.12, 1.52, 0.26, 0.86);
      sp(sk, 0.3, 0, 0.34, 0, '#f2eee4', { sx: 1.05, seg: 10 }); bx(sk, 0.32, 0.2, 0.14, 0, -0.02, 0, '#f2eee4');
      sp(sk, 0.08, -0.11, 0.36, 0.24, '#18181c', { seg: 7 }); sp(sk, 0.08, 0.11, 0.36, 0.24, '#18181c', { seg: 7 }); bx(sk, 0.06, 0.08, 0.08, 0, 0.22, 0.3, '#18181c');
      for (const s of [-1, 1]) bx(g, 0.1, 0.9, 0.05, 0.12, 1.28, 0.2, '#f2eee4', { rz: s * 0.9 });
      const sparks = []; for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.075, -1.3 + i * 0.8, 2.0, 0.3, '#ff8a5a', { mat: glow('#ff8a5a', 1.2), seg: 4 }));
      return { g, update(sec) { waveCloth(fl, sec, 4.2, 0.2); m.rotation.z = Math.sin(sec * 1.3) * 0.025; sparks.forEach((k, i) => k.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.5)))); } };
    },
  },
};
