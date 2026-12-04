"""신수 설계표 검사기 — python -I -X utf8 tools/bestiary-design.py check [표 경로]

본다: 세계 사전 여섯 · 신수마다 필수 칸 · 전승은 몸 특징 칸만, 다섯 세계는 세 표지(head · worn · weapon)만 ·
열쇠 꼴 · 근거 주소 · 얼굴 · 머리 겹침 · 금지 낱말(어린 · 알몸) · 글자 그리기 말 · 실사로 끄는 얼굴 말 · 진한 입술.
"""
import json, re, sys

WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk']
TOP = ['key', 'ko', 'origin', 'region', 'summary', 'sign', 'src', 'intro', 'age', 'face', 'build', 'hair',
       'personality', 'expression', 'avoid_face', 'worlds']
ALL = ['role', 'hair', 'held', 'costume', 'colours', 'exposure', 'scene', 'light']
LORE = ['label', 'traits_label', 'traits', 'materials', 'sharp', 'top', 'constraint', 'avoid']
SIGNS = ['head', 'worn', 'weapon']
OPTIONAL = {'materials', 'frame', 'top', 'anatomy'}
REGIONS = {'east', 'west', 'south', 'africa', 'americas', 'oceania'}
BANNED = re.compile(r'\b(girl|girls|teen|teenage|young girl|loli|child|children|kid|schoolgirl|nude|naked|nipples?|topless|bottomless)\b', re.I)
TEXTY = re.compile(r'\b(reading|spelling out|the words?|inscribed with the name)\b', re.I)
KEY = re.compile(r'^[a-z][a-z0-9_]*$')
# 실사로 끄는 얼굴 · 몸 말(2026-12-04 사용자 「너무 실사로 가면 안될거 같은데」) · 진한 입술(「진한색 입술도 피하는게」)
REAL_FACE = re.compile(r'\b(angular|sculpted|hollow(?:ed)?|high[- ]bridged?|squared jaw|strong jaw|firm jaw|sharp jawline|deep-set|classical nose|broad nose|(?<!-)toned|muscular|muscles?|sinewy|athletic|wrinkles?|pores)\b', re.I)
DARK_LIP = re.compile(r'\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b[^,;]*\blips\b|\blips\b[^,;]*\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b', re.I)


def check(D):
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
        if 'adult' not in str(c.get('age', '')):
            err.append(f'{at} age 에 adult 말이 있어야 한다')
        for f in ('face', 'build'):
            m = REAL_FACE.search(str(c.get(f, '')))
            if m:
                err.append(f'{at} {f} 에 실사로 끄는 말: {m.group(0)}')
        m = DARK_LIP.search(str(c.get('face', '')))
        if m:
            err.append(f'{at} face 입술 색이 진하다: {m.group(0)}')
        if 'fully open' not in str(c.get('face', '')):
            warn.append(f'{at} face 에 눈 「fully open」 이 없다')
        f = str(c.get('face', '')).strip().lower()
        if f in faces:
            err.append(f'{at} 얼굴이 {faces[f]} 와 같다')
        faces[f] = key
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
        for f in ('intro', 'face', 'build', 'hair', 'personality', 'expression'):
            if BANNED.search(str(c.get(f, ''))):
                err.append(f'{at}.{f} 금지 낱말')
    return err, warn


def main(argv):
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
