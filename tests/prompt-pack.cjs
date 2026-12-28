/* tools/prompt-pack.cjs — GPT 설계 틀 · 채움 검사 · 올리기(stage)를 본다. 그림은 그리지 않는다(가짜 PNG). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const K = require('../tools/prompt-pack.cjs'), P = require('../lib/prompt-bestiary.js'), L = require('../lib/look-bestiary.js');
const ROOT = path.join(__dirname, '..');
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'bestiary-design.json'), 'utf8'));
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };

/* 1. 모든 신수 · 세계에서 틀이 서고, 틀의 박힌 줄(나이 · 성격 · 몸 특징)이 우리 1안 글과 같다. 2026-12-08 얼굴 · 색 · 화장 · 표정을 열어 우리 글은 틀에 대지 않는다 */
let n = 0;
const line = (t, h) => (t.split('\n').find(l => l.startsWith(h)) || '');
for (const c of D.creatures) for (const w of P.WORLDS) {
  let t = '';
  try { t = K.template(c.key, w); } catch (e) { ok(false, '틀: ' + c.key + ' ' + w + ' ' + e.message); continue; }
  n++;
  const ours = P.build(D, c.key, w, 1).text;
  for (const h of ['Age:', 'Personality:', 'Anatomy:'].concat(w === 'lore' ? [c.worlds[w].traits_label] : [])) ok(line(t, h) && line(t, h) === line(ours, h), '박힌 줄 ' + h + ': ' + c.key + ' ' + w);
  ok(line(t, 'Face:').endsWith(c.worlds[w].person.skin.replace(/[.;,\s]+$/, '') + '.'), '피부는 박혀 있다: ' + c.key + ' ' + w);
  ok(line(t, 'Body and hair:').startsWith('Body and hair: ' + (L.lookV(c, w) === 2 ? L.BODY2 : L.BODY)[c.worlds[w].person.body].en) && !/Seen first in her face/.test(t), '몸은 박혀 있다: ' + c.key + ' ' + w);
}

/* 2. 채운 글 — 맞는 것과 틀린 것 */
const C = require('../lib/prompt-casual-bestiary.js');
const EYE = ['grey-green', 'violet', 'sea-blue', 'silver-grey', 'emerald', 'amber', 'hazel-brown', 'teal', 'honey-gold'];
const HAIR = ['silver-white', 'deep plum', 'copper-red', 'ash-blonde', 'midnight blue', 'jet-black', 'chestnut-brown', 'sea-green'];
function facePick(card, world, pick) {
  const ch = K.choices(card, world), o = [K.oursFill(card, world, 1), K.oursFill(card, world, 2)];
  const pk = (g, k) => { const l = ch[g].filter(([kk]) => o.every(x => x.face[k] !== kk)); return l[pick % l.length][1].en; };
  const bad = [o[0].EYE_COLOR, o[1].EYE_COLOR].flatMap(C.huesOf), hb = C.huesOf(o[0].HAIR_MAIN), h2 = C.huesOf(o[1].HAIR_MAIN).join();
  const eye = EYE.filter(e => !C.huesOf(e).some(h => bad.indexOf(h) >= 0))[pick];
  const hair = HAIR.filter(e => !C.huesOf(e).some(h => hb.indexOf(h) >= 0) && C.huesOf(e).join() !== h2)[pick];
  return { FACE_SHAPE: pk('face_shape', 'face_shape'), EYES: pk('eyes', 'eyes').replace('{c}', eye), BROWS: pk('brows', 'brows'), NOSE: pk('nose', 'nose'),
    LIPS: pk('lips', 'lips').replace('{c}', 'soft peach'), HAIR_MAIN: hair, HAIR_ACCENT: 'pale gold', MAKEUP: 'a fine liner number ' + pick + ', a soft peach lip',
    EXPRESSION: 'a calm, knowing look number ' + pick };
}
function fill(card, world, pick, extra) {
  const ch = K.choices(card, world), lore = world === 'lore';
  const s = ch.sils[pick][1], h = ch.hairs[pick][1], b = ch.bangs[pick][1];
  const v = Object.assign({ ROLE: 'a moonlit duelist of the ' + pick + ' court', MATERIALS: 'lacquer shining wetly, silk catching soft light',
    SHARP: 'her eyes and the glowing bead', HELD: 'one hand raised with a glowing pearl', COSTUME: 'a new-cut ' + pick + ' robe with silver thread',
    DETAILS: 'silver filigree ' + pick + ' and pearl clasps', COLOURS: 'ink black, moon silver and amber', SCENE: 'a reed marsh under a full moon number ' + pick,
    LIGHT: 'cool moonlight from above', TOP: 'top of her head', FRAME: 'her hand and the pearl', HEAD: 'a silver fox mask pushed up on her head',
    WORN: 'a stole of nine silver cords', WEAPON: 'a slim sword with a pearl in the pommel', SILHOUETTE: s.en, HAIRSTYLE: h.en, BANGS: b.en,
    EXPOSURE: lore ? 'a deep neckline and bare shoulders' : s.exposure }, facePick(card, world, pick), extra || {});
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
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { SCENE: K.oursFill('gumiho', w, 1).SCENE })).some(e => /SCENE/.test(e)), '우리 장면을 못 잡음');
  /* 얼굴 · 색 · 화장 · 표정(2026-12-08) */
  const o1 = K.oursFill('gumiho', w, 1), F = L.FACE, of = o1.face;
  const oursFace = { FACE_SHAPE: F.face_shape[of.face_shape].en, EYES: F.eyes[of.eyes].en.replace('{c}', 'grey-green'), BROWS: F.brows[of.brows].en, NOSE: F.nose[of.nose].en };
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, oursFace)).some(e => /얼굴이 우리 1안/.test(e)), '우리 얼굴을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { FACE_SHAPE: 'a perfectly round face' })).some(e => /FACE_SHAPE/.test(e)), '목록 밖 얼굴형을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { EYES: F.eyes.almond.en.replace('{c}', o1.EYE_COLOR) })).some(e => /눈색이 우리/.test(e)), '우리 눈색 갈래를 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { HAIR_MAIN: o1.HAIR_MAIN })).some(e => /머리 주색이 우리 1안/.test(e)), '1안 머리색 갈래를 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { MAKEUP: o1.MAKEUP })).some(e => /MAKEUP/.test(e)), '우리 화장을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0, { EXPRESSION: o1.EXPRESSION })).some(e => /EXPRESSION/.test(e)), '우리 표정을 못 잡음');
  ok(K.fillErrors('gumiho', w, fill('gumiho', w, 0), fill('gumiho', w, 1, facePick('gumiho', w, 0))).some(e => /얼굴이 다른 GPT/.test(e)), '두 GPT 얼굴 같음을 못 잡음');
}
ok(K.fillErrors('gumiho', 'fantasy', fill('gumiho', 'fantasy', 0, { EXPOSURE: 'a bare back' })).some(e => /Exposure/.test(e)), '실루엣과 다른 노출을 못 잡음');
/* 안마다의 몫(2026-12-28 「좀 다양화 시켜줬으면 해」, tools/gpt-deal.cjs) — 모든 신수 × 세계에서 몫이 모자라지 않고, 두 안이 안 겹치고, 얼굴은 우리 두 안과 셋 이상 다르다 */
{ const Deal = require('../tools/gpt-deal.cjs'), T = Deal.T, seen = {};
  for (const ax of ['place', 'light']) for (const r of T[ax]) { ok(r.words && r.words.length, ax + ' ' + r.key + ': 영어 낱말'); ok(!r.words.some(w => new RegExp(T.ban[ax === 'place' ? 'scene' : 'light'].re, 'i').test(w)), ax + ' ' + r.key + ': 막는 말과 부딪힌다'); }
  for (const c of D.creatures) for (const w of P.WORLDS) {
    const at = c.key + ' ' + w, ds = K.deals(c.key, w), ours = [K.oursFill(c.key, w, 1), K.oursFill(c.key, w, 2)], id = x => x.key || (Array.isArray(x) ? x[0] : x);
    for (const ax of ['sil', 'hair', 'bangs', 'eye_hue', 'hair_hue', 'role', 'place', 'light', 'hands', 'tone', 'detail', 'mood']) {
      const want = T.pick[ax === 'sil' && w === 'lore' ? 'sil_lore' : ax]; ok(ds.every(d => d[ax].length === want), at + ': 몫이 모자라다 ' + ax);
      ok(!ds[0][ax].some(x => ds[1][ax].some(y => id(x) === id(y))), at + ': 두 안의 몫이 겹친다 ' + ax); }
    for (const d of ds) { for (const o of ours) ok(Deal.FACE5.filter(k => d.face[k] === o.face[k]).length <= 2, at + ': 우리 얼굴과 너무 같다');
      ok(d.face.eyes !== 'monolid' || c.region === 'east', at + ': 홑꺼풀은 동쪽만'); ok(!C.huesOf(ours[0].HAIR_MAIN).some(h => d.hair_hue.includes(h)), at + ': 우리 1안 머리색');
      (seen[w + d.face.eyes] = seen[w + d.face.eyes] || []).push(at); }
    ok(ds[0].face.face_shape !== ds[1].face.face_shape, at + ': 두 안의 얼굴형'); }
  const most = Math.max(...P.WORLDS.flatMap(w => Object.keys(L.FACE.eyes).map(e => (seen[w + e] || []).length)));
  ok(most <= D.creatures.length * 2 * 0.15, '한 세계에서 한 눈 모양이 열에 하나 반을 넘는다: ' + most);
  /* 몫대로 채운 글은 통과, 몫 밖 · 막는 말은 잡는다 */
  const ds = K.deals('gumiho', 'fantasy'), F = L.FACE, HUE = { blue: 'sea-blue', green: 'emerald', grey: 'silver-grey', brown: 'chestnut-brown', red: 'garnet-red', pink: 'rose-pink', orange: 'copper', purple: 'violet', teal: 'teal', black: 'jet-black', white: 'pearl-white', yellow: 'honey-blonde' };
  const dealt = (d, extra) => fill('gumiho', 'fantasy', d.g - 1, Object.assign({ FACE_SHAPE: F.face_shape[d.face.face_shape].en, EYES: F.eyes[d.face.eyes].en.replace('{c}', HUE[d.eye_hue[0]]), BROWS: F.brows[d.face.brows].en, NOSE: F.nose[d.face.nose].en,
    LIPS: F.lips[d.face.lips].en.replace('{c}', 'soft peach'), HAIR_MAIN: HUE[d.hair_hue[0]], SILHOUETTE: d.sil[0][1].en, EXPOSURE: d.sil[0][1].exposure, HAIRSTYLE: d.hair[0][1].en, BANGS: d.bangs[0][1].en,
    ROLE: 'a wandering card player ' + d.g, SCENE: 'a wide ' + d.place[0].words[0] + ' number ' + d.g, LIGHT: d.light[0].words[0] + ' over everything', HELD: 'both hands holding a painted box' }, extra || {}));
  const g1 = dealt(ds[0]), g2 = dealt(ds[1]);
  for (const [a, b] of [[g1, g2], [g2, g1]]) ok(K.fillErrors('gumiho', 'fantasy', a, b).concat(K.dealErrors('gumiho', 'fantasy', a, b)).length === 0, '몫대로 채운 글이 틀림: ' + K.fillErrors('gumiho', 'fantasy', a, b).concat(K.dealErrors('gumiho', 'fantasy', a, b)).join(' / '));
  const bad = (x, re) => ok(K.dealErrors('gumiho', 'fantasy', dealt(ds[0], x)).some(e => re.test(e)), '몫 밖을 못 잡음: ' + re);
  bad({ ROLE: 'the keeper of a quiet tower' }, /지킴이/); bad({ SCENE: 'a floating garden' }, /옥상/); bad({ HELD: 'one hand on a brass lever, the other at her waist' }, /허리께/); bad({ LIGHT: 'soft warm late-afternoon light' }, /늦은 오후/);
  bad({ SILHOUETTE: ds[1].sil[0][1].en }, /실루엣/); bad({ HAIR_MAIN: HUE[ds[1].hair_hue[0]] }, /머리 주색/); bad({ NOSE: Object.values(F.nose).find(x => x !== F.nose[ds[0].face.nose]).en }, /얼굴 nose/);
  ok(K.dealErrors('gumiho', 'fantasy', g1, g1).some(e => /같은 몫/.test(e)), '두 안이 같은 몫을 쓴 것을 못 잡음');
  const br = K.freeBrief('golem', 'mecha'); ok(/### gpt1 의 몫/.test(br) && /### gpt2 의 몫/.test(br) && !/## 얼굴형 목록/.test(br), '주문서에 몫이 실린다'); }
const lc = K.choices('gumiho', 'lore');
ok(lc.hairs.every(([, v]) => v.lore !== false), '전승 목록에 요즘 머리');
ok(K.choices('unicorn', 'fantasy').hairs.every(([, v]) => v.len !== 'short'), '긴 머리 신수에 짧은 머리');
ok(K.choices('sphinx', 'lore').dark && K.choices('sphinx', 'lore').lips.every(([k]) => k !== 'soft_full' && k !== 'heart'), '어두운 피부 입술 목록');   /* 2026-12-11 아난시는 태닝한 한국인 얼굴이 돼(c5faac9) 어두운 피부가 스핑크스만 남았다 */
ok(K.choices('medusa', 'lore').eyes.every(([k]) => k !== 'monolid') && K.choices('gumiho', 'lore').eyes.some(([k]) => k === 'monolid'), '홑꺼풀은 동쪽만');
ok(K.fillErrors('anansi', 'lore', fill('anansi', 'lore', 0, { LIPS: L.FACE.lips.thin_bow.en.replace('{c}', 'deep red') })).some(e => /붉은|진하다/.test(e)), '어두운 피부 붉은 입술을 못 잡음');
ok(K.fillErrors('anansi', 'lore', fill('anansi', 'lore', 0), fill('anansi', 'lore', 1)).length === 0, '어두운 피부 맞는 글: ' + K.fillErrors('anansi', 'lore', fill('anansi', 'lore', 0), fill('anansi', 'lore', 1)).join(' / '));

/* 3. build 묶음 · stage(가짜 그림 저장소) */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pack-')), pack = path.join(tmp, 'pack'), img = path.join(tmp, 'img-repo'), img2 = path.join(tmp, 'img-repo-2'), img3 = path.join(tmp, 'img-repo-3'), img4 = path.join(tmp, 'img-repo-4'), img5 = path.join(tmp, 'img-repo-5');
fs.mkdirSync(path.join(img, 'img'), { recursive: true }); fs.mkdirSync(path.join(img2, 'img'), { recursive: true }); fs.mkdirSync(path.join(img3, 'img'), { recursive: true }); fs.mkdirSync(path.join(img4, 'img'), { recursive: true }); fs.mkdirSync(path.join(img5, 'img'), { recursive: true });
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
  r = run('stage', 'gumiho', 'fantasy', small, '--design', 'ours1', '--pack', pack, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0 && /1024/.test(r.stderr), '작은 그림을 못 막음');
  r = run('stage', 'gumiho', 'fantasy', png, '--design', 'gpt2', '--free', path.join(tmp, 'g.txt'), '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5, '--model', 'test');
  ok(r.status === 0, 'stage gpt2: ' + r.stderr);
  const rec = JSON.parse(fs.readFileSync(path.join(img, 'records', 'gumiho', 'fantasy.bestiary_cine_gloss_r2-ui.json'), 'utf8'));
  ok(rec.design === 'gpt2' && rec.generation.design === 'gpt2' && rec.sil && rec.summary && /^[0-9a-f]{64}$/.test(rec.generation.png_sha256), '기록');
  ok(rec.person && rec.person.face_shape && rec.person.eye_color && rec.person.hair.main && rec.makeup && rec.expression, 'GPT 기록에 얼굴 · 색 · 화장 · 표정');
  const got = JSON.parse(fs.readFileSync(dataImg, 'utf8'));
  ok(got.img.gumiho && got.img.gumiho.byStyle.bestiary_cine_gloss_r2.byForm.fantasy.f === 'gumiho_fantasy_bestiary_cine_gloss_r2_f.webp', 'img.json 등록');
  ok(got.img.gumiho.byStyle.bestiary_cine_gloss_r2.byForm.fantasy.design === 'gpt2', 'img.json 에 설계 갈래');
  /* 그림 저장소 여럿(2026-12-09 · 12-14 · 12-19 · 12-28) — webp 는 열린 다섯째, 기록은 첫째, img.json where 에 4 */
  ok(fs.existsSync(path.join(img5, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f.webp')) && ![img, img2, img3, img4].some(d => fs.existsSync(path.join(d, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f.webp'))), 'webp 는 다섯째 저장소');
  ok(got.where && got.where['gumiho_fantasy_bestiary_cine_gloss_r2_f.webp'] === 4, 'img.json where');
  r = run('stage', 'gumiho', 'fantasy', png, '--design', 'ours1', '--pack', pack, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0 && /덮지 않는다/.test(r.stderr), '덮어쓰기를 못 막음');
  fs.writeFileSync(path.join(pack, 'lore-ui.json'), JSON.stringify({ prompt: 'old' }));
  r = run('stage', 'gumiho', 'lore', png, '--design', 'ours1', '--pack', pack, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0 && /다르다/.test(r.stderr), '옛 지시문 묶음을 못 막음');
  /* 일상컷 한 장(2026-12-05) — 계획기 기록(판타지 세계 그림이 위에서 등록됐다) → stage-casual */
  const cplan = path.join(tmp, 'cplan');
  r = cp.spawnSync('node', [path.join(ROOT, 'tools', 'casual-plan.cjs'), 'gumiho', '--world', 'fantasy', '--usage', 'none', '--cosplay-usage', 'none', '--seed', '7', '--slots', '1', '--out', cplan],
    { encoding: 'utf8', cwd: ROOT, env: { ...process.env, BESTIARY_IMG_REPO: img, BESTIARY_IMG_REPO2: img2, BESTIARY_IMG_REPO3: img3, BESTIARY_IMG_REPO4: img4, BESTIARY_IMG_REPO5: img5 } });
  ok(r.status === 0, '일상컷 계획: ' + r.stderr);
  const crec = JSON.parse(fs.readFileSync(path.join(cplan, 'fantasy-casual1.bestiary_cine_gloss_r2-ui.json'), 'utf8'));
  ok(/^[0-9a-f]{64}$/.test(crec.ref_sha256 || ''), '계획 기록의 ref_sha256');
  const [cw, chh] = { '2:3': [1024, 1536], '1:1': [1024, 1024], '3:2': [1536, 1024] }[crec.scene.aspect];
  const cpng = path.join(tmp, 'c.png');
  cp.spawnSync('python3', ['-c', 'import sys;from PIL import Image;Image.new("RGB",(int(sys.argv[2]),int(sys.argv[3])),(90,70,60)).save(sys.argv[1])', cpng, String(cw), String(chh)]);
  r = run('stage-casual', 'gumiho', 'fantasy', '1', small, '--plan', cplan, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0 && /화면비/.test(r.stderr), '일상컷 크기를 못 막음');
  r = run('stage-casual', 'gumiho', 'fantasy', '1', cpng, '--plan', cplan, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5, '--model', 'test');
  ok(r.status === 0, 'stage-casual: ' + r.stderr);
  const srec = JSON.parse(fs.readFileSync(path.join(img, 'records', 'gumiho', 'fantasy-casual1.bestiary_cine_gloss_r2-ui.json'), 'utf8'));
  ok(srec.generation.ref_sha256 === crec.ref_sha256 && srec.file === 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual1.webp', '일상컷 기록');
  const got2 = JSON.parse(fs.readFileSync(dataImg, 'utf8')).img.gumiho.byStyle.bestiary_cine_gloss_r2.byForm.fantasy;
  ok(JSON.stringify(got2.casual) === JSON.stringify(['gumiho_fantasy_bestiary_cine_gloss_r2_f_casual1.webp']), 'img.json 일상컷 목록');
  r = run('stage-casual', 'gumiho', 'fantasy', '1', cpng, '--plan', cplan, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0 && /덮지 않는다/.test(r.stderr), '일상컷 덮어쓰기를 못 막음');
  r = run('stage-casual', 'gumiho', 'lore', '1', cpng, '--plan', cplan, '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5);
  ok(r.status !== 0, '계획 없는 세계를 못 막음');
  /* 닫힌 첫째 저장소에 새 이름 — 등록이 멈춘다. 두 저장소에 같은 이름도 */
  const reg = () => cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5, '--check'], { encoding: 'utf8', cwd: ROOT });
  fs.copyFileSync(path.join(img5, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual1.webp'), path.join(img, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual1.webp'));
  r = reg(); ok(r.status !== 0 && /같은 이름/.test(r.stdout), '두 저장소 같은 이름을 못 막음: ' + r.stdout);
  fs.renameSync(path.join(img, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual1.webp'), path.join(img, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'));
  r = reg(); ok(r.status !== 0 && /닫힌 그림 저장소/.test(r.stdout), '닫힌 저장소의 새 그림을 못 막음: ' + r.stdout);
  fs.renameSync(path.join(img, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'), path.join(img2, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'));
  r = reg(); ok(r.status !== 0 && /닫힌 그림 저장소 bestiary-atelier-img-2/.test(r.stdout), '닫힌 둘째 저장소의 새 그림을 못 막음(2026-12-14): ' + r.stdout);
  fs.renameSync(path.join(img2, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'), path.join(img3, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'));
  r = reg(); ok(r.status !== 0 && /닫힌 그림 저장소 bestiary-atelier-img-3/.test(r.stdout), '닫힌 셋째 저장소의 새 그림을 못 막음(2026-12-19): ' + r.stdout);
  fs.renameSync(path.join(img3, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'), path.join(img4, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'));
  r = reg(); ok(r.status !== 0 && /닫힌 그림 저장소 bestiary-atelier-img-4/.test(r.stdout), '닫힌 넷째 저장소의 새 그림을 못 막음(2026-12-28): ' + r.stdout);
  fs.rmSync(path.join(img4, 'img', 'gumiho_fantasy_bestiary_cine_gloss_r2_f_casual2.webp'));
  r = reg(); ok(r.status === 0, '다섯째에만 새 그림이면 통과: ' + r.stdout);
  r = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), '--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', path.join(tmp, 'none'), '--check'], { encoding: 'utf8', cwd: ROOT });
  ok(r.status !== 0 && /못 받았다/.test(r.stdout), '다섯째 저장소 없이 where 를 지우는 것을 못 막음: ' + r.stdout);
} finally { fs.writeFileSync(dataImg, keep); fs.rmSync(tmp, { recursive: true, force: true }); }

console.log(bad ? 'FAIL ' + bad : 'OK prompt-pack — 틀 ' + n + ' · 채움 · stage');
process.exit(bad ? 1 : 0);
