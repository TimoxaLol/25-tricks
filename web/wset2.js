// Interior / monumental painted-diorama worlds, part 2 (palace, interior, Egypt, city gate, field, Roman camp, river night, market, ship deck).
import { G, bx, cy, cn, sp, to, M, floorPlane, lit, glow, blobShadow, skyTex, wallPlane, wallMat, THREE, rng, paintGeo } from './wkit.js';
import { campfire, skyPlane } from './wset1.js';
import { house, tower, tent, tree, pine, palm, column, banner, torch, lantern, barrel, crate, table, arch, fortWall, mountain, cloud, shipHull } from './wpieces.js';


// ---------------- ornate palace hall (Persia / India) ----------------
export function wPalace(g, o = {}) {
  const wall = o.wall || '#7a2e3c', wall2 = o.wall2 || '#5a2030', gold = o.gold || '#e6b84a', teal = o.teal || '#1e6a7a', floor = o.floor || '#e8dcc4', floor2 = o.floor2 || '#d4c4a4', night = !!o.night;
  // back wall with patterned panels
  wallPlane(g, 'carpet', wall, wall2, 26, 10, 0, 5, -7.2, 5, 2);
  bx(g, 26, 0.5, 0.5, 0, 0, -7.0, gold); bx(g, 26, 0.4, 0.5, 0, 4.6, -7.0, gold);
  // floor + carpet runner
  floorPlane(g, 'marble', floor, floor2, 26, 16, 0, 0.5, 0, [6, 4]);
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 11), new THREE.MeshBasicMaterial({ map: (() => { const m = wallMat('carpet', o.rug || '#8a2a34', o.rug2 || '#e6b84a', 1, 4); return m.map; })() }));
  cp.rotation.x = -Math.PI / 2; cp.position.set(0, 0.012, -1.4); g.add(cp);
  // colonnade
  for (const x of [-4.4, -2.2, 2.2, 4.4]) {
    column(g, x, -4.6, 4.8, o.col || '#f0e2c4', gold, { r: 0.3, seg: 10 });
    bx(g, 0.9, 0.35, 0.9, x, 5.2, -4.6, teal); bx(g, 0.7, 0.25, 0.7, x, 5.55, -4.6, gold);
  }
  // scalloped arches between columns
  for (const x of [-3.3, 0, 3.3]) {
    to(g, 1.1, 0.24, x, 4.3, -4.6, gold, { arc: Math.PI });
    bx(g, 2.2, 0.3, 0.4, x, 5.0, -4.6, wall2);
  }
  // throne dais on the right-back
  for (let k = 0; k < 3; k++) bx(g, 3.2 - k * 0.5, 0.24, 2.4 - k * 0.4, 2.9, k * 0.24, -5.0, k % 2 ? gold : '#d4a83a');
  bx(g, 1.5, 2.3, 0.3, 2.9, 0.72, -5.9, o.throne || '#9a3038'); bx(g, 1.3, 2.0, 0.12, 2.9, 0.86, -5.72, gold);
  bx(g, 1.7, 0.35, 0.8, 2.9, 1.5, -5.5, o.cushion || '#b83a44'); bx(g, 1.9, 0.7, 0.2, 2.9, 1.7, -5.95, o.cushion || '#b83a44');
  sp(g, 0.26, 2.9, 2.55, -5.9, gold, { seg: 7 }); sp(g, 0.14, 2.9, 2.9, -5.9, teal, { seg: 6 });
  // hanging lanterns
  for (const x of [-3.2, -0.8, 1.4, 3.8]) { cy(g, 0.02, 0.02, 1.0, x, 5.4, -4.0, gold, { seg: 4 }); sp(g, 0.26, x, 5.3, -4.0, '#ffdf8a', { mat: glow('#ffdf8a', 1.2), seg: 7 }); cy(g, 0.14, 0.2, 0.3, x, 4.92, -4.0, '#ffcf6a', { mat: glow('#ffcf6a', 1.15), seg: 6 }); }
  // curtains at the sides
  for (const [x, c] of [[-6.4, o.curt || '#1e6a7a'], [6.4, o.curt || '#1e6a7a']]) {
    bx(g, 0.3, 6.4, 0.3, x, 0, -4.4, gold);
    for (let k = 0; k < 4; k++) bx(g, 0.42 + (k % 2) * 0.1, 6.0, 0.7, x + (x < 0 ? 0.45 + k * 0.36 : -0.45 - k * 0.36), 0.2, -4.2, c, { ry: (x < 0 ? 1 : -1) * (0.25 + k * 0.12) });
    bx(g, 2.2, 0.24, 0.3, x, 6.2, -4.2, gold);
  }
  // giant pots with plants
  for (const [x, c] of [[-3.4, '#3f8a4a'], [4.7, '#3f8a4a']]) { cy(g, 0.34, 0.24, 0.62, x, 0.3, -3.6, gold, { seg: 9 }); for (let k = 0; k < 5; k++) { const a = k * 1.256; bx(g, 0.2, 0.95, 0.07, x + Math.cos(a) * 0.28, 0.95, -3.6 + Math.sin(a) * 0.28, c, { ry: -a, rz: 0.5 }); } }
  for (const x of [-2.0, 2.0]) { bx(g, 1.6, 0.14, 0.6, x, 0.35, -2.4, gold); bx(g, 1.5, 0.1, 0.56, x, 0.5, -2.4, o.cushion || '#b83a44'); for (const dx of [-0.65, 0.65]) bx(g, 0.14, 0.35, 0.5, x + dx, 0, -2.4, '#d4a83a'); }
  if (night) { for (const x of [-2.6, 2.6]) { cy(g, 0.05, 0.07, 1.5, x, 0, -3.2, '#3a2a1c', { seg: 5 }); sp(g, 0.2, x, 1.65, -3.2, '#ffcf6a', { mat: glow('#ffcf6a', 1.2), seg: 7 }); } }
  return { group: g, update() {} };
}

// ---------------- interior study / parlour / workshop / laboratory ----------------
export function wInterior(g, o = {}) {
  const wall = o.wall || '#a8704a', wall2 = o.wall2 || '#8a5838', wood = o.wood || '#6a4528', wood2 = o.wood2 || '#4e3018', floor = o.floor || '#8a5a34', floor2 = o.floor2 || '#74482a';
  const mode = o.mode || 'study';
  // room shell: floor, back wall, side walls, ceiling beam
  floorPlane(g, 'plank', floor, floor2, 20, 16, 0, 0.8, 0, [6, 5]);
  wallPlane(g, mode === 'lab' ? 'stone' : 'brick', wall, wall2, 20, 9, 0, 4.5, -4.6, 6, 3);
  bx(g, 20, 0.45, 0.4, 0, 0, -4.4, wood); bx(g, 20, 0.35, 0.4, 0, 4.4, -4.4, wood2);
  if (mode !== 'lab') for (let i = 0; i < 6; i++) bx(g, 0.16, 4.4, 0.12, -5 + i * 2, 0, -4.52, wood2);
  // side walls angled inward for depth
  bx(g, 0.3, 7.5, 7.5, -6.6, 0, -1.0, o.side || wall2, { mul: 0.8 });
  bx(g, 0.3, 7.5, 7.5, 6.6, 0, -1.0, o.side || wall2, { mul: 0.8 });
  // window with painted view (left or right)
  const wx = o.winX ?? -3.2, ww = o.winW || 2.2;
  wallPlane(g, 'brick', o.view ? '#000' : (o.skyWall || '#7ab6e8'), o.skyWall2 || '#a8d4f4', ww, 2.6, wx, 3.3, -4.52, 1, 1);
  bx(g, ww + 0.24, 0.16, 0.3, wx, 1.95, -4.4, wood2); bx(g, ww + 0.24, 0.16, 0.3, wx, 4.6, -4.4, wood2);
  bx(g, 0.12, 2.6, 0.3, wx, 2.05, -4.4, wood2); bx(g, 0.08, 2.6, 0.22, wx - ww / 4, 2.05, -4.4, wood2); bx(g, 0.08, 2.6, 0.22, wx + ww / 4, 2.05, -4.4, wood2);
  bx(g, ww + 0.5, 0.22, 0.55, wx, 1.82, -4.35, o.sill || '#d4b88a');
  // window view: sunlit sky + distant roofs (simple bright panels behind the opening)
  bx(g, ww, 1.0, 0.04, wx, 2.9, -4.49, o.skyLow || '#e8f0d8');
  sp(g, 0.22, wx + 0.5, 3.9, -4.48, '#fff2b8', { mat: glow('#fff2b8', 1.2), seg: 7 });
  // bookshelves on the right side
  if (mode !== 'workshop') {
    const sx = o.shelfX ?? 2.6, sw = o.shelfW || 3.2, sh = 3.8;
    bx(g, sw + 0.3, sh + 0.3, 0.45, sx, 0.0, -4.3, wood2);
    for (let r = 0; r < 3; r++) {
      bx(g, sw, 0.12, 0.52, sx, 0.18 + r * 1.18, -4.25, wood);
      const R = rng(300 + r * 7 + (o.seed || 0));
      for (let i = 0; i < 11; i++) {
        const bw = 0.16 + R() * 0.12, bh = 0.62 + R() * 0.26, bc = ['#a8383a', '#2f5a8a', '#3a7a4a', '#d4a23a', '#7a3a7a', '#d4d0c0', '#3a8a8a', '#b85a2a'][Math.floor(R() * 8)];
        bx(g, bw, bh, 0.32, sx - sw / 2 + 0.25 + i * (sw - 0.4) / 11, 0.3 + r * 1.18, -4.12, bc);
      }
    }
    bx(g, sw + 0.34, 0.22, 0.55, sx, sh + 0.2, -4.3, wood2);
  }
  // desk / table at back-center
  const tz = o.tableZ ?? -3.3, tw = o.tableW || 3.6;
  table(g, 0, tz, tw, 1.05, 0.86, o.table || wood);
  bx(g, tw + 0.1, 0.07, 1.15, 0, 0.86, tz, o.tableTop || '#8a5a34');
  if (o.deskBox !== false) { bx(g, tw * 0.42, 0.62, 0.95, -tw * 0.36, 0.06, tz, wood2); for (let k = 0; k < 2; k++) { bx(g, tw * 0.34, 0.2, 0.05, -tw * 0.36, 0.16 + k * 0.28, tz + 0.5, '#c9a24a'); sp(g, 0.04, -tw * 0.36, 0.26 + k * 0.28, tz + 0.54, '#3a2a1c', { seg: 5 }); } }
  // rug under the desk
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(o.rugW || 4.8, o.rugD || 3.0), new THREE.MeshBasicMaterial({ map: (() => { const m = wallMat('carpet', o.rug || '#8a3a3a', o.rug2 || '#d4a83a', 1, 1); return m.map; })() }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.013, tz + 1.2); g.add(rug);
  // side cabinet / chest
  bx(g, 1.4, 1.25, 0.9, -4.7, 0, -3.4, wood2); bx(g, 1.46, 0.12, 0.96, -4.7, 1.25, -3.4, wood);
  bx(g, 0.5, 0.09, 0.06, -4.7, 0.62, -2.93, '#c9a24a');
  // hanging lamps
  for (const x of o.lampX || [-1.6, 1.9]) { cy(g, 0.02, 0.02, 1.7, x, 4.3, -2.6, '#2a2018', { seg: 4 }); cn(g, 0.36, 0.34, x, 3.9, -2.6, o.lamp || '#c9883a', { seg: 8 }); sp(g, 0.11, x, 3.84, -2.6, '#fff0b8', { mat: glow('#fff0b8', 1.25), seg: 6 }); }
  // framed pictures
  for (const [x, y, w, h, c] of (o.frames || [[-1.0, 2.9, 0.95, 1.2, '#3a5a7a'], [0.9, 3.0, 0.8, 1.0, '#7a5a3a']])) {
    bx(g, w + 0.16, h + 0.16, 0.1, x, y, -4.4, '#c9a24a'); bx(g, w, h, 0.12, x, y + 0.08, -4.38, c);
    sp(g, w * 0.24, x, y + h * 0.58, -4.31, '#f0e0c8', { seg: 8 }); bx(g, w * 0.56, h * 0.34, 0.04, x, y + 0.18, -4.3, '#2a3a4a');
  }
  // mode-specific dressing on the desk/back wall
  if (mode === 'lab') {
    // skull + glassware + specimen jars on shelves
    for (let r = 0; r < 2; r++) { bx(g, 4.6, 0.12, 0.55, 2.6, 1.4 + r * 1.3, -4.25, wood); bx(g, 4.8, 0.2, 0.6, 2.6, 2.7, -4.25, wood2); }
    for (let i = 0; i < 5; i++) { const x = 0.9 + i * 0.82; cy(g, 0.14, 0.16, 0.42, x, 1.52, -4.15, ['#7ab8a8', '#d4b05a', '#b85a5a', '#8a9ac8', '#c8d0a0'][i], { seg: 7 }); cy(g, 0.1, 0.1, 0.08, x, 1.94, -4.15, '#5a4632', { seg: 7 }); }
    for (let i = 0; i < 4; i++) { const x = 1.0 + i * 0.95; cy(g, 0.12, 0.15, 0.4, x, 2.82, -4.12, ['#d4b05a', '#8a9ac8', '#b85a5a', '#7ab8a8'][i], { seg: 7 }); }
    // desk chemistry: flasks, microscope-ish brass tube, papers, skull
    for (const [x, c, s] of [[-1.1, '#7ad0c0', 1.0], [-0.65, '#f0c85a', 0.85], [1.25, '#e87a6a', 0.9]]) { sp(g, 0.18 * s, x, 1.08, -3.35, c, { mat: glow(c, 1.05), seg: 8 }); cy(g, 0.06 * s, 0.08 * s, 0.32 * s, x, 1.2, -3.35, c, { seg: 7 }); }
    bx(g, 0.09, 0.55, 0.09, 0.25, 1.32, -3.4, '#c9a24a', { rz: 0.35 });
    sp(g, 0.25, 0.15, 1.18, -3.4, '#f4efe0', { seg: 9 }); bx(g, 0.26, 0.16, 0.24, 0.15, 0.94, -3.4, '#e8e2d2'); sp(g, 0.06, 0.07, 1.15, -3.19, '#2a2028', { seg: 5 }); sp(g, 0.06, 0.24, 1.15, -3.19, '#2a2028', { seg: 5 });
    for (const [x, c] of [[-0.2, '#f0e8d0'], [0.75, '#e6dcc0']]) bx(g, 0.6, 0.04, 0.42, x, 0.95, -3.15, c, { ry: 0.1 });
  } else if (mode === 'shop') {
    // cash desk: strongbox, ledgers, scales, coins, quill
    bx(g, 0.85, 0.5, 0.55, 1.1, 0.95, -3.35, '#3a5a4a'); bx(g, 0.9, 0.09, 0.6, 1.1, 1.45, -3.35, '#c9a24a');
    for (let k = 0; k < 3; k++) bx(g, 0.62, 0.1, 0.44, -0.9, 0.96 + k * 0.09, -3.3, ['#8a3a3a', '#3a5a7a', '#7a5a2a'][k], { ry: k * 0.2 - 0.15 });
    for (let k = 0; k < 6; k++) sp(g, 0.07, 0.25 + (k % 3) * 0.16, 0.99, -3.1 + Math.floor(k / 3) * 0.1, '#f0c84a', { sy: 0.4, seg: 7 });
    cy(g, 0.025, 0.03, 0.42, 0.5, 0.95, -3.25, '#f4f0e4', { seg: 5, rz: 0.28 }); cn(g, 0.07, 0.3, 0.62, 1.28, -3.25, '#f4f0e4', { seg: 5, rz: -0.5 });
    // shelves of goods on the right
    for (let r = 0; r < 3; r++) { bx(g, 3.2, 0.14, 0.55, 2.8, 1.1 + r * 1.0, -4.2, wood); for (let i = 0; i < 6; i++) { const x = 1.5 + i * 0.52; if ((r + i) % 3 === 0) { cy(g, 0.14, 0.16, 0.36, x, 1.24 + r * 1.0, -4.15, ['#3a8a8a', '#b85a5a', '#d4a23a'][i % 3], { seg: 7 }); } else { bx(g, 0.3, 0.42 + (i % 2) * 0.1, 0.36, x, 1.24 + r * 1.0, -4.15, ['#8a3a3a', '#d4a83a', '#3a5a8a', '#e8dcc0'][i % 4]); } } }
  } else if (mode === 'workshop') {
    // cobbler / artisan bench: tools, boots, leather rolls on wall
    bx(g, 2.6, 1.1, 0.6, 2.7, 0.2, -4.2, wood2); bx(g, 2.8, 0.14, 0.7, 2.7, 1.3, -4.2, wood);
    for (let i = 0; i < 5; i++) { bx(g, 0.34, 0.42, 0.2, 1.56 + i * 0.56, 1.44, -4.15, ['#6a4024', '#8a5a34', '#4a2c18', '#a8764a', '#5a3a20'][i]); cy(g, 0.07, 0.09, 0.3, 1.56 + i * 0.56, 1.02, -4.0, '#3a2414', { seg: 6 }); }
    for (let i = 0; i < 4; i++) { bx(g, 0.12, 0.6, 0.06, 1.8 + i * 0.5, 2.7, -4.36, '#d4d0c8'); bx(g, 0.26, 0.14, 0.08, 1.8 + i * 0.5, 2.66, -4.32, '#6a4024'); }
    // counter with boots and tools
    bx(g, 0.42, 0.34, 0.26, -0.85, 0.95, -3.25, '#6a4024'); bx(g, 0.42, 0.34, 0.26, 0.95, 0.95, -3.25, '#8a5a34');
    for (let i = 0; i < 3; i++) bx(g, 0.07, 0.07, 0.5, -0.2 + i * 0.2, 0.96, -3.2, i % 2 ? '#c9a24a' : '#8a8a92', { ry: i * 0.3 });
  } else {
    // study desk: open ledger, ink pot & quill, candle, stack of books, map roll
    bx(g, 0.7, 0.06, 0.5, -0.9, 0.95, -3.3, '#f0e6d0', { ry: 0.08 }); bx(g, 0.7, 0.06, 0.5, -0.28, 0.95, -3.3, '#f0e6d0', { ry: -0.08 });
    cy(g, 0.07, 0.09, 0.14, 0.4, 0.95, -3.3, '#2a2a3a', { seg: 7 }); cn(g, 0.06, 0.36, 0.48, 1.15, -3.26, '#f4f0e8', { seg: 5, rz: -0.4 });
    for (let k = 0; k < 3; k++) bx(g, 0.62, 0.11, 0.44, 1.15, 0.95 + k * 0.105, -3.3, ['#8a3a3a', '#3a5a7a', '#7a5a2a'][k], { ry: k * 0.22 - 0.2 });
    cy(g, 0.07, 0.09, 0.3, -1.55, 0.95, -3.35, '#f0e0b0', { seg: 7 }); sp(g, 0.08, -1.55, 1.34, -3.35, '#ffd45a', { mat: glow('#ffd45a', 1.25), seg: 6 });
  }
  return { group: g, update() {} };
}

// ---------------- Egyptian temple / palace hall ----------------
export function wEgypt(g, o = {}) {
  const sand = o.sand || '#e0b878', gold = o.gold || '#e6b84a', teal = o.teal || '#2a8a8a', wall = o.wall || '#d8b888', night = !!o.night;
  wallPlane(g, 'stone', wall, o.wall2 || '#c4a276', 24, 9, 0, 4.5, -6.8, 7, 3);
  // painted hieroglyph bands on the wall
  for (const [y, c] of [[6.8, teal], [1.0, '#b8503a'], [4.1, gold]]) bx(g, 24, 0.26, 0.2, 0, y, -6.66, c);
  const R = rng(19);
  for (let i = 0; i < 22; i++) { const x = -7.6 + i * 0.72, y = 2.1 + (i % 3) * 1.3; bx(g, 0.2, 0.3, 0.06, x, y, -6.62, ['#2a6a8a', '#b8503a', '#3a7a5a', '#c9a23a'][i % 4], { rz: R() - 0.5 }); bx(g, 0.3, 0.08, 0.06, x + 0.06, y + 0.32, -6.62, ['#b8503a', '#2a6a8a'][i % 2]); }
  floorPlane(g, 'sand', o.floor || '#d8b482', o.floor2 || '#c8a472', 26, 16, 0, 0.5, 0, [7, 4]);
  // carpet
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 10), new THREE.MeshBasicMaterial({ map: wallMat('carpet', o.rug || '#b8503a', o.rug2 || '#e6b84a', 1, 4).map }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.012, -1.3); g.add(rug);
  // lotus columns
  for (const x of [-4.0, -2.3, 2.3, 4.0]) {
    column(g, x, -4.5, 4.6, o.col || '#e8d4a8', gold, { r: 0.3, seg: 10 });
    cy(g, 0.55, 0.3, 0.55, x, 5.0, -4.5, teal, { seg: 10 });
    for (let k = 0; k < 5; k++) { const a = k * 1.256; bx(g, 0.42, 0.5, 0.14, x + Math.cos(a) * 0.36, 5.42, -4.5 + Math.sin(a) * 0.36, k % 2 ? gold : teal, { ry: -a, rz: 0.35 }); }
    bx(g, 1.3, 0.3, 1.3, x, 5.92, -4.5, gold);
  }
  // lintel
  bx(g, 10.2, 0.55, 0.9, 0, 6.1, -4.5, o.lintel || '#c9a66a');
  for (let k = 0; k < 9; k++) bx(g, 0.5, 0.36, 0.1, -4 + k * 1.0, 6.2, -4.02, ['#b8503a', '#2a8a8a', '#e6b84a'][k % 3]);
  // pharaoh throne dais (right-back)
  for (let k = 0; k < 2; k++) bx(g, 3.0 - k * 0.5, 0.26, 2.2 - k * 0.4, 2.8, k * 0.26, -5.0, k ? gold : '#c9a66a');
  bx(g, 1.4, 2.2, 0.3, 2.8, 0.52, -5.7, '#b88a2a'); bx(g, 1.1, 1.8, 0.14, 2.8, 0.72, -5.54, gold); bx(g, 1.6, 0.3, 0.8, 2.8, 1.45, -5.3, o.cushion || '#b8503a');
  // obelisk and statue on the left
  bx(g, 0.6, 0.4, 0.6, -3.4, 0, -3.6, '#c9a66a'); cy(g, 0.16, 0.28, 3.2, -3.4, 0.4, -3.6, o.obelisk || '#c88a5a', { seg: 4, ry: Math.PI / 4 }); cn(g, 0.16, 0.36, -3.4, 3.6, -3.6, gold, { seg: 4, ry: Math.PI / 4 });
  for (let k = 0; k < 5; k++) bx(g, 0.2, 0.22, 0.04, -3.4, 0.9 + k * 0.5, -3.34, '#3a5a7a');
  // braziers
  for (const x of [-1.95, 1.95]) { cy(g, 0.08, 0.16, 1.35, x, 0, -2.9, '#8a6a3a', { seg: 7 }); cy(g, 0.34, 0.18, 0.3, x, 1.35, -2.9, '#c9a24a', { seg: 8 }); cn(g, 0.22, 0.55, x, 1.62, -2.9, '#ff8a2a', { seg: 5 }); cn(g, 0.12, 0.38, x, 1.68, -2.9, '#ffd45a', { seg: 5 }); }
  // large jars and plants
  for (const x of [-5.1, 5.2]) { cy(g, 0.3, 0.22, 0.95, x, 0, -3.6, o.jar || '#b8704a', { seg: 10 }); cy(g, 0.2, 0.3, 0.14, x, 0.95, -3.6, '#8a5030', { seg: 10 }); }
  cloud(g, -3.5, 6.0, -9, 0.9, '#ffffff'); cloud(g, 3.6, 6.4, -10, 1.0, '#f8f8ff');
  if (night) { floorPlane(g, 'sand', '#2a3050', '#222844', 30, 20, 0, -6, 0.0, [6, 4]); const moon = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), glow('#f4f0dc', 1.2)); moon.position.set(3.4, 5.4, -16); g.add(moon); }
  return { group: g, update() {} };
}

// ---------------- great city gate / fortress wall ----------------
export function wCityGate(g, o = {}) {
  const style = o.style || 'china'; // china | egypt | west
  const night = !!o.night;
  let stone = o.stone || '#b8a890', stone2 = o.stone2 || '#9a8a74', roof = o.roof || '#3a7a7a', accent = o.accent || '#c9483a', wood = o.wood || '#8a2a2a';
  if (style === 'egypt') { stone = o.stone || '#d8b888'; stone2 = o.stone2 || '#c4a276'; roof = o.roof || '#c9a24a'; accent = o.accent || '#2a8a8a'; wood = o.wood || '#b8704a'; }
  if (style === 'west') { stone = o.stone || '#a8a8a8'; stone2 = o.stone2 || '#8c8c92'; roof = o.roof || '#5a4a44'; accent = o.accent || '#3a5a9a'; wood = o.wood || '#5a4028'; }
  skyPlane(g, skyTex(o.top || (night ? '#0a1230' : '#3a78c8'), o.mid || (night ? '#1a2a55' : '#8ec2ea'), o.bot || (night ? '#2a3050' : '#f0e2c0'), night ? '#eef2ff' : '#fff2c8', night ? 0.78 : 0.7, 0.22, night ? '#141c38' : '#8a8a9a', night));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.72, 20), glow('#f4f0dc', 1.2)); moon.position.set(3.3, 5.3, -16); g.add(moon); }
  floorPlane(g, 'cobble', night ? '#6a6670' : (o.ground || '#bca888'), night ? '#5c5862' : (o.ground2 || '#a89474'), 34, 26, 0, -3, 0, [8, 6]);
  // distant hills
  for (const [x, z, r, h, c] of [[-8, -12.5, 6, 3.2, night ? '#3a3a58' : '#8a9ab0'], [8, -13, 6.4, 3.8, night ? '#343452' : '#7a8aa4']]) mountain(g, x, z, r, h, c, null, { seg: 8 });
  // main wall
  fortWall(g, -7.5, 7.5, -6.2, 6.0, stone, stone2, { acc: stone2 });
  // gate arch (wooden doors half open, dark tunnel)
  bx(g, 2.9, 4.3, 0.5, 0, 0, -5.95, '#2a2226');
  if (style === 'china') { to(g, 1.45, 0.34, 0, 4.3, -5.95, accent, { arc: Math.PI }); bx(g, 0.4, 4.3, 0.6, -1.65, 0, -5.9, accent); bx(g, 0.4, 4.3, 0.6, 1.65, 0, -5.9, accent); cn(g, 0.9, 0.6, -1.65, 4.3, -5.9, roof, { seg: 4, ry: Math.PI / 4 }); cn(g, 0.9, 0.6, 1.65, 4.3, -5.9, roof, { seg: 4, ry: Math.PI / 4 }); }
  else if (style === 'egypt') { bx(g, 3.4, 0.5, 0.7, 0, 4.2, -5.9, roof); for (let k = 0; k < 5; k++) bx(g, 0.44, 0.5, 0.12, -1.32 + k * 0.66, 4.72, -5.85, [accent, roof][k % 2]); }
  else { to(g, 1.45, 0.3, 0, 4.2, -5.95, stone2, { arc: Math.PI }); }
  bx(g, 1.25, 3.6, 0.2, -1.15, 0, -5.68, wood, { ry: 0.18 }); bx(g, 1.25, 3.6, 0.2, 1.15, 0, -5.68, wood, { ry: -0.18 });
  for (const y of [0.8, 1.7, 2.6]) { bx(g, 0.2, 0.2, 0.1, -1.2, y, -5.55, '#e6b84a'); bx(g, 0.2, 0.2, 0.1, 1.2, y, -5.55, '#e6b84a'); }
  // flanking towers / gatehouse
  for (const sx of [-1, 1]) {
    const tx = sx * 3.5;
    tower(g, tx, -5.9, 1.25, 7.6, stone, null, { crenel: true, band: stone2 });
    if (style === 'china') { cy(g, 1.6, 1.75, 0.45, tx, 7.6, -5.9, roof, { seg: 8 }); cn(g, 1.7, 1.7, tx, 8.05, -5.9, roof, { seg: 8 }); cy(g, 0.04, 0.05, 1.0, tx, 9.6, -5.9, '#3a2a1c', { seg: 5 }); bx(g, 0.9, 0.44, 0.05, tx + 0.48, 10.2, -5.9, accent); }
    else if (style === 'egypt') { cy(g, 1.55, 1.3, 0.5, tx, 7.6, -5.9, roof, { seg: 4, ry: Math.PI / 4 }); cy(g, 0.04, 0.05, 0.8, tx, 8.1, -5.9, roof, { seg: 5 }); }
    for (let k = 0; k < 3; k++) bx(g, 0.34, 0.72, 0.12, tx, 4.6 + k * 0.0, -4.62 + k * 0.0, '#2a2a36');
    // tall banner hanging down the wall
    bx(g, 0.62, 2.4, 0.08, tx + sx * -0.55, 3.1, -4.68, accent); bx(g, 0.62, 0.28, 0.1, tx + sx * -0.55, 3.1, -4.64, '#e6b84a'); cn(g, 0.31, 0.4, tx + sx * -0.55, 2.4, -4.62, accent, { seg: 3, ry: Math.PI / 2, sx: 0.1 });
  }
  // central gatehouse pavilion roof (upper storey)
  bx(g, 4.2, 1.5, 1.2, 0, 6.26, -6.1, wood);
  for (let k = 0; k < 4; k++) bx(g, 0.3, 1.3, 0.3, -1.8 + k * 1.2, 6.26, -5.48, accent);
  if (style === 'china') { cy(g, 2.9, 2.5, 0.42, 0, 7.76, -6.0, roof, { seg: 8 }); cn(g, 2.8, 1.5, 0, 8.18, -6.0, roof, { seg: 8 }); bx(g, 5.9, 0.16, 0.4, 0, 7.74, -4.75, '#e6b84a'); bx(g, 5.9, 0.16, 0.4, 0, 7.74, -7.25, '#e6b84a'); }
  else { cn(g, 2.6, 1.7, 0, 7.76, -6.0, roof, { seg: 4, ry: Math.PI / 4 }); }
  // braziers/torches + barrels + cart
  for (const x of [-2.2, 2.2]) { torch(g, x, -3.4, 1.9); }
  barrel(g, -4.5, -2.3, 0.95, wood); barrel(g, -5.0, -2.6, 0.88, wood); crate(g, 4.5, 0, -2.4, 0.52, '#8a6238'); crate(g, 5.05, 0, -2.6, 0.44, '#9a7040');
  // potted/planted shrubs at the wall foot
  for (const [x, z] of [[-2.5, -3.0], [2.5, -3.0]]) { cy(g, 0.34, 0.26, 0.5, x, 0, z, '#8a5a3a', { seg: 8 }); sp(g, 0.45, x, 0.8, z, style === 'egypt' ? '#4a8a52' : '#3f8048', { sy: 0.95 }); sp(g, 0.3, x - 0.26, 0.72, z + 0.1, '#357a40', { sy: 0.9 }); }
  if (night) { blobShadow(g, 0.0, -2.8, 1.6, 0.5, 0.22); }
  return { group: g, update() {} };
}

// ---------------- green field / hillfort / camp under open sky ----------------
export function wField(g, o = {}) {
  const night = !!o.night;
  skyPlane(g, skyTex(o.top || (night ? '#0a1230' : '#2e6ec2'), o.mid || (night ? '#1a2a55' : '#7cb8e8'), o.bot || (night ? '#2a3050' : '#d8ecf2'), night ? '#eef2ff' : '#fff6d8', night ? 0.76 : 0.74, 0.24, night ? '#141c38' : '#6a8a9a', night));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), glow('#f4f0dc', 1.2)); moon.position.set(3.2, 5.3, -16); g.add(moon); }
  else { cloud(g, -3.6, 5.6, -10, 1.0, '#ffffff'); cloud(g, 3.4, 6.1, -11, 1.1, '#ffffff'); cloud(g, 0.4, 6.8, -12, 0.8, '#f4f8ff'); }
  floorPlane(g, 'grass', o.ground || (night ? '#3e6a48' : '#5f9a48'), o.acc || (night ? '#356040' : '#7ab458'), 34, 26, 0, -3, 0, [7, 6]);
  // rolling hills
  for (const [x, z, r, c] of [[-7, -9.5, 4.6, night ? '#2e5240' : '#4f8a48'], [7.5, -10, 5, night ? '#2a4c3c' : '#468042'], [0, -11.5, 6.5, night ? '#325646' : '#5a9450']]) sp(g, r, x, -r * 0.5, z, c, { sy: 0.7, seg: 12 });
  // distant castle on a hill
  const cx = o.castleX ?? -2.2, cz = -9.2, cy0 = 2.0;
  sp(g, 3.6, cx, 0.4, cz, night ? '#2a4a3c' : '#4a8044', { sy: 0.62, seg: 12 });
  if (o.castle !== false) {
    const cc = night ? '#5a5a70' : '#b0a89a', cr = night ? '#3a3a52' : '#8a4040';
    bx(g, 4.2, 1.8, 1.2, cx, cy0 + 0.2, cz, cc); for (let k = 0; k < 6; k++) bx(g, 0.42, 0.4, 0.35, cx - 1.8 + k * 0.72, cy0 + 2.0, cz + 0.45, cc);
    for (const dx of [-1.9, 0.2, 1.9]) tower(g, cx + dx, cz + 0.2, 0.5, 2.6 + (dx === 0.2 ? 0.8 : 0), cc, cr, { seg: 8 });
    for (let k = 0; k < 3; k++) bx(g, 0.3, 0.5, 0.1, cx - 1.0 + k * 1.0, cy0 + 1.0, cz + 0.65, night ? '#ffd27a' : '#3a4050');
  }
  // forest edge
  for (const [x, z, s] of [[-6.4, -6.4, 1.1], [-5.3, -7.2, 1.3], [-4.2, -6.8, 1.0], [6.2, -6.5, 1.15], [5.2, -7.3, 1.3], [4.2, -6.9, 0.95], [7.2, -5.6, 0.9]]) tree(g, x, z, s, night ? '#2a5a40' : '#3f8a3a', night ? '#224c36' : '#2e6e30');
  // palisade hillfort ring or camp tents
  if (o.palisade) {
    for (let i = 0; i < 16; i++) {
      const a = Math.PI * (0.08 + 0.84 * i / 15), rx = 4.9, rz = 2.3, x = Math.cos(a) * rx, z = -5.4 + Math.sin(a) * rz * -0.4 + Math.sin(a) * 0.9;
      const y0 = 0.25 + Math.sin(a * 3.1) * 0.2;
      cy(g, 0.11, 0.13, 2.3, x, 0, -5.4 - Math.sin(a) * 1.5, '#6e4c2c', { seg: 6 }); cn(g, 0.13, 0.36, x, 2.3, -5.4 - Math.sin(a) * 1.5, '#8a6238', { seg: 6 });
    }
    // huts inside the ring
    for (const [x, z, r] of [[-1.9, -6.2, 1.0], [1.7, -6.5, 1.1], [0, -7.4, 1.2]]) { cy(g, r * 0.85, r, 1.2, x, 0.2, z, '#b89a6a', { seg: 10 }); cn(g, r * 1.3, 1.5, x, 1.4, z, '#c9a24a', { seg: 10 }); cy(g, 0.05, 0.06, 0.7, x, 2.9, z, '#5a3e28', { seg: 5 }); }
  }
  if (o.camp) {
    tent(g, -3.2, -4.6, 1.35, 2.5, o.camp, { stripe: o.camp2 || '#e6c26a', flag: o.camp2 || '#e6c26a' });
    tent(g, 3.1, -4.8, 1.2, 2.2, o.campB || o.camp, { flag: o.camp2 || '#e6c26a' });
    tent(g, 5.0, -5.6, 1.0, 1.8, o.camp, { seg: 4 });
  }
  campfire(g, 0.0, -2.75, night || !!o.fire);
  for (const x of [-2.0, 2.0]) torch(g, x, -3.0, 1.7, 0, night ? '#ffbe4a' : '#ff9a3a');
  crate(g, -4.1, 0, -2.3, 0.5, '#8a6238'); barrel(g, 4.0, -2.25, 0.9); barrel(g, 4.45, -2.6, 0.84);
  if (o.well) { cy(g, 0.6, 0.66, 0.8, 0, 0, -3.6, '#9a9a9a', { seg: 10 }); for (const dx of [-0.6, 0.6]) cy(g, 0.06, 0.07, 1.7, dx, 0, -3.6, '#5a3e2c', { seg: 5 }); cn(g, 0.95, 0.55, 0, 1.7, -3.6, '#8a3a34', { seg: 4, ry: Math.PI / 4 }); }
  for (const [x, z, s, c] of [[-2.8, 0.2, 0.26, '#9a9a9a'], [2.9, 0.5, 0.3, '#8a8a8a'], [2.2, 1.3, 0.2, '#a0a0a0']]) sp(g, s, x, s * 0.5, z, c, { sy: 0.6, seg: 7 });
  return { group: g, update() {} };
}

// ---------------- Roman siege camp outside a hillfort ----------------
export function wRomanCamp(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#3a74c2', o.mid || '#90c0e8', o.bot || '#e6e2cc', '#fff2cc', 0.28, 0.22, '#7a8a9a', false));
  floorPlane(g, 'dirt', o.ground || '#8a9a5e', o.acc || '#7a8a50', 34, 26, 0, -3, 0, [7, 6]);
  // hillfort walls on the background hill (Alesia-like)
  sp(g, 6.5, 0.5, 0.3, -10.5, '#5a8a4c', { sy: 0.62, seg: 14 });
  for (const [x, z, h] of [[-3.6, -8.4, 3.4], [-2.0, -8.0, 3.4], [-0.4, -7.9, 3.4], [1.2, -8.0, 3.4], [2.8, -8.3, 3.4], [4.2, -8.8, 3.4]]) { tower(g, x, z, 0.62, h, '#8a6a48', null, { crenel: true, band: '#6e5238' }); }
  for (const [x, z] of [[-3.0, -8.2], [0.4, -7.95], [3.5, -8.5]]) tower(g, x, z, 0.85, 5.2, '#96744e', '#6a3a2a', { seg: 8 });
  // Roman palisade and watchtowers
  const wood = o.wood || '#8a6238', wood2 = o.wood2 || '#6e4c2c', red = o.red || '#b8382c';
  for (let i = 0; i < 22; i++) { const x = -7.5 + i * 0.7; cy(g, 0.1, 0.12, 2.5, x, 0, -6.2, wood2, { seg: 5 }); cn(g, 0.12, 0.34, x, 2.5, -6.2, wood, { seg: 5 }); }
  bx(g, 15.2, 0.18, 0.24, 0, 1.55, -6.15, wood); bx(g, 15.2, 0.18, 0.24, 0, 0.8, -6.15, wood);
  for (const sx of [-1, 1]) {
    const tx = sx * 4.3;
    for (const dx of [-0.55, 0.55]) for (const dz of [-0.4, 0.4]) cy(g, 0.09, 0.11, 3.8, tx + dx, 0, -5.2 + dz, wood2, { seg: 5 });
    bx(g, 1.5, 0.3, 1.1, tx, 3.4, -5.1, wood); bx(g, 1.3, 0.75, 0.1, tx, 3.7, -4.58, wood);
    cn(g, 1.1, 0.9, tx, 4.4, -5.1, o.towerRoof || '#7a4a32', { seg: 4, ry: Math.PI / 4 });
    bx(g, 0.08, 1.4, 0.08, tx, 5.0, -5.1, wood2); bx(g, 0.72, 0.38, 0.05, tx + 0.38, 5.9, -5.1, red);
  }
  // Roman leather tents (cream) in neat rows
  const tc = o.tent || '#e2d4b4', tc2 = o.tent2 || '#c9b48c';
  tent(g, -2.5, -4.3, 1.35, 2.6, tc, { stripe: tc2, flag: red, pole: wood2 });
  tent(g, 0.3, -4.6, 1.2, 2.3, tc2, { flag: red, pole: wood2 });
  tent(g, 3.0, -4.5, 1.3, 2.5, tc, { stripe: tc2, flag: red, pole: wood2 });
  tent(g, 5.3, -5.3, 1.1, 2.1, tc2, { flag: red });
  tent(g, -5.2, -5.2, 1.15, 2.2, tc2, { flag: red });
  // red shields racked, supply crates, burning fire, smoke-free torches
  for (let i = 0; i < 4; i++) { cy(g, 0.26, 0.26, 0.08, -3.85 + i * 0.02, 0.3, -2.15 - i * 0.26, red, { seg: 10, rx: Math.PI / 2 }); sp(g, 0.08, -3.83, 0.3, -2.15 - i * 0.26, '#e6b84a', { seg: 6 }); }
  crate(g, 3.6, 0, -2.3, 0.5, wood); crate(g, 4.12, 0, -2.55, 0.42, '#9a7040'); barrel(g, -4.5, -2.3, 0.9, wood); barrel(g, 4.6, -2.9, 0.85, wood);
  campfire(g, 0.0, -2.8, true);
  // boulder & tree
  for (const [x, z, s, c] of [[-3.2, 0.6, 0.34, '#9a9a96'], [3.4, 0.7, 0.3, '#8a8a88']]) sp(g, s, x, s * 0.5, z, c, { sy: 0.6, seg: 7 });
  tree(g, -6.1, -3.8, 1.0, '#4a8a3a', '#3a7430'); tree(g, 6.2, -4.0, 0.95, '#4a8a3a', '#3a7430');
  return { group: g, update() {} };
}

// ---------------- night river / marsh with straw boats ----------------
export function wRiverNight(g, o = {}) {
  const boats = o.boats ?? 2;
  skyPlane(g, skyTex(o.top || '#08102a', o.mid || '#18264e', o.bot || '#2a3658', '#eef2ff', 0.72, 0.22, '#0e1630', true));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.85, 24), glow('#f6f2de', 1.25)); moon.position.set(3.3, 5.4, -15.5); g.add(moon);
  // moon reflection column on the water
  floorPlane(g, 'water', o.water || '#1c3a66', o.water2 || '#142c54', 44, 26, 0, -4, 0.0, [9, 6]);
  for (let k = 0; k < 7; k++) bx(g, 0.7 + (k % 3) * 0.3, 0.02, 0.16, 3.0 + Math.sin(k * 2.1) * 0.4, 0.02, -8 + k * 1.1, '#dfe8ff', { mat: glow('#dfe8ff', 1.0) });
  // dark reed bank silhouettes at the horizon and sides
  for (const [x, z, r, c] of [[-8, -9, 5, '#16283a'], [8, -9.5, 5.2, '#132236'], [0, -11.5, 7, '#1a2e42']]) sp(g, r, x, -r * 0.35, z, c, { sy: 0.72, seg: 10 });
  for (const [x, z, s] of [[-5.4, -5.4, 1.1], [-6.6, -6.0, 1.3], [5.6, -5.6, 1.15], [6.8, -6.2, 1.3], [4.6, -6.6, 1.0]]) pine(g, x, z, s, '#132a36', '#1a3644');
  // wooden landing deck in the foreground (actors stand here)
  floorPlane(g, 'deck', o.dock || '#3e3448', o.dock2 || '#322a3c', 15, 7.2, 0, 0.5, 0.14, [6, 4]);
  bx(g, 15, 0.24, 0.3, 0, 0.0, 4.15, '#241e2c'); bx(g, 15, 0.24, 0.3, 0, 0.0, -3.12, '#241e2c');
  for (let i = 0; i < 7; i++) { cy(g, 0.11, 0.13, 0.6, -6 + i * 2, 0.0, 4.15, '#2c2436', { seg: 6 }); cy(g, 0.11, 0.13, 0.85, -6 + i * 2, 0.0, -3.12, '#2c2436', { seg: 6 }); }
  // moored boats with straw dummies (silhouettes + rim light)
  for (let b = 0; b < boats; b++) {
    const bx0 = boats === 1 ? -2.2 : (b === 0 ? -3.6 : 2.6), bz = -5.4 - (b % 2) * 0.5, s = boats === 1 ? 1.15 : 0.92 + (b % 2) * 0.08;
    bx(g, 3.1 * s, 0.5 * s, 0.95 * s, bx0, 0.05, bz, o.boatCol || '#5a4234');
    bx(g, 3.3 * s, 0.14 * s, 1.05 * s, bx0, 0.5 * s, bz, o.boatTrim || '#8a6a4a');
    cn(g, 0.42 * s, 0.5 * s, bx0 - 1.55 * s, 0.2, bz, o.boatCol || '#5a4234', { seg: 4, rz: Math.PI / 2, ry: Math.PI / 4 });
    cn(g, 0.42 * s, 0.5 * s, bx0 + 1.55 * s, 0.2, bz, o.boatCol || '#5a4234', { seg: 4, rz: -Math.PI / 2, ry: Math.PI / 4 });
    // straw dummies in the boat
    for (let d = 0; d < 3; d++) {
      const dx = bx0 + (d - 1) * 0.78 * s, col = o.straw || '#c9a65a';
      cy(g, 0.09 * s, 0.12 * s, 0.85 * s, dx, 0.5 * s, bz, '#4a3a2a', { seg: 5 });
      sp(g, 0.21 * s, dx, 1.5 * s, bz, col, { seg: 8, sy: 0.9 });
      bx(g, 0.6 * s, 0.09 * s, 0.14 * s, dx, 1.28 * s, bz, '#5a3e2c');
      cn(g, 0.24 * s, 0.3 * s, dx, 1.72 * s, bz, o.hat || '#7a5a32', { seg: 7 });
      if (o.arrows) for (let a = 0; a < 4; a++) { bx(g, 0.035, 0.72, 0.035, dx - 0.18 + a * 0.12, 1.35 * s, bz + 0.14, '#d8c8a0', { rz: (a - 1.5) * 0.22 }); bx(g, 0.1, 0.14, 0.04, dx - 0.18 + a * 0.12, 1.35 * s + 0.5, bz + 0.16, '#e6dcc0'); }
    }
    cy(g, 0.03, 0.035, 1.9 * s, bx0 + 0.9 * s, 0.5 * s, bz - 0.25, '#3a2c24', { seg: 5, rz: -0.25 });
  }
  // reeds on the bank
  for (const [x, z, n] of [[-5.2, -2.6, 7], [5.2, -2.7, 7], [-4.5, -2.2, 5], [4.6, -2.3, 5]]) for (let i = 0; i < n; i++) cy(g, 0.02, 0.03, 1.1 + (i % 3) * 0.3, x + (i - n / 2) * 0.16, 0, z + (i % 2) * 0.14, o.reed || '#3a6a4a', { seg: 4, rz: (i - n / 2) * 0.06 });
  torch(g, -6.0, -2.9, 2.0, 0, '#ffbe4a'); torch(g, 6.0, -2.9, 2.0, 0, '#ffbe4a');
  barrel(g, -4.6, -2.3, 0.9, '#4a3a34'); crate(g, 4.6, 0.14, -2.4, 0.5, '#5a4638');
  return { group: g, update() {} };
}

// ---------------- bazaar / market square ----------------
export function wMarket(g, o = {}) {
  skyPlane(g, skyTex(o.top || '#2e6ec2', o.mid || '#86bfe8', o.bot || '#f0e0bc', '#fff2c8', 0.76, 0.22, '#a88a5a', false));
  floorPlane(g, 'sand', o.ground || '#d4ae78', o.acc || '#e8c48e', 34, 26, 0, -3, 0, [8, 6]);
  const wallA = o.wallA || '#e0b888', wallB = o.wallB || '#c89868', roof = o.roof || '#8a5a3a';
  house(g, -5.0, -6.0, 3.0, 5.0, 1.8, wallA, roof, { rows: 2, cols: 2, win: '#2a3a4a', door: '#3a5a6a', dome: true });
  house(g, 0.0, -6.4, 3.4, 4.2, 1.8, wallB, roof, { rows: 2, cols: 3, win: '#2a3a4a', door: '#5a3a24' });
  house(g, 5.0, -6.0, 3.0, 5.4, 1.8, wallA, roof, { rows: 3, cols: 2, win: '#2a3a4a', door: '#3a5a6a', dome: true });
  tower(g, -1.9, -6.6, 0.6, 7.6, wallA, o.minaret || '#2a8a8a', { seg: 8 }); tower(g, 2.0, -6.6, 0.55, 6.8, wallB, o.minaret || '#2a8a8a', { seg: 8 });
  // market stalls with striped awnings
  const cols = [['#c9483a', '#f4e8d0'], ['#2a8a8a', '#f4e8d0'], ['#d4a23a', '#8a3a5a'], ['#3a6ab0', '#f4e8d0']];
  [[-3.6, -3.0, 0], [3.6, -3.1, 1], [-5.2, -4.4, 2], [5.1, -4.4, 3]].forEach(([sx, sz, ci]) => {
    const [c1, c2] = cols[ci];
    for (const dx of [-0.9, 0.9]) for (const dz of [-0.55, 0.55]) cy(g, 0.045, 0.055, 2.0, sx + dx, 0, sz + dz, '#6e4c2c', { seg: 5 });
    for (let k = 0; k < 6; k++) bx(g, 0.34, 0.08, 1.5, sx - 0.85 + k * 0.34, 2.08 - Math.abs(k - 2.5) * 0.06, sz, k % 2 ? c2 : c1, { rz: (k - 2.5) * -0.03 });
    table(g, sx, sz, 2.0, 1.0, 1.0, '#7a5632');
    for (let k = 0; k < 4; k++) { const px = sx - 0.7 + k * 0.46; if ((k + ci) % 2) sp(g, 0.16, px, 1.16, sz, ['#d9483a', '#e6b23a', '#5a9a4a', '#d47a3a'][(k + ci) % 4], { seg: 7 }); else cy(g, 0.13, 0.16, 0.34, px, 1.0, sz, ['#2a8a8a', '#b85a2a', '#8a5aa0'][k % 3], { seg: 7 }); }
    bx(g, 0.8, 0.62, 0.08, sx, 2.0, sz, ['#8a3a3a', '#1e6a7a', '#a87a2a', '#3a4a8a'][ci]); bx(g, 0.5, 0.14, 0.1, sx, 2.24, sz + 0.03, '#f4e8d0');
  });
  // carpets hung & rugs on ground, baskets, jars, sacks
  for (const [x, c1, c2] of [[-2.9, '#8a2a34', '#e6b84a'], [2.9, '#1e5a8a', '#e6b84a']]) { bx(g, 1.0, 1.9, 0.08, x, 0.9, -4.4, c2); bx(g, 0.84, 1.74, 0.1, x, 0.98, -4.37, c1); }
  for (const [x, z, c1, c2] of [[-1.7, -1.4, '#8a2a34', '#e6b84a'], [1.8, -1.5, '#1e5a72', '#e6b84a']]) { bx(g, 1.6, 0.04, 1.1, x, 0.02, z, c2, { ry: 0.12 }); bx(g, 1.4, 0.05, 0.9, x, 0.03, z, c1, { ry: 0.12 }); }
  for (const [x, z, s] of [[-5.6, -2.6, 0.46], [-5.0, -2.2, 0.4], [5.5, -2.5, 0.44], [2.95, -2.1, 0.34], [-3.0, -2.2, 0.32]]) { sp(g, s, x, s * 0.8, z, '#d8c098', { sy: 0.85, seg: 9 }); bx(g, 0.14, 0.1, 0.12, x, s * 1.6, z, '#a8885a'); }
  return { group: g, update() {} };
}

// ---------------- ship deck (pirate / merchant) with switchable mast flag ----------------
function flagTex(kind) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 160; const c = cv.getContext('2d');
  if (kind === 'trade') {
    c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, 256, 160);
    c.fillStyle = '#b8382c'; c.fillRect(0, 0, 256, 26); c.fillRect(0, 134, 256, 26); c.fillRect(0, 0, 26, 160); c.fillRect(230, 0, 26, 160);
    c.fillStyle = '#e6b84a'; c.beginPath(); c.arc(128, 80, 28, 0, 7); c.fill();
    c.fillStyle = '#b8382c'; c.beginPath(); c.arc(128, 80, 14, 0, 7); c.fill();
  } else if (kind === 'white') {
    c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, 256, 160);
    c.strokeStyle = '#d8d2c2'; c.lineWidth = 6; c.strokeRect(14, 14, 228, 132);
    c.fillStyle = '#d4a23a'; c.beginPath(); c.arc(128, 80, 26, 0, 7); c.fill();
  } else {
    c.fillStyle = '#1e1b24'; c.fillRect(0, 0, 256, 160);
    c.fillStyle = '#f0ece0';
    c.beginPath(); c.arc(128, 66, 30, 0, 7); c.fill();
    c.fillRect(112, 90, 32, 22);
    c.fillStyle = '#1e1b24'; c.beginPath(); c.arc(118, 62, 8, 0, 7); c.arc(138, 62, 8, 0, 7); c.fill();
    c.fillRect(122, 76, 12, 4);
    c.strokeStyle = '#f0ece0'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(84, 116); c.lineTo(172, 140); c.moveTo(172, 116); c.lineTo(84, 140); c.stroke();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function wDeck(g, o = {}) {
  const night = false;
  skyPlane(g, skyTex(o.top || '#2a68bc', o.mid || '#84bcE8', o.bot || '#e4eef2', '#fff6d8', 0.76, 0.22, '#3a78a0', false));
  floorPlane(g, 'water', o.sea || '#2476a6', o.sea2 || '#1a6694', 60, 40, 0, -16, -0.4, [10, 8]);
  // deck planks (foreground, we are on the ship)
  floorPlane(g, 'deck', o.deck || '#b08a5c', o.deck2 || '#9a7650', 16, 9, 0, 0.2, 0.16, [6, 4]);
  bx(g, 16, 0.3, 0.34, 0, 0.0, 4.5, '#5a4028'); bx(g, 16, 0.26, 0.34, 0, 0.0, -4.1, '#5a4028');
  // ship railing along the back edge (with gap)
  for (let i = 0; i < 11; i++) { const x = -7.2 + i * 1.44; cy(g, 0.07, 0.08, 1.05, x, 0.16, -4.15, o.rail || '#6e4c2c', { seg: 6 }); sp(g, 0.1, x, 1.28, -4.15, '#c9a24a', { seg: 6 }); }
  bx(g, 16, 0.1, 0.16, 0, 0.95, -4.15, o.rail || '#6e4c2c'); bx(g, 16, 0.08, 0.12, 0, 0.58, -4.15, o.rail || '#6e4c2c');
  // main mast + big sail + yard + rigging lines
  const mx = o.mastX ?? 3.0, mz2 = -3.6;
  cy(g, 0.16, 0.24, 6.2, mx, 0.16, mz2, '#5a3e28', { seg: 8 });
  bx(g, 3.6, 0.14, 0.14, mx - 0.1, 5.0, mz2, '#4a3220', { ry: 0.0 });
  bx(g, 3.2, 2.6, 0.08, mx - 0.1, 2.42, mz2 + 0.16, o.sail || '#f0e6d0');
  for (const y of [2.6, 3.7, 4.8]) bx(g, 3.3, 0.08, 0.12, mx - 0.1, y, mz2 + 0.2, o.sailStripe || '#c9483a');
  for (const [x1, y1, x2, y2] of [[mx, 5.6, -5.6, 1.4], [mx, 5.2, 6.4, 1.1], [mx, 4.2, -1.0, 1.2], [mx, 4.6, 7.0, 1.3]]) {
    const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1);
    bx(g, len, 0.04, 0.04, (x1 + x2) / 2, (y1 + y2) / 2, mz2 + 0.2, '#3a2c22', { rz: ang });
  }
  // switchable flag on the mast top (shot.flag: 'trade' | 'white' | 'black')
  const fw = 1.7, fh = 1.06, fy = 4.95, fx = mx + 1.12;
  const flagMats = { trade: new THREE.MeshBasicMaterial({ map: flagTex('trade'), side: THREE.DoubleSide }), white: new THREE.MeshBasicMaterial({ map: flagTex('white'), side: THREE.DoubleSide }), black: new THREE.MeshBasicMaterial({ map: flagTex('black'), side: THREE.DoubleSide }) };
  const flags = {};
  for (const k of ['trade', 'white', 'black']) { const f = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), flagMats[k]); f.position.set(fx, fy, mz2 + 0.25); f.visible = false; f.userData.flag = k; g.add(f); flags[k] = f; }
  // flag halyard rope running from mast top down to deck cleat near actors
  bx(g, 0.04, 3.6, 0.04, mx - 0.16, 2.5, mz2 + 0.12, '#d8c8a0', { rz: 0.04 });
  // barrels, crates, coil of rope, cannon, bucket
  barrel(g, -4.2, -3.4, 1.0, o.crate || '#7a5230'); barrel(g, -4.8, -3.2, 0.9, '#6e4a2c'); crate(g, -3.7, 0.16, -3.3, 0.62, '#8a6238'); crate(g, -3.0, 0.16, -3.55, 0.48, '#9a7040');
  to(g, 0.3, 0.08, 5.2, 0.38, -2.6, '#c9a878', { rx: Math.PI / 2 }); to(g, 0.22, 0.07, 5.2, 0.5, -2.6, '#b89868', { rx: Math.PI / 2 });
  // small ship in the distance on the right
  shipHull(g, -7.4, -0.7, -12, 0.8, '#4a3020', '#c9a24a', '#e8dcc0', null, { depth: 1.3 });
  shipHull(g, 8.2, -0.8, -13, 0.7, '#3e2a1c', '#b88a3a', o.sailB || '#e6d8c0', null, { depth: 1.3 });
  cloud(g, -4.2, 5.6, -11, 1.1, '#ffffff'); cloud(g, 0.6, 6.4, -12, 0.9, '#f6faff');
  return {
    group: g,
    update(sec, shot) {
      const want = (shot && shot.flag) || o.flag || 'black';
      for (const k in flags) flags[k].visible = (k === want);
      if (flags[want]) { flags[want].rotation.y = Math.sin(sec * 2.2) * 0.18; flags[want].position.x = fx + Math.sin(sec * 2.2) * 0.05; flags[want].skew = 0; }
    },
  };
}
