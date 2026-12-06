"""외형 · 실루엣 나누기 — 열 신수에 얼굴 · 몸 · 세계별 실루엣 · 머리 모양 · 앞머리를 고르게(2026-12-04 사용자 「실루엣이랑 외형 고르게 먼저 만들어줘」).

    python3 -I -X utf8 tools/look-spread.py           비어 있는 칸만 채운다(이미 적힌 값은 건드리지 않는다)
    python3 -I -X utf8 tools/look-spread.py --check   쓰지 않고 몇 번씩 쓰였는지만 본다

낱말은 lib/look-bestiary.js 한 곳. 나누는 법:
- 얼굴 다섯 칸(face_shape · eyes · brows · nose · lips) · 몸(body)은 세계마다(worlds.<세계>.person — 2026-12-06 사용자 「나이랑 머리특징,
  성격, 기본표정, 얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게」). 전승이 바탕(전설 · 설계가 정한 값은 PINS),
  다른 다섯 세계는 전승에서 얼굴 두 칸만 바꾼다(세계 차례로 돌려 다섯 칸이 두 번씩) — 그 신수가 덜 쓴 값 · 그 세계에서 덜 쓴 값, 같은 세계의
  다른 신수와 얼굴 다섯 칸 가운데 셋 이상 같지 않게. 몸은 세계마다 그 신수가 아직 안 쓴 갈래 · 그 세계에서 덜 쓴 것.
- 실루엣은 세계마다 1안(worlds.<세계>.look.sil) · 2안(worlds.<세계>.alt.sil) — 그 세계에서 가장 적게 쓰인 것 가운데
  신수 결(설계표 mood)과 태그가 많이 겹치는 것, 같은 신수의 1안 · 2안은 다르게. 전승 1안은 이미 쓴 옷에 맞춰 LORE_V1 로 박는다.
- 머리 모양 · 앞머리도 세계마다 1안 · 2안 — 그 세계에서 적게, 그 신수가 다른 세계에서 덜 쓴 것. 긴 머리만 되는 신수는 LONG, 전승엔 요즘 머리(lore: false)를 안 준다.
"""
import collections, hashlib, json, os, subprocess, sys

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
}
# 갈기 · 긴 머리가 전설인 신수 — 짧은 머리(len short)는 주지 않는다
LONG = {'unicorn', 'qinglong', 'sphinx', 'wendigo'}
# 전승 1안 — 이미 쓴 옷(worlds.lore.costume)의 꼴
LORE_V1 = {'gumiho': 'long_wrap', 'unicorn': 'fitted_gown', 'medusa': 'draped', 'siren': 'two_piece', 'qinglong': 'layered_robe',
           'phoenix': 'column', 'sphinx': 'two_piece', 'tengu': 'short_tunic', 'wendigo': 'hunter', 'succubus': 'fitted_gown'}
# 전승 2안 — 그 땅 옷으로 어색한 것만 손으로(텐구 기둥 드레스 → 겹옷, 스핑크스 겹옷 → 이집트 시스 드레스, 세이렌 겹옷 → 띠 두른 겉옷)
LORE_V2 = {'tengu': 'layered_robe', 'sphinx': 'column', 'siren': 'sash_robe'}


def vocab():
    js = "process.stdout.write(JSON.stringify(require(%s)))" % json.dumps(os.path.join(ROOT, 'lib', 'look-bestiary.js'))
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


def h(*k):
    return int(hashlib.sha1('|'.join(k).encode()).hexdigest()[:8], 16)


def pick(cands, key, *scores):
    """scores: 값 → 작을수록 좋은 수. 마지막은 해시"""
    return min(cands, key=lambda v: tuple(s(v) for s in scores) + (h(key, v),))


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
                lore(c)[f] = pick(vals, c['key'] + f, lambda v: used[v])
                used[lore(c)[f]] += 1
    others = [w for w in D['world_order'] if w != 'lore']
    for i, w in enumerate(others):
        change = {F[i % len(F)], F[(i + 1) % len(F)]}
        wused = {f: collections.Counter(c['worlds'][w].get('person', {}).get(f) for c in cs) for f in F + ['body']}
        for c in order:
            base, per = lore(c), c['worlds'][w].setdefault('person', {})
            mine = {f: collections.Counter(c['worlds'][x].get('person', {}).get(f) for x in D['world_order']) for f in F + ['body']}
            for f in F:
                if per.get(f):
                    continue
                if f not in change:
                    per[f] = base[f]
                    continue
                def clash(v, f=f):
                    trial = dict((g, per.get(g) or base[g]) for g in F)
                    trial[f] = v
                    return max([sum(trial[g] == (o['worlds'][w].get('person') or {}).get(g) for g in F) for o in cs if o is not c] + [0]) > 2
                cand = [v for v in V['FACE'][f] if v != base[f] and not (v == 'monolid' and c.get('region') != 'east')]   # 홑꺼풀은 동아시아 신수만(얼굴 계통 people)
                per[f] = pick(cand, c['key'] + w + f, clash, lambda v: mine[f][v], lambda v: wused[f][v])
                wused[f][per[f]] += 1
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
                        cand = [k for k in sils if k != other.get('sil')]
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
    spread(D, V)
    write(D)
    print(report(D, V))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
