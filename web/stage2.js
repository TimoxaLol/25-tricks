// v2 story-stage acts, part 2 (episodes 10-18).
import { THREE, PI, sub, coin, makeArrow, flame, flicker, clothFlag, waveCloth, lines, sheet, bx, cy, cn, sp, to, M, glow } from './stagekit.js';
import { rng } from './wkit.js';

const R = rng(8817);
const j = (a = 0.5) => (R() - 0.5) * 2 * a;
function star(g, x, y, z, r, col, n = 5) {
  for (let k = 0; k < n; k++) bx(g, r * 0.26, r * 2, 0.05, x, y - r, z, col, { rz: k * PI / n });
}
function skullEmblem(g, x, y, z, s = 1, col = '#f2eee4') {
  const h = sub(g, x, y, z, s);
  sp(h, 0.32, 0, 0.36, 0, col, { sx: 1.05, seg: 10 });
  bx(h, 0.36, 0.22, 0.16, 0, 0, 0.02, col);
  sp(h, 0.085, -0.12, 0.38, 0.25, '#18181c', { seg: 7 }); sp(h, 0.085, 0.12, 0.38, 0.25, '#18181c', { seg: 7 });
  bx(h, 0.07, 0.09, 0.08, 0, 0.24, 0.3, '#18181c');
  for (let k = 0; k < 4; k++) bx(h, 0.05, 0.09, 0.06, -0.12 + k * 0.08, 0.09, 0.22, '#c8c0b0');
  return h;
}

export const ACTS2 = {
  // ---------- ep10 fake gold cities ----------
  e10_city: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0.1, 0.2, 1.1);
      const g1 = '#e8b84a', g2 = '#c9922e', g3 = '#f4d06a';
      // flat golden skyline (cardboard cut-out look) with wooden struts behind
      bx(c, 3.3, 0.18, 0.5, 0, 0, 0, '#b8862a');
      for (const [x, w, h, col] of [[-1.25, 0.55, 1.2, g2], [-0.7, 0.45, 1.65, g1], [-0.15, 0.62, 1.05, g3], [0.45, 0.5, 1.85, g1], [1.0, 0.45, 1.3, g2], [1.4, 0.34, 0.9, g3]]) {
        bx(c, w, h, 0.14, x, 0.18, 0.05, col);
        if (h > 1.4) cn(c, w * 0.62, 0.36, x, 0.18 + h, 0.05, g3, { seg: 4, ry: PI / 4 });
        else bx(c, w * 0.5, 0.12, 0.16, x, 0.18 + h, 0.05, g2);
        for (let k = 0; k < 3; k++) bx(c, 0.09, 0.13, 0.05, x - w * 0.28 + k * w * 0.28, 0.48 + k * 0.26, 0.13, '#5a3e1e');
      }
      for (const x of [-1.0, 0, 1.0]) bx(c, 0.1, 1.5, 0.1, x, 0, -0.28, '#8a6424', { rx: -0.55 });
      const sparks = [];
      for (let i = 0; i < 6; i++) sparks.push(sp(g, 0.085, -1.5 + i * 0.6, 1.9 + (i % 2) * 0.25, 0.35, '#fff2a8', { mat: glow('#fff2a8', 1.25), seg: 4 }));
      return { g, update(sec) { c.rotation.z = Math.sin(sec * 1.5) * 0.035; c.position.y = 0.1 + Math.sin(sec * 2.1) * 0.03; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.4)))); } };
    },
  },
  e10_stocks: {
    make() {
      const g = new THREE.Group();
      const items = [];
      for (let k = 0; k < 5; k++) {
        const s = sheet(g, -1.3 + k * 0.62, 0.7 + k * 0.26, 0.2 + k * 0.02, 0.62, 0.8, { seal: '#c9483a', rows: 3, col: k % 2 ? '#f8f0d8' : '#f0e6c8', rz: -0.06 + k * 0.03 });
        bx(s, 0.56, 0.1, 0.05, 0, -0.02, 0.03, k % 2 ? '#2f5a7a' : '#3a6a4a'); items.push(s);
      }
      // big green up arrow
      const a = sub(g, 1.15, 0.85, 0.3, 1.0); a.rotation.z = -0.55;
      cn(a, 0.26, 0.42, 0, 1.15, 0, '#4a9a5a', { seg: 4, ry: PI / 4 }); bx(a, 0.16, 0.85, 0.1, 0, 0.3, 0, '#4a9a5a');
      return { g, update(sec) { items.forEach((s, i) => { s.position.y = 0.86 + i * 0.26 + Math.sin(sec * 2 + i * 0.9) * 0.07; s.rotation.z = -0.06 + i * 0.03 + Math.sin(sec * 1.6 + i) * 0.04; }); a.position.y = 0.9 + Math.sin(sec * 2.4) * 0.1; } };
    },
  },
  e10_empty: {
    make() {
      const g = new THREE.Group();
      // empty plot: sign post on a little mound
      sp(g, 0.62, -0.7, 0.02, 0.1, '#c9a878', { sx: 1.5, sy: 0.35, seg: 10 });
      cy(g, 0.06, 0.08, 1.2, -0.7, 0.1, 0.1, '#8a6238', { seg: 6 });
      const sign = sub(g, -0.7, 1.35, 0.16, 1.0); sign.rotation.z = 0.05;
      bx(sign, 1.05, 0.56, 0.07, 0, -0.28, 0, '#f2e6c8'); bx(sign, 0.72, 0.1, 0.05, 0, 0.06, 0.05, '#c9483a'); bx(sign, 0.5, 0.07, 0.05, -0.1, -0.08, 0.05, '#6a6258');
      // tumbleweed rolling across
      const tw = sub(g, 0, 0.42, 0.3, 1);
      for (let k = 0; k < 4; k++) to(tw, 0.3, 0.035, 0, 0, 0, '#b89a6a', { rx: k * 0.8, ry: k * 0.5 });
      return { g, update(sec) { tw.position.x = -2.4 + ((sec * 1.25) % 5.0); tw.rotation.z = -sec * 3.2; tw.position.y = 0.42 + Math.abs(Math.sin(sec * 5)) * 0.05; sign.rotation.z = 0.05 + Math.sin(sec * 1.6) * 0.03; } };
    },
  },

  // ---------- ep11 empty gate & zither ----------
  e11_gate: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0, 0.2, 1.05);
      // stone base with open arch (two towers + lintel, dark opening behind)
      bx(c, 3.2, 1.25, 0.5, 0, 0, 0, '#b8a284'); bx(c, 3.4, 0.16, 0.6, 0, 1.25, 0, '#9a8468');
      bx(c, 1.35, 0.95, 0.2, 0, 0.08, 0.22, '#3a2c22'); cn(c, 0.68, 0.34, 0, 1.02, 0.22, '#3a2c22', { seg: 10 });
      bx(c, 0.14, 0.9, 0.1, -0.7, 0.1, 0.35, '#c9483a'); bx(c, 0.14, 0.9, 0.1, 0.7, 0.1, 0.35, '#c9483a');
      // roof with wide eaves (two tiers) + upturned corners
      bx(c, 3.6, 0.16, 0.9, 0, 1.42, 0, '#2e6a6a'); bx(c, 3.1, 0.16, 0.66, 0, 1.66, 0, '#3a7a7a'); bx(c, 2.4, 0.14, 0.5, 0, 1.9, 0, '#2e6a6a');
      for (const sx of [-1, 1]) { bx(c, 0.5, 0.12, 0.8, sx * 1.95, 1.46, 0, '#2e6a6a', { rz: sx * 0.45 }); cn(c, 0.1, 0.3, sx * 2.15, 1.6, 0.4, '#e6b84a', { seg: 4, rz: sx * -0.6 }); }
      for (const x of [-0.95, -0.35, 0.35, 0.95]) bx(c, 0.12, 0.42, 0.12, x, 1.3, 0.3, '#c9483a');
      // door panels swung open (animate slightly)
      const dl = sub(c, -0.66, 0.1, 0.32), dr = sub(c, 0.66, 0.1, 0.32);
      bx(dl, 0.6, 0.82, 0.08, 0, 0, 0, '#8a3a2a'); dl.rotation.y = -1.05; bx(dr, 0.6, 0.82, 0.08, 0, 0, 0, '#8a3a2a'); dr.rotation.y = 1.05;
      for (const h of [dl, dr]) { for (let k = 0; k < 6; k++) sp(h, 0.035, (k % 3 - 1) * 0.16, 0.2 + Math.floor(k / 3) * 0.36, 0.06, '#e6b84a', { seg: 5 }); }
      // little zither player silhouette on the wall (doodle dot head + robe)
      const p = sub(c, 0.35, 1.58, 0.34, 0.66); sp(p, 0.15, 0, 0.36, 0, '#f4f0e6', { seg: 9 }); bx(p, 0.34, 0.36, 0.2, 0, 0, 0, '#3a5a8a'); cy(p, 0.14, 0.17, 0.07, 0.3, 0.08, 0.1, '#c99a4a', { seg: 8, rx: PI / 2 });
      return { g, update(sec) { dl.rotation.y = -1.05 - Math.sin(sec * 1.8) * 0.14; dr.rotation.y = 1.05 + Math.sin(sec * 1.8) * 0.14; c.position.y = Math.sin(sec * 1.6) * 0.025; } };
    },
  },
  e11_zither: {
    make() {
      const g = new THREE.Group();
      const z = sub(g, 0, 0.25, 0.25, 1.2);
      bx(z, 2.3, 0.14, 0.6, 0, 0.55, 0, '#c9a26a'); for (const sx of [-0.95, 0.95]) bx(z, 0.14, 0.55, 0.5, sx, 0, 0, '#8a5a34');
      bx(z, 2.5, 0.13, 0.46, 0, 0.66, 0, '#4a3020'); bx(z, 2.3, 0.05, 0.08, 0, 0.75, 0.16, '#e6c25a');
      for (let k = 0; k < 7; k++) bx(z, 2.3, 0.022, 0.022, 0, 0.785, -0.14 + k * 0.048, '#f4ecd8');
      for (const sx of [-1, 1]) bx(z, 0.08, 0.06, 0.5, sx * 1.14, 0.78, 0, '#8a5a34');
      // glowing notes drifting up
      const notes = [];
      for (let i = 0; i < 6; i++) { const n = sub(g, -0.9 + i * 0.36, 1.2, 0.3); sp(n, 0.13, 0, 0, 0, '#ffe68a', { sx: 1.2, seg: 8, mat: glow('#ffe68a', 1.18) }); cy(n, 0.035, 0.035, 0.42, 0.13, 0.05, 0, '#ffe68a', { seg: 5, mat: glow('#ffe68a', 1.18) }); notes.push(n); }
      return { g, update(sec) { notes.forEach((n, i) => { const ph = (sec * 0.35 + i / 6) % 1; n.position.y = 1.15 + ph * 1.0; n.position.x = -0.9 + i * 0.36 + Math.sin(ph * 6 + i) * 0.14; n.rotation.z = Math.sin(ph * 7 + i) * 0.3; n.visible = ph < 0.93; }); z.position.y = 0.25 + Math.sin(sec * 2.2) * 0.025; } };
    },
  },
  e11_army: {
    make() {
      const g = new THREE.Group();
      const blocks = [];
      for (let r = 0; r < 2; r++) {
        const grp = sub(g, 0, 0.15 + r * 0.5, 0.1 + r * 0.15, 1 - r * 0.12);
        for (let c = 0; c < 7; c++) {
          const x = -1.45 + c * 0.48;
          sp(grp, 0.12, x, 0.6, 0, '#e0c8a4', { seg: 7 }); bx(grp, 0.26, 0.46, 0.16, x, 0.05, 0, r ? '#3a4a7a' : '#7a3a32');
          cy(grp, 0.02, 0.025, 0.95, x + 0.14, 0.1, 0, '#5a4632', { seg: 4 }); sp(grp, 0.06, x + 0.14, 1.06, 0, '#c8ccd0', { seg: 4 });
          if (c === 1 || c === 5) { bx(grp, 0.34, 0.24, 0.04, x - 0.06, 1.02, 0, r ? '#3a5a9a' : '#b8382c'); }
        }
        blocks.push(grp);
      }
      return { g, update(sec) { const k = (sec * 0.35) % 1.6; const back = Math.min(1, Math.max(0, (k - 0.6) / 0.5)); blocks.forEach((b, i) => { b.position.x = -0.3 - back * 0.9 + Math.sin(sec * 2 + i) * 0.05; b.visible = k < 1.5; }); } };
    },
  },

  // ---------- ep12 inflatable tanks ----------
  e12_tank: {
    make() {
      const g = new THREE.Group();
      const t = sub(g, -0.15, 0.05, 0.2, 1.15);
      const gr = '#7a8a5a', gr2 = '#6a7a4e', dk = '#3a4230';
      sp(t, 0.52, 0, 0.62, 0, gr, { sx: 1.7, sy: 0.82, sz: 0.82, seg: 12 });
      sp(t, 0.34, 0.1, 1.02, 0, gr2, { sx: 1.15, sy: 0.7, seg: 11 });
      cy(t, 0.085, 0.095, 1.1, 0.48, 1.06, 0, dk, { seg: 8, rz: -PI / 2 + 0.08 });
      cy(t, 0.11, 0.11, 0.14, 1.05, 1.1, 0, '#2e3628', { seg: 8, rz: -PI / 2 + 0.08 });
      for (const sx of [-0.62, 0, 0.62]) cy(t, 0.36, 0.36, 0.22, sx, 0.36, 0.3, '#4a5238', { seg: 12, rx: PI / 2 }); for (const sx of [-0.62, 0, 0.62]) cy(t, 0.36, 0.36, 0.22, sx, 0.36, -0.3, '#4a5238', { seg: 12, rx: PI / 2 });
      // rubber seams & patch
      for (let k = 0; k < 3; k++) to(t, 0.47 - k * 0.02, 0.028, -0.35 + k * 0.32, 0.62, 0, '#5a6a44', { ry: PI / 2, rx: 0.0 });
      bx(t, 0.34, 0.26, 0.04, -0.5, 0.58, 0.5, '#98a87a'); bx(t, 0.28, 0.2, 0.05, -0.5, 0.61, 0.52, '#8a9a6c');
      // air hose to pump
      for (let k = 0; k < 5; k++) cy(t, 0.045, 0.045, 0.34, -1.05 - k * 0.26, 0.2 + k * 0.03, 0.3, '#c85a3a', { seg: 6, rz: PI / 2 + 0.1 });
      bx(t, 0.5, 0.34, 0.3, -2.34, 0.08, 0.3, '#c85a3a'); cy(t, 0.04, 0.04, 0.7, -2.2, 0.42, 0.3, '#9a9aa2', { seg: 6 }); bx(t, 0.5, 0.06, 0.06, -1.9, 1.06, 0.3, '#5a5e66');
      const sparks = [];
      for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.075, -0.6 + i * 0.55, 1.95, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { const k = 1 + Math.sin(sec * 1.9) * 0.07; t.scale.set(1.15 * (1 - (k - 1) * 0.4), 1.15 * k, 1.15); t.rotation.z = Math.sin(sec * 1.4) * 0.03; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.4)))); } };
    },
  },
  e12_radio: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.4, 0, 0.2, 1.1);
      for (let k = 0; k < 3; k++) { const a = k * 2.094; cy(m, 0.04, 0.05, 1.0, Math.cos(a) * 0.36, 0, Math.sin(a) * 0.2, '#5a5e66', { seg: 5, rz: Math.cos(a) * 0.3, rx: Math.sin(a) * 0.2 }); }
      for (const sx of [-1, 1]) bx(m, 0.06, 1.75, 0.06, sx * 0.24, 0.9, 0, '#8a929c', { rz: sx * 0.1 });
      for (let k = 0; k < 6; k++) { const w = 0.44 - k * 0.045; bx(m, w, 0.05, 0.05, 0, 1.0 + k * 0.3, 0, '#6a727c'); bx(m, 0.05, 0.36, 0.05, -w / 2, 1.02 + k * 0.3, 0, '#6a727c', { rz: 0.6 }); bx(m, 0.05, 0.36, 0.05, w / 2, 1.02 + k * 0.3, 0, '#6a727c', { rz: -0.6 }); }
      cy(m, 0.035, 0.04, 0.5, 0, 2.7, 0, '#5a5e66', { seg: 5 }); sp(m, 0.09, 0, 3.24, 0, '#ff5a3a', { mat: glow('#ff5a3a', 1.15), seg: 7 });
      cy(m, 0.28, 0.08, 0.2, -0.5, 1.7, 0, '#b8bcc2', { seg: 10, rz: 1.0 }); cy(m, 0.03, 0.03, 0.26, -0.5, 1.7, 0, '#5a5e66', { seg: 5 });
      // expanding broadcast arcs
      const rings = [];
      for (let i = 0; i < 4; i++) { const r = to(g, 0.3, 0.035, 0.35, 2.65, 0.25, '#ffe27a', { arc: PI * 0.8, rz: -PI * 0.4, ry: 0 }); r.material = glow('#ffe27a', 1.15); rings.push(r); }
      return { g, update(sec) { rings.forEach((r, i) => { const ph = (sec * 0.7 + i / 4) % 1; const s = 0.5 + ph * 2.6; r.scale.set(s, s, 1); r.position.x = 0.35 + ph * 0.2; r.material.opacity = 1; r.visible = ph < 0.92; r.scale.y = s; }); m.rotation.z = Math.sin(sec * 1.2) * 0.015; } };
    },
  },
  e12_soldiers: {
    make() {
      const g = new THREE.Group();
      const figs = [];
      for (let i = 0; i < 3; i++) {
        const f = sub(g, -1.2 + i * 1.15, 0.1, 0.2 + i * 0.1, 1.05);
        sp(f, 0.36, 0, 0.5, 0, '#8a9a68', { sx: 0.9, sy: 1.25, sz: 0.6, seg: 10 }); sp(f, 0.24, 0, 1.18, 0, '#e6d0ac', { sx: 0.95, seg: 10 });
        sp(f, 0.3, 0, 1.32, 0, '#7a8a5a', { sx: 1.1, sy: 0.45, sz: 0.95, seg: 10 });
        cy(f, 0.035, 0.04, 1.05, 0.32, 0.18, 0.1, '#6a5238', { seg: 5, rz: -0.12 });
        bx(f, 0.16, 0.24, 0.16, 0, 0.02, 0.13, '#5a5e44'); bx(f, 0.16, 0.24, 0.16, 0, 0.02, -0.13, '#5a5e44');
        figs.push(f);
      }
      return { g, update(sec) { figs.forEach((f, i) => { f.rotation.z = Math.sin(sec * 2.2 + i * 0.9) * 0.09; f.position.y = 0.1 + Math.abs(Math.sin(sec * 2.2 + i * 0.9)) * 0.06; }); } };
    },
  },

  // ---------- ep13 Piltdown skull ----------
  e13_skull: {
    make() {
      const g = new THREE.Group();
      const h = sub(g, -0.3, 0.05, 0.2, 1.15);
      sp(h, 0.58, 0, 0.88, 0, '#efe6d2', { sx: 1.08, sy: 0.96, seg: 12 });
      bx(h, 0.62, 0.38, 0.5, 0, 0.32, 0.08, '#e6dcc6');
      for (const sx of [-1, 1]) { sp(h, 0.17, sx * 0.23, 0.82, 0.44, '#2a241e', { sx: 0.95, sy: 1.05, seg: 9 }); }
      cn(h, 0.09, 0.22, 0, 0.58, 0.5, '#3a3028', { seg: 5, rz: PI });
      // jaw (hinged, opens a bit)
      const jaw = sub(h, 0, 0.32, 0.05); jaw.rotation.x = 0.0;
      bx(jaw, 0.56, 0.22, 0.44, 0, -0.26, 0.1, '#e0d4ba');
      for (let k = 0; k < 6; k++) { bx(jaw, 0.07, 0.12, 0.06, -0.2 + k * 0.08, -0.08, 0.32, '#f8f4e4'); }
      for (let k = 0; k < 6; k++) { bx(h, 0.07, 0.1, 0.06, -0.2 + k * 0.08, 0.3, 0.34, '#f8f4e4'); }
      // magnifying glass hovering
      const mg = sub(g, 1.05, 1.25, 0.35, 1.15);
      to(mg, 0.36, 0.05, 0, 0, 0, '#c9a24a', {}); sp(mg, 0.3, 0, 0, 0, '#cfe8f4', { sz: 0.12, seg: 12 });
      cy(mg, 0.05, 0.06, 0.6, 0.34, -0.9, 0, '#8a5a34', { seg: 7, rz: -0.7 });
      const sparks = [];
      for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.075, -1.4 + i * 0.9, 1.95, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { jaw.rotation.x = 0.08 + Math.max(0, Math.sin(sec * 2.2)) * 0.16; mg.position.x = 1.0 + Math.sin(sec * 1.6) * 0.22; mg.position.y = 1.2 + Math.sin(sec * 2.3) * 0.08; mg.rotation.z = Math.sin(sec * 1.6) * 0.12; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.3)))); } };
    },
  },
  e13_flasks: {
    make() {
      const g = new THREE.Group();
      // conical flask
      const a = sub(g, -0.95, 0.1, 0.2, 1.2);
      cn(a, 0.48, 0.9, 0, 0.08, 0, '#d4e8f0', { seg: 10 }); cn(a, 0.38, 0.4, 0, 0.12, 0, '#4a9ad8', { seg: 10 }); cy(a, 0.14, 0.16, 0.34, 0, 0.95, 0, '#d4e8f0', { seg: 9 }); cy(a, 0.17, 0.17, 0.07, 0, 1.26, 0, '#e6f2f6', { seg: 9 });
      // round flask
      const b = sub(g, 0.1, 0.1, 0.2, 1.2);
      sp(b, 0.42, 0, 0.44, 0, '#d4e8f0', { seg: 12 }); sp(b, 0.34, 0, 0.36, 0.12, '#5ab86a', { sz: 0.55, seg: 10 }); cy(b, 0.12, 0.14, 0.46, 0, 0.82, 0, '#d4e8f0', { seg: 9 }); cy(b, 0.15, 0.15, 0.06, 0, 1.25, 0, '#e6f2f6', { seg: 9 });
      // test tube
      const c = sub(g, 1.0, 0.15, 0.2, 1.2); cy(c, 0.14, 0.14, 1.05, 0, 0, 0, '#d4e8f0', { seg: 9 }); cy(c, 0.125, 0.125, 0.72, 0, 0.02, 0, '#e8b84a', { seg: 9 }); cy(c, 0.16, 0.16, 0.06, 0, 1.02, 0, '#c9d4da', { seg: 9 });
      bx(g, 0.26, 0.3, 0.3, 1.0, 0.02, 0.2, '#6a4a2c'); cy(g, 0.03, 0.03, 0.7, 1.0, 0.3, 0.2, '#6a4a2c', { seg: 5 });
      // bubbles
      const bub = [];
      for (let i = 0; i < 8; i++) { const bb = sp(g, 0.07 + (i % 3) * 0.02, 0, 0.5, 0.3, i % 2 ? '#e8f6ff' : '#fff2b0', { mat: glow(i % 2 ? '#e8f6ff' : '#fff2b0', 1.12), seg: 6 }); bb.userData = { x: [-0.95, 0.1, 1.0][i % 3], ph: (i * 0.37) % 1 }; bub.push(bb); }
      // dropper above
      const dr = sub(g, 0.1, 1.85, 0.25, 1.0); sp(dr, 0.14, 0, 0.3, 0, '#c9483a', { seg: 9 }); cn(dr, 0.07, 0.3, 0, 1.15, 0, '#8a9aa2', { seg: 6, rz: PI });
      return { g, update(sec) { bub.forEach((b, i) => { const ph = (sec * 0.6 + b.userData.ph) % 1; b.position.x = b.userData.x + Math.sin(i * 2 + ph * 5) * 0.1; b.position.y = 0.32 + ph * 0.85; b.visible = ph < 0.9; b.scale.setScalar(0.7 + ph * 0.5); }); dr.position.y = 1.82 + Math.sin(sec * 2.5) * 0.06; } };
    },
  },

  // ---------- ep14 pirate flags ----------
  e14_trade: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.9, 0, 0.15, 1.0); cy(m, 0.07, 0.09, 2.4, 0, 0.1, 0, '#6a4a2a', { seg: 7 }); sp(m, 0.11, 0, 2.52, 0, '#e6b84a', { seg: 8 });
      const fl = clothFlag(g, -0.9, 2.42, 0.15, 2.3, 1.4, (i, n) => i % 3 === 0 ? '#f4ecd8' : (i % 3 === 1 ? '#3a6aa8' : '#f4ecd8'), { taper: 0.25 });
      // trade emblem: cargo crates & coin on the flag
      const em = sub(g, 0.1, 1.65, 0.24, 1.0); bx(em, 0.52, 0.5, 0.06, 0, 0, 0, '#c9483a'); bx(em, 0.52, 0.16, 0.07, 0, 0.17, 0.03, '#e6c25a'); coin(em, 0, 0.62, 0.05, 0.2, '#e6c25a', { t: 0.05 });
      // cargo at base
      bx(g, 0.6, 0.5, 0.5, 0.9, 0.05, 0.25, '#a8763e'); bx(g, 0.66, 0.08, 0.56, 0.9, 0.32, 0.25, '#e6c25a'); bx(g, 0.44, 0.4, 0.4, 1.45, 0.05, 0.28, '#8a5a32', { ry: 0.3 });
      return { g, update(sec) { waveCloth(fl, sec, 4.0, 0.18); m.rotation.z = Math.sin(sec * 1.2) * 0.02; } };
    },
  },
  e14_black: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, -0.9, 0, 0.15, 1.0); cy(m, 0.07, 0.09, 2.4, 0, 0.1, 0, '#4a3626', { seg: 7 }); sp(m, 0.11, 0, 2.52, 0, '#c9483a', { seg: 8 });
      const fl = clothFlag(g, -0.9, 2.42, 0.15, 2.3, 1.45, '#1c1c22', { taper: 0.3 });
      const skull = skullEmblem(g, 0.15, 1.35, 0.26, 0.95, '#f2eee4');
      // crossbones
      for (const s of [-1, 1]) bx(g, 0.12, 0.95, 0.05, 0.15, 1.28, 0.2, '#f2eee4', { rz: s * 0.85 });
      return { g, update(sec) { waveCloth(fl, sec, 4.4, 0.2); const k = (sec * 0.9) % 1; const rise = Math.min(1, k * 3.5); fl.g.position.y = 0.6 + rise * 1.82; skull.position.y = 0.6 + rise * 1.82 - 1.35 + 1.35; skull.position.y = (0.6 + rise * 1.82) - 0.86; skull.position.x = 0.15; } };
    },
  },
  e14_pizza: {
    make() {
      const g = new THREE.Group();
      const box = sub(g, -0.35, 0.1, 0.2, 1.3);
      bx(box, 1.5, 0.5, 0.8, 0, 0, 0, '#c9964a'); bx(box, 1.56, 0.08, 1.2, 0, 0.48, -0.6, '#b8843e', { rx: -1.0 });
      // pizza in box
      sp(box, 0.54, 0, 0.5, 0.06, '#e8b84a', { sy: 0.16, seg: 14 }); sp(box, 0.46, 0, 0.54, 0.06, '#d84a3a', { sy: 0.12, seg: 14 });
      for (let k = 0; k < 7; k++) { const a = k * 0.9; sp(box, 0.09, Math.cos(a) * 0.32, 0.6, 0.06 + Math.sin(a) * 0.28, '#a8322a', { sy: 0.5, seg: 7 }); }
      // burglar mask leaning beside
      const mk = sub(g, 0.85, 0.7, 0.28, 1.2); sp(mk, 0.32, 0, 0.2, 0, '#22242c', { sx: 1.5, sy: 0.75, sz: 0.25, seg: 10 });
      sp(mk, 0.1, -0.26, 0.24, 0.08, '#f4ecd8', { seg: 7 }); sp(mk, 0.1, 0.26, 0.24, 0.08, '#f4ecd8', { seg: 7 });
      return { g, update(sec) { box.rotation.z = Math.sin(sec * 1.7) * 0.05; mk.rotation.z = 0.2 + Math.sin(sec * 2.2 + 1) * 0.1; } };
    },
  },

  // ---------- ep15 bread of the besieged ----------
  e15_bread: {
    make() {
      const g = new THREE.Group();
      // battlement wall across the bottom
      bx(g, 3.8, 0.42, 0.4, 0, -0.42, 0, '#a89a86');
      for (let k = 0; k < 7; k++) bx(g, 0.34, 0.24, 0.42, -1.65 + k * 0.55, 0, -0.0, '#b8aa96');
      const loaves = [];
      for (let i = 0; i < 5; i++) {
        const l = sub(g, 0, 0, 0.2, 1.05);
        sp(l, 0.26, 0, 0, 0, '#dca452', { sx: 1.55, sy: 0.82, sz: 0.9, seg: 10 });
        for (let k = -1; k <= 1; k++) bx(l, 0.07, 0.03, 0.3, k * 0.16, 0.19, 0, '#a86a2a', { rz: 0.5 });
        l.userData.ph = i / 5; loaves.push(l);
      }
      return { g, update(sec) { loaves.forEach((l, i) => { const ph = (sec * 0.42 + l.userData.ph) % 1; l.position.x = -1.9 + ph * 4.0; l.position.y = 0.35 + Math.sin(ph * PI) * 1.15; l.rotation.z = (ph - 0.5) * 2.2 + Math.sin(sec * 3 + i) * 0.2; l.visible = ph < 0.97; }); } };
    },
  },
  e15_basket: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, -0.15, 0.05, 0.2, 1.2);
      cy(b, 0.95, 0.72, 0.62, 0, 0, 0, '#b88a4a', { seg: 12 });
      for (let k = 0; k < 4; k++) to(b, 0.9 - k * 0.05, 0.035, 0, 0.1 + k * 0.14, 0, '#8e6836', { rx: PI / 2 });
      to(b, 0.85, 0.06, 0, 0.58, 0, '#8e6836', { arc: PI });
      for (let k = 0; k < 5; k++) { const l = sp(b, 0.3, -0.66 + k * 0.32, 0.78 + (k % 2) * 0.1, 0.06 + (k % 2) * 0.18, k % 2 ? '#e0aa58' : '#d0963e', { sx: 1.45, sy: 0.8, seg: 10 }); if (k % 2) l.rotation.z = 0.25; }
      return { g, update(sec) { b.position.y = 0.05 + Math.sin(sec * 2) * 0.04; b.rotation.z = Math.sin(sec * 1.3) * 0.03; } };
    },
  },
  e15_empty: {
    make() {
      const g = new THREE.Group();
      const c = sub(g, 0, 0.05, 0.2, 1.2);
      bx(c, 2.0, 0.2, 0.9, 0, 0, 0, '#8a6238'); for (const sx of [-0.9, 0.9]) bx(c, 0.14, 0.82, 0.9, sx, 0.2, 0, '#7a5630'); for (const dz of [-0.38, 0.38]) bx(c, 2.0, 0.62, 0.1, 0, 0.2, dz, '#9a7040');
      for (let k = 0; k < 9; k++) sp(c, 0.045, -0.7 + (k * 0.31) % 1.5, 0.26, 0.16 + (k % 3) * 0.16, '#e0b06a', { seg: 5 });
      // one tiny lonely loaf
      const l = sp(g, 0.24, -0.55, 0.9, 0.4, '#dca452', { sx: 1.5, sy: 0.8, seg: 9 });
      const ring = to(g, 0.36, 0.04, -0.55, 0.9, 0.57, '#ffe27a', {}); ring.material = glow('#ffe27a', 1.2);
      return { g, update(sec) { c.rotation.z = Math.sin(sec * 1.2) * 0.025; ring.scale.setScalar(1 + Math.sin(sec * 3.5) * 0.1); l.position.y = 0.9 + Math.sin(sec * 2) * 0.04; } };
    },
  },

  // ---------- ep16 Scythian gifts ----------
  e16_gifts: {
    make() {
      const g = new THREE.Group();
      const tray = sub(g, 0, 0.05, 0.2, 1.15);
      bx(tray, 3.6, 0.14, 0.9, 0, 0, 0, '#b8862e'); bx(tray, 3.7, 0.08, 1.0, 0, 0.14, 0, '#e0b04a');
      const mouse = sub(tray, -1.35, 0.22, 0.1, 0.95);
      sp(mouse, 0.34, 0, 0.32, 0, '#9a9aa2', { sx: 1.25, sy: 0.85, seg: 10 }); sp(mouse, 0.24, 0.36, 0.44, 0.06, '#a8a8b0', { sx: 0.95, seg: 9 });
      for (const sx of [-1, 1]) { sp(mouse, 0.15, 0.3 + sx * 0.2, 0.68, 0, '#c8a8a8', { seg: 8 }); }
      sp(mouse, 0.055, 0.46, 0.5, 0.26, '#1e1e22', { seg: 6 }); sp(mouse, 0.03, 0.6, 0.38, 0.24, '#e8a0a0', { seg: 5 });
      to(mouse, 0.2, 0.03, -0.4, 0.28, 0.1, '#d8a8a8', { arc: PI * 1.3, rz: 0.5 });
      const bird = sub(tray, -0.45, 0.24, 0.1, 0.95);
      sp(bird, 0.3, 0, 0.4, 0, '#4a8ac8', { sx: 1.25, sy: 0.95, seg: 10 }); sp(bird, 0.2, 0.3, 0.62, 0.04, '#5a9ad8', { seg: 9 });
      cn(bird, 0.08, 0.26, 0.56, 0.62, 0.04, '#f2a03a', { seg: 5, rz: -PI / 2 }); sp(bird, 0.045, 0.38, 0.7, 0.18, '#1e1e22', { seg: 5 });
      const wing = sub(bird, -0.05, 0.5, -0.05); sp(wing, 0.22, 0, 0, 0, '#3a7ab8', { sx: 1.3, sy: 0.5, sz: 0.4, seg: 9 }); wing.rotation.z = 0.3;
      bx(bird, 0.5, 0.08, 0.08, -0.4, 0.34, 0, '#3a7ab8', { rz: -0.3 }); bx(bird, 0.3, 0.07, 0.07, -0.62, 0.28, 0, '#3a7ab8', { rz: 0.5 });
      for (const sx of [-0.1, 0.12]) cy(bird, 0.02, 0.025, 0.2, sx, 0.2, 0.05, '#f2a03a', { seg: 4 });
      const frog = sub(tray, 0.5, 0.22, 0.1, 0.95);
      sp(frog, 0.38, 0, 0.28, 0, '#5aa85a', { sx: 1.25, sy: 0.72, seg: 11 }); sp(frog, 0.26, 0.18, 0.46, 0.08, '#6ab86a', { sx: 1.1, sy: 0.8, seg: 10 });
      for (const sx of [-1, 1]) { sp(frog, 0.13, 0.18 + sx * 0.16, 0.66, 0.12, '#6ab86a', { seg: 8 }); sp(frog, 0.075, 0.18 + sx * 0.16, 0.68, 0.24, '#fffbe8', { seg: 7 }); sp(frog, 0.04, 0.18 + sx * 0.16, 0.68, 0.3, '#1e1e22', { seg: 6 }); }
      bx(frog, 0.36, 0.035, 0.06, 0.18, 0.3, 0.24, '#3a7a3a');
      const quiver = sub(tray, 1.35, 0.24, 0.1, 0.95);
      bx(quiver, 0.46, 0.5, 0.3, 0, 0, 0, '#8a4a2a'); bx(quiver, 0.5, 0.09, 0.34, 0, 0.46, 0, '#e0b04a');
      for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.12; bx(quiver, 0.04, 1.0, 0.04, (k - 2) * 0.08, 0.3, 0, '#b88a56', { rz: -a }); bx(quiver, 0.14, 0.22, 0.035, (k - 2) * 0.08 - Math.sin(a) * 1.0, 1.3, 0, '#c9483a', { rz: -a }); }
      return { g, update(sec) {
        tray.position.y = 0.05 + Math.sin(sec * 1.8) * 0.03;
        wing.rotation.z = 0.3 + Math.sin(sec * 7) * 0.4; bird.position.y = 0.24 + Math.abs(Math.sin(sec * 3.2)) * 0.1;
        mouse.position.x = -1.35 + Math.sin(sec * 1.7) * 0.12; frog.position.y = 0.22 + Math.abs(Math.sin(sec * 2.6 + 1)) * 0.08; frog.scale.set(0.95, 0.95 + Math.sin(sec * 5) * 0.05, 0.95);
        quiver.rotation.z = Math.sin(sec * 1.9) * 0.06;
      } };
    },
  },
  e16_mouse: {
    make() {
      const g = new THREE.Group();
      const m = sub(g, 0, 0.15, 0.2, 1.7);
      sp(m, 0.34, 0, 0.32, 0, '#9a9aa2', { sx: 1.25, sy: 0.85, seg: 10 }); sp(m, 0.24, 0.36, 0.44, 0.06, '#a8a8b0', { sx: 0.95, seg: 9 });
      for (const sx of [-1, 1]) sp(m, 0.16, 0.3 + sx * 0.2, 0.7, 0, '#c8a8a8', { seg: 8 });
      sp(m, 0.06, 0.48, 0.52, 0.26, '#1e1e22', { seg: 6 }); sp(m, 0.04, 0.62, 0.4, 0.24, '#e8a0a0', { seg: 5 });
      const tail = to(m, 0.22, 0.035, -0.42, 0.28, 0.1, '#d8a8a8', { arc: PI * 1.3, rz: 0.5 });
      return { g, update(sec) { m.position.y = 0.15 + Math.abs(Math.sin(sec * 2.4)) * 0.06; tail.rotation.z = Math.sin(sec * 4) * 0.2; } };
    },
  },
  e16_bird: {
    make() {
      const g = new THREE.Group();
      const b = sub(g, 0, 0.1, 0.2, 1.7);
      sp(b, 0.3, 0, 0.4, 0, '#4a8ac8', { sx: 1.25, sy: 0.95, seg: 10 }); sp(b, 0.2, 0.32, 0.64, 0.04, '#5a9ad8', { seg: 9 });
      cn(b, 0.085, 0.28, 0.58, 0.64, 0.04, '#f2a03a', { seg: 5, rz: -PI / 2 }); sp(b, 0.05, 0.4, 0.72, 0.18, '#1e1e22', { seg: 5 });
      const wing = sub(b, -0.05, 0.5, -0.05); sp(wing, 0.22, 0, 0, 0, '#3a7ab8', { sx: 1.3, sy: 0.5, sz: 0.4, seg: 9 }); wing.rotation.z = 0.3;
      bx(b, 0.5, 0.08, 0.08, -0.42, 0.34, 0, '#3a7ab8', { rz: -0.3 });
      for (const sx of [-0.1, 0.12]) cy(b, 0.02, 0.025, 0.2, sx, 0.2, 0.05, '#f2a03a', { seg: 4 });
      return { g, update(sec) { wing.rotation.z = 0.3 + Math.sin(sec * 7) * 0.45; b.position.y = 0.1 + Math.abs(Math.sin(sec * 3.2)) * 0.14; } };
    },
  },
  e16_frog: {
    make() {
      const g = new THREE.Group();
      const f = sub(g, 0, 0.05, 0.2, 1.7);
      sp(f, 0.38, 0, 0.28, 0, '#5aa85a', { sx: 1.25, sy: 0.72, seg: 11 }); sp(f, 0.26, 0.18, 0.46, 0.08, '#6ab86a', { sx: 1.1, sy: 0.8, seg: 10 });
      for (const sx of [-1, 1]) { sp(f, 0.13, 0.18 + sx * 0.16, 0.66, 0.12, '#6ab86a', { seg: 8 }); sp(f, 0.075, 0.18 + sx * 0.16, 0.68, 0.24, '#fffbe8', { seg: 7 }); sp(f, 0.04, 0.18 + sx * 0.16, 0.68, 0.3, '#1e1e22', { seg: 6 }); }
      bx(f, 0.36, 0.035, 0.06, 0.18, 0.3, 0.24, '#3a7a3a');
      return { g, update(sec) { const k = Math.sin(sec * 5); f.scale.set(1.7, 1.7 + k * 0.08, 1.7); f.position.y = 0.05 + Math.abs(Math.sin(sec * 2.6)) * 0.08; } };
    },
  },
  e16_arrows: {
    make() {
      const g = new THREE.Group();
      const arrows = [];
      for (let k = 0; k < 5; k++) { const h = sub(g, -1.0 + k * 0.5, 0.3, 0.2 + (k % 2) * 0.08); const a = makeArrow(1.7); h.add(a); h.rotation.z = (k - 2) * 0.14; arrows.push(h); }
      return { g, update(sec) { arrows.forEach((h, i) => { h.rotation.z = (i - 2) * 0.14 + Math.sin(sec * 2.2 + i * 0.8) * 0.06; h.position.y = 0.3 + Math.sin(sec * 2.8 + i * 0.7) * 0.06; }); } };
    },
  },

  // ---------- ep17 tattooed message ----------
  e17_head: {
    make() {
      const g = new THREE.Group();
      const h = sub(g, -0.35, 0.0, 0.2, 1.25);
      // neck + shoulders
      bx(h, 0.56, 0.5, 0.44, 0, -0.25, -0.05, '#e8c9a4'); bx(h, 1.25, 0.36, 0.5, 0, -0.6, -0.05, '#8a6a4a');
      sp(h, 0.72, 0, 1.0, 0, '#efd2ae', { sx: 0.95, sy: 1.08, seg: 14 });
      sp(h, 0.16, -0.72, 0.96, 0, '#e6c49c', { sx: 0.6, sy: 1.1, seg: 8 }); sp(h, 0.09, -0.74, 0.96, 0.05, '#c9a47c', { sx: 0.5, seg: 7 });
      sp(h, 0.11, -0.42, 1.12, 0.6, '#2a2420', { seg: 7 }); bx(h, 0.4, 0.11, 0.1, -0.36, 0.78, 0.6, '#2a2420', { rz: -0.12 }); bx(h, 0.14, 0.035, 0.06, -0.28, 0.58, 0.62, '#a8574a', { rz: -0.08 });
      // tattoo letters on the scalp
      const marks = sub(h, 0.1, 1.72, 0.58, 1.0);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { if ((r === 0 || r === 3) && (c < 1 || c > 4)) continue; bx(marks, 0.075, 0.16, 0.04, -0.55 + c * 0.2 + (c % 2) * 0.06, 0.48 - r * 0.24, 0, '#3a4a6a', { rz: (c % 2) * 0.2 - 0.1 }); }
      marks.rotation.x = -0.35; marks.position.set(0.12, 1.62, 0.5);
      // hair cap that grows and is shaved
      const hair = sub(h, 0.12, 1.7, 0.42, 1.0);
      sp(hair, 0.5, 0, 0.2, 0, '#4a3424', { sx: 1.05, sy: 0.55, sz: 0.7, seg: 11 });
      for (let k = 0; k < 5; k++) sp(hair, 0.16, -0.42 + k * 0.21, 0.06, 0.18, '#5a4030', { sx: 0.8, sy: 0.6, seg: 7 });
      // razor
      const rz = sub(g, 1.25, 1.55, 0.35, 1.4); rz.rotation.z = -0.35;
      bx(rz, 1.0, 0.1, 0.07, 0.5, 0, 0, '#8a5a34'); bx(rz, 0.62, 0.34, 0.05, -0.3, -0.12, 0, '#d8dce2'); bx(rz, 0.64, 0.08, 0.07, -0.3, -0.3, 0, '#b8bcc4');
      // falling hair tufts
      const tufts = [];
      for (let i = 0; i < 6; i++) { const t = sp(g, 0.07, 0.4, 0.8, 0.3, '#5a4030', { sy: 0.5, sx: 1.4, seg: 5 }); tufts.push(t); }
      return { g, update(sec) {
        const cyc = (sec * 0.28) % 1; // 0..0.5 hair grows, 0.5..1 shaved down
        const k = cyc < 0.45 ? cyc / 0.45 : Math.max(0, 1 - (cyc - 0.45) / 0.3);
        hair.scale.set(1, 0.15 + k * 0.95, 1); hair.position.y = 1.66 + k * 0.08;
        rz.position.x = 1.2 + Math.sin(sec * 2.8) * 0.16; rz.position.y = 1.55 + Math.sin(sec * 3.6) * 0.12; rz.rotation.z = -0.35 + Math.sin(sec * 2.8) * 0.16;
        tufts.forEach((t, i) => { const ph = (sec * 0.55 + i / 6) % 1; t.position.x = 0.35 + Math.sin(i * 2.1) * 0.35 + (ph - 0.5) * 0.3; t.position.y = 2.0 - ph * 1.3; t.visible = cyc > 0.5 && ph < 0.9; t.rotation.z = ph * 5 + i; });
      } };
    },
  },
  e17_message: {
    make() {
      const g = new THREE.Group();
      const s = sheet(g, -0.1, 1.85, 0.2, 1.5, 1.7, { seal: '#c9483a', rows: 5, ribbon: '#2f5a8a', rz: -0.05 });
      // little ship crossing the sea strip below
      const w = sub(g, 0, 0.25, 0.2, 1.0); bx(w, 3.4, 0.34, 0.5, 0, 0, 0, '#2e6a9a'); for (let k = 0; k < 3; k++) bx(w, 3.4, 0.05, 0.52, 0, 0.08 + k * 0.1, 0, '#4a8ab8');
      const sh = sub(g, 1.1, 0.4, 0.25, 0.8); bx(sh, 1.3, 0.34, 0.4, 0, 0, 0, '#6a4226'); bx(sh, 0.9, 0.2, 0.34, -0.5, 0.32, 0, '#8a5a32'); cy(sh, 0.045, 0.05, 1.5, 0.1, 0.32, 0, '#5a3a20', { seg: 5 }); bx(sh, 0.85, 0.62, 0.05, 0.5, 0.82, 0, '#f4ecd8');
      return { g, update(sec) { s.rotation.z = -0.05 + Math.sin(sec * 1.6) * 0.04; s.position.y = 1.85 + Math.sin(sec * 2.1) * 0.04; sh.position.x = 1.0 + Math.sin(sec * 1.2) * 0.3; sh.rotation.z = Math.sin(sec * 2.2) * 0.05; } };
    },
  },

  // ---------- ep18 Caesar and the pirates ----------
  e18_talents: {
    make() {
      const g = new THREE.Group();
      const bag = (x, s, col = '#c9a26a') => { const b = sub(g, x, 0.05, 0.2, s); sp(b, 0.5, 0, 0.46, 0, col, { sx: 1.05, sy: 1.0, seg: 11 }); cy(b, 0.16, 0.24, 0.26, 0, 0.86, 0, col, { seg: 9, mul: 0.9 }); bx(b, 0.34, 0.08, 0.12, 0, 1.08, 0, '#8a6a3a'); sp(b, 0.24, 0, 0.5, 0.46, '#f2c84a', { seg: 8 }); return b; };
      bag(-1.05, 1.05, '#c9a26a'); bag(1.0, 1.0, '#bd9660'); bag(0.05, 1.18, '#d4ae76');
      // spilled coins
      const coins = [];
      for (let i = 0; i < 7; i++) { const c = coin(g, -0.5 + i * 0.17, 0.22, 0.5 + (i % 2) * 0.08, 0.16, '#ffd65a'); coins.push(c); }
      // rising gold stream
      const up = [];
      for (let i = 0; i < 6; i++) up.push(sp(g, 0.075, 0.05, 1.5, 0.35, '#ffe27a', { mat: glow('#ffe27a', 1.2), seg: 6 }));
      return { g, update(sec) { coins.forEach((c, i) => { c.position.y = 0.3 + Math.abs(Math.sin(sec * 2.4 + i * 0.6)) * 0.18; }); up.forEach((m, i) => { const ph = (sec * 0.55 + i / 6) % 1; m.position.y = 1.45 + ph * 0.75; m.position.x = 0.05 + Math.sin(i * 1.7 + sec * 2) * 0.25; m.visible = ph < 0.92; m.scale.setScalar(1 - ph * 0.4); }); } };
    },
  },
  e18_laurel: {
    make() {
      const g = new THREE.Group();
      const l = sub(g, -0.45, 0.25, 0.2, 1.35);
      for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const a = -PI / 2 + s * (0.25 + k * 0.3); const lx = Math.cos(a) * 0.66, ly = 0.8 + Math.sin(a) * 0.76; sp(l, 0.16, lx, ly, 0, k % 2 ? '#e8c04a' : '#d4a83a', { sx: 1.5, sy: 0.62, ry: 0, rz: a + s * 0.9, seg: 7 }); }
      sp(l, 0.14, 0, 0.12, 0, '#c9483a', { seg: 8 }); bx(l, 0.08, 0.24, 0.08, 0, 0.2, 0, '#c9483a');
      // Roman standard: pole, eagle, red banner
      const st = sub(g, 1.0, 0, 0.2, 1.0); cy(st, 0.055, 0.07, 2.3, 0, 0, 0, '#6a4a2a', { seg: 6 }); sp(st, 0.1, 0, 2.42, 0, '#e6c25a', { seg: 8 });
      sp(st, 0.24, 0, 2.1, 0.02, '#e8c04a', { sx: 0.7, sy: 0.8, seg: 8 }); sp(st, 0.12, 0.18, 2.35, 0.02, '#e8c04a', { sx: 1.4, sy: 0.8, seg: 7 });
      for (let k = 0; k < 5; k++) bx(st, 0.62, 0.16, 0.04, 0.36, 1.72 - k * 0.16, 0.02, k % 2 ? '#c9483a' : '#b8382c'); bx(st, 0.05, 0.14, 0.05, 0.7, 1.72, 0.02, '#e6c25a');
      for (let k = 0; k < 2; k++) bx(st, 0.08, 0.3, 0.08, 0, 0.3 + k * 0.5, 0.08, '#e6c25a');
      const sparks = [];
      for (let i = 0; i < 4; i++) sparks.push(sp(g, 0.075, -1.4 + i * 0.9, 1.95, 0.3, '#fff2b0', { mat: glow('#fff2b0', 1.25), seg: 4 }));
      return { g, update(sec) { l.rotation.z = Math.sin(sec * 1.7) * 0.07; l.position.y = 0.25 + Math.sin(sec * 2.2) * 0.04; st.rotation.z = Math.sin(sec * 1.3 + 1) * 0.03; sparks.forEach((m, i) => m.scale.setScalar(Math.max(0.15, Math.sin(sec * 3 + i * 1.4)))); } };
    },
  },
  e18_fleet: {
    make() {
      const g = new THREE.Group();
      // sea strip
      bx(g, 4.6, 0.4, 0.5, 0, -0.38, 0.2, '#2e6a9e'); for (let k = 0; k < 3; k++) bx(g, 4.6, 0.05, 0.52, 0, -0.2 + k * 0.14, 0.2, '#4a8ab8');
      const ships = [];
      for (let i = 0; i < 3; i++) {
        const s = sub(g, 0, 0.15, 0.25 + i * 0.12, 1.0 - i * 0.08);
        bx(s, 1.4, 0.3, 0.36, 0, 0, 0, '#6a4226'); bx(s, 0.4, 0.42, 0.34, 0.56, 0.1, 0, '#7a4e2c'); bx(s, 0.3, 0.34, 0.32, -0.68, 0.1, 0, '#7a4e2c', { rz: 0.5 });
        cy(s, 0.035, 0.045, 1.5, 0, 0.24, 0, '#5a3a20', { seg: 5 }); bx(s, 0.92, 0.78, 0.04, 0.48, 0.72, 0, '#c9483a'); bx(s, 0.92, 0.16, 0.05, 0.48, 0.86, 0, '#f2c84a');
        for (let k = 0; k < 4; k++) bx(s, 0.05, 0.22, 0.05, -0.5 + k * 0.32, 0.06, 0.2, '#e0c090', { rz: 0.4 });
        ships.push(s);
      }
      return { g, update(sec) { ships.forEach((s, i) => { s.position.x = -1.8 + ((sec * 0.42 + i * 1.25) % 3.6); s.position.y = 0.15 + Math.sin(sec * 3 + i) * 0.05; s.rotation.z = Math.sin(sec * 2.2 + i * 1.3) * 0.06; s.visible = s.position.x < 1.9; }); } };
    },
  },
};
