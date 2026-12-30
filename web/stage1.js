// v2 story-stage acts, part 1 (episodes 1-9): big animated 3D story emblems floating behind the actors.
import { THREE, PI, sub, coin, makeArrow, flame, flicker, lines, sheet, bx, cy, cn, sp, to, M, glow } from './stagekit.js';
import { rng } from './wkit.js';

const R = rng(7701);
const j = (a = 0.5) => (R() - 0.5) * 2 * a;

function sack(g, x, y, z, s = 1, col = '#c9a26a', rot = 0) {
  const h = sub(g, x, y, z, s); h.rotation.z = rot;
  sp(h, 0.42, 0, 0.34, 0, col, { sx: 1.15, sy: 0.86, seg: 10 });
  cy(h, 0.12, 0.16, 0.2, 0, 0.66, 0, col, { seg: 8, mul: 0.9 });
  bx(h, 0.34, 0.07, 0.1, 0, 0.8, 0, '#8a6a3a');
  return h;
}
function elephantHead(g, x, y, s, col = '#d8b86a', straw = true) {
  const h = sub(g, x, y, 0.1, s);
  sp(h, 0.42, 0, 0.42, 0, col, { sx: 1.05, sy: 0.95, seg: 11 });
  for (const sx of [-1, 1]) {
    sp(h, 0.3, sx * 0.5, 0.48, -0.12, col, { sx: 0.55, sy: 1.05, sz: 0.35, seg: 9, mul: 0.92 });
    cn(h, 0.09, 0.46, sx * 0.24, 0.08, 0.36, '#f4eedc', { seg: 7, rz: sx * -0.16 });
  }
  // trunk curling down
  cy(h, 0.13, 0.1, 0.4, 0.02, 0.02, 0.36, col, { seg: 8, rz: 0.12 });
  cy(h, 0.1, 0.07, 0.34, 0.2, -0.26, 0.38, col, { seg: 8, rz: -0.85 });
  cy(h, 0.07, 0.05, 0.24, 0.45, -0.24, 0.4, col, { seg: 8, rz: -1.5 });
  sp(h, 0.055, -0.17, 0.54, 0.36, '#2a2420', { seg: 7 }); sp(h, 0.055, 0.17, 0.54, 0.36, '#2a2420', { seg: 7 });
  if (straw) for (let k = 0; k < 5; k++) bx(h, 0.82, 0.035, 0.05, 0, 0.22 + k * 0.12, 0.36, '#b8944a', { mul: 0.9 });
  return h;
}

export const ACTS1 = {
  // ---------- ep01 sand instead of rice ----------
  e01_sand: {
    make() {
      const g = new THREE.Group();
      sack(g, -1.15, 0, 0, 1.05, '#c9a26a'); sack(g, -0.2, 0, 0.05, 1.1, '#bd9660'); sack(g, 0.85, 0, 0, 1.0, '#c9a26a', 0.08);
      // tipped pouring sack on top
      const top = sack(g, -0.35, 1.05, 0.1, 0.9, '#d8b478', 1.05);
      // sand heap + stream
      const heap = cn(g, 0.62, 0.5, 0.45, 0.62, 0.2, '#e8c06a', { seg: 10 });
      const stream = cy(g, 0.05, 0.09, 0.7, 0.62, 0.35, 0.25, '#e8c06a', { seg: 6 });
      // rice layer on top: white grains
      const rice = [];
      for (let i = 0; i < 14; i++) { const a = i * 2.3, r = 0.12 + (i % 4) * 0.12; rice.push(sp(g, 0.05, 0.45 + Math.cos(a) * r, 1.09 - r * 0.42, 0.32 + Math.sin(a) * r * 0.4, '#fff6e2', { sx: 1.4, sy: 0.7, seg: 6 })); }
      // holes in the sack stitching (patch)
      bx(g, 0.4, 0.28, 0.05, -1.2, 0.3, 0.42, '#8a6a3a'); bx(g, 0.3, 0.2, 0.06, -1.2, 0.34, 0.45, '#b8945a');
      return { g, update(sec) { stream.scale.y = 0.9 + Math.sin(sec * 11) * 0.12; heap.scale.y = 1 + Math.sin(sec * 5.5) * 0.04; rice.forEach((m, i) => { m.scale.setScalar(1 + Math.sin(sec * 4 + i) * 0.25); }); top.rotation.z = 1.02 + Math.sin(sec * 1.7) * 0.03; } };
    },
  },
  e01_sugar: {
    make() {
      const g = new THREE.Group();
      // giant spoon tilted over a mug
      const spoon = sub(g, 0, 0.2, 0.2, 1); spoon.rotation.z = 0.22;
      bx(spoon, 1.5, 0.1, 0.12, -1.0, 0.85, 0, '#c8ccd4', { rz: -0.3, mul: 1.05 });
      sp(spoon, 0.4, 0.25, 0.72, 0, '#d4d8e0', { sx: 1.15, sy: 0.52, sz: 0.7, seg: 12 });
      sp(spoon, 0.3, 0.25, 0.86, 0, '#fbfaf4', { sx: 1.12, sy: 0.5, sz: 0.75, seg: 10 });
      // mug below
      cy(g, 0.42, 0.36, 0.56, 0.55, 0.0, 0.25, '#e6e2d8', { seg: 12 }); cy(g, 0.34, 0.34, 0.06, 0.55, 0.52, 0.25, '#5a4634', { seg: 12 });
      to(g, 0.26, 0.06, 0.98, 0.3, 0.25, '#e6e2d8', { arc: PI * 1.2, rz: -0.6 });
      // falling sugar grains
      const grains = [];
      for (let i = 0; i < 12; i++) grains.push(sp(g, 0.055 + (i % 3) * 0.012, 0.55 + ((i * 37) % 10 - 5) * 0.025, 0.78, 0.3, '#ffffff', { seg: 6 }));
      // sparkles
      const sparks = [];
      for (let i = 0; i < 6; i++) sparks.push(sp(g, 0.07, -0.6 + i * 0.42, 1.45 + (i % 2) * 0.22, 0.32, '#fff2a8', { mat: glow('#fff2a8', 1.25), seg: 4 }));
      return { g, update(sec) { spoon.rotation.z = 0.22 + Math.sin(sec * 2.2) * 0.04; grains.forEach((m, i) => { const ph = ((sec * 1.9 + i / 12) % 1); m.position.y = 0.98 - ph * 0.5; m.position.x = 0.55 + Math.sin(i * 2.1) * 0.1 * (1 - ph * 0.5); m.visible = ph < 0.95; m.scale.setScalar(0.9 + Math.sin(i + sec * 9) * 0.2); }); sparks.forEach((m, i) => { m.scale.setScalar(Math.max(0.2, Math.sin(sec * 3 + i * 1.4))); }); } };
    },
  },
  e01_grain: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, 0, 0, 0, 1.05);
      sp(b, 0.5, 0, 0.42, 0, '#c9a26a', { sx: 1.2, sy: 0.9, seg: 11 });
      cy(b, 0.44, 0.3, 0.18, 0, 0.78, 0, '#8a6a3a', { seg: 12, mul: 0.9 });
      sp(b, 0.42, 0, 0.92, 0, '#fff6e2', { sx: 1.08, sy: 0.42, seg: 11 });
      for (let i = 0; i < 10; i++) sp(b, 0.05, -0.3 + (i * 0.27) % 0.62, 1.02 + (i % 2) * 0.04, 0.1 + ((i * 0.17) % 0.3), '#ffffff', { sx: 1.3, sy: 0.7, seg: 6 });
      const sparks = [];
      for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.075, -1.0 + i * 0.5, 1.5 + (i % 2) * 0.2, 0.3, '#ffe27a', { mat: glow('#ffe27a', 1.25), seg: 4 }));
      return { g, update(sec) { b.rotation.z = Math.sin(sec * 1.5) * 0.04; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.2, Math.sin(sec * 3.2 + i * 1.3)))); } };
    },
  },
  e01_none: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, -0.1, 0, 0, 1.05); b.rotation.z = -0.25;
      sp(b, 0.46, 0, 0.3, 0, '#b8945a', { sx: 1.2, sy: 0.55, seg: 10 });
      cy(b, 0.2, 0.26, 0.16, 0.5, 0.14, 0, '#5a4024', { seg: 10 });
      sp(g, 0.09, 0.38, 0.98, 0.3, '#fff6e2', { sx: 1.4, sy: 0.75, seg: 7 });
      const ring = to(g, 0.26, 0.035, 0.38, 0.98, 0.28, '#ffe27a', {}); ring.material = glow('#ffe27a', 1.2);
      return { g, update(sec) { b.rotation.z = -0.25 + Math.sin(sec * 1.3) * 0.04; ring.scale.setScalar(1 + Math.sin(sec * 4) * 0.12); } };
    },
  },

  // ---------- ep02 goat torches ----------
  e02_goat: {
    make() {
      const g = new THREE.Group();
      const h = sub(g, 0, 0, 0, 1.1);
      sp(h, 0.55, -0.25, 0.92, 0, '#e8e0d0', { sx: 1.32, sy: 0.95, seg: 12 });
      sp(h, 0.36, 0.78, 1.3, 0.05, '#f0e8d8', { sx: 1.05, sy: 0.95, seg: 11 });
      bx(h, 0.34, 0.2, 0.26, 1.08, 1.14, 0.06, '#e8e0d0');
      sp(h, 0.07, 0.92, 1.4, 0.36, '#2a2420', { seg: 7 }); sp(h, 0.07, 1.22, 1.42, 0.32, '#2a2420', { seg: 7 });
      cn(h, 0.09, 0.28, 1.1, 0.9, 0.1, '#d8d0be', { seg: 7, rz: PI });
      for (const [x, z, rz] of [[-0.62, 0.2, 0.12], [-0.2, -0.24, 0.06], [0.35, 0.2, -0.1], [0.62, -0.18, -0.06]]) bx(h, 0.14, 0.62, 0.14, x, 0, z, '#d8d0be', { rz });
      cn(h, 0.1, 0.32, -0.86, 0.95, 0, '#e8e0d0', { rz: -0.9 });
      // horns with burning torches
      const horns = [-1, 1].map((sx) => { const grp = sub(h, 0.72 + sx * 0.2, 1.62, sx * 0.22); const c = cy(grp, 0.06, 0.09, 0.46, 0, 0, 0, '#b89a5a', { seg: 7, rz: sx * -0.55 }); bx(grp, 0.12, 0.2, 0.12, sx * -0.24, 0.4, 0, '#6a4a2c'); return grp; });
      const f1 = [flame(h, 0.5, 2.18, -0.24, 1.35)]; const f2 = [flame(h, 0.98, 2.2, 0.24, 1.35)];
      // rock base
      sp(g, 0.95, 0, -0.05, -0.1, '#8a7a64', { sx: 1.5, sy: 0.35, sz: 0.9, seg: 9 });
      return { g, update(sec) { h.position.y = Math.sin(sec * 2.2) * 0.05; h.rotation.z = Math.sin(sec * 1.1) * 0.035; flicker(f1, sec, 1); flicker(f2, sec, 2); } };
    },
  },
  e02_lights: {
    make() {
      const g = new THREE.Group();
      const dots = [];
      for (let i = 0; i < 11; i++) {
        const grp = sub(g, 0, 0, 0.2 + (i % 2) * 0.2);
        sp(grp, 0.09, 0, 0, 0, '#ff8a2a', { mat: glow('#ff8a2a', 1.15), seg: 7 });
        const f = cn(grp, 0.11, 0.34, 0, 0.06, 0, '#ffd45a', { mat: glow('#ffd45a', 1.2), seg: 6 });
        sp(grp, 0.18, 0, 0, 0, '#ff9a3a', { mat: new THREE.MeshBasicMaterial({ color: '#ff9a3a', transparent: true, opacity: 0.25, depthWrite: false }), seg: 8 });
        dots.push({ grp, f, y: 0.15 + Math.sin(i * 1.7) * 0.32 + (i % 3) * 0.12 });
      }
      return { g, update(sec) { dots.forEach((d, i) => { const t = ((i * 0.52 + sec * 0.6) % 5.2); d.grp.position.x = 2.65 - t; d.grp.position.y = d.y; d.f.scale.y = 0.85 + Math.sin(sec * 12 + i * 2) * 0.25; d.grp.visible = d.grp.position.x > -2.7; }); } };
    },
  },
  e02_horn: {
    make() {
      const g = new THREE.Group();
      cy(g, 0.1, 0.22, 0.7, -0.9, 0.35, 0.2, '#c9b07a', { seg: 8, rz: 0.75 });
      cy(g, 0.07, 0.11, 0.6, -0.28, 1.05, 0.2, '#d8c48e', { seg: 8, rz: 0.2 });
      cy(g, 0.05, 0.075, 0.5, 0.2, 1.56, 0.2, '#c9b07a', { seg: 8, rz: -0.85 });
      const f = [flame(g, 0.42, 1.82, 0.2, 1.6)];
      const embers = [];
      for (let i = 0; i < 6; i++) embers.push(sp(g, 0.05, 0.42 + (i - 2.5) * 0.1, 2.2, 0.25, '#ffd45a', { mat: glow('#ffd45a', 1.2), seg: 5 }));
      return { g, update(sec) { flicker(f, sec, 3, 0.2); embers.forEach((m, i) => { const ph = (sec * 0.7 + i / 6) % 1; m.position.y = 2.3 + ph * 0.7; m.position.x = 0.42 + Math.sin(i * 2 + sec * 3) * 0.22; m.material.opacity = 1; m.visible = ph < 0.9; m.scale.setScalar(1 - ph * 0.6); }); } };
    },
  },

  // ---------- ep03 the groom ----------
  e03_jewels: {
    make() {
      const g = new THREE.Group();
      const ring = sub(g, -0.4, 0.3, 0.2, 1.15);
      to(ring, 0.36, 0.09, 0, 0.36, 0, '#f2c84a', {});
      const dia = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), glow('#dff4ff', 1.12)); dia.position.set(0, 0.88, 0); dia.scale.set(1, 1.25, 0.8); ring.add(dia);
      sp(ring, 0.07, -0.15, 0.8, 0.12, '#bfe6ff', { mat: glow('#dff4ff', 1.2), seg: 6 }); sp(ring, 0.07, 0.15, 0.8, 0.12, '#bfe6ff', { mat: glow('#dff4ff', 1.2), seg: 6 });
      const neck = sub(g, 0.75, 0.25, 0.1, 1);
      for (let i = 0; i < 9; i++) { const a = -PI * 0.5 + (i - 4) * 0.26; sp(neck, 0.11, Math.cos(a) * 0.62, 0.55 - Math.sin(-a) * -0.5 * 0 - Math.abs(i - 4) * ((i - 4) < 0 ? -0.07 : 0.07), 0, '#f8f4ea', { seg: 8 }); }
      for (let i = 0; i < 6; i++) coin(g, -1.6 + (i % 3) * 0.24, 0.08 + Math.floor(i / 3) * 0.14, 0.2, 0.14, '#f2c84a');
      const sparks = [];
      for (let i = 0; i < 6; i++) sparks.push(sp(g, 0.08, -1.1 + i * 0.44, 1.55 + (i % 2) * 0.25, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { ring.rotation.z = Math.sin(sec * 1.6) * 0.08; dia.scale.set(1 + Math.sin(sec * 4) * 0.08, 1.25, 0.8); neck.position.y = 0.25 + Math.sin(sec * 1.8 + 1) * 0.03; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.7)))); } };
    },
  },
  e03_disguise: {
    make() {
      const g = new THREE.Group();
      const hat = sub(g, -0.65, 0.35, 0.2, 1.1);
      cy(hat, 0.52, 0.52, 0.09, 0, 0, 0, '#2a2a34', { seg: 14 });
      cy(hat, 0.36, 0.4, 0.62, 0, 0.06, 0, '#34343e', { seg: 14 });
      cy(hat, 0.385, 0.4, 0.14, 0, 0.12, 0, '#c9483a', { seg: 14 });
      bx(hat, 0.26, 0.18, 0.06, 0.18, 0.2, 0.34, '#f2c84a');
      // moustache + bow tie
      const m = sub(g, 0.85, 0.9, 0.2, 1.1);
      cn(m, 0.13, 0.5, -0.28, 0.18, 0, '#3a2e28', { rz: PI / 2 + 0.25, seg: 8 }); cn(m, 0.13, 0.5, 0.28, 0.18, 0, '#3a2e28', { rz: -PI / 2 - 0.25, seg: 8 });
      sp(m, 0.09, 0, 0.16, 0.05, '#2a221e', { seg: 7 });
      const bt = sub(g, 0.85, 0.12, 0.2, 1.1);
      cn(bt, 0.19, 0.42, -0.22, 0.2, 0, '#c9483a', { rz: PI / 2, seg: 4 }); cn(bt, 0.19, 0.42, 0.22, 0.2, 0, '#c9483a', { rz: -PI / 2, seg: 4 });
      sp(bt, 0.1, 0, 0.2, 0.03, '#8a2a24', { seg: 7 });
      return { g, update(sec) { hat.rotation.z = Math.sin(sec * 1.6) * 0.07; m.position.y = 0.9 + Math.sin(sec * 2.1) * 0.05; bt.rotation.z = Math.sin(sec * 2.4) * 0.12; } };
    },
  },
  e03_iou: {
    make() {
      const g = new THREE.Group();
      const s1 = sheet(g, -0.75, 1.75, 0.15, 1.3, 1.6, { seal: '#c9483a', rows: 5, ribbon: '#c9483a', rz: -0.08 });
      for (let k = 0; k < 3; k++) { bx(g, 0.72, 0.16, 0.42, 0.95, k * 0.17, 0.2, '#e8dcc4'); bx(g, 0.66, 0.18, 0.08, 0.95, k * 0.17, 0.42, '#4a7a5a'); }
      for (let i = 0; i < 4; i++) coin(g, 0.42 + (i % 2) * 0.32, 0.6 + Math.floor(i / 2) * 0.2, 0.3, 0.18, '#f2c84a');
      // quill
      cy(g, 0.03, 0.045, 0.8, 1.45, 0.55, 0.25, '#f0ead8', { seg: 5, rz: 0.3 }); sp(g, 0.14, 1.12, 1.28, 0.25, '#fffaf0', { sx: 0.5, sy: 1.5, seg: 7 });
      return { g, update(sec) { s1.rotation.z = -0.08 + Math.sin(sec * 1.5) * 0.04; s1.position.y = 1.75 + Math.sin(sec * 2) * 0.03; } };
    },
  },

  // ---------- ep04 shoemaker captain ----------
  e04_cap: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0.25, 0.2, 1.35);
      cy(c, 0.66, 0.56, 0.34, 0, 0.34, 0, '#f2eee2', { seg: 14 });
      cy(c, 0.58, 0.6, 0.22, 0, 0.12, 0, '#2e323c', { seg: 14 });
      cy(c, 0.62, 0.62, 0.07, 0, 0.1, 0, '#f2c84a', { seg: 14 });
      sp(c, 0.5, 0, 0.1, 0.34, '#22242c', { sx: 1.1, sy: 0.2, sz: 0.9, seg: 12 });
      sp(c, 0.16, 0, 0.46, 0.52, '#f2c84a', { seg: 5, sz: 0.3 }); sp(c, 0.07, 0, 0.46, 0.58, '#c9483a', { seg: 6 });
      for (const sx of [-1, 1]) { bx(c, 0.5, 0.12, 0.34, sx * 0.78, 0.3, 0, '#f2c84a', { rz: sx * -0.2 }); for (let k = 0; k < 4; k++) cy(c, 0.03, 0.03, 0.2, sx * (0.58 + k * 0.13), 0.12, 0.08, '#f2c84a', { seg: 5 }); }
      const sparks = [];
      for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.08, -1.3 + i * 0.66, 1.65 + (i % 2) * 0.2, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { c.rotation.z = Math.sin(sec * 1.5) * 0.07; c.position.y = 0.25 + Math.sin(sec * 2) * 0.04; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3.4 + i * 1.5)))); } };
    },
  },
  e04_cashbox: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, -0.1, 0, 0.2, 1.1);
      bx(b, 1.5, 0.5, 0.62, 0, 0, 0, '#3a5a4a'); bx(b, 1.56, 0.1, 0.68, 0, 0.5, 0, '#2e4638');
      bx(b, 1.5, 0.42, 0.62, 0, 0.64, -0.42, '#3a5a4a', { rx: -0.95 }); bx(b, 1.1, 0.08, 0.4, 0, 0.7, -0.28, '#2e4638', { rx: -0.95 });
      for (let k = 0; k < 2; k++) bx(b, 0.62, 0.24, 0.5, -0.32 + k * 0.64, 0.56, 0.04 + k * 0.02, '#f2c84a');
      bx(b, 0.78, 0.22, 0.04, 0, 0.58, -0.28, '#f2c84a', { ry: 0.08 });
      const coins = [];
      for (let i = 0; i < 7; i++) { const c = coin(g, (i - 3) * 0.22, 0.62, 0.35 + (i % 2) * 0.1, 0.13, '#ffd65a'); coins.push(c); c.userData.ph = i / 7; }
      return { g, update(sec) { b.rotation.z = Math.sin(sec * 1.4) * 0.03; coins.forEach((c, i) => { const ph = (sec * 0.55 + i / 7) % 1; c.position.y = 1.3 + Math.sin(ph * PI) * 0.95; c.position.x = -0.7 + i * 0.22 + Math.sin(ph * 6 + i) * 0.1; c.rotation.z = ph * 8; }); } };
    },
  },
  e04_boot: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, -0.25, 0, 0.2, 1.25); b.rotation.z = -0.1;
      bx(b, 0.5, 0.75, 0.42, -0.05, 0.35, 0, '#8a5a32'); bx(b, 0.42, 0.55, 0.38, -0.05, 1.0, 0, '#9a6a3a');
      bx(b, 0.95, 0.3, 0.46, 0.22, 0, 0, '#7a4e2c'); sp(b, 0.26, 0.62, 0.2, 0, '#8a5a32', { sx: 1.15, sy: 0.8, sz: 0.85, seg: 9 });
      bx(b, 0.98, 0.09, 0.5, 0.22, -0.02, 0, '#3a2a1e'); cy(b, 0.4, 0.42, 0.12, -0.05, 1.46, 0, '#a8763e', { seg: 10 });
      // little star badge
      sp(b, 0.13, 0.0, 0.94, 0.3, '#f2c84a', { seg: 5 });
      // hammer
      cy(g, 0.05, 0.05, 1.1, 1.15, 0.15, 0.2, '#8a6238', { seg: 6, rz: 0.5 }); bx(g, 0.5, 0.24, 0.26, 1.5, 1.04, 0.2, '#6a6e76', { rz: 0.5 });
      return { g, update(sec) { b.rotation.z = -0.1 + Math.sin(sec * 2.4) * 0.05; } };
    },
  },

  // ---------- ep05 Eiffel tower sold twice ----------
  e05_tower: {
    make() {
      const g = new THREE.Group();
      const t = sub(g, -0.35, 0, 0.2, 1.0);
      const c1 = '#8a6e58', c2 = '#a08468', gold = '#d8b45a';
      // legs (wide stance, arch between)
      for (const sx of [-1, 1]) {
        bx(t, 0.16, 0.95, 0.16, sx * 0.78, 0, 0, c1, { rz: sx * 0.28 });
        bx(t, 0.13, 1.0, 0.13, sx * 0.42, 0.92, 0, c2, { rz: sx * 0.2 });
        bx(t, 0.11, 0.85, 0.11, sx * 0.24, 1.86, 0, c1, { rz: sx * 0.16 });
        bx(t, 0.09, 1.1, 0.09, sx * 0.11, 2.66, 0, c2, { rz: sx * 0.08 });
      }
      to(t, 0.34, 0.06, 0, 0.62, 0, c2, { arc: PI });
      bx(t, 1.35, 0.12, 0.22, 0, 0.88, 0, c2); bx(t, 0.9, 0.1, 0.2, 0, 1.55, 0, c1); bx(t, 0.5, 0.1, 0.18, 0, 2.2, 0, c2); bx(t, 0.26, 0.1, 0.16, 0, 2.76, 0, c1);
      bx(t, 1.4, 0.05, 0.24, 0, 0.88, 0, gold); bx(t, 0.94, 0.05, 0.22, 0, 1.55, 0, gold);
      // cross bracing
      for (let k = 0; k < 4; k++) { const yy = 0.9 + k * 0.42, ww = 0.62 - k * 0.12; bx(t, 0.05, ww * 1.6, 0.05, 0, yy, 0.06, c2, { rz: 0.62 }); bx(t, 0.05, ww * 1.6, 0.05, 0, yy, 0.06, c2, { rz: -0.62 }); }
      cy(t, 0.035, 0.06, 0.45, 0, 3.1, 0, gold, { seg: 6 }); sp(t, 0.07, 0, 3.6, 0, '#ffe27a', { mat: glow('#ffe27a', 1.2), seg: 6 });
      // sold tag on the tower
      const tag = sheet(g, 1.05, 1.5, 0.35, 0.62, 0.46, { seal: '#c9483a', rows: 0, col: '#fff3cf', rz: 0.16 });
      const sparks = [];
      for (let i = 0; i < 6; i++) sparks.push(sp(g, 0.08, -1.5 + i * 0.5, 1.9 + (i % 2) * 0.28, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { t.rotation.z = Math.sin(sec * 1.2) * 0.02; tag.rotation.z = 0.16 + Math.sin(sec * 2.2) * 0.08; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3.1 + i * 1.4)))); } };
    },
  },
  e05_papers: {
    make() {
      const g = new THREE.Group();
      const s1 = sheet(g, -0.7, 1.8, 0.2, 1.35, 1.65, { seal: '#c9483a', rows: 5, ribbon: '#2f5a8a', rz: 0.06 });
      const s2 = sheet(g, 0.55, 1.5, 0.36, 1.1, 1.4, { seal: '#f2c84a', rows: 4, col: '#f8f0dc', rz: -0.14 });
      cy(g, 0.035, 0.05, 0.9, 1.35, 0.7, 0.25, '#f0ead8', { seg: 5, rz: 0.35 }); sp(g, 0.16, 1.02, 1.5, 0.25, '#fffaf0', { sx: 0.5, sy: 1.5, seg: 7 });
      return { g, update(sec) { s1.rotation.z = 0.06 + Math.sin(sec * 1.5) * 0.04; s2.rotation.z = -0.14 + Math.sin(sec * 1.7 + 1) * 0.05; } };
    },
  },
  e05_case: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0, 0.2, 1.2);
      bx(c, 1.6, 0.42, 0.8, 0, 0, 0, '#7a4e2c'); bx(c, 1.7, 0.46, 0.9, 0, 0.4, -0.55, '#8a5a34', { rx: -1.0 });
      bx(c, 1.62, 0.08, 0.84, 0, 0.4, 0, '#d8b45a'); for (const sx of [-0.62, 0.62]) bx(c, 0.14, 0.2, 0.1, sx, 0.34, 0.42, '#d8b45a');
      to(c, 0.18, 0.045, 0, 1.28, -0.64, '#5a3a20', { ry: 0.0 });
      for (let k = 0; k < 3; k++) { bx(c, 0.42, 0.3, 0.5, -0.42 + k * 0.42, 0.42 + k * 0.02, 0.05, '#8ab08a'); bx(c, 0.44, 0.07, 0.52, -0.42 + k * 0.42, 0.58 + k * 0.02, 0.05, '#4a7a5a'); }
      const fly = [];
      for (let i = 0; i < 4; i++) { const p = bx(g, 0.42, 0.24, 0.04, 0, 0.7, 0.4, '#9ac09a'); p.userData.ph = i / 4; fly.push(p); }
      return { g, update(sec) { c.rotation.z = Math.sin(sec * 1.3) * 0.025; fly.forEach((p, i) => { const ph = (sec * 0.45 + i / 4) % 1; p.position.x = 0.1 + Math.sin(ph * 5 + i) * 0.5; p.position.y = 0.95 + ph * 1.1; p.position.z = 0.45 + Math.sin(ph * 7 + i) * 0.15; p.rotation.z = Math.sin(ph * 8 + i) * 0.5; p.rotation.y = ph * 5; p.visible = ph < 0.95; }); } };
    },
  },

  // ---------- ep06 Washington fake lists ----------
  e06_scroll: {
    make() {
      const g = new THREE.Group();
      const p = sub(g, 0, 0.25, 0.2, 1.1);
      bx(p, 3.1, 1.4, 0.08, 0, 0.07, 0, '#f2e6c8'); bx(p, 3.1, 0.1, 0.1, 0, 1.42, 0, '#d8c49a'); bx(p, 3.1, 0.1, 0.1, 0, 0.02, 0, '#d8c49a');
      for (const sx of [-1.6, 1.6]) { cy(p, 0.11, 0.11, 1.62, sx, 0.0, 0, '#8a6238', { seg: 9 }); sp(p, 0.12, sx, 1.66, 0, '#d8b45a', { seg: 8 }); }
      bx(p, 1.5, 0.11, 0.05, -0.6, 1.16, 0.06, '#3a3a44');
      lines(p, 0.0, 0.98, 0.065, 2.7, 6, 14, '#5a5248', { dy: 0.145, dw: 0.06, dh: 0.075 });
      coin(p, 1.25, 0.34, 0.1, 0.2, '#c9483a', { t: 0.05 });
      return { g, update(sec) { p.rotation.z = Math.sin(sec * 1.1) * 0.025; p.position.y = 0.3 + Math.sin(sec * 1.8) * 0.04; } };
    },
  },
  e06_safe: {
    make() {
      const g = new THREE.Group();
      const s = sub(g, -0.25, 0, 0.2, 1.2);
      bx(s, 1.35, 1.4, 0.8, 0, 0, 0, '#4e5862'); bx(s, 1.45, 0.14, 0.9, 0, 1.4, 0, '#3e4750'); bx(s, 1.45, 0.12, 0.9, 0, 0.1, 0, '#3e4750');
      bx(s, 1.02, 1.08, 0.1, -0.1, 0.16, 0.38, '#1e242a');
      bx(s, 1.08, 1.14, 0.12, 0.9, 0.13, 0.62, '#5a646e', { ry: -1.05 });
      cy(s, 0.2, 0.2, 0.08, 0.96, 0.68, 0.78, '#c9a24a', { seg: 12, rx: PI / 2 }); sp(s, 0.08, 0.96, 0.68, 0.84, '#e6c25a', { seg: 7 });
      for (const sx of [-0.55, 0.55]) for (const sy of [0.2, 1.2]) bx(s, 0.12, 0.3, 0.12, sx, sy, 0.44, '#6a747e');
      // lone spinning coin + cobweb
      const c = coin(s, 0.2, 1.0, 0.46, 0.16, '#f2c84a');
      for (let k = 0; k < 4; k++) bx(s, 0.012, 0.42, 0.012, -0.5 + k * 0.1, 1.08, 0.45, '#c8ccd0', { rz: -0.6 + k * 0.35 });
      // big gold coin emblem on the floor
      const c2 = coin(g, 1.3, 0.2, 0.4, 0.26, '#ffd65a');
      return { g, update(sec) { c.rotation.y = sec * 2.4; c2.rotation.z = Math.sin(sec * 2) * 0.2; c2.position.y = 0.34 + Math.abs(Math.sin(sec * 2.4)) * 0.22; s.rotation.z = Math.sin(sec * 1.3) * 0.02; } };
    },
  },
  e06_quill: {
    make() {
      const g = new THREE.Group();
      const p = sub(g, 0, 0.3, 0.2, 1.15); p.rotation.z = -0.05;
      bx(p, 1.7, 1.1, 0.06, 0, 0, 0, '#f4ecd8');
      for (let r = 0; r < 5; r++) bx(p, 1.3 - (r % 2) * 0.3, 0.04, 0.02, -0.1, 0.82 - r * 0.17, 0.05, '#6a6258');
      cy(p, 0.2, 0.24, 0.38, -0.55, 1.02, 0, '#2e3238', { seg: 10 }); cy(p, 0.2, 0.2, 0.04, -0.55, 1.4, 0, '#1a1e22', { seg: 10 });
      const q = sub(g, 0.35, 1.75, 0.3, 1.1);
      cy(q, 0.025, 0.04, 1.1, 0, 0, 0, '#f0ead8', { seg: 5, rz: 0.45 }); sp(q, 0.2, -0.42, 0.98, 0, '#fffaf0', { sx: 0.5, sy: 1.6, seg: 8 });
      return { g, update(sec) { q.position.x = 0.35 + Math.sin(sec * 5.5) * 0.16; q.position.y = 1.72 + Math.sin(sec * 9) * 0.05; p.rotation.z = -0.05 + Math.sin(sec * 1.4) * 0.02; } };
    },
  },

  // ---------- ep07 lost bag ----------
  e07_satchel: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, 0, 0.25, 0.2, 1.35); b.rotation.z = -0.06;
      sp(b, 0.55, 0, 0.55, 0, '#9a6a3a', { sx: 1.3, sy: 0.95, sz: 0.5, seg: 11 });
      bx(b, 1.2, 0.42, 0.16, 0, 0.78, 0.2, '#7a5230'); sp(b, 0.24, 0, 0.98, 0.24, '#d8b45a', { sx: 1.1, sy: 0.9, sz: 0.5, seg: 8 });
      bx(b, 0.18, 0.24, 0.14, 0, 0.74, 0.34, '#f2c84a');
      // map sticking out
      const m = sheet(b, 0.15, 1.3, 0.12, 0.8, 0.7, { seal: '#c9483a', rows: 3, col: '#f8e8c0', rz: 0.12 });
      // strap
      to(b, 0.6, 0.06, 0, 0.55, -0.05, '#6a4224', { arc: PI * 1.1, rz: 0.2, rx: 0.3 });
      const sparks = [];
      for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.075, -1.3 + i * 0.62, 1.75 + (i % 2) * 0.2, 0.3, '#ffe27a', { mat: glow('#ffe27a', 1.25), seg: 4 }));
      return { g, update(sec) { b.rotation.z = -0.06 + Math.sin(sec * 1.5) * 0.06; m.rotation.z = 0.12 + Math.sin(sec * 2.1) * 0.08; sparks.forEach((k, i) => k.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.5)))); } };
    },
  },
  e07_map: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, 0, 0.3, 0.2, 1.15);
      bx(m, 3.0, 1.35, 0.08, 0, 0.05, 0, '#f0e2c0'); bx(m, 3.0, 0.12, 0.12, 0, 1.4, 0, '#d8c49a'); bx(m, 3.0, 0.12, 0.12, 0, 0.0, 0, '#d8c49a');
      for (const sx of [-1.56, 1.56]) cy(m, 0.1, 0.1, 1.62, sx, -0.04, 0, '#8a6238', { seg: 9 });
      // painted sea, coast and roads
      bx(m, 0.8, 1.2, 0.03, -1.0, 0.12, 0.05, '#9ac0d8'); bx(m, 0.5, 0.5, 0.03, 0.95, 0.85, 0.05, '#a8c890');
      for (let k = 0; k < 3; k++) bx(m, 1.9, 0.035, 0.03, 0.0, 0.3 + k * 0.28, 0.06, '#b89a6a', { rz: 0.25 });
      // two big arrows pointing different ways
      const a1 = makeArrow(1.15, '#b83a30', '#d8403a', '#d8403a'); const h1 = sub(m, -0.55, 0.95, 0.14, 0.8); h1.rotation.z = -1.15; h1.add(a1);
      const a2 = makeArrow(1.15, '#2f5a9a', '#3a6ab0', '#3a6ab0'); const h2 = sub(m, 0.45, 0.5, 0.14, 0.8); h2.rotation.z = 0.85; h2.add(a2);
      const comp = sub(m, 1.05, 0.5, 0.1, 0.7); to(comp, 0.2, 0.03, 0, 0.2, 0, '#6a4a2a', {}); starShape(comp, 0.16, 0.24, '#c9483a');
      return { g, update(sec) { m.rotation.z = Math.sin(sec * 1.2) * 0.02; h1.position.x = -0.55 + Math.sin(sec * 1.8) * 0.22; h2.position.x = 0.45 + Math.sin(sec * 1.8 + 2) * 0.22; h1.position.y = 0.95 + Math.cos(sec * 1.8) * 0.08; } };
    },
  },
  e07_emptypage: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, -0.2, 0.2, 0.2, 1.2); b.rotation.z = 0.24;
      // drooping open satchel, empty
      sp(b, 0.52, 0, 0.5, 0, '#9a6a3a', { sx: 1.25, sy: 0.8, sz: 0.5, seg: 10 });
      bx(b, 1.15, 0.4, 0.15, 0, 0.76, -0.14, '#7a5230', { rx: 0.5 });
      sp(b, 0.3, 0, 0.98, 0.06, '#2e2218', { sx: 1.2, sy: 0.38, seg: 9 });
      const s = sheet(g, 0.85, 1.55, 0.3, 0.85, 1.1, { seal: '#c9483a', rows: 4, rz: -0.1 });
      return { g, update(sec) { b.rotation.z = 0.24 + Math.sin(sec * 1.4) * 0.05; s.rotation.z = -0.1 + Math.sin(sec * 1.8) * 0.05; } };
    },
  },

  // ---------- ep08 elephant dummies ----------
  e08_straw_eleph: {
    make() {
      const g = new THREE.Group();
      const h = sub(g, 0, 0, 0.1, 1.0);
      // camel below
      sp(h, 0.38, -0.1, 0.62, 0, '#c99a5a', { sx: 1.55, sy: 0.9, seg: 11 });
      for (const dx of [-0.55, -0.2, 0.35, 0.65]) bx(h, 0.12, 0.42, 0.12, dx, 0, dx < 0 ? 0.14 : -0.14, '#b88a4e');
      sp(h, 0.24, 0.62, 0.98, 0, '#c99a5a', { sx: 0.8, sy: 1.25, seg: 9 });
      cy(h, 0.11, 0.08, 0.48, 0.72, 0.9, 0, '#c99a5a', { seg: 7, rz: -0.3 });
      sp(h, 0.16, 0.9, 1.28, 0, '#b88a4e', { sx: 1.2, sy: 0.8, seg: 8 });
      // straw elephant on top
      sp(h, 0.36, -0.1, 1.52, 0.1, '#dcc07a', { sx: 1.5, sy: 0.95, seg: 11 });
      elephantHead(h, 0.62, 1.6, 0.92, '#dcc07a', true);
      for (let k = 0; k < 4; k++) bx(h, 0.86, 0.045, 0.06, -0.28, 1.25 + k * 0.14, 0.36, '#b8944a');
      const sparks = [];
      for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.08, -1.3 + i * 0.8, 1.9, 0.3, '#fff2a8', { mat: glow('#fff2a8', 1.25), seg: 4 }));
      return { g, update(sec) { h.position.y = Math.abs(Math.sin(sec * 2.4)) * 0.07; h.rotation.z = Math.sin(sec * 1.2) * 0.035; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3.2 + i * 1.6)))); } };
    },
  },
  e08_tusk: {
    make() {
      const g = new THREE.Group();
      elephantHead(g, 0, -0.75, 2.3, '#d8b86a', true);
      const sparks = [];
      for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.085, -1.4 + i * 0.7, 2.0 + (i % 2) * 0.16, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { g.position.y = 0.08 + Math.sin(sec * 2) * 0.06; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.5)))); } };
    },
  },
  e08_strawpile: {
    make() {
      const g = new THREE.Group();
      for (let i = 0; i < 5; i++) sp(g, 0.42, -1.1 + i * 0.55, 0.3 + (i % 2) * 0.12, 0.2, i % 2 ? '#e0c27a' : '#d4b46a', { sx: 1.3, sy: 0.62, sz: 0.9, seg: 9, ry: i * 0.8 });
      for (let i = 0; i < 6; i++) cy(g, 0.03, 0.045, 0.7, -1.2 + i * 0.46, 0.2, 0.45, '#f0d890', { seg: 4, rz: 0.4 + i * 0.2 });
      // needle + thread
      cy(g, 0.025, 0.03, 1.1, 0.6, 0.85, 0.3, '#d8dce0', { seg: 5, rz: -0.5 });
      return { g, update(sec) { g.position.y = 0.02 + Math.sin(sec * 1.6) * 0.04; g.rotation.z = Math.sin(sec * 1.1) * 0.03; } };
    },
  },

  // ---------- ep09 money machine ----------
  e09_machine: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.15, 0, 0.2, 1.15);
      bx(m, 1.55, 1.05, 0.72, 0, 0.25, 0, '#3e5a52'); bx(m, 1.65, 0.14, 0.8, 0, 1.3, 0, '#2e463e');
      for (const sx of [-0.78, 0.78]) bx(m, 0.12, 0.28, 0.78, sx, 0, 0, '#2e3a44');
      // funnel hopper
      cn(m, 0.52, 0.45, -0.2, 1.68, 0, '#9a7a3a', { seg: 4, ry: PI / 4 }); bx(m, 0.44, 0.24, 0.44, -0.2, 2.1, 0, '#c9a24a');
      for (let k = 0; k < 3; k++) bx(m, 0.34, 0.05, 0.34, -0.2, 2.3 + k * 0.07, 0, k % 2 ? '#8ab08a' : '#a8c8a0', { ry: 0.2 * k });
      // front slot and brass dial
      bx(m, 0.96, 0.34, 0.06, 0.06, 0.42, 0.38, '#1e2a28'); bx(m, 0.9, 0.07, 0.1, 0.06, 0.74, 0.39, '#c9a24a');
      cy(m, 0.2, 0.2, 0.08, -0.42, 0.98, 0.4, '#c9a24a', { seg: 12, rx: PI / 2 }); sp(m, 0.07, -0.42, 0.98, 0.46, '#3a2a1e', { seg: 6 });
      // big wheel on the right side (animate)
      const wheel = sub(m, 1.08, 0.85, 0.1);
      to(wheel, 0.36, 0.07, 0, 0, 0, '#c9a24a', {}); cy(wheel, 0.1, 0.1, 0.12, 0, 0, -0.02, '#8a6a2a', { seg: 8, rx: PI / 2 });
      for (let k = 0; k < 4; k++) bx(wheel, 0.72, 0.055, 0.06, 0, -0.03, 0.02, '#b8903a', { rz: k * PI / 4 });
      bx(wheel, 0.08, 0.3, 0.08, 0.3, 0.26, 0.08, '#6a4a2c');
      const wheelWrap = sub(m, 1.08, 0.85, 0.1); // holder for rotation around Z (wheel content added to wheelWrap instead)
      // (wheel itself is used directly)
      // output bills
      const bills = [];
      for (let i = 0; i < 5; i++) { const grp = sub(m, 0.06, 0.62, 0.46); bx(grp, 0.46, 0.26, 0.04, 0, -0.13, 0, i < 2 ? '#8ec08e' : '#f8f6ee'); bx(grp, 0.3, 0.08, 0.05, 0, 0.02, 0.01, i < 2 ? '#3a7a4a' : '#c8c4b8'); bills.push(grp); }
      return { g, update(sec) { wheel.rotation.z = sec * 2.6; bills.forEach((b, i) => { const ph = (sec * 0.42 + i / 5) % 1; b.position.y = 0.7 - ph * 0.55; b.position.z = 0.46 + ph * 0.2; b.rotation.z = Math.sin(ph * 5 + i) * 0.14; b.scale.setScalar(1 - ph * 0.25); b.visible = ph < 0.95; }); m.position.y = Math.sin(sec * 22) * 0.006; } };
    },
  },
  e09_notes: {
    make() {
      const g = new THREE.Group();
      const fan = sub(g, -0.2, 0.3, 0.2, 1.2);
      for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.26; const p = sub(fan, Math.sin(a) * 0.6, 0.5 - Math.cos(a) * 0.3, k * 0.03); p.rotation.z = a; bx(p, 0.56, 1.05, 0.035, 0, -0.1, 0, k < 3 ? '#8ec08e' : '#f8f6ee'); to(p, 0.15, 0.03, 0, 0.42, 0.03, k < 3 ? '#3a7a4a' : '#c8c4b8', {}); }
      const sparks = [];
      for (let i = 0; i < 5; i++) sparks.push(sp(g, 0.085, -1.4 + i * 0.7, 1.8 + (i % 2) * 0.18, 0.3, '#ffe27a', { mat: glow('#ffe27a', 1.25), seg: 4 }));
      return { g, update(sec) { fan.rotation.z = Math.sin(sec * 1.8) * 0.1; fan.position.y = 0.9 + Math.sin(sec * 2.2) * 0.06; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3.3 + i * 1.4)))); } };
    },
  },
};
function starShape(g, r, y, col) {
  for (let k = 0; k < 4; k++) bx(g, r * 0.26, r * 2.1, 0.04, 0, y - r * 1.05, 0, col, { rz: k * PI / 4 });
}
