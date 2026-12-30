// Lightweight painted-diorama kit for the 25-story batch.
// Flat MeshBasicMaterial + baked vertex-colour shading (one fixed sun) + a few canvas textures:
// cheap for SwiftShader, yet deep 3D sets with volume, colour and light. No lights, shadows,
// PMREM, DOF, bloom, grain, haze or FXAA anywhere (crisp, sharp render).
import * as THREE from './lib/three.module.js';
import { rng, clamp, lerp } from './base.js';

const LD = new THREE.Vector3(-0.42, 0.80, 0.44).normalize();
export const VM = new THREE.MeshBasicMaterial({ vertexColors: true });
const TC = new THREE.Color();

export function paintGeo(geo, col, mul = 1) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position, nrm = g.attributes.normal;
  const arr = new Float32Array(pos.count * 3);
  TC.set(col);
  const r = TC.r, gg = TC.g, b = TC.b;
  for (let i = 0; i < pos.count; i++) {
    const nx = nrm ? nrm.getX(i) : 0, ny = nrm ? nrm.getY(i) : 1, nz = nrm ? nrm.getZ(i) : 0;
    const d = Math.max(0, nx * LD.x + ny * LD.y + nz * LD.z);
    const k = (0.62 + 0.52 * d) * mul;
    arr[i * 3] = Math.min(1, r * k); arr[i * 3 + 1] = Math.min(1, gg * k); arr[i * 3 + 2] = Math.min(1, b * k);
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}
export function M(g, geo, col, x, y, z, o = {}) {
  const m = new THREE.Mesh(paintGeo(geo, col, o.mul ?? 1), o.mat || VM);
  m.position.set(x, y, z);
  if (o.ry) m.rotation.y = o.ry;
  if (o.rx) m.rotation.x = o.rx;
  if (o.rz) m.rotation.z = o.rz;
  if (o.s) m.scale.setScalar(o.s);
  if (o.sy) m.scale.y = o.sy;
  if (o.sx) m.scale.x = o.sx;
  if (o.sz) m.scale.z = o.sz;
  g.add(m);
  return m;
}
// y = base (bottom) of box/cylinder/cone; sphere x,y,z = centre
export const bx = (g, w, h, d, x, y, z, col, o = {}) => M(g, new THREE.BoxGeometry(w, h, d), col, x, y + h / 2, z, o);
export const cy = (g, rt, rb, h, x, y, z, col, o = {}) => M(g, new THREE.CylinderGeometry(rt, rb, h, o.seg || 8), col, x, y + h / 2, z, o);
export const cn = (g, r, h, x, y, z, col, o = {}) => M(g, new THREE.ConeGeometry(r, h, o.seg || 6), col, x, y + h / 2, z, o);
export const sp = (g, r, x, y, z, col, o = {}) => M(g, new THREE.SphereGeometry(r, o.seg || 10, o.hseg || 7), col, x, y, z, o);
export const to = (g, r, t, x, y, z, col, o = {}) => M(g, new THREE.TorusGeometry(r, t, 6, 14, o.arc || Math.PI * 2), col, x, y, z, o);
export const G = () => new THREE.Group();

// ---------- canvas textures ----------
const [cc, cg] = (() => { const c = document.createElement('canvas'); return [c, c.getContext('2d')]; })();
function texOf(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 1; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
// gradient sky with soft sun glow, cloud bands and distant silhouettes
export function skyTex(top, mid, bot, sun = '#fff2c8', sunX = 0.7, sunY = 0.24, silhouette = null, night = false) {
  const cv = document.createElement('canvas'); cv.width = 360; cv.height = 640;
  const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 640);
  gr.addColorStop(0, top); gr.addColorStop(0.5, mid); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(0, 0, 360, 640);
  if (sun) {
    const sx = sunX * 360, sy = sunY * 640;
    const rg = g.createRadialGradient(sx, sy, 4, sx, sy, night ? 90 : 150);
    rg.addColorStop(0, sun); rg.addColorStop(0.25, sun); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.globalAlpha = night ? 0.5 : 0.75; g.fillStyle = rg; g.fillRect(0, 0, 360, 640); g.globalAlpha = 1;
  }
  const R = rng(night ? 77 : 31);
  for (let i = 0; i < (night ? 60 : 7); i++) {
    if (night) {
      g.fillStyle = `rgba(255,255,240,${0.35 + R() * 0.6})`;
      const s = R() * 1.6 + 0.4; g.fillRect(R() * 360, R() * 360, s, s);
    } else {
      const cx = R() * 360, cy = 60 + R() * 220, w = 60 + R() * 110, h = 12 + R() * 18;
      g.fillStyle = `rgba(255,255,255,${0.10 + R() * 0.13})`;
      for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(cx + (k - 2) * w * 0.22, cy + Math.sin(k) * 6, w * 0.32, h, 0, 0, 7); g.fill(); }
    }
  }
  if (silhouette) {
    g.fillStyle = silhouette;
    g.beginPath(); g.moveTo(0, 470);
    for (let x = 0; x <= 360; x += 30) g.lineTo(x, 470 - 22 - Math.abs(Math.sin(x * 0.021 + 1.3)) * 60 - R() * 14);
    g.lineTo(360, 640); g.lineTo(0, 640); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// tiled ground texture: base colour + speckles/stripes/cracks
export function groundTex(kind, base, acc, n = 8) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d'); const R = rng(kind.length * 97 + 5);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  if (kind === 'plank' || kind === 'deck') {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? acc : base; g.globalAlpha = 0.55; g.fillRect(0, i * 32, 256, 32); g.globalAlpha = 1;
      g.fillStyle = 'rgba(0,0,0,0.32)'; g.fillRect(0, i * 32, 256, 2);
      g.fillRect((i * 97) % 256, i * 32, 2, 32);
      g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 1;
      for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(0, i * 32 + 7 + k * 8); g.bezierCurveTo(80, i * 32 + 4 + k * 9, 170, i * 32 + 10 + k * 7, 256, i * 32 + 7 + k * 8); g.stroke(); }
    }
  } else if (kind === 'cobble' || kind === 'stone') {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const px = x * 32 + (y % 2 ? 16 : 0), py = y * 32;
      g.fillStyle = R() > 0.5 ? acc : base; g.globalAlpha = 0.75; g.fillRect(px + 2, py + 2, 28, 28); g.globalAlpha = 1;
      g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(px, py, 32, 2); g.fillRect(px, py, 2, 32);
    }
  } else if (kind === 'marble') {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        g.fillStyle = (i + j) % 2 ? acc : base; g.globalAlpha = 0.45; g.fillRect(j * 64, i * 64, 64, 64); g.globalAlpha = 1;
      }
    }
    g.strokeStyle = 'rgba(0,0,0,0.10)';
    for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(R() * 256, R() * 256); g.bezierCurveTo(R() * 256, R() * 256, R() * 256, R() * 256, R() * 256, R() * 256); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 2, 256); g.fillRect(0, i * 64, 256, 2); }
  } else if (kind === 'brick') {
    for (let y = 0; y < 8; y++) { for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? acc : base; g.fillRect(x * 64 + (y % 2 ? 32 : 0), y * 32, 60, 28); } }
    g.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = 0; y < 9; y++) g.fillRect(0, y * 32 - 2, 256, 4);
  } else if (kind === 'water') {
    for (let i = 0; i < 160; i++) {
      g.strokeStyle = `rgba(255,255,255,${0.04 + R() * 0.10})`; g.lineWidth = 1 + R() * 2;
      const y = R() * 256, x = R() * 256, w = 10 + R() * 34;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 3, x + w, y); g.stroke();
    }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(0,20,40,${0.08 + R() * 0.1})`; g.fillRect(R() * 256, R() * 256, 14 + R() * 24, 2 + R() * 2); }
  } else if (kind === 'grass') {
    for (let i = 0; i < 500; i++) { g.strokeStyle = R() > 0.5 ? acc : 'rgba(0,0,0,0.18)'; g.globalAlpha = 0.45; g.lineWidth = 1.4; const x = R() * 256, y = R() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R() * 4 - 2, y - 4 - R() * 5); g.stroke(); }
    g.globalAlpha = 1;
  } else if (kind === 'sand' || kind === 'snow' || kind === 'steppe') {
    for (let i = 0; i < 700; i++) { g.fillStyle = R() > 0.5 ? acc : 'rgba(0,0,0,0.08)'; g.globalAlpha = 0.4; g.fillRect(R() * 256, R() * 256, 2 + R() * 6, 1 + R() * 2); }
    g.globalAlpha = 1;
    g.strokeStyle = 'rgba(0,0,0,0.07)';
    for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(R() * 256, R() * 256, 30 + R() * 50, 8 + R() * 10, R(), 0, 7); g.stroke(); }
  } else if (kind === 'carpet') {
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = acc; g.lineWidth = 8; g.strokeRect(10, 10, 236, 236); g.lineWidth = 3; g.strokeRect(24, 24, 208, 208);
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(128, 128, 20 + i * 17, 0, 7); g.stroke(); }
    g.fillStyle = acc; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(128, 40 + i * 25); g.lineTo(116, 58 + i * 25); g.lineTo(140, 58 + i * 25); g.fill(); }
  } else {
    for (let i = 0; i < 400; i++) { g.fillStyle = R() > 0.5 ? acc : 'rgba(0,0,0,0.08)'; g.globalAlpha = 0.35; g.fillRect(R() * 256, R() * 256, 3 + R() * 8, 2 + R() * 5); }
    g.globalAlpha = 1;
  }
  return texOf(cv);
}
const GT = new Map();
export function groundMat(kind, base, acc, rx = 8, ry = 8) {
  const key = `${kind}|${base}|${acc}`;
  if (!GT.has(key)) GT.set(key, texOf((() => { const c = groundTex(kind, base, acc); const cv = c.image; return cv; })()));
  const t = GT.get(key);
  const t2 = t.clone(); t2.needsUpdate = true; t2.wrapS = t2.wrapT = THREE.RepeatWrapping; t2.repeat.set(rx, ry);
  return new THREE.MeshBasicMaterial({ map: t2 });
}
export function floorPlane(g, kind, base, acc, w, d, x = 0, z = -2.5, y = 0, rep = [6, 6]) {
  const geo = new THREE.PlaneGeometry(w, d);
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rep[0], uv.getY(i) * rep[1]);
  const m = new THREE.Mesh(geo, groundMat(kind, base, acc, 1, 1));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m;
}
// tiled brick/stone wall texture
export function wallMat(kind, base, acc, rx = 3, ry = 3) {
  const key = `W${kind}|${base}|${acc}`;
  if (!GT.has(key)) GT.set(key, groundTex(kind, base, acc));
  const t = GT.get(key).clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  return new THREE.MeshBasicMaterial({ map: t });
}
export function wallPlane(g, kind, base, acc, w, h, x, y, z, rx = 3, ry = 3, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat(kind, base, acc, rx, ry));
  m.position.set(x, y, z); if (o.ry) m.rotation.y = o.ry; g.add(m); return m;
}
// soft blob shadow decal (cheap painted contact shadow, no real shadow maps)
let blobTex = null;
export function blobShadow(g, x, z, rx = 0.55, rz = 0.26, op = 0.25, y = 0.012) {
  if (!blobTex) {
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64;
    const c = cv.getContext('2d'); const gr = c.createRadialGradient(64, 32, 2, 64, 32, 62);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gr; c.save(); c.scale(1, 0.5); c.fillRect(0, 0, 128, 128); c.restore();
    blobTex = new THREE.CanvasTexture(cv);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * rx, 2 * rz), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: op, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m;
}
// tiny glowing lamp / window material (flat bright colour)
export const glow = (c, k = 1.15) => { TC.set(c); return new THREE.MeshBasicMaterial({ color: new THREE.Color(Math.min(1, TC.r * k), Math.min(1, TC.g * k), Math.min(1, TC.b * k)) }); };
export const lit = (g, geo, col, x, y, z, o = {}) => { const m = new THREE.Mesh(geo, o.mat || glow(col, o.k || 1.2)); m.position.set(x, y, z); if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; g.add(m); return m; };
export { THREE, rng, clamp, lerp };
