"""신수 설계표 검사기 — python -I -X utf8 tools/bestiary-design.py check [표 경로]
나이 나누기 — python -I -X utf8 tools/bestiary-design.py ages [--dry]  (look.age — 다시 돌리면 0)

본다: 세계 사전 여섯 · 신수마다 필수 칸 · 전승은 몸 특징 칸만, 다섯 세계는 세 표지(head · worn · weapon)만 ·
열쇠 꼴 · 근거 주소 · 얼굴 · 머리 겹침 · 금지 낱말(어린 · 알몸) · 글자 그리기 말 · 실사로 끄는 얼굴 말 · 진한 입술 ·
외형 · 실루엣 열쇠가 lib/look-bestiary.js 에 있나 · 얼굴이 고르게 갈렸나(두 신수는 얼굴 다섯 칸 가운데 셋 이상 달라야) ·
세계마다 1안 · 2안 실루엣이 다른가 · 한 실루엣을 세 번 넘게 쓰지 않았나.
"""
import collections, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def look_vocab():
    js = "process.stdout.write(JSON.stringify(require(%s)))" % json.dumps(os.path.join(ROOT, 'lib', 'look-bestiary.js'))
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk']
TOP = ['key', 'ko', 'origin', 'region', 'mood', 'summary', 'sign', 'src', 'intro', 'eye_color', 'lip', 'skin', 'look', 'build', 'hair',
       'personality', 'expression', 'avoid_face', 'worlds']
ALL = ['role', 'held', 'costume', 'colours', 'scene', 'light', 'look', 'alt']
LORE = ['exposure', 'label', 'traits_label', 'traits', 'materials', 'sharp', 'top', 'constraint', 'avoid']
SIGNS = ['head', 'worn', 'weapon']
OPTIONAL = {'materials', 'frame', 'top', 'anatomy', 'hair_note', 'makeup', 'hair_care', 'skin_mark', 'aura'}   # 세계마다 조금 다른 그 사람(2026-12-06)
REGIONS = {'east', 'west', 'south', 'africa', 'americas', 'oceania'}
BANNED = re.compile(r'\b(girl|girls|teen|teenage|young girl|loli|child|children|kid|schoolgirl|nude|naked|nipples?|topless|bottomless)\b', re.I)
TEXTY = re.compile(r'\b(reading|spelling out|the words?|inscribed with the name)\b', re.I)
KEY = re.compile(r'^[a-z][a-z0-9_]*$')
# 실사로 끄는 얼굴 · 몸 말(2026-12-04 사용자 「너무 실사로 가면 안될거 같은데」) · 진한 입술(「진한색 입술도 피하는게」)
REAL_FACE = re.compile(r'\b(angular|sculpted|hollow(?:ed)?|high[- ]bridged?|squared jaw|strong jaw|firm jaw|sharp jawline|deep-set|classical nose|broad nose|(?<!-)toned|muscular|muscles?|sinewy|athletic|wrinkles?|pores)\b', re.I)
DARK_LIP = re.compile(r'\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b[^,;]*\blips\b|\blips\b[^,;]*\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b', re.I)


def check(D, V=None):
    V = V or look_vocab()
    err, warn = [], []
    W = D.get('worlds') or {}
    if sorted(W) != sorted(WORLDS):
        err.append('세계 열쇠는 정확히 ' + ' · '.join(WORLDS) + ' — 받은 것 ' + ' · '.join(sorted(W)))
    if D.get('world_order') != WORLDS:
        err.append('world_order 는 ' + ' → '.join(WORLDS))
    for k in WORLDS[1:]:
        for f in ('ko', 'label', 'materials', 'sharp', 'constraint', 'avoid_body'):
            if not (W.get(k) or {}).get(f):
                err.append(f'worlds.{k}.{f} 비었다')
    seen, faces, hairs = set(), {}, {}
    sil_use = collections.defaultdict(collections.Counter)
    for c in D.get('creatures') or []:
        key = c.get('key', '?')
        at = f'[{key}]'
        if not KEY.match(key):
            err.append(f'{at} 열쇠는 소문자 · 숫자 · _')
        if key in seen:
            err.append(f'{at} 열쇠가 겹친다')
        seen.add(key)
        for f in TOP:
            if not c.get(f):
                err.append(f'{at} {f} 비었다')
        if c.get('region') and c['region'] not in REGIONS:
            err.append(f'{at} region 은 ' + ' · '.join(sorted(REGIONS)))
        for u in c.get('src') or []:
            if not str(u).startswith('https://'):
                err.append(f'{at} src 는 https 주소')
        if 'age' in c:
            err.append(f'{at} 나이는 look.age 열쇠 하나 — 글 age 칸은 없앴다(2026-12-06)')
        a = (c.get('look') or {}).get('age')
        if a not in (V.get('AGE') or {}):
            err.append(f'{at} look.age 는 ' + ' · '.join(V.get('AGE') or {}) + f' 가운데 하나 — {a!r}')
        elif 'adult' not in V['AGE'][a]['en']:
            err.append(f'{at} 나이 글 {a} 에 adult 말이 있어야 한다')
        for f in ('mark', 'skin', 'build', 'eye_color'):
            m = REAL_FACE.search(str(c.get(f, '')))
            if m:
                err.append(f'{at} {f} 에 실사로 끄는 말: {m.group(0)}')
        m = DARK_LIP.search(str(c.get('lip', '')) + ' lips')
        if m:
            err.append(f'{at} 입술 색이 진하다: {m.group(0)}')
        L = c.get('look') or {}
        for f in V['FACE_FIELDS'] + ['body']:
            table = V['BODY'] if f == 'body' else V['FACE'][f]
            if L.get(f) not in table:
                err.append(f'{at} look.{f} 가 낱말 표에 없다: {L.get(f)}')
        for other, OL in faces.items():
            same = [f for f in V['FACE_FIELDS'] if L.get(f) == OL.get(f)]
            if len(same) > 2:
                err.append(f'{at} 얼굴이 {other} 와 너무 닮았다(같은 칸 {" · ".join(same)})')
        faces[key] = L
        h = str(c.get('hair', '')).strip().lower()
        if h in hairs:
            err.append(f'{at} 머리가 {hairs[h]} 와 같다')
        hairs[h] = key
        ws = c.get('worlds') or {}
        if sorted(ws) != sorted(WORLDS):
            err.append(f'{at} 세계는 여섯 모두 — 빠진 것 ' + ' · '.join(w for w in WORLDS if w not in ws))
        for w, x in ws.items():
            wat = f'{at} {w}'
            need = ALL + (LORE if w == 'lore' else SIGNS)
            for f in need:
                if f == 'materials' and w != 'lore':
                    continue
                if not x.get(f):
                    err.append(f'{wat}.{f} 비었다')
            extra = set(x) - set(ALL) - set(LORE if w == 'lore' else SIGNS) - OPTIONAL
            if extra:
                err.append(f'{wat} 모르는 칸 ' + ' · '.join(sorted(extra)))
            if w != 'lore' and 'exposure' in x:
                err.append(f'{wat} 다섯 세계의 노출은 실루엣이 정한다 — exposure 칸을 지운다')
            sils = V['SIL'].get(w) or {}
            for slot in ('look', 'alt'):
                y = x.get(slot) or {}
                if y.get('sil') not in sils:
                    err.append(f'{wat}.{slot}.sil 이 낱말 표에 없다: {y.get("sil")}')
                if y.get('hair') not in V['HAIR']:
                    err.append(f'{wat}.{slot}.hair 가 낱말 표에 없다: {y.get("hair")}')
                if y.get('bangs') not in V['BANGS']:
                    err.append(f'{wat}.{slot}.bangs 가 낱말 표에 없다: {y.get("bangs")}')
                sil_use[w][y.get('sil')] += 1
            a, b = x.get('look') or {}, x.get('alt') or {}
            if a.get('sil') and a.get('sil') == b.get('sil'):
                err.append(f'{wat} 1안 · 2안 실루엣이 같다: {a.get("sil")}')
            if w == 'lore':
                for f in ('costume', 'exposure'):
                    if not b.get(f):
                        err.append(f'{wat}.alt.{f} 비었다 — 전승 2안은 옷 · 노출을 따로 쓴다')
            for y in (a, b):
                for f in ('costume', 'exposure'):
                    if BANNED.search(str(y.get(f, ''))):
                        err.append(f'{wat} 2안 {f} 금지 낱말: ' + BANNED.search(str(y.get(f))).group(0))
            if w != 'lore':
                for f in ('traits', 'traits_label'):
                    if f in x:
                        err.append(f'{wat} 다섯 세계엔 몸 특징 칸({f})이 없다 — 세 표지로만')
                wp = str(x.get('weapon', '')).lower()
                if wp and not re.search(r'\b(staff|blade|sword|lance|spear|whip|pistol|rifle|gun|bow|fan|mirror|shield|harp|lyre|scythe|sickle|dagger|glaive|halberd|trident|axe|hammer|mace|chakram|orb|lantern|cannon|launcher|rapier|katana|saber|sabre|wand|sceptre|scepter|tablet|hourglass|feather|bead|pearl|rod|baton|drill|crossbow|flail|claw|gauntlet|knife|javelin|guandao|naginata|bell|censer|tome|book|chain|net|sling|blaster|emitter|projector|drone)\b', wp):
                    warn.append(f'{wat} 무기 글에 무기 이름이 안 보인다: {wp[:60]}')
            for f, v in x.items():
                t = str(v)
                if BANNED.search(t):
                    err.append(f'{wat}.{f} 금지 낱말: ' + BANNED.search(t).group(0))
                if TEXTY.search(t):
                    warn.append(f'{wat}.{f} 글자를 그리게 하는 말 같다: ' + TEXTY.search(t).group(0))
        for f in ('intro', 'mark', 'skin', 'build', 'hair', 'personality', 'expression'):
            if BANNED.search(str(c.get(f, ''))):
                err.append(f'{at}.{f} 금지 낱말')
    for w, n in sil_use.items():
        for k, v in n.items():
            if v > 3:
                err.append(f'{w} 실루엣 {k} 를 {v} 번 썼다 — 세 번까지(tools/look-spread.py)')
    bodies = collections.Counter((c.get('look') or {}).get('body') for c in D.get('creatures') or [])
    for k, v in bodies.items():
        if v > 2:
            warn.append(f'몸 {k} 를 {v} 신수가 쓴다')
    return err, warn


# 나이 나누기(2026-12-06 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배」 · 「나머지는 자동값에 맡길게」).
# 삼국 · 원소 · 도시와 같은 몫 — 전체 신수 수로 목표 수를 잡고(큰 나머지, 같으면 어린 쪽), 사용자가 정한 신수(age_note)는 그대로 두고 그 몫에서 뺀다.
# 나머지는 지금 나이 차례(나이 든 쪽은 그대로 나이 든 쪽) · 열쇠 해시로 줄 세워 어린 값부터 나눈다. 다시 돌리면 0.
AGE_ORDER = ['nineteen', 'baby_faced', 'early_20s', 'mid_20s', 'late_20s', 'early_30s', 'late_30s']
AGE_SHARE = {'nineteen': .20, 'baby_faced': .20, 'early_20s': .25, 'mid_20s': .20, 'late_20s': .15}


def age_targets(n):
    keys = [k for k in AGE_ORDER if k in AGE_SHARE]
    raw = {k: AGE_SHARE[k] * n for k in keys}
    t = {k: int(raw[k]) for k in keys}
    for k in sorted(keys, key=lambda k: (-(raw[k] - t[k]), keys.index(k)))[:n - sum(t.values())]:
        t[k] += 1
    return t


def ages(D):
    import hashlib
    cs = D.get('creatures') or []
    t = age_targets(len(cs))
    fixed = [c for c in cs if c.get('age_note')]
    for c in fixed:
        k = c['look']['age']
        if k in t:
            t[k] = max(0, t[k] - 1)
    h = lambda c: hashlib.md5(c['key'].encode()).hexdigest()
    rest = sorted([c for c in cs if not c.get('age_note')], key=lambda c: (AGE_ORDER.index(c['look'].get('age', 'mid_20s')), h(c)))
    seq = [k for k in AGE_ORDER if k in t for _ in range(t[k])]
    seq += [seq[-1] if seq else 'mid_20s'] * (len(rest) - len(seq))
    out = []
    for c, k in zip(rest, seq):
        if c['look'].get('age') != k:
            out.append((c['key'], c['look'].get('age'), k))
            c['look']['age'] = k
    return out


def main(argv):
    if len(argv) >= 2 and argv[1] == 'ages':
        path = 'data/bestiary-design.json'
        D = json.load(open(path, encoding='utf-8'))
        ch = ages(D)
        for k, a, b in ch:
            print(f'{k}: {a} → {b}')
        if ch and '--dry' not in argv:
            open(path, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, indent=1) + '\n')
        print(f'바꾼 신수 {len(ch)}')
        return 0
    if len(argv) < 2 or argv[1] != 'check':
        print(__doc__)
        return 2
    path = argv[2] if len(argv) > 2 else 'data/bestiary-design.json'
    D = json.load(open(path, encoding='utf-8'))
    err, warn = check(D)
    for w in warn:
        print('알림', w)
    for e in err:
        print('오류', e)
    n = len(D.get('creatures') or [])
    if err:
        print(f'FAIL 신수 {n} · 오류 {len(err)} · 알림 {len(warn)}')
        return 1
    print(f'PASS 신수 {n} · 세계 {len(WORLDS)} · 알림 {len(warn)}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
