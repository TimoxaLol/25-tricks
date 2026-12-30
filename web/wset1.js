// Outdoor painted-diorama worlds, part 1 (camp, steppe, alps, towns, Paris, London, seaside, cove).
import { G, bx, cy, cn, sp, to, M, floorPlane, lit, glow, blobShadow, skyTex, THREE, rng, wallPlane, wallMat } from './wkit.js';
import { house, tower, tent, tree, pine, palm, column, banner, torch, lantern, barrel, crate, table, arch, fortWall, mountain, cloud, shipHull } from './wpieces.js';

export function skyPlane(g, tex) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(0, 6, -17); g.add(m); return m;
}
export function campfire(g, x, z, night = true) {
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; cy(g, 0.1, 0.14, 0.18, x + Math.cos(a) * 0.5, 0, z + Math.sin(a) * 0.32, '#6a6460', { seg: 6 }); }
  bx(g, 0.75, 0.1, 0.12, x, 0.06, z, '#4a3020', { ry: 0.5 }); bx(g, 0.75, 0.1, 0.12, x, 0.06, z, '#3e281a', { ry: -0.5 });
  if (night) { cn(g, 0.28, 0.75, x, 0.1, z, '#ff7a22', { seg: 5 }); cn(g, 0.16, 0.52, x, 0.16, z, '#ffc23a', { seg: 5 }); }
}

// ---------------- desert / steppe war camp ----------------
export function wCamp(g, o = {}) {
  const night = !!o.night;
  const top = o.top || (night ? '#0a1230' : '#2c5a9e'), mid = o.mid || (night ? '#1a2a55' : '#e8a25a'), bot = o.bot || (night ? '#2a3050' : '#f6d29a');
  const sun = o.sun || (night ? '#e8eeff' : '#fff0c0');
  skyPlane(g, skyTex(top, mid, bot, sun, night ? 0.78 : 0.72, 0.22, night ? '#141c38' : '#b46a48', night));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), glow('#f4f0dc', 1.2)); moon.position.set(3.3, 5.2, -16); g.add(moon); }
  else { const disc = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), glow('#fff2c4', 1.2)); disc.position.set(3.2, 4.6, -16); g.add(disc); }
  floorPlane(g, 'sand', night ? '#7a6a58' : '#d9b27a', night ? '#6a5a4c' : '#f0c98e', 34, 26, 0, -3, 0, [8, 6]);
  // dunes and mesas on the horizon
  for (const [x, z, r, h, c] of [[-8, -11, 4.5, 2.6, night ? '#4a4258' : '#c98a56'], [7.5, -12, 5, 3.2, night ? '#3e3850' : '#b87a4a'], [0, -13.5, 7, 2.2, night ? '#484060' : '#d49a62'], [-4, -9, 3, 1.4, night ? '#5a4e60' : '#e0b070'], [4.5, -9.5, 3.4, 1.6, night ? '#544a62' : '#d8a468']]) {
    mountain(g, x, z, r, h, c, null, { flat: false, seg: 8 });
  }
  // tents: commander's pavilion + soldiers' tents
  tent(g, -2.7, -4.4, 1.55, 2.9, o.tent || (night ? '#8a3a34' : '#b8483a'), { stripe: '#e6c26a', flag: o.flag || '#e6c26a', pole: '#4a2e1e' });
  tent(g, -5.0, -5.4, 1.25, 2.3, night ? '#6e5a4a' : '#cdb28a', { flag: o.flag2 || '#3a5a9a' });
  tent(g, 5.0, -5.5, 1.4, 2.5, night ? '#7a6450' : '#d8c098', { flag: o.flag2 || '#3a5a9a' });
  tent(g, 2.9, -4.0, 1.0, 1.9, night ? '#6a5646' : '#c4a67e', { seg: 4 });
  // banners, crates, barrels, supply sacks
  banner(g, -4.0, -2.4, night ? '#8a3a34' : '#b8483a', '#e6c26a', 2.9, 0, '#3e2a1c');
  banner(g, 4.1, -2.6, night ? '#32508a' : '#3f66b0', '#e6c26a', 2.7, 0, '#3e2a1c');
  banner(g, -0.9, -5.7, '#c9a24a', '#8a3a34', 3.2, 0, '#3e2a1c');
  crate(g, -3.55, 0, -2.3, 0.56, '#8a6238'); crate(g, -3.0, 0, -2.45, 0.46, '#9a7040'); crate(g, -3.45, 0.56, -2.35, 0.4, '#7a5630');
  crate(g, 3.5, 0, -2.4, 0.52, '#8a6238'); crate(g, 3.05, 0, -2.55, 0.42, '#9a7040');
  barrel(g, 4.0, -2.15, 1.0, '#6e4a2c'); barrel(g, -4.0, -2.95, 0.9, '#7a5230');
  // sack pile (rice / grain)
  for (const [x, z, s] of [[2.25, -5.0, 0.5], [2.75, -5.1, 0.46], [2.5, -5.1, 0.44]]) { sp(g, s, x, s * 0.72, z, '#e0cfa8', { sy: 0.8 }); bx(g, 0.16, 0.12, 0.14, x, s * 1.35, z, '#b89a6a'); }
  // torch poles and fire
  torch(g, -1.95, -2.9, 1.6); torch(g, 1.95, -2.9, 1.6);
  campfire(g, 0.0, -2.75, night);
  // foreground rocks and grass tufts
  for (const [x, z, s, c] of [[-3.6, 0.4, 0.36, '#b89a6a'], [3.7, -0.3, 0.42, '#a88a5e'], [2.9, 1.1, 0.26, '#c9a878'], [-2.7, 1.2, 0.28, '#b09068']]) sp(g, s, x, s * 0.5, z, c, { sy: 0.55, seg: 7 });
  return { group: g, update(sec) { g.userData.flick = sec; } };
}

// ---------------- green steppe with yurts ----------------
export function wSteppe(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#2a6ac0', o.mid || '#7ab6e8', o.bot || '#d8ecf2', '#fff6d8', 0.75, 0.26, '#7a9ab0', false));
  floorPlane(g, 'steppe', o.ground || '#6fa24a', o.acc || '#8fbe5a', 34, 26, 0, -3, 0, [7, 6]);
  for (const [x, z, r, h, c] of [[-9, -12, 6, 3.2, '#6a92a8'], [8, -13, 7, 4.2, '#5e86a0'], [0, -14.5, 9, 3.0, '#7a9eb2']]) mountain(g, x, z, r, h, c, '#e8f0f6', { seg: 8 });
  for (const [x, z, r] of [[-5, -8, 2.6], [5.5, -8.5, 3], [0, -9.5, 2.2]]) sp(g, r, x, -r * 0.55, z, o.hill || '#4f8a44', { sy: 0.75, seg: 10 });
  // yurts
  tent(g, -2.9, -4.5, 1.55, 2.6, o.yurt || '#e8dcc0', { round: true, col2: o.yurt2 || '#c9483a', pole: '#c9a24a' });
  tent(g, 3.1, -4.8, 1.35, 2.3, o.yurt || '#e4d8bc', { round: true, col2: o.yurt2 || '#3f6ab0', pole: '#c9a24a' });
  tent(g, 5.6, -5.6, 1.1, 1.9, o.yurt || '#d8ccb0', { round: true, col2: '#c9a24a' });
  // banners, campfire, supplies
  banner(g, -4.3, -2.6, o.flag || '#c9483a', '#e6c26a', 2.8, 0, '#4a3222'); banner(g, 4.4, -2.7, o.flag || '#c9483a', '#e6c26a', 2.6, 0, '#4a3222');
  campfire(g, 0.0, -2.75, !!o.night);
  crate(g, -3.6, 0, -2.2, 0.5, '#8a6238'); barrel(g, 3.9, -2.2, 0.9); 
  tree(g, -5.6, -3.1, 0.9, '#4a8a3a', '#3a7430'); tree(g, 6.2, -3.2, 0.8, '#4a8a3a', '#3a7430');
  return { group: g, update() {} };
}

// ---------------- snowy Alps ----------------
export function wSnow(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a74c0', o.mid || '#9cc6ec', o.bot || '#e6f2fa', '#fffbe8', 0.25, 0.22, '#8ea8c4', false));
  floorPlane(g, 'snow', o.ground || '#e4eef4', o.acc || '#f6fbff', 34, 26, 0, -3, 0, [6, 5]);
  for (const [x, z, r, h, c] of [[-7, -11, 5.5, 6.5, '#7a92b0'], [7, -12, 6, 7.5, '#6e86a8'], [0, -14, 8, 6.2, '#8aa2bc'], [-3.2, -9.5, 3.2, 4.6, '#90a8c2'], [4, -9, 3.6, 5.0, '#84a0bc']]) mountain(g, x, z, r, h, c, '#ffffff', { seg: 7 });
  for (const [x, z, s] of [[-4.3, -3.4, 1.05], [-5.4, -4.4, 1.25], [4.6, -3.6, 1.1], [5.6, -4.8, 1.3], [3.6, -5.6, 0.9], [-2.8, -6.0, 1.15]]) pine(g, x, z, s, '#2c5e50', '#387060', '#f2f8fc');
  // boulders
  for (const [x, z, s, c] of [[-2.6, -3.0, 0.55, '#8a96a6'], [2.9, -2.9, 0.5, '#7e8a9c'], [3.3, -2.5, 0.32, '#98a4b2'], [-3.3, -2.2, 0.3, '#94a0b0']]) sp(g, s, x, s * 0.55, z, c, { sy: 0.75, seg: 7 });
  campfire(g, 0.0, -2.75, true);
  return { group: g, update() {} };
}

// ---------------- medieval / ancient town square ----------------
export function wTown(g, o = {}) {
  const night = !!o.night;
  skyPlane(g, skyTex(night ? '#0c1430' : (o.top || '#3a78c8'), night ? '#1a2852' : (o.mid || '#8ec0e8'), night ? '#2a3058' : (o.bot || '#e6e0c8'), night ? '#e6ecff' : ('#fff4d0'), night ? 0.78 : 0.7, 0.24, night ? '#141c36' : '#7a90a0', night));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), glow('#f4f0dc', 1.2)); moon.position.set(3.2, 5.2, -16); g.add(moon); }
  floorPlane(g, o.floorKind || 'cobble', night ? '#6c6a70' : (o.floor || '#b6a894'), night ? '#5c5a60' : (o.floor2 || '#a29480'), 34, 26, 0, -3, 0, [8, 6]);
  const wallA = night ? '#9a8a7a' : (o.wallA || '#e0c8a0'), wallB = night ? '#8a7a6c' : (o.wallB || '#c8a888'), roofA = o.roof || '#a8483a', roofB = o.roof2 || '#4a5a7a', tim = o.timber || '#5a3e2c';
  // row of houses across the back
  house(g, -4.4, -5.8, 2.5, 4.2, 1.6, wallA, roofA, { rows: 2, cols: 2, timber: tim, win: night ? '#ffd27a' : o.win, door: '#4a3222' });
  house(g, -1.4, -6.2, 2.9, 5.2, 1.8, wallB, roofB, { rows: 3, cols: 2, timber: tim, win: night ? '#ffd27a' : o.win, door: '#3e2a1c' });
  house(g, 2.2, -6.0, 2.6, 4.0, 1.6, wallA, roofA, { rows: 2, cols: 2, timber: tim, win: night ? '#ffd27a' : o.win, door: '#4a3222' });
  house(g, 5.1, -5.6, 2.2, 3.6, 1.6, wallB, roofB, { rows: 2, cols: 1, timber: tim, win: night ? '#ffd27a' : o.win, door: '#3e2a1c' });
  // town hall tower
  tower(g, 0.3, -6.6, 0.8, 7.2, o.tower || '#d4bc94', roofB, { band: tim, seg: 8 });
  bx(g, 1.0, 1.0, 0.12, 0.3, 5.6, -5.75, night ? '#ffd98a' : '#f4ead2');
  bx(g, 0.08, 1.0, 0.14, 0.3, 5.6, -5.72, tim); bx(g, 1.0, 0.08, 0.14, 0.3, 6.06, -5.72, tim);
  banner(g, 1.55, -5.6, o.flag || '#c9483a', '#e6c26a', 2.6, 3.3, tim);
  // market stalls
  for (const [sx, col, col2] of [[-3.2, o.awning || '#c9483a', '#f0e6d0'], [3.3, o.awning2 || '#3f6ab0', '#f0e6d0']]) {
    for (const dx of [-0.8, 0.8]) cy(g, 0.05, 0.06, 1.9, sx + dx, 0, -2.7, tim, { seg: 5 });
    for (let k = 0; k < 5; k++) bx(g, 0.38, 0.08, 1.5, sx - 0.76 + k * 0.38, 2.0 - Math.abs(k - 2) * 0.07, -2.7, k % 2 ? col2 : col, { rz: (k - 2) * -0.03 });
    table(g, sx, -2.7, 1.9, 0.8, 0.85, tim);
    for (let k = 0; k < 3; k++) sp(g, 0.13, sx - 0.55 + k * 0.5, 1.0, -2.65, ['#d9483a', '#e6b23a', '#5a9a4a'][k], { seg: 7 });
  }
  // well
  cy(g, 0.62, 0.66, 0.75, 0, 0, -3.9, '#8a8a8a', { seg: 10 }); cy(g, 0.5, 0.5, 0.06, 0, 0.7, -3.9, '#3a5a7a', { seg: 10 });
  for (const dx of [-0.6, 0.6]) cy(g, 0.06, 0.07, 1.7, dx, 0, -3.9, tim, { seg: 5 });
  cn(g, 0.95, 0.55, 0, 1.7, -3.9, roofA, { seg: 4, ry: Math.PI / 4 });
  barrel(g, -4.3, -2.2, 0.95); crate(g, -3.75, 0, -2.15, 0.46); barrel(g, 4.3, -2.2, 0.9); crate(g, 4.05, 0, -2.75, 0.42);
  torch(g, -1.95, -3.0, 1.7); torch(g, 1.95, -3.0, 1.7);
  if (night) { blobShadow(g, 0, -2.75, 1.1, 0.4, 0.2); }
  return { group: g, update() {} };
}

// ---------------- western gold-mining town ----------------
export function wGoldTown(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a78c8', o.mid || '#8ec2ea', o.bot || '#f4e2ba', '#fff2c8', 0.2, 0.22, '#a8845a', false));
  floorPlane(g, 'dirt', o.ground || '#c49a62', o.acc || '#dab078', 34, 26, 0, -3, 0, [7, 6]);
  for (const [x, z, r, h, c] of [[-8, -12, 6, 3.6, '#b0784a'], [8, -13, 7, 4.4, '#a06a42'], [0, -14, 9, 3.2, '#c08856']]) mountain(g, x, z, r, h, c, null, { seg: 8 });
  const wood = '#8a5a34', wood2 = '#6e4526', roof = '#6a4a3a';
  // false-front saloon, hotel, store, bank
  const fronts = [[-4.5, 2.5, 4.0, '#b88a56', 'HOTEL'], [-1.6, 2.6, 4.6, '#c9483a', 'SALOON'], [1.5, 2.4, 3.8, '#d8b878', 'STORE'], [4.4, 2.4, 4.2, '#7a9a8a', 'BANK']];
  for (const [x, w, h, col] of fronts) {
    bx(g, w, h * 0.62, 1.6, x, 0, -6.0, col);
    bx(g, w + 0.2, h * 0.42, 0.35, x, h * 0.6, -5.2, o.wood || '#a8764a');
    bx(g, w + 0.5, 0.22, 0.5, x, h * 1.0, -5.2, '#e6d8b8');
    for (let k = 0; k < 3; k++) bx(g, 0.34, 0.5, 0.08, x - w * 0.28 + k * w * 0.28, h * 0.72, -5.02, '#2a3448');
    for (const dx of [-w / 2 + 0.2, w / 2 - 0.2]) cy(g, 0.06, 0.07, 2.0, x + dx, 0, -5.0, wood2, { seg: 5 });
    bx(g, w * 0.98, 0.08, 1.5, x, 2.0, -5.1, roof, { rz: 0.05 });
    bx(g, w * 0.26, h * 0.42, 0.12, x, 0, -5.16, wood2);
    // sign board (painted bright, no text)
    bx(g, w * 0.66, 0.34, 0.08, x, h * 0.83, -5.0, '#f0e2c0'); bx(g, w * 0.5, 0.1, 0.1, x, h * 0.83 + 0.12, -4.98, '#3a2a20');
  }
  // mine headframe and water tower on the flanks
  for (const dx of [-0.7, 0.7]) cy(g, 0.06, 0.08, 3.6, -7.2 + dx * 0.5, 0, -7.5 + dx, wood2, { seg: 5, rz: dx * 0.18 });
  cy(g, 0.48, 0.55, 1.7, 7.0, 0, -6.2, wood, { seg: 9 }); cn(g, 0.8, 0.6, 7.0, 1.7, -6.2, roof, { seg: 8 });
  for (const dx of [-0.4, 0.4]) cy(g, 0.06, 0.07, 1.2, 7.0 + dx, 0, -6.2, wood2, { seg: 5 });
  // wagon, barrels, crates, cacti, water trough
  bx(g, 1.5, 0.5, 0.8, -3.7, 0.35, -2.6, wood, { rz: 0.04 }); bx(g, 1.2, 0.35, 0.7, -3.7, 0.85, -2.6, '#b88a56');
  for (const dx of [-0.55, 0.55]) to(g, 0.3, 0.07, -3.7 + dx, 0.32, -2.25, wood2);
  barrel(g, 3.9, -2.2, 0.95); barrel(g, 4.4, -2.5, 0.9); crate(g, -3.95, 0, -2.05, 0.5, '#a8764a'); crate(g, 3.55, 0, -2.95, 0.44, '#9a6a40');
  for (const [x, z, s] of [[-5.5, -3.2, 1.0], [5.6, -3.1, 0.85]]) { cy(g, 0.13 * s, 0.15 * s, 1.6 * s, x, 0, z, '#4f8a52', { seg: 7 }); bx(g, 0.14 * s, 0.7 * s, 0.3 * s, x - 0.32 * s, 0.8 * s, z, '#4f8a52', { rz: 0.5 }); bx(g, 0.14 * s, 0.6 * s, 0.3 * s, x + 0.32 * s, 0.65 * s, z, '#4f8a52', { rz: -0.5 }); }
  torch(g, -1.95, -2.9, 1.7); torch(g, 1.95, -2.9, 1.7);
  return { group: g, update() {} };
}

// ---------------- Paris: Eiffel tower plaza ----------------
export function wParis(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a74c4', o.mid || '#98c4e8', o.bot || '#f0e0c8', '#fff2d0', 0.76, 0.22, '#8898a8', false));
  floorPlane(g, 'cobble', o.ground || '#b8ac9c', o.acc || '#a4988a', 34, 26, 0, -3, 0, [8, 6]);
  // Eiffel tower (stylised iron lattice, warm brown)
  const ir = o.iron || '#7a5a42', ir2 = o.iron2 || '#9a7454';
  const by = 0, bz = -7.6;
  for (const [dx, dz, r] of [[-1.9, 0.5, 0.3], [1.9, 0.5, 0.3], [-1.5, -0.7, 0.26], [1.5, -0.7, 0.26]]) bx(g, 0.6, 2.8, 0.6, dx, by, bz + dz, ir, { ry: dx > 0 ? 0.1 : -0.1 });
  bx(g, 4.6, 0.3, 1.7, 0, 2.8, bz, ir2); bx(g, 4.9, 0.12, 1.9, 0, 2.8, bz, ir);
  for (const dx of [-0.6, 0.6]) bx(g, 0.2, 2.4, 0.2, dx, 2.8, bz, ir, { rz: dx > 0 ? 0.08 : -0.08 });
  bx(g, 2.4, 0.26, 1.2, 0, 5.2, bz, ir2); bx(g, 2.7, 0.1, 1.4, 0, 5.2, bz, ir);
  bx(g, 0.8, 2.4, 0.8, 0, 5.4, bz, ir); bx(g, 1.0, 0.22, 0.95, 0, 7.8, bz, ir2);
  cy(g, 0.12, 0.3, 1.9, 0, 8.0, bz, ir, { seg: 8 }); cy(g, 0.03, 0.03, 0.9, 0, 9.9, bz, ir2, { seg: 5 });
  // lattice X braces (flat boxes across legs)
  for (let k = 0; k < 4; k++) for (const sx of [-1, 1]) bx(g, 0.1, 1.25, 0.1, sx * (1.2 - k * 0.2), 0.35 + k * 0.62, bz + 0.52, ir, { rz: sx * 0.72 });
  // Haussmann buildings left and right
  const cream = o.cream || '#ead8b8', roof = o.roof || '#6a7a92', balc = '#3a3a44';
  for (const [x, z, w, h, d, c] of [[-5.6, -5.6, 2.7, 5.6, 1.6, cream], [5.6, -5.6, 2.7, 5.4, 1.6, '#e4d0ac'], [-8.0, -6.4, 2.2, 5.0, 1.6, '#dcc8a4'], [8.0, -6.4, 2.2, 5.0, 1.6, cream]]) {
    house(g, x, z, w, h, d, c, roof, { rows: 3, cols: 2, win: '#f8e6b8', frame: '#5a4a3c', door: '#3a4a5a', roof: roof });
    for (let r = 0; r < 3; r++) { bx(g, w * 0.96, 0.07, 0.24, x, h * 0.34 + r * h * 0.2 - 0.1, z + d / 2 + 0.1, balc); bx(g, w * 0.96, 0.16, 0.05, x, h * 0.34 + r * h * 0.2, z + d / 2 + 0.2, balc); }
  }
  // street lamps, café tables, trees, kiosk
  for (const x of [-2.7, 2.7]) { cy(g, 0.045, 0.07, 2.8, x, 0, -3.3, '#2c2c36', { seg: 6 }); bx(g, 0.3, 0.42, 0.3, x, 2.8, -3.3, '#ffe6a8', { mat: glow('#ffe6a8', 1.15) }); cn(g, 0.22, 0.2, x, 3.22, -3.3, '#2c2c36', { seg: 4 }); }
  for (const [x, z] of [[-3.3, -2.55], [3.3, -2.55]]) { table(g, x, z, 0.8, 0.8, 0.72, '#e8e0d0'); cy(g, 0.04, 0.05, 0.7, x, 0, z, '#3a3a42', { seg: 5 }); to(g, 0.24, 0.03, x - 0.65, 0.42, z, '#c9483a'); cy(g, 0.03, 0.03, 0.42, x - 0.65, 0, z, '#3a3a42', { seg: 5 }); to(g, 0.24, 0.03, x + 0.65, 0.42, z, '#3f6ab0'); cy(g, 0.03, 0.03, 0.42, x + 0.65, 0, z, '#3a3a42', { seg: 5 }); }
  for (const [x, z, s] of [[-4.6, -3.0, 1.05], [4.6, -3.0, 1.0]]) { cy(g, 0.1, 0.13, 1.8, x, 0, z, '#5a4632', { seg: 6 }); sp(g, 0.8 * s, x, 2.35, z, '#4a8a48', { sy: 0.95 }); sp(g, 0.6 * s, x - 0.4, 2.1, z + 0.1, '#3e7a40', { sy: 0.9 }); sp(g, 0.6 * s, x + 0.42, 2.15, z + 0.1, '#3e7a40', { sy: 0.9 }); }
  // green newspaper kiosk
  cy(g, 0.65, 0.7, 1.2, 0.0, 0, -4.2, '#2f5a4a', { seg: 8 }); cn(g, 0.95, 0.65, 0.0, 1.2, -4.2, '#3a6a56', { seg: 8 }); bx(g, 1.1, 0.5, 0.3, 0.0, 1.55, -4.2, '#f0e0b8');
  return { group: g, update() {} };
}

// ---------------- 1940s London street (Operation Fortitude) ----------------
export function wLondon(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#5a6e88', o.mid || '#98a8b8', o.bot || '#d8d0c0', '#f4e8c8', 0.3, 0.22, '#6a6a78', false));
  floorPlane(g, 'cobble', o.ground || '#8a8a8e', o.acc || '#78787c', 34, 26, 0, -3, 0, [8, 6]);
  const brick = o.brick || '#9a5a44', brick2 = o.brick2 || '#7a4a3c', stone = o.stone || '#c8bca8';
  // brick terrace blocks
  for (const [x, z, w, h, d, c] of [[-4.6, -5.8, 3.4, 6.2, 1.8, brick], [-1.2, -6.1, 3.2, 5.0, 1.8, brick2], [2.3, -5.9, 3.2, 5.6, 1.8, brick], [5.4, -5.6, 2.8, 5.0, 1.8, brick2]]) {
    bx(g, w, h, d, x, 0, z, c);
    wallPlane(g, 'brick', c, o.acc || '#8a5040', w, h, x, h / 2, z + d / 2 + 0.01, w / 2.2, h / 2.2);
    bx(g, w + 0.2, 0.24, d + 0.2, x, h, z, stone);
    for (let r = 0; r < 3; r++) for (let cI = 0; cI < 2; cI++) {
      const wx = x + (cI - 0.5) * w * 0.5, wy = h * 0.28 + r * h * 0.22;
      bx(g, w * 0.2, h * 0.15, 0.08, wx, wy, z + d / 2 + 0.04, (r + cI) % 3 === 0 ? '#2a3a50' : '#f4dfa0', { mul: 1.02 });
      bx(g, w * 0.24, 0.09, 0.14, wx, wy - 0.07, z + d / 2 + 0.06, stone); bx(g, 0.07, h * 0.15, 0.1, wx, wy, z + d / 2 + 0.06, '#3a3a40');
    }
  }
  // Big Ben silhouette in the distance (left)
  bx(g, 1.4, 8.6, 1.2, -3.8, 0, -11.5, '#6a5e58'); bx(g, 1.2, 1.2, 1.25, -3.8, 8.6, -11.5, '#f4e2b0', { mat: glow('#f4e2b0', 1.1) }); cn(g, 0.95, 2.2, -3.8, 9.8, -11.5, '#4a4448', { seg: 4, ry: Math.PI / 4 });
  // lamp posts with blackout shades
  for (const x of [-2.2, 2.2]) { cy(g, 0.05, 0.08, 3.2, x, 0, -3.2, '#22222a', { seg: 6 }); bx(g, 0.34, 0.36, 0.34, x, 3.2, -3.2, '#3a3a44'); bx(g, 0.4, 0.1, 0.4, x, 3.56, -3.2, '#22222a'); bx(g, 0.22, 0.22, 0.04, x, 3.25, -3.0, '#ffe6a8', { mat: glow('#ffe6a8', 1.2) }); }
  // inflatable rubber tanks (olive drab) at left & right
  for (const [x, z, s, col] of [[3.35, -3.2, 1.0, o.tank || '#6a7450'], [-3.45, -3.5, 0.92, o.tank2 || '#75805a']]) {
    bx(g, 1.6 * s, 0.5 * s, 0.95 * s, x, 0.32 * s, z, col, { });
    bx(g, 1.15 * s, 0.34 * s, 0.8 * s, x - 0.05 * s, 0.82 * s, z, col);
    sp(g, 0.34 * s, x - 0.06 * s, 1.02 * s, z, col, { sy: 0.8 });
    cy(g, 0.07 * s, 0.09 * s, 1.0 * s, x + 0.45 * s, 0.95 * s, z, col, { seg: 6, rz: -0.9 });
    for (const dx of [-0.55, 0.55]) for (const dz of [-0.5, 0.5]) cy(g, 0.24 * s, 0.24 * s, 0.16 * s, x + dx * s, 0.0, z + dz * s * 0.6, '#2e2e30', { seg: 9, rz: Math.PI / 2 });
  }
  // sandbags + radio mast + crates
  for (let i = 0; i < 5; i++) { sp(g, 0.3, -1.8 + i * 0.42, 0.16 + (i % 2) * 0.26, -4.3, '#c2b08a', { sy: 0.55, sx: 1.3, seg: 7 }); }
  cy(g, 0.03, 0.05, 5.2, 1.2, 0, -5.0, '#3a3a42', { seg: 5 }); bx(g, 1.2, 0.05, 0.05, 1.2, 4.7, -5.0, '#3a3a42'); bx(g, 0.05, 0.05, 0.9, 1.2, 4.2, -5.0, '#3a3a42');
  crate(g, -3.9, 0, -2.2, 0.52, '#6e5a3a'); crate(g, 3.95, 0, -2.2, 0.46, '#6e5a3a'); barrel(g, 4.35, -2.7, 0.9, '#5a5038');
  return { group: g, update() {} };
}

// ---------------- seaside promenade town ----------------
export function wHarborTown(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#2e72c4', o.mid || '#86c2ee', o.bot || '#d8eef8', '#fff8dc', 0.78, 0.2, '#4a88a8', false));
  // sea horizon + water plane behind the promenade
  floorPlane(g, 'water', o.sea || '#2a7aa8', o.sea2 || '#1e6a98', 40, 14, 0, -11, 0.02, [8, 3]);
  wallPlane(g, 'stone', o.wall || '#c8bca4', o.wall2 || '#b8ac94', 40, 1.0, 0, 0.5, -5.0, 14, 1);
  floorPlane(g, 'plank', o.prom || '#c8b08a', o.prom2 || '#b89e78', 34, 22, 0, 2, 0, [8, 6]);
  // pastel townhouses row
  const cols = [o.h1 || '#f2c8a8', o.h2 || '#a8d0d8', o.h3 || '#f0e0b0', o.h4 || '#e8a8a0'];
  const xs = [-4.8, -2.6, -0.4, 1.8, 4.0, 5.9];
  xs.forEach((x, i) => {
    const h = 4.0 + ((i * 7) % 3) * 0.9, w = 2.1;
    house(g, x, -5.9, w, h, 1.4, cols[i % 4], o.roof || '#6a4a4a', { rows: 2, cols: 2, win: '#f8ecc4', frame: '#ffffff', door: '#3a5a6a' });
    if (i % 2 === 0) { bx(g, w * 0.5, 0.5, 0.3, x, h * 0.35, -5.0, '#ffffff'); bx(g, w * 0.5 + 0.16, 0.08, 0.4, x, h * 0.35 + 0.5, -5.0, o.h4 || '#e8a8a0'); }
  });
  // railings along the promenade edge
  for (const x of [-5, -3.6, -2.2, 2.2, 3.6, 5]) cy(g, 0.035, 0.045, 1.0, x, 0, -4.2, '#f4f0e6', { seg: 5 });
  bx(g, 7.6, 0.07, 0.07, 3.3, 0.95, -4.2, '#f4f0e6'); bx(g, 7.6, 0.05, 0.05, 3.3, 0.5, -4.2, '#f4f0e6');
  // lamps, benches, planters, deck chairs
  for (const x of [-2.6, 2.6]) { cy(g, 0.045, 0.07, 2.9, x, 0, -3.1, '#2a3a4a', { seg: 6 }); bx(g, 0.32, 0.42, 0.32, x, 2.9, -3.1, '#fff0c0', { mat: glow('#fff0c0', 1.15) }); cn(g, 0.24, 0.22, x, 3.32, -3.1, '#2a3a4a', { seg: 4 }); }
  for (const x of [-3.6, 3.6]) { bx(g, 1.3, 0.1, 0.45, x, 0.45, -2.9, '#8a5a3a'); bx(g, 1.3, 0.55, 0.08, x, 0.5, -3.15, '#8a5a3a'); for (const dx of [-0.5, 0.5]) bx(g, 0.1, 0.45, 0.4, x + dx, 0, -2.9, '#3a3a42'); }
  for (const [x, c] of [[-1.7, '#e8b040'], [1.7, '#3a8a96']]) { bx(g, 0.9, 0.08, 0.7, x, 0.36, -3.5, c, { rz: 0.15 }); bx(g, 0.9, 0.7, 0.08, x, 0.4, -3.85, c, { rx: -0.3 }); }
  // beach umbrella and gulls
  cy(g, 0.04, 0.05, 2.3, -5.7, 0, -2.6, '#e8e0d0', { seg: 5 }); for (let k = 0; k < 6; k++) cn(g, 0.28, 0.3, -5.7 + Math.cos(k * 1.047) * 0.55, 2.25 - 0.08, -2.6 + Math.sin(k * 1.047) * 0.55, k % 2 ? '#e85a4a' : '#fff4e0', { seg: 3 });
  cloud(g, -3.4, 5.4, -8, 0.8, '#ffffff'); cloud(g, 3.2, 5.9, -9, 0.9, '#ffffff'); cloud(g, 0.2, 6.5, -10, 0.7, '#f4f8ff');
  return { group: g, update() {} };
}

// ---------------- pirate cove / ancient harbour with ships ----------------
export function wCove(g, o = {}) {
  const night = !!o.night;
  skyPlane(g, skyTex(o.top || (night ? '#0a1230' : '#2c5a9e'), o.mid || (night ? '#1a2a55' : '#e89a5a'), o.bot || (night ? '#2a3050' : '#f6d29a'), night ? '#eef2ff' : '#fff0c0', 0.74, 0.24, night ? '#141c38' : '#7a5a52', night));
  floorPlane(g, 'water', o.sea || (night ? '#1a3660' : '#2a7aa8'), o.sea2 || (night ? '#12284a' : '#1e6a98'), 44, 30, 0, -5, 0.0, [9, 6]);
  // cliff arms framing the cove
  for (const [x, z, r, h, c] of [[-8.5, -9, 4.6, 4.8, o.cliff || '#7a6a5a'], [8.4, -10, 4.8, 5.4, o.cliff2 || '#6e5e52'], [-6.6, -6.5, 2.6, 3.0, '#8a7866'], [6.8, -6.8, 2.4, 2.8, '#7e6c5c']]) mountain(g, x, z, r, h, c, null, { seg: 8 });
  // wooden jetty (foreground deck) with posts
  floorPlane(g, 'deck', o.dock || '#a8885e', o.dock2 || '#907250', 15, 7.5, 0, 0.4, 0.16, [6, 4]);
  bx(g, 15, 0.22, 0.28, 0, 0.0, 4.1, '#5a4028'); bx(g, 15, 0.22, 0.28, 0, 0.0, -3.25, '#5a4028');
  for (let i = 0; i < 7; i++) { cy(g, 0.11, 0.12, 0.55, -6 + i * 2, 0.0, 4.1, '#4a3424', { seg: 6 }); cy(g, 0.11, 0.12, 0.8, -6 + i * 2, 0.0, -3.25, '#4a3424', { seg: 6 }); }
  // ships at anchor
  shipHull(g, -3.9, 0.0, -6.6, 1.25, o.hull || '#4a3020', '#c9a24a', o.sail || '#efe6d0', o.sail2 || null, { depth: 1.4 });
  shipHull(g, 3.6, 0.0, -7.6, 1.05, o.hull2 || '#3e2a1c', '#b88a3a', o.sailB || '#e6d8c0', null, { depth: 1.4 });
  // lighthouse on the cliff
  cy(g, 0.3, 0.42, 2.6, 6.9, 1.9, -7.4, '#f0e6d6', { seg: 8 }); cy(g, 0.36, 0.38, 0.5, 6.9, 3.0, -7.4, o.light || '#c9483a', { seg: 8 }); bx(g, 0.56, 0.55, 0.56, 6.9, 4.5, -7.4, '#fff2b8', { mat: glow('#fff2b8', 1.2) }); cn(g, 0.5, 0.55, 6.9, 5.05, -7.4, '#3a3a44', { seg: 8 });
  // barrels, crates, rope coils, hawser
  barrel(g, -5.2, -2.2, 1.0); barrel(g, -5.75, -2.55, 0.92); crate(g, -4.6, 0.16, -2.55, 0.55, '#8a6238'); crate(g, 5.1, 0.16, -2.6, 0.55, '#8a6238'); crate(g, 5.65, 0.16, -2.3, 0.42, '#9a7040');
  for (const [x, z, r] of [[4.5, -2.2, 0.3], [5.0, -1.9, 0.24]]) { to(g, r, 0.07, x, 0.25, z, '#c9a878', { rx: Math.PI / 2 }); to(g, r * 0.7, 0.06, x, 0.36, z, '#b89868', { rx: Math.PI / 2 }); }
  if (night) { torch(g, -3.2, -2.8, 1.8); torch(g, 3.2, -2.8, 1.8); const moon = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), glow('#f4f0dc', 1.2)); moon.position.set(-3.2, 5.2, -16); g.add(moon); }
  cloud(g, -4, 5.6, -12, 1.0, night ? '#5a6a90' : '#ffffff'); cloud(g, 4.2, 6.0, -13, 1.1, night ? '#5a6a90' : '#f8f8ff');
  return { group: g, update() {} };
}
