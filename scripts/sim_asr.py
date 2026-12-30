#!/usr/bin/env python3
"""Local test helper: turn whisper-cli tiny transcript (segment timestamps) into pseudo word-level ASR JSON."""
import json, re, sys
src = sys.argv[1] if len(sys.argv) > 1 else '/tmp/voice_full/tiny_full.txt'
dst = sys.argv[2] if len(sys.argv) > 2 else 'out/asr_words_sim.json'
TS = re.compile(r'\[(\d+):(\d+):(\d+\.\d+)\s*-->\s*(\d+):(\d+):(\d+\.\d+)\]\s*(.*)')
out = []
for line in open(src, encoding='utf-8'):
    m = TS.match(line.strip())
    if not m: continue
    a = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    b = int(m.group(4)) * 3600 + int(m.group(5)) * 60 + float(m.group(6))
    toks = m.group(7).split()
    if not toks: continue
    wsum = sum(len(t) + 1 for t in toks)
    t = a
    for tk in toks:
        d = max(0.08, (b - a) * (len(tk) + 1) / wsum)
        out.append(dict(w=tk, s=round(t, 3), e=round(min(b, t + d), 3)))
        t += d
json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), 'words ->', dst, 'last e', out[-1]['e'] if out else None)
