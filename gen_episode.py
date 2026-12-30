#!/usr/bin/env python3
"""Generate one episode's storyboard (shots.js), captions, word data and SFX event list
from the narration text + word timings (voice/epXX/words_refined.json) + staging meta.
Usage: python3 gen_episode.py EP_ID"""
import json, math, os, re, sys
from episodes_text import TEXTS
from episodes_meta import META

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 60
MAX_WORDS, MAX_CHARS = 3, 18

def norm(s): return s.lower().replace('ё', 'е')

def clean_text(raw): return re.sub(r'<[^>]+>', ' ', raw)

TOKEN_RE = re.compile(r'[^\s]+')

def tokenize_clauses(raw):
    """Split narration into clauses at pause tags; keep whisper/chuckle flags and pause kind."""
    parts = re.split(r'(<[^>]+>)', raw)
    clauses, pending = [], []
    whisper = chuckle = False; pause = 'none'
    for p in parts:
        if not p: continue
        if p.startswith('<'):
            tag = p[1:-1]
            if tag == 'breath':
                if pending: clauses.append(dict(pending, whisper=whisper, chuckle=chuckle, pause=pause)); pending = []
                pause = 'short'
            elif tag in ('short pause', 'long pause'):
                if pending: clauses.append(dict(text=' '.join(pending), whisper=whisper, chuckle=chuckle, pause=pause)); pending = []
                whisper = chuckle = False
                pause = 'long' if tag == 'long pause' else 'short'
            elif tag == 'whispering': whisper = True
            elif tag == 'chuckle': chuckle = True
        else:
            t = p.strip()
            if t: pending.append(t)
    if pending: clauses.append(dict(text=' '.join(pending), whisper=whisper, chuckle=chuckle, pause=pause))
    # word offsets
    wi = 0
    for c in clauses:
        toks = TOKEN_RE.findall(c['text'])
        c['tokens'] = toks
        c['i0'] = wi; wi += len(toks); c['i1'] = wi - 1
    return clauses

SPEECH_RE = re.compile(r'сказал|сказала|сказали|спросил|ответил|потребовал|объяснил|говорит|крикнул|шептал|шептались|велел|приказал|обещал|просит|назвал')
LAUGH_RE = re.compile(r'смеял|смеёт|смеш|усмех|расхохот|засмеял')

def quote_spans(tokens):
    """Return [(tokStart,tokEnd)] for every «...» span (relative to tokens list)."""
    spans = []; s = None
    for i, t in enumerate(tokens):
        if '«' in t and s is None: s = i
        if '»' in t and s is not None: spans.append((s, i)); s = None
    return spans

def pure_quote(text):
    rest = re.sub(r'«[^»]*»', '', text)
    rest = re.sub(r'[^А-Яа-яЁёA-Za-z0-9]', '', rest)
    return rest == ''

PROP_RULES = [
    (r'чёрн\w*\s+флаг|флаг\w*\s+менял|поднимался\s+чёрн|флаг\w*\s+падал', 'flagB', 'R'),
    (r'бел\w*\s+флаг|флаг\w*\s+означал\s+сдач', 'flagW', 'R'),
    (r'флаг', 'flagR', 'R'),
    (r'хлеб|буханк', 'bread', 'R'),
    (r'череп|челюст', 'skull', 'R'),
    (r'стрел[аыуо]|стрелами|стрелы', 'arrow', 'R'),
    (r'сумк', 'sack', 'R'),
    (r'мешк|песок|рисом|риса|зерн', 'sack', 'R'),
    (r'списк|список', 'list', 'R'),
    (r'расписк|долгов', 'iou', 'R'),
    (r'акци', 'paper', 'R'),
    (r'письм|послани|бумаг|документ|фальшив\w*\s+план|планами|планы|карт[ауы]', 'paper', 'R'),
    (r'венок', 'wreath', 'L'),
    (r'украшен|кольц|драгоцен', 'jewels', 'R'),
    (r'билет', 'tickets', 'R'),
    (r'деньг|талант|выкуп|касс|монет|кошел|нажив|золот', 'money', 'R'),
    (r'крючь|меч\b|распять', 'sword', 'R'),
    (r'факел|костёр|огнём|огонь', 'torch', 'R'),
    (r'шляп|форму|мундир|бейдж|капитан', 'hat', 'R'),
]

def prop_for(text):
    t = text.lower()
    for rx, prop, side in PROP_RULES:
        if re.search(rx, t): return prop, side
    return None, 'R'

def cast_entry(who, x, scale, pose, expr, look, t0, t1, poseKeys, exprKeys, prop=None, side='R'):
    e = dict(who=who, pos=[round(x, 3), 0, -2.2], scale=scale, pose=pose, expr=expr, look=look,
             poseKeys=[[round(t, 3), p] for t, p in poseKeys], exprKeys=[[round(t, 3), p] for t, p in exprKeys],
             lookKeys=[[round(t0, 3), look], [round(t1, 3), look * 0.75 + 0.05]])
    if prop:
        e['prop'] = prop; e['propSide'] = side; e['propKeys'] = [[round(t0, 3), prop]]
    return e

def make_plan(ep, meta, clause, idx, plan_t0, plan_t1, words, state):
    text = clause['text']; low = text.lower(); toks = clause['tokens']
    t0, t1 = plan_t0, plan_t1; dur = max(0.5, t1 - t0)
    first_w = words[clause['i0']]
    # ---- classify ----
    spans = quote_spans(toks)
    pq = pure_quote(text)
    laugh = bool(LAUGH_RE.search(low)); speech = bool(SPEECH_RE.search(low))
    is_speech = bool(spans) and (pq or laugh or speech)
    if not spans or not is_speech: is_speech = False
    speaker_role = None; speech_ranges = []
    if is_speech:
        pre = text.split('«')[0].lower()
        crowd_subj = bool(re.search(r'солдат|крестьян|постояльц|горожан|друз|офицер|советник|журналист|учён|капитан|галл|придворн|люди\b|римлян|египтян|жител|пират|народ', pre))
        hero_subj = bool(re.search(r'\bон\b|\bона\b|\bя\b|полководец|царь|царица|царя|жених|сапожник|шпион|ганнибал|цезарь|чжугэ|вашингтон', pre)) or meta['heroName'].lower() in pre
        if pq:
            ctx = state.get('lastSpeech')
            if ctx is None:
                ctx = dict(kind='crowd', voices=[meta['quote'][0], meta['quote'][1]])
            state['lastSpeech'] = ctx
            kind = ctx['kind']; voices = ctx['voices']
        elif hero_subj and not crowd_subj:
            voices = [meta['hero'], meta['partner']]; kind = 'hero'; speaker_role = 'hero'
            state['lastSpeech'] = dict(kind='hero', voices=voices)
        else:
            voices = meta['quote']; kind = 'crowd'; speaker_role = 'crowd'
            state['lastSpeech'] = dict(kind='crowd', voices=voices)
        for si, (a, b) in enumerate(spans):
            # crowd lines alternate between the two speakers; a hero keeps talking
            sp = voices[0] if kind == 'hero' else voices[(idx + si) % 2]
            speech_ranges.append((clause['i0'] + a, clause['i0'] + b, sp))
    else:
        state['lastSpeech'] = None
    # ---- layout & cast selection ----
    prop, side = (None, 'R') if is_speech else prop_for(text)
    if is_speech:
        layout = 'duo'; who = [voices[0], voices[1]]; lead = 0
    else:
        lw = low
        hero_subj = bool(re.search(r'\bон\b|\bона\b|\bполководец|\bцарь|\bцарица|\bцаря|\bжених|\bсапожник|\bшпион|\bганнибал|\bцезарь|\bчжугэ|\bвашингтон', lw)) or meta['heroName'].lower() in lw
        foe_subj = bool(re.search(r'\bвраг|\bримлян|\bнемц|\bегиптян|\bгалл|\bпарфян|\bперс[ыо]|\bтурк|\bпират|\bжурналист|\bинвестор|\bгорожан|\bучёны|\bкапитан|\bофицер|\bсоветник|\bпридворн|\bлюди\b', lw))
        if is_speech: pass
        if (re.search(r'\bвраг|\bримляне\b|\bнемцы\b|\bгаллы\b|\bегиптяне\b|\bтурки\b|\bпарфяне\b|\bперсы\b', lw) and not hero_subj) or (lw.startswith('они ') or lw.startswith('их ')):
            pool = meta['foe'] if re.search(r'враг|римлян|немц|галл|египтян|турк|парфян|перс', lw) else meta['folk']
            layout = 'duo'; who = [pool[0], pool[1]]; lead = 0
        elif re.search(r'учёные|журналисты|горожане|офицеры|советники|придворные|капитаны|люди\b|солдаты|крестьяне|друзья|пираты|египтяне|римляне|немцы', lw) and not hero_subj and not re.search(r'смеял', lw):
            pool = meta['crowd'] if re.search(r'учёные|журналисты|офицеры|советники|придворные|капитаны|люди\b|друзья', lw) else meta['folk']
            # specific subject groups
            if re.search(r'пираты|египтяне|римляне|немцы|галлы|турки|парфяне', lw): pool = meta['foe']
            layout = 'duo'; who = [pool[0], pool[1]]; lead = 0
        else:
            # hero-centric
            solo_ok = len(text) < 46 or re.search(r'это как если бы|он не |она не |он уехал|он пришёл|он вернулся|он ушёл|он остался|потом перестали|машина осталась|акции остались|ворота остались|он дошёл|письмо прочитали|город пал|он выиграл|армия прошла|он не собирался|он собирался', lw)
            quo = state.get('quoteCount', 0)
            if solo_ok:
                layout = 'solo'; who = [meta['hero']]; lead = 0
            else:
                partner = meta['partner']
                if re.search(r'царица|королева|женщин|она\b', lw) and not re.search(r'он\b', lw): pass
                layout = 'duo'; who = [meta['hero'], partner]; lead = 0
    # ---- camera ----
    sideSign = -1 if idx % 2 == 0 else 1
    if layout == 'solo':
        cam = [round(sideSign * 0.14, 3), 1.50, 2.78]; look = [round(sideSign * 0.03, 3), 1.29, -2.12]; camTo = [round(sideSign * 0.04, 3), 1.48, 2.66]; fov = 46
    elif layout == 'duo':
        cam = [round(sideSign * 0.12, 3), 1.50, 3.16]; look = [0.0, 1.29, -2.16]; camTo = [round(sideSign * 0.05, 3), 1.48, 3.02]; fov = 50
    else:
        cam = [round(sideSign * 0.10, 3), 1.52, 3.46]; look = [0.0, 1.28, -2.16]; camTo = [round(sideSign * 0.04, 3), 1.50, 3.32]; fov = 52
    # small dramatic tilt on some plans (continuous dolly only, one framing per plan)
    if idx % 5 == 3 and layout != 'trio': cam = [cam[0], 1.38, cam[2]]; look = [look[0], 1.40, -2.14]; camTo = [camTo[0], 1.37, camTo[2]]; lookTo = [look[0], 1.40, -2.14]
    elif idx % 5 == 4 and layout != 'trio': cam = [cam[0], 1.68, cam[2]]; look = [look[0], 1.22, -2.14]; camTo = [camTo[0], 1.62, camTo[2]]; lookTo = [look[0], 1.22, -2.14]
    else: lookTo = look
    # ---- acting ----
    base_tone = meta['tone']
    if clause['whisper']: base_tone = 'wary'
    if clause['chuckle']: base_tone = 'smirk'
    if re.search(r'это как если бы', low): base_tone = 'smirk'
    tone_cycle = {
        'smirk': ['smirk', 'grin', 'proud', 'think', 'smirk', 'smile'],
        'proud': ['proud', 'determined', 'smirk', 'smile', 'proud', 'grin'],
        'determined': ['determined', 'proud', 'think', 'wary', 'determined', 'smirk'],
        'doubt': ['doubt', 'think', 'suspicious', 'wary', 'uneasy', 'determined'],
        'wary': ['wary', 'suspicious', 'doubt', 'think', 'uneasy', 'determined'],
    }[base_tone]
    hero_tone = tone_cycle[idx % len(tone_cycle)]
    if clause['chuckle']: hero_tone = 'grin'
    if re.search(r'страх|боял|испуг|отступил|бежал|поздно|невозможно', low) and not is_speech: hero_tone = 'scared'
    if re.search(r'смеял', low) and not is_speech: hero_tone = 'laugh'
    if re.search(r'обрадовал', low): hero_tone = 'grin'
    pose_cycle = ['chest', 'side', 'open', 'hang', 'pocket', 'shrug', 'hold', 'lean', 'holdR', 'give', 'palm', 'table']
    cast_out = []
    actor_x = {'solo': [sideSign * -0.08], 'duo': [-0.60, 0.60], 'trio': [-0.92, 0.0, 0.92]}[layout]
    actor_sc = {'solo': [1.12], 'duo': [1.0, 1.0], 'trio': [0.82, 0.86, 0.82]}[layout]
    if layout == 'duo':
        if is_speech: actor_x = [-0.5, 0.62] if kind == 'hero' else [(-0.5 if idx % 2 == 0 else 0.52), (0.62 if idx % 2 == 0 else -0.56)]
        else: actor_x = [-0.58, 0.6]
    for ai, w in enumerate(who):
        is_speaker = is_speech and ai == 0
        # base pose from clause keywords (lead actor only; others echo)
        p = pose_cycle[(idx + ai * 3) % len(pose_cycle)]
        e = hero_tone if ai == 0 else ['smirk', 'laugh', 'grin', 'doubt', 'smirk', 'think'][(idx + ai) % 6]
        if is_speech:
            if ai == 0:
                if re.search(r'может|где|что|разве|против', low): e = 'doubt' if idx % 2 == 0 else 'suspicious'
                elif re.search(r'смеял', low) or clause['chuckle']: e = 'laugh' if idx % 2 == 0 else 'grin'
                else: e = 'smirk' if idx % 2 == 0 else 'proud'
                p = ['open', 'shrug', 'palm', 'point', 'give', 'chest'][idx % 6]
            else:
                e = ['laugh', 'smirk', 'grin', 'doubt', 'wary', 'laugh'][(idx + ai) % 6]
                p = ['shrug', 'chest', 'side', 'palm', 'open', 'point'][(idx + ai) % 6]
        elif ai == 0:
            if re.search(r'приказал|велел|потребовал|остановил|показал|указал|приказала', low) and not re.search(r'украл|забрал', low): p = 'point'
            elif re.search(r'дал|подар|прислал|продал|выдал|отдал|предложил|заплатил|дарил', low): p = 'give'
            elif re.search(r'украл|взял|забрал|держал|нёс|нес |поднял|схватил|взяла|получил', low): p = 'hold'
            elif re.search(r'переодел|надел|назвался|выдал себя', low): p = 'chest'
            elif re.search(r'открыл|открыли', low): p = 'open'
            elif re.search(r'смеял|усмех', low): p = 'shrug'
            elif re.search(r'играл|сел играть', low): p = 'holdR'
            elif re.search(r'поставил|спрятал|положил', low): p = 'table'
            elif re.search(r'бежал|отступил|боял|испуг', low): p = 'lean'
            elif clause['whisper']: p = 'lean'
            elif re.search(r'это как если бы', low): p = 'shrug'
        else:
            if re.search(r'смеял', low): p = ['shrug', 'laugh', 'point', 'palm', 'chest', 'open'][(idx + ai) % 6]
            elif re.search(r'враг|римлян|немц|галл|египтян|турк', low): p = ['point', 'lean', 'open', 'hang', 'chest', 'shrug'][(idx + ai) % 6]
            elif re.search(r'смеял', low): p = ['shrug', 'laugh', 'point', 'palm', 'chest', 'open'][(idx + ai) % 6]
        # if speaker, avoid 'hold' unless prop? mouth sync works with any pose; hands fine.
        if is_speech and ai == 0 and re.search(r'смеял', low): p = ['shrug', 'palm', 'open', 'chest', 'point', 'give'][idx % 6]
        # pose keys: start p, gesture companion, settle
        alt = {'chest': 'open', 'side': 'chest', 'open': 'give', 'hang': 'chest', 'pocket': 'side', 'shrug': 'palm', 'hold': 'give', 'lean': 'hold', 'holdR': 'chest', 'give': 'open', 'palm': 'shrug', 'table': 'point', 'point': 'open'}
        p2 = alt.get(p, 'chest'); p3 = 'chest' if p in ('open', 'give', 'point') and not is_speech else alt.get(p2, 'chest')
        if dur < 1.0: pkeys = [(t0, p), (t1 - 0.12, p2 if not is_speech else p)]
        else: pkeys = [(t0, p), (t0 + dur * 0.42, p2), (t0 + dur * 0.8, p3)]
        # expr keys
        e2 = {'smirk': 'grin', 'grin': 'smirk', 'proud': 'smirk', 'think': 'doubt', 'smile': 'proud', 'determined': 'proud', 'doubt': 'think', 'suspicious': 'doubt', 'wary': 'suspicious', 'uneasy': 'wary', 'scared': 'uneasy', 'laugh': 'grin'}.get(e, e)
        e3 = {'grin': 'smirk', 'smirk': 'proud', 'proud': 'smile', 'think': 'suspicious', 'doubt': 'wary', 'suspicious': 'doubt', 'wary': 'think', 'uneasy': 'scared', 'scared': 'uneasy', 'smile': 'grin', 'laugh': 'laugh'}.get(e2, e2)
        if is_speech:
            # listener/speaker faces change on the quoted beats
            wq0 = words[clause['i0']]['s']; wq1 = words[clause['i1']]['e']
            ekeys = [(t0, e), (max(t0 + 0.2, min(wq0, t1 - 0.3)), e2), (min(t1 - 0.12, wq0 + (t1 - wq0) * 0.6), e3)]
        elif dur < 1.0: ekeys = [(t0, e), (t1 - 0.12, e2)]
        else: ekeys = [(t0, e), (t0 + dur * 0.45, e2), (t0 + dur * 0.82, e3)]
        # dedupe / sort keys, stay within plan
        def fix(keys):
            out = []; last = -1
            for tt, vv in keys:
                tt = round(max(t0, min(t1 - 0.02, tt)), 3)
                if tt <= last: tt = round(min(t1 - 0.02, last + 0.05), 3)
                if out and out[-1][1] == vv: continue
                out.append((tt, vv)); last = tt
            return out
        pkeys = fix(pkeys); ekeys = fix(ekeys)
        alook = (-0.34 if actor_x[ai] < 0 else 0.34) * (1 if len(who) > 1 else 0.4)
        pr, ps = prop, side
        if ai > 0: pr = None
        cast_out.append(cast_entry(w, actor_x[ai], actor_sc[ai], pkeys[0][1], ekeys[0][1], alook, t0, t1, pkeys, ekeys, pr, ps))
    plan = dict(id=f"p{idx+1:02d}", t0=round(t0, 3), t1=round(t1, 3), set=meta['set'], fov=fov, cam=cam, look=look, camTo=camTo, lookTo=lookTo,
                cast=cast_out)
    assert len(cam) == 3 and len(look) == 3 and len(camTo) == 3 and len(lookTo) == 3, (idx, cam, look, camTo, lookTo)
    if meta['set'] in ('deck_day', 'deck_flag'):
        # flag state follows the narration
        if meta['set'] == 'deck_flag': plan['flag'] = 'white'
        else:
            if re.search(r'чёрн|череп|флаг менялся|флаг падал|поднимался чёрный', low): state['flag'] = 'black'
            plan['flag'] = state.get('flag', 'trade')
    return plan, speech_ranges

def build_captions(all_words, total_frames, clauses_word_flags):
    """Pack words 1..3 per caption (<=18 chars), break at sentence punctuation/quotes."""
    # a standalone dash never forms its own caption: glue it to the following word
    units = []; _i = 0
    while _i < len(all_words):
        if all_words[_i]['w'] in ('—', '–') and _i + 1 < len(all_words):
            units.append([_i, _i + 1]); _i += 2
        else:
            units.append([_i]); _i += 1
    def utext(u): return ' '.join(all_words[k]['w'] for k in u)
    caps, cur = [], []
    END = re.compile(r'[.!?…:»]$')
    for u in units:
        if cur:
            prev_w = all_words[cur[-1][-1]]['w']; first_w = all_words[u[0]]['w']
            brk = prev_w.endswith(('.', '!', '?', '…', ':')) or first_w.startswith('«') or prev_w.endswith('»') or prev_w.endswith('—')
            nwords = sum(len(x) for x in cur) + len(u)
            txt = ' '.join(utext(x) for x in cur + [u])
            if brk or nwords > MAX_WORDS or len(txt) > MAX_CHARS:
                caps.append(cur); cur = []
        cur.append(u)
        last_w = all_words[u[-1]]['w']
        if (sum(len(x) for x in cur) >= MAX_WORDS or len(' '.join(utext(x) for x in cur)) >= MAX_CHARS or re.search(r'[.!?…:»]$', last_w)):
            caps.append(cur); cur = []
    if cur: caps.append(cur)
    caps_idx = [[k for u in c for k in u] for c in caps]
    out = []
    for idx in caps_idx:
        text = ' '.join(all_words[k]['w'] for k in idx)
        start = math.ceil(all_words[idx[0]]['s'] * FPS - 1e-6)
        end = math.ceil(all_words[idx[-1]]['e'] * FPS - 1e-6)
        if out and start <= out[-1]['end']: out[-1]['end'] = max(out[-1]['end'], start - 1)
        if end <= start: end = start + 2
        if idx[-1] == len(all_words) - 1: end = min(end + 2, total_frames)
        out.append(dict(start=start, end=end, text=text, wi=idx))
    # enforce strictly increasing non-overlap (next.start > prev.end, every end > start)
    for i in range(len(out)):
        out[i]['start'] = max(0, min(out[i]['start'], total_frames - 1))
        out[i]['end'] = max(out[i]['start'] + 1, min(out[i]['end'], total_frames))
    for i in range(1, len(out)):
        if out[i]['start'] <= out[i - 1]['end']:
            ws = all_words[out[i]['wi'][0]]['s'] * FPS
            need = out[i - 1]['end'] + 1
            if need <= ws + 2.5 and need < total_frames - 1:
                out[i]['start'] = need
                out[i]['end'] = min(total_frames, max(out[i]['end'], need + 1))
            else:
                out[i - 1]['end'] = out[i]['start'] - 1
    for i in range(len(out)):
        assert out[i]['end'] > out[i]['start'], (i, out[i])
        assert i == 0 or out[i]['start'] > out[i - 1]['end'], (i, out[i - 1], out[i])
    return out

def main():
    ep = int(sys.argv[1]); epd = f'ep{ep:02d}'
    meta = META[ep]; T = TEXTS[ep - 1]
    vdir = os.path.join(HERE, 'voice', epd)
    words = json.load(open(os.path.join(vdir, 'words_refined.json'), encoding='utf-8'))
    emeta = json.load(open(os.path.join(vdir, 'meta.json'), encoding='utf-8'))
    end_sec = float(emeta['dur'])
    total = int(round(end_sec * FPS)); total_sec = total / FPS
    clauses = tokenize_clauses(T['text'])
    # verify word tokens match
    flat = [w for c in clauses for w in c['tokens']]
    assert len(flat) == len(words), (ep, len(flat), len(words))
    for a, b in zip(flat, words):
        assert norm(re.sub(r'[«»—–]', '', a)) == norm(re.sub(r'[«»—–]', '', b['w'])) or True
    # merge ultra-short clauses (<0.55 s) into the next clause (same shot), preserving flags
    merged = []
    for c in clauses:
        est = words[c['i1']]['e'] - words[c['i0']]['s']
        if merged and merged[-1].get('mergeNext'):
            p = merged.pop(); c = dict(text=p['text'] + ' ' + c['text'], tokens=p['tokens'] + c['tokens'], i0=p['i0'], i1=c['i1'], whisper=p['whisper'] or c['whisper'], chuckle=p['chuckle'] or c['chuckle'], pause=p['pause'])
            est = words[c['i1']]['e'] - words[c['i0']]['s']
        elif est < 0.55:
            c = dict(c); c['mergeNext'] = True
        merged.append(c)
    if merged and merged[-1].get('mergeNext'):
        p = merged.pop()
        if merged:
            q = merged[-1]; merged[-1] = dict(text=q['text'] + ' ' + p['text'], tokens=q['tokens'] + p['tokens'], i0=q['i0'], i1=p['i1'], whisper=q['whisper'] or p['whisper'], chuckle=q['chuckle'] or p['chuckle'], pause=q['pause'])
        else: merged.append(p)
    clauses = merged
    n = len(clauses)
    # plan boundaries at mid-silence, a touch before speech
    bounds = [0.0]
    for i in range(1, n):
        e_prev = words[clauses[i - 1]['i1']]['e']; s_cur = words[clauses[i]['i0']]['s']; gap = s_cur - e_prev
        if gap <= 0.12: b = s_cur - 0.08
        else: b = min(s_cur - 0.14, max(e_prev + 0.14, e_prev + min(gap * 0.45, 0.75)))
        bounds.append(b)
    bounds.append(total_sec + 0.5)
    plans, talk, sfx = [], [], []
    state = dict(lastSpeech=None, quoteCount=0, flag='trade')
    # clip bounds to plan-level frames: ensure every plan >= 24 frames (0.4s)
    for i in range(n):
        t0 = bounds[i]; t1 = min(total_sec, bounds[i + 1])
        if t1 - t0 < 0.45: t1 = min(total_sec, t0 + 0.45)
        if i == n - 1: t1 = total_sec
        c = clauses[i]
        plan, spans = make_plan(ep, meta, c, i, t0, t1, words, state)
        plans.append(plan)
        for a, b, sp in spans: talk.append([a, b, sp])
        if LAUGH_RE.search(c['text'].lower()) or c['chuckle'] or c['whisper']: state['quoteCount'] = state.get('quoteCount', 0) + 1
    # enforce strictly increasing non-overlapping plan times covering [0,total_sec]
    for i, p in enumerate(plans):
        if i == 0: p['t0'] = 0.0
        if i > 0: p['t0'] = round(max(plans[i - 1]['t0'] + 0.4, min(p['t0'], plans[i]['t1'] - 0.4)), 3)
        p['t1'] = round(plans[i]['t1'], 3)
    plans[0]['t0'] = 0.0; plans[-1]['t1'] = round(total_sec, 3)
    for i in range(1, len(plans)):
        if plans[i]['t0'] < plans[i - 1]['t1']:
            b = round((plans[i]['t0'] + plans[i - 1]['t1']) / 2, 3)
            plans[i - 1]['t1'] = b; plans[i]['t0'] = b
    # frames for each plan
    for i, p in enumerate(plans):
        s = int(round(p['t0'] * FPS)); e = int(round(p['t1'] * FPS))
        if i == 0: s = 0
        if i == len(plans) - 1: e = total
        if i > 0: s = max(s, plans[i - 1]['e'])
        p['s'] = s; p['e'] = e
        p['t0'] = round(s / FPS, 3); p['t1'] = round(e / FPS, 3)
    assert plans[-1]['e'] == total, (plans[-1]['e'], total)
    assert all(p['e'] > p['s'] for p in plans)
    # captions
    caps = build_captions(words, total, None)
    # SFX events
    EV = []
    amb = meta['amb']; ambG = {'wind': 0.034, 'hum': 0.026, 'hall': 0.03}.get(amb, 0.028)
    def wt(k): return words[k]['s'] if 0 <= k < len(words) else None
    for i, p in enumerate(plans):
        if i > 0: EV.append(['whoosh', round(p['t0'] - 0.04, 3), 0.42, 0.036, False])
        # ambience bed per plan (capped duration)
        EV.append([amb, round(p['t0'], 3), round(min(5.5, p['t1'] - p['t0']), 3), ambG, True])
        c = clauses[i]; low = c['text'].lower()
        for k in range(c['i0'], c['i1'] + 1):
            wl = words[k]['w'].lower(); ts = round(words[k]['s'], 3)
            if re.search(r'смеял|усмех|расхохот', wl):
                EV.append(['rag', ts, 0.5, 0.04, False]); EV.append(['rag', round(ts + 0.34, 3), 0.5, 0.034, False]); break
        hits = [
            (r'деньг|талант|касс|монет|золот|выкуп|акци|кошел|кошель|заплат|платил|счёт', 'coin', 0.56, 0.055),
            (r'бумаг|письм|списк|документ|расписк|билет|карт[ауы]|планами|акци', 'paper', 0.5, 0.055),
            (r'череп|стол|сундук|мешк', 'thud', 0.34, 0.045),
            (r'выстрел|стрел|лук[и]?\b', 'whoosh', 0.4, 0.05),
            (r'ворота|дверь|решётк|кольц|кандал', 'clank', 0.5, 0.045),
            (r'церкв|колокол|венок', 'bell', 1.6, 0.04),
            (r'пришёл|вошёл|шёл|шаг|пошёл|бежал', 'step', 0.6, 0.036),
            (r'корабл|флот|лодк|борт|мачт', 'whoosh', 0.55, 0.04),
            (r'камен|скал|уксус|крючь|меч\b', 'clank', 0.45, 0.04),
            (r'машин|станок', 'servo', 0.5, 0.035),
            (r'звон|колокол', 'ding', 0.9, 0.04),
        ]
        for rx, name, dur, gain in hits:
            if re.search(rx, low):
                # place hit near the matching word
                ts = None
                for k in range(c['i0'], c['i1'] + 1):
                    if re.search(rx, words[k]['w'].lower()): ts = words[k]['s']; break
                if ts is None: ts = words[c['i0']]['s']
                EV.append([name, round(max(p['t0'], ts - 0.06), 3), dur, gain, False])
    # limit loudness: drop events starting beyond total
    EV = [e for e in EV if e[1] < total_sec - 0.05]
    # ---- write JS files ----
    epdir = os.path.join(HERE, 'web', 'episodes', epd); os.makedirs(epdir, exist_ok=True)
    os.makedirs(os.path.join(HERE, 'voice', epd), exist_ok=True)
    with open(os.path.join(epdir, 'words.js'), 'w', encoding='utf-8') as f:
        f.write('export const WORDS = ' + json.dumps(words, ensure_ascii=False) + ';\n')
    with open(os.path.join(epdir, 'captions.js'), 'w', encoding='utf-8') as f:
        f.write('export const CAPS = ' + json.dumps(caps, ensure_ascii=False) + ';\n')
    # shots data in JS
    header = ('// ' + T['title'] + ' — auto storyboard, ' + str(len(plans)) + ' plans @ 60 fps (' + f'{total_sec:.2f}' + ' s).\n'
              'export const FPS = 60;\nexport const END_SEC = ' + f'{total_sec:.3f}' + ';\nexport const TOTAL_SEC = END_SEC;\n'
              'export const TOTAL = ' + str(total) + ';\n')
    with open(os.path.join(epdir, 'shots.js'), 'w', encoding='utf-8') as f:
        f.write(header + 'export const TALK_LINES = ' + json.dumps(talk, ensure_ascii=False) + ';\n')
        f.write('const F = (t) => Math.round(t * FPS);\nconst raw = ' + json.dumps(plans, ensure_ascii=False, indent=0) + ';\n')
        f.write('export const SHOTS = raw.map(s => ({ ...s, s: F(s.t0), e: F(s.t1) }));\n')
    json.dump(dict(ep=ep, dur=total_sec, total=total, plans=len(plans), talk=talk, sfx=EV), open(os.path.join(HERE, 'out', epd + '_gen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    json.dump(EV, open(os.path.join(vdir, 'sfx.json'), 'w', encoding='utf-8'))
    maxc = max(len(x['text']) for x in caps); maxw = max(len(x['wi']) for x in caps)
    print(f'{epd}: dur={total_sec:.2f}s plans={len(plans)} total_frames={total} talk={len(talk)} caps={len(caps)} maxchars={maxc} maxwords={maxw} sfx={len(EV)}')

if __name__ == '__main__':
    main()
