import fs from 'node:fs';
const K = JSON.parse(fs.readFileSync(process.argv[2] || '/tmp/keys.json', 'utf8'));
const cast = new Set(K.cast), props = new Set(K.props), poses = new Set(K.pose), sets = new Set(K.sets);
const text = f => fs.readFileSync(`web/${f}`, 'utf8');
let bad = 0; const used = { sets: new Set(), cast: new Set(), props: new Set(), poses: new Set() };
for (let ep = 1; ep <= 25; ep++) {
  const s = text(`episodes/ep${String(ep).padStart(2, '0')}/shots.js`);
  const i = s.indexOf('const raw = ');
  const raw = JSON.parse(s.slice(i + 12, s.indexOf(';\nexport const SHOTS', i)));
  for (const p of raw) {
    if (!sets.has(p.set)) { console.log('ep', ep, p.id, 'BAD SET', p.set); bad++; }
    used.sets.add(p.set);
    for (const c of p.cast) {
      if (!cast.has(c.who)) { console.log('ep', ep, p.id, 'BAD CAST', c.who); bad++; }
      used.cast.add(c.who);
      if (c.prop) { used.props.add(c.prop); if (!props.has(c.prop)) { console.log('ep', ep, p.id, 'BAD PROP', c.prop); bad++; } }
      for (const k of [...c.poseKeys, ...c.exprKeys]) {
        used.poses.add(k[1]);
        if (k[1] && (k[1] in {}) ) {}
      }
      for (const k of c.poseKeys) if (!poses.has(k[1])) { console.log('ep', ep, p.id, c.who, 'BAD POSE', k[1]); bad++; }
    }
  }
}
console.log('bad', bad, '| sets', [...used.sets].sort().join(','));
