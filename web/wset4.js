// v2 painted-diorama worlds, part 2: pirate sea cave, 1940s army depot, excavation site,
// battle plain, alpine rock pass, thatched village and desert canyon.
import { G, bx, cy, cn, sp, to, M, floorPlane, lit, glow, blobShadow, skyTex, wallPlane, wallMat, THREE, rng } from './wkit.js';
import { house, tower, tent, tree, pine, palm, column, banner, torch, lantern, barrel, crate, table, arch, fortWall, mountain, cloud, shipHull } from './wpieces.js';
import { skyPlane, campfire } from './wset1.js';

const R = rng(5151);
const rnd = (a = 1) => (R() - 0.5) * 2 * a;
function rock(g, x, y, z, r, col, o = {}) { return M(g, new THREE.IcosahedronGeometry(r, o.det ?? 1), col, x, y, z, { sx: o.sx ?? 1, sy: o.sy ?? 1, sz: o.sz ?? 1, ry: o.ry ?? rnd(0.8), rx: o.rx ?? rnd(0.25) }); }
function snowCap(g, x, y, z, r, o = {}) { return M(g, new THREE.IcosahedronGeometry(r, 1), o.col || '#f4f9fd', x, y, z, { sx: (o.sx ?? 1) * 1.05, sy: 0.34, sz: (o.sz ?? 1) * 1.05, ry: rnd(0.6) }); }
function bunting(g, x0, x1, y, z, n, c1, c2) {
  bx(g, x1 - x0, 0.03, 0.03, (x0 + x1) / 2, y, z, '#5a4a3a');
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, yy = y - Math.sin(t * Math.PI) * 0.35; cn(g, 0.13, 0.26, x, yy - 0.3, z, i % 2 ? c1 : c2, { seg: 3, ry: Math.PI / 2, rz: 0 }); }
}
function crateStack(g, x, z, n, s = 0.55, col = '#8a6a3a') {
  const pos = [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]]; for (let i = 0; i < Math.min(n, 5); i++) crate(g, x + (pos[i][0] - 0.5) * s * 1.05, 0, z + (pos[i][1] - 0.5) * s * 1.05, s, col);
  if (n > 5) for (let i = 0; i < Math.min(n - 5, 3); i++) crate(g, x + (pos[i][0] - 0.5) * s * 1.05, s, z + (pos[i][1] - 0.5) * s * 1.05, s * 0.92, col, { band: '#c9b48a' });
}

// ---------------- pirate sea cave (hideout / anchorage) ----------------
export function wCave(g, o = {}) {
  const night = !!o.night;
  const rockA = o.rock || (night ? '#4e4652' : '#7a6a5e'), rockB = o.rock2 || (night ? '#3e3844' : '#66584e'), rockC = o.rock3 || (night ? '#5a505c' : '#8c7868');
  const sand = o.sand || (night ? '#6e5e54' : '#c9a878');
  // opening onto the sea at the back: sky panel + water + bright headland silhouette
  const skyCols = night ? ['#081226', '#162a4e', '#2e3e66'] : ['#2e6cc0', '#7cb8e6', '#dcecf2'];
  const skyT = skyTex(skyCols[0], skyCols[1], skyCols[2], night ? '#e8eeff' : '#fff2c8', 0.68, 0.28, night ? '#0e1830' : '#3e6e92', night);
  const sp0 = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), new THREE.MeshBasicMaterial({ map: skyT })); sp0.position.set(0, 5.0, -16.5); g.add(sp0);
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.8, 22), glow('#f4f0dc', 1.22)); moon.position.set(2.6, 5.6, -16.0); g.add(moon); }
  else { const sun = new THREE.Mesh(new THREE.CircleGeometry(0.9, 22), glow('#fff2c4', 1.2)); sun.position.set(2.8, 5.2, -16.0); g.add(sun); }
  // sea seen through the mouth and a distant rock arch / ship
  floorPlane(g, 'water', night ? '#183a66' : '#2278ac', night ? '#122e55' : '#1a6c9c', 30, 12, 0.5, -10.6, 0.02, [6, 3]);
  shipHull(g, -3.0, 0.05, -12.4, 0.62, night ? '#2a221e' : '#4a3020', '#c9a24a', night ? '#b8b2a2' : '#f0e6d0', null, { depth: 1.3 });
  // cave floor: warm sand with flat shadows
  floorPlane(g, 'sand', sand, night ? '#5e5048' : '#dcb884', 20, 14, 0, 1.0, 0, [7, 5]);
  // low rock sill across the mouth with a gap of sea above it
  for (let i = 0; i < 9; i++) rock(g, -4.2 + i * 1.05, 0.05, -7.2 - (i % 2) * 0.25, 0.75, i % 2 ? rockB : rockA, { sx: 1.35, sy: 0.55, sz: 0.9 });
  // left and right cave walls: stacked giant boulders, denser toward the front
  for (const sx of [-1, 1]) {
    for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
      const x = sx * (3.05 + k * 0.82 + (r % 2) * 0.28), y = 0.5 + r * 1.28 + rnd(0.18), z = -6.4 + k * 1.35 + rnd(0.25);
      const r0 = 1.05 + k * 0.12;
      rock(g, x, y, z, r0, [rockA, rockB, rockC][(k + r) % 3], { sx: 1.0, sy: 1.0 + (r % 2) * 0.16, sz: 1.1 });
    }
  }
  // cave ceiling: hanging rock masses + stalactites, leaving a high arch over the mouth
  for (let i = 0; i < 9; i++) { const x = -5.4 + i * 1.36, z = -4.3 + (i % 3) * 0.5; rock(g, x, 6.5 + (i % 2) * 0.35, z, 1.35, i % 2 ? rockB : rockA, { sx: 1.25, sy: 0.95, sz: 1.3 }); }
  for (let i = 0; i < 7; i++) { const x = -4.4 + i * 1.48; cn(g, 0.42, 1.5 + (i % 2) * 0.55, x, 4.7, -5.7 + (i % 2) * 0.4, rockB, { seg: 6, rx: 3.14 }); }
  rock(g, 0, 5.55, -6.6, 1.9, rockA, { sx: 2.2, sy: 0.7, sz: 0.9 });
  // torches on the walls (animated flames by scene time tick)
  const flames = [];
  for (const [x, y, z] of [[-2.9, 3.0, -5.6], [2.9, 3.0, -5.6], [-4.0, 2.6, -2.4], [4.0, 2.6, -2.4]]) {
    cy(g, 0.07, 0.1, 0.6, x, y - 0.3, z, '#3a2a1c', { seg: 6, rz: x < 0 ? -0.3 : 0.3 });
    const f1 = M(g, new THREE.ConeGeometry(0.22, 0.62, 5), '#ff8426', x, y + 0.42, z); f1.material = glow('#ff8426', 1.05);
    const f2 = M(g, new THREE.ConeGeometry(0.11, 0.42, 5), '#ffd04a', x, y + 0.48, z); f2.material = glow('#ffd04a', 1.1);
    flames.push([f1, f2]);
  }
  // treasure chest (right-back, open with gold), stacked loot, barrels, rum bottles
  const chestX = 2.55, chestZ = -4.35;
  bx(g, 1.15, 0.62, 0.72, chestX, 0.02, chestZ, '#6e4628'); bx(g, 1.2, 0.2, 0.78, chestX, 0.62, chestZ, '#8a5a30');
  bx(g, 1.15, 0.32, 0.72, chestX, 0.8, chestZ - 0.28, '#7e5230', { rx: -0.95 });
  for (const dx of [-0.45, 0.45]) bx(g, 0.12, 0.84, 0.8, chestX + dx, 0, chestZ, '#e6b84a');
  for (let i = 0; i < 16; i++) sp(g, 0.15, chestX - 0.42 + (i % 6) * 0.17 + rnd(0.05), 0.68 + (i % 3) * 0.07, chestZ + 0.2 - (i % 4) * 0.1 + rnd(0.05), ['#f4c84a', '#e6b43a', '#ffd45a'][i % 3], { sy: 0.42, seg: 7 });
  bx(g, 0.5, 0.28, 0.08, chestX - 0.4, 0.72, chestZ + 0.24, '#ffd65a'); sp(g, 0.1, chestX - 0.4, 1.0, chestZ + 0.24, '#e85a4a', { seg: 7 });
  barrel(g, 2.9, -2.4, 1.05, '#6a462a'); barrel(g, 2.3, -2.15, 0.92, '#7a5232'); crate(g, 3.3, 0, -3.3, 0.62, '#8a6238'); crate(g, 3.35, 0.62, -3.3, 0.5, '#9a7040');
  // captain's table with map, spyglass, bottle and lantern (left-back)
  table(g, -2.25, -4.25, 2.2, 0.95, 0.86, '#5a3c24');
  bx(g, 1.4, 0.035, 0.84, -2.25, 0.9, -4.25, '#e8d6a8', { ry: 0.16 });
  bx(g, 1.0, 0.03, 0.04, -2.25, 0.92, -4.25, '#b8382c', { ry: 0.32 });
  cy(g, 0.07, 0.09, 0.5, -1.55, 0.94, -4.2, '#c9a24a', { seg: 8, rz: Math.PI / 2 }); cy(g, 0.055, 0.055, 0.06, -1.28, 1.18, -4.22, '#3a6a8a', { seg: 8, rz: Math.PI / 2 });
  cy(g, 0.07, 0.09, 0.34, -2.95, 0.9, -4.0, '#3a6a4a', { seg: 8 }); sp(g, 0.06, -2.95, 1.28, -4.0, '#c9853a', { seg: 6 });
  // hanging net with glass floats, string of lanterns, ship's wheel and anchor
  for (let i = 0; i < 9; i++) { const x = 2.6 + (i % 3) * 0.38, y = 4.3 - Math.floor(i / 3) * 0.34 + (i % 2) * 0.05; bx(g, 0.03, 0.38, 0.03, x, y, -5.9, '#c9b078', { rz: 0.75 }); bx(g, 0.03, 0.38, 0.03, x + 0.14, y, -5.9, '#c9b078', { rz: -0.75 }); }
  for (let i = 0; i < 5; i++) sp(g, 0.16, 2.65 + (i % 3) * 0.42, 3.9 - Math.floor(i / 3) * 0.36, -5.84, i % 2 ? '#e8873a' : '#5fb6c2', { seg: 8 });
  to(g, 0.58, 0.08, -2.6, 2.0, -5.55, '#6a4524'); cy(g, 0.16, 0.16, 0.16, -2.6, 1.92, -5.5, '#8a5a30', { seg: 10, rx: Math.PI / 2 });
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; bx(g, 0.07, 1.5, 0.07, -2.6, 1.25, -5.5, '#7a5230', { rz: a }); }
  // anchor leaning near the mouth
  cy(g, 0.07, 0.09, 1.7, -3.5, 0.25, -5.8, '#55606a', { seg: 7, rz: 0.3 }); to(g, 0.46, 0.08, -3.02, 0.55, -5.85, '#55606a', { arc: Math.PI, rz: 0.3 + Math.PI }); bx(g, 0.9, 0.09, 0.09, -3.42, 1.52, -5.78, '#4a555e', { rz: 0.3 });
  // rope coil + bucket near center-right, skull on a post at left
  to(g, 0.34, 0.09, 1.7, 0.12, -1.65, '#c9a86a', { rx: Math.PI / 2 }); to(g, 0.24, 0.08, 1.7, 0.23, -1.65, '#b89a5a', { rx: Math.PI / 2 }); cy(g, 0.24, 0.2, 0.42, 1.1, 0, -1.6, '#6a5238', { seg: 9 });
  cy(g, 0.06, 0.08, 1.5, -3.15, 0, -2.7, '#5a3e28', { seg: 6 }); sp(g, 0.21, -3.15, 1.68, -2.7, '#e8e0cc', { seg: 9 }); bx(g, 0.22, 0.1, 0.2, -3.15, 1.47, -2.6, '#d8d0bc'); sp(g, 0.055, -3.22, 1.7, -2.52, '#2a2420', { seg: 6 }); sp(g, 0.055, -3.08, 1.7, -2.52, '#2a2420', { seg: 6 });
  // warm/cool flat light pools
  blobShadow(g, 0, -3.6, 2.6, 0.9, night ? 0.28 : 0.18); blobShadow(g, chestX, chestZ, 1.0, 0.5, 0.24);
  return { group: g, update(sec) { flames.forEach(([a, b], i) => { const k = 1 + Math.sin(sec * 9 + i * 2.1) * 0.12 + Math.sin(sec * 15 + i) * 0.06; a.scale.set(0.9 + (k - 1), k, 0.9); b.scale.set(0.9 + (k - 1) * 0.8, 0.9 + (k - 1) * 1.2, 0.9); }); } };
}

// ---------------- 1940s army depot / airfield (inflatable tanks & fake radio) ----------------
export function wDepot(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a74c0', o.mid || '#8fc0e6', o.bot || '#e8e4cc', '#fff2c8', 0.24, 0.22, '#7a8a9a', false));
  floorPlane(g, 'grass', o.ground || '#7a9a58', '#94b06a', 34, 26, 0, -3, 0, [7, 6]);
  // concrete apron / tarmac patch under the yard
  floorPlane(g, 'stone', o.apron || '#b4b0a2', '#9e9a8e', 12.5, 9.5, 0.2, -2.0, 0.015, [5, 4]);
  // rolling hills and tree line
  for (const [x, z, r, c] of [[-8, -11, 5, '#5a8a5a'], [8, -11.5, 5.5, '#528252'], [0, -13, 7, '#628e60']]) mountain(g, x, z, r, 2.8, c, null, { seg: 9 });
  for (const [x, z, s] of [[-6.4, -6.4, 0.85], [-7.4, -5.6, 0.95], [7.0, -6.6, 0.9], [6.0, -7.2, 0.8]]) tree(g, x, z, s, '#4a7a4a', '#3a6a3e');
  // Nissen hut / brick warehouse on the left-back
  bx(g, 5.6, 2.5, 3.0, -3.3, 0, -6.0, o.hut || '#8a8a78');
  M(g, new THREE.CylinderGeometry(1.55, 1.55, 5.6, 14, 1, false, 0, Math.PI), o.roof || '#6e7564', -3.3, 2.45, -6.0, { rz: Math.PI / 2, ry: 0.0 });
  // ribbed end wall, door, windows
  bx(g, 2.9, 2.3, 0.18, -3.3, 0, -4.45, '#747c6a'); bx(g, 1.5, 2.2, 0.16, -3.3, 0, -4.32, '#4a5044');
  for (let k = 0; k < 4; k++) bx(g, 0.08, 2.3, 0.2, -4.45 + k * 0.78, 0, -4.3, '#3e443a');
  bx(g, 5.9, 0.22, 3.2, -3.3, 0, -6.0, '#6a6e5e');
  for (const dx of [-1.8, 1.8]) { bx(g, 0.7, 0.55, 0.08, -3.3 + dx, 1.5, -4.38, '#2e3a4a'); bx(g, 0.78, 0.08, 0.1, -3.3 + dx, 1.46, -4.34, '#d8d4c4'); }
  // white stencil star-like mark block on the hut (no text)
  bx(g, 0.8, 0.24, 0.05, -3.3, 2.2, -4.28, '#e8e4d4'); bx(g, 0.24, 0.8, 0.05, -3.3, 1.96, -4.28, '#e8e4d4');
  // second smaller shed right-back
  house(g, 4.3, -5.8, 2.8, 2.3, 2.2, '#9a927c', '#7a8272', { rows: 1, cols: 2, win: '#2e3a4a', door: '#4a5044', flat: true });
  for (let k = 0; k < 3; k++) bx(g, 2.5, 0.14, 0.1, 4.3, 0.5 + k * 0.6, -4.65, '#7e8474');
  // watchtower right
  const tx = 5.6, tz = -4.0;
  for (const dx of [-0.55, 0.55]) for (const dz of [-0.5, 0.5]) cy(g, 0.08, 0.11, 4.2, tx + dx, 0, tz + dz, '#6a5a42', { seg: 5 });
  bx(g, 1.9, 0.24, 1.7, tx, 3.9, tz, '#7a6a4e'); for (let k = 0; k < 4; k++) { bx(g, 0.08, 0.7, 0.08, tx - 0.85 + k * 0.56, 4.14, tz + 0.78, '#5a4c38'); bx(g, 0.08, 0.7, 0.08, tx - 0.85 + k * 0.56, 4.14, tz - 0.78, '#5a4c38'); }
  bx(g, 1.85, 0.08, 1.6, tx, 4.78, tz, '#5a4c38'); cn(g, 1.35, 0.8, tx, 4.86, tz, '#6e6a52', { seg: 4, ry: Math.PI / 4 });
  // diagonal braces
  bx(g, 0.1, 2.5, 0.1, tx - 0.3, 0.5, tz, '#6a5a42', { rz: 0.5 }); bx(g, 0.1, 2.5, 0.1, tx + 0.3, 0.5, tz, '#6a5a42', { rz: -0.5 });
  // flagpole with US flag (stars & stripes blocks)
  cy(g, 0.05, 0.07, 6.4, -0.4, 0, -6.6, '#c9c6ba', { seg: 6 });
  for (let k = 0; k < 7; k++) bx(g, 1.45, 0.13, 0.04, 0.38, 5.65 - k * 0.13, -6.62, k % 2 ? '#f2eee2' : '#b83a34'); bx(g, 0.62, 0.5, 0.05, -0.02, 5.76, -6.6, '#2f4a8a'); for (let i = 0; i < 6; i++) sp(g, 0.03, 0.1 + (i % 3) * 0.15, 5.84 + Math.floor(i / 3) * 0.18, -6.56, '#fff', { seg: 5 });
  // army lorries: left near the hut and far right
  const lorry = (x, z, s, col, cab = '#4e5a3a') => {
    bx(g, 2.5 * s, 0.44 * s, 1.05 * s, x, 0.36 * s, z, col); bx(g, 1.9 * s, 0.7 * s, 1.0 * s, x - 0.25 * s, 0.8 * s, z, col, { mul: 0.9 });
    for (let k = 0; k < 3; k++) bx(g, 0.62 * s, 0.06 * s, 1.02 * s, x - 0.62 * s + k * 0.62 * s, 1.5 * s, z, '#9a9478');
    bx(g, 0.95 * s, 0.75 * s, 0.98 * s, x + 1.28 * s, 0.48 * s, z, cab); bx(g, 0.78 * s, 0.42 * s, 0.9 * s, x + 1.34 * s, 1.15 * s, z, '#2e3a46'); bx(g, 0.9 * s, 0.08 * s, 1.02 * s, x + 1.32 * s, 1.56 * s, z, cab);
    for (const dx of [-0.85, 0.55, 1.35]) for (const dz of [-0.52, 0.52]) cy(g, 0.24 * s, 0.24 * s, 0.14 * s, x + dx * s, 0.24 * s, z + dz * s, '#22242a', { seg: 10, rx: Math.PI / 2 }), cy(g, 0.1 * s, 0.1 * s, 0.16 * s, x + dx * s, 0.24 * s, z + dz * s, '#6a6e74', { seg: 8, rx: Math.PI / 2 });
  };
  lorry(-4.0, -2.4, 0.92, '#59643e'); lorry(4.25, -2.1, 0.86, '#666e48', '#566040');
  // canvas tents left
  tent(g, -5.2, -3.8, 1.2, 2.0, '#7e845e', { stripe: '#6a7050', flag: '#b83a34' }); tent(g, -5.9, -5.0, 1.0, 1.7, '#8a8e6a', { flag: '#2f4a8a' });
  // fuel drums, crate stacks, jerrycans, telegraph pole
  for (const [x, z, c] of [[2.1, -3.4, '#5a6a48'], [2.55, -3.45, '#6a5a3e'], [3.0, -3.5, '#4e5e42']]) { cy(g, 0.3, 0.3, 0.86, x, 0, z, c, { seg: 10 }); cy(g, 0.315, 0.315, 0.06, x, 0.28, z, '#2e342a', { seg: 10 }); cy(g, 0.315, 0.315, 0.06, x, 0.56, z, '#2e342a', { seg: 10 }); }
  crateStack(g, 2.4, -2.2, 6, 0.5, '#8a7448'); crateStack(g, -1.6, -4.5, 4, 0.46, '#8a7448');
  cy(g, 0.06, 0.08, 5.4, -5.4, 0, -1.7, '#5a4632', { seg: 6 }); bx(g, 1.8, 0.1, 0.1, -5.0, 4.8, -1.7, '#5a4632'); bx(g, 0.8, 0.08, 0.08, -4.5, 4.95, -1.7, '#5a4632', { rz: -0.3 }); for (const dx of [-0.7, 0.7]) sp(g, 0.08, -5.4 + dx, 5.45, -1.66, '#d8d4c4', { seg: 6 });
  // barbed wire fencing along the left and right front edges
  for (const sx of [-1, 1]) { for (let k = 0; k < 4; k++) { const px = sx * (5.6 - k * 1.0), pz = -0.6 + (k % 2) * 0.2; cy(g, 0.045, 0.06, 1.25, px, 0, pz, '#5a4632', { seg: 5, rz: sx * 0.16 }); } for (const y of [0.5, 0.95]) bx(g, 3.2, 0.025, 0.025, sx * 4.1, y, -0.5, '#8a8270'); }
  // silver barrage balloon tethered high on the right
  M(g, new THREE.SphereGeometry(1.0, 16, 10), o.balloon || '#c2c8ce', 5.0, 6.2, -8.2, { sx: 2.2, sy: 0.78, sz: 0.8 });
  M(g, new THREE.ConeGeometry(0.46, 1.1, 6), '#aab2ba', 7.2, 6.2, -8.2, { rz: -Math.PI / 2 }); bx(g, 0.7, 0.5, 0.06, 5.8, 6.8, -8.2, '#aab2ba', { rz: -0.3 }); bx(g, 0.7, 0.5, 0.06, 5.8, 5.6, -8.2, '#aab2ba', { rz: -0.3 });
  for (let k = 0; k < 5; k++) bx(g, 0.2, 0.035, 0.035, 4.6 - k * 0.4, 5.9 - k * 0.55, -7.8, '#7a8088', { rz: 0.9 });
  cloud(g, -3.6, 5.8, -11, 1.1, '#fff'); cloud(g, 1.6, 6.6, -12, 0.9, '#f6faff'); cloud(g, 6.0, 5.4, -12.5, 1.0, '#fff');
  return { group: g, update() {} };
}

// ---------------- archaeological dig / gravel pit (Piltdown) ----------------
export function wDig(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a74c4', o.mid || '#9ac6e8', o.bot || '#f0e6cc', '#fff4d0', 0.24, 0.22, '#6a8a7a', false));
  floorPlane(g, 'dirt', o.ground || '#a8875c', '#c09e70', 34, 26, 0, -3, 0, [7, 6]);
  floorPlane(g, 'grass', o.grass || '#6a9450', '#86ac5c', 30, 8, 0, -6.5, 0.012, [8, 2]);
  // distant rolling downs and trees
  for (const [x, z, r, c] of [[-8, -11, 5.5, '#6a9460'], [8, -11.5, 6, '#628c5a'], [0, -13, 8, '#76a068']]) mountain(g, x, z, r, 2.8, c, null, { seg: 10 });
  for (const [x, z, s] of [[-6.4, -5.2, 1.15], [-7.3, -4.4, 0.95], [-5.4, -5.8, 0.9], [6.4, -5.4, 1.1], [7.2, -4.6, 0.95], [5.3, -6.0, 0.9], [2.4, -6.4, 0.85]]) tree(g, x, z, s, '#4a8a46', '#3a743c');
  // gravel cliff / quarry face across the back with strata bands
  bx(g, 16, 3.4, 1.5, 0, 0, -5.8, o.gravel || '#b89668');
  for (const [y, c, h] of [[0.3, '#a6855a', 0.5], [1.1, '#c4a274', 0.42], [1.8, '#8e6e4e', 0.28], [2.5, '#d0b080', 0.36], [3.05, '#7a9456', 0.42]]) bx(g, 16, h, 1.58, 0, y, -5.78, c);
  // cliff end caps and grassy lip; foreground excavation trench left-center
  for (let i = 0; i < 9; i++) sp(g, 0.32, -6.5 + i * 1.62 + rnd(0.3), 3.5 + (i % 2) * 0.05, -5.7, i % 2 ? '#6a9450' : '#5a8446', { sy: 0.6, seg: 7 });
  floorPlane(g, 'dirt', '#6e5238', '#5c4430', 4.2, 2.6, -2.7, -1.6, 0.02, [3, 2]);
  bx(g, 4.1, 0.14, 0.22, -2.7, 0.05, -0.35, '#4a3626'); bx(g, 4.1, 0.14, 0.22, -2.7, 0.05, -2.85, '#4a3626'); bx(g, 0.22, 0.14, 2.5, -4.75, 0.05, -1.6, '#4a3626'); bx(g, 0.22, 0.14, 2.5, -0.65, 0.05, -1.6, '#4a3626');
  // ladder into trench, buckets, picks, spade
  for (const dx of [-0.32, 0.32]) cy(g, 0.045, 0.05, 2.0, -1.5 + dx, 0.2, -1.1, '#8a6238', { seg: 5, rz: 0.34 }); for (let k = 0; k < 5; k++) bx(g, 0.78, 0.07, 0.08, -1.5 + (k - 2) * 0.08, 0.3 + k * 0.38, -1.1, '#7a5630');
  for (const [x, z, c] of [[-0.35, -1.0, '#8a6a4a'], [-0.85, -0.6, '#9a7852'], [-3.9, -0.9, '#7e6044']]) { cy(g, 0.26, 0.2, 0.42, x, 0, z, c, { seg: 9 }); cy(g, 0.22, 0.22, 0.05, x, 0.3, z, '#3a2e22', { seg: 9 }); bx(g, 0.55, 0.035, 0.035, x, 0.42, z, '#5a4632', { rz: 0.4 }); }
  cy(g, 0.04, 0.045, 1.7, -0.1, 0.1, -2.6, '#7a5a38', { seg: 5, rz: -0.45 }); bx(g, 0.5, 0.1, 0.1, 0.35, 1.28, -2.6, '#6a6e74', { rz: -0.45 });
  // sifting station right: tripod, sieve, table with trays and labelled boxes
  table(g, 3.5, -3.2, 2.8, 1.2, 0.86, '#7a5a38'); bx(g, 2.95, 0.08, 1.3, 3.5, 0.86, -3.2, '#9a7850');
  bx(g, 0.95, 0.12, 0.68, 2.55, 0.95, -3.1, '#b8b4a8'); for (let k = 0; k < 6; k++) bx(g, 0.9, 0.035, 0.035, 2.55, 1.04, -3.38 + k * 0.11, '#7a7e84');
  for (let k = 0; k < 3; k++) sp(g, 0.07, 2.3 + k * 0.2, 1.1, -3.1 + (k % 2) * 0.1, k % 2 ? '#c9a878' : '#8a7a6a', { seg: 6 });
  bx(g, 0.62, 0.36, 0.46, 4.1, 0.94, -3.1, '#c9b48a'); bx(g, 0.7, 0.08, 0.52, 4.1, 1.3, -3.1, '#b89a6a');
  bx(g, 0.5, 0.3, 0.4, 4.65, 0.94, -3.35, '#b89a6a'); bx(g, 0.42, 0.3, 0.34, 3.25, 0.94, -3.5, '#d8c8a8');
  // tripod hoist over the trench edge
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; cy(g, 0.045, 0.055, 2.6, 0.0 + Math.cos(a) * 0.55, 0, -2.3 + Math.sin(a) * 0.4, '#7a5a38', { seg: 5, rz: Math.cos(a) * 0.3, rx: Math.sin(a) * 0.22 }); }
  cy(g, 0.025, 0.025, 1.1, 0.0, 1.7, -2.3, '#c9b48a', { seg: 4 }); bx(g, 0.16, 0.22, 0.16, 0.0, 1.5, -2.3, '#6a6e74');
  // field tent far right, signpost, wheelbarrow, fence
  tent(g, 5.6, -4.2, 1.15, 2.0, '#d8ccb0', { stripe: '#b8a888', flag: '#8a3a2c' });
  cy(g, 0.06, 0.075, 2.3, 4.7, 0, -1.0, '#6a4e32', { seg: 6 }); bx(g, 1.1, 0.5, 0.08, 4.35, 1.8, -0.92, '#e0d0a8', { rz: -0.04 }); bx(g, 0.8, 0.14, 0.1, 4.32, 2.02, -0.9, '#7a3a2c', { rz: -0.04 }); bx(g, 0.7, 0.36, 0.08, 4.2, 1.36, -0.92, '#c9b48a', { rz: 0.06 });
  // wheelbarrow left-front
  bx(g, 1.3, 0.34, 0.7, -5.0, 0.5, -1.3, '#7a6a52', { rz: 0.1 }); bx(g, 1.1, 0.22, 0.6, -5.0, 0.72, -1.3, '#5a4a38', { rz: 0.1 }); cy(g, 0.3, 0.3, 0.12, -4.35, 0.32, -1.28, '#3a2e24', { seg: 10, rx: Math.PI / 2 });
  for (const dz of [-0.26, 0.26]) { cy(g, 0.035, 0.04, 1.4, -5.65, 0.42, -1.3 + dz, '#6a5238', { seg: 5, rx: 0.7 }); cy(g, 0.035, 0.04, 0.6, -5.2, 0, -1.3 + dz, '#6a5238', { seg: 5 }); }
  // post-and-rail fence along the back left, wildflower dots on the grass verge
  for (let k = 0; k < 6; k++) cy(g, 0.05, 0.06, 1.1, -7.0 + k * 0.9, 0, -4.4, '#7a6248', { seg: 5 });
  for (const y of [0.45, 0.86]) bx(g, 5.1, 0.09, 0.09, -4.75, y, -4.4, '#8a7050');
  for (let i = 0; i < 24; i++) sp(g, 0.1, -6.0 + (i * 1.37) % 12, 0.06, 0.8 + (i * 0.73) % 2.4, i % 3 === 0 ? '#f4e8a0' : i % 3 === 1 ? '#e8a0a0' : '#c8e0a0', { sy: 0.5, seg: 6 });
  // low fieldstone wall on the right front corner
  for (let k = 0; k < 7; k++) sp(g, 0.3, 5.3 + (k % 2) * 0.08, 0.12 + Math.floor(k / 4) * 0.2, 0.2 + (k % 4) * 0.28, k % 2 ? '#a8a69a' : '#b8b4a6', { sx: 1.25, sy: 0.6, sz: 0.9 });
  cloud(g, -3.6, 5.8, -11, 1.0, '#fff'); cloud(g, 3.4, 6.4, -12, 1.1, '#fff'); cloud(g, 0.2, 7.0, -12.5, 0.8, '#f6faff');
  return { group: g, update() {} };
}

// ---------------- broad battle plain with distant armies ----------------
function miniSoldier(g, x, z, col, shield, dir = 1, s = 1) {
  bx(g, 0.2 * s, 0.44 * s, 0.16 * s, x, 0.24 * s, z, col); sp(g, 0.11 * s, x, 0.78 * s, z, '#e8d4b0', { seg: 6 });
  cy(g, 0.022 * s, 0.026 * s, 1.15 * s, x + 0.15 * s, 0.24 * s, z, '#6a5238', { seg: 4 });
  cn(g, 0.055 * s, 0.16 * s, x + 0.15 * s, 1.38 * s, z, '#c8ccd0', { seg: 4 });
  cy(g, 0.2 * s, 0.2 * s, 0.07 * s, x - 0.06 * s * dir, 0.28 * s, z + 0.12 * s, shield, { seg: 10, rx: Math.PI / 2 });
  sp(g, 0.13 * s, x, 0.66 * s, z, col, { seg: 6 });
}
function armyBlock(g, x, z, cols, rows, col, shield, dir, s = 1, gap = 0.46, bannerCol = '#c9a24a') {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) miniSoldier(g, x + (c - (cols - 1) / 2) * gap + (r % 2) * gap * 0.3, z + r * gap * 0.85, col, shield, dir, s * (1 - r * 0.04));
  const bx0 = x + dir * cols * gap * 0.45, bz = z + rows * gap * 0.42;
  cy(g, 0.035, 0.045, 2.1, bx0, 0, bz, '#4a3626', { seg: 5 }); bx(g, 0.62, 0.42, 0.05, bx0 + 0.32, 1.75, bz, bannerCol); bx(g, 0.62, 0.12, 0.06, bx0 + 0.32, 1.8, bz, '#2f3a56'); sp(g, 0.1, bx0, 2.16, bz, '#e6c25a', { seg: 6 });
}
function miniHorse(g, x, z, col, rider, dir = 1, s = 1) {
  bx(g, 0.62 * s, 0.3 * s, 0.24 * s, x, 0.44 * s, z, col); bx(g, 0.22 * s, 0.42 * s, 0.2 * s, x + dir * 0.34 * s, 0.64 * s, z, col, { rz: -dir * 0.5 });
  bx(g, 0.26 * s, 0.2 * s, 0.17 * s, x + dir * 0.48 * s, 0.96 * s, z, col, { rz: -dir * 0.25 });
  for (const dx of [-0.22, 0.22]) for (const dz of [-0.08, 0.08]) bx(g, 0.06 * s, 0.46 * s, 0.06 * s, x + dx * s, 0, z + dz * s, col, { mul: 0.8 });
  bx(g, 0.2 * s, 0.46 * s, 0.2 * s, x, 0.74 * s, z, rider); sp(g, 0.1 * s, x, 1.24 * s, z, '#e8d4b0', { seg: 6 });
  cy(g, 0.022 * s, 0.025 * s, 1.05 * s, x - dir * 0.14 * s, 0.62 * s, z, '#5a4632', { seg: 4, rz: dir * 0.3 });
}
export function wBattlefield(g, o = {}) {
  const dusk = !!o.dusk;
  skyPlane(g, skyTex(o.top || (dusk ? '#3a4e92' : '#2e6cc2'), o.mid || (dusk ? '#e08a5a' : '#86bce6'), o.bot || (dusk ? '#f6c88c' : '#e6ecd8'), dusk ? '#ffe0a0' : '#fff4d0', 0.25, 0.25, dusk ? '#6a5a72' : '#6a8a9a', false));
  if (dusk) { const sun = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), glow('#ffe2a8', 1.2)); sun.position.set(-3.4, 3.9, -16); g.add(sun); }
  floorPlane(g, 'grass', o.ground || (dusk ? '#7a8a4e' : '#6c9a50'), o.acc || (dusk ? '#96a25e' : '#88b460'), 40, 30, 0, -4, 0, [8, 7]);
  // central dirt road winding toward the horizon
  const road = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 22), new THREE.MeshBasicMaterial({ color: dusk ? '#b89464' : '#c4a878' }));
  road.rotation.x = -Math.PI / 2; road.position.set(0.4, 0.018, -4.2); g.add(road);
  const road2 = new THREE.Mesh(new THREE.CircleGeometry(2.8, 20), new THREE.MeshBasicMaterial({ color: dusk ? '#b89464' : '#c4a878' })); road2.rotation.x = -Math.PI / 2; road2.position.set(0.4, 0.019, 2.2); road2.scale.set(1.3, 0.7, 1); g.add(road2);
  // far mountains, hills and copses
  for (const [x, z, r, h, c] of [[-11, -15, 7, 5, '#6a86a0'], [10, -16, 8, 6, '#627e98'], [0, -18, 10, 4.6, '#7890a8']]) mountain(g, x, z, r, h, c, dusk ? '#f0d8c0' : '#eef2f4', { seg: 9 });
  for (const [x, z, r, c] of [[-9, -11, 5.5, '#5a8a56'], [9, -11.5, 6, '#528250'], [0.5, -13, 7.5, '#608e5a']]) sp(g, r, x, -r * 0.5, z, c, { sy: 0.72, seg: 14 });
  for (const [x, z, s] of [[-7.2, -7.4, 1.25], [-8.1, -6.6, 1.05], [7.4, -7.4, 1.2], [8.2, -6.4, 1.0], [5.8, -8.2, 1.1], [-5.8, -8.4, 1.0]]) tree(g, x, z, s, '#4a8246', '#3a6e3c');
  // distant armies: left hill blocks and right plain blocks with flags, plus cavalry
  const A = o.armyA || { col: '#8a3a2a', shield: '#c9a24a', x: -6.4, z: -6.2, dir: 1, banner: '#b8382c' };
  const B = o.armyB || { col: '#3a4e8a', shield: '#d8d2c0', x: 6.2, z: -6.4, dir: -1, banner: '#3a5a9a' };
  armyBlock(g, A.x, A.z, 5, 3, A.col, A.shield, A.dir, 1.18, 0.52, A.banner);
  armyBlock(g, B.x, B.z, 5, 3, B.col, B.shield, B.dir, 1.18, 0.52, B.banner);
  armyBlock(g, A.x - 2.6, A.z - 2.0, 4, 2, A.col, A.shield, A.dir, 0.95, 0.5, A.banner);
  armyBlock(g, B.x + 2.6, B.z - 2.2, 4, 2, B.col, B.shield, B.dir, 0.95, 0.5, B.banner);
  for (const [x, z, c, r, dir] of [[A.x + 2.6, A.z - 0.6, '#6a4a32', A.col, 1], [A.x + 3.3, A.z - 0.2, '#5a3e2a', A.col, 1], [B.x - 2.6, B.z - 0.4, '#6a4a32', B.col, -1], [B.x - 3.3, B.z, '#5a3e2a', B.col, -1]]) miniHorse(g, x, z, c, r, dir, 1.15);
  // camp tents in the middle distance behind the armies
  for (const [x, z, c, f] of [[-4.2, -9.6, A.col, A.banner], [-2.8, -10.2, A.col, A.banner], [4.2, -9.8, B.col, B.banner], [2.8, -10.3, B.col, B.banner]]) { tent(g, x, z, 0.82, 1.5, c, { flag: f, stripe: '#e6c26a' }); }
  // low stone wall / earthwork at the left edge, supply wagon at right edge
  for (let k = 0; k < 8; k++) sp(g, 0.4, -7.6 + (k % 2) * 0.1, 0.16 + Math.floor(k / 4) * 0.24, -1.2 + (k % 4) * 0.62, k % 2 ? '#9a9a92' : '#8a8a84', { sx: 1.3, sy: 0.62, sz: 0.9 });
  bx(g, 1.5, 0.5, 0.86, 7.2, 0.4, -3.4, '#7a5a38'); bx(g, 1.2, 0.36, 0.78, 7.2, 0.9, -3.4, '#8e6a42'); for (const dx of [-0.55, 0.55]) to(g, 0.42, 0.08, 7.2 + dx, 0.42, -2.94, '#4a3626');
  // tiny wildflowers and grass tufts in the foreground
  for (let i = 0; i < 26; i++) sp(g, 0.12, -6.2 + (i * 2.31) % 12.4, 0.07, 1.0 + (i * 0.97) % 2.6, i % 3 === 0 ? '#f4e6a0' : i % 3 === 1 ? '#e8e0f0' : '#b8d48a', { sy: 0.45, seg: 6 });
  cloud(g, -4.2, 6.4, -12, 1.4, '#fff'); cloud(g, 2.8, 7.2, -13, 1.2, '#f8fbff'); cloud(g, 6.4, 5.6, -12.5, 1.0, '#fff'); cloud(g, -1.0, 5.6, -12.5, 0.8, '#f4f8ff');
  return { group: g, update() {} };
}

// ---------------- alpine rock pass (Hannibal's vinegar & fire) ----------------
export function wAlpsPass(g, o = {}) {
  const dusk = !!o.dusk;
  skyPlane(g, skyTex(o.top || (dusk ? '#3a4a90' : '#2e6cc2'), o.mid || (dusk ? '#e08a6a' : '#94c4ea'), o.bot || (dusk ? '#f6cc9a' : '#e8f2fa'), dusk ? '#ffe2b0' : '#fffbe8', 0.5, 0.25, '#8ea8c4', false));
  floorPlane(g, 'snow', o.ground || (dusk ? '#d8d4d8' : '#e4eef4'), o.acc || '#f8fcff', 34, 28, 0, -3, 0, [7, 6]);
  // distant summit peaks framed by the narrow gap
  for (const [x, z, r, h, c] of [[-5, -15, 5, 8, '#8aa2bc'], [4.5, -16, 5.5, 9.5, '#7c96b4'], [0, -18, 6.5, 7.5, '#94acc6']]) mountain(g, x, z, r, h, c, '#ffffff', { seg: 7 });
  // winding packed path through the snow
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 15), new THREE.MeshBasicMaterial({ color: dusk ? '#c8beb0' : '#d2e0ea' }));
  path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, -1.2); g.add(path);
  // towering rock walls left & right: stacked big icosahedral masses with snow ledges
  const rockCols = ['#78889e', '#6c7c94', '#8494a8', '#627288'];
  for (const sx of [-1, 1]) {
    for (let r = 0; r < 9; r++) for (let k = 0; k < 4; k++) {
      const x = sx * (3.0 + k * 1.18 + (r % 2) * 0.42), y = 0.3 + r * 1.22 + (k % 2) * 0.3, z = -6.8 + k * 1.55 + (r % 3) * 0.35;
      const rr = 1.42 + k * 0.24 + (r % 2) * 0.12;
      rock(g, x, y, z, rr, rockCols[(r + k) % 4], { sx: 1.05 + (k % 2) * 0.2, sy: 1.1 + (k % 2) * 0.2, sz: 1.15, ry: rnd(0.8) });
      if ((r + k) % 3 === 0) snowCap(g, x - sx * 0.15, y + rr * 0.82, z, rr * 0.82, { sx: 1.0, sz: 1.0 });
    }
  }
  // secondary crags further back to close the pass corners
  for (const [x, z, r, h, c] of [[-7.2, -8.8, 3.4, 9.5, '#6e8098'], [7.4, -9.2, 3.6, 10.2, '#66788f']]) { mountain(g, x, z, r, h, c, '#f6fbff', { seg: 7 }); }
  // pines on ledges and at the foot of the walls
  for (const [x, z, s] of [[-2.9, -4.2, 1.0], [-3.6, -3.2, 1.15], [3.1, -4.4, 1.05], [3.8, -3.1, 1.2], [-4.4, -5.6, 0.95], [4.5, -5.8, 1.0], [-2.8, -6.2, 0.85], [2.9, -6.3, 0.9]]) pine(g, x, z, s, '#2c5e50', '#387060', '#f2f8fc');
  // boulders and snow drifts around the edges
  for (const [x, z, s, c] of [[-2.3, -1.8, 0.42, '#7e8c9e'], [2.2, -1.5, 0.36, '#8a98a8'], [2.6, -2.4, 0.28, '#748496'], [-2.7, -2.6, 0.32, '#8a98a8'], [-1.9, 0.6, 0.22, '#96a4b2'], [2.0, 0.8, 0.25, '#8e9cac']]) sp(g, s, x, s * 0.5, z, c, { sx: 1.2, sy: 0.68, seg: 8 });
  for (const [x, z, rx, rz] of [[-1.9, -3.2, 1.0, 0.42], [2.0, -3.4, 0.9, 0.4], [-2.4, 1.2, 0.9, 0.36], [2.5, 1.2, 0.8, 0.34]]) sp(g, 1, x, 0.02, z, '#f4f9fd', { sx: rx, sy: 0.16, sz: rz, seg: 10 });
  // frozen waterfall strip on the left cliff (flat bright ice)
  bx(g, 0.3, 3.2, 0.16, -4.45, 2.2, -3.2, '#cfe8f6', { rz: 0.06 }); bx(g, 0.12, 2.4, 0.18, -4.3, 2.6, -3.16, '#eefaff', { rz: 0.06 });
  cloud(g, -3.0, 7.6, -12, 1.1, '#fff'); cloud(g, 3.6, 8.0, -13, 1.0, '#f8fbff');
  return { group: g, update() {} };
}

// ---------------- thatched village (goat herders / rural countryside) ----------------
export function wVillage(g, o = {}) {
  const night = !!o.night;
  const top = night ? '#0a1430' : (o.top || '#3a74c4'), mid = night ? '#1a2a56' : (o.mid || '#96c4e8'), bot = night ? '#2e3660' : (o.bot || '#f2e6c8');
  skyPlane(g, skyTex(top, mid, bot, night ? '#e8eeff' : '#fff2c8', night ? 0.76 : 0.22, 0.24, night ? '#141c38' : '#7a948a', night));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.85, 22), glow('#f4f0dc', 1.22)); moon.position.set(-3.0, 5.4, -16); g.add(moon); }
  else { const sun = new THREE.Mesh(new THREE.CircleGeometry(0.9, 22), glow('#fff2c4', 1.2)); sun.position.set(-3.2, 4.9, -16); g.add(sun); cloud(g, 3.2, 6.0, -12, 1.1, '#fff'); cloud(g, -1.0, 6.6, -13, 0.9, '#f8fbff'); }
  floorPlane(g, 'grass', night ? '#3e5e44' : (o.grass || '#6c9a50'), night ? '#34523c' : '#88b460', 34, 26, 0, -3, 0, [8, 6]);
  // curved dirt lane through the middle
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 20), new THREE.MeshBasicMaterial({ color: night ? '#5e5248' : '#c4a274' })); lane.rotation.x = -Math.PI / 2; lane.position.set(0.2, 0.018, -2.2); g.add(lane);
  // rolling hills and distant woods
  for (const [x, z, r, c] of [[-8.5, -11, 6, night ? '#2e4a40' : '#5a8a56'], [8.5, -11.5, 6.4, night ? '#2a463c' : '#528250'], [0, -14, 8.5, night ? '#324e46' : '#649260']]) mountain(g, x, z, r, 3.0, c, null, { seg: 10 });
  for (const [x, z, s] of [[-6.6, -6.2, 1.2], [-7.5, -5.4, 1.0], [7.0, -6.4, 1.15], [6.0, -7.0, 1.0], [-4.4, -7.8, 0.95], [4.6, -8.0, 0.95]]) tree(g, x, z, s, night ? '#2e5a40' : '#4a8a46', night ? '#244a36' : '#3a743c');
  // thatched cottages: cream plaster, dark timber, straw roofs, glowing windows, chimneys with smoke-ish white puffs (static flat)
  const cottage = (x, z, w, h, d, ry = 0, c1 = '#e6d8b8', c2 = '#d8c8a4', thatch = '#c99a52') => {
    // built around its own center at (x,z), rotated by ry via small local helper calls
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const P = (lx, lz) => [x + lx * cs - lz * sn, z + lx * sn + lz * cs];
    const [bx0, bz0] = P(0, 0);
    bx(g, w, h, d, bx0, 0, bz0, c1, { ry, mul: night ? 0.72 : 1 });
    // big straw roof: two sloped planes (boxes) meeting at ridge
    const [rx, rz] = P(0, 0);
    bx(g, w + 0.7, 0.28, d + 0.75, rx, h + 0.02, rz, thatch, { ry, mul: night ? 0.6 : 1 });
    bx(g, w + 0.4, h * 0.62, d * 0.56, rx, h + 0.26, rz - d * 0.26, thatch, { ry, rx: 0.58, mul: night ? 0.68 : 1.02 });
    bx(g, w + 0.4, h * 0.62, d * 0.56, rx, h + 0.26, rz + d * 0.26, thatch, { ry, rx: -0.58, mul: night ? 0.56 : 0.9 });
    const [rlx, rlz] = P(0, 0); bx(g, w + 0.55, 0.2, 0.24, rlx, h + h * 0.62 + 0.1, rlz, '#a87a3a', { ry });
    // timber frame on the front
    const [fx, fz] = P(0, d / 2 + 0.04);
    for (const lx of [-w / 2 + 0.08, w / 2 - 0.08, 0]) bx(g, 0.14, h, 0.1, x + lx * cs - (d / 2 + 0.04) * sn, 0, z + lx * sn + (d / 2 + 0.04) * cs, '#5a3e2a', { ry, mul: night ? 0.7 : 1 });
    bx(g, w + 0.06, 0.13, 0.12, fx, h * 0.5, fz, '#5a3e2a', { ry });
    // door and windows on front face
    const [dx0, dz0] = P(-w * 0.22, d / 2 + 0.06); bx(g, w * 0.2, h * 0.56, 0.1, dx0, 0, dz0, '#5a3a22', { ry });
    const [wx0, wz0] = P(w * 0.2, d / 2 + 0.07); bx(g, w * 0.26, h * 0.3, 0.1, wx0, h * 0.42, wz0, night ? '#ffd27a' : '#5a7a9a', { ry, mat: night ? glow('#ffd27a', 1.12) : undefined });
    bx(g, w * 0.34, 0.1, 0.14, wx0, h * 0.4, wz0, '#4a3222', { ry }); bx(g, w * 0.07, h * 0.3, 0.14, wx0, h * 0.42, wz0, '#4a3222', { ry });
    // chimney
    const [cx0, cz0] = P(w * 0.28, -d * 0.1); bx(g, 0.42, 1.5, 0.42, cx0, h + 0.9, cz0, '#9a6a52', { ry, mul: night ? 0.7 : 1 });
    for (let k = 0; k < 3; k++) sp(g, 0.24 + k * 0.08, cx0 + 0.2 + k * 0.16, h + 2.5 + k * 0.3, cz0, night ? '#7a829a' : '#f4f4f0', { sy: 0.7, seg: 7 });
  };
  cottage(-4.2, -5.0, 2.9, 2.3, 2.2, 0.32, '#eadcc0', '#d8c8a4', '#cf9c52');
  cottage(4.1, -5.2, 3.1, 2.5, 2.2, -0.34, '#e4d4b2', '#d0be98', '#c8944a');
  cottage(-1.4, -6.9, 2.4, 2.0, 1.9, 0.08, '#e0d0ac', '#ccb890', '#b8884a');
  cottage(1.9, -7.2, 2.2, 1.9, 1.8, -0.1, '#e6d8b8', '#d4c49e', '#c49450');
  // well center-left, haystacks, rail fences, hay cart, log pile, water trough
  const wellX = -3.1, wellZ = -2.5;
  cy(g, 0.58, 0.64, 0.8, wellX, 0, wellZ, '#9a9488', { seg: 12 }); cy(g, 0.46, 0.46, 0.06, wellX, 0.78, wellZ, '#345a7a', { seg: 12 });
  for (const dx of [-0.55, 0.55]) cy(g, 0.06, 0.07, 1.75, wellX + dx, 0, wellZ, '#6a4a2c', { seg: 5 }); cn(g, 0.9, 0.6, wellX, 1.7, wellZ, '#b88848', { seg: 4, ry: Math.PI / 4 }); cy(g, 0.04, 0.04, 1.2, wellX, 1.2, wellZ, '#5a3e26', { seg: 4, rz: Math.PI / 2 });
  sp(g, 0.62, 3.2, 0.52, -2.6, '#d8b45a', { sy: 0.8, seg: 10 }); cn(g, 0.5, 0.4, 3.2, 0.95, -2.6, '#c9a24a', { seg: 9 });
  sp(g, 0.5, 4.0, 0.42, -1.9, '#d0aa52', { sy: 0.8, seg: 10 }); cy(g, 0.05, 0.06, 1.3, 4.0, 0.8, -1.9, '#6a4a2c', { seg: 5 });
  for (const sx of [-1, 1]) { for (let k = 0; k < 4; k++) cy(g, 0.05, 0.06, 1.05, sx * (4.9 - k * 0.92), 0, -1.9 + (k % 2) * 0.14, '#7a5e40', { seg: 5 }); for (const y of [0.42, 0.8]) bx(g, 3.0, 0.08, 0.08, sx * 3.5, y, -1.86, '#8a6a48'); }
  // cart right-front, log pile left-front, trough
  bx(g, 1.46, 0.16, 0.8, 4.7, 0.62, 0.0, '#7e5a36'); for (const dx of [-0.7, 0.7]) bx(g, 0.1, 0.44, 0.84, 4.7 + dx, 0.72, 0.0, '#6a4a2a'); for (const dx of [-0.5, 0.5]) to(g, 0.42, 0.08, 4.7 + dx, 0.42, 0.44, '#5a3e26'); cy(g, 0.04, 0.05, 1.6, 5.5, 0.62, 0.0, '#6a4a2c', { seg: 5, rz: 1.2 });
  for (let k = 0; k < 3; k++) cy(g, 0.14, 0.14, 1.1, -4.8 + (k % 2) * 0.08, 0.12 + Math.floor(k / 2) * 0.24, 0.35 + k * 0.26, k % 2 ? '#8a6238' : '#7a5630', { seg: 7, rz: Math.PI / 2 });
  bx(g, 2.8, 0.42, 0.46, -5.0, 0, 0.9, '#6a4a2c', { ry: 0.12 });
  if (night) { const sun = null; }
  blobShadow(g, 0.2, -3.2, 2.2, 0.8, night ? 0.2 : 0.12);
  return { group: g, update() {} };
}

// ---------------- desert canyon / rock pass (Parthian ambush, eastern deserts) ----------------
export function wCanyon(g, o = {}) {
  const dusk = !!o.dusk;
  skyPlane(g, skyTex(o.top || (dusk ? '#34509a' : '#2e6ec2'), o.mid || (dusk ? '#e69a62' : '#8ec2ea'), o.bot || (dusk ? '#f8d09a' : '#e8ecd8'), dusk ? '#ffe4b0' : '#fff4d0', 0.26, 0.24, dusk ? '#7a5a70' : '#a88a6a', false));
  floorPlane(g, 'sand', o.sand || (dusk ? '#c99a68' : '#d8b47e'), o.acc || '#e8c890', 38, 30, 0, -4, 0, [8, 6]);
  // big rock mesas on both sides, layered strata, leaving a gap in the middle
  const cols = dusk ? ['#a26a4e', '#8e5a42', '#b47c58', '#7a4a3a'] : ['#b47856', '#9c6446', '#c68a62', '#8a5540'];
  const mesa = (x, z, r, h, k = 0) => {
    for (let l = 0; l < 4; l++) { const rr = r * (1.15 - l * 0.12), hh = h / 4; cy(g, rr * 0.9, rr, hh, x + rnd(0.16), l * hh, z, cols[(l + k) % 4], { seg: 7, ry: l * 0.5 }); }
    cy(g, r * 0.62, r * 0.7, 0.45, x, h, z, cols[(k + 1) % 4], { seg: 7 });
    // erosion pillars at the foot
    for (let p = 0; p < 4; p++) { const a = p * 1.57 + k; cy(g, 0.35, 0.5, h * 0.36, x + Math.cos(a) * r * 0.92, 0, z + Math.sin(a) * r * 0.7, cols[(p + k) % 4], { seg: 6 }); cy(g, 0.46, 0.38, 0.3, x + Math.cos(a) * r * 0.92, h * 0.36, z + Math.sin(a) * r * 0.7, cols[(p + k + 2) % 4], { seg: 6 }); }
  };
  mesa(-8.2, -9.5, 3.4, 8.2, 0); mesa(8.4, -9.8, 3.6, 8.8, 1); mesa(-6.4, -5.6, 2.5, 4.6, 2); mesa(6.8, -5.8, 2.6, 5.2, 3); mesa(-3.9, -7.4, 2.1, 6.6, 1); mesa(4.1, -7.8, 2.2, 7.2, 2);
  // natural rock arch spanning the gap high up
  for (let k = 0; k < 9; k++) { const t = k / 8, x = -3.4 + t * 6.8, y = 6.2 + Math.sin(t * Math.PI) * 1.5; rock(g, x, y, -7.6, 0.95, cols[k % 4], { sx: 1.25, sy: 0.9, sz: 1.2 }); }
  // distant mesa silhouettes framed through the gap
  for (const [x, z, r, h, c] of [[-1.2, -14, 3.0, 3.6, dusk ? '#8e6a7a' : '#98909a'], [1.6, -15, 3.4, 4.2, dusk ? '#7e5e72' : '#8e8894']]) { cy(g, r * 0.78, r, h, x, 0, z, c, { seg: 7 }); cy(g, r * 0.5, r * 0.62, 0.4, x, h, z, c, { seg: 7 }); }
  // dry scrub, cacti, bleached bones, boulders, wagon ruts in the sand
  for (const [x, z, s] of [[-3.0, -2.6, 1.0], [3.1, -2.4, 0.9], [-4.6, -1.1, 0.85], [4.4, -1.3, 0.95], [-1.7, 1.0, 0.6], [2.3, 1.2, 0.65]]) {
    for (let k = 0; k < 5; k++) { const a = k * 1.256 + 0.3; cy(g, 0.035, 0.05, 0.62 * s, x + Math.cos(a) * 0.12 * s, 0.26 * s, z + Math.sin(a) * 0.12 * s, k % 2 ? '#6a8a4a' : '#7a9a52', { seg: 4, rz: Math.cos(a) * 0.5, rx: Math.sin(a) * 0.5 }); }
    cy(g, 0.06, 0.08, 0.36 * s, x, 0, z, '#7a6a42', { seg: 5 });
  }
  for (const [x, z, s] of [[-4.9, -3.1, 0.46], [4.6, -3.5, 0.42], [-3.3, 0.6, 0.3], [3.7, 0.5, 0.34], [2.1, -4.2, 0.3]]) sp(g, s, x, s * 0.42, z, dusk ? '#9a6e58' : '#b48868', { sx: 1.2, sy: 0.64, seg: 8 });
  // bleached ribcage and skull on the left mid-ground
  for (let k = 0; k < 4; k++) to(g, 0.34, 0.055, -5.9 + k * 0.32, 0.34, -1.6, '#e6dcc4', { arc: Math.PI, rz: 0.2, ry: 0.4 });
  sp(g, 0.22, -6.6, 0.2, -1.5, '#e6dcc4', { sx: 1.25, sy: 0.9, seg: 8 }); sp(g, 0.06, -6.5, 0.24, -1.36, '#5a4636', { seg: 6 }); sp(g, 0.06, -6.32, 0.24, -1.38, '#5a4636', { seg: 6 });
  // warm flat light/shadows and small clouds
  blobShadow(g, 0, -3.0, 2.8, 0.9, 0.16);
  if (!dusk) { cloud(g, -3.4, 6.2, -12, 1.0, '#fff'); cloud(g, 3.2, 6.8, -13, 0.9, '#f8fbff'); }
  return { group: g, update() {} };
}
