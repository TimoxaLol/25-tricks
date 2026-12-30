import { installDom, makeCanvas } from './domstub.mjs';
installDom();
const THREE = await import('../web/lib/three.module.js');
const worlds = await import('../web/worlds.js');
const t0 = Date.now();
// per-world build with strict ctx
const W = worlds.WORLD_DEFS;
let bad = 0;
for (const id of Object.keys(W)) {
  try { const w = worlds.buildWorlds(new Set([id])); let m = 0; w[id].group.traverse(o => { if (o.isMesh) m++; }); }
  catch (e) { bad++; console.log('WORLD FAIL', id, String(e).slice(0, 300)); }
}
const all = worlds.buildWorlds();
let total = 0; for (const w of Object.values(all)) w.group.traverse(o => { if (o.isMesh) total++; });
console.log('worlds', Object.keys(all).length, 'meshes', total, 'fail', bad, 'in', ((Date.now() - t0) / 1000).toFixed(1) + 's');
