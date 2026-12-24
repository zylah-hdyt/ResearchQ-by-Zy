#!/usr/bin/env python3
"""words.py : film/words.js and out/skills-vs-prompt/skills_vs_prompt_id.srt from vo/words.json
(whisper_words.py --format objects or plain). The VO is the source of truth; FIX repairs mishearings."""
import json, os, pathlib, re, subprocess, sys

here = pathlib.Path(__file__).parent
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

# one or more heard words (normalised) -> what was said
FIX = {
    'cloud': 'Claude', 'cloudy': 'Claude', 'prom': 'prompt', 'antropik': 'Anthropic', 'anthropik': 'Anthropic',
    'mulang': 'ngulang', 'bahasannya': 'bahasanya', 'dikundakan': 'digunakan', 'keatasan': 'ke atasan',
    'diobrolan': 'di obrolan', 'kopi': 'copy', 'pace': 'paste', 'proyeks': 'Project', 'keduannya': 'keduanya',
    'subuh': 'sebuah', 'skill md': 'SKILL.md', 'tempe': 'tempel',
    'mengunggap': 'mengunggah', 'memberiksa': 'memeriksa', 'perbedanya': 'perbedaannya', 'dituntukan': 'ditentukan',
    'dibawah sekitar': 'di bawah sekitar', 'selalu dibawah': 'selalu dibawa', 'di proses': 'diproses',
    'angkaren': 'anggaran', 'point point': 'poin-poin', 'slight': 'slide', 'persentasi': 'presentasi',
    'text dicet': 'teks di chat', 'github com': 'github.com', 'disana': 'di sana', 'menggemasnya': 'mengemasnya',
    'akademik research skill': 'Academic Research Skills', 'literatur': 'literature', 'karang': 'karena',
    'research q': 'ResearchQ', 'like finder': 'Gap Finder', 'smart pls': 'SmartPLS', 'dikulompokkan': 'dikelompokkan',
    'null': 'nol', 'portobaan': 'percobaan', 'elevan': 'relevan', 'komplin': 'komplain', 'tokoh': 'toko',
    'menjadi kanya': 'menjadikannya', 'mengantikan': 'menggantikan', 'idea': 'ide', 'notio lecture': 'NotYourLecture', 'aturan ku': 'aturanku', 'didalamnya': 'di dalamnya',
    'disitulah': 'di situlah', 'test': 'tes',
}


INSERT = [('slash', 451.54, 451.9), ('anthropics', 451.9, 452.74), ('slash', 452.74, 453.06), ('skills.', 453.06, 453.54)]

# Times below are on the user's recording (vo_full.wav). HEARD corrects where the recogniser put a word;
# CUTS are dead pauses taken out of the VO, so picture, subtitles and sound move up together (-> vo_cut.wav).
HEARD = {('Sekarang,', 182.32): (181.42, 181.92), ('tugasnya', 182.96): (183.26, 183.64), ('sama.', 183.6): (183.64, 183.86)}
CUTS = [(182.22, 183.18)]   # "Sekarang, ... tugasnya sama" at 3:01
FADE = .03
moved = lambda t: t - sum(max(0, min(t, b) - a) for a, b in CUTS)


def cut_vo():
    keep = list(zip([0] + [b for _, b in CUTS], [a for a, _ in CUTS] + [None]))
    f = []
    for n, (s, e) in enumerate(keep):
        s = s - FADE / 2 if n else s
        f.append(f'[0]atrim=start={s:.3f}' + (f':end={e + FADE / 2:.3f}' if e is not None else '') + f',asetpts=PTS-STARTPTS[p{n}]')
    last = '[p0]'
    for n in range(1, len(keep)):
        f.append(f'{last}[p{n}]acrossfade=d={FADE}[x{n}]')
        last = f'[x{n}]'
    ff = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
    subprocess.run([ff, '-v', 'error', '-y', '-i', str(here / 'vo' / 'vo_full.wav'), '-filter_complex', ';'.join(f),
                    '-map', last, str(here / 'vo' / 'vo_cut.wav')], check=True)


def load():
    heard = json.load(open(here / 'vo' / 'words.json'))
    heard = heard.get('words', heard) if isinstance(heard, dict) else heard
    out = []
    for h in heard:
        w, s, e = (h['word'], h['start'], h['end']) if isinstance(h, dict) else h
        if out and w[0] in '-.' and len(w) > 1:  # "point" "-point", "github" ".com."
            out[-1] = [out[-1][0] + w, out[-1][1], e]
        else:
            out.append([w, s, e])
    for w, s, e in INSERT:   # said in the VO, skipped by the recogniser
        k = next(i for i, x in enumerate(out) if x[1] > s)
        out.insert(k, [w, s, e])
    return out


def fixed():
    words, out, i = load(), [], 0
    keys = sorted(FIX, key=lambda k: -len(k))
    while i < len(words):
        for k in keys:
            n = len(k.split())
            got = ' '.join(norm(x[0]) for x in words[i:i + n])
            if got in (k, k.replace(' ', '')) or norm(''.join(x[0] for x in words[i:i + n])) == norm(k):
                first, last = words[i][0], words[i + n - 1][0]
                new = FIX[k]
                if first[0].isupper() and new[0].islower():
                    new = new[0].upper() + new[1:]
                tail = last[len(last.rstrip('.,?!:')):]
                out.append([new + tail, words[i][1], words[i + n - 1][2]])
                i += n
                break
        else:
            out.append(words[i])
            i += 1
    for i in range(len(out) - 1):   # "github.com." followed by "slash ..." is one address
        if out[i][0] == 'github.com.' and out[i + 1][0] == 'slash':
            out[i][0] = 'github.com'
    for k, (w, s, e) in enumerate(out):
        s, e = HEARD.get((w, round(s, 2)), (s, e))
        out[k] = [w, moved(s), moved(e)]
    return [[w, round(s, 2), round(e, 2)] for w, s, e in out]


def srt(words, path):
    stamp = lambda t: f'{int(t // 3600):02}:{int(t // 60 % 60):02}:{int(t % 60):02},{int(round(t * 1000)) % 1000:03}'
    cues, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        gap = words[i + 1][1] - w[2] if i + 1 < len(words) else 9
        size = len(' '.join(x[0] for x in cur))
        if w[0][-1] in '.?!' or size > 68 or gap > .6 or (w[0][-1] == ',' and size > 40):
            cues.append(cur)
            cur = []
    text = []
    for n, c in enumerate(cues):
        line = ' '.join(x[0] for x in c)
        if len(line) > 42:
            mid = min((m.start() for m in re.finditer(' ', line)), key=lambda p: abs(p - len(line) / 2))
            line = line[:mid] + '\n' + line[mid + 1:]
        end = min(c[-1][2] + .25, cues[n + 1][0][1] - .01) if n + 1 < len(cues) else c[-1][2] + .5
        text.append(f'{n + 1}\n{stamp(c[0][1])} --> {stamp(end)}\n{line}\n')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text('\n'.join(text))
    return len(cues)


if __name__ == '__main__':
    res = fixed()
    cut_vo()
    (here / 'film' / 'words.js').write_text('window.WD=' + json.dumps(res, ensure_ascii=False) + ';\n')
    n = srt(res, here.parent.parent / 'out' / 'skills-vs-prompt' / 'skills_vs_prompt_id.srt')
    print(len(res), 'words,', res[-1][2], 's,', n, 'subtitle cues')
