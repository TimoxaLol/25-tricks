// Story-stage registry: every act is auto-fitted into the upper "stage" band behind the actors.
import * as THREE from './lib/three.module.js';
import { ACTS1 } from './stage1.js';
import { ACTS2 } from './stage2.js';
import { ACTS3 } from './stage3.js';

const ALL = { ...ACTS1, ...ACTS2, ...ACTS3 };
const MAX_W = 4.6, MAX_H = 2.02;

export function buildStage() {
  const root = new THREE.Group();
  root.name = 'stage';
  const acts = {};
  for (const [id, def] of Object.entries(ALL)) {
    try {
      const made = def.make();
      const box = new THREE.Box3().setFromObject(made.g);
      const size = new THREE.Vector3(); box.getSize(size);
      const ctr = new THREE.Vector3(); box.getCenter(ctr);
      const s = Math.min(MAX_W / Math.max(0.01, size.x), MAX_H / Math.max(0.01, size.y));
      const wrap = new THREE.Group();
      wrap.add(made.g);
      wrap.scale.setScalar(s);
      wrap.position.set(-ctr.x * s, -box.min.y * s, -ctr.z * s);
      const holder = new THREE.Group();
      holder.add(wrap);
      holder.visible = false;
      root.add(holder);
      acts[id] = { holder, update: made.update || (() => {}) };
    } catch (e) {
      console.warn('stage act failed:', id, e);
    }
  }
  let active = [];
  function show(ids, pos) {
    for (const a of Object.values(acts)) a.holder.visible = false;
    active = [];
    const p = pos || [0, 2.12, -4.0];
    for (const id of ids || []) {
      const a = acts[id];
      if (!a) continue;
      a.holder.position.set(p[0], p[1], p[2]);
      a.holder.visible = true;
      active.push(a);
    }
  }
  function update(sec, shot) {
    for (const a of active) a.update(sec, shot);
  }
  function hide() { for (const a of active) a.holder.visible = false; active = []; }
  return { root, acts, show, update, hide };
}
