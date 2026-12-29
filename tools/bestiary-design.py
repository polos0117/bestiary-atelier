"""신수 설계표 검사기 — python -I -X utf8 tools/bestiary-design.py check [표 경로]
나이 나누기 — python -I -X utf8 tools/bestiary-design.py ages [--dry]  (look.age — 다시 돌리면 0)
머리 · 눈 색 갈래 세기 — python -I -X utf8 tools/bestiary-design.py colors  (* 는 덜 쓴 갈래 — 새 칸 규칙)

본다: 세계 사전 여섯 · 신수마다 필수 칸 · 전승은 몸 특징 칸만, 다섯 세계는 세 표지(head · worn · weapon)만 ·
열쇠 꼴 · 근거 주소 · 얼굴 · 머리 겹침 · 금지 낱말(어린 · 알몸) · 글자 그리기 말 · 실사로 끄는 얼굴 말 · 진한 입술 ·
외형 · 실루엣 열쇠가 lib/look-bestiary.js 에 있나 · 얼굴이 고르게 갈렸나(한 세계 안 두 신수는 얼굴 다섯 칸 가운데 셋 이상 달라야) ·
세계마다 그 사람(worlds.<세계>.person — 얼굴 · 몸 · 눈색 · 입술 · 피부 · 표 · 체격 · 머리색 둘)이 있나 · 전승 밖 다섯 세계가 전승과 다른가 ·
세계마다 1안 · 2안 실루엣이 다른가 · 한 실루엣을 세 번 넘게 쓰지 않았나 ·
2안 색 구성(worlds.<세계>.colours_alt)이 1안 색 계열 안에서 주색 · 금속 · 덧색 세 칸 모두 1안과 다른가(우리 2안이 고른 그림인 세계만 비워 둔다) ·
2안 사람(worlds.<세계>.alt.person · alt.makeup — 2026-12-08 「2안 = 다른 얼굴 · 몸」 「머리색도 안마다 다르게」)이 1안과 얼굴 셋 이상 · 몸 · 눈색 갈래 · 머리 주색 갈래 · 화장이 다른가,
같은 세계 다른 신수 1안 · 2안 얼굴과 셋 이상 다른가, 머리색 짝이 겹치지 않나, 화장에 입술색이 있으면 얼굴 줄 입술색(alt.person.lip)도 있나.
「고른 그림」 은 지금 화풍 열쇠(lib/prompt-bestiary.js STYLE_KEY) 그림만 센다 — 옛 판 그림은 설계를 잠그지 않는다.
"""
import collections, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def look_vocab():
    js = "process.stdout.write(JSON.stringify(require(%s)))" % json.dumps(os.path.join(ROOT, 'lib', 'look-bestiary.js'))
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk']
TOP = ['key', 'ko', 'origin', 'region', 'mood', 'summary', 'sign', 'src', 'intro', 'look', 'hair_feature',
       'personality', 'expression', 'avoid_face', 'worlds']
ALL = ['role', 'held', 'costume', 'colours', 'scene', 'light', 'look', 'alt', 'person']
# 세계마다 조금 다른 그 사람(2026-12-06 사용자 「나이랑 머리특징(안쪽에 색처럼), 성격, 기본표정, 얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게」)
PERSON = ['face_shape', 'eyes', 'brows', 'nose', 'lips', 'body', 'eye_color', 'lip', 'skin', 'build', 'hair']
PERSON_OPT = {'mark'}
LORE = ['exposure', 'label', 'traits_label', 'traits', 'materials', 'sharp', 'top', 'constraint', 'avoid']
SIGNS = ['head', 'worn', 'weapon']
OPTIONAL = {'materials', 'frame', 'top', 'anatomy', 'hair_note', 'makeup', 'hair_care', 'skin_mark', 'aura', 'colours_alt'}   # 세계마다 조금 다른 그 사람(2026-12-06) · 2안 색 구성(2026-12-07)
REGIONS = {'east', 'west', 'south', 'mideast', 'africa', 'americas', 'oceania'}
STAGE_ALT = ('role', 'held', 'scene', 'light')   # 2안 장면 칸(2026-12-10) — alt.aura 는 장면에 맞춰 고칠 때만
# 새 칸 규칙(2026-12-10 사용자 「신수공방에도 추가 하는 신수가 있으면 조정한 내용 반영 같이 할 수 있게 해줘」) — 지금 판 · 2.5 판(DRAWN_STYLES)에 그림이 하나도 없는
# 신수 · 세계(새로 더한 신수)만 오류: 각진 · 긴 얼굴형 없음(FACE_HARD — tools/look-spread.py 와 같은 말) · 1안 · 2안 손 글은 두 손 · 2안 역할 · 손 · 장면 · 빛을 1안과 다르게 넷 다 ·
# 그림 없는 신수의 기본 표정은 과장 없이(EXAGGERATED — 2026-12-10 「각진 얼굴이나 과장된 표정」 을 고친 17종처럼 다문 입 옅은 미소 · 차분한 눈). 그린 칸은 고른 그림이 있어 알림만
FACE_HARD = ('soft_square', 'diamond', 'long')
ROUND_NO_BODY = ('voluptuous', 'soft_plush')   # 둥근 얼굴과 같이 두면 얼굴까지 살쪄 보인다(2026-12-29 — tools/look-spread.py 와 같은 말)
DRAWN_STYLES = ('bestiary_cine_gloss_r2', 'bestiary_api25')
EXAGGERATED = re.compile(r'\b(smirk\w*|grin\w*|sneer\w*|snarl\w*|glar\w*|scowl\w*|laugh\w*|fang\w*|fierce\w*|menac\w*|wicked\w*|predator\w*|mischiev\w*|sly\w*|wide smile|open[- ]mouth\w*|bared|pout\w*|raised brows?|arched brows?|cocked)\b', re.I)
HANDS = re.compile(r'\b(hands?|palms?|fingers?|fingertips|wrists?|forearms?|arms?|grip|grips|gripping|holding|holds|held)\b', re.I)
BANNED = re.compile(r'\b(girl|girls|teen|teenage|young girl|loli|child|children|kid|schoolgirl|nude|naked|nipples?|topless|bottomless)\b', re.I)
TEXTY = re.compile(r'\b(reading|spelling out|the words?|inscribed with the name)\b', re.I)
KEY = re.compile(r'^[a-z][a-z0-9_]*$')
# 실사로 끄는 얼굴 · 몸 말(2026-12-04 사용자 「너무 실사로 가면 안될거 같은데」) · 진한 입술(「진한색 입술도 피하는게」)
REAL_FACE = re.compile(r'\b(angular|sculpted|hollow(?:ed)?|high[- ]bridged?|squared jaw|strong jaw|firm jaw|sharp jawline|deep-set|classical nose|broad nose|(?<!-)toned|muscular|muscles?|sinewy|athletic|wrinkles?|pores)\b', re.I)
DARK_LIP = re.compile(r'\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b[^,;]*\blips\b|\blips\b[^,;]*\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b', re.I)

# 어두운 피부엔 도톰한 입술 · 붉은 립 없음(2026-12-07 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아 … 다른 곳도 마찬가지」) — 네 공방과 같은 규칙, 여기는 글이라 낱말로
DARK_SKIN = re.compile(r'\b(deep[- ]brown|dark[- ]brown|bronze|ebony|umber|mahogany|espresso|chocolate)\b', re.I)
DARK_NO_LIPS = ('soft_full', 'heart')
RED_LIP = re.compile(r'\b(red|crimson|scarlet|cherry|ruby|coral|vermilion|berry|wine|plum|burgundy)\b', re.I)


# 2안 색 구성(2026-12-07 사용자 「세계컷 설계 1,2 안의 색상 구성을 다르게 해줘. 삼국공방처럼」 → 「같은 계열 안에서 바꾸기」).
# 삼국 공방 palette_personal 처럼 세 칸 — 주색(main) · 금속(metal) · 덧색(accent) — 이 모두 1안과 달라야 하고, 쓰는 색은 1안 색 글(colours)의 갈래 안에서만.
# 1안 글을 쉼표 · and 로 나눠: 맨 앞 낱말이 주색, 「accent」 가 든 마디(없으면 마지막 with 마디부터 끝까지)가 덧색, 처음 나오는 금속이 금속.
COLOUR_ALT = ('main', 'rest', 'metal', 'accent', 'why')
METAL = re.compile(r'\b((?:(?:polished|burnished|antique|pale|warm|dark|metallic|iridescent|moonlit|brushed|aged|bright|old|cool|rose|sun)[\s-]+)*)'
                   r'(gold|golden|gilt|brass|silver|chrome|steel|gunmetal|iron|platinum|pewter|aluminium|aluminum|copper|bronze)\b', re.I)
METAL_FAMILY = {'gold': 'gold', 'golden': 'gold', 'gilt': 'gold', 'brass': 'gold', 'copper': 'copper', 'bronze': 'copper'}   # 나머지는 silver
HUES = {
    'white': r'white|ivory|cream|pearl|foam|bone|snow|bleached|alabaster',
    'black': r'black|graphite|charcoal|jet|ink|onyx|obsidian|raven|ebony',
    'grey': r'grey|gray|ash|slate|soot|smoke|smoky',
    'red': r'red|vermilion|crimson|scarlet|garnet|carnelian|oxblood|wine|burgundy|cinnabar|ruby|maroon|claret',
    'orange': r'orange|flame|amber|terracotta|rust|persimmon|coral|apricot|tangerine',
    'yellow': r'yellow|saffron|honey|ochre|mustard|lemon|citrine',
    'brown': r'brown|tan|khaki|beige|sand|tawny|umber|chestnut|sepia|camel|taupe',
    'green': r'green|jade|emerald|sage|spruce|moss|leaf|olive|succulent|pine|verdant|forest|malachite|celadon|mint',
    'teal': r'teal|aqua|aquamarine|turquoise|cyan|seafoam',
    'blue': r'blue|azure|sapphire|lapis|midnight|navy|cobalt|indigo|cerulean|ultramarine',
    'purple': r'violet|lilac|lavender|plum|purple|amethyst|orchid|mauve',
    'pink': r'pink|rose|magenta|blush|fuchsia|peony',
}
HUES = {k: re.compile(r'\b(' + v + r')\b', re.I) for k, v in HUES.items()}


def metals(t):
    """글 속 금속 [(낱말 그대로, 갈래)] — rose gold 는 구리 갈래"""
    out = []
    for m in METAL.finditer(str(t)):
        base = m.group(2).lower()
        fam = 'copper' if base == 'gold' and 'rose' in m.group(1).lower() else METAL_FAMILY.get(base, 'silver')
        out.append((re.sub(r'[\s-]+', ' ', m.group(0).lower()).strip(), fam))
    return out


def hues(t):
    """색 갈래 — 금속 낱말을 뺀 나머지에서. 금속은 metal:<갈래>"""
    t = str(t)
    g = {'metal:' + f for _, f in metals(t)}
    rest = METAL.sub(' ', t)
    return g | {k for k, r in HUES.items() if r.search(rest)}


def colour_terms(t):
    return [x.strip() for part in re.split(r',', str(t)) for x in re.split(r'\band\b', part) if x.strip()]


def colours_one(t):
    """1안 색 글 → 주색 · 덧색 · 금속 · 계열"""
    t = str(t).strip().rstrip('.')
    clauses = [c.strip() for c in t.split(',') if c.strip()]
    lead = re.split(r'\band\b', clauses[0])[0] if clauses else ''
    acc = [c for c in clauses if re.search(r'\baccents?\b', c)]
    wi = [i for i, c in enumerate(clauses) if re.match(r'with\b', c)]
    tail = ', '.join(clauses[wi[-1]:]) if wi else ''
    if not acc:
        acc = [tail] if tail else clauses[-1:]
    elif tail and tail not in acc:   # 「lapis-blue accents, …, with small amber sensor lights」 — 끝 with 마디의 빛도 덧색이다(2026-12-07)
        acc = [', '.join(acc + [tail])]
    ms = metals(t)
    return {'lead': hues(lead), 'accent': hues(acc[0]) if acc else set(), 'accent_text': acc[0] if acc else '',
            'metal': ms[0][0] if ms else '', 'metal_families': {f for _, f in ms}, 'family': hues(t)}


def colours_alt_errors(colours, A):
    """2안 색 구성 — 같은 계열 안에서 세 칸 모두 1안과 다르게"""
    err = []
    if not isinstance(A, dict):
        return ['colours_alt 는 {' + ' · '.join(COLOUR_ALT) + '}']
    ex = set(A) - set(COLOUR_ALT)
    if ex:
        err.append('colours_alt 모르는 칸 ' + ' · '.join(sorted(ex)))
    one = colours_one(colours)
    for f in ('main', 'rest', 'accent', 'why'):
        if not str(A.get(f, '')).strip():
            err.append(f'colours_alt.{f} 비었다')
    if err:
        return err
    main, acc, metal = str(A['main']), str(A['accent']), str(A.get('metal', '') or '')
    gm, ga = hues(main), hues(acc)
    if metals(main) or not gm:
        err.append(f'colours_alt.main 은 금속이 아닌 색 하나 — {main!r}')
    elif gm & one['lead']:
        err.append(f'colours_alt.main 이 1안 주색과 같은 갈래({" · ".join(sorted(gm & one["lead"]))}) — 주색을 바꾼다')
    if one['metal']:
        mm = metals(metal)
        if len(mm) != 1 or METAL.sub('', metal).strip():
            err.append(f'colours_alt.metal 은 금속 하나 — {metal!r}(1안 {one["metal"]})')
        elif mm[0][0] == one['metal']:
            err.append(f'colours_alt.metal 이 1안 금속({one["metal"]})과 같다')
    elif metal:
        err.append(f'colours_alt.metal — 1안에 금속이 없어 비워 둔다({metal!r})')
    if not ga:
        err.append(f'colours_alt.accent 에 색이 안 보인다 — {acc!r}')
    elif ga & one['accent']:
        err.append(f'colours_alt.accent 가 1안 덧색({one["accent_text"]})과 같은 갈래({" · ".join(sorted(ga & one["accent"]))}) — 덧색을 바꾼다')
    for t in colour_terms(A['rest']):
        if not hues(t):
            err.append(f'colours_alt.rest 「{t}」 에 색이 안 보인다')
    # 2안 안에서도 덧색은 튀어야 한다 — 주색 · 둘째 색 · 금속과 같은 갈래면 묻힌다(2026-12-07 「응 그렇게 고쳐줘」: 진홍 갑주에 짙은 빨강 센서, 흰 비단에 진주 흰 덧색 같은 것)
    same = ga & (gm | hues(A['rest']) | hues(metal))
    if ga and same:
        err.append(f'colours_alt.accent 가 2안 주색 · 둘째 색 · 금속과 같은 갈래({" · ".join(sorted(same))}) — 덧색은 2안 안에서 다른 갈래로')
    used = gm | ga | hues(A['rest']) | hues(metal)
    out = sorted(g for g in used if (g[6:] not in one['metal_families'] if g.startswith('metal:') else g not in one['family']))
    if out:
        err.append('colours_alt 가 1안 색 계열 밖이다: ' + ' · '.join(out) + f' (1안 {colours})')
    return err


def style_key():
    """지금 화풍 열쇠(lib/prompt-bestiary.js STYLE_KEY) — 2026-12-08 판을 올렸다(bestiary_cine_gloss_r2). 옛 판 그림은 설계를 잠그지 않는다"""
    m = re.search(r"var STYLE_KEY = '([a-z0-9_]+)'", open(os.path.join(ROOT, 'lib', 'prompt-bestiary.js'), encoding='utf-8').read())
    return m.group(1)


def ours2_picked():
    """data/img.json — 지금 판(style_key)에서 우리 2안이 고른 그림인 (신수, 세계). 그 2안은 바꾸지 않는다(colours_alt · alt.person 을 비워 둔다)"""
    try:
        J = json.load(open(os.path.join(ROOT, 'data', 'img.json'), encoding='utf-8'))
    except (OSError, ValueError):
        return set()
    out, sk = set(), style_key()
    for key, c in (J.get('img') or {}).items():
        for s, st in (c.get('byStyle') or {}).items():
            if s != sk:
                continue
            for w, f in (st.get('byForm') or {}).items():
                if isinstance(f, dict) and f.get('design') == 'ours2':
                    out.add((key, w))
    return out


def drawn_cells():
    """data/img.json — DRAWN_STYLES 어느 판에든 세계 그림이 있는 (신수, 세계)"""
    try:
        J = json.load(open(os.path.join(ROOT, 'data', 'img.json'), encoding='utf-8'))
    except (OSError, ValueError):
        return set()
    return {(k, w) for k, c in (J.get('img') or {}).items() for s, st in (c.get('byStyle') or {}).items() if s in DRAWN_STYLES
            for w, f in (st.get('byForm') or {}).items() if f}


# 머리 · 눈 색 고루(2026-12-12 사용자 「머리색이랑 눈색 많이 안쓴것도 좀 쓰게 바꿔줘. 지금 남은거랑 신규추가에서」) — 360 칸을 맨 끝 색 낱말로 셌을 때
# 머리 주색은 검정 20.8 · 갈색 13.9 · 흰·은 11.1 · 빨강 10.3 · 금발 9.7%, 눈은 갈색 20.8 · 초록 20.6 · 회색·은 17.2 · 파랑 16.9 · 호박·금 14.4% 에 몰렸다.
# 그래서 새 칸은 1안 · 2안 중 하나 이상이 덜 쓴 갈래(RARE_*)를 쓰고, 눈은 호박 · 금 갈래 없이(AGENTS 「노란 계열 줄인다」). 갈래는 글의 맨 끝 색 낱말로 본다(「lilac-grey」 는 회색).
# 갈래 목록은 그날 센 값으로 박아 둔다 — 다시 세려면 `bestiary-design.py colors`.
HAIR_FAMILY = {
    'black': 'black jet ink raven charcoal graphite onyx ebony',
    'brown': 'brown chestnut caramel mahogany cinnamon chocolate espresso walnut umber tawny cocoa',
    'blonde': 'blonde blond gold golden honey beige flaxen wheat champagne',
    'white': 'white silver platinum pearl ivory frost snow cream',
    'grey': 'grey gray ash slate dove smoke pewter',
    'red': 'red auburn scarlet crimson burgundy cherry copper vermilion garnet ruby wine magenta',
    'orange': 'orange coral tangerine ginger apricot rust flame amber',
    'pink': 'pink rose blush peony fuchsia',
    'purple': 'purple violet lilac lavender plum heather orchid mauve amethyst',
    'blue': 'blue navy azure cobalt sapphire indigo lapis cerulean midnight',
    'teal': 'teal aqua turquoise cyan seafoam aquamarine',
    'green': 'green mint jade sage emerald moss olive',
    'yellow': 'yellow lemon saffron',
}
EYE_FAMILY = {
    'brown': 'brown chestnut umber cocoa chocolate',
    'amber': 'amber gold golden honey hazel topaz',
    'green': 'green emerald jade sage moss olive mint',
    'blue': 'blue indigo azure cobalt sapphire navy cornflower',
    'grey': 'grey gray silver white ash slate steel pewter smoke',
    'purple': 'violet purple lilac lavender plum amethyst orchid heather mauve',
    'red': 'red garnet crimson ruby scarlet wine',
    'teal': 'aqua turquoise aquamarine teal cyan seafoam',
    'pink': 'pink rose blush peony',
    'black': 'black onyx jet',
    'orange': 'orange coral tangerine copper',
}
RARE_HAIR = {'grey', 'green', 'blue', 'orange', 'purple', 'pink', 'teal', 'yellow'}
RARE_EYE = {'purple', 'teal', 'red', 'pink', 'orange', 'black'}
NO_EYE = {'amber'}


def _family_re(F):
    m = {w: k for k, ws in F.items() for w in ws.split()}
    return m, re.compile(r'\b(' + '|'.join(sorted(m, key=len, reverse=True)) + r')\b', re.I)


HAIR_FAM, HAIR_FAM_RE = _family_re(HAIR_FAMILY)
EYE_FAM, EYE_FAM_RE = _family_re(EYE_FAMILY)


def colour_family(t, eye=False):
    """맨 끝 색 낱말의 갈래 — 모르는 말이면 None"""
    m, r = (EYE_FAM, EYE_FAM_RE) if eye else (HAIR_FAM, HAIR_FAM_RE)
    ws = r.findall(str(t or ''))
    return m[ws[-1].lower()] if ws else None


def colour_cells(D):
    """(신수, 세계, 안, 머리 주색 글, 눈색 글) — 2안은 alt.person 이 없으면 1안 값"""
    for c in D.get('creatures') or []:
        for w, x in (c.get('worlds') or {}).items():
            P1 = x.get('person') or {}
            P2 = {**P1, **((x.get('alt') or {}).get('person') or {})}
            for n, P in (('1안', P1), ('2안', P2)):
                yield c.get('key', '?'), w, n, (P.get('hair') or {}).get('main', ''), P.get('eye_color', '')


def colour_errors(D, drawn):
    err = []
    cells = {}
    for k, w, n, hm, ey in colour_cells(D):
        if (k, w) in drawn:
            continue
        hf, ef = colour_family(hm), colour_family(ey, eye=True)
        if not hf:
            err.append(f'[{k}] {w} {n} 머리 주색 「{hm}」 — 갈래를 모르는 색 낱말(HAIR_FAMILY 에 더하거나 흔한 색 말로)')
        if not ef:
            err.append(f'[{k}] {w} {n} 눈색 「{ey}」 — 갈래를 모르는 색 낱말(EYE_FAMILY 에 더하거나 흔한 색 말로)')
        if ef in NO_EYE:
            err.append(f'[{k}] {w} {n} 눈색 「{ey}」 — 새 칸 눈은 호박 · 금 · 꿀 · 개암(노란 계열) 없이(2026-12-12)')
        cells.setdefault((k, w), []).append((hf, ef))
    for (k, w), v in cells.items():
        if not any(h in RARE_HAIR for h, _ in v):
            err.append(f'[{k}] {w} 머리 주색 — 1안 · 2안 중 하나는 덜 쓴 갈래({" · ".join(sorted(RARE_HAIR))})로(2026-12-12): {[h for h, _ in v]}')
        if not any(e in RARE_EYE for _, e in v):
            err.append(f'[{k}] {w} 눈색 — 1안 · 2안 중 하나는 덜 쓴 갈래({" · ".join(sorted(RARE_EYE))})로(2026-12-12): {[e for _, e in v]}')
    return err


def colour_report(D):
    from collections import Counter
    rows = list(colour_cells(D))
    out = []
    for name, i, eye, rare in (('머리 주색', 3, False, RARE_HAIR), ('눈색', 4, True, RARE_EYE)):
        n = Counter(colour_family(r[i], eye) or '?' for r in rows)
        out.append(f'{name} ({len(rows)}칸): ' + ' · '.join(f'{k}{"*" if k in rare else ""} {v} ({v * 100 / len(rows):.1f}%)' for k, v in n.most_common()))
    out.append('* 덜 쓴 갈래(새 칸 규칙 RARE_HAIR · RARE_EYE)')
    return out


def new_cell_errors(D, drawn=None):
    """새 칸(그림 없는 신수 · 세계) 규칙 — 오류 목록(2026-12-10)"""
    drawn = drawn_cells() if drawn is None else drawn
    err = []
    for c in D.get('creatures') or []:
        key, ws = c.get('key', '?'), c.get('worlds') or {}
        if not any((key, w) in drawn for w in ws):
            m = EXAGGERATED.search(str(c.get('expression', '')))
            if m:
                err.append(f'[{key}] 기본 표정에 과장된 말({m.group(0)}) — 다문 입 옅은 미소 · 차분한 눈 쪽으로(2026-12-10)')
        if (c.get('look') or {}).get('v') != 2 and not any((key, w) in drawn for w in ws):
            err.append(f'[{key}] look.v — 새 신수는 2 (외형 글 2판, lib/look-bestiary.js BODY2 · faceKey, 2026-12-28)')
        for w, x in ws.items():
            if (key, w) in drawn:
                continue
            wat, b = f'[{key}] {w}', x.get('alt') or {}
            for n, P in (('1안', x.get('person') or {}), ('2안', b.get('person') or {})):
                if P.get('face_shape') in FACE_HARD:
                    err.append(f'{wat} {n} 얼굴형 {P["face_shape"]} — 새 칸엔 각진 · 긴 얼굴형 없이(FACE_HARD, 2026-12-10)')
                if P.get('face_shape') == 'round' and P.get('body') in ROUND_NO_BODY:
                    err.append(f'{wat} {n} 둥근 얼굴 + {P["body"]} 몸 — 얼굴까지 살쪄 보인다, 새 칸엔 둘 중 하나만(ROUND_NO_BODY, 2026-12-29)')
            for hv, hn in ((x.get('held'), 'held'), (b.get('held'), 'alt.held')):
                if not hv or len(HANDS.findall(hv)) < 2:
                    err.append(f'{wat}.{hn} — 새 칸은 두 손이 다 하는 일을 쓴다(2026-12-10): {str(hv or "")[:60]}')
            if not all(b.get(f) for f in STAGE_ALT):
                err.append(f'{wat}.alt 역할 · 손 · 장면 · 빛 — 새 칸은 2안을 1안과 다르게 넷 다 쓴다(2026-12-10)')
    return err + colour_errors(D, drawn) + thin_errors(D, drawn)


# 글 분량 · 틀 글(2026-12-18 사용자 검토 「10종 추가했는데 기존 신수추가 때 했던 검토 부탁해」 → 「응 넣어줘」) — 그날 들어온 열 종이 검사는 다 통과했는데
# 장면 · 빛 · 역할이 한 구절(옛 예순 평균 36 · 19 · 13 낱말 → 10 · 5 · 6)이고, 옷 · 재질 글이 세계마다 같은 문장에 낱말만 갈아 끼운 꼴이었다
# (열 종이 똑같이 쓰는 여섯 낱말 구절이 신수마다 39개 — 옛 예순은 많아야 5개). 아직 그림이 하나도 없는 신수에만 건다(그린 신수의 글은 바꾸지 않는다).
THIN_MIN = {'role': 7, 'held': 14, 'costume': 16, 'scene': 18, 'light': 8}   # 칸마다 낱말 수 — 옛 예순의 아래 5% 언저리
SAME_N, SAME_BY, SAME_MOST = 6, 6, 12   # 같은 세계 · 같은 칸에서 여섯 낱말 구절을 여섯 신수 넘게 같이 쓰면 틀 글 — 한 신수에 열둘까지
SAME_FIELDS = ('costume', 'materials', 'scene', 'light')


def thin_errors(D, drawn):
    err, cs = [], D.get('creatures') or []
    idx = collections.defaultdict(set)
    for c in cs:
        for w, x in (c.get('worlds') or {}).items():
            for f in SAME_FIELDS:
                for src in (x.get(f, ''), (x.get('alt') or {}).get(f, '')):
                    ws = re.findall(r"[a-z']+", str(src).lower())
                    for i in range(len(ws) - SAME_N + 1):
                        idx[(w, f, ' '.join(ws[i:i + SAME_N]))].add(c.get('key', '?'))
    same = collections.defaultdict(list)
    for (w, f, g), ks in idx.items():
        if len(ks) >= SAME_BY:
            for k in ks:
                same[k].append(f'{w}.{f} 「{g}」')
    for c in cs:
        key, ws = c.get('key', '?'), c.get('worlds') or {}
        if any((key, w) in drawn for w in ws):
            continue
        short = collections.Counter()
        for w, x in ws.items():
            b = x.get('alt') or {}
            for f, n in THIN_MIN.items():
                for slot, v in (('', x.get(f)), ('alt.', b.get(f))):
                    if v and len(str(v).split()) < n:
                        short[f] += 1
        if short:
            err.append(f'[{key}] 글이 짧다 — ' + ' · '.join(f'{f} {v}칸({THIN_MIN[f]} 낱말 아래)' for f, v in short.items())
                       + ' — 본보기(dokkaebi · kappa)처럼 무엇이 · 어디에 · 어떤 재질 · 빛인지 적는다(docs/NEW_CREATURE.md 3)')
        if len(same[key]) > SAME_MOST:
            err.append(f'[{key}] 틀 글 — 다른 신수 {SAME_BY - 1}종 넘게와 같은 구절 {len(same[key])}개(한도 {SAME_MOST}): ' + ' · '.join(same[key][:3]) + ' … — 그 신수만의 재질 · 문양 · 물건으로 다시 쓴다')
    return err


def check(D, V=None):
    V = V or look_vocab()
    err, warn = [], []
    err += new_cell_errors(D)
    W = D.get('worlds') or {}
    if sorted(W) != sorted(WORLDS):
        err.append('세계 열쇠는 정확히 ' + ' · '.join(WORLDS) + ' — 받은 것 ' + ' · '.join(sorted(W)))
    if D.get('world_order') != WORLDS:
        err.append('world_order 는 ' + ' → '.join(WORLDS))
    for k in WORLDS[1:]:
        for f in ('ko', 'label', 'materials', 'sharp', 'constraint', 'avoid_body'):
            if not (W.get(k) or {}).get(f):
                err.append(f'worlds.{k}.{f} 비었다')
    seen = set()
    faces, hairs = collections.defaultdict(dict), collections.defaultdict(dict)
    bodies = collections.defaultdict(collections.Counter)
    sil_use = collections.defaultdict(collections.Counter)
    picked2 = ours2_picked()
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
        hf = str(c.get('hair_feature', ''))
        if hf and '{main}' not in hf:
            err.append(f'{at} hair_feature 에 {{main}} 자리가 없다')
        for f in ('eye_color', 'lip', 'skin', 'mark', 'build', 'hair', 'body') + tuple(V['FACE_FIELDS']):
            if f in c:
                err.append(f'{at} {f} 는 세계마다 다르다 — worlds.<세계>.person 으로(2026-12-06)')
        lk = c.get('look') or {}
        if set(lk) - {'age', 'v', 'v1_worlds'}:
            err.append(f'{at} look 에는 age · v · v1_worlds 만 — 얼굴 · 몸은 worlds.<세계>.person')
        if lk.get('v', 2) != 2 or ('v1_worlds' in lk and ('v' not in lk or not set(lk['v1_worlds']) <= set(WORLDS))):
            err.append(f'{at} look.v 는 2 (외형 글 2판) · v1_worlds 는 옛 글로 그린 세계 목록(2026-12-28)')
        ws = c.get('worlds') or {}
        if sorted(ws) != sorted(WORLDS):
            err.append(f'{at} 세계는 여섯 모두 — 빠진 것 ' + ' · '.join(w for w in WORLDS if w not in ws))
        for w, x in ws.items():
            wat = f'{at} {w}'
            P = x.get('person') or {}
            pex = set(P) - set(PERSON) - PERSON_OPT
            if pex:
                err.append(f'{wat}.person 모르는 칸 ' + ' · '.join(sorted(pex)))
            for f in PERSON:
                if f == 'hair':
                    hh = P.get('hair') or {}
                    if not hh.get('main'):
                        err.append(f'{wat}.person.hair.main 비었다')
                    if '{accent}' in hf and not hh.get('accent'):
                        err.append(f'{wat}.person.hair.accent 비었다 — hair_feature 에 {{accent}} 자리가 있다')
                elif not P.get(f):
                    err.append(f'{wat}.person.{f} 비었다')
            for f in V['FACE_FIELDS'] + ['body']:
                table = V['BODY'] if f == 'body' else V['FACE'][f]
                if P.get(f) and P.get(f) not in table:
                    err.append(f'{wat}.person.{f} 가 낱말 표에 없다: {P.get(f)}')
            if P.get('eyes') == 'monolid' and c.get('region') != 'east':
                err.append(f'{wat}.person.eyes monolid 는 동쪽 신수만')
            for f in ('mark', 'skin', 'build', 'eye_color'):
                m = REAL_FACE.search(str(P.get(f, '')))
                if m:
                    err.append(f'{wat}.person.{f} 에 실사로 끄는 말: {m.group(0)}')
            m = DARK_LIP.search(str(P.get('lip', '')) + ' lips')
            if m:
                err.append(f'{wat}.person 입술 색이 진하다: {m.group(0)}')
            if DARK_SKIN.search(str(P.get('skin', ''))):
                if P.get('lips') in DARK_NO_LIPS:
                    err.append(f'{wat}.person 어두운 피부에 도톰한 입술({P.get("lips")}) — 보통 · 얇은 입술로')
                lipw = str(P.get('lip', '')) + ' ' + ' '.join(x for x in re.split(r'[,;]', str(x.get('makeup', ''))) if re.search(r'\blips?\b', x))
                m = RED_LIP.search(lipw)
                if m:
                    err.append(f'{wat} 어두운 피부에 붉은 입술 말({m.group(0)}) — 누드 · 로즈베이지 쪽으로')
            for f in ('mark', 'skin', 'build', 'eye_color', 'lip'):
                if BANNED.search(str(P.get(f, ''))):
                    err.append(f'{wat}.person.{f} 금지 낱말')
            for other, OP in faces[w].items():
                same = [f for f in V['FACE_FIELDS'] if P.get(f) == OP.get(f)]
                if len(same) > 2:
                    err.append(f'{wat} 얼굴이 {other} 와 너무 닮았다(같은 칸 {" · ".join(same)})')
            faces[w][key] = P
            hk = json.dumps(P.get('hair') or {}, sort_keys=True).lower()
            if hk in hairs[w]:
                err.append(f'{wat} 머리색이 {hairs[w][hk]} 와 같다')
            hairs[w][hk] = key
            bodies[w][P.get('body')] += 1
            need = ALL + (LORE if w == 'lore' else SIGNS)
            for f in need:
                if f == 'materials' and w != 'lore':
                    continue
                if not x.get(f):
                    err.append(f'{wat}.{f} 비었다')
            extra = set(x) - set(ALL) - set(LORE if w == 'lore' else SIGNS) - OPTIONAL
            if extra:
                err.append(f'{wat} 모르는 칸 ' + ' · '.join(sorted(extra)))
            if w != 'lore' and x.get('person') and (ws.get('lore') or {}).get('person'):
                LP = ws['lore']['person']
                if all(x['person'].get(f) == LP.get(f) for f in V['FACE_FIELDS'] + ['body']):
                    err.append(f'{wat}.person 얼굴 · 몸이 전승과 똑같다 — 세계마다 조금씩 다르게')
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
                if 'chest' in y:   # 가슴 재단(2026-12-09) — 낱말 표에 있고, 바꿀 「natural cleavage」 가 노출 글에 있어야
                    if y['chest'] not in V['CHEST']:
                        err.append(f'{wat}.{slot}.chest 가 낱말 표에 없다: {y["chest"]}')
                    elif y['chest'] != 'cleavage':
                        ex = (x.get('exposure') if slot == 'look' else y.get('exposure')) if w == 'lore' else (sils.get(y.get('sil')) or {}).get('exposure')
                        if 'cleavage' not in (ex or ''):
                            err.append(f'{wat}.{slot}.chest {y["chest"]} — 노출 글에 바꿀 natural cleavage 가 없다')
            a, b = x.get('look') or {}, x.get('alt') or {}
            if a.get('chest') not in (None, 'cleavage') and a.get('chest') == b.get('chest'):
                err.append(f'{wat} 1안 · 2안 가슴 재단이 같다: {a.get("chest")}')
            if a.get('sil') and a.get('sil') == b.get('sil'):
                err.append(f'{wat} 1안 · 2안 실루엣이 같다: {a.get("sil")}')
            if 'colours_alt' in x:
                for e in colours_alt_errors(x.get('colours', ''), x['colours_alt']):
                    err.append(f'{wat} {e}')
            elif (key, w) not in picked2:
                err.append(f'{wat}.colours_alt 비었다 — 2안 색 구성은 1안 계열 안에서 주색 · 금속 · 덧색을 모두 다르게(우리 2안이 고른 그림인 세계만 비운다)')
            # 2안 장면 칸(2026-12-10 사용자 「역할을 다양하게」 「자세는 고정 … 손동작만」 「빛이랑 장면을 1.2안 다르게」) — 넷을 함께 쓰고 1안과 모두 다르게.
            # 비어 있으면 1안 그대로(두 안 모두 고른 그림이 있는 세계). 손 글(held)은 두 손이 다 나오게
            st = [f for f in STAGE_ALT if b.get(f)]
            if st:
                for f in STAGE_ALT:
                    if not b.get(f):
                        err.append(f'{wat}.alt.{f} 비었다 — 2안 역할 · 손 · 장면 · 빛은 넷을 함께 쓴다')
                    elif b.get(f) == x.get(f):
                        err.append(f'{wat}.alt.{f} 가 1안과 같다')
            else:
                warn.append(f'{wat} 2안 역할 · 손 · 장면 · 빛이 1안과 같다')
            for hv, hn in ((x.get('held'), 'held'), (b.get('held'), 'alt.held')):
                if hv and len(HANDS.findall(hv)) < 2:
                    warn.append(f'{wat}.{hn} 두 손이 다 안 나온다: {hv[:60]}')
            if b.get('aura') and not x.get('aura'):
                err.append(f'{wat}.alt.aura — 1안에 기운이 없는데 2안에만')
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
        for f in ('intro', 'hair_feature', 'personality', 'expression'):
            if BANNED.search(str(c.get(f, ''))):
                err.append(f'{at}.{f} 금지 낱말')
    alt_person_errors(D, V, picked2, err)
    ncs = len(D.get('creatures') or [])
    for w, n in sil_use.items():
        cap = max(4 if w == 'lore' else 6, -(-2 * ncs // len(V['SIL'][w])))   # 2026-12-25 다섯 세계 45 갈래 · 전승 72 갈래 — 표가 늘어도 여섯 번(전승 네 번)은 그대로(이미 그린 칸을 옮기지 않게) · 2026-12-12 신수 마흔 — 한 세계 80칸이 실루엣 수 × 3 을 넘어 고르게 나눈 몫(올림)까지
        for k, v in n.items():
            if v > cap:
                err.append(f'{w} 실루엣 {k} 를 {v} 번 썼다 — {cap} 번까지(tools/look-spread.py)')
    lim = max(2, -(-len(D.get('creatures') or []) // len(V['BODY'])))   # 2026-12-11 신수 서른 — 몸 열하나라 고르게 나눠도 셋은 겹친다(신수 수 ÷ 몸 수 올림까지)
    for w, n in bodies.items():
        for k, v in n.items():
            if v > lim:
                warn.append(f'{w} 몸 {k} 를 {v} 신수가 쓴다')
    return err, warn


# 우리 2안은 다른 사람(2026-12-08 사용자 「신수공방 케릭터 설계 우리쪽 1,2안, gpt 1,2 안 해서 총 6장 만드는데 케릭터 차이가 많이 안보여」
# → 「2안 = 다른 얼굴 · 몸」 · 「머리색도 안마다 다르게」). worlds.<세계>.alt.person 이 1안 person 위에 덮이고(lib/prompt-bestiary.js personOf), alt.makeup 이 화장.
# 얼굴 다섯 칸 가운데 셋 이상 · 몸 · 눈색 갈래 · 머리색 갈래가 1안과 다르고, 그 세계 다른 신수의 1안 · 2안과 얼굴 셋 넘게 같지 않고 머리색 둘이 똑같지 않다.
ALT_PERSON = ['face_shape', 'eyes', 'brows', 'nose', 'lips', 'body', 'eye_color', 'hair']
ALT_PERSON_OPT = {'lip', 'mark'}


def alt_person_errors(D, V, picked2, err):
    F = V['FACE_FIELDS']
    faces = collections.defaultdict(list)   # 세계 → [(신수, 안, 얼굴)]
    hairs = collections.defaultdict(list)
    for c in D.get('creatures') or []:
        for w, x in (c.get('worlds') or {}).items():
            P = x.get('person') or {}
            faces[w].append((c['key'], '1안', P))
            hairs[w].append((c['key'], '1안', json.dumps(P.get('hair') or {}, sort_keys=True).lower()))
    for c in D.get('creatures') or []:
        key, hf = c['key'], str(c.get('hair_feature', ''))
        for w, x in (c.get('worlds') or {}).items():
            wat = f'[{key}] {w}.alt'
            b, P = x.get('alt') or {}, x.get('person') or {}
            A = b.get('person')
            if A is None:
                if (key, w) not in picked2:
                    err.append(f'{wat}.person 비었다 — 우리 2안은 다른 사람(얼굴 · 몸 · 눈색 · 머리색, 2026-12-08)')
                continue
            # 2안이 고른 그림이어도 alt.person 이 있으면 그 사람으로 그린 것이다 — 지금 판(2026-12-08)은 alt.person 과 함께 열렸다.
            # 옛 규칙(「고른 2안은 alt.person 을 비운다」)은 판을 올리기 전 그림 몫이라 2026-12-10 뺐다. 고른 안을 안 바꾸는 것은 고치는 쪽이 지킨다
            ex = set(A) - set(ALT_PERSON) - ALT_PERSON_OPT
            if ex:
                err.append(f'{wat}.person 모르는 칸 ' + ' · '.join(sorted(ex)))
            for f in ALT_PERSON:
                if f == 'hair':
                    hh = A.get('hair') or {}
                    if not hh.get('main'):
                        err.append(f'{wat}.person.hair.main 비었다')
                    if '{accent}' in hf and not hh.get('accent'):
                        err.append(f'{wat}.person.hair.accent 비었다')
                elif not A.get(f):
                    err.append(f'{wat}.person.{f} 비었다')
            for f in F + ['body']:
                table = V['BODY'] if f == 'body' else V['FACE'][f]
                if A.get(f) and A.get(f) not in table:
                    err.append(f'{wat}.person.{f} 가 낱말 표에 없다: {A.get(f)}')
            diff = [f for f in F if A.get(f) and A.get(f) != P.get(f)]
            if len(diff) < 3:
                err.append(f'{wat}.person 얼굴이 1안과 {5 - len(diff)} 칸 같다 — 셋 이상 다르게')
            if A.get('body') and A.get('body') == P.get('body'):
                err.append(f'{wat}.person.body 가 1안과 같다')
            if A.get('eye_color') and hues(A['eye_color']) == hues(P.get('eye_color', '')):
                err.append(f'{wat}.person.eye_color 가 1안 눈색과 같은 갈래({A["eye_color"]} · {P.get("eye_color")})')
            hm = (A.get('hair') or {}).get('main', '')
            if hm and (not hues(hm) or hues(hm) == hues((P.get('hair') or {}).get('main', ''))):
                err.append(f'{wat}.person.hair.main 이 1안 머리색과 같은 갈래({hm} · {(P.get("hair") or {}).get("main")})')
            if A.get('eyes') == 'monolid' and c.get('region') != 'east':
                err.append(f'{wat}.person.eyes monolid 는 동쪽 신수만')
            skin, lip = P.get('skin', ''), A.get('lip', P.get('lip', ''))
            m = DARK_LIP.search(str(lip) + ' lips')
            if m:
                err.append(f'{wat}.person 입술 색이 진하다: {m.group(0)}')
            if DARK_SKIN.search(str(skin)):
                if A.get('lips') in DARK_NO_LIPS:
                    err.append(f'{wat}.person 어두운 피부에 도톰한 입술({A.get("lips")}) — 보통 · 얇은 입술로')
                lipw = str(lip) + ' ' + ' '.join(y for y in re.split(r'[,;]', str(b.get('makeup', ''))) if re.search(r'\blips?\b', y))
                m = RED_LIP.search(lipw)
                if m:
                    err.append(f'{wat} 어두운 피부에 붉은 입술 말({m.group(0)})')
            for f in ('eye_color', 'lip', 'mark'):
                t = str(A.get(f, ''))
                if REAL_FACE.search(t) or BANNED.search(t):
                    err.append(f'{wat}.person.{f} 에 막힌 말: {t}')
            if not b.get('makeup'):
                err.append(f'{wat}.makeup 비었다 — 2안 화장')
            elif b.get('makeup') == x.get('makeup'):
                err.append(f'{wat}.makeup 이 1안 화장과 같다')
            elif BANNED.search(str(b['makeup'])):
                err.append(f'{wat}.makeup 금지 낱말')
            elif re.search(r'\blips?\b|\bgloss\b', str(b['makeup'])) and not A.get('lip'):
                err.append(f'{wat}.person.lip 비었다 — 2안 화장에 입술색이 있으면 얼굴 줄 입술색도 같이(1안 입술색과 엇갈리지 않게)')
            for other, slot, OP in faces[w]:
                if other == key:
                    continue
                same = [f for f in F if A.get(f) == OP.get(f)]
                if len(same) > 2:
                    err.append(f'{wat} 얼굴이 {other} {slot} 와 너무 닮았다(같은 칸 {" · ".join(same)})')
            hk = json.dumps(A.get('hair') or {}, sort_keys=True).lower()
            for other, slot, ok in hairs[w]:
                if ok == hk and other != key:
                    err.append(f'{wat} 머리색이 {other} {slot} 와 같다')
            faces[w].append((key, '2안', A))
            hairs[w].append((key, '2안', hk))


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
    if len(argv) >= 2 and argv[1] == 'colors':
        D = json.load(open(argv[2] if len(argv) > 2 else 'data/bestiary-design.json', encoding='utf-8'))
        print('\n'.join(colour_report(D)))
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
