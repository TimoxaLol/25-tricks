#!/usr/bin/env python3
"""Text-guided alignment of the 25-episode narration to ASR (word timestamps) + audio energy.

Used both locally (simulated ASR from whisper-cli tiny transcript) and in the cloud
(faster-whisper word timestamps).  Produces per-episode boundaries, per-word timings and
slices.  Pure python + numpy (no heavy deps).
"""
import difflib
import json
import os
import re
import wave

import numpy as np

FPS = 60


def norm(s):
    s = str(s).lower().replace('ё', 'е')
    return re.sub(r'[^a-zа-я0-9]', '', s)


def ep_tokens(text):
    """Visible whitespace tokens (same as gen_episode.tokenize_clauses flattened)."""
    return re.sub(r'<[^>]+>', ' ', text).split()


def clean_display(w):
    """Display form for captions: strip stray quotes/punct kept as separate tokens? (kept verbatim)."""
    return w


_SIM_CACHE = {}


def sim(a, b):
    """Fuzzy similarity for normalised tokens."""
    if not a or not b:
        return 0.0
    if a == b:
        return 1.0
    key = (a, b) if a <= b else (b, a)
    v = _SIM_CACHE.get(key)
    if v is None:
        if len(a) <= 2 or len(b) <= 2:
            v = 0.0
        else:
            v = difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()
        _SIM_CACHE[key] = v
    return v


def sim_cheap(a, b):
    if a == b and a:
        return 1.0
    if len(a) < 3 or len(b) < 3:
        return 0.0
    if abs(len(a) - len(b)) > 3:
        return 0.0
    if a[:3] == b[:3]:
        return 0.75
    if a[:2] == b[:2]:
        return 0.5
    if len(a) >= 5 and a[-2:] == b[-2:]:
        return 0.45
    return 0.0


def dp_align(T, A, sim_fn=sim, match_min=0.6, gT=0.45, gA=0.12, bonus=0.5, band=None):
    """Monotone alignment of T (text tokens, normalised) to A (asr tokens, normalised).
    Returns list of (ti, aj, sc) matched pairs. band: max |i - j| (None = full)."""
    n, m = len(T), len(A)
    NEG = -1e9
    if band is None:
        band = max(n, m) + 5
    # rows i: valid j in [max(0, i-band), min(m, i+band)]
    prev = None
    prev_lo = prev_hi = 0
    ptrs = []  # per i: dict j -> 0 diag, 1 up (skip T), 2 left (skip A)
    for i in range(n + 1):
        lo = max(0, i - band)
        hi = min(m, i + band)
        cur = {}
        pr = {}
        if i == 0:
            cur[0] = 0.0
            for j in range(1, hi + 1):
                cur[j] = cur[j - 1] - gA
                pr[j] = 2
        else:
            for j in range(lo, hi + 1):
                best = NEG
                bp = 1
                if j - 1 >= prev_lo and j - 1 <= prev_hi and (j - 1) in prev:
                    # diag
                    t, a = T[i - 1], A[j - 1]
                    s = sim_fn(t, a)
                    if t and a and s >= match_min:
                        v = prev[j - 1] + (s - bonus)
                        if v > best:
                            best = v
                            bp = 0
                    # up (skip text token)
                    v = prev[j - 1 - 0] if False else None
                if j in prev and prev[j] - gT > best:
                    best = prev[j] - gT
                    bp = 1
                if j - 1 in cur and cur[j - 1] - gA > best:
                    best = cur[j - 1] - gA
                    bp = 2
                cur[j] = best
                pr[j] = bp
        ptrs.append(pr)
        prev, prev_lo, prev_hi = cur, lo, hi
    # backtrack from (n, m)
    matches = []
    i, j = n, m
    while i > 0 or j > 0:
        bp = ptrs[i].get(j, 1 if i > 0 else 2)
        if i > 0 and j > 0 and bp == 0:
            matches.append((i - 1, j - 1, sim_fn(T[i - 1], A[j - 1])))
            i -= 1
            j -= 1
        elif i > 0 and (j == 0 or bp == 1):
            i -= 1
        else:
            j -= 1
    matches.reverse()
    return matches


# ------------------------------------------------------------------ audio
def read_wav(path):
    with wave.open(path, 'rb') as w:
        sr = w.getframerate()
        nch = w.getnchannels()
        sw = w.getsampwidth()
        raw = w.readframes(w.getnframes())
    assert sw == 2, 'expect 16-bit wav'
    x = np.frombuffer(raw, dtype='<i2').astype(np.float32) / 32768.0
    if nch > 1:
        x = x.reshape(-1, nch).mean(axis=1)
    return x, sr


def write_wav(path, x, sr):
    pcm = np.clip(np.round(x * 32767.0), -32768, 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def envelope(x, sr, hop=0.01, win=0.03):
    """RMS envelope at 10 ms hop."""
    h = int(round(sr * hop))
    wlen = int(round(sr * win))
    n = len(x)
    nfr = max(1, n // h)
    out = np.zeros(nfr, dtype=np.float32)
    cs = np.concatenate([[0.0], np.cumsum(x.astype(np.float64) ** 2)])
    for k in range(nfr):
        c = k * h
        a = max(0, c - wlen // 2)
        b = min(n, c + wlen // 2)
        if b > a:
            out[k] = np.sqrt(max(0.0, (cs[b] - cs[a]) / (b - a)))
    return out, hop


def smooth_env(env, k=5):
    if k <= 1:
        return env
    ker = np.ones(k, dtype=np.float32) / k
    return np.convolve(env, ker, mode='same')


def silence_point(env, t0, t1, hop=0.01):
    """Frame time of the minimum-energy point inside [t0, t1]."""
    i0 = max(0, int(round(t0 / hop)))
    i1 = min(len(env) - 1, int(round(t1 / hop)))
    if i1 <= i0:
        return 0.5 * (t0 + t1)
    seg = smooth_env(env[max(0, i0 - 2):min(len(env), i1 + 3)], 5)
    off = max(0, i0 - 2)
    k = int(np.argmin(seg))
    return (off + k) * hop


def speech_onset(env, t, lo, hi, hop=0.01, frac=0.22):
    """Walk from t backwards to where smoothed env falls below frac of the local peak in [t-0.25, t+0.1]."""
    i0 = max(0, int(round(lo / hop)))
    i1 = min(len(env) - 1, int(round(hi / hop)))
    if i1 <= i0:
        return t
    e = smooth_env(env, 3)
    ic = min(max(int(round(t / hop)), i0), i1)
    peak = float(np.max(e[i0:i1 + 1])) if i1 > i0 else float(e[ic])
    thr = max(0.02 * float(np.max(e)), frac * peak * 0.35)
    k = ic
    # walk back while speech-like energy continues, stop after leaving a dip
    while k > i0 and e[k] > thr:
        k -= 1
    # k is first quiet frame going back; move to nearest quiet->speech boundary
    while k < ic and e[k] < thr:
        k += 1
    return max(lo, min(hi, (k - 1) * hop if k > 0 else 0.0))


def speech_offset(env, t, lo, hi, hop=0.01, frac=0.22):
    i0 = max(0, int(round(lo / hop)))
    i1 = min(len(env) - 1, int(round(hi / hop)))
    if i1 <= i0:
        return t
    e = smooth_env(env, 3)
    ic = min(max(int(round(t / hop)), i0), i1)
    peak = float(np.max(e[i0:i1 + 1]))
    thr = max(0.02 * float(np.max(e)), frac * peak * 0.35)
    k = ic
    while k < i1 and e[k] > thr:
        k += 1
    while k > ic and e[k] < thr:
        k -= 1
    return max(lo, min(hi, (k + 1) * hop))


# ------------------------------------------------------------------ main helpers
def align_episode(text_tokens, asr_rel, dur, env, hop):
    """Refine word timings for one episode.
    text_tokens: display tokens; asr_rel: [{w,s,e}] relative seconds; env from envelope()."""
    T = [norm(w) for w in text_tokens]
    A = [(norm(a['w']), a) for a in asr_rel]
    An = [x[0] for x in A]
    matches = dp_align(T, An, sim_fn=sim, match_min=0.6, gT=0.45, gA=0.12, bonus=0.5)
    n = len(T)
    times = [None] * n
    for ti, aj, sc in matches:
        times[ti] = (float(A[aj][1]['s']), float(A[aj][1]['e']), sc)
    # fill gaps by interpolation between anchors using character lengths
    anchors = [(ti, times[ti][0], times[ti][1]) for ti in range(n) if times[ti] is not None]
    if not anchors:
        # uniform fallback
        tot = sum(max(1, len(t)) for t in T)
        pos = asr_rel[0]['s'] if asr_rel else 0.0
        end = asr_rel[-1]['e'] if asr_rel else dur
        avail = max(0.5, end - pos)
        for i in range(n):
            L = max(1, len(T[i]))
            times[i] = (pos, pos + avail * L / tot, 0.0)
            pos += avail * L / tot
    else:
        # before first anchor
        fi, fs, fe = anchors[0]
        if fi > 0:
            lenb = sum(max(1, len(T[k])) for k in range(fi))
            span = max(0.4, fe - fs) if fe > fs else 0.4
            est = max(0.0, fs - span * 0.9 * lenb / max(1, sum(max(1, len(T[k])) for k in range(fi, min(n, fi + 6)))))
            pos = est
            for k in range(fi):
                L = max(1, len(T[k]))
                d = (fs - est) * L / max(1, lenb)
                times[k] = (pos, pos + d, 0.0)
                pos += d
        # between anchors
        for ai in range(len(anchors) - 1):
            i0, s0, e0 = anchors[ai]
            i1, s1, e1 = anchors[ai + 1]
            gapn = i1 - i0 - 1
            if gapn <= 0:
                continue
            lenb = sum(max(1, len(T[k])) for k in range(i0 + 1, i1))
            pos = e0
            span = max(0.0, s1 - e0)
            for k in range(i0 + 1, i1):
                L = max(1, len(T[k]))
                d = span * L / max(1, lenb)
                times[k] = (pos, pos + d, 0.0)
                pos += d
        # after last anchor
        li, ls, le = anchors[-1]
        if li < n - 1:
            lenb = sum(max(1, len(T[k])) for k in range(li + 1, n))
            span = max(0.6, min(6.0, dur - le - 0.05))
            # keep natural pace: use avg matched word duration * ~1.1
            durs = [t[1] - t[0] for t in times if t is not None and t[1] > t[0] and t[2] > 0.6]
            avg_char = (sum(durs) / max(1, sum(max(1, len(T[k])) for k in range(n) if times[k] is not None and times[k][2] > 0.6))) if durs else 0.065
            pos = le
            for k in range(li + 1, n):
                d = max(0.12, avg_char * max(1, len(T[k])) * 2.2)
                e = min(dur - 0.02, pos + d)
                times[k] = (pos, max(pos + 0.06, e), 0.0)
                pos = times[k][1]
    # clamp + monotone
    for i in range(n):
        s, e, sc = times[i]
        s = max(0.0, min(dur - 0.04, s))
        e = max(s + 0.04, min(dur, e))
        times[i] = [s, e, sc]
    # --- energy refinement: boundaries between consecutive words snapped to a quiet point
    env_s = smooth_env(env, 3)
    bounds = [0.0]
    for i in range(1, n):
        e0 = times[i - 1][1]
        s1 = times[i][0]
        mid = 0.5 * (e0 + s1) if s1 > e0 else s1
        lo = max(times[i - 1][0] + 0.04, min(e0, s1) - 0.08 if s1 > e0 else mid - 0.14)
        hi = min(times[i][1] - 0.04, max(e0, s1) + 0.08 if s1 > e0 else mid + 0.14)
        if hi <= lo:
            b = max(times[i - 1][0] + 0.04, min(times[i][1] - 0.04, mid))
        elif s1 - e0 > 0.18:
            # clear pause: centre of the pause (quietest point)
            b = silence_point(env, e0 + 0.06, s1 - 0.06, hop) if s1 - 0.06 > e0 + 0.06 else mid
        else:
            b = silence_point(env, lo, hi, hop)
        bounds.append(b)
    bounds.append(dur)
    # monotone fix
    for i in range(1, n):
        bounds[i] = max(bounds[i], bounds[i - 1] + 0.03)
    for i in range(n - 2, -1, -1):
        bounds[i] = min(bounds[i], bounds[i + 1] - 0.03)
    # first onset / last offset
    f0 = speech_onset(env, times[0][0], max(0.0, times[0][0] - 0.35), min(dur, times[0][1] + 0.05), hop)
    bounds[0] = min(max(0.0, f0), bounds[1] - 0.05)
    ln = speech_offset(env, times[n - 1][1], max(bounds[n - 1] + 0.05, times[n - 1][1] - 0.1), min(dur, times[n - 1][1] + 0.45), hop)
    bounds[n] = max(min(dur, ln), bounds[n - 1] + 0.05)
    # snap start/end to zero crossings of smoothed envelope near bounds for a natural cut
    out = []
    for i in range(n):
        s = float(bounds[i])
        e = float(bounds[i + 1])
        if e <= s:
            e = s + 0.04
        out.append(dict(w=text_tokens[i], s=round(s, 3), e=round(min(dur, e), 3)))
    # ensure strictly increasing and within dur
    for i in range(1, n):
        if out[i]['s'] < out[i - 1]['s'] + 0.01:
            out[i]['s'] = round(out[i - 1]['s'] + 0.01, 3)
        if out[i]['e'] <= out[i]['s']:
            out[i]['e'] = round(out[i]['s'] + 0.03, 3)
    if out[-1]['e'] > dur:
        out[-1]['e'] = round(dur, 3)
    return out, matches


def parse_asr_words(path):
    """Read [[w,s,e],...] or [{w,s,e}] JSON."""
    data = json.load(open(path, encoding='utf-8'))
    out = []
    for x in data:
        if isinstance(x, dict):
            out.append(dict(w=x['w'], s=float(x['s']), e=float(x['e'])))
        else:
            out.append(dict(w=x[0], s=float(x[1]), e=float(x[2])))
    out.sort(key=lambda z: z['s'])
    return out
