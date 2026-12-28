"""그림 저장소(bestiary-atelier-img)의 img/ 를 읽어 data/img.json 에 적는다. 도시 공방 같은 도구를 이 공방 꼴로 줄였다(2026-12-04).

파일 이름이 곧 등록 정보다 — <신수>_<세계>_<화풍>_f.webp (예 gumiho_lore_bestiary_cine_gloss_f.webp).
신수 열쇠 · 세계 열쇠는 data/bestiary-design.json, 화풍 열쇠는 아래 STYLES. 뒤에서부터 _f → 화풍 → 세계를 벗기고 남는 것이 신수 열쇠여야 한다.
이름이 틀렸거나 크기가 1024×1536 이 아니거나 같은 자리에 둘이면 쓰지 않고 실패한다.
화면(도감)은 data/img.json 에 적힌 것만 그린다.
일상컷(2026-12-05) — <신수>_<세계>_<화풍>_f_casualN.webp(캐릭터만의 컷은 N=90). 크기는 1024×1536 · 1024×1024 · 1536×1024(화면비 2:3 · 1:1 · 3:2).
그 세계 그림(_f.webp)이 없는 일상컷은 실패한다(세계 그림이 참고 그림). byForm.<세계>.casual 에 파일 이름 목록(번호 차례)으로 적는다 — tools/casual-plan.cjs 가 읽는다.

    python3 -I -X utf8 tools/register-images.py [--img ../bestiary-atelier-img] [--img2 ../bestiary-atelier-img-2] [--img3 ../bestiary-atelier-img-3] [--img4 ../bestiary-atelier-img-4] [--img5 ../bestiary-atelier-img-5] [--check]

그림 저장소가 둘(2026-12-09 사용자 「신수공방 이미지 저장소 2번으로 바꿔줘」) — SHARDS 차례(lib/img.js · lib/dex.js BASES 와 같다).
0 번은 닫혔다(이미 적힌 이름의 교체만), 새 그림은 1 번. 기록(records/)은 0 번 한 곳. 두 저장소에 같은 이름이 있으면 실패.
어느 파일이 몇 번에 있는지는 img.json 의 where(0 번은 안 적는다). 1 번을 못 받았는데 where 에 1 번 그림이 적혀 있으면 쓰지 않는다(지우면 404).
2026-12-14 셋 — 1 번(약 1.4 GB)도 닫고(교체만), 새 그림은 2 번 bestiary-atelier-img-3(사용자 「원소, 신수, 삼국지 공방의 그림 저장소 윗 버전으로 올려줘. pages랑 secret  작업은 다 해놨어.」).
2026-12-19 넷 — 2 번(셋째)도 닫고(교체만), 새 그림은 3 번 bestiary-atelier-img-4(사용자 「img-3처럼 뼈대 깔고 코드 저장소에 연결해줘」).
2026-12-28 다섯 — 3 번(넷째)도 닫고(교체만), 새 그림은 4 번 bestiary-atelier-img-5(사용자 「신수 이미지 저장소 4번으로 바꿔줘. 저장소는 만들어놨어.」 — 이 목록의 4 번).
새 그림은 받은 저장소 가운데 번호가 가장 큰 것(열린 저장소)에만 — 앞 번호에 새 이름이 오면 실패.

added 에 {파일: 등록한 날} — 이번에 새로 적힌 파일만 오늘 날짜를 받는다.
기록(records/<신수>/<세계>.<화풍>-ui.json)이 있으면 그 design(ours1 · ours2 · gpt1 · gpt2)도 byForm 에 적는다 — 도감이 어느 안이 뽑혔는지 보인다.
GPT 설계면 그 화장(makeup) · 머리 주색(hair)도 — 일상컷이 고른 안의 사람을 따른다(2026-12-08).
"""
import argparse, datetime, json, os, re, struct, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STYLES = ['bestiary_cine_gloss_r2', 'bestiary_api25', 'bestiary_cine_gloss', 'bestiary_paint_gloss']   # 새 판(2026-12-08 · 2판)부터 — 옛 판 그림도 그대로 등록(lib/prompt-bestiary.js STYLES 와 같게)
SIZE = (1024, 1536)
PAT = re.compile(r'^([a-z0-9_]+)_f(?:_casual(\d+))?\.webp$')
CASUAL_SIZES = [(1024, 1536), (1024, 1024), (1536, 1024)]
SHARDS = ['bestiary-atelier-img', 'bestiary-atelier-img-2', 'bestiary-atelier-img-3', 'bestiary-atelier-img-4', 'bestiary-atelier-img-5']


def webp_size(path):
    b = open(path, 'rb').read(40)
    if b[:4] != b'RIFF' or b[8:12] != b'WEBP':
        return None
    kind = b[12:16]
    if kind == b'VP8 ':
        w, h = struct.unpack('<HH', b[26:30])
        return w & 0x3fff, h & 0x3fff
    if kind == b'VP8L':
        n = int.from_bytes(b[21:25], 'little')
        return (n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1
    if kind == b'VP8X':
        return int.from_bytes(b[24:27], 'little') + 1, int.from_bytes(b[27:30], 'little') + 1
    return None


def scan(img_dirs, D):
    """img_dirs — [(저장소 번호, img 폴더)]. owner 에 {파일: 저장소 번호}"""
    cards = {c['key'] for c in D['creatures']}
    worlds = D['world_order']
    err, found, casual, owner = [], {}, {}, {}
    files = []
    for i, d in img_dirs:
        for f in os.listdir(d):
            if not f.endswith('.webp'):
                continue
            if f in owner:
                err.append(f'두 그림 저장소({SHARDS[owner[f]]} · {SHARDS[i]})에 같은 이름 — 한쪽만 둔다: {f}')
                continue
            owner[f] = i
            files.append((f, d))
    for f, img_dir in sorted(files):
        m = PAT.match(f)
        if not m:
            err.append(f'이름 꼴이 안 맞는다: {f}')
            continue
        stem = m.group(1)
        style = next((s for s in STYLES if stem.endswith('_' + s)), None)
        if not style:
            err.append(f'모르는 화풍: {f}')
            continue
        stem = stem[:-len(style) - 1]
        world = next((w for w in worlds if stem.endswith('_' + w)), None)
        if not world:
            err.append(f'모르는 세계: {f}')
            continue
        card = stem[:-len(world) - 1]
        if card not in cards:
            err.append(f'그런 신수가 없다({card}): {f}')
            continue
        size = webp_size(os.path.join(img_dir, f))
        at = (card, style, world)
        if m.group(2):
            n = int(m.group(2))
            if size not in CASUAL_SIZES:
                err.append(f'크기가 {size} — 일상컷은 1024×1536 · 1024×1024 · 1536×1024: {f}')
            elif n < 1:
                err.append(f'일상컷 번호는 1 부터: {f}')
            elif n in casual.setdefault(at, {}):
                err.append(f'같은 자리에 둘: {casual[at][n]} · {f}')
            else:
                casual[at][n] = f
            continue
        if size != SIZE:
            err.append(f'크기가 {size} — 1024×1536 이어야 한다: {f}')
            continue
        if at in found:
            err.append(f'같은 자리에 둘: {found[at]} · {f}')
        found[at] = f
    for at, ns in casual.items():
        if at not in found:
            err.append(f'세계 그림이 없는 세계의 일상컷({at[0]} {at[2]}) — 세계 그림(_f.webp)부터: ' + ' · '.join(ns[n] for n in sorted(ns)))
    return err, found, casual, owner


def design_of(img_root, card, style, world):
    """기록의 설계 갈래 — GPT 설계는 그 얼굴의 화장 · 머리 주색도(2026-12-08, 일상컷이 고른 안을 따른다). 없으면 {}"""
    p = os.path.join(img_root, 'records', card, f'{world}.{style}-ui.json')
    if not os.path.exists(p):
        return {}
    r = json.load(open(p, encoding='utf-8'))
    d = (r.get('generation') or {}).get('design')
    if not d:
        return {}
    out = {'design': d}
    if d.startswith('gpt'):
        if r.get('makeup'):
            out['makeup'] = r['makeup']
        h = ((r.get('person') or {}).get('hair') or {}).get('main')
        if h:
            out['hair'] = h
    return out


def render(found, D, added, img_root=None, casual=None, where=None):
    order = [c['key'] for c in D['creatures']]
    img = {}
    for (card, style, world), f in sorted(found.items(), key=lambda x: (order.index(x[0][0]), x[0][1], D['world_order'].index(x[0][2]))):
        e = {'f': f}
        e.update(design_of(img_root, card, style, world) if img_root else {})
        ns = (casual or {}).get((card, style, world)) or {}
        if ns:
            e['casual'] = [ns[n] for n in sorted(ns)]
        img.setdefault(card, {'byStyle': {}})['byStyle'].setdefault(style, {'byForm': {}})['byForm'][world] = e
    lines = ['{', ' "img": {']
    cards = list(img)
    for i, k in enumerate(cards):
        lines.append('  "%s": %s%s' % (k, json.dumps(img[k], ensure_ascii=False), ',' if i < len(cards) - 1 else ''))
    lines.append(' },')
    lines.append(' "added": ' + json.dumps(dict(sorted(added.items())), ensure_ascii=False, indent=None) + (',' if where else ''))
    if where:
        lines.append(' "where": ' + json.dumps(dict(sorted(where.items())), ensure_ascii=False, indent=None))
    lines.append('}')
    return '\n'.join(lines) + '\n'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--img', default=os.path.join(ROOT, '..', 'bestiary-atelier-img'))
    ap.add_argument('--img2', default=os.path.join(ROOT, '..', 'bestiary-atelier-img-2'), help='둘째 그림 저장소(2026-12-14 부터 닫힘 — 교체만)')
    ap.add_argument('--img3', default=os.path.join(ROOT, '..', 'bestiary-atelier-img-3'), help='셋째 그림 저장소(2026-12-14 ~ 12-19, 닫힘 — 교체만)')
    ap.add_argument('--img4', default=os.path.join(ROOT, '..', 'bestiary-atelier-img-4'), help='넷째 그림 저장소(2026-12-19 ~ 12-28, 닫힘 — 교체만)')
    ap.add_argument('--img5', default=os.path.join(ROOT, '..', 'bestiary-atelier-img-5'), help='다섯째 그림 저장소(새 그림, 2026-12-28 부터)')
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    D = json.load(open(os.path.join(ROOT, 'data', 'bestiary-design.json'), encoding='utf-8'))
    img_dir = os.path.join(a.img, 'img')
    if not os.path.isdir(img_dir):
        print('그림 자리가 없다:', img_dir)
        return 1
    out = os.path.join(ROOT, 'data', 'img.json')
    old = json.load(open(out, encoding='utf-8')) if os.path.exists(out) else {}
    dirs, missing = [(0, img_dir)], []
    for i, root in enumerate([a.img2, a.img3, a.img4, a.img5], 1):
        d = os.path.join(root, 'img')
        if os.path.isdir(d):
            dirs.append((i, d))
        else:
            missing.append(i)
    held = sorted({SHARDS[i] for i in (old.get('where') or {}).values() if i in missing})
    if held:
        print(f'FAIL 그림 저장소 {", ".join(held)} 를 못 받았다 — 그쪽 그림이 img.json 에서 빠지므로 쓰지 않는다')
        return 1
    open_at = max(i for i, _ in dirs)
    err, found, casual, owner = scan(dirs, D)
    listed = set(old.get('added') or {})
    for f, i in sorted(owner.items()):
        if i < open_at and f not in listed:
            err.append(f'닫힌 그림 저장소 {SHARDS[i]} 에 새 그림 — 새 그림은 {SHARDS[open_at]} 에 올린다(이미 적힌 이름의 교체만 닫힌 저장소에): {f}')
    for e in err:
        print('오류', e)
    if err:
        print(f'FAIL 오류 {len(err)} — 쓰지 않는다')
        return 1
    files = list(found.values()) + [f for ns in casual.values() for f in ns.values()]
    added = {f: d for f, d in (old.get('added') or {}).items() if f in files}
    new = [f for f in files if f not in added]
    for f in new:
        added[f] = datetime.date.today().isoformat()
    where = {f: owner[f] for f in files if owner[f] > 0}
    text = render(found, D, added, a.img, casual, where)
    same = os.path.exists(out) and open(out, encoding='utf-8').read() == text
    print(f'그림 {len(found)} · 일상컷 {len(files) - len(found)} · 새 {len(new)}' + (' · 달라진 것 없음' if same else ''))
    print('  그림 저장소: ' + ' · '.join(f'{SHARDS[i]} {sum(1 for f in files if owner[f] == i)}' for i, _ in dirs)
          + f' · 새 그림은 {SHARDS[open_at]}' + (' · 못 받은 저장소 ' + ', '.join(SHARDS[i] for i in missing) if missing else ''))
    if missing and os.environ.get('GITHUB_ACTIONS'):
        print(f'::warning::그림 저장소 {", ".join(SHARDS[i] for i in missing)} 를 못 받았다 — 새 그림은 {SHARDS[open_at]} 로 받는다')
    if not a.check and not same:
        open(out, 'w', encoding='utf-8').write(text)
        print('→ data/img.json')
    return 0


if __name__ == '__main__':
    sys.exit(main())
