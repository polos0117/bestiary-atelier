"""외형 · 실루엣 나누기 — 열 신수에 얼굴 · 몸 · 세계별 실루엣 · 머리 모양 · 앞머리를 고르게(2026-12-04 사용자 「실루엣이랑 외형 고르게 먼저 만들어줘」).

    python3 -I -X utf8 tools/look-spread.py           비어 있는 칸만 채운다(이미 적힌 값은 건드리지 않는다)
    python3 -I -X utf8 tools/look-spread.py --check   쓰지 않고 몇 번씩 쓰였는지만 본다
    python3 -I -X utf8 tools/look-spread.py --chest [--dry]      가슴 재단(look.chest · alt.chest — cleavage · underboob · sideboob)을 빈 안에 — 고른 그림이 있는 안은 비워 둔다
    python3 -I -X utf8 tools/look-spread.py --respread [--dry]   실루엣만 다시 나눈다 — 고른 그림이 있는 안(data/img.json design ours1 · ours2)은 그대로,
                                                    나머지는 한 세계에서 한 번씩 쓰이도록(이미 홀로 쓰는 값은 둔다). 전승은 옷 글에 맞춘 LORE_V1 · LORE_V2 로

낱말은 lib/look-bestiary.js 한 곳. 나누는 법:
- 얼굴 다섯 칸(face_shape · eyes · brows · nose · lips) · 몸(body)은 세계마다(worlds.<세계>.person — 2026-12-06 사용자 「나이랑 머리특징,
  성격, 기본표정, 얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게」). 전승이 바탕(전설 · 설계가 정한 값은 PINS),
  다른 다섯 세계는 전승에서 얼굴 두 칸만 바꾼다(세계 차례로 돌려 다섯 칸이 두 번씩) — 그 신수가 덜 쓴 값 · 그 세계에서 덜 쓴 값, 같은 세계의
  다른 신수와 얼굴 다섯 칸 가운데 셋 이상 같지 않게. 몸은 세계마다 그 신수가 아직 안 쓴 갈래 · 그 세계에서 덜 쓴 것.
- 실루엣은 세계마다 1안(worlds.<세계>.look.sil) · 2안(worlds.<세계>.alt.sil) — 그 세계에서 가장 적게 쓰인 것 가운데
  신수 결(설계표 mood)과 태그가 많이 겹치는 것, 같은 신수의 1안 · 2안은 다르게. 전승 1안은 이미 쓴 옷에 맞춰 LORE_V1 로 박는다.
- 머리 모양 · 앞머리도 세계마다 1안 · 2안 — 그 세계에서 적게, 그 신수가 다른 세계에서 덜 쓴 것. 긴 머리만 되는 신수는 LONG, 전승엔 요즘 머리(lore: false)를 안 준다.
"""
import collections, hashlib, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESIGN = os.path.join(ROOT, 'data', 'bestiary-design.json')

# 전설 · 설계가 정한 값 — 구미호는 여우 눈, 서큐버스는 처진 눈(지금 얼굴), 키 · 다리가 전설인 신수의 몸
PINS = {
    'gumiho': {'eyes': 'fox'},
    'unicorn': {'body': 'long_legged'},
    'qinglong': {'body': 'statuesque', 'eyes': 'monolid'},
    'wendigo': {'body': 'willowy'},
    'sphinx': {'eyes': 'almond'},
    'succubus': {'eyes': 'droopy'},
    'yakshini': {'body': 'hourglass'},
    'balam': {'eyes': 'cat'},
    'anansi': {'lips': 'soft_medium'},   # 2026-12-08 사용자 「흑인이라도 예쁜 흑인」 — 작은 활 입술 대신 보통 입술
    'baekho': {'eyes': 'cat'},
}
# 갈기 · 긴 머리가 전설인 신수 — 짧은 머리(len short)는 주지 않는다
LONG = {'unicorn', 'qinglong', 'sphinx', 'wendigo', 'yakshini', 'huldra', 'rusalka', 'yukionna', 'peri', 'shojo', 'jigwi', 'shangui', 'cerberus', 'fuguruma', 'echo', 'ameonna'}   # 2026-12-11 유키온나(긴 흑발 설녀) · 페리(세밀화의 긴 머리) · 2026-12-21 쇼조(붉은 긴 머리)
# 전승 1안 — 이미 쓴 옷(worlds.lore.costume)의 꼴. 2026-12-07 실루엣 표를 늘리며 옷 글에 더 맞는 새 꼴로: 청룡 당 유군(가슴 위 높은 허리) → high_waist,
# 텐구 짧은 하카마 → pleated_divided(옷 글은 그대로)
LORE_V1 = {'ameonna': 'veil_hat_travel', 'hanbal': 'dudou_gauze', 'seonyeo': 'double_skirt', 'unsa': 'wide_dopo', 'aziza': 'boubou', 'echo': 'one_shoulder_chiton', 'wisp': 'laced_kirtle', 'gnome': 'bib_breeches', 'sylph': 'belted_plaid', 'undine': 'laced_kirtle', 'golem': 'slashed_sleeves', 'carbuncle': 'pinned_wrap_dress', 'cerberus': 'one_shoulder_chiton', 'karakasa': 'cord_tied_robe', 'fuguruma': 'stacked_hems', 'pulao': 'sea_hem_robe', 'mengpo': 'double_skirt', 'shangui': 'leaf_drape', 'jigwi': 'belted_tunic_pleats', 'jacheong': 'wide_dopo', 'makara': 'sari_drape', 'adze': 'boubou', 'minotaur': 'tiered_skirts', 'amabie': 'karaori_hakama', 'ungaikyo': 'karaori_hakama', 'hundun': 'dudou_gauze', 'moye': 'waist_tied_robe', 'zhulong': 'cloud_collar_skirt', 'manpa': 'belted_tunic_pleats', 'jangsan': 'fur_vest_skirt', 'girtablilu': 'spiral_shawl', 'ratatoskr': 'peplos', 'kraken': 'cape_gown', 'enenra': 'waist_tied_robe', 'momiji': 'karaori_hakama', 'zhiyong': 'long_open_coat', 'tieshan': 'cloud_collar_skirt', 'hudie': 'round_collar_robe', 'gangcheori': 'fur_vest_skirt', 'cheonma': 'belted_tunic_pleats', 'gumiho': 'long_wrap', 'unicorn': 'fitted_gown', 'medusa': 'draped', 'siren': 'two_piece', 'qinglong': 'high_waist',
           'phoenix': 'column', 'sphinx': 'two_piece', 'tengu': 'pleated_divided', 'wendigo': 'hunter', 'succubus': 'fitted_gown',
           'jinn': 'tunic_trousers', 'yakshini': 'two_piece', 'naga': 'long_wrap', 'asena': 'kaftan', 'huldra': 'tiered_skirts', 'rusalka': 'long_wrap', 'fae': 'cape_gown', 'balam': 'short_tunic', 'anansi': 'high_waist', 'baekho': 'period_armour',
           'haetae': 'high_waist', 'qilin': 'layered_robe', 'hyeonmu': 'period_armour', 'jujak': 'tunic_trousers', 'bulgasari': 'pleated_divided',
           'yukionna': 'veil_mantle', 'valkyrie': 'hunter', 'peri': 'tunic_trousers', 'gargoyle': 'sideless_surcoat', 'vampire': 'fitted_gown',
           'nekomata': 'trailing_train', 'baku': 'trailing_train', 'baishe': 'long_vest', 'kalavinka': 'diagonal_mantle', 'selkie': 'hooded_cape', 'banshee': 'hooded_cape', 'melusine': 'trailing_train', 'griffin': 'diagonal_mantle', 'thunderbird': 'hooded_cape', 'rougarou': 'tiered_skirts',
           'dokkaebi': 'poncho_skirt', 'moon_rabbit': 'halter_gown', 'tanuki': 'hitched_robe', 'yali': 'sari_drape', 'lamassu': 'spiral_shawl', 'ninki_nanka': 'boubou', 'encantado': 'smock_dress', 'salamander': 'slashed_sleeves', 'pegasus': 'peplos', 'kelpie': 'belted_plaid',
           'samjoko': 'belted_po', 'bulgae': 'jacket_trousers', 'ureong': 'jacket_full_skirt', 'liyu': 'wound_robe', 'baize': 'belted_po', 'nian': 'jacket_full_skirt', 'kappa': 'open_coat_shorts', 'tsuru': 'kosode_obi', 'kamaitachi': 'open_coat_shorts', 'snow_lion': 'off_sleeve_robe',   # 2026-12-16 신수 예순
           'yeongno': 'jacket_trousers', 'shen': 'layered_robe', 'taotie': 'wound_robe', 'kodama': 'hitched_robe', 'eoduksini': 'belted_po', 'biwa': 'kosode_obi', 'kui': 'vest_trousers', 'jangseung': 'padded_coat', 'jinchan': 'long_vest', 'nurikabe': 'padded_coat',   # 2026-12-18 신수 일흔
           'ungnyeo': 'poncho_skirt', 'yagwanggwi': 'hooded_cape', 'baengnok': 'wound_robe', 'kijimuna': 'two_piece', 'jiaoren': 'pleated_wrap', 'huayao': 'trailing_train', 'feitian': 'diagonal_mantle', 'shojo': 'off_sleeve_robe', 'nue': 'veil_mantle', 'thriae': 'peplos'   # 2026-12-21 신수 여든
           }   # 2026-12-12 새 신수 열 — 세계 80칸, 꼴을 27~29 갈래로 늘려 실루엣마다 세 번까지(검사기). 2026-12-13 또 열 — 100칸, 34~37 갈래
# 전승 2안 — 그 땅 옷으로 어색한 것만 손으로(텐구 기둥 드레스 → 겹옷, 스핑크스 겹옷 → 이집트 시스 드레스, 세이렌 겹옷 → 띠 두른 겉옷).
# 2026-12-07 — 전승 2안 옷 글(alt.costume)은 손으로 쓴 그 땅 옷이라 실루엣을 옷 글에 맞춰 모두 박는다(유니콘 옆 트인 서코트 → sideless_surcoat, 봉황 주름 감싼 옷 → pleated_wrap)
LORE_V2 = {'ameonna': 'cord_tied_robe', 'hanbal': 'one_shoulder_wrap', 'seonyeo': 'field_breeches', 'unsa': 'fur_vest_skirt', 'aziza': 'one_shoulder_wrap', 'echo': 'himation_wrap', 'wisp': 'belted_plaid', 'gnome': 'laced_kirtle', 'sylph': 'sideless_surcoat', 'undine': 'slashed_sleeves', 'golem': 'laced_kirtle', 'carbuncle': 'ruffle_blouse_skirts', 'cerberus': 'himation_wrap', 'karakasa': 'bib_breeches', 'fuguruma': 'veil_hat_travel', 'pulao': 'long_open_coat', 'mengpo': 'half_sleeve_jacket', 'shangui': 'pouch_sleeve_robe', 'jigwi': 'one_shoulder_wrap', 'jacheong': 'field_breeches', 'makara': 'fitted_gown', 'adze': 'column', 'minotaur': 'peplos', 'amabie': 'waist_tied_robe', 'ungaikyo': 'waist_tied_robe', 'hundun': 'jacket_wrap_skirt', 'moye': 'belted_tunic_pleats', 'zhulong': 'dudou_gauze', 'manpa': 'round_collar_robe', 'jangsan': 'fur_parka', 'girtablilu': 'cuirass_strips', 'ratatoskr': 'hunter', 'kraken': 'slashed_sleeves', 'enenra': 'jacket_wrap_skirt', 'momiji': 'off_sleeve_robe', 'zhiyong': 'cloud_collar_skirt', 'tieshan': 'dudou_gauze', 'hudie': 'long_open_coat', 'gangcheori': 'jacket_wrap_skirt', 'cheonma': 'round_collar_robe', 'gumiho': 'short_tunic', 'unicorn': 'sideless_surcoat', 'medusa': 'hunter', 'siren': 'sash_robe', 'qinglong': 'cape_gown',
           'phoenix': 'pleated_wrap', 'sphinx': 'column', 'tengu': 'layered_robe', 'wendigo': 'cape_gown', 'succubus': 'sash_robe',
           'jinn': 'kaftan', 'yakshini': 'draped', 'naga': 'pleated_wrap', 'asena': 'period_armour', 'huldra': 'veil_mantle', 'rusalka': 'draped', 'fae': 'veil_mantle', 'balam': 'column', 'anansi': 'short_tunic', 'baekho': 'sash_robe',
           'haetae': 'layered_robe', 'qilin': 'pleated_wrap', 'hyeonmu': 'fur_parka', 'jujak': 'pleated_divided', 'bulgasari': 'work_apron',
           'yukionna': 'fur_parka', 'valkyrie': 'fur_parka', 'peri': 'kaftan', 'gargoyle': 'tiered_skirts', 'vampire': 'sideless_surcoat',
           'nekomata': 'vest_trousers', 'baku': 'hitched_robe', 'baishe': 'vest_trousers', 'kalavinka': 'long_vest', 'selkie': 'work_apron', 'banshee': 'diagonal_mantle', 'melusine': 'halter_gown', 'griffin': 'cuirass_strips', 'thunderbird': 'vest_trousers', 'rougarou': 'work_apron',
           'dokkaebi': 'long_vest', 'moon_rabbit': 'hitched_robe', 'tanuki': 'poncho_skirt', 'yali': 'cuirass_strips', 'lamassu': 'halter_gown', 'ninki_nanka': 'spiral_shawl', 'encantado': 'poncho_skirt', 'salamander': 'smock_dress', 'pegasus': 'cuirass_strips', 'kelpie': 'smock_dress',
           'samjoko': 'jacket_trousers', 'bulgae': 'padded_coat', 'ureong': 'great_sleeve_robe', 'liyu': 'jacket_full_skirt', 'baize': 'wound_robe', 'nian': 'great_sleeve_robe', 'kappa': 'kosode_obi', 'tsuru': 'great_sleeve_robe', 'kamaitachi': 'kosode_obi', 'snow_lion': 'belted_po',   # 2026-12-16 신수 예순
           'yeongno': 'work_apron', 'shen': 'jacket_full_skirt', 'taotie': 'period_armour', 'kodama': 'open_coat_shorts', 'eoduksini': 'long_wrap', 'biwa': 'off_sleeve_robe', 'kui': 'tunic_trousers', 'jangseung': 'jacket_trousers', 'jinchan': 'sash_robe', 'nurikabe': 'open_coat_shorts',   # 2026-12-18 신수 일흔
           'ungnyeo': 'great_sleeve_robe', 'yagwanggwi': 'jacket_wrap_skirt', 'baengnok': 'smock_dress', 'kijimuna': 'short_tunic', 'jiaoren': 'halter_gown', 'huayao': 'kaftan', 'feitian': 'high_waist', 'shojo': 'pleated_divided', 'nue': 'padded_coat', 'thriae': 'draped'   # 2026-12-21 신수 여든
           }
# 어두운 피부엔 도톰한 입술 없음(2026-12-07 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아」) — 검사기(tools/bestiary-design.py DARK_SKIN · DARK_NO_LIPS)와 같은 말
DARK_SKIN = re.compile(r'\b(deep[- ]brown|dark[- ]brown|bronze|ebony|umber|mahogany|espresso|chocolate)\b', re.I)
DARK_NO_LIPS = ('soft_full', 'heart')
# 각진 · 긴 얼굴형은 새 칸에 주지 않는다(2026-12-10 사용자 「얼굴이 제일 크던데 난. 우리쪽 설계에 각진 얼굴이나 과장된 표정등이 나오던데」 — 그때 고른 그림 없는 칸을
# 둥근 · 타원 · 하트 · 작은 · V 라인으로 바꿨고, 새 신수를 더할 때도 같게 「신수공방에도 추가 하는 신수가 있으면 조정한 내용 반영 같이 할 수 있게 해줘」). 검사기 tools/bestiary-design.py FACE_HARD 와 같은 말
FACE_HARD = ('soft_square', 'diamond', 'long')


# 한 나라 옷 꼴 실루엣은 그 나라 신수만(2026-12-07 신수 스물 — 슬라브 루살카 · 고구려 백호에 기모노 갑옷, 크메르 나가 · 튀르크 아세나에 치파오가 나왔다)
NATION_SIL = {'qipao': {'Chinese'}, 'kimono_armour': {'Japanese'},
              'cheollik_armour': {'Korean'}, 'neo_jeogori': {'Korean'}, 'ribbon_wrap_skirt': {'Korean'}, 'xia_robe': {'Chinese'}}   # 2026-12-25 다섯 세계 45 갈래


def sil_ok(c, k):
    return k not in NATION_SIL or c.get('people') in NATION_SIL[k]


def lips_ok(f, v, skin):
    return not (f == 'lips' and v in DARK_NO_LIPS and DARK_SKIN.search(str(skin or '')))


def vocab():
    js = "process.stdout.write(JSON.stringify(require(%s)))" % json.dumps(os.path.join(ROOT, 'lib', 'look-bestiary.js'))
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


def h(*k):
    return int(hashlib.sha1('|'.join(k).encode()).hexdigest()[:8], 16)


def pick(cands, key, *scores):
    """scores: 값 → 작을수록 좋은 수. 마지막은 해시"""
    return min(cands, key=lambda v: tuple(s(v) for s in scores) + (h(key, v),))


def alt_face(c, w):
    """그 신수 · 그 세계 2안 얼굴 — 다 채워졌을 때만(비었으면 None)"""
    A = (c['worlds'][w].get('alt') or {}).get('person') or {}
    return A if all(A.get(f) for f in ('face_shape', 'eyes', 'brows', 'nose', 'lips')) else None


def spread(D, V):
    cs = D['creatures']
    order = sorted(cs, key=lambda c: h(c['key']))
    # 얼굴 · 몸 — 전승(바탕)은 PINS → 덜 쓴 값, 다른 세계는 전승에서 두 칸만(person)
    F = V['FACE_FIELDS']
    lore = lambda c: c['worlds']['lore'].setdefault('person', {})
    for f in F + ['body']:
        vals = list(V['BODY'] if f == 'body' else V['FACE'][f])
        used = collections.Counter(lore(c).get(f) for c in cs)
        for c in cs:
            p = PINS.get(c['key'], {}).get(f)
            if p and not lore(c).get(f):
                lore(c)[f] = p
                used[p] += 1
        for c in order:
            if not lore(c).get(f):
                def clash(v, c=c, f=f):   # 전승에서도 다른 신수와 세 칸 넘게 같지 않게(2026-12-07 신수 스물 — 검사기와 같은 선)
                    if f == 'body':
                        return 0
                    trial = dict((g, lore(c).get(g)) for g in F)
                    trial[f] = v
                    return max([sum(trial[g] is not None and trial[g] == (OP or {}).get(g) for g in F) for o in cs if o is not c
                                for OP in (lore(o), alt_face(o, 'lore'))] + [0]) > 2   # 2026-12-11 다른 신수의 2안 얼굴도(검사기와 같게)
                cand = [v for v in vals if lips_ok(f, v, lore(c).get('skin')) and not (v == 'monolid' and c.get('region') != 'east') and v not in FACE_HARD]   # 홑꺼풀은 동아시아 신수만
                lore(c)[f] = pick(cand, c['key'] + f, clash, lambda v: used[v])
                used[lore(c)[f]] += 1
    others = [w for w in D['world_order'] if w != 'lore']
    for i, w in enumerate(others):
        change = {F[i % len(F)], F[(i + 1) % len(F)]}
        wused = {f: collections.Counter(c['worlds'][w].get('person', {}).get(f) for c in cs) for f in F + ['body']}
        for c in order:
            base, per = lore(c), c['worlds'][w].setdefault('person', {})
            mine = {f: collections.Counter(c['worlds'][x].get('person', {}).get(f) for x in D['world_order']) for f in F + ['body']}
            filled = set()
            for f in F:
                if per.get(f):
                    continue
                filled.add(f)
                if f not in change:
                    per[f] = base[f]
                    continue
                def clash(v, f=f):
                    trial = dict((g, per.get(g) or base[g]) for g in F)
                    trial[f] = v
                    return max([sum(trial[g] == (OP or {}).get(g) for g in F) for o in cs if o is not c
                                for OP in (o['worlds'][w].get('person'), alt_face(o, w))] + [0]) > 2   # 2026-12-11 다른 신수의 2안 얼굴도
                cand = [v for v in V['FACE'][f] if v != base[f] and not (v == 'monolid' and c.get('region') != 'east') and v not in FACE_HARD   # 홑꺼풀은 동아시아 신수만(얼굴 계통 people)
                        and lips_ok(f, v, per.get('skin') or base.get('skin'))]   # 어두운 피부엔 soft_full · heart 없음
                per[f] = pick(cand, c['key'] + w + f, clash, lambda v: mine[f][v], lambda v: wused[f][v])
                wused[f][per[f]] += 1
            # 2026-12-11 새 신수 열 — 두 칸을 바꿔도 다른 신수(1안 · 2안)와 세 칸 넘게 같으면, 이번에 채운 남은 칸 하나를 더 바꾼다(spread_alt 와 같은 길)
            def worst(c=c, per=per, w=w):   # 세 칸 넘게 같은 짝마다 넘친 칸 수의 합(0 이면 겹침 없음)
                return sum(max(0, sum(per.get(g) == (OP or {}).get(g) for g in F) - 2) for o in cs if o is not c
                           for OP in (o['worlds'][w].get('person'), alt_face(o, w)))
            if filled and worst() > 0:
                for f in sorted(filled - change, key=lambda f: h(c['key'], w, 'more', f)) + sorted(filled & change, key=lambda f: h(c['key'], w, 'more', f)):
                    old, before = per[f], worst()
                    cand = [v for v in V['FACE'][f] if v != base[f] and not (v == 'monolid' and c.get('region') != 'east') and v not in FACE_HARD
                            and lips_ok(f, v, per.get('skin') or base.get('skin'))]
                    per[f] = pick(cand, c['key'] + w + 'more' + f, lambda v, f=f: (per.__setitem__(f, v), worst())[1], lambda v: wused[f][v])
                    if worst() < before:
                        wused[f][per[f]] += 1
                    else:
                        per[f] = old
                    if worst() == 0:
                        break
            if not per.get('body'):
                cand = [v for v in V['BODY'] if v != base['body']]
                per['body'] = pick(cand, c['key'] + w + 'body', lambda v: mine['body'][v], lambda v: wused['body'][v])
                wused['body'][per['body']] += 1
    # 세계 — 실루엣 · 머리 · 앞머리, 1안(look) 다음 2안(alt)
    hair_by_c = {c['key']: collections.Counter() for c in cs}
    bang_by_c = {c['key']: collections.Counter() for c in cs}
    for c in cs:
        for w in D['world_order']:
            for slot in ('look', 'alt'):
                x = c['worlds'][w].get(slot) or {}
                if x.get('hair'):
                    hair_by_c[c['key']][x['hair']] += 1
                if x.get('bangs'):
                    bang_by_c[c['key']][x['bangs']] += 1
    for w in D['world_order']:
        sils = V['SIL'][w]
        used = collections.Counter()
        hused, bused = collections.Counter(), collections.Counter()
        for c in cs:
            for slot in ('look', 'alt'):
                x = c['worlds'][w].get(slot) or {}
                used[x.get('sil')] += 1
                hused[x.get('hair')] += 1
                bused[x.get('bangs')] += 1
        for slot in ('look', 'alt'):
            for c in order:
                W = c['worlds'][w]
                x = W.setdefault(slot, {})
                other = W.get('alt' if slot == 'look' else 'look') or {}
                mood = set(c.get('mood') or [])
                if not x.get('sil'):
                    if w == 'lore' and slot == 'look':
                        x['sil'] = LORE_V1[c['key']]
                    elif w == 'lore' and c['key'] in LORE_V2:
                        x['sil'] = LORE_V2[c['key']]
                    else:
                        cand = [k for k in sils if k != other.get('sil') and sil_ok(c, k)]
                        x['sil'] = pick(cand, c['key'] + w + slot, lambda v: used[v], lambda v: -len(mood & set(sils[v]['tags'])))
                    used[x['sil']] += 1
                if not x.get('hair'):
                    cand = [k for k, v in V['HAIR'].items() if k != other.get('hair') and not (c['key'] in LONG and v['len'] == 'short')
                            and not (w == 'lore' and v.get('lore') is False)]
                    x['hair'] = pick(cand, c['key'] + w + slot + 'h', lambda v: hused[v], lambda v: hair_by_c[c['key']][v])
                    hused[x['hair']] += 1
                    hair_by_c[c['key']][x['hair']] += 1
                if not x.get('bangs'):
                    cand = [k for k in V['BANGS'] if k != other.get('bangs')]
                    x['bangs'] = pick(cand, c['key'] + w + slot + 'b', lambda v: bused[v], lambda v: bang_by_c[c['key']][v])
                    bused[x['bangs']] += 1
                    bang_by_c[c['key']][x['bangs']] += 1


def picked():
    """data/img.json — 고른 그림이 있는 우리 안 {(신수, 세계, 'look'|'alt')} — 그 실루엣은 바꾸지 않는다(그림과 설계가 어긋난다)"""
    try:
        J = json.load(open(os.path.join(ROOT, 'data', 'img.json'), encoding='utf-8'))
    except (OSError, ValueError):
        return set()
    out = set()
    sk = re.search(r"var STYLE_KEY = '([a-z0-9_]+)'", open(os.path.join(ROOT, 'lib', 'prompt-bestiary.js'), encoding='utf-8').read()).group(1)
    for key, c in (J.get('img') or {}).items():
        for s, st in (c.get('byStyle') or {}).items():
            if s != sk:   # 지금 판 그림만 잠근다(2026-12-08 판을 올렸다 — 옛 판 그림은 옛 열쇠에 그대로)
                continue
            for w, f in (st.get('byForm') or {}).items():
                d = isinstance(f, dict) and f.get('design')
                if d in ('ours1', 'ours2'):
                    out.add((key, w, 'look' if d == 'ours1' else 'alt'))
    return out


def respread(D, V):
    """실루엣 다시 나누기(2026-12-07 사용자 「신수쪽은 설계를 따로하는데 그 기준값을 두고 분배하는거 아니야? 그 기준값이 부족하지않아?」 — 표를 늘린 뒤).
    고른 그림이 있는 안은 그대로, 전승은 LORE_V1 · LORE_V2(옷 글에 맞춘 꼴), 나머지는 ① 그 세계에서 아직 아무도 안 쓴 지금 값이면 두고
    ② 아니면 가장 적게 쓰인 것 가운데 신수 결(mood)과 태그가 많이 겹치는 것. 같은 신수의 1안 · 2안은 다르게. 바뀐 칸 [(신수, 세계, 안, 옛, 새)]"""
    cs = D['creatures']
    order = sorted(cs, key=lambda c: h(c['key']))
    keep = picked()
    changed, skipped = [], []
    for w in D['world_order']:
        sils = V['SIL'][w]
        used = collections.Counter()
        free = []
        for c in cs:
            for slot in ('look', 'alt'):
                x = c['worlds'][w][slot]
                if (c['key'], w, slot) in keep:
                    used[x['sil']] += 1
                    skipped.append((c['key'], w, slot, x['sil']))
                elif w == 'lore':
                    new = (LORE_V1 if slot == 'look' else LORE_V2)[c['key']]
                    if new != x['sil']:
                        changed.append((c['key'], w, slot, x['sil'], new))
                        x['sil'] = new
                    used[new] += 1
                else:
                    free.append((c, slot))
        free.sort(key=lambda t: (h(t[0]['key'] + w + t[1])))
        later = []
        for c, slot in free:   # ① 홀로 쓰는 지금 값은 둔다
            x, other = c['worlds'][w][slot], c['worlds'][w]['alt' if slot == 'look' else 'look']
            if x['sil'] in sils and used[x['sil']] == 0 and x['sil'] != other['sil']:
                used[x['sil']] += 1
            else:
                later.append((c, slot))
        # ② 남은 칸 — 덜 쓴 것부터 짝짓고, 그 뒤 고쳐 끼운다: 더 적게 쓰인 값으로 옮기거나(겹침이 줄면 늘, 같으면 결이 나을 때만),
        #    두 칸을 맞바꿔 결(mood · 태그 겹침) 합이 커지면 바꾼다 — 차례 탓에 뒤 칸이 남은 것을 떠안지 않게
        fit = lambda c, k: len(set(c.get('mood') or []) & set(sils[k]['tags']))
        got = {}
        def oth(c, slot):
            o = 'alt' if slot == 'look' else 'look'
            return got.get((c['key'], o), c['worlds'][w][o].get('sil'))
        for c, slot in later:
            k = pick([k for k in sils if k != oth(c, slot) and sil_ok(c, k)], c['key'] + w + slot, lambda v: used[v], lambda v: -fit(c, v))
            got[(c['key'], slot)] = k
            used[k] += 1
        byk = {c['key']: c for c, _ in later}
        better = True
        while better:
            better = False
            keys = sorted(got, key=lambda t: h(t[0] + w + t[1]))
            for i, a in enumerate(keys):
                ca = byk[a[0]]
                for k in sorted(sils, key=lambda k: h(a[0] + w + a[1], k)):
                    ka = got[a]
                    if k == ka or k == oth(ca, a[1]) or not sil_ok(ca, k):
                        continue
                    if used[k] < used[ka] - 1 or (used[k] == used[ka] - 1 and fit(ca, k) > fit(ca, ka)):
                        used[ka] -= 1
                        used[k] += 1
                        got[a] = k
                        better = True
                for b in keys[i + 1:]:
                    cb = byk[b[0]]
                    ka, kb = got[a], got[b]
                    if ka == kb or kb == oth(ca, a[1]) or ka == oth(cb, b[1]) or not sil_ok(ca, kb) or not sil_ok(cb, ka):
                        continue
                    if fit(ca, kb) + fit(cb, ka) > fit(ca, ka) + fit(cb, kb):
                        got[a], got[b] = kb, ka
                        better = True
        for c, slot in later:
            x, new = c['worlds'][w][slot], got[(c['key'], slot)]
            if new != x['sil']:
                changed.append((c['key'], w, slot, x['sil'], new))
                x['sil'] = new
    return changed, skipped


def spread_alt(D, V):
    """우리 2안은 다른 사람(2026-12-08 사용자 「케릭터 차이가 많이 안보여」) — worlds.<세계>.alt.person 이 있으면 빈 얼굴 · 몸을 채운다.
    얼굴은 1안과 셋(신수 · 세계 해시로 고른 세 칸, 넷째 칸은 그 세계에서 겹치면) 다르게, 그 세계 다른 신수의 1안 · 2안과 세 칸 넘게 같지 않게,
    몸은 1안과 다르고 그 신수 · 그 세계에서 덜 쓴 것. 홑꺼풀은 동쪽 신수만 · 어두운 피부엔 soft_full · heart 입술 없음"""
    cs, F = D['creatures'], V['FACE_FIELDS']
    order = sorted(cs, key=lambda c: h(c['key'], 'alt'))
    for w in D['world_order']:
        faces = [(c['key'], c['worlds'][w]['person']) for c in cs]
        faces += [(c['key'], (c['worlds'][w].get('alt') or {}).get('person')) for c in cs if all(((c['worlds'][w].get('alt') or {}).get('person') or {}).get(f) for f in F)]
        wused = {f: collections.Counter() for f in F + ['body']}
        for c in cs:
            for P in (c['worlds'][w]['person'], (c['worlds'][w].get('alt') or {}).get('person') or {}):
                for f in F + ['body']:
                    if P.get(f):
                        wused[f][P[f]] += 1
        for c in order:
            A = (c['worlds'][w].get('alt') or {}).get('person')
            if A is None or all(A.get(f) for f in F + ['body']):
                continue
            base = c['worlds'][w]['person']
            mine = {f: collections.Counter(c['worlds'][x]['person'].get(f) for x in D['world_order']) for f in F + ['body']}
            rot = sorted(F, key=lambda f: h(c['key'], w, 'altf', f))
            change = set(rot[:3])
            for f in rot:
                if A.get(f):
                    continue
                if f not in change:
                    A[f] = base[f]
                    continue
                def clash(v, f=f):
                    trial = dict((g, A.get(g) or base[g]) for g in F)
                    trial[f] = v
                    return max([sum(trial[g] == (OP or {}).get(g) for g in F) for k, OP in faces if k != c['key']] + [0]) > 2
                cand = [v for v in V['FACE'][f] if v != base[f] and not (v == 'monolid' and c.get('region') != 'east') and lips_ok(f, v, base.get('skin')) and v not in FACE_HARD]
                A[f] = pick(cand, c['key'] + w + 'alt' + f, clash, lambda v: wused[f][v], lambda v: mine[f][v])
                wused[f][A[f]] += 1
            # 셋을 바꿨는데도 다른 신수와 겹치면 남은 칸 하나를 더 바꾼다
            def worst():   # 2026-12-11 새 신수 열 — 넘친 칸 수의 합(여러 짝과 동시에 겹칠 때 한 칸씩 줄여 간다), 바꾼 세 칸도 다시 고른다
                return sum(max(0, sum(A[g] == (OP or {}).get(g) for g in F) - 2) for k, OP in faces if k != c['key'])
            if worst() > 0:
                for f in rot[3:] + rot[:3]:
                    cand = [v for v in V['FACE'][f] if v != base[f] and not (v == 'monolid' and c.get('region') != 'east') and lips_ok(f, v, base.get('skin')) and v not in FACE_HARD]
                    old, before = A[f], worst()
                    A[f] = pick(cand, c['key'] + w + 'alt+' + f, lambda v: (A.__setitem__(f, v), worst())[1], lambda v: wused[f][v])
                    if worst() >= before:
                        A[f] = old
                    if worst() == 0:
                        break
            if not A.get('body'):
                cand = [v for v in V['BODY'] if v != base['body']]
                A['body'] = pick(cand, c['key'] + w + 'altbody', lambda v: wused['body'][v], lambda v: mine['body'][v])
                wused['body'][A['body']] += 1
            faces.append((c['key'], A))


def report(D, V):
    cs = D['creatures']
    out = []
    for f in V['FACE_FIELDS'] + ['body']:
        n = collections.Counter(c['worlds'][w]['person'][f] for c in cs for w in D['world_order'])
        out.append('%-10s %s' % (f, ' · '.join('%s %d' % kv for kv in n.most_common())))
    for w in D['world_order']:
        n = collections.Counter(c['worlds'][w][s]['sil'] for c in cs for s in ('look', 'alt'))
        hn = collections.Counter(c['worlds'][w][s]['hair'] for c in cs for s in ('look', 'alt'))
        out.append('%-10s 실루엣 %d/%d 최다 %d · 머리 %d 갈래 최다 %d' % (w, len(n), len(V['SIL'][w]), max(n.values()), len(hn), max(hn.values())))
    return '\n'.join(out)


CHEST_SHARE = {'underboob': 0.2, 'sideboob': 0.2, 'cleavage': 0.6}


def spread_chest(D, V):
    """가슴 재단(2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」) — 안마다 look.chest · alt.chest.
    고른 그림이 있는 안은 비워 둔다(= cleavage, 그림과 설계가 어긋나지 않게). 나머지 비어 있는 칸에 세계마다 대략 다섯에 하나 underboob ·
    다섯에 하나 sideboob · 나머지 cleavage(적어 둔다 — 다시 돌려도 같다). 같은 신수 같은 세계 1안 · 2안은 같은 non-cleavage 가 아니게,
    노출 글에 natural cleavage 가 없는 안은 cleavage."""
    lock = picked()
    sils = V['SIL']
    n = collections.Counter()
    for w in D['world_order']:
        used = collections.Counter(c['worlds'][w][s].get('chest') for c in D['creatures'] for s in ('look', 'alt') if c['worlds'][w][s].get('chest'))
        for c in sorted(D['creatures'], key=lambda c: h(c['key'], w, 'chest')):
            x = c['worlds'][w]
            for slot in ('look', 'alt'):
                y = x[slot]
                if 'chest' in y or (c['key'], w, slot) in lock:
                    continue
                ex = (x.get('exposure') if slot == 'look' else y.get('exposure')) if w == 'lore' else (sils[w].get(y.get('sil')) or {}).get('exposure')
                other = x['alt' if slot == 'look' else 'look'].get('chest')
                cand = ['cleavage'] if 'cleavage' not in (ex or '') else [v for v in CHEST_SHARE if v == 'cleavage' or v != other]
                tot = sum(used.values()) + 1
                y['chest'] = min(cand, key=lambda v: (used[v] / tot - CHEST_SHARE[v], h(c['key'], w, slot, v)))
                used[y['chest']] += 1
                n[y['chest']] += 1
    return n, len(lock)


def write(D):
    with open(DESIGN, 'w', encoding='utf-8') as f:
        json.dump(D, f, ensure_ascii=False, indent=1)
        f.write('\n')


def main(argv):
    D = json.load(open(DESIGN, encoding='utf-8'))
    V = vocab()
    if '--check' in argv:
        print(report(D, V))
        return 0
    if '--respread' in argv:
        changed, skipped = respread(D, V)
        for k, w, slot, a, b in changed:
            print('바꿈 %-9s %-10s %s안 %s → %s' % (k, w, 1 if slot == 'look' else 2, a, b))
        for k, w, slot, a in skipped:
            print('그대로(고른 그림) %-9s %-10s %s안 %s' % (k, w, 1 if slot == 'look' else 2, a))
        if '--dry' not in argv:
            write(D)
        print(report(D, V))
        print('바꾼 칸 %d · 고른 그림이라 둔 칸 %d' % (len(changed), len(skipped)))
        return 0
    if '--chest' in argv:
        n, locked = spread_chest(D, V)
        if '--dry' not in argv:
            write(D)
        print('가슴 재단 채움 ' + ' · '.join('%s %d' % kv for kv in n.most_common()) + ' · 고른 그림이라 둔 안 %d' % locked)
        return 0
    spread(D, V)
    spread_alt(D, V)
    write(D)
    print(report(D, V))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
