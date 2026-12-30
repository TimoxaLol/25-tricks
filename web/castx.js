// Extra doodle cast + props for the 25-story batch (registered into cast.js at startup).
const INK = '#15121c';
const base = { skin: '#fffdf7', cap: '#333', jacket: '#555', jacket2: '#444', shirt: '#f2e8d2', apron: '#555', mark: null, gloves: null, pants: '#333', boots: '#221a16', noApron: true, hair: 'short', hairCol: '#3a2c22' };
const mk = (o) => {
  const j = o.jacket || '#555';
  return { ...base, ...o, jacket2: o.jacket2 || j, apron: o.apron || j, cap: o.cap || o.hatCol || o.jacket || '#333' };
};
export const EXTRA_CAST = {
  // --- ancient / medieval commanders & rulers ---
  general:   mk({ jacket: '#8a3a28', jacket2: '#6a2a1c', shirt: '#f3e6c8', coat: true, tie: '#e6bc5c', pants: '#4a3424', hair: 'short', hairCol: '#2a221c', mustache: true, older: true }),
  general2:  mk({ jacket: '#3a5a7a', jacket2: '#2a4460', shirt: '#f0e8d8', coat: true, tie: '#c9a23a', pants: '#2a3444', hair: 'short', hairCol: '#4a3a2a', mustache: true, older: true, capFlat: true, hatCol: '#2a3e58' }),
  king:      mk({ jacket: '#6a2f7a', jacket2: '#4e205c', shirt: '#f6e8c8', coat: true, tie: '#e6bc5c', pants: '#3a2244', hair: 'short', hairCol: '#3a2a20', mustache: true, older: true, crown: true }),
  queen:     mk({ jacket: '#b03a52', jacket2: '#8a2a40', shirt: '#fff0e0', dress: true, skirt: '#9a2f46', hair: 'bun', hairCol: '#3a2a20', crown: true, older: true }),
  pharaoh:   mk({ jacket: '#e8d8a8', jacket2: '#c8b478', shirt: '#fff4d8', coat: true, tie: '#3a7ab0', pants: '#d8c898', hair: 'short', hairCol: '#1c1814', mustache: true, older: true, crown: true, crownCol: '#3a8ad0' }),
  egyptgen:  mk({ jacket: '#e0d0a8', jacket2: '#bca878', shirt: '#fff4d8', coat: true, tie: '#c9a23a', pants: '#c8b488', hair: 'short', hairCol: '#1c1814', stubble: true, helmet: true, hatCol: '#d8b050' }),
  // --- soldiers ---
  soldier:   mk({ jacket: '#7a4a2a', jacket2: '#5c3420', shirt: '#e8dcc0', coat: true, pants: '#3a3630', boots: '#221a14', stubble: true, helmet: true, hatCol: '#8a7a5a' }),
  soldier2:  mk({ jacket: '#3e5680', jacket2: '#2c4062', shirt: '#e8dcc0', coat: true, pants: '#2c3446', stubble: true, helmet: true, hatCol: '#6a7a9e' }),
  soldierN:  mk({ jacket: '#3a5a3e', jacket2: '#2a4430', shirt: '#e8dcc0', coat: true, pants: '#2a342c', stubble: true, capFlat: true, hatCol: '#3a523e' }),
  soldierD:  mk({ jacket: '#4a3a6a', jacket2: '#382c52', shirt: '#e8dcc0', coat: true, pants: '#2c2638', stubble: true, helmet: true, hatCol: '#8a7a4a' }),
  roman:     mk({ jacket: '#9a2c24', jacket2: '#761e18', shirt: '#e8dcc0', coat: true, pants: '#6a2420', boots: '#3a2018', hair: 'short', hairCol: '#2a1e18', helmet: true, hatCol: '#d0a43a' }),
  romangen:  mk({ jacket: '#8a2620', jacket2: '#6a1a16', shirt: '#f3e6c8', coat: true, tie: '#e6bc5c', pants: '#5a201c', hair: 'short', hairCol: '#3a2a20', mustache: true, older: true, helmet: true, hatCol: '#e6bc5c' }),
  gaul:      mk({ jacket: '#4e7a3a', jacket2: '#3a5c2c', shirt: '#efe2c4', coat: true, tie: '#c9a23a', pants: '#3c5a2c', hair: 'messy', hairCol: '#c98a3a', mustache: true }),
  greek:     mk({ jacket: '#efe6d2', jacket2: '#d2c6ac', shirt: '#fff8e8', coat: true, tie: '#3a6a9a', pants: '#d8ccb4', hair: 'short', hairCol: '#3a2c20', mustache: true, older: true }),
  parthian:  mk({ jacket: '#7a4a6a', jacket2: '#5c3650', shirt: '#efe2c4', coat: true, tie: '#d8b050', pants: '#d8c8a8', hair: 'short', hairCol: '#2a1c14', mustache: true, capFlat: true, hatCol: '#b08a3a' }),
  persian:   mk({ jacket: '#8a3e5c', jacket2: '#6a2c46', shirt: '#f6e8c8', coat: true, tie: '#e6bc5c', pants: '#3a2a3a', hair: 'short', hairCol: '#2a1c14', mustache: true, older: true, capFlat: true, hatCol: '#d8b050' }),
  scythian:  mk({ jacket: '#8a6a3a', jacket2: '#6a5028', shirt: '#efe2c4', coat: true, tie: '#7a2a2a', pants: '#4a3a28', hair: 'messy', hairCol: '#6a4a24', mustache: true, capFlat: true, hatCol: '#a8823e' }),
  hannibal:  mk({ jacket: '#5a2a6a', jacket2: '#421e50', shirt: '#f3e6c8', coat: true, tie: '#e6bc5c', pants: '#2e2038', hair: 'short', hairCol: '#2a1c14', mustache: true, older: true }),
  zhuge:     mk({ jacket: '#ece4d4', jacket2: '#cfc4ae', shirt: '#fffaf0', coat: true, tie: '#3a6a9a', pants: '#d8d0bc', hair: 'short', hairCol: '#1c1814', mustache: true, older: true, capFlat: true, hatCol: '#2a2e3c' }),
  // --- 18th-20th century ---
  officer:   mk({ jacket: '#4e5e3a', jacket2: '#3a482c', shirt: '#f0e6d0', coat: true, tie: '#8a2a26', pants: '#3a3a30', hair: 'short', hairCol: '#5a4a3a', mustache: true, older: true, capFlat: true, hatCol: '#465432' }),
  officer2:  mk({ jacket: '#6a4a34', jacket2: '#503624', shirt: '#f0e6d0', coat: true, tie: '#c9a23a', pants: '#4a3a2c', hair: 'short', hairCol: '#8a8078', mustache: true, older: true, tricorn: true, hatCol: '#2a2622' }),
  captain:   mk({ jacket: '#1f2c4e', jacket2: '#162040', shirt: '#f0e8d8', coat: true, tie: '#f0e8d8', pants: '#1c2238', hair: 'short', hairCol: '#3a2c22', mustache: true, older: true, tricorn: true, hatCol: '#1a1c28' }),
  sailor:    mk({ jacket: '#3e5a86', jacket2: '#2e4468', shirt: '#f4f0e4', coat: true, pants: '#2c3a54', hair: 'short', hairCol: '#3a2c22', stubble: true, bandana: true, bandanaCol: '#a8322c' }),
  sailor2:   mk({ jacket: '#8a7a5a', jacket2: '#6e6044', shirt: '#f4f0e4', coat: true, pants: '#4a4238', hair: 'short', hairCol: '#6a4a24', stubble: true, bandana: true, bandanaCol: '#2e4e7a' }),
  pirate:    mk({ jacket: '#2c2c3e', jacket2: '#1e1e2e', shirt: '#e8dcc0', coat: true, tie: '#a8322c', pants: '#3a2c22', hair: 'short', hairCol: '#2a1e18', stubble: true, mustache: true, bandana: true, bandanaCol: '#a8322c' }),
  pirate2:   mk({ jacket: '#5a3a2a', jacket2: '#40281c', shirt: '#e8dcc0', coat: true, tie: '#3a6a9a', pants: '#2e2620', hair: 'messy', hairCol: '#c98a3a', stubble: true, bandana: true, bandanaCol: '#2a2a2a' }),
  merchant:  mk({ jacket: '#5a4632', jacket2: '#42321f', shirt: '#f2e8d2', suit: true, tie: '#7a3a3a', pants: '#3a3028', hair: 'short', hairCol: '#4a3a2a', mustache: true, older: true, capFlat: true, hatCol: '#5a4a3a' }),
  business:  mk({ jacket: '#2e3e5e', jacket2: '#202c46', shirt: '#f4ead8', suit: true, tie: '#c9a23a', pants: '#26304a', hair: 'short', hairCol: '#3a2c20', bowler: true, hatCol: '#24222c', mustache: true }),
  business2: mk({ jacket: '#3e4a3a', jacket2: '#2c362a', shirt: '#f4ead8', suit: true, tie: '#8a3a3a', pants: '#2c342c', hair: 'short', hairCol: '#5a5048', glasses: true }),
  artisan:   mk({ jacket: '#7a5a3a', jacket2: '#5c4228', shirt: '#efe2c4', apron: '#d8c49a', noApron: false, pants: '#4a3a2a', hair: 'short', hairCol: '#4a3222', mustache: true, stubble: true }),
  mayor:     mk({ jacket: '#4a3a56', jacket2: '#362a40', shirt: '#f2e8d2', suit: true, tie: '#c9a23a', pants: '#342c40', hair: 'short', hairCol: '#6a5a50', mustache: true, older: true, bowler: true, hatCol: '#24202a' }),
  townsman:  mk({ jacket: '#8a6e4a', jacket2: '#6e5638', shirt: '#f0e6d2', cardigan: true, pants: '#4a4034', hair: 'short', hairCol: '#9a8a7a', mustache: true, older: true }),
  townsman2: mk({ jacket: '#4e6074', jacket2: '#3a4a5a', shirt: '#f4ead8', suit: true, tie: '#3f7a52', pants: '#3a3a44', hair: 'short', hairCol: '#4a3a2c', capFlat: true, hatCol: '#4a5a6a' }),
  townsw:    mk({ jacket: '#7a9a86', jacket2: '#5e7a68', shirt: '#fff0e0', dress: true, skirt: '#6a8a76', hair: 'bun', hairCol: '#8a7a6a', older: true }),
  townsw2:   mk({ jacket: '#c98a4a', jacket2: '#a86e38', shirt: '#fff0e0', dress: true, skirt: '#b87a3e', hair: 'pigtails', hairCol: '#6a4a2a' }),
  scholar:   mk({ jacket: '#5a4a3a', jacket2: '#42362a', shirt: '#f4efe2', labcoat: true, tie: '#6a3a3a', pants: '#3e362e', hair: 'short', hairCol: '#8a8078', mustache: true, older: true, glasses: true }),
  scholar2:  mk({ jacket: '#4a3e4a', jacket2: '#362c36', shirt: '#f4efe2', suit: true, tie: '#3a5a4a', pants: '#342c38', hair: 'messy', hairCol: '#9a928a', older: true, glasses: true }),
  journalist: mk({ jacket: '#6e6a5a', jacket2: '#544f42', shirt: '#f4ead8', coat: true, tie: '#7a3a3a', pants: '#484236', hair: 'short', hairCol: '#4a3a2a', stubble: true, capFlat: true, hatCol: '#5a5242' }),
  investor:  mk({ jacket: '#2c3a56', jacket2: '#1e2a42', shirt: '#f4ead8', suit: true, tie: '#d8b050', pants: '#263048', hair: 'short', hairCol: '#6a6058', mustache: true, older: true, bowler: true, hatCol: '#2a2830' }),
  worker:    mk({ jacket: '#7a5a3a', jacket2: '#5c4228', shirt: '#e8dcc8', coat: true, pants: '#5a4a38', hair: 'short', hairCol: '#3a2a1c', stubble: true, capFlat: true, hatCol: '#5a4a3a' }),
  peasant:   mk({ jacket: '#8a7a5a', jacket2: '#6c5e42', shirt: '#efe2c4', coat: true, pants: '#5a4a34', hair: 'messy', hairCol: '#6a5a3a', mustache: true }),
  peasant2:  mk({ jacket: '#6a7a5a', jacket2: '#506042', shirt: '#efe2c4', coat: true, pants: '#4a4a36', hair: 'short', hairCol: '#3a2c20', capFlat: true, hatCol: '#5a5a42', stubble: true }),
  peasantW:  mk({ jacket: '#a8805e', jacket2: '#866446', shirt: '#fff0e0', dress: true, skirt: '#967256', hair: 'bun', hairCol: '#6a4a2a' }),
  guard:     mk({ jacket: '#3e4254', jacket2: '#2c3040', shirt: '#e8dcc0', coat: true, pants: '#2c2e3a', stubble: true, helmet: true, hatCol: '#7a7e90' }),
  spy:       mk({ jacket: '#2e2e36', jacket2: '#202028', shirt: '#d8d0c0', coat: true, pants: '#26262e', hair: 'short', hairCol: '#3a2c22', stubble: true, hood: '#3a3a44', noApron: true }),
  // --- women ---
  lady:      mk({ jacket: '#7a4a6a', jacket2: '#5e3652', shirt: '#fff0e0', dress: true, skirt: '#6a3e5c', hair: 'bun', hairCol: '#5a3a22', older: true }),
  lady2:     mk({ jacket: '#c96a4a', jacket2: '#a85236', shirt: '#fff0e0', dress: true, skirt: '#b65a3e', hair: 'bun', hairCol: '#c98a3a' }),
  egyptw:    mk({ jacket: '#f0e6cc', jacket2: '#d0c4a4', shirt: '#fff8e8', dress: true, skirt: '#e2d6b8', hair: 'bun', hairCol: '#1c1814', crown: true, crownCol: '#e6bc5c' }),
  nurse:     mk({ jacket: '#f0ece0', jacket2: '#d6d0c0', shirt: '#f4f0e4', dress: true, skirt: '#e6e0d0', hair: 'short', hairCol: '#6a4a2a' }),
};

// ----- extra hand props (H = hand centre, s = scale, o = options) -----
function pScroll(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 10); g.scale(s, s); g.rotate(o.propRot ?? -0.12);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#f3e6c4'; g.beginPath(); g.roundRect(-78, -34, 156, 68, 12); g.fill(); g.stroke();
  g.fillStyle = '#e2cf9e'; g.beginPath(); g.ellipse(-78, 0, 17, 34, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(78, 0, 17, 34, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,44,30,0.6)'; g.lineWidth = 5; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(-42, i * 15); g.lineTo(46, i * 15); g.stroke(); }
  g.fillStyle = '#b8322c'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(30, -36, 18, 72, 5); g.fill(); g.stroke();
  g.restore();
}
function pMap(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 12); g.scale(s, s); g.rotate(o.propRot ?? -0.10);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#efe0b8'; g.beginPath(); g.moveTo(-84, -54); g.lineTo(20, -62); g.lineTo(84, -46); g.lineTo(76, 58); g.lineTo(-24, 64); g.lineTo(-86, 50); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(90,70,40,0.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -60); g.lineTo(-2, 62); g.stroke();
  g.strokeStyle = '#b8322c'; g.lineWidth = 7; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(-58, 34); g.quadraticCurveTo(-10, -20, 48, 10); g.stroke(); g.setLineDash([]);
  g.lineWidth = 8; g.beginPath(); g.moveTo(40, 0); g.lineTo(60, 22); g.moveTo(60, 0); g.lineTo(40, 22); g.stroke();
  g.restore();
}
function pSack(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 6); g.scale(s, s); g.rotate(o.propRot ?? 0.04);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
  g.fillStyle = '#d2b47a'; g.beginPath(); g.moveTo(-20, -58); g.quadraticCurveTo(-96, -6, -78, 50); g.quadraticCurveTo(0, 84, 78, 50); g.quadraticCurveTo(96, -6, 20, -58); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#b89660'; g.beginPath(); g.moveTo(-26, -58); g.lineTo(-44, -96); g.lineTo(44, -96); g.lineTo(26, -58); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#7a2a2a'; g.lineWidth = 9; g.beginPath(); g.moveTo(-28, -58); g.lineTo(26, -58); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.ellipse(-28, 8, 18, 34, 0.2, 0, 7); g.fill();
  g.fillStyle = '#f6ecd0'; for (const [dx, dy] of [[10, 34], [34, 22], [-14, 44]]) { g.beginPath(); g.ellipse(dx, dy, 8, 5, 0.4, 0, 7); g.fill(); }
  g.restore();
}
function pSword(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 6); g.scale(s, s); g.rotate(o.propRot ?? -0.35);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#c8d4de'; g.beginPath(); g.moveTo(-10, -20); g.lineTo(-6, -190); g.lineTo(10, -212); g.lineTo(22, -190); g.lineTo(20, -20); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.beginPath(); g.moveTo(4, -40); g.lineTo(8, -178); g.stroke();
  g.strokeStyle = INK; g.fillStyle = '#d8b050'; g.beginPath(); g.roundRect(-44, -24, 102, 20, 8); g.fill(); g.stroke();
  g.fillStyle = '#6a3a24'; g.beginPath(); g.roundRect(-14, -4, 28, 62, 10); g.fill(); g.stroke();
  g.fillStyle = '#d8b050'; g.beginPath(); g.arc(0, 62, 16, 0, 7); g.fill(); g.stroke();
  g.restore();
}
function pTorch(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 4); g.scale(s, s); g.rotate(o.propRot ?? -0.18);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#7a5230'; g.beginPath(); g.roundRect(-12, -92, 24, 168, 10); g.fill(); g.stroke();
  g.fillStyle = '#ff8a2a'; g.beginPath(); g.moveTo(-34, -100); g.quadraticCurveTo(-46, -150, -8, -150); g.quadraticCurveTo(-16, -178, 6, -206); g.quadraticCurveTo(10, -166, 30, -152); g.quadraticCurveTo(46, -124, 30, -100); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#ffd43a'; g.beginPath(); g.moveTo(-14, -104); g.quadraticCurveTo(-16, -146, 4, -170); g.quadraticCurveTo(12, -138, 16, -104); g.closePath(); g.fill();
  g.restore();
}
function makeFlag(col, stripe, emblem) {
  return function (g, H, s = 1, o = {}) {
    g.save(); g.translate(H[0], H[1] - 8); g.scale(s, s); g.rotate(o.propRot ?? -0.10);
    g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
    g.fillStyle = '#7a5a38'; g.beginPath(); g.roundRect(-8, -190, 16, 280, 8); g.fill(); g.stroke();
    g.fillStyle = col; g.beginPath(); g.moveTo(8, -184); g.quadraticCurveTo(74, -204, 150, -176); g.quadraticCurveTo(124, -140, 152, -100); g.quadraticCurveTo(76, -124, 8, -100); g.closePath(); g.fill(); g.stroke();
    if (stripe) { g.fillStyle = stripe; g.fillRect(8, -148, 138, 18); }
    if (emblem === 'skull') {
      g.fillStyle = '#fffdf2'; g.beginPath(); g.arc(74, -144, 22, 0, 7); g.fill();
      g.fillRect(62, -134, 24, 16);
      g.fillStyle = INK; g.beginPath(); g.arc(66, -145, 6, 0, 7); g.arc(82, -145, 6, 0, 7); g.fill();
      g.strokeStyle = '#fffdf2'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(44, -108); g.lineTo(104, -108); g.moveTo(40, -130); g.lineTo(108, -130); g.stroke();
    }
    g.restore();
  };
}
function pCup(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 6); g.scale(s, s); g.rotate(o.propRot ?? -0.08);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#e6bc5c'; g.beginPath(); g.moveTo(-44, -62); g.quadraticCurveTo(-40, 6, -14, 18); g.lineTo(-14, 32); g.lineTo(-40, 40); g.lineTo(40, 40); g.lineTo(14, 32); g.lineTo(14, 18); g.quadraticCurveTo(40, 6, 44, -62); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-20, -30, 8, 22, 0.1, 0, 7); g.fill();
  g.fillStyle = '#b8322c'; g.beginPath(); g.arc(0, -6, 8, 0, 7); g.fill();
  g.restore();
}
function pBread(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 8); g.scale(s, s); g.rotate(o.propRot ?? -0.06);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#d69a4e'; g.beginPath(); g.ellipse(0, 0, 78, 52, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#f0c47a'; g.beginPath(); g.ellipse(-8, -8, 52, 30, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(90,50,20,0.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-32, -14); g.lineTo(-6, 10); g.moveTo(-4, -18); g.lineTo(22, 6); g.moveTo(22, -14); g.lineTo(44, 4); g.stroke();
  g.restore();
}
function pArrow(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 8); g.scale(s, s); g.rotate(o.propRot ?? -0.3);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 8;
  g.fillStyle = '#8a6238'; g.beginPath(); g.roundRect(-100, -6, 200, 12, 6); g.fill(); g.stroke();
  g.fillStyle = '#c8d0d8'; g.beginPath(); g.moveTo(100, -18); g.lineTo(140, 0); g.lineTo(100, 18); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f0ece0'; g.beginPath(); g.moveTo(-100, 0); g.lineTo(-136, -22); g.lineTo(-76, -6); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-100, 0); g.lineTo(-136, 22); g.lineTo(-76, 6); g.closePath(); g.fill(); g.stroke();
  g.restore();
}
function pSkull(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 8); g.scale(s, s); g.rotate(o.propRot ?? 0);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#f2e8d0'; g.beginPath(); g.arc(0, -10, 56, Math.PI * 0.95, Math.PI * 2.05); g.lineTo(40, 36); g.lineTo(-40, 36); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-22, -6, 14, 16, 0, 0, 7); g.ellipse(22, -6, 14, 16, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(0, 8); g.lineTo(-8, 20); g.lineTo(8, 20); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 12, 26); g.lineTo(i * 12, 38); g.stroke(); }
  g.restore();
}
function pPaper(g, H, s = 1, o = {}) {
  g.save(); g.translate(H[0], H[1] - 10); g.scale(s, s); g.rotate(o.propRot ?? -0.10);
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#f8f2e2'; g.beginPath(); g.roundRect(-66, -84, 132, 168, 8); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,50,40,0.55)'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-42, -52 + i * 24); g.lineTo(42, -52 + i * 24); g.stroke(); }
  g.strokeStyle = '#b8322c'; g.lineWidth = 7; g.beginPath(); g.arc(28, 48, 18, 0, 7); g.stroke();
  g.restore();
}
export const EXTRA_PROPS = { scroll: pScroll, map: pMap, sack: pSack, sword: pSword, torch: pTorch, flagW: makeFlag('#f4f0e4', null, null), flagB: makeFlag('#221f28', null, 'skull'), flagR: makeFlag('#b8322c', '#e6bc5c', null), cup: pCup, bread: pBread, arrow: pArrow, skull: pSkull, paper: pPaper };
