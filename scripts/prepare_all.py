#!/usr/bin/env python3
"""CLOUD prepare step: ASR (faster-whisper word timestamps) -> align 25 narrations ->
slice WAVs -> boost -> words_refined -> gen_episode -> mix audio -> pipeline cfgs.

Usage: python3 scripts/prepare_all.py [--reuse-asr] [--only 1,2,...]
Env: ASR_MODEL (default small), ASR_JSON (default out/asr_words.json), FULL_WAV (default voice_src/full.wav)
"""
import json
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, 'scripts'))
from episodes_text import TEXTS  # noqa: E402
import align_lib as AL  # noqa: E402

FPS = 60
CHUNKS = 4
TARGET_BYTES = 37000000


def run_asr(wav_path, out_json):
    from faster_whisper import WhisperModel
    model_name = os.environ.get('ASR_MODEL', 'small')
    t0 = time.time()
    model = WhisperModel(model_name, device='cpu', compute_type='int8',
                         cpu_threads=os.cpu_count() or 4, download_root=os.environ.get('WHISPER_CACHE', '/tmp/whisper_models'))
    print(f'[asr] model {model_name} loaded in {time.time() - t0:.1f}s', flush=True)
    segments, info = model.transcribe(wav_path, language='ru', word_timestamps=True,
                                      vad_filter=False, beam_size=5, condition_on_previous_text=False)
    words = []
    for seg in segments:
        for w in (seg.words or []):
            txt = w.word.strip()
            if txt:
                words.append(dict(w=txt, s=round(float(w.start), 3), e=round(float(w.end), 3)))
        if len(words) % 200 < 8:
            print(f'[asr] {len(words)} words, at {words[-1]["e"] if words else 0:.1f}s', flush=True)
    print(f'[asr] done: {len(words)} words in {time.time() - t0:.1f}s', flush=True)
    json.dump(words, open(out_json, 'w', encoding='utf-8'), ensure_ascii=False)
    return words


def main():
    args = sys.argv[1:]
    reuse = '--reuse-asr' in args
    dry = '--dry' in args
    only = None
    if '--only' in args:
        only = [int(x) for x in args[args.index('--only') + 1].split(',')]
    full_wav = os.environ.get('FULL_WAV', os.path.join(HERE, 'voice_src', 'full.wav'))
    asr_json = os.environ.get('ASR_JSON', os.path.join(HERE, 'out', 'asr_words.json'))
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    if reuse and os.path.exists(asr_json):
        words = AL.parse_asr_words(asr_json)
        print(f'[asr] reuse {asr_json}: {len(words)} words')
    else:
        words = run_asr(full_wav, asr_json)

    x, sr = AL.read_wav(full_wav)
    dur_total = len(x) / sr
    env, hop = AL.envelope(x, sr, 0.01, 0.03)
    print(f'[wav] {dur_total:.2f}s sr={sr} env_frames={len(env)}')

    # ---- global text order -> ASR word anchors
    Tflat, Tn, ep_of = [], [], []
    for ei, t in enumerate(TEXTS):
        toks = AL.ep_tokens(t['text'])
        for w in toks:
            Tflat.append(w)
            Tn.append(AL.norm(w))
            ep_of.append(ei + 1)
    An = [AL.norm(w['w']) for w in words]
    print(f'[align] global DP: {len(Tn)} text tokens x {len(An)} asr tokens', flush=True)
    t0 = time.time()
    matches = AL.dp_align(Tn, An, sim_fn=AL.sim_cheap, match_min=0.45, gT=0.42, gA=0.12, bonus=0.35, band=170)
    print(f'[align] matches={len(matches)} in {time.time() - t0:.1f}s', flush=True)
    matched = {}
    for ti, aj, sc in matches:
        matched[ti] = (aj, sc)
    ep_anchor = {}
    off = 0
    for ei, t in enumerate(TEXTS):
        n = len(AL.ep_tokens(t['text']))
        idxs = [off + k for k in range(n) if off + k in matched]
        if not idxs:
            raise SystemExit(f'episode {ei + 1}: no anchors')
        first, last = idxs[0], idxs[-1]
        a0 = words[matched[first][0]]
        a1 = words[matched[last][0]]
        ep_anchor[ei + 1] = (a0['s'], a1['e'], first - off, last - off, n)
        off += n
    # ---- boundaries between episodes: quietest point in the gap
    bounds = [0.0]
    for ep in range(2, 26):
        prev_end = ep_anchor[ep - 1][1]
        cur_start = ep_anchor[ep][0]
        if cur_start - prev_end > 0.24:
            b = AL.silence_point(env, prev_end + 0.04, cur_start - 0.04, hop)
        else:
            b = max(prev_end + 0.05, cur_start - 0.06)
            b = min(b, cur_start + 0.02)
        bounds.append(b)
    bounds.append(dur_total)
    for i in range(1, len(bounds)):
        if bounds[i] <= bounds[i - 1] + 1.0:
            print(f'[warn] boundary {i} squeezed: {bounds[i - 1]:.2f} -> {bounds[i]:.2f}')
            bounds[i] = bounds[i - 1] + 1.0
    print('[bounds]', ' '.join(f'{b:.2f}' for b in bounds), flush=True)

    manifest = []
    for ep in range(1, 26):
        if only and ep not in only and os.path.exists(os.path.join(HERE, 'out', f'ep{ep:02d}_gen.json')):
            continue
        epd = f'ep{ep:02d}'
        b0, b1 = bounds[ep - 1], bounds[ep]
        s0 = int(round(b0 * sr))
        s1 = min(len(x), int(round(b1 * sr)))
        seg = x[s0:s1].copy()
        vdir = os.path.join(HERE, 'voice', epd)
        os.makedirs(vdir, exist_ok=True)
        AL.write_wav(os.path.join(vdir, 'voice.wav'), seg, sr)
        dur = len(seg) / sr
        # relative ASR words
        asr_rel = []
        for w in words:
            if w['e'] < b0 - 0.4 or w['s'] > b1 + 0.4:
                continue
            asr_rel.append(dict(w=w['w'], s=max(0.0, w['s'] - b0), e=min(dur, w['e'] - b0)))
        toks = AL.ep_tokens(TEXTS[ep - 1]['text'])
        env_ep = env[max(0, int(round(b0 / hop))):max(2, int(round(b1 / hop)))]
        words_rel, m = AL.align_episode(toks, asr_rel, dur, env_ep, hop)
        json.dump(words_rel, open(os.path.join(vdir, 'words_refined.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        total = int(round(dur * FPS))
        json.dump(dict(ep=ep, slug=TEXTS[ep - 1]['slug'], dur=dur, total_frames=total, b0=b0, b1=b1),
                  open(os.path.join(vdir, 'meta.json'), 'w', encoding='utf-8'))
        # matched ratio diagnostics
        strong = sum(1 for x_ in m if x_[2] >= 0.6)
        print(f'{epd}: [{b0:7.2f},{b1:7.2f}] dur={dur:6.2f}s tokens={len(toks)} asr={len(asr_rel)} matched={len(m)} strong={strong}', flush=True)

    if dry:
        for ep in range(1, 26):
            epd = f'ep{ep:02d}'
            w = json.load(open(os.path.join(HERE, 'voice', epd, 'words_refined.json')))
            print(f'{epd} first: {w[0]}  | last: {w[-1]}')
        return

    # ---- boost + gen + mix + cfg, parallel across episodes
    def finish(ep):
        epd = f'ep{ep:02d}'
        vdir = os.path.join(HERE, 'voice', epd)
        if only and ep not in only:
            return None
        if not os.path.exists(os.path.join(vdir, 'words_refined.json')):
            return None
        t0 = time.time()
        subprocess.run([sys.executable, os.path.join(HERE, 'boost_voice.py'),
                        os.path.join(vdir, 'voice.wav'), os.path.join(vdir, 'voice_loud.wav'), '-13.0'], check=True,
                       stdout=subprocess.DEVNULL)
        r = subprocess.run([sys.executable, os.path.join(HERE, 'gen_episode.py'), str(ep)], check=True,
                           capture_output=True, text=True)
        mixr = subprocess.run([sys.executable, os.path.join(HERE, 'mix_ep.py'), str(ep)], check=True,
                              capture_output=True, text=True)
        meta = json.load(open(os.path.join(vdir, 'meta.json')))
        total = meta['total_frames']
        cfg = f"""name={epd}
final={epd}.mp4
total_frames={total}
fps=60
width=1080
height=1920
chunks={CHUNKS}
choice_start={total}
target_bytes={TARGET_BYTES}
min_bytes=10000000
max_bytes=40000000
abr_safety=0.985
container_overhead_bytes=1200000
preset=slow
audio=audio/{epd}_mix.m4a
costs=pipeline/{epd}_costs.txt
"""
        os.makedirs(os.path.join(HERE, 'pipeline'), exist_ok=True)
        open(os.path.join(HERE, 'pipeline', f'{epd}.cfg'), 'w').write(cfg)
        g = json.load(open(os.path.join(HERE, 'out', f'{epd}_gen.json')))
        msg = (r.stdout.strip().replace('\n', ' | ') + ' || ' + mixr.stdout.strip().replace('\n', ' | '))
        return dict(ep=ep, epd=epd, slug=meta['slug'], dur=round(meta['dur'], 3), total_frames=total,
                    chunks=CHUNKS, plans=g['plans'], talk=len(g['talk'])), msg, time.time() - t0

    workers = int(os.environ.get('PREP_WORKERS', '4'))
    manifest = []
    with ThreadPoolExecutor(max_workers=workers) as ex:
        for res in ex.map(finish, [e for e in range(1, 26) if (not only or e in only)]):
            if res is None:
                continue
            m, msg, dt = res
            manifest.append(m)
            print(f'[{m["epd"]}] {dt:.1f}s :: {msg}', flush=True)
    manifest.sort(key=lambda m: m['ep'])
    if not only:
        json.dump(manifest, open(os.path.join(HERE, 'out', 'manifest.json'), 'w'), indent=1)
        print(f'[done] manifest: {len(manifest)} episodes, total frames {sum(m["total_frames"] for m in manifest)}')


if __name__ == '__main__':
    main()
