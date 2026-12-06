/* tools/prompt-pack.cjs — GPT 설계 틀 · 채움 검사 · 올리기(stage)를 본다. 그림은 그리지 않는다(가짜 PNG). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const K = require('../tools/prompt-pack.cjs'), P = require('../lib/prompt-bestiary.js'), L = require('../lib/look-bestiary.js');
const ROOT = path.join(__dirname, '..');
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'bestiary-design.json'), 'utf8'));
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };

/* 1. 모든 신수 · 세계에서 우리 1안 · 2안이 틀에 맞는다(틀 밖 글이 두 안 모두 같다) */
let n = 0;
for (const c of D.creatures) for (const w of P.WORLDS) for (const v of [1, 2]) {
  const f = K.readFill(c.key, w, P.build(D, c.key, w, v).text);
  ok(f, '틀에 안 맞는다: ' + c.key + ' ' + w + ' ' + v); n++;
  if (f) ok(f.SILHOUETTE === L.SIL[w][c.worlds[w][v === 2 ? 'alt' : 'look'].sil].en, '실루엣 칸: ' + c.key + ' ' + w + ' ' + v);
}

/* 2. 채운 글 — 맞는 것과 틀린 것 */
function fill(card, world, pick, extra) {
  const ch = K.choices(card, world), lore = world === 'lore';
  const s = ch.sils[pick][1], h = ch.hairs[pick][1], b = ch.bangs[pick][1];
  const v = Object.assign({ ROLE: 'a moonlit duelist of the ' + pick + ' court', MATERIALS: 'lacquer shining wetly, silk catching soft light',
    SHARP: 'her eyes and the glowing bead', HELD: 'one hand raised with a glowing pearl', COSTUME: 'a new-cut ' + pick + ' robe with silver thread',
    DETAILS: 'silver filigree ' + pick + ' and pearl clasps', COLOURS: 'ink black, moon silver and amber', SCENE: 'a reed marsh under a full moon number ' + pick,
    LIGHT: 'cool moonlight from above', TOP: 'top of her head', FRAME: 'her hand and the pearl', HEAD: 'a silver fox mask pushed up on her head',
    WORN: 'a stole of nine silver cords', WEAPON: 'a slim sword with a pearl in the pommel', SILHOUETTE: s.en, HAIRSTYLE: h.en, BANGS: b.en,
    EXPOSURE: lore ? 'a deep neckline and bare shoulders' : s.exposure }, extra || {});
  return 'SUMMARY: a test design number ' + pick + '.\n\n' + K.freeBrief(card, world).split('## 틀\n\n')[1].trim().replace(/\[([A-Z_]+)\]/g, (_, k) => v[k]);
}
for (const w of ['lore', 'fantasy']) {
  const g1 = fill('gumiho', w, 0), g2 = fill('gumiho', w, 1);
  ok(K.fillErrors('gumiho', w, g1, g2).length === 0, '맞는 글이 틀림: ' + w + ' ' + K.fillErrors('gumiho', w, g1, g2).join(' / '));
  ok(K.fillErrors('gumiho', w, g1.replace(/^SUMMARY.*\n\n/, '')).length > 0, 'SUMMARY 없음을 못 잡음');
  ok(K.fillErrors('gumiho', w, g1.replace('nineteen years old adult', 'twenty years old adult')).length > 0, '틀 밖 글 바뀜을 못 잡음');
  ok(K.fillErrors('gumiho', w, g1, g1).some(e => /다른 GPT/.test(e)), '두 GPT 설계 같음을 못 잡음');
  const c = P.find(D, 'gumiho'), ours = L.SIL[w][c.worlds[w].look.sil].en;
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { SILHOUETTE: ours })).some(e => /Silhouette/.test(e)), '우리 실루엣을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { HAIRSTYLE: L.HAIR[c.worlds[w].look.hair].en })).length > 0, '우리 머리를 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { ROLE: 'a schoolgirl' })).some(e => /금지/.test(e)), '금지 낱말을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { SCENE: K.readFill('gumiho', w, P.build(D, 'gumiho', w, 1).text).SCENE })).some(e => /SCENE/.test(e)), '우리 장면을 못 잡음');
}
ok(K.fillErrors('gumiho', 'fantasy', fill('gumiho', 'fantasy', 0, { EXPOSURE: 'a bare back' })).some(e => /Exposure/.test(e)), '실루엣과 다른 노출을 못 잡음');
const lc = K.choices('gumiho', 'lore');
ok(lc.hairs.every(([, v]) => v.lore !== false), '전승 목록에 요즘 머리');
ok(K.choices('unicorn', 'fantasy').hairs.every(([, v]) => v.len !== 'short'), '긴 머리 신수에 짧은 머리');

/* 3. build 묶음 · stage(가짜 그림 저장소) */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pack-')), pack = path.join(tmp, 'pack'), img = path.join(tmp, 'img-repo');
fs.mkdirSync(path.join(img, 'img'), { recursive: true });
const run = (...a) => cp.spawnSync('node', [path.join(ROOT, 'tools', 'prompt-pack.cjs'), ...a], { encoding: 'utf8', cwd: ROOT });
let r = run('build', 'gumiho', '--out', pack, '--world', 'fantasy');
ok(r.status === 0 && ['fantasy-prompt.txt', 'fantasy-prompt2.txt', 'fantasy-ui.json', 'fantasy-ui2.json', 'fantasy-free.txt', 'INDEX.md']
  .every(f => fs.existsSync(path.join(pack, f))), 'build 묶음: ' + r.stderr);
const png = path.join(tmp, 'a.png');
cp.spawnSync('python3', ['-c', 'import sys;from PIL import Image;Image.new("RGB",(1024,1536),(80,60,90)).save(sys.argv[1])', png]);
const small = path.join(tmp, 's.png');
cp.spawnSync('python3', ['-c', 'import sys;from PIL import Image;Image.new("RGB",(512,768)).save(sys.argv[1])', small]);
fs.writeFileSync(path.join(tmp, 'g.txt'), fill('gumiho', 'fantasy', 2));
const dataImg = path.join(ROOT, 'data', 'img.json'), keep = fs.readFileSync(dataImg, 'utf8');
try {
  r = run('stage', 'gumiho', 'fantasy', small, '--design', 'ours1', '--pack', pack, '--img', img);
  ok(r.status !== 0 && /1024/.test(r.stderr), '작은 그림을 못 막음');
  r = run('stage', 'gumiho', 'fantasy', png, '--design', 'gpt2', '--free', path.join(tmp, 'g.txt'), '--img', img, '--model', 'test');
  ok(r.status === 0, 'stage gpt2: ' + r.stderr);
  const rec = JSON.parse(fs.readFileSync(path.join(img, 'records', 'gumiho', 'fantasy.bestiary_cine_gloss-ui.json'), 'utf8'));
  ok(rec.design === 'gpt2' && rec.generation.design === 'gpt2' && rec.sil && rec.summary && /^[0-9a-f]{64}$/.test(rec.generation.png_sha256), '기록');
  const got = JSON.parse(fs.readFileSync(dataImg, 'utf8'));
  ok(got.img.gumiho && got.img.gumiho.byStyle.bestiary_cine_gloss.byForm.fantasy.f === 'gumiho_fantasy_bestiary_cine_gloss_f.webp', 'img.json 등록');
  ok(got.img.gumiho.byStyle.bestiary_cine_gloss.byForm.fantasy.design === 'gpt2', 'img.json 에 설계 갈래');
  r = run('stage', 'gumiho', 'fantasy', png, '--design', 'ours1', '--pack', pack, '--img', img);
  ok(r.status !== 0 && /덮지 않는다/.test(r.stderr), '덮어쓰기를 못 막음');
  fs.writeFileSync(path.join(pack, 'lore-ui.json'), JSON.stringify({ prompt: 'old' }));
  r = run('stage', 'gumiho', 'lore', png, '--design', 'ours1', '--pack', pack, '--img', img);
  ok(r.status !== 0 && /다르다/.test(r.stderr), '옛 지시문 묶음을 못 막음');
  /* 일상컷 한 장(2026-12-05) — 계획기 기록(판타지 세계 그림이 위에서 등록됐다) → stage-casual */
  const cplan = path.join(tmp, 'cplan');
  r = cp.spawnSync('node', [path.join(ROOT, 'tools', 'casual-plan.cjs'), 'gumiho', '--world', 'fantasy', '--usage', 'none', '--cosplay-usage', 'none', '--seed', '7', '--slots', '1', '--out', cplan],
    { encoding: 'utf8', cwd: ROOT, env: { ...process.env, BESTIARY_IMG_REPO: img } });
  ok(r.status === 0, '일상컷 계획: ' + r.stderr);
  const crec = JSON.parse(fs.readFileSync(path.join(cplan, 'fantasy-casual1.bestiary_cine_gloss-ui.json'), 'utf8'));
  ok(/^[0-9a-f]{64}$/.test(crec.ref_sha256 || ''), '계획 기록의 ref_sha256');
  const [cw, chh] = { '2:3': [1024, 1536], '1:1': [1024, 1024], '3:2': [1536, 1024] }[crec.scene.aspect];
  const cpng = path.join(tmp, 'c.png');
  cp.spawnSync('python3', ['-c', 'import sys;from PIL import Image;Image.new("RGB",(int(sys.argv[2]),int(sys.argv[3])),(90,70,60)).save(sys.argv[1])', cpng, String(cw), String(chh)]);
  r = run('stage-casual', 'gumiho', 'fantasy', '1', small, '--plan', cplan, '--img', img);
  ok(r.status !== 0 && /화면비/.test(r.stderr), '일상컷 크기를 못 막음');
  r = run('stage-casual', 'gumiho', 'fantasy', '1', cpng, '--plan', cplan, '--img', img, '--model', 'test');
  ok(r.status === 0, 'stage-casual: ' + r.stderr);
  const srec = JSON.parse(fs.readFileSync(path.join(img, 'records', 'gumiho', 'fantasy-casual1.bestiary_cine_gloss-ui.json'), 'utf8'));
  ok(srec.generation.ref_sha256 === crec.ref_sha256 && srec.file === 'gumiho_fantasy_bestiary_cine_gloss_f_casual1.webp', '일상컷 기록');
  const got2 = JSON.parse(fs.readFileSync(dataImg, 'utf8')).img.gumiho.byStyle.bestiary_cine_gloss.byForm.fantasy;
  ok(JSON.stringify(got2.casual) === JSON.stringify(['gumiho_fantasy_bestiary_cine_gloss_f_casual1.webp']), 'img.json 일상컷 목록');
  r = run('stage-casual', 'gumiho', 'fantasy', '1', cpng, '--plan', cplan, '--img', img);
  ok(r.status !== 0 && /덮지 않는다/.test(r.stderr), '일상컷 덮어쓰기를 못 막음');
  r = run('stage-casual', 'gumiho', 'lore', '1', cpng, '--plan', cplan, '--img', img);
  ok(r.status !== 0, '계획 없는 세계를 못 막음');
} finally { fs.writeFileSync(dataImg, keep); fs.rmSync(tmp, { recursive: true, force: true }); }

console.log(bad ? 'FAIL ' + bad : 'OK prompt-pack — 틀 ' + n + ' · 채움 · stage');
process.exit(bad ? 1 : 0);
