import copy
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
SPEC = importlib.util.spec_from_file_location('selection', ROOT / 'tools/register-selection.py')
M = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(M)


class SelectionTests(unittest.TestCase):
    def test_preserves_unrelated_entries_dates_and_metadata(self):
        old = {'img': {'other': {'byStyle': {'old': {'byForm': {'lore': {'f': 'old.webp', 'custom': 'keep'}}}}}}, 'added': {'old.webp': '2020-01-01'}, 'where': {'old.webp': 2}}
        snapshot = copy.deepcopy(old)
        selected = {'img': {'biwa': {'byStyle': {'current': {'byForm': {'solarpunk': {'f': 'new.webp'}}}}}}, 'added': {'new.webp': '2026-12-21'}, 'where': {'new.webp': 3}}
        result = M.merge_selection(old, selected)
        self.assertEqual(old, snapshot)
        self.assertEqual(result['img']['other'], old['img']['other'])
        self.assertEqual(result['added']['old.webp'], '2020-01-01')
        self.assertEqual(result['where']['old.webp'], 2)
        self.assertEqual(json.loads(M.serialize(result)), result)

    def test_refuses_replacing_an_existing_selection(self):
        old = {'img': {'biwa': {'byStyle': {'current': {'byForm': {'solarpunk': {'f': 'old.webp'}}}}}}}
        new = {'img': {'biwa': {'byStyle': {'current': {'byForm': {'solarpunk': {'f': 'new.webp'}}}}}}}
        with self.assertRaisesRegex(ValueError, 'selection differs'):
            M.merge_selection(old, new)

    def test_scoped_scan_still_checks_target_size_and_closed_shard(self):
        design = {'creatures': [{'key': 'biwa'}], 'world_order': ['solarpunk']}
        name = 'biwa_solarpunk_bestiary_cine_gloss_r2_f.webp'
        def image(path, width, height):
            # VP8X header: the canonical scanner reads dimensions from bytes 24:30.
            path.write_bytes(b'RIFF' + bytes(4) + b'WEBPVP8X' + bytes(8) + (width - 1).to_bytes(3, 'little') + (height - 1).to_bytes(3, 'little'))
        with tempfile.TemporaryDirectory() as tmp:
            roots = [Path(tmp) / str(i) for i in range(4)]
            for r in roots:
                (r / 'img').mkdir(parents=True)
            (roots[2] / 'img' / 'unrelated-invalid.webp').write_bytes(b'invalid')
            target = roots[3] / 'img' / name
            image(target, 1024, 1536)
            result, count = M.selected_registration({'img': {}, 'added': {}}, design, roots, 'biwa', 'solarpunk', 'bestiary_cine_gloss_r2')
            self.assertEqual(count, 1)
            self.assertEqual(result['where'][name], 3)
            image(target, 512, 512)
            with self.assertRaisesRegex(ValueError, '1024×1536'):
                M.selected_registration({'img': {}, 'added': {}}, design, roots, 'biwa', 'solarpunk', 'bestiary_cine_gloss_r2')
            target.unlink()
            image(roots[2] / 'img' / name, 1024, 1536)
            with self.assertRaisesRegex(ValueError, 'closed shard'):
                M.selected_registration({'img': {}, 'added': {}}, design, roots, 'biwa', 'solarpunk', 'bestiary_cine_gloss_r2')
            with self.assertRaisesRegex(ValueError, 'existing shard differs'):
                M.selected_registration({'img': {}, 'added': {name: '2026-12-01'}, 'where': {name: 3}}, design, roots, 'biwa', 'solarpunk', 'bestiary_cine_gloss_r2')


if __name__ == '__main__':
    unittest.main()
