// 25-story batch engine: 2D doodle cast in painted low-poly 3D dioramas, 1080×1920 @ 60 fps.
// Crisp render: flat baked-shade materials, NO lights/shadows/PMREM, NO grain / SSAO / DOF / bloom / haze / FXAA.
// One fixed framing per plan (slow continuous dolly inside a plan, cuts only on cuts).
// Sound: voice + SFX (no music).
import * as THREE from './lib/three.module.js';
import { cvs, rng, clamp, smooth, lerp, FONT } from './base.js';
import { buildWorlds } from './worlds.js';
import { buildStage } from './stage.js';
import { drawCast, POSE, EXPR } from './cast.js';
import { talkShape } from './lipsync.js';
import { CAPS } from './captions.js';
import { WORDS } from './words.js';
import { makeRig } from './cinema.js';
import { SHOTS, FPS, TOTAL, TALK_LINES } from './shots.js';

const blinkAt = (f, seed) => ((f + seed * 97) % 211) < 6;
const W = 1080, H = 1920;
const QA = new URLSearchParams(location.search).has('qa');
const GW = QA ? 540 : W, GH = QA ? 960 : H;
const glCanvas = document.getElementById('gl');
glCanvas.width = GW; glCanvas.height = GH;
const outCanvas = document.getElementById('c');
outCanvas.width = W; outCanvas.height = H;
const outG = outCanvas.getContext('2d');

const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(GW, GH, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = false;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101018');
scene.fog = null;
const camera = new THREE.PerspectiveCamera(50, W / H, 0.05, 300);

const worlds = buildWorlds();
for (const w of Object.values(worlds)) if (!w.group.parent) scene.add(w.group);
const stage = buildStage();
scene.add(stage.root);
function showOnly(name) {
  const target = worlds[name] && worlds[name].group;
  for (const w of Object.values(worlds)) w.group.visible = (w.group === target);
}

// ---- 2D actor cards ----
const ACTOR_H = 1.95, ACTOR_W = 1.95 * 0.9;
const ACTOR_PLANE_GEO = new THREE.PlaneGeometry(ACTOR_W, ACTOR_H);
const SHADOW_GEO = new THREE.CircleGeometry(0.36, 18);
const SHADOW_MAT = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.24, depthWrite: false });
const cardCache = new Map();
function actorCard(key) {
  if (!cardCache.has(key)) {
    const cv = document.createElement('canvas'); cv.width = 900; cv.height = 1000;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, depthWrite: true });
    cardCache.set(key, { cv, g: cv.getContext('2d'), tex, mat });
  }
  return cardCache.get(key);
}
let AUDIT_FAST = false;
function mkActorCard(who, state, f, slot) {
  const card = actorCard(who + slot);
  if (!AUDIT_FAST) {
    card.g.setTransform(1, 0, 0, 1, 0, 0);
    card.g.clearRect(0, 0, 900, 1000);
    drawCast(card.g, who, state, f);
    card.tex.needsUpdate = true;
  }
  const g = new THREE.Group();
  const plane = new THREE.Mesh(ACTOR_PLANE_GEO, card.mat);
  plane.position.y = ACTOR_H / 2; g.add(plane);
  const sh = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.01; g.add(sh);
  return g;
}
const pool = new Map();
function getActor(key) { if (!pool.has(key)) { const g = new THREE.Group(); g.userData.isActor = true; scene.add(g); pool.set(key, g); } return pool.get(key); }
const tmpV = new THREE.Vector3();

function poseAt(keys, sec, fallbackName, win = 0.28) {
  const full = (name) => { const p = POSE[name] || POSE.hang; return { name, R: p.R, L: p.L, rot: p.rot ?? -0.16, h: p.h ?? 0, dy: p.dy ?? 0 }; };
  if (!Array.isArray(keys) || !keys.length) return full(fallbackName);
  let idx = -1; for (let i = 0; i < keys.length; i++) if (sec >= keys[i][0]) idx = i;
  if (idx < 0) return full(keys[0][1]);
  const cur = full(keys[idx][1]);
  if (idx === 0) return cur;
  const prev = full(keys[idx - 1][1]), t = keys[idx][0];
  const k = smooth(clamp((sec - t) / win));
  if (k >= 1) return cur;
  const mix = (A, B) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
  return { name: cur.name, R: mix(prev.R, cur.R), L: mix(prev.L, cur.L), rot: lerp(prev.rot, cur.rot, k), h: lerp(prev.h, cur.h, k), dy: lerp(prev.dy, cur.dy, k) };
}
function exprAt(keys, sec, fallback, win = 0.26) {
  if (!Array.isArray(keys) || !keys.length) return EXPR[fallback] || EXPR.neutral;
  let idx = -1; for (let i = 0; i < keys.length; i++) if (sec >= keys[i][0]) idx = i;
  if (idx <= 0) return EXPR[idx < 0 ? keys[0][1] : keys[0][1]] || EXPR.neutral;
  const cur = EXPR[keys[idx][1]] || EXPR.neutral, prev = EXPR[keys[idx - 1][1]] || EXPR.neutral, t = keys[idx][0];
  const k = smooth(clamp((sec - t) / win));
  if (k >= 1) return cur;
  const out = { ...prev };
  for (const key of new Set([...Object.keys(prev), ...Object.keys(cur)])) {
    const a = prev[key], b = cur[key];
    if (typeof b === 'number') out[key] = lerp(typeof a === 'number' ? a : b, b, k);
    else out[key] = k >= 0.5 ? b : a;
  }
  return out;
}
function numAt(keys, sec, fallback, win = 0.24) {
  if (!Array.isArray(keys) || !keys.length) return fallback;
  let idx = -1; for (let i = 0; i < keys.length; i++) if (sec >= keys[i][0]) idx = i;
  if (idx <= 0) return keys[0][1];
  const cur = keys[idx][1], prev = keys[idx - 1][1], t = keys[idx][0];
  if (sec - t >= win) return cur;
  return lerp(prev, cur, smooth((sec - t) / win));
}
function pickKeys(keys, sec, fallback) {
  if (keys === undefined) return fallback;
  if (typeof keys === 'number') return keys;
  let v = keys[0][1];
  for (const [t, k] of keys) if (sec >= t) v = k;
  return v;
}

function placeActors(shot, sec, f, camPos) {
  for (const g of pool.values()) { g.visible = false; g.clear(); }
  const sc = shot.actorScale || 1;
  (shot.cast || []).forEach((c, i) => {
    const ps = poseAt(c.poseKeys, sec, c.pose || 'hang');
    const exprObj = exprAt(c.exprKeys, sec, c.expr || 'neutral');
    const look = numAt(c.lookKeys, sec, c.look || 0);
    let prop = c.prop || null, propSide = c.propSide || 'R';
    if (Array.isArray(c.propKeys)) prop = pickKeys(c.propKeys, sec, prop);
    if (Array.isArray(c.propSideKeys)) propSide = pickKeys(c.propSideKeys, sec, propSide);
    const tk = talkShape(c.who, sec);
    const st = {
      pose: ps.name, poseR: ps.R, poseL: ps.L, exprObj, look, prop, propSide,
      layout: c.layout || 'normal', propRot: ps.rot, headTilt: ps.h, headDy: ps.dy,
      talk: tk.open, talkW: tk.wide, talkTeeth: tk.teeth,
      blink: !!blinkAt(f, (c.who.charCodeAt(0) + c.who.length + i * 7) % 19),
      lean: (c.lean || 0) + Math.sin(sec * 1.4 + i * 1.7) * 0.016,
      tilt: Math.sin(sec * 0.95 + i * 0.8) * 0.01,
    };
    const actor = getActor(c.who + i);
    actor.add(mkActorCard(c.who, st, f, i));
    actor.position.set(c.pos[0], c.pos[1] + (c.y || 0), c.pos[2]);
    actor.scale.setScalar((c.scale || 1) * sc);
    actor.updateMatrixWorld(true);
    actor.getWorldPosition(tmpV);
    actor.rotation.y = Math.atan2(camPos.x - tmpV.x, camPos.z - tmpV.z) * (c.flat ? 0 : 0.75);
    actor.updateMatrixWorld(true);
    actor.visible = true;
  });
}

function updateWorld(shot, sec) {
  const w = worlds[shot.set];
  if (w && w.update) w.update(sec, shot);
}

for (const s of SHOTS) s.zoom = { start: 1, creep: 0 };
const rig = makeRig(camera, SHOTS);

// ---- Ricks-Clips word-synced captions: Montserrat Black, thick ink outline, active word yellow ----
function findCaption(f) {
  let lo = 0, hi = CAPS.length - 1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (f < CAPS[m].start) hi = m - 1; else if (f >= CAPS[m].end) lo = m + 1; else return CAPS[m]; }
  return null;
}
const CAP_SIZE = 88, CAP_STROKE = CAP_SIZE * 0.175;
const CAP_FONT = FONT(CAP_SIZE, 900);
const CAP_Y = 1580;
function drawCaption(f) {
  const cap = findCaption(f);
  if (!cap) return;
  const sec = f / FPS;
  const tokens0 = cap.text.split(' ');
  if (tokens0.length !== cap.wi.length) return;
  const maxW = W * 0.9;
  outG.font = CAP_FONT;
  const tokObjs = tokens0.map((t, i) => ({ t, wi: cap.wi[i] }));
  const lines = [[]];
  for (const tok of tokObjs) {
    const line = lines[lines.length - 1], trial = line.concat(tok);
    if (line.length && outG.measureText(trial.map(x => x.t).join(' ')).width > maxW) lines.push([tok]); else lines[lines.length - 1] = trial;
  }
  const lw = (line) => outG.measureText(line.map(x => x.t).join(' ')).width;
  const fit = Math.min(1, maxW / Math.max(...lines.map(lw)));
  outG.save();
  outG.translate(W / 2, CAP_Y); outG.scale(fit, fit);
  outG.textAlign = 'left'; outG.textBaseline = 'middle'; outG.lineJoin = 'round'; outG.miterLimit = 2;
  const step = CAP_SIZE * 1.16, y0 = -(lines.length - 1) * step * 0.5;
  outG.lineWidth = CAP_STROKE; outG.strokeStyle = '#0d0b12';
  lines.forEach((line, li) => {
    const yy = y0 + li * step;
    const widths = line.map(x => outG.measureText(x.t).width), gap = outG.measureText(' ').width;
    let x = -(widths.reduce((a, b) => a + b, 0) + gap * (line.length - 1)) / 2;
    line.forEach((tok, ti) => {
      const w = WORDS[tok.wi];
      const active = sec >= w.s - 0.02 && sec <= w.e + 0.03;
      outG.strokeText(tok.t, x, yy);
      outG.fillStyle = active ? '#ffd43a' : '#fffdf6';
      outG.fillText(tok.t, x, yy);
      x += widths[ti] + gap;
    });
  });
  outG.restore();
}

// ---- deterministic audit ----
const VIS_HALF_W = 0.62, VIS_TOP = 1.66, VIS_BOT = 0.02;
function audit(shot, sec, f) {
  const issues = [];
  const camPos = camera.position;
  if (f > shot.s && f < TOTAL) {
    const prev = rig.shotFor(f - 1);
    if (prev === shot) {
      rig.apply(f - 1);
      const px = camera.position.x, py = camera.position.y, pz = camera.position.z;
      rig.apply(f);
      const d = Math.hypot(camera.position.x - px, camera.position.y - py, camera.position.z - pz);
      if (d > 0.08) issues.push(`camera-jump ${d.toFixed(3)}`);
    }
  }
  if (shot.cast && shot.cast.length && !shot.cropOk) {
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    shot.cast.forEach((c, ci) => {
      const g = pool.get(c.who + ci);
      if (!g || !g.visible) return;
      const tmpC = new THREE.Vector3(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, behind = false;
      const sc = (c.scale || 1) * (shot.actorScale || 1);
      for (const [dx, dy] of [[-VIS_HALF_W, VIS_BOT], [VIS_HALF_W, VIS_BOT], [-VIS_HALF_W, VIS_TOP], [VIS_HALF_W, VIS_TOP]]) {
        tmpC.set(dx * sc, dy * sc, 0); g.localToWorld(tmpC);
        if (tmpC.clone().sub(camPos).dot(fwd) < 0.15) behind = true;
        tmpC.project(camera);
        const px = (tmpC.x + 1) * 0.5 * W, py = (1 - tmpC.y) * 0.5 * H;
        x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
      }
      let hy0 = 1e9, hy1 = -1e9, hbehind = false;
      for (const [dx, dy] of [[-0.46, 1.14], [0.46, 1.14], [-0.46, VIS_TOP], [0.46, VIS_TOP]]) {
        tmpC.set(dx * sc, dy * sc, 0); g.localToWorld(tmpC);
        if (tmpC.clone().sub(camPos).dot(fwd) < 0.15) hbehind = true;
        tmpC.project(camera);
        const py = (1 - tmpC.y) * 0.5 * H;
        hy0 = Math.min(hy0, py); hy1 = Math.max(hy1, py);
      }
      const bandTop = 1460, bandBot = 1710;
      if (!hbehind && hy1 > bandTop && hy0 < bandBot) issues.push(`caption-band ${c.who} head y=${hy0.toFixed(0)}..${hy1.toFixed(0)}`);
      if (!hbehind && hy0 >= bandBot) issues.push(`caption-hidden ${c.who} head top=${hy0.toFixed(0)}`);
      if (!hbehind && hy0 > H - 20) issues.push(`head-offscreen ${c.who} head y=${hy0.toFixed(0)}..${hy1.toFixed(0)}`);
      if (!hbehind && (x1 < 0 || x0 > W)) issues.push(`actor-offscreen-x ${c.who} x=${x0.toFixed(0)}..${x1.toFixed(0)}`);
      if (!behind && y0 < 700 && y1 < 1000) issues.push(`actor-too-high/tiny ${c.who} y=${y0.toFixed(0)}..${y1.toFixed(0)}`);
    });
  }
  return issues;
}

let frameNo = 0;
function drawFrame(f, skipRender = false) {
  frameNo = Math.max(0, Math.min(TOTAL - 1, Math.round(f)));
  const sec = frameNo / FPS;
  const { s } = rig.apply(frameNo);
  camera.fov = s.fov; camera.updateProjectionMatrix();
  showOnly(s.set);
  updateWorld(s, sec);
  stage.show(s.acts || [], s.stagePos);
  stage.update(sec, s);
  placeActors(s, sec, frameNo, camera.position);
  if (!skipRender) {
    renderer.setRenderTarget(null); renderer.clear(true, true, true);
    renderer.render(scene, camera);
    outG.save();
    outG.drawImage(glCanvas, 0, 0, W, H);
    outG.restore();
    drawCaption(frameNo);
  }
  return frameNo;
}

window.renderFrame = async function (f) { return drawFrame(f); };
window.TOTAL_FRAMES = TOTAL;
window.__AUDIT__ = (f) => { const s = rig.shotFor(f); AUDIT_FAST = true; try { drawFrame(f, true); } finally { AUDIT_FAST = false; } return { shot: s.set, plan: s.id, frame: f, sec: f / FPS, issues: audit(s, f / FPS, f) }; };
window.__DBG__ = { scene, renderer, camera, worlds, stage, SHOTS, rig, CAPS, WORDS, FPS, TOTAL, CAP_SIZE, CAP_STROKE, TOTAL_FRAMES, TALK_LINES,
  capsFit: () => { outG.font = CAP_FONT; return CAPS.map(c => { const maxW = W * 0.9, toks = c.text.split(' '); const lines = [[]]; for (const t of toks) { const l = lines[lines.length - 1], tr = l.concat(t); if (l.length && outG.measureText(tr.join(' ')).width > maxW) lines.push([t]); else lines[lines.length - 1] = tr; } const w = Math.max(...lines.map(l => outG.measureText(l.join(' ')).width)); return { text: c.text, lines: lines.length, fit: Math.min(1, maxW / w) }; }); },
  captionAt: (f) => { const c = findCaption(f); return c ? c.text : null; },
  fontLoaded: () => document.fonts.check(`900 ${CAP_SIZE}px Montserrat`, 'Полководец выдал песок за рис и враг отказался от преследования'),
};
Promise.all([
  document.fonts.load(`900 ${CAP_SIZE}px Montserrat`, 'Полководец выдал песок за рис и враг отказался от преследования шпион Эйфелеву башню'),
  document.fonts.ready,
]).then(() => { window.__READY__ = true; });
