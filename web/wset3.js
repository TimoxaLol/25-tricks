// v2 painted-diorama worlds, part 1: command tent, fridge room, grand halls, press/news/radio
// room, camp bakery and church. Crisp flat/baked-shade look (no lights, shadows, DOF, bloom, haze).
import { G, bx, cy, cn, sp, to, M, floorPlane, lit, glow, blobShadow, skyTex, wallPlane, wallMat, THREE, rng } from './wkit.js';
import { house, tower, tent, tree, pine, palm, column, banner, torch, lantern, barrel, crate, table, arch, fortWall, mountain, cloud, shipHull } from './wpieces.js';
import { skyPlane, campfire } from './wset1.js';

const R = rng(9091);
const j = (a = 0.2) => (R() - 0.5) * 2 * a;

function rock(g, x, y, z, r, col, o = {}) {
  return M(g, new THREE.IcosahedronGeometry(r, o.det ?? 1), col, x, y, z, { sx: o.sx ?? 1, sy: o.sy ?? 1, sz: o.sz ?? 1, ry: o.ry ?? j(0.6) });
}
function carpet(g, w, d, x, z, base, acc, y = 0.015) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: wallMat('carpet', base, acc, 1, Math.max(1, Math.round(d / w))).map }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m;
}
function framed(g, x, y, z, w, h, col, frame = '#c9a24a', kind = 'portrait') {
  bx(g, w + 0.16, h + 0.16, 0.1, x, y, z, frame);
  bx(g, w, h, 0.12, x + 0.08, y + 0.08, z + 0.03, col);
  if (kind === 'portrait') {
    sp(g, w * 0.24, x + 0.08 + w * 0.5, y + h * 0.56, z + 0.11, '#efd9bd', { sy: 1.15 });
    bx(g, w * 0.62, h * 0.34, 0.05, x + 0.08 + w * 0.19, y + 0.1, z + 0.1, '#3a4a6a');
  } else if (kind === 'land') {
    bx(g, w, h * 0.45, 0.05, x + 0.08, y + 0.08, z + 0.1, '#6a9a6a');
    bx(g, w, h * 0.3, 0.06, x + 0.08, y + 0.08, z + 0.1, '#3e6a9a');
    sp(g, w * 0.12, x + 0.08 + w * 0.7, y + h * 0.7, z + 0.12, '#fff2b0', { mat: glow('#fff2b0', 1.15) });
  }
}
function windowUnit(g, x, y, z, w, h, sky = '#8cc4ec', frame = '#4a3424', panes = 2, city = true) {
  bx(g, w + 0.25, h + 0.25, 0.18, x, y, z, frame);
  bx(g, w, h, 0.2, x + 0.125, y + 0.125, z + 0.04, sky, { mul: 1.04 });
  if (city) {
    const c = j(0) + 0.2;
    bx(g, w * 0.26, h * 0.22, 0.06, x + 0.125 + w * 0.1, y + 0.125, z + 0.14, '#d8e2ea');
    bx(g, w * 0.2, h * 0.34, 0.06, x + 0.125 + w * 0.36, y + 0.125, z + 0.15, '#c2d0dc');
    bx(g, w * 0.18, h * 0.16, 0.06, x + 0.125 + w * 0.66, y + 0.125, z + 0.14, '#b6c6d4');
  }
  for (let i = 1; i < panes; i++) bx(g, 0.06, h, 0.24, x + 0.125 + i * w / panes - 0.03, y + 0.125, z + 0.05, frame);
  bx(g, w + 0.3, 0.09, 0.3, x + 0.125, y + h * 0.55, z + 0.06, frame);
  bx(g, w + 0.45, 0.22, 0.5, x + 0.125, y - 0.14, z, frame);
}
function lampBulb(g, x, y, z, col = '#ffe6a8', s = 1) {
  cy(g, 0.025, 0.025, 0.7 * s, x, y, z, '#2a221c', { seg: 5 });
  cn(g, 0.3 * s, 0.22 * s, x, y - 0.08 * s, z, '#3a5a4a', { seg: 10 });
  sp(g, 0.12 * s, x, y - 0.2 * s, z, col, { mat: glow(col, 1.25), seg: 7 });
}
function chandelier(g, x, y, z, s = 1, col = '#e6c05a', glowCol = '#fff0b8') {
  cy(g, 0.03, 0.035, 1.2 * s, x, y, z, '#3a2c1e', { seg: 5 });
  to(g, 0.75 * s, 0.06 * s, x, y - 0.15 * s, z, col, { rx: Math.PI / 2 });
  to(g, 0.45 * s, 0.05 * s, x, y + 0.15 * s, z, col, { rx: Math.PI / 2 });
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2, px = x + Math.cos(a) * 0.75 * s, pz = z + Math.sin(a) * 0.75 * s;
    cy(g, 0.04 * s, 0.05 * s, 0.26 * s, px, y - 0.8 * s, pz, '#f4ecd8', { seg: 6 });
    sp(g, 0.09 * s, px, y - 0.36 * s, pz, glowCol, { mat: glow(glowCol, 1.25), seg: 6 });
  }
  sp(g, 0.18 * s, x, y - 1.0 * s, z, glowCol, { mat: glow(glowCol, 1.2), seg: 8 });
}

// ---------------- command tent / war room interior ----------------
export function wTent(g, o = {}) {
  const canvas = o.canvas || '#e6d6b2', canvas2 = o.canvas2 || '#cdb98e', wood = o.wood || '#6e4a2c', wood2 = o.wood2 || '#4e3320';
  const flag = o.flag || '#b83a30', flag2 = o.flag2 || '#e6c25a', carpetC = o.rug || '#7a3a34', carpetC2 = o.rug2 || '#d4a83a';
  // canvas back wall with soft folds and a scalloped valance
  bx(g, 16, 6.8, 0.24, 0, 0, -5.6, canvas);
  for (let i = 0; i < 11; i++) { const x = -7 + i * 1.4; bx(g, 0.16, 6.7, 0.28, x, 0, -5.5, canvas2, { mul: i % 2 ? 0.9 : 1.02 }); }
  for (let i = 0; i < 12; i++) bx(g, 1.25, 0.34 + (i % 2) * 0.1, 0.34, -6.6 + i * 1.2, 6.3, -5.42, o.valance || '#9a3a34');
  // sloped roof cloth and ridge poles
  bx(g, 16, 0.22, 5.4, 0, 6.6, -3.1, canvas2, { rx: 0.1 });
  for (const x of [-5.2, 0, 5.2]) { cy(g, 0.14, 0.16, 6.6, x, 0, -4.1, wood2, { seg: 7 }); bx(g, 0.2, 0.2, 5.6, x, 6.5, -2.8, wood, { rx: 0.08 }); }
  // wooden side walls / frame edges
  bx(g, 0.36, 6.2, 7.6, -6.7, 0, -2.2, o.side || '#b8a074', { mul: 0.85 });
  bx(g, 0.36, 6.2, 7.6, 6.7, 0, -2.2, o.side || '#b8a074', { mul: 0.85 });
  for (const sx of [-1, 1]) for (const zz of [-5.3, -2.2, 0.9]) cy(g, 0.13, 0.15, 6.2, sx * 6.45, 0, zz, wood2, { seg: 6 });
  // plank floor + campaign rug
  floorPlane(g, 'plank', o.floor || '#8a5c38', o.floor2 || '#74492a', 20, 16, 0, 0.6, 0, [6, 5]);
  carpet(g, 3.9, 8.6, 0, -1.0, carpetC, carpetC2);
  // back wall decor: big campaign map, crossed swords, banners, shields
  bx(g, 3.6, 2.0, 0.1, -0.6, 2.4, -5.42, '#e6d2a0');
  bx(g, 3.3, 1.74, 0.06, -0.6, 2.5, -5.38, '#efdcae');
  for (let i = 0; i < 4; i++) bx(g, 1.6 + i * 0.3, 0.035, 0.05, -0.9 + j(0.5), 2.7 + i * 0.34, -5.34, '#a88a5a', { rz: j(0.2) });
  bx(g, 2.2, 0.05, 0.06, -0.8, 3.1, -5.32, '#3a6a8a', { rz: 0.18 });
  sp(g, 0.09, 0.5, 2.95, -5.3, '#b8382c', { seg: 6 }); sp(g, 0.09, 0.15, 3.28, -5.3, '#b8382c', { seg: 6 });
  for (const sx of [-1, 1]) {
    const bx0 = sx * 4.7;
    bx(g, 0.9, 3.2, 0.08, bx0, 1.9, -5.42, flag);
    bx(g, 0.9, 0.34, 0.1, bx0, 2.0, -5.38, flag2);
    bx(g, 0.9, 0.34, 0.1, bx0, 4.6, -5.38, flag2);
    sp(g, 0.26, bx0, 3.4, -5.35, flag2, { seg: 8 });
    // crossed swords above the map
    bx(g, 0.1, 1.9, 0.1, -0.6, 4.4, -5.36, '#c9ced4', { rz: 0.55 }); bx(g, 0.1, 1.9, 0.1, -0.6, 4.4, -5.35, '#c9ced4', { rz: -0.55 });
    bx(g, 0.6, 0.1, 0.12, -0.6, 4.1, -5.33, flag2); bx(g, 0.14, 0.5, 0.14, -0.6, 5.34, -5.33, '#8a5a22');
  }
  // campaign table at the back with map, candle and goblet
  table(g, -0.4, -3.85, 3.4, 1.15, 0.86, wood);
  bx(g, 3.5, 0.08, 1.25, -0.4, 0.86, -3.85, o.tableTop || '#8a5a34');
  bx(g, 2.0, 0.04, 0.8, -0.2, 0.95, -3.8, '#efe0b8', { ry: 0.08 });
  bx(g, 1.5, 0.03, 0.04, -0.2, 0.97, -3.8, '#b8382c', { ry: 0.2 });
  for (let i = 0; i < 3; i++) sp(g, 0.07, -0.9 + i * 0.7, 1.01, -3.72, ['#b8382c', '#3a6a9a', '#e6c25a'][i], { seg: 6 });
  cy(g, 0.09, 0.11, 0.22, 1.15, 0.94, -3.8, '#d4c4a0', { seg: 8 }); sp(g, 0.06, 1.15, 1.24, -3.8, '#ffd27a', { mat: glow('#ffd27a', 1.25), seg: 6 });
  // big chests and supply crates at the flanks, shield rack
  const chest = (x, z, s = 1, col = '#7a4a28') => { bx(g, 1.5 * s, 0.72 * s, 0.85 * s, x, 0, z, col); bx(g, 1.56 * s, 0.24 * s, 0.9 * s, x, 0.72 * s, z, '#8e5a30'); for (const dx of [-0.5, 0.5]) bx(g, 0.14 * s, 0.84 * s, 0.94 * s, x + dx * s, 0, z, '#e6b84a'); bx(g, 0.2 * s, 0.24 * s, 0.1 * s, x, 0.62 * s, z + 0.46 * s, '#e6b84a'); };
  chest(-5.0, -3.5, 1.05); chest(-5.1, -2.2, 0.9, '#6a4224');
  chest(5.0, -3.6, 1.0, '#5e4630');
  banner(g, 4.2, -3.1, flag, flag2, 2.7, 0, wood2); banner(g, 4.95, -2.6, o.flagB || '#3a5a9a', flag2, 2.5, 0, wood2);
  banner(g, -4.2, -3.5, o.flagB || '#3a5a9a', flag2, 2.6, 0, wood2);
  // spear rack on the right, stools and small cask
  for (let i = 0; i < 5; i++) { cy(g, 0.03, 0.035, 2.2, 5.5 + i * 0.06, 0, -2.0 - i * 0.16, '#5a3e26', { seg: 5, rz: 0.05 }); cn(g, 0.07, 0.26, 5.5 + i * 0.06 + 0.06, 2.15, -2.0 - i * 0.16, '#c9ced4', { seg: 4 }); }
  for (const [x, z] of [[-2.8, -2.9], [2.2, -2.75]]) { cy(g, 0.26, 0.3, 0.1, x, 0.46, z, '#8a5a34', { seg: 9 }); for (let k = 0; k < 3; k++) { const a = k * 2.094; bx(g, 0.06, 0.46, 0.06, x + Math.cos(a) * 0.2, 0, z + Math.sin(a) * 0.2, wood2, { ry: -a, rz: 0.1 }); } }
  barrel(g, 2.65, -3.5, 0.9, '#6e4a2c'); barrel(g, 3.1, -3.3, 0.8, '#7a5230');
  crate(g, -2.9, 0, -3.55, 0.55, '#8a6238'); crate(g, -2.45, 0, -3.7, 0.44, '#9a7040'); crate(g, -2.75, 0.55, -3.6, 0.4, '#7a5630');
  // warm hanging lanterns + soft blob shadows
  lampBulb(g, 0, 5.5, -3.0, '#ffe2a0', 1.4); lampBulb(g, -4.2, 5.3, -2.2, '#ffd890', 1.0); lampBulb(g, 4.2, 5.3, -2.2, '#ffd890', 1.0);
  blobShadow(g, -0.4, -3.7, 1.8, 0.5, 0.16); blobShadow(g, -5.0, -3.4, 0.9, 0.4, 0.18); blobShadow(g, 5.0, -3.5, 0.9, 0.4, 0.18);
  return { group: g, update() {} };
}

// ---------------- walk-in fridge / kitchen cold room (the "empty fridge + spoon of sugar" metaphor) ----------------
export function wFridge(g, o = {}) {
  const white = '#e6eef0', white2 = '#cddde2', steel = '#b8c6cc', steel2 = '#8fa4ac';
  skyPlane(g, skyTex('#f2f7f7', '#dcecef', '#c6dce2', null, 0.5, 0.2, null, false));
  // cold-room shell: tiled floor, cream back wall, side walls with shelves
  floorPlane(g, 'marble', '#e2edf0', '#c8dbe0', 16, 16, 0, 0.4, 0, [7, 7]);
  bx(g, 12.5, 7.0, 0.3, 0, 0, -5.4, white);
  bx(g, 12.5, 0.24, 0.34, 0, 6.9, -5.3, steel);
  bx(g, 0.35, 7.0, 9.5, -5.9, 0, -1.4, white2, { mul: 0.92 }); bx(g, 0.35, 7.0, 9.5, 5.9, 0, -1.4, white2, { mul: 0.92 });
  // ceiling cold light bar
  bx(g, 4.2, 0.16, 0.5, 0, 6.4, -2.6, steel); bx(g, 3.9, 0.1, 0.34, 0, 6.32, -2.6, '#f4fbff', { mat: glow('#e8f8ff', 1.25) });
  // back-wall shelf rails and mostly empty glass shelves
  for (const y of [1.15, 2.35, 3.55]) {
    bx(g, 5.4, 0.09, 0.62, -0.4, y, -5.0, '#d4e6ea', { mat: new THREE.MeshBasicMaterial({ color: '#d4e6ea', transparent: true, opacity: 0.88 }) });
    bx(g, 5.5, 0.11, 0.1, -0.4, y - 0.05, -4.68, steel);
    for (const x of [-3.1, -1.5, 0.1, 1.7, 2.3]) bx(g, 0.08, 0.7, 0.08, x, y, -5.2, steel2);
  }
  // sparse, sad fridge contents: a jar of pickles, a bottle, one egg, a lemon, half carton
  cy(g, 0.2, 0.22, 0.42, -2.35, 1.24, -5.0, '#d8e6e8', { seg: 10 }); cy(g, 0.16, 0.18, 0.1, -2.35, 1.66, -5.0, '#6a8a4a', { seg: 10 });
  for (let i = 0; i < 3; i++) sp(g, 0.08, -2.42 + i * 0.07, 1.45 + (i % 2) * 0.08, -4.86, '#6a9a3a', { seg: 6 });
  cy(g, 0.11, 0.13, 0.5, 0.95, 2.44, -5.0, '#9ac8d8', { seg: 9 }); cy(g, 0.06, 0.08, 0.18, 0.95, 2.94, -5.0, '#5a8a9a', { seg: 8 });
  sp(g, 0.16, 1.5, 3.7, -4.96, '#f4e6b0', { sx: 1.25, sy: 0.9, seg: 8 });
  sp(g, 0.1, 1.05, 1.3, -4.86, '#f4f0e2', { sy: 1.2, seg: 8 });
  cy(g, 0.14, 0.16, 0.26, -0.7, 2.42, -5.0, '#f0ece0', { seg: 8 });
  // side shelves left & right (freezer door shelf on right)
  for (const sx of [-1, 1]) {
    for (let r = 0; r < 4; r++) {
      const y = 0.7 + r * 1.2;
      bx(g, 1.35, 0.1, 3.2, sx * 3.85, y, -3.0, '#d8e8ec', { ry: sx * -0.22 });
      bx(g, 1.4, 0.12, 0.1, sx * 3.72, y - 0.06, -1.45, steel, { ry: sx * -0.22 });
    }
    for (const z of [-4.4, -3.0, -1.6]) cy(g, 0.08, 0.1, 5.4, sx * 4.05, 0, z, steel2, { seg: 6 });
  }
  // a few jars on side shelves
  for (let i = 0; i < 5; i++) { const sx = i % 2 ? 1 : -1, yy = 0.8 + Math.floor(i / 2) * 1.2, zz = -3.8 + (i % 3) * 0.7; cy(g, 0.16, 0.19, 0.4, sx * 3.9, yy, zz, i % 3 === 0 ? '#d8a85a' : '#b8d0d8', { seg: 9 }); cy(g, 0.13, 0.15, 0.09, sx * 3.9, yy + 0.4, zz, '#c85a3a', { seg: 9 }); }
  // big open fridge door on the right with bins, warm kitchen light leaking beyond
  bx(g, 0.34, 5.6, 4.8, 5.25, 0.4, -3.1, '#f4f8f8', { ry: -0.45 });
  bx(g, 0.42, 0.5, 4.8, 5.25, 5.9, -3.1, steel, { ry: -0.45 });
  for (let r = 0; r < 4; r++) { bx(g, 0.32, 0.5, 4.0, 4.95, 1.0 + r * 1.15, -2.7, '#d4e6ea', { ry: -0.45 }); if (r === 1) cy(g, 0.18, 0.2, 0.5, 4.72, 1.5, -3.2, '#f0c04a', { seg: 9 }); if (r === 2) cy(g, 0.16, 0.18, 0.42, 4.68, 2.66, -2.2, '#d85a4a', { seg: 9 }); }
  // small wall clock and magnet notes
  cy(g, 0.3, 0.3, 0.08, 1.7, 4.7, -5.22, '#f6f8f8', { seg: 14, rx: Math.PI / 2 }); bx(g, 0.04, 0.22, 0.04, 1.7, 4.8, -5.14, '#2a3036'); bx(g, 0.16, 0.04, 0.04, 1.58, 4.7, -5.14, '#2a3036');
  // faint cold mist band low on the floor (flat painted, no volumetric haze)
  for (const [x, z, sx, sz] of [[-2.6, -1.8, 1.4, 0.5], [2.3, -0.9, 1.2, 0.45]]) blobShadow(g, x, z, sx, sz, 0.06, 0.02);
  // little stool and a shopping basket at the far left
  cy(g, 0.32, 0.36, 0.1, -2.9, 0.66, -2.6, '#d8b878', { seg: 10 });
  for (let k = 0; k < 3; k++) { const a = k * 2.09; bx(g, 0.07, 0.66, 0.07, -2.9 + Math.cos(a) * 0.25, 0, -2.6 + Math.sin(a) * 0.25, '#b8945a', { ry: -a }); }
  return { group: g, update() {} };
}

// ---------------- grand hall: council chamber / marble bank / natural-history museum ----------------
export function wHall(g, o = {}) {
  const mode = o.mode || 'council';
  const W = o.wall || (mode === 'bank' ? '#e6dcc4' : mode === 'museum' ? '#7a9a8a' : '#7a5238');
  const W2 = o.wall2 || (mode === 'bank' ? '#cfc2a4' : mode === 'museum' ? '#5e7a6c' : '#5a3a26');
  const gold = o.gold || '#e2b84a', floor = o.floor || '#d8d0c0', floor2 = o.floor2 || '#b8ac98';
  const accent = o.accent || (mode === 'bank' ? '#2f5a7a' : mode === 'museum' ? '#b8503a' : '#8a2f2f');
  const NIGHT = !!o.night;
  const sky = NIGHT ? ['#0c1630', '#1c2a55', '#3a4268'] : (mode === 'bank' ? ['#3a74c4', '#9cc8ea', '#f0e6cc'] : ['#3a72be', '#96c2e6', '#f2e4c8']);
  // sky panels behind tall windows (cheap, crisp)
  bx(g, 14, 7.6, 0.24, 0, 0, -6.1, W);
  floorPlane(g, mode === 'council' ? 'plank' : 'marble', floor, floor2, 22, 16, 0, 0.6, 0, [6, 5]);
  carpet(g, 3.6, 11, 0, -0.7, o.rug || accent, o.rug2 || gold);
  // corner pilasters & wainscot, cornice
  bx(g, 22, 0.9, 0.35, 0, 0, -5.95, W2); bx(g, 22, 0.38, 0.5, 0, 5.9, -5.9, W2); bx(g, 22, 0.3, 0.55, 0, 6.3, -5.85, gold, { mul: 0.9 });
  bx(g, 0.35, 7.6, 9.5, -7.4, 0, -1.4, W2, { mul: 0.86 }); bx(g, 0.35, 7.6, 9.5, 7.4, 0, -1.4, W2, { mul: 0.86 });
  // tall arched windows
  const wx = [-4.5, 0, 4.5];
  for (const x of wx) {
    bx(g, 2.25, 3.5, 0.2, x - 1.12, 2.0, -5.92, gold);
    bx(g, 1.95, 3.2, 0.22, x - 0.97, 2.15, -5.86, sky[1], { mat: skyMat(sky) });
    // painted sky view + distant silhouettes
    bx(g, 1.95, 1.0, 0.24, x - 0.97, 2.15, -5.84, sky[2], { mul: 1.02 });
    if (mode !== 'council') {
      sp(g, 0.22, x + 0.35, 4.6, -5.8, NIGHT ? '#f2f0dc' : '#fff4c8', { mat: glow('#fff4c8', 1.12), seg: 8 });
      bx(g, 0.42, 1.6, 0.1, x - 0.75, 2.15, -5.78, '#b6c4d0'); bx(g, 0.32, 2.2, 0.1, x - 0.15, 2.15, -5.78, '#9fb0c0'); bx(g, 0.3, 1.2, 0.1, x + 0.3, 2.15, -5.78, '#c4d0d8');
    }
    for (const dx of [-0.65, 0, 0.65]) bx(g, 0.07, 3.2, 0.26, x + dx - 0.03, 2.15, -5.82, W2);
    bx(g, 2.0, 0.07, 0.26, x - 0.97, 3.15, -5.82, W2); bx(g, 2.0, 0.07, 0.26, x - 0.97, 4.15, -5.82, W2);
    cn(g, 1.0, 0.7, x - 0.05, 5.5, -5.9, gold, { seg: 10 });
  }
  // columns / pilasters in the room
  for (const x of [-5.9, -3.0, 3.0, 5.9]) {
    column(g, x, -4.7, 5.0, mode === 'bank' ? '#efe6d0' : mode === 'museum' ? '#cfc4a8' : '#c9a878', gold, { r: 0.3, seg: 10 });
    bx(g, 1.05, 0.32, 1.05, x, 5.2, -4.7, W2); bx(g, 0.85, 0.26, 0.85, x, 5.52, -4.7, gold);
  }
  // ceiling beams
  for (let z = -4.6; z <= 0.8; z += 1.35) bx(g, 14.4, 0.24, 0.3, 0, 6.45, z, W2, { mul: 0.84 });
  bx(g, 14.4, 0.22, 0.3, 0, 6.45, -1.9, W2, { mul: 0.9 });
  chandelier(g, 0, 5.9, -3.0, 1.05, gold, NIGHT ? '#ffe2a0' : '#fff2c0');
  if (mode === 'bank') {
    // grand vault door at back-left, teller counters with brass grilles at both sides
    bx(g, 3.0, 3.7, 0.35, -3.1, 0, -5.72, '#9aa6ac'); bx(g, 2.5, 3.2, 0.4, -3.1, 0.25, -5.66, '#b4bec2');
    cy(g, 1.12, 1.12, 0.34, -3.1, 2.02, -5.42, '#c9d2d6', { seg: 18, rx: Math.PI / 2 }); cy(g, 0.86, 0.86, 0.4, -3.1, 2.02, -5.4, '#aeb8bc', { seg: 18, rx: Math.PI / 2 });
    to(g, 0.52, 0.08, -3.1, 2.02, -5.18, gold, { rx: 0, rz: 0 }); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; bx(g, 0.09, 0.96, 0.09, -3.1 + Math.cos(a) * 0, 2.02, -5.16, gold, { rz: a }); }
    sp(g, 0.2, -3.1, 2.02, -5.12, '#d8b040', { seg: 10 });
    for (const sx of [-1, 1]) {
      const cx = sx * 4.9;
      bx(g, 3.1, 1.25, 0.9, cx, 0, -3.55, '#7a5234'); bx(g, 3.3, 0.14, 1.05, cx, 1.25, -3.55, '#c9a26a');
      bx(g, 2.9, 1.1, 0.1, cx, 1.4, -3.95, '#d4c8ac');
      for (let k = 0; k < 9; k++) bx(g, 0.04, 1.05, 0.08, cx - 1.32 + k * 0.33, 1.42, -3.88, gold);
      bx(g, 2.9, 0.07, 0.1, cx, 1.95, -3.88, gold);
      for (let k = 0; k < 4; k++) { bx(g, 0.34, 0.08, 0.5, cx - 0.9 + k * 0.55, 1.39, -3.45, '#f0e2c0'); }
      bx(g, 0.72, 0.92, 0.66, cx + sx * 0.6, 1.39, -3.4, '#6e4a2c'); bx(g, 0.62, 0.3, 0.56, cx + sx * 0.6, 2.08, -3.4, '#e0b84a');
    }
    banner(g, -0.65, -4.8, accent, gold, 4.4, 1.2, '#3a2c1e'); banner(g, 0.65, -4.8, accent, gold, 4.4, 1.2, '#3a2c1e');
    for (const [x, z] of [[-1.5, -2.2], [1.6, -2.2]]) { bx(g, 1.9, 0.14, 0.6, x, 0.42, z, gold); bx(g, 1.76, 0.12, 0.5, x, 0.56, z, '#8a2f2f'); for (const dx of [-0.8, 0.8]) bx(g, 0.14, 0.42, 0.5, x + dx, 0, z, '#6a4a2c'); }
  } else if (mode === 'museum') {
    // dinosaur skeleton center back, glass cases, banners, pedestal
    const bcol = '#e2d8bc', sc = '#b8aa88';
    for (let i = 0; i < 9; i++) { const xx = -2.6 + i * 0.62, yy = 2.3 + Math.sin(i * 0.75) * 0.45 + (i === 0 ? 0.6 : 0) + (i > 6 ? 0.4 : 0); sp(g, 0.17, xx, yy, -5.2, bcol, { seg: 8 }); }
    sp(g, 0.48, -3.05, 2.55, -5.15, bcol, { sx: 1.25, sy: 0.85, seg: 9 }); cn(g, 0.26, 0.6, -3.46, 2.28, -5.1, bcol, { rz: 1.3, ry: 0.4 });
    for (let i = 0; i < 7; i++) { const xx = -1.6 + i * 0.52, hh = 0.7 + Math.sin(i * 0.9 + 0.4) * 0.24; bx(g, 0.09, hh, 0.09, xx, 2.5, -5.12, sc, { rz: 0.55 }); bx(g, 0.09, hh, 0.09, xx, 2.5, -5.12, sc, { rz: -0.55 }); }
    for (const [x, len] of [[-2.1, 1.0], [-0.9, 1.1], [0.3, 1.1], [1.4, 0.9]]) { bx(g, 0.14, len, 0.14, x, 0.8, -5.1, bcol); }
    bx(g, 2.4, 0.5, 1.3, 2.9, 0, -4.3, '#d8ccb0'); bx(g, 2.24, 0.8, 1.14, 2.9, 0.5, -4.3, '#bfe2ea', { mat: new THREE.MeshBasicMaterial({ color: '#cfeaf0', transparent: true, opacity: 0.42 }) }); bx(g, 2.3, 0.08, 1.2, 2.9, 1.3, -4.3, '#c9a24a'); sp(g, 0.3, 2.9, 0.92, -4.3, '#d8d0b8', { seg: 9 }); bx(g, 0.3, 0.26, 0.34, 2.72, 0.82, -4.05, '#c8bea4');
    bx(g, 2.2, 0.5, 1.2, -3.2, 0, -4.4, '#d8ccb0'); bx(g, 2.05, 0.8, 1.05, -3.2, 0.5, -4.4, '#bfe2ea', { mat: new THREE.MeshBasicMaterial({ color: '#cfeaf0', transparent: true, opacity: 0.42 }) }); bx(g, 2.1, 0.08, 1.1, -3.2, 1.3, -4.4, '#c9a24a'); sp(g, 0.28, -3.5, 0.92, -4.4, '#b8a888', { sy: 0.8, seg: 8 });
    for (const [x, c] of [[-4.9, '#8a3a2f'], [4.9, '#2f5a7a']]) { bx(g, 0.95, 3.1, 0.08, x, 2.2, -5.78, c); bx(g, 0.95, 0.3, 0.1, x, 2.4, -5.74, gold); sp(g, 0.28, x, 3.65, -5.7, gold, { seg: 9 }); }
    // plinths / benches
    for (const [x, z] of [[-1.7, -2.2], [1.8, -2.2]]) { bx(g, 1.8, 0.42, 0.56, x, 0, z, '#8a6a4a'); bx(g, 1.9, 0.14, 0.68, x, 0.42, z, '#a87a52'); }
  } else {
    // council chamber: wood panelling, big arched window with radiant sun, long table, portraits, flags
    for (let i = 0; i < 10; i++) bx(g, 0.16, 3.0, 0.12, -6.8 + i * 1.5, 0.9, -5.86, W2);
    bx(g, 14, 0.16, 0.14, 0, 2.5, -5.84, W2);
    // big central arched window with painted panorama
    bx(g, 3.3, 4.0, 0.18, -1.55, 2.0, -5.86, gold);
    bx(g, 2.95, 3.65, 0.2, -1.39, 2.15, -5.8, sky[1], { mat: skyMat(sky) });
    bx(g, 2.95, 0.9, 0.22, -1.39, 2.15, -5.78, sky[2]);
    bx(g, 2.95, 1.25, 0.24, -1.39, 2.15, -5.76, '#c9a06a', { mul: 0.92 });
    bx(g, 2.4, 0.5, 0.25, -1.39, 2.7, -5.74, '#d8b27a');
    cn(g, 0.75, 0.5, -0.8, 5.15, -5.78, gold, { seg: 8 });
    bx(g, 0.12, 3.65, 0.24, -1.45, 2.15, -5.76, W2); bx(g, 2.95, 0.12, 0.24, -1.39, 3.8, -5.76, W2);
    // portraits on the right
    framed(g, 2.6, 2.3, -5.84, 1.35, 1.7, '#3e5a7a', gold, 'portrait'); framed(g, 4.3, 2.3, -5.84, 1.35, 1.7, '#6a3a3a', gold, 'land'); framed(g, 3.45, 4.55, -5.84, 2.6, 0.9, '#8a6a3a', gold, 'land');
    // long council table left-back with green cloth, papers, gavel block, candelabra
    table(g, -3.7, -3.75, 3.0, 1.1, 0.88, '#5e3c24');
    bx(g, 2.8, 0.08, 0.95, -3.7, 0.9, -3.75, '#2f5a4a');
    for (let i = 0; i < 4; i++) { bx(g, 0.46, 0.05, 0.34, -4.6 + i * 0.55, 1.03, -3.7 + (i % 2) * 0.14, '#f0e2c0', { ry: 0.1 * i }); }
    cy(g, 0.09, 0.12, 0.2, -3.3, 1.04, -3.6, '#d8b888', { seg: 8 }); bx(g, 0.3, 0.12, 0.12, -3.3, 1.26, -3.6, '#6a4026');
    for (const [x, z] of [[-4.7, -2.9], [-2.7, -2.9], [-4.7, -4.1], [-2.7, -4.1]]) { bx(g, 0.62, 0.46, 0.58, x, 0, z, '#6a4226'); bx(g, 0.62, 0.56, 0.1, x, 0.46, z - 0.26, '#7e5232'); }
    // chairman's high seat back-right, flags and coat of arms
    for (let k = 0; k < 3; k++) bx(g, 2.6 - k * 0.4, 0.2, 2.0 - k * 0.3, 3.6, k * 0.2, -4.7, k % 2 ? '#8a6a3a' : gold);
    bx(g, 1.4, 2.6, 0.25, 3.6, 0.6, -5.5, '#5e3c24'); bx(g, 1.2, 2.3, 0.12, 3.6, 0.75, -5.35, '#7a4e2c');
    bx(g, 1.55, 0.36, 0.8, 3.6, 1.35, -5.1, '#8a2f2f'); bx(g, 1.7, 0.9, 0.2, 3.6, 1.65, -5.55, '#a83a34');
    sp(g, 0.32, 3.6, 2.75, -5.35, gold, { seg: 8 });
    banner(g, 2.2, -4.6, accent, gold, 4.2, 1.0, '#3a2818'); banner(g, 5.0, -4.6, '#2f4a7a', gold, 4.2, 1.0, '#3a2818');
    // small side cabinet and clock
    bx(g, 1.4, 2.6, 0.7, 5.2, 0, -4.9, '#5e3c24'); bx(g, 1.5, 0.16, 0.8, 5.2, 2.6, -4.9, gold); cy(g, 0.26, 0.26, 0.08, 5.2, 4.0, -5.72, '#f4ecd8', { seg: 12, rx: Math.PI / 2 }); bx(g, 0.04, 0.18, 0.04, 5.2, 4.08, -5.65, '#2a2018'); bx(g, 0.12, 0.04, 0.04, 5.1, 4.0, -5.65, '#2a2018');
  }
  // glowing sconces (fixed to the columns)
  for (const x of [-5.9, -3.0, 3.0, 5.9]) { cy(g, 0.07, 0.09, 0.3, x, 3.6, -4.36, gold, { seg: 7 }); sp(g, 0.15, x, 3.98, -4.36, '#ffe2a0', { mat: glow('#ffe2a0', 1.25), seg: 7 }); }
  return { group: g, update() {} };
}
function skyMat(colors) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const c = cv.getContext('2d');
  const gr = c.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, colors[0]); gr.addColorStop(0.55, colors[1]); gr.addColorStop(1, colors[2]);
  c.fillStyle = gr; c.fillRect(0, 0, 64, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t });
}

// ---------------- print workshop / newspaper office / radio hut ----------------
export function wPress(g, o = {}) {
  const mode = o.mode || 'print';
  const brick = o.wall || (mode === 'radio' ? '#6a5a4a' : '#9a5a42'), brick2 = o.wall2 || (mode === 'radio' ? '#524436' : '#7a4634');
  const wood = o.wood || '#6a4a30', wood2 = o.wood2 || '#4c3320', iron = o.iron || '#4a545c', iron2 = o.iron2 || '#333c44';
  const sky = o.night ? ['#0c1630', '#1e2c58', '#3e466c'] : ['#3a74c4', '#9cc8ea', '#f0e6cc'];
  floorPlane(g, mode === 'radio' ? 'plank' : 'brick', o.floor || (mode === 'radio' ? '#6a4a30' : '#7a5a44'), o.floor2 || '#5a4030', 22, 16, 0, 0.6, 0, [6, 5]);
  // back brick wall + upper plaster band, side walls
  bx(g, 16, 6.6, 0.3, 0, 0, -5.7, brick);
  for (let i = 0; i < 16; i++) for (let k = 0; k < 5; k++) bx(g, 1.0 + (i % 2) * 0.2, 0.36, 0.05, -7.5 + i * 1.0, k * 0.78, -5.53, i % 2 ? brick2 : brick, { mul: 1.0 + (k % 2) * 0.04 });
  bx(g, 16, 0.32, 0.45, 0, 5.8, -5.55, wood2); bx(g, 16, 0.16, 0.36, 0, 1.25, -5.52, wood);
  bx(g, 0.32, 6.4, 9.5, -7.0, 0, -1.4, brick2, { mul: 0.9 }); bx(g, 0.32, 6.4, 9.5, 7.0, 0, -1.4, brick2, { mul: 0.9 });
  // factory windows: left and right of a central wall feature
  const winX = mode === 'radio' ? [-4.9, 4.9] : [-5.0, 0, 5.0];
  for (const x of winX) {
    bx(g, 2.35, 3.0, 0.2, x - 1.17, 2.4, -5.58, wood2);
    bx(g, 2.05, 2.7, 0.24, x - 1.02, 2.55, -5.52, sky[1], { mat: skyMat(sky) });
    bx(g, 2.05, 0.85, 0.26, x - 1.02, 2.55, -5.48, sky[2]);
    for (let k = 0; k < 3; k++) bx(g, 0.38, 0.8 + k * 0.28, 0.08, x - 0.75 + k * 0.55, 2.55, -5.46, k % 2 ? '#a8b6c4' : '#8e9eb0');
    for (let dx = 0; dx < 3; dx++) bx(g, 0.06, 2.7, 0.28, x - 1.02 + dx * 1.0, 2.55, -5.48, wood2);
    for (let dy = 0; dy < 3; dy++) bx(g, 2.05, 0.06, 0.28, x - 1.02, 2.95 + dy * 0.75, -5.48, wood2);
    bx(g, 2.35, 0.2, 0.5, x - 1.05, 2.3, -5.45, '#c9b48e');
  }
  for (let z = -4.4; z <= 1.0; z += 1.6) bx(g, 14.5, 0.22, 0.28, 0, 6.35, z, wood2, { mul: 0.85 });
  // hanging bulbs (cord, green enamel shade, bright bulb)
  for (const [x, y, z] of [[-3.4, 5.3, -2.4], [0, 5.5, -3.2], [3.4, 5.3, -2.4], [-0.8, 5.3, -0.6]]) lampBulb(g, x, y, z, '#ffe6a2', 1.25);
  if (mode === 'radio') {
    // wartime signals hut: map board, radio racks, reel recorder, cables, cots, coat rack
    bx(g, 4.4, 2.5, 0.14, -2.2, 2.1, -5.48, '#d8c69a'); bx(g, 4.1, 2.2, 0.08, -2.2, 2.25, -5.42, '#e6d6ac');
    for (let i = 0; i < 4; i++) bx(g, 2.4 + j(0.6), 0.03, 0.05, -2.3, 2.6 + i * 0.38, -5.36, '#6a8a9a', { rz: j(0.15) });
    for (const [x, y] of [[-3.6, 3.5], [-1.3, 4.1], [-2.2, 2.7], [-0.7, 2.8]]) sp(g, 0.08, x, y, -5.34, '#c83a2c', { seg: 6 });
    // radio table left-back with three glowing sets
    table(g, -4.2, -3.6, 2.6, 1.0, 0.86, wood);
    for (let k = 0; k < 3; k++) {
      const rx = -5.0 + k * 0.8, rc = k === 1 ? '#5a6068' : '#3e4650';
      bx(g, 0.72, 0.5, 0.44, rx - 0.36, 0.94, -3.6, rc); bx(g, 0.62, 0.16, 0.06, rx - 0.31, 1.26, -3.36, '#1e2428');
      cy(g, 0.07, 0.07, 0.06, rx - 0.46, 1.16, -3.32, '#f0c04a', { seg: 8, rx: Math.PI / 2 }); cy(g, 0.07, 0.07, 0.06, rx - 0.24, 1.16, -3.32, '#f0c04a', { seg: 8, rx: Math.PI / 2 });
      sp(g, 0.045, rx - 0.1, 1.34, -3.32, k === 1 ? '#ff6a4a' : '#6ae08a', { mat: glow(k === 1 ? '#ff6a4a' : '#6ae08a', 1.2), seg: 6 });
      cy(g, 0.015, 0.02, 1.3, rx - 0.1, 1.44, -3.7, '#c8ccd0', { seg: 4 });
    }
    // headphones, mic, signal lamp, codebook
    to(g, 0.22, 0.05, -3.0, 1.06, -3.5, '#2a2e34', { rx: 0 }); cy(g, 0.09, 0.09, 0.12, -3.25, 1.02, -3.55, '#3a3e46', { seg: 8, rx: Math.PI / 2 }); cy(g, 0.09, 0.09, 0.12, -2.75, 1.02, -3.55, '#3a3e46', { seg: 8, rx: Math.PI / 2 });
    bx(g, 0.36, 0.06, 0.28, -2.4, 0.95, -3.45, '#efe0b8'); cy(g, 0.02, 0.02, 0.5, -3.65, 0.94, -3.3, '#2a2e34', { seg: 5 }); sp(g, 0.075, -3.65, 1.46, -3.3, '#3a3e46', { seg: 7 });
    // reel-to-reel recorder at right-back on a crate table
    table(g, 4.2, -3.7, 2.4, 1.0, 0.86, wood);
    bx(g, 1.5, 0.7, 0.6, 4.2, 0.95, -3.7, '#4a3a2a'); bx(g, 1.25, 0.5, 0.08, 4.2, 1.05, -3.36, '#6a5840');
    for (const dx of [-0.32, 0.32]) { cy(g, 0.26, 0.26, 0.07, 4.2 + dx, 1.46, -3.32, '#c8ccd0', { seg: 14, rx: Math.PI / 2 }); cy(g, 0.1, 0.1, 0.09, 4.2 + dx, 1.46, -3.3, '#3a3e46', { seg: 8, rx: Math.PI / 2 }); }
    for (let k = 0; k < 4; k++) cy(g, 0.05, 0.05, 0.05, 4.0 + k * 0.13, 1.1, -3.3, '#e6c25a', { seg: 7, rx: Math.PI / 2 });
    bx(g, 0.3, 0.16, 0.05, 4.2, 1.36, -3.3, '#c83a2c');
    // cots on the right side, cable coils, canvas kit bags
    for (const z of [-3.0, -1.4]) { bx(g, 2.4, 0.16, 1.05, 5.4, 0.42, z, wood); for (const dx of [-1.05, 1.05]) for (const dz of [-0.44, 0.44]) cy(g, 0.035, 0.04, 0.44, 5.4 + dx, 0, z + dz, wood2, { seg: 5 }); bx(g, 2.2, 0.14, 0.95, 5.4, 0.58, z, '#8a9a7a'); bx(g, 0.5, 0.16, 0.8, 4.45, 0.72, z, '#e6dcc4'); }
    to(g, 0.26, 0.065, 4.9, 0.1, -1.0, '#2a2a2a', { rx: Math.PI / 2, ry: 0.5 }); to(g, 0.2, 0.05, 4.95, 0.16, -0.95, '#3a3a3a', { rx: Math.PI / 2, ry: 0.5 });
    // sagging cable line across back wall
    for (let k = 0; k < 14; k++) { const t = k / 13, x = -5.2 + t * 7.0, y = 4.7 - Math.sin(t * Math.PI) * 0.6; cy(g, 0.025, 0.025, 0.56, x, y, -5.3, '#2a2a2a', { seg: 4, rz: 1.3 + Math.cos(t * Math.PI) * 0.4 }); }
    // signal lamp on tripod near left
    for (let k = 0; k < 3; k++) { const a = k * 2.094; cy(g, 0.03, 0.035, 1.5, 3.0 + Math.cos(a) * 0.3, 0, -0.3 + Math.sin(a) * 0.3, '#3a3e44', { seg: 5, rz: Math.cos(a) * 0.18, rx: Math.sin(a) * 0.18 }); }
    cy(g, 0.24, 0.18, 0.42, 3.0, 1.45, -0.3, '#55605a', { seg: 10, rx: Math.PI / 2.6 }); sp(g, 0.2, 3.0, 1.62, -0.14, '#f4f0c8', { mat: glow('#f6f0c8', 1.15), seg: 8 });
  } else if (mode === 'news') {
    // newspaper office: desks with typewriters, pinboard of front pages, press in the far corner
    for (const [dx, dz, rot] of [[-4.1, -3.7, 0.0], [3.9, -3.6, 0.0], [-0.3, -3.9, 0.0]]) {
      table(g, dx, dz, 2.5, 1.1, 0.82, wood); bx(g, 2.65, 0.08, 1.2, dx, 0.82, dz, '#7a5636');
      // typewriter
      bx(g, 0.72, 0.26, 0.5, dx - 0.5, 0.9, dz, '#2e3238'); bx(g, 0.62, 0.12, 0.42, dx - 0.5, 1.16, dz, '#3e444c'); bx(g, 0.5, 0.22, 0.05, dx - 0.5, 1.38, dz - 0.16, '#f4f0e2', { rx: -0.16 });
      for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) sp(g, 0.035, dx - 0.78 + k * 0.08, 1.24 + r * 0.02, dz + 0.16, '#e6dcc4', { seg: 5 });
      // paper stacks, lamp, mug, scattered sheets
      bx(g, 0.5, 0.22, 0.4, dx + 0.5, 0.9, dz, '#f0e8d4'); bx(g, 0.52, 0.04, 0.42, dx + 0.5, 1.02, dz, '#d8cbb0');
      for (let k = 0; k < 3; k++) bx(g, 0.46, 0.02, 0.34, dx + 0.1 + k * 0.25, 0.9, dz + 0.3, '#f6f0e0', { ry: j(0.5) });
      cy(g, 0.05, 0.06, 0.16, dx + 0.95, 0.9, dz + 0.2, '#c96a4a', { seg: 7 });
      cy(g, 0.03, 0.03, 0.7, dx - 1.0, 0.9, dz - 0.3, '#8a7a5a', { seg: 5 }); cn(g, 0.24, 0.2, dx - 1.0, 1.44, dz - 0.3, '#2f6a5a', { seg: 9 }); sp(g, 0.1, dx - 1.0, 1.4, dz - 0.3, '#fff0b8', { mat: glow('#fff0b8', 1.2), seg: 6 });
      bx(g, 0.56, 0.46, 0.5, dx - 0.5, 0, dz - 0.15, wood2); bx(g, 0.6, 0.4, 0.52, dx + 0.55, 0, dz - 0.15, wood2);
    }
    // pinboard of newspapers on the back wall (right side)
    bx(g, 5.2, 2.7, 0.12, 3.6, 2.2, -5.5, '#6a4a2c'); bx(g, 4.95, 2.45, 0.08, 3.6, 2.33, -5.43, '#c9a878');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const nx = 1.95 + c * 1.62, ny = 2.55 + r * 1.08; bx(g, 1.18, 0.86, 0.06, nx, ny, -5.37, '#f2ead6');
      bx(g, 1.0, 0.16, 0.07, nx + 0.09, ny + 0.6, -5.34, '#2a2a30'); for (let k = 0; k < 4; k++) bx(g, 1.0, 0.04, 0.07, nx + 0.09, ny + 0.4 - k * 0.16, -5.34, '#8a8274');
      bx(g, 0.42, 0.34, 0.07, nx - 0.28, ny + 0.14, -5.33, '#b8b0a0'); sp(g, 0.05, nx, ny + 0.8, -5.32, '#c83a2c', { seg: 6 });
    }
    // printing press at left-back (partly hidden behind desk)
    bigPress(g, -5.2, -4.7, 1.03, iron, iron2, wood2);
    // stacked bundles of newspapers tied with string at the right front
    for (let k = 0; k < 3; k++) { bx(g, 0.9, 0.34, 0.66, 5.3, k * 0.34, -2.0, '#efe6d2', { ry: 0.1 * k }); bx(g, 0.94, 0.035, 0.7, 5.3, k * 0.34 + 0.16, -2.0, '#b8905a', { ry: 0.1 * k }); }
  } else {
    // print workshop: big iron press at right-back, typecases, paper stacks, banknote sheets drying on lines
    bigPress(g, 4.05, -4.35, 1.28, iron, iron2, wood2);
    // type cases / composing desk on the left
    table(g, -4.2, -3.5, 3.0, 1.1, 0.86, wood); bx(g, 3.15, 0.1, 1.22, -4.2, 0.86, -3.5, '#7a5636');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) bx(g, 0.46, 0.2, 0.3, -5.45 + c * 0.54, 0.96, -3.72 + r * 0.34, r % 2 ? '#c9b48a' : '#d8c49a');
    for (let k = 0; k < 14; k++) sp(g, 0.04, -5.6 + (k % 5) * 0.54 + j(0.12), 1.16, -3.7 + Math.floor(k / 5) * 0.34, '#3a3a44', { seg: 5 });
    bx(g, 0.72, 0.2, 0.5, -2.95, 0.96, -3.35, '#f0ead8'); bx(g, 0.74, 0.04, 0.52, -2.95, 1.16, -3.35, '#d8ccb2');
    // bundles of banknotes / sheets, ink pots, quills
    for (let k = 0; k < 4; k++) { bx(g, 0.62, 0.16, 0.44, 3.75 + (k % 2) * 0.7, k * 0.16, -3.5 + Math.floor(k / 2) * 0.5, '#e8dcc0'); bx(g, 0.56, 0.17, 0.1, 3.75 + (k % 2) * 0.7, k * 0.16, -3.28 + Math.floor(k / 2) * 0.5, '#4a7a5a', { ry: 0.1 }); }
    for (const [x, z] of [[-2.6, -2.8], [-3.2, -2.5]]) { cy(g, 0.14, 0.17, 0.26, x, 0, z, '#2e3238', { seg: 9 }); cy(g, 0.11, 0.12, 0.05, x, 0.26, z, '#1a1e22', { seg: 9 }); cy(g, 0.015, 0.02, 0.6, x + 0.08, 0.3, z, '#e8dcc0', { seg: 5, rz: -0.3 }); }
    // drying lines with sheets of freshly printed notes, across the back
    for (let i = 0; i < 2; i++) { const y = 4.0 - i * 0.8; bx(g, 11.5, 0.035, 0.04, 0, y, -4.6 + i * 0.2, '#3a2c22'); for (let k = 0; k < 9; k++) { const x = -5.1 + k * 1.26; bx(g, 0.62, 0.74, 0.035, x, y - 0.78, -4.56 + i * 0.2, k % 2 ? '#e6ddc2' : '#cfe0c6', { rz: j(0.08) }); bx(g, 0.5, 0.1, 0.04, x, y - 0.28, -4.54 + i * 0.2, '#2f5a4a'); sp(g, 0.09, x + 0.16, y - 0.52, -4.52 + i * 0.2, '#8a5a3a', { seg: 6 }); } }
    // wooden paper crates + stack of paper reams near right
    for (let k = 0; k < 3; k++) { bx(g, 1.1, 0.42, 0.8, 2.2, k * 0.42, -1.9, '#b8a07a', { ry: 0.14 }); bx(g, 1.0, 0.2, 0.02, 2.2, k * 0.42 + 0.1, -1.48, '#efe6d0', { ry: 0.14 }); }
    // ink barrels at left
    barrel(g, -5.1, -1.7, 0.9, '#4a3628'); barrel(g, -4.5, -1.6, 0.86, '#3e2e22');
  }
  // warm light pool accents (flat painted, crisp)
  blobShadow(g, 0, -3.4, 2.4, 0.8, 0.1);
  return { group: g, update() {} };
}
function bigPress(g, x, z, s, iron, iron2, wood) {
  // chunky 19th-century hand press: base, two iron columns, cross-beam, screw, platen, big star wheel, lever, bed with paper
  bx(g, 2.0 * s, 0.5 * s, 1.3 * s, x, 0, z, wood);
  bx(g, 1.8 * s, 0.26 * s, 1.2 * s, x, 0.5 * s, z, iron2);
  for (const dx of [-0.72 * s, 0.72 * s]) { cy(g, 0.13 * s, 0.16 * s, 2.7 * s, x + dx, 0.5 * s, z, iron, { seg: 8 }); cy(g, 0.2 * s, 0.2 * s, 0.14 * s, x + dx, 2.5 * s, z, iron2, { seg: 8 }); }
  bx(g, 1.95 * s, 0.28 * s, 0.46 * s, x, 3.14 * s, z, iron); bx(g, 2.15 * s, 0.14 * s, 0.6 * s, x, 3.42 * s, z, iron2);
  bx(g, 0.32 * s, 0.9 * s, 0.32 * s, x, 2.3 * s, z, iron2); // screw
  to(g, 0.24 * s, 0.07 * s, x, 2.98 * s, z + 0.32 * s, '#c9a24a', { rx: 0 }); // screw collar
  bx(g, 1.25 * s, 0.16 * s, 0.95 * s, x, 2.12 * s, z, iron); // platen
  // bed + tympan frame with sheet
  bx(g, 1.7 * s, 0.14 * s, 1.05 * s, x + 0.55 * s, 1.36 * s, z + 0.3 * s, wood);
  bx(g, 1.05 * s, 0.05 * s, 0.78 * s, x + 0.75 * s, 1.5 * s, z + 0.3 * s, '#efe6cf');
  for (let k = 0; k < 3; k++) bx(g, 0.8 * s, 0.035 * s, 0.06 * s, x + 0.75 * s, 1.58 * s, z + 0.14 * s + k * 0.16 * s, '#3a5a4a');
  // star wheel (spokes + rim) on the right side
  const wx = x + 1.18 * s, wy = 2.55 * s;
  to(g, 0.62 * s, 0.07 * s, wx, wy, z + 0.1 * s, iron2);
  for (let k = 0; k < 4; k++) bx(g, 0.07 * s, 1.24 * s, 0.07 * s, wx, wy - 0.62 * s, z + 0.1 * s, iron, { rz: k * Math.PI / 4 });
  cy(g, 0.14 * s, 0.14 * s, 0.2 * s, wx, wy - 0.1 * s, z + 0.02 * s, '#c9a24a', { seg: 9, rx: Math.PI / 2 });
  // long lever
  bx(g, 0.1 * s, 1.9 * s, 0.1 * s, x - 1.15 * s, 2.1 * s, z + 0.2 * s, wood, { rz: 0.25 });
  // flywheel small left
  to(g, 0.34 * s, 0.06 * s, x - 1.0 * s, 1.25 * s, z + 0.25 * s, iron2);
  for (let k = 0; k < 3; k++) bx(g, 0.05 * s, 0.66 * s, 0.05 * s, x - 1.0 * s, 0.92 * s, z + 0.25 * s, iron, { rz: k * Math.PI / 3 });
}

// ---------------- Roman camp bakery / kitchen ----------------
export function wBakery(g, o = {}) {
  const wall = o.wall || '#b89a78', wall2 = o.wall2 || '#9a7e60', brick = o.brick || '#b8603c', brick2 = o.brick2 || '#8e432a';
  const wood = o.wood || '#6a4628', wood2 = o.wood2 || '#4a2f1a';
  floorPlane(g, 'brick', o.floor || '#a86a48', o.floor2 || '#8c5638', 22, 16, 0, 0.6, 0, [7, 5]);
  // back stone wall, timber frame, ceiling
  bx(g, 16, 6.8, 0.3, 0, 0, -5.7, wall);
  for (let k = 0; k < 6; k++) bx(g, 16, 0.05, 0.06, 0, 1.0 + k * 0.95, -5.52, wall2, { mul: 0.86 });
  for (let i = 0; i < 13; i++) bx(g, 0.08, 0.9, 0.08, -7.2 + i * 1.2 + (i % 2) * 0.3, 1.0 + ((i * 7) % 5) * 0.95, -5.5, wall2, { mul: 0.8 });
  bx(g, 16, 0.34, 0.5, 0, 5.9, -5.55, wood2); bx(g, 0.3, 6.5, 9.5, -7.0, 0, -1.4, wall2, { mul: 0.84 }); bx(g, 0.3, 6.5, 9.5, 7.0, 0, -1.4, wall2, { mul: 0.84 });
  for (let z = -4.6; z <= 0.8; z += 1.4) bx(g, 14.4, 0.26, 0.3, 0, 6.25, z, wood2);
  // brick oven on the back-left with glowing arched mouth, hood and chimney
  const ox = -3.3, oz = -4.8;
  bx(g, 4.6, 3.6, 1.7, ox, 0, oz, brick); bx(g, 4.8, 0.4, 1.9, ox, 3.6, oz, brick2);
  bx(g, 3.9, 1.2, 1.2, ox, 4.0, oz - 0.15, brick2); bx(g, 1.5, 2.0, 1.0, ox - 0.4, 5.2, oz - 0.2, brick2);
  // arch mouth and fire
  bx(g, 1.9, 1.25, 0.25, ox, 0.35, oz + 0.82, '#2a1a14'); cn(g, 1.05, 0.66, ox, 1.6, oz + 0.8, '#2a1a14', { seg: 12 });
  bx(g, 1.5, 0.75, 0.2, ox, 0.32, oz + 0.9, '#ff7a22', { mat: glow('#ff7a22', 1.08) }); cn(g, 0.8, 0.5, ox, 1.07, oz + 0.9, '#ff8a2a', { mat: glow('#ff8a2a', 1.08), seg: 10 });
  cn(g, 0.38, 0.72, ox - 0.32, 0.32, oz + 0.95, '#ffc23a', { mat: glow('#ffc23a', 1.1), seg: 6 }); cn(g, 0.3, 0.6, ox + 0.28, 0.32, oz + 0.95, '#ffd45a', { mat: glow('#ffd45a', 1.1), seg: 6 });
  for (let k = 0; k < 5; k++) bx(g, 0.72, 0.34, 0.3, ox - 0.78 + k * 0.39, 1.48 + Math.sin(k / 4 * Math.PI) * 0.42, oz + 0.86, brick2, { rz: (k - 2) * 0.28 });
  // oven peels and a long wooden paddle leaning by the oven
  cy(g, 0.035, 0.045, 2.3, ox + 2.35, 0, oz + 0.8, wood, { seg: 5, rz: -0.16 }); bx(g, 0.42, 0.62, 0.07, ox + 2.52, 2.16, oz + 0.82, wood, { rz: -0.16 });
  // bread cooling racks on the right-back wall: wooden shelves full of golden loaves
  bx(g, 4.2, 0.18, 0.55, 3.3, 1.2, -5.3, wood); bx(g, 4.2, 0.18, 0.55, 3.3, 2.15, -5.3, wood); bx(g, 4.2, 0.18, 0.55, 3.3, 3.1, -5.3, wood);
  for (const dx of [-1.9, -0.65, 0.65, 1.9]) bx(g, 0.14, 3.3, 0.14, 3.3 + dx, 0, -5.45, wood2);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) {
    const bx0 = 1.55 + k * 0.58 + (r % 2) * 0.08, by = 1.38 + r * 0.95, col = ['#d89a4a', '#c9853a', '#e0aa58'][(k + r) % 3];
    sp(g, 0.2, bx0, by + 0.14, -5.08, col, { sx: 1.55, sy: 0.8, sz: 0.95, seg: 8 }); bx(g, 0.09, 0.03, 0.22, bx0 - 0.1, by + 0.28, -5.02, '#a86a2a', { rz: 0.5 }); bx(g, 0.09, 0.03, 0.22, bx0 + 0.1, by + 0.28, -5.02, '#a86a2a', { rz: -0.5 });
  }
  // hanging garlic/herb bundles and copper pans
  for (let k = 0; k < 5; k++) { const x = 0.4 + k * 0.85; cy(g, 0.015, 0.015, 0.5, x, 4.6, -5.1, '#c9b48a', { seg: 4 }); sp(g, 0.2, x, 4.0 + (k % 2) * 0.1, -5.1, k % 2 ? '#e6dcc0' : '#8a9a52', { sy: 1.25, seg: 7 }); sp(g, 0.13, x - 0.12, 3.78, -5.08, '#d8cca8', { sy: 1.2, seg: 7 }); }
  for (const x of [-0.9, 0.5, 1.9]) { cy(g, 0.02, 0.02, 0.6, x, 4.9, -4.7, '#3a2c20', { seg: 4 }); cy(g, 0.3, 0.24, 0.12, x, 4.28, -4.7, '#c9833a', { seg: 10 }); bx(g, 0.6, 0.06, 0.06, x + 0.4, 4.3, -4.7, '#8a5a2a'); }
  // central work table with dough, flour dust, rolling pin, bowls, basket of loaves
  table(g, -0.4, -3.65, 4.0, 1.25, 0.88, wood); bx(g, 4.15, 0.08, 1.35, -0.4, 0.88, -3.65, '#c9a87a');
  for (let k = 0; k < 4; k++) sp(g, 0.24, -1.7 + k * 0.58, 1.02, -3.55 + (k % 2) * 0.16, '#f0e2c4', { sy: 0.55, seg: 9 });
  cy(g, 0.05, 0.05, 1.0, -1.4, 1.12, -3.75, '#b88a56', { seg: 7, rz: Math.PI / 2, ry: 0.2 });
  cy(g, 0.32, 0.22, 0.28, 0.55, 0.96, -3.7, '#8a5a3a', { seg: 10 }); sp(g, 0.29, 0.55, 1.2, -3.7, '#f0e4c8', { sy: 0.42, seg: 9 });
  for (let k = 0; k < 3; k++) sp(g, 0.19, 1.15 + k * 0.24, 1.06, -3.72 + (k % 2) * 0.16, '#d89a4a', { sx: 1.55, sy: 0.78, seg: 8 });
  bx(g, 0.9, 0.24, 0.62, 1.7, 0.94, -3.55, '#b8924a'); for (let k = 0; k < 3; k++) { sp(g, 0.16, 1.45 + k * 0.24, 1.2, -3.55, '#dca452', { sx: 1.5, sy: 0.8, seg: 8 }); }
  // flour sacks stacked left, baskets of loaves right
  for (const [x, z, s] of [[-5.2, -3.2, 0.62], [-4.6, -3.35, 0.56], [-4.95, -3.3, 0.5, 1]]) { sp(g, s, x, s * 0.76, z, '#e0d0a8', { sy: 0.86, seg: 9 }); bx(g, 0.16, 0.13, 0.14, x, s * 1.5, z, '#b89a6a'); }
  for (const [x, z] of [[5.0, -2.9], [5.35, -1.9]]) { cy(g, 0.5, 0.38, 0.46, x, 0, z, '#b8904a', { seg: 10 }); for (let k = 0; k < 4; k++) sp(g, 0.17, x - 0.24 + k * 0.16, 0.46 + (k % 2) * 0.06, z + (k - 1.5) * 0.07, '#dca452', { sx: 1.5, sy: 0.8, seg: 8 }); to(g, 0.44, 0.045, x, 0.4, z, '#8a6a32', { rx: Math.PI / 2 }); }
  // warm hanging lamps
  for (const [x, z] of [[-2.4, -2.6], [2.6, -2.6]]) { cy(g, 0.02, 0.02, 0.9, x, 5.2, z, '#2a2018', { seg: 4 }); cn(g, 0.34, 0.26, x, 4.14, z, '#c9682a', { seg: 9 }); sp(g, 0.11, x, 4.04, z, '#ffe6a2', { mat: glow('#ffe6a2', 1.25), seg: 7 }); }
  blobShadow(g, -0.4, -3.45, 2.2, 0.6, 0.14); blobShadow(g, ox, -4.1, 2.1, 0.7, 0.16);
  return { group: g, update() {} };
}

// ---------------- village church interior ----------------
export function wChurch(g, o = {}) {
  const stone = o.stone || '#cdbfa6', stone2 = o.stone2 || '#ab9c84', wood = o.wood || '#6a4628', wood2 = o.wood2 || '#4a2f1c', gold = o.gold || '#d8b04a';
  floorPlane(g, 'stone', o.floor || '#b8ae9c', '#9e9482', 18, 16, 0, 0.6, 0, [6, 5]);
  // stone walls + pointed arches + ceiling
  bx(g, 16, 8.2, 0.3, 0, 0, -5.8, stone);
  for (let k = 0; k < 8; k++) bx(g, 16, 0.06, 0.07, 0, 0.9 + k * 0.9, -5.62, stone2, { mul: 0.85 });
  for (const sx of [-1, 1]) { bx(g, 0.34, 8.2, 9.8, sx * 7.2 - 0.17, 0, -1.3, stone2, { mul: 0.86 }); }
  for (let i = 0; i < 6; i++) bx(g, 0.34, 7.6, 0.42, -6.3 + i * 2.52, 0, -5.5, stone2);
  // wooden pointed ceiling beams
  for (let z = -4.6; z <= 0.8; z += 1.5) {
    bx(g, 14.6, 0.26, 0.28, 0, 7.2, z, wood2);
    bx(g, 7.2, 0.24, 0.28, -3.6, 7.9, z, wood, { rz: -0.42 }); bx(g, 7.2, 0.24, 0.28, 3.6, 7.9, z, wood, { rz: 0.42 });
  }
  // three stained-glass lancet windows (bright colour panels, reading as glowing glass)
  const wx = [-4.0, 0.0, 4.0];
  const pal = [['#c83a3a', '#3a78c8', '#e6b83a', '#3a9a6a', '#8a4a9a'], ['#3a78c8', '#e6b83a', '#c83a3a', '#3a9a6a', '#d87a3a'], ['#e6b83a', '#8a4a9a', '#3a78c8', '#c83a3a', '#3a9a6a']];
  wx.forEach((x, wi) => {
    const w = 1.9, h = 4.2, y0 = 2.3;
    bx(g, w + 0.5, h + 0.6, 0.22, x - (w + 0.5) / 2, y0 - 0.35, -5.6, stone2);
    // pointed top: two stacked slanted panes
    for (let r = 0; r < 7; r++) {
      const rh = h / 7, yy = y0 + r * rh, ww = r === 6 ? w * 0.46 : w;
      for (let c = 0; c < 4; c++) {
        const cw = ww / 4, cx = x - ww / 2 + c * cw;
        bx(g, cw - 0.04, rh - 0.04, 0.16, cx, yy + 0.02, -5.5, pal[wi][(r + c) % 5], { mul: 1.02, mat: glow(pal[wi][(r + c) % 5], 0.96) });
      }
    }
    for (let c = 0; c <= 4; c++) bx(g, 0.06, h, 0.24, x - w / 2 + c * w / 4 - 0.03, y0, -5.44, '#3a2c22');
    for (let r = 0; r <= 7; r++) bx(g, r === 7 ? w * 0.46 : w, 0.06, 0.24, x, y0 + r * h / 7 - 0.03, -5.44, '#3a2c22');
    bx(g, w + 0.55, 0.24, 0.5, x, y0 - 0.55, -5.4, stone2);
  });
  // altar dais, white cloth table, big cross, candles, flower vases
  for (let k = 0; k < 2; k++) bx(g, 4.2 - k * 0.5, 0.22, 2.2 - k * 0.35, 0, k * 0.22, -4.85, k ? '#d8ccb4' : stone2);
  bx(g, 2.8, 0.86, 1.05, 0, 0.44, -4.8, '#f0e8d4'); bx(g, 2.9, 0.16, 1.15, 0, 1.3, -4.8, '#fff8e8'); bx(g, 0.5, 1.05, 0.12, 0, 1.44, -4.96, '#fffaf0'); bx(g, 0.95, 0.2, 0.12, 0, 1.86, -4.96, '#fffaf0'); sp(g, 0.14, 0, 2.3, -4.94, gold, { seg: 7 });
  for (const dx of [-1.0, 1.0]) { cy(g, 0.08, 0.11, 0.68, dx, 1.46, -4.72, '#f4ecd8', { seg: 8 }); sp(g, 0.08, dx, 2.2, -4.72, '#ffd87a', { mat: glow('#ffd87a', 1.25), seg: 6 }); }
  for (const dx of [-0.65, 0.65]) { cy(g, 0.13, 0.18, 0.34, dx, 1.46, -4.65, '#d8b04a', { seg: 8 }); for (let k = 0; k < 5; k++) { const a = k * 1.256; sp(g, 0.1, dx + Math.cos(a) * 0.12, 1.88 + (k % 2) * 0.06, -4.65 + Math.sin(a) * 0.1, k % 2 ? '#e86a7a' : '#f4d05a', { seg: 6 }); } }
  // wooden pews rows left and right, aisle in the middle
  for (const sx of [-1, 1]) for (let r = 0; r < 4; r++) {
    const pz = -3.2 + r * 1.25, px = sx * (2.45 + r * 0.06);
    bx(g, 3.0, 0.14, 0.46, px, 0.56, pz, wood); bx(g, 3.0, 0.62, 0.12, px, 0.62, pz - 0.24, wood2);
    bx(g, 3.0, 0.3, 0.08, px, 0.16, pz - 0.24, wood);
    for (const dx of [-1.35, 1.35]) bx(g, 0.16, 1.25, 0.52, px + dx, 0, pz, wood2);
  }
  // flower garlands arching over the aisle, hung lanterns, side pillars
  for (const z of [-3.6, -1.8]) {
    for (let k = 0; k < 11; k++) { const t = k / 10, x = -3.2 + t * 6.4, y = 4.6 - Math.sin(t * Math.PI) * 1.3; sp(g, 0.22, x, y, z, k % 3 === 0 ? '#3a8a5a' : k % 3 === 1 ? '#e87a8a' : '#f4e8c8', { sy: 0.82, seg: 7 }); }
  }
  for (const x of [-5.8, 5.8]) { column(g, x, -4.3, 5.8, stone, stone2, { r: 0.34, seg: 10 }); bx(g, 1.1, 0.3, 1.1, x, 6.0, -4.3, stone2); }
  for (const [x, z] of [[-2.2, -2.6], [2.2, -2.6]]) { cy(g, 0.02, 0.02, 1.3, x, 6.2, z, '#2a2018', { seg: 4 }); cy(g, 0.2, 0.3, 0.42, x, 4.62, z, '#3a3e46', { seg: 8 }); bx(g, 0.34, 0.5, 0.34, x, 4.48, z, '#ffe2a0', { mat: glow('#ffe2a0', 1.22) }); cn(g, 0.34, 0.22, x, 4.9, z, '#3a3e46', { seg: 8 }); }
  // organ pipes on the right wall, hymn board and offering box
  for (let k = 0; k < 7; k++) { const h = 1.2 + k * 0.28, x = 5.6 + k * 0.21; cy(g, 0.1, 0.12, h, x, 1.3, -5.25, k % 2 ? '#c9c2b2' : '#b8b09e', { seg: 8 }); }
  bx(g, 1.8, 1.3, 0.7, 6.3, 0, -5.35, wood2);
  bx(g, 0.9, 0.7, 0.08, -5.5, 2.4, -5.55, wood2); bx(g, 0.78, 0.58, 0.1, -5.5, 2.46, -5.5, '#2a2622');
  for (let k = 0; k < 3; k++) bx(g, 0.5, 0.04, 0.06, -5.42, 2.56 + k * 0.16, -5.44, '#f0e8d0');
  // soft contact shadows
  blobShadow(g, 0, -4.6, 2.2, 0.7, 0.16); blobShadow(g, -2.5, -2.0, 1.6, 0.6, 0.12); blobShadow(g, 2.5, -2.0, 1.6, 0.6, 0.12);
  return { group: g, update() {} };
}
