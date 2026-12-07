#!/usr/bin/env node
/* 세계 그림 지시문 묶음 — GPT 세션이 그린다(2026-12-04 사용자 「이미지는 gpt쪽에서 만들거야. 다른 공방처럼 몇가지 시안 보고 내가 고르는걸로」).
   도시 공방 tools/prompt-pack.cjs · world-fill-check.cjs 의 세계컷 몫을 이 공방 꼴로 줄였다. 차례는 docs/GPT_WORLD.md.

   세계마다 여섯 장 — 1 · 2 우리 1안(<세계>-prompt.txt 두 번) · 3 · 4 우리 2안(<세계>-prompt2.txt 두 번) · 5 · 6 GPT 설계(<세계>-free.txt 의 [칸]을 채운 글 둘).
   한 신수 = 한 사람이라 얼굴 · 몸 · 머리색 · 성격 · 몸 특징(전승) · 표지의 뜻은 GPT 설계도 그대로 — 바꾸는 것은 [칸] 뿐이다.

   node tools/prompt-pack.cjs build <신수> --out <폴더> [--world <세계>]       지시문 · 기록 바탕 · GPT 설계 주문 · INDEX.md
   node tools/prompt-pack.cjs check <신수> <세계> <채운 글> [--other <다른 채운 글>]   GPT 설계 글이 틀을 지켰나(그리기 전에 꼭)
   node tools/prompt-pack.cjs stage <신수> <세계> <png> --design ours1|ours2|gpt1|gpt2 --pack <폴더> [--free <채운 글>]
                                    [--img ../bestiary-atelier-img] [--model <모델>] [--by <누가>]
                                                                               고른 한 장 → 그림 저장소 img/ webp(품질 90) + records/<신수>/<세계>.<화풍>-ui.json,
                                                                               그리고 data/img.json 을 다시 쓴다. 같은 이름이 있으면 멈춘다(덮지 않는다)
   node tools/prompt-pack.cjs stage-casual <신수> <세계> <번호> <png> --plan <계획 폴더> [--generation <json>]
                                    [--img ../bestiary-atelier-img] [--model <모델>] [--by <누가>]
                                                                               일상컷 한 장(2026-12-05) — 계획기(tools/casual-plan.cjs --out)의 <세계>-casual<번호>.<화풍>-ui.json 을 받아
                                                                               img/<신수>_<세계>_<화풍>_f_casual<번호>.webp + records/<신수>/<세계>-casual<번호>.<화풍>-ui.json.
                                                                               참고 그림(등록된 세계 그림)이 그림 저장소에 있어야 하고 ref_sha256 을 그 파일로 적는다. 크기는 계획의 화면비(2:3 · 1:1 · 3:2).
                                                                               --generation 은 generation 에 더할 것(자유 칸 free_prompt · free_design, 코스프레 cosplay) */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..');
const P = require('../lib/prompt-bestiary.js'), L = require('../lib/look-bestiary.js');
const D = JSON.parse(fs.readFileSync(process.env.PACK_DESIGN || path.join(ROOT, 'data', 'bestiary-design.json'), 'utf8'));
const MAX_WORDS = 1050;   /* 2026-12-06 세계마다 화장 · 피부 표시 · 기운 줄(열 신수) — 가장 긴 우리 글 983 */
const TOK = /\[([A-Z_]+)\]/g;

function need(card, world) {
  if (!P.find(D, card)) throw new Error('신수가 없다: ' + card);
  if (P.WORLDS.indexOf(world) < 0) throw new Error('세계는 ' + P.WORLDS.join(' · '));
}
const bare = s => String(s || '').trim().replace(/[.;,\s]+$/, '');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* 채울 칸이 든 틀 — 설계표 사본의 그 세계 칸을 [칸] 으로 바꿔 조립기에 넣고, 낱말 표 글(실루엣 · 노출 · 머리 · 앞머리)은 조립 뒤에 [칸] 으로 */
function template(card, world) {
  const T = JSON.parse(JSON.stringify(D)), c = P.find(T, card), W = c.worlds[world], lore = world === 'lore';
  const X = W.look, S = L.SIL[world][X.sil];
  Object.assign(W, { role: '[ROLE]', materials: '[MATERIALS]', sharp: '[SHARP]', held: '[HELD]', costume: lore ? '[COSTUME]' : '[DETAILS]',
    colours: '[COLOURS]', scene: '[SCENE]', light: '[LIGHT]', top: '[TOP]' });
  if (W.frame) W.frame = '[FRAME]';
  if (lore) W.exposure = '[EXPOSURE]';
  else Object.assign(W, { head: '[HEAD]', worn: '[WORN]', weapon: '[WEAPON]' });
  const r = P.build(T, card, world, 1);
  if (r.missing.length) throw new Error('설계가 비었다: ' + r.missing.join(', '));
  let t = r.text
    .replace('Silhouette: ' + S.en, 'Silhouette: [SILHOUETTE]')
    .replace(', ' + L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en, ', [HAIRSTYLE], [BANGS]');
  if (!lore) t = t.replace('Exposure (bold): ' + S.exposure, 'Exposure (bold): [EXPOSURE]');
  return t;
}
/* 채운 글을 틀에 대어 [칸] 값을 뽑는다. 틀 밖 글이 한 글자라도 다르면 null */
function readFill(card, world, text) {
  const t = template(card, world), names = [];
  const re = new RegExp('^' + t.split(TOK).map((p, i) => i % 2 ? (names.push(p), '([^\\n]+?)') : esc(p)).join('') + '$');
  const m = re.exec(text);
  if (!m) return null;
  const out = {};
  names.forEach((n, i) => { out[n] = m[i + 1]; });
  return out;
}
/* 우리 두 안의 칸 값 — 같은 꼴로 뽑아 견준다 */
function oursFill(card, world, v) { return readFill(card, world, P.build(D, card, world, v).text); }

function choices(card, world) {
  const c = P.find(D, card), W = c.worlds[world], lore = world === 'lore';
  const taken = [W.look.sil, W.alt.sil], htaken = [W.look.hair, W.alt.hair];
  const long = ['unicorn', 'qinglong', 'sphinx', 'wendigo'].indexOf(card) >= 0 || /very long|mane/.test(c.hair_feature);
  return {
    sils: Object.entries(L.SIL[world]).filter(([k]) => taken.indexOf(k) < 0),
    hairs: Object.entries(L.HAIR).filter(([k, v]) => htaken.indexOf(k) < 0 && !(lore && v.lore === false) && !(long && v.len === 'short')),
    bangs: Object.entries(L.BANGS)
  };
}

function fillErrors(card, world, text, other) {
  need(card, world);
  const errs = [], lore = world === 'lore', raw = String(text).replace(/\r/g, '').trim();
  const sm = /^SUMMARY: (.{10,})\n\n/.exec(raw);
  if (!sm) errs.push('맨 앞에 「SUMMARY: 한 문장」 과 빈 줄이 없다');
  const body = raw.replace(/^SUMMARY:.*\n+/, '');
  if (/\[[A-Z_]+\]/.test(body)) errs.push('안 채운 [칸] 이 남았다: ' + body.match(/\[[A-Z_]+\]/g).join(' '));
  const f = readFill(card, world, body);
  if (!f) { errs.push('[칸] 밖의 글이 바뀌었다 — 주문(-free.txt)의 글을 그대로 두고 [칸] 만 채운다'); return errs; }
  const ch = choices(card, world), o1 = oursFill(card, world, 1), o2 = oursFill(card, world, 2);
  const sil = ch.sils.find(([, v]) => v.en === f.SILHOUETTE);
  if (!sil) errs.push('Silhouette 는 주문의 실루엣 목록에서 우리 1안 · 2안이 아닌 것 하나를 글자 그대로');
  else if (!lore && f.EXPOSURE !== sil[1].exposure) errs.push('Exposure 는 고른 실루엣(' + sil[0] + ')의 노출 글을 글자 그대로');
  if (!ch.hairs.some(([, v]) => v.en === f.HAIRSTYLE)) errs.push('머리 모양은 주문의 목록에서 우리 1안 · 2안이 아닌 것 하나를 글자 그대로');
  if (!ch.bangs.some(([, v]) => v.en === f.BANGS)) errs.push('앞머리는 주문의 목록에서 글자 그대로');
  const cos = lore ? 'COSTUME' : 'DETAILS';
  for (const k of [cos, 'SCENE', 'ROLE']) {
    if ([o1[k], o2[k]].indexOf(f[k]) >= 0) errs.push(k + ' 가 우리 설계와 같다 — 새로 짓는다');
  }
  if (other) {
    const ob = String(other).replace(/\r/g, '').trim().replace(/^SUMMARY:.*\n+/, ''), of = readFill(card, world, ob);
    if (of) for (const k of ['SILHOUETTE', 'HAIRSTYLE', cos, 'SCENE']) if (of[k] === f[k]) errs.push(k + ' 가 다른 GPT 설계와 같다');
  }
  for (const [k, v] of Object.entries(f)) if (v.trim().length < 3) errs.push(k + ' 가 비었다');
  if (/\b(girl|girls|teen|teenage|child|children|kid|schoolgirl|loli|nude|naked|topless|bottomless|nipples?)\b/i.test(body)) errs.push('금지 낱말');
  if (/\b(angular|sculpted|muscular|toned abs|wrinkles|pores)\b/i.test(f[cos] + ' ' + f.ROLE)) errs.push('실사로 끄는 말');
  if (!lore && /\b(ears?|tail|horns?|wings?|scales?)\b/i.test(f.ROLE) && /growing from/i.test(f.ROLE)) errs.push('다섯 세계는 몸에 돋는 것이 없다');
  const w = P.words(body); if (w > MAX_WORDS) errs.push('너무 길다(' + w + ' 낱말 > ' + MAX_WORDS + ')');
  return errs;
}

function freeBrief(card, world) {
  const c = P.find(D, card), lore = world === 'lore', ch = choices(card, world);
  const o = [oursFill(card, world, 1), oursFill(card, world, 2)];
  const L1 = c.worlds[world].look, L2 = c.worlds[world].alt;
  return [
    '# GPT 설계 주문 — ' + c.ko + ' · ' + D.worlds[world].ko + '(' + world + ') · 시트 5 · 6',
    '',
    '아래 「틀」 을 그대로 두고 **[칸] 만** 영어로 채운 글 둘(gpt1 · gpt2)을 쓴다. 맨 앞은 `SUMMARY: <한 문장>` 과 빈 줄. 다 쓰면 그리기 전에',
    '`node tools/prompt-pack.cjs check ' + card + ' ' + world + ' <gpt2 글> --other <gpt1 글>` (gpt1 도 같은 식으로) — 「맞음」 일 때만 그린다.',
    '',
    '## 지킬 것',
    '- 같은 사람이다 — 얼굴 · 몸 · 머리색 · 성격' + (lore ? ' · 몸 특징 줄' : ' · 「몸은 사람」 줄') + '은 틀에 박혀 있다. 고치지 않는다.',
    '- [SILHOUETTE] 는 아래 실루엣 목록에서 하나를 **글자 그대로**' + (lore ? '. [COSTUME] · [EXPOSURE] 는 그 꼴에 맞는 ' + (c.origin || '그 땅') + '의 옷과 노출(과감 — 깊은 목선 · 맨어깨 · 맨허리 · 높은 트임 가운데서)을 새로 쓴다.' : ', [EXPOSURE] 는 그 실루엣의 노출 글을 **글자 그대로**. [DETAILS] 는 꼴 없는 세부(재질 · 문양 · 장신구, 신수 「' + c.sign + '」 결)만.'),
    '- [HAIRSTYLE] 은 머리 목록에서, [BANGS] 는 앞머리 목록에서 글자 그대로. gpt1 · gpt2 는 실루엣 · 머리 모양 · 옷 · 장면이 서로 다르게.',
    lore ? '' : '- [HEAD] · [WORN] · [WEAPON] 은 세 표지 — 뜻은 우리 설계와 같게(머리 장식 · 입는 장비나 머리 · 「' + c.sign + '」을 실은 무기 한 자루), 생김새는 새로. 몸에 돋게 쓰지 않는다.',
    '- [ROLE] 역할 한마디 · [MATERIALS] 재질 빛 · [SHARP] 가장 또렷한 곳 · [HELD] 손에 든 것 · [SCENE] 장면 · [LIGHT] 빛 · [TOP] 머리끝(구도)' + (o[0] && o[0].FRAME ? ' · [FRAME] 틀 안에 둘 것' : '') + ' — 우리 1안 · 2안과 다르게.',
    '- 그리지 않는 것: 어린 티 · 알몸 · 읽히는 글자 · 실존 캐릭터 · 끔찍한 것 · 실사로 끄는 얼굴 · 몸 말.',
    '',
    '## 우리 두 안(피한다)',
    '- 1안: 실루엣 ' + L.SIL[world][L1.sil].ko + ' · 머리 ' + L.HAIR[L1.hair].ko + ' · 앞머리 ' + L.BANGS[L1.bangs].ko,
    '- 2안: 실루엣 ' + L.SIL[world][L2.sil].ko + ' · 머리 ' + L.HAIR[L2.hair].ko + ' · 앞머리 ' + L.BANGS[L2.bangs].ko,
    '- 장면(1 · 2안 같다): ' + o[0].SCENE,
    '',
    '## 실루엣 목록(하나를 글자 그대로)',
    ...ch.sils.map(([k, v]) => '- ' + v.ko + ' `' + k + '`\n  - Silhouette: ' + v.en + (lore ? '' : '\n  - Exposure: ' + v.exposure)),
    '',
    '## 머리 모양 목록',
    ...ch.hairs.map(([k, v]) => '- ' + v.ko + ': ' + v.en),
    '',
    '## 앞머리 목록',
    ...ch.bangs.map(([k, v]) => '- ' + v.ko + ': ' + v.en),
    '',
    '## 틀',
    '',
    template(card, world)
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n') + '\n';
}

function uiRecord(card, world, v, wardrobe) {
  const c = P.find(D, card), r = P.build(D, card, world, v, { wardrobe }), X = c.worlds[world][v === 2 ? 'alt' : 'look'];
  return { creature: card, ko: c.ko, world, world_ko: D.worlds[world].ko, style: P.STYLE_KEY, size: [1024, 1536],
    design: v === 2 ? 'ours2' : 'ours1', sil: X.sil, hair: X.hair, bangs: X.bangs, ...(r.worldWardrobe ? { worldWardrobe: r.worldWardrobe } : {}), prompt: r.text };
}

function cmdBuild(o) {
  const card = o._[0], worlds = o.world ? [o.world] : P.WORLDS;
  for (const w of worlds) need(card, w);
  if (!o.out) throw new Error('--out <폴더> 가 필요하다');
  fs.mkdirSync(o.out, { recursive: true });
  const c = P.find(D, card), rows = [], prepared = {};
  for (const w of worlds) for (const v of [1, 2]) {
    const oldPath = path.join(o.out, w + '-ui' + (v === 2 ? '2' : '') + '.json');
    const previous = fs.existsSync(oldPath) ? JSON.parse(fs.readFileSync(oldPath, 'utf8')) : null;
    prepared[w + v] = uiRecord(card, w, v, o.wardrobe || (previous ? previous.worldWardrobe || null : 'auto'));
  }
  for (const w of worlds) {
    for (const v of [1, 2]) {
      const suf = v === 2 ? '2' : '', rec = prepared[w + v];
      fs.writeFileSync(path.join(o.out, w + '-prompt' + suf + '.txt'), rec.prompt + '\n');
      fs.writeFileSync(path.join(o.out, w + '-ui' + suf + '.json'), JSON.stringify(rec, null, 1) + '\n');
    }
    fs.writeFileSync(path.join(o.out, w + '-free.txt'), freeBrief(card, w));
    const X = c.worlds[w];
    rows.push('| ' + D.worlds[w].ko + ' | 1 · 2 `' + w + '-prompt.txt` (' + L.SIL[w][X.look.sil].ko + ') | 3 · 4 `' + w + '-prompt2.txt` (' + L.SIL[w][X.alt.sil].ko +
      ') | 5 · 6 `' + w + '-free.txt` 를 채운 `' + w + '-gpt1.txt` · `' + w + '-gpt2.txt` |');
  }
  fs.writeFileSync(path.join(o.out, 'INDEX.md'), ['# ' + c.ko + '(' + card + ') 세계컷 여섯 장', '',
    '세계마다 여섯 장을 그려 시트로 보이고 멈춘다 — 사람이 번호를 고른다. 차례는 docs/GPT_WORLD.md.', '',
    '| 세계 | 우리 1안 | 우리 2안 | GPT 설계 |', '|---|---|---|---|', ...rows, ''].join('\n'));
  console.log(c.ko + ' · ' + worlds.length + ' 세계 → ' + o.out);
}

function cmdStage(o) {
  const [card, world, png] = o._; need(card, world);
  const design = o.design;
  if (['ours1', 'ours2', 'gpt1', 'gpt2'].indexOf(design) < 0) throw new Error('--design 은 ours1 · ours2 · gpt1 · gpt2');
  const img = path.resolve(o.img || path.join(ROOT, '..', 'bestiary-atelier-img'));
  if (!fs.existsSync(path.join(img, 'img'))) throw new Error('--img <그림 저장소> 가 아니다: ' + img);
  let rec;
  if (design.startsWith('ours')) {
    if (!o.pack) throw new Error('--pack <지시문 묶음 폴더> 가 필요하다');
    rec = JSON.parse(fs.readFileSync(path.join(o.pack, world + '-ui' + (design === 'ours2' ? '2' : '') + '.json'), 'utf8'));
    const now = P.build(D, card, world, design === 'ours2' ? 2 : 1, { wardrobe: rec.worldWardrobe }).text;
    if (rec.prompt !== now) throw new Error('묶음의 지시문이 지금 설계표와 다르다 — build 를 다시 돌리고 그 지시문으로 그린 그림인지 본다');
  } else {
    if (!o.free) throw new Error('GPT 설계는 --free <채운 글> 이 필요하다');
    const text = fs.readFileSync(o.free, 'utf8'), errs = fillErrors(card, world, text);
    if (errs.length) throw new Error('GPT 설계 글이 틀을 안 지켰다:\n  ' + errs.join('\n  '));
    const body = text.replace(/\r/g, '').trim().replace(/^SUMMARY:.*\n+/, ''), f = readFill(card, world, body);
    const sil = Object.entries(L.SIL[world]).find(([, v]) => v.en === f.SILHOUETTE)[0];
    const hair = Object.entries(L.HAIR).find(([, v]) => v.en === f.HAIRSTYLE)[0];
    const bangs = Object.entries(L.BANGS).find(([, v]) => v.en === f.BANGS)[0];
    rec = { creature: card, ko: P.find(D, card).ko, world, world_ko: D.worlds[world].ko, style: P.STYLE_KEY, size: [1024, 1536],
      design, sil, hair, bangs, prompt: body, summary: /^SUMMARY:\s*(.+)$/m.exec(text)[1].trim() };
  }
  const file = card + '_' + world + '_' + P.STYLE_KEY + '_f.webp';
  const dst = path.join(img, 'img', file), recDst = path.join(img, 'records', card, world + '.' + P.STYLE_KEY + '-ui.json');
  const hit = [dst, recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
  const r = cp.spawnSync('python3', ['-c', `import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
assert im.size==(1024,1536), '크기가 %s — 1024×1536 이어야 한다' % (im.size,)
im.save(sys.argv[2],'WEBP',quality=90,method=6)`, png, dst], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  rec.file = file;
  rec.generation = { design, model: o.model || null, by: o.by || null, png_sha256: crypto.createHash('sha256').update(fs.readFileSync(png)).digest('hex'), webp: { quality: 90 } };
  rec.imported = new Date().toISOString().slice(0, 10);
  fs.mkdirSync(path.dirname(recDst), { recursive: true });
  fs.writeFileSync(recDst, JSON.stringify(rec, null, 1) + '\n');
  console.log('  + img/' + file + ' · ' + path.relative(img, recDst) + ' (' + design + ')');
  const g = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), '--img', img], { encoding: 'utf8', cwd: ROOT });
  process.stdout.write(g.stdout || ''); if (g.status) throw new Error(g.stderr || g.stdout || '등록 실패');
}

/* 일상컷 한 장 올리기(2026-12-05) — 계획 기록 그대로 + generation(모델 · 누가 · png_sha256 · ref_sha256 · webp). 덮지 않는다 */
const CASUAL_SIZE = { '2:3': [1024, 1536], '1:1': [1024, 1024], '3:2': [1536, 1024] };
function cmdStageCasual(o) {
  const [card, world, nStr, png] = o._, n = Number(nStr);
  if (!P.find(D, card)) throw new Error('없는 신수: ' + card);
  if (P.WORLDS.indexOf(world) < 0) throw new Error('없는 세계: ' + world);
  if (!(n >= 1) || !png || !fs.existsSync(png)) throw new Error('stage-casual <신수> <세계> <번호> <png> --plan <계획 폴더>');
  if (!o.plan) throw new Error('--plan <계획 폴더>(casual-plan --out 의 plan-<세계> 또는 그 폴더)가 필요하다');
  const img = path.resolve(o.img || path.join(ROOT, '..', 'bestiary-atelier-img'));
  if (!fs.existsSync(path.join(img, 'img'))) throw new Error('--img <그림 저장소> 가 아니다: ' + img);
  const name = world + '-casual' + n + '.' + P.STYLE_KEY + '-ui.json';
  const src = [path.join(o.plan, name), path.join(o.plan, 'plan-' + world, name)].find(f => fs.existsSync(f));
  if (!src) throw new Error('계획 기록이 없다: ' + path.join(o.plan, name));
  const rec = JSON.parse(fs.readFileSync(src, 'utf8'));
  if (rec.card !== card || rec.world !== world) throw new Error('계획 기록의 신수 · 세계가 다르다: ' + rec.card + ' ' + rec.world);
  const refPath = rec.ref && path.join(img, 'img', rec.ref);
  if (!refPath || !fs.existsSync(refPath)) throw new Error('참고 그림(세계 그림)이 그림 저장소에 없다 — 세계 그림부터: ' + (rec.ref || '(ref 없음)'));
  const refSha = crypto.createHash('sha256').update(fs.readFileSync(refPath)).digest('hex');
  if (rec.ref_sha256 && rec.ref_sha256 !== refSha) throw new Error('계획 때 참고 그림과 지금 세계 그림이 다르다(ref_sha256) — 계획을 다시 짠다');
  const size = CASUAL_SIZE[(rec.scene || {}).aspect] || CASUAL_SIZE['2:3'];
  const file = card + '_' + world + '_' + P.STYLE_KEY + '_f_casual' + n + '.webp';
  if (rec.file && rec.file !== file) throw new Error('계획 기록의 파일 이름이 다르다: ' + rec.file);
  const dst = path.join(img, 'img', file), recDst = path.join(img, 'records', card, name);
  const hit = [dst, recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
  const r = cp.spawnSync('python3', ['-c', `import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
want=(int(sys.argv[3]),int(sys.argv[4]))
assert im.size==want, '크기가 %s — 계획의 화면비는 %s' % (im.size,want)
im.save(sys.argv[2],'WEBP',quality=90,method=6)`, png, dst, String(size[0]), String(size[1])], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  const extra = o.generation ? JSON.parse(fs.readFileSync(o.generation, 'utf8')) : {};
  rec.file = file; rec.ref_sha256 = refSha;
  rec.generation = Object.assign({ model: o.model || null, by: o.by || null, png_sha256: crypto.createHash('sha256').update(fs.readFileSync(png)).digest('hex'), ref_sha256: refSha, webp: { quality: 90 } }, extra);
  rec.imported = new Date().toISOString().slice(0, 10);
  fs.mkdirSync(path.dirname(recDst), { recursive: true });
  fs.writeFileSync(recDst, JSON.stringify(rec, null, 1) + '\n');
  console.log('  + img/' + file + ' · ' + path.relative(img, recDst));
  const g = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), '--img', img], { encoding: 'utf8', cwd: ROOT });
  process.stdout.write(g.stdout || ''); if (g.status) throw new Error(g.stderr || g.stdout || '등록 실패');
}

function parse(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { o[argv[i].slice(2)] = argv[i + 1]; i++; } else o._.push(argv[i]);
  }
  return o;
}
function main() {
  const [cmd, ...rest] = process.argv.slice(2), o = parse(rest);
  if (cmd === 'build') { cmdBuild(o); return 0; }
  if (cmd === 'stage') { cmdStage(o); return 0; }
  if (cmd === 'stage-casual') { cmdStageCasual(o); return 0; }
  if (cmd === 'check') {
    const [card, world, file] = o._, text = fs.readFileSync(file, 'utf8');
    const errs = fillErrors(card, world, text, o.other ? fs.readFileSync(o.other, 'utf8') : null);
    console.log(errs.length ? '틀림\n  ' + errs.join('\n  ') : '맞음 — ' + P.words(text) + ' 낱말');
    return errs.length ? 1 : 0;
  }
  console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 20).join('\n'));
  return 2;
}
if (require.main === module) { try { process.exit(main()); } catch (e) { console.error(e.message); process.exit(1); } }
module.exports = { template, readFill, fillErrors, freeBrief, choices };
