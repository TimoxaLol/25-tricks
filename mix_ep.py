#!/usr/bin/env python3
"""Deterministic voice (boosted) + procedural SFX mix for one episode of the 25-story batch.
No music: quiet ambience beds + physical hits placed on word timestamps / plan cuts.
Usage: python3 mix_ep.py EP_ID
Writes audio/epXX_mix.m4a (48 kHz stereo AAC 192k, -13.2 LUFS, fixed duration = voice length).
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def run(cmd):
    return subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True)


def measure(path):
    out = run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    tail = out.split('Summary:')[-1]
    i = re.search(r'I:\s*(-?[0-9.]+) LUFS', tail)
    tp = re.search(r'Peak:\s*(-?[0-9.]+) dBFS', tail)
    return (float(i.group(1)) if i else -16.0, float(tp.group(1)) if tp else -1.0)


def main():
    ep = int(sys.argv[1])
    epd = f'ep{ep:02d}'
    here = os.path.join(HERE, 'voice', epd)
    VOICE = os.path.join(here, 'voice_loud.wav')
    meta = json.load(open(os.path.join(here, 'meta.json')))
    DUR = float(meta['dur'])
    EVENTS = json.load(open(os.path.join(here, 'sfx.json')))
    # keep the mix light: drop events overlapping the very end and cap total inputs
    ev = []
    for e in EVENTS:
        name, start, dur, gain, loop = e[0], float(e[1]), float(e[2]), float(e[3]), bool(e[4])
        if start >= DUR - 0.08:
            continue
        dur = min(dur, max(0.08, DUR - start))
        p = os.path.join(HERE, 'sfx', name + '.wav')
        if not os.path.exists(p):
            continue
        ev.append((name, start, dur, gain, loop, p))
    # ambience beds first, then hits; cap at 90 events (keep hits)
    beds = [e for e in ev if e[4]]
    hits = [e for e in ev if not e[4]][:80]
    ev = beds + hits

    inputs = ['-i', VOICE]
    parts = [f'[0:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{DUR},asetpts=PTS-STARTPTS[v]']
    labels = ['[v]']
    for i, (name, start, dur, gain, loop, p) in enumerate(ev, 1):
        if loop:
            inputs += ['-stream_loop', '-1', '-i', p]
            fi, fo = min(0.35, dur * 0.2), min(0.45, dur * 0.22)
            parts.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,'
                         f'atrim=0:{dur},asetpts=PTS-STARTPTS,'
                         f'afade=t=in:st=0:d={fi:.3f},afade=t=out:st={max(0.01, dur - fo):.3f}:d={fo:.3f},'
                         f'volume={gain}[s{i}]')
        else:
            inputs += ['-i', p]
            fo = max(0.06, min(0.8, dur * 0.22))
            parts.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,'
                         f'atrim=0:{dur},asetpts=PTS-STARTPTS,'
                         f'afade=t=in:st=0:d={min(0.04, dur * 0.2):.3f},'
                         f'afade=t=out:st={max(0.01, dur - fo):.3f}:d={fo:.3f},'
                         f'volume={gain}[s{i}]')
        delay = max(0, int(round(start * 1000)))
        parts.append(f'[s{i}]adelay={delay}|{delay}[d{i}]')
        labels.append(f'[d{i}]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:duration=longest:'
                                   'dropout_transition=0:normalize=0,'
                                   f'atrim=0:{DUR},alimiter=limit=0.89:level=false[raw]')
    raw = os.path.join(here, 'mix_raw.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *inputs,
                    '-filter_complex', ';'.join(parts), '-map', '[raw]',
                    '-c:a', 'pcm_s16le', raw], check=True)
    measured, peak = measure(raw)
    gain_db = -13.2 - measured
    os.makedirs(os.path.join(HERE, 'audio'), exist_ok=True)
    final = os.path.join(HERE, 'audio', f'{epd}_mix.m4a')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw,
                    '-af', f'volume={gain_db:.2f}dB,alimiter=limit=0.88:level=false',
                    '-t', f'{DUR:.3f}', '-c:a', 'aac', '-b:a', '192k', final], check=True)
    mi, mp = measure(final)
    print(f'{epd} mix: I={mi:.2f} LUFS peak={mp:.2f} dBFS events={len(ev)} dur={DUR:.2f}s -> {os.path.relpath(final, HERE)}')
    try:
        os.remove(raw)
    except OSError:
        pass


if __name__ == '__main__':
    main()
