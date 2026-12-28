#!/usr/bin/env python3
"""Validate and add one selected creature/world/style without changing other entries.

Uses register-images.py's scanner, size checks and record renderer. A closed shard
still cannot receive an unregistered file. The full registration workflow remains
strict; this command is for an explicitly selected, independently validated batch.
"""
import argparse
import copy
import datetime
import importlib.util
import json
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parent.parent
SPEC = importlib.util.spec_from_file_location('register_images', ROOT / 'tools/register-images.py')
REG = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(REG)


def merge_selection(old, selected):
    merged = copy.deepcopy(old)
    for card, c in selected['img'].items():
        for style, s in c['byStyle'].items():
            forms = merged.setdefault('img', {}).setdefault(card, {'byStyle': {}})['byStyle'].setdefault(style, {'byForm': {}})['byForm']
            for world, entry in s['byForm'].items():
                previous = forms.get(world, {})
                for key in ('f', 'design', 'makeup', 'hair'):
                    if key in previous and key in entry and previous[key] != entry[key]:
                        raise ValueError(f'existing selection differs: {card}/{world}/{style}/{key}')
                value = {**previous, **entry}
                casual = set(previous.get('casual', [])) | set(entry.get('casual', []))
                if casual:
                    value['casual'] = sorted(casual, key=lambda f: int(f.rsplit('_casual', 1)[1].split('.')[0]))
                forms[world] = value
    for file, date in selected.get('added', {}).items():
        merged.setdefault('added', {}).setdefault(file, date)
    for file, shard in selected.get('where', {}).items():
        if file in merged.get('where', {}) and merged['where'][file] != shard:
            raise ValueError('existing shard differs: ' + file)
        if file in old.get('added', {}) and file not in old.get('where', {}) and shard != 0:
            raise ValueError('existing shard differs: ' + file)
        merged.setdefault('where', {})[file] = shard
    return merged


def selected_registration(old, design, roots, card, world, style):
    if card not in {c['key'] for c in design['creatures']} or world not in design['world_order'] or style not in REG.STYLES:
        raise ValueError('unknown creature, world or style')
    stem = f'{card}_{world}_{style}_f'
    with tempfile.TemporaryDirectory(prefix='bestiary-selection-') as tmp:
        dirs = []
        for i, root in enumerate(roots):
            source = root / 'img'
            if not source.is_dir():
                raise ValueError('missing shard directory: ' + str(source))
            target = Path(tmp) / str(i)
            target.mkdir()
            for f in source.iterdir():
                if f.name == stem + '.webp' or (f.name.startswith(stem + '_casual') and f.suffix == '.webp'):
                    (target / f.name).symlink_to(f.resolve())
            dirs.append((i, str(target)))
        errors, found, casual, owner = REG.scan(dirs, design)
        if not found:
            errors.append('selected world image is missing')
        for file, shard in owner.items():
            if shard < len(roots) - 1 and file not in old.get('added', {}):
                errors.append('new file in closed shard: ' + file)
            if file in old.get('added', {}) and old.get('where', {}).get(file, 0) != shard:
                errors.append('existing shard differs: ' + file)
        if errors:
            raise ValueError('\n'.join(errors))
        added = {f: old.get('added', {}).get(f, datetime.date.today().isoformat()) for f in owner}
        selected = json.loads(REG.render(found, design, added, str(roots[0]), casual, {f: i for f, i in owner.items() if i > 0}))
    return merge_selection(old, selected), len(owner)


def serialize(document):
    # Keep the established one-creature-per-line representation.
    lines = ['{', ' "img": {']
    rows = list(document['img'].items())
    for i, (card, value) in enumerate(rows):
        lines.append('  ' + json.dumps(card) + ': ' + json.dumps(value, ensure_ascii=False) + (',' if i + 1 < len(rows) else ''))
    lines.append(' },')
    extra = [(k, v) for k, v in document.items() if k != 'img']
    for i, (key, value) in enumerate(extra):
        if key in ('added', 'where'):
            value = dict(sorted(value.items()))
        lines.append(' ' + json.dumps(key) + ': ' + json.dumps(value, ensure_ascii=False) + (',' if i + 1 < len(extra) else ''))
    return '\n'.join(lines + ['}']) + '\n'


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--card', required=True)
    ap.add_argument('--world', required=True)
    ap.add_argument('--style', required=True)
    for i, name in enumerate(REG.SHARDS):
        ap.add_argument('--img' + (str(i + 1) if i else ''), default=str(ROOT.parent / name))
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    out = ROOT / 'data/img.json'
    old = json.loads(out.read_text())
    design = json.loads((ROOT / 'data/bestiary-design.json').read_text())
    roots = [Path(getattr(a, 'img' + (str(i + 1) if i else ''))) for i in range(len(REG.SHARDS))]
    merged, count = selected_registration(old, design, roots, a.card, a.world, a.style)
    if not a.check:
        out.write_text(serialize(merged), encoding='utf-8')
    print(f'selected registration verified: {a.card}/{a.world}/{a.style}, {count} files; other entries preserved')


if __name__ == '__main__':
    main()
