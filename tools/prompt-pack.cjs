#!/usr/bin/env node
/* 세계 그림 지시문 묶음 — GPT 세션이 그린다(2026-12-04 사용자 「이미지는 gpt쪽에서 만들거야. 다른 공방처럼 몇가지 시안 보고 내가 고르는걸로」).
   도시 공방 tools/prompt-pack.cjs · world-fill-check.cjs 의 세계컷 몫을 이 공방 꼴로 줄였다. 차례는 docs/GPT_WORLD.md.

   세계마다 여섯 장 — 1 · 2 우리 1안(<세계>-prompt.txt 두 번) · 3 · 4 우리 2안(<세계>-prompt2.txt 두 번) · 5 · 6 GPT 설계(<세계>-free.txt 의 [칸]을 채운 글 둘).
   한 신수 = 한 사람이라 얼굴 · 몸 · 머리색 · 성격 · 몸 특징(전승) · 표지의 뜻은 GPT 설계도 그대로 — 바꾸는 것은 [칸] 뿐이다.

   node tools/prompt-pack.cjs build <신수> --out <폴더> [--world <세계>]       지시문 · 기록 바탕 · GPT 설계 주문 · INDEX.md
   node tools/prompt-pack.cjs check <신수> <세계> <채운 글> [--other <다른 채운 글>]   GPT 설계 글이 틀을 지켰나(그리기 전에 꼭)
   node tools/prompt-pack.cjs submit <채운 일상컷 지시문> [--out <파일>]            자유 칸(2026-12-15) — 설계 주문 줄을 뺀 제출본 <파일>-submit.txt. 이 글로 그리고 기록 free_prompt(채운 통째) · submitted_prompt(이 글)
   node tools/prompt-pack.cjs stage <신수> <세계> <png> --design ours1|ours2|gpt1|gpt2 --pack <폴더> [--free <채운 글>]
                                    [--img ../bestiary-atelier-img] [--img2 ../bestiary-atelier-img-2] [--img3 ../bestiary-atelier-img-3] [--img4 ../bestiary-atelier-img-4] [--img5 ../bestiary-atelier-img-5] [--model <모델>] [--by <누가>]
                                                                               고른 한 장 → 둘째 그림 저장소 img/ webp(품질 90) + 첫째 records/<신수>/<세계>.<화풍>-ui.json,
                                                                               그리고 data/img.json 을 다시 쓴다. 같은 이름이 있으면 멈춘다(덮지 않는다)
   node tools/prompt-pack.cjs stage-casual <신수> <세계> <번호> <png> --plan <계획 폴더> [--generation <json>]
                                    [--img ../bestiary-atelier-img] [--img2 ../bestiary-atelier-img-2] [--img3 ../bestiary-atelier-img-3] [--img4 ../bestiary-atelier-img-4] [--img5 ../bestiary-atelier-img-5] [--model <모델>] [--by <누가>]
                                                                               일상컷 한 장(2026-12-05) — 계획기(tools/casual-plan.cjs --out)의 <세계>-casual<번호>.<화풍>-ui.json 을 받아
                                                                               img/<신수>_<세계>_<화풍>_f_casual<번호>.webp + records/<신수>/<세계>-casual<번호>.<화풍>-ui.json.
                                                                               참고 그림(등록된 세계 그림)이 그림 저장소에 있어야 하고 ref_sha256 을 그 파일로 적는다. 크기는 계획의 화면비(2:3 · 1:1 · 3:2).
                                                                               --generation 은 generation 에 더할 것(자유 칸 free_prompt · free_design, 코스프레 cosplay) */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..');
const P = require('../lib/prompt-bestiary.js'), L = require('../lib/look-bestiary.js'), C = require('../lib/prompt-casual-bestiary.js');
const C2 = globalThis.AtelierCasualTreeV2;   /* 자유 설계 제출본 · 검사(2026-12-15) */
const D = JSON.parse(fs.readFileSync(process.env.PACK_DESIGN || path.join(ROOT, 'data', 'bestiary-design.json'), 'utf8'));
const MAX_WORDS = 1050;   /* 2026-12-06 세계마다 화장 · 피부 표시 · 기운 줄(열 신수) — 가장 긴 우리 글 983 */
const TOK = /\[([A-Z_]+)\]/g;

function need(card, world) {
  if (!P.find(D, card)) throw new Error('신수가 없다: ' + card);
  if (P.WORLDS.indexOf(world) < 0) throw new Error('세계는 ' + P.WORLDS.join(' · '));
}
const bare = s => String(s || '').trim().replace(/[.;,\s]+$/, '');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* 채울 칸이 든 틀 — 설계표 사본의 그 세계 칸을 [칸] 으로 바꿔 조립기에 넣고, 낱말 표 글(실루엣 · 노출 · 머리 · 앞머리 · 얼굴)은 조립 뒤에 [칸] 으로.
   2026-12-08 얼굴도 연다(사용자 「GPT 둘 얼굴도 열기」 「머리색도 안마다 다르게」) — 얼굴 다섯 칸 · 눈색 · 입술색 · 화장 · 머리색 · 표정. 나이 · 몸 · 피부 · 성격 · 몸 특징은 박혀 있다.
   얼굴 칸은 낱말 표 글이 쉼표를 품어(「thin, straight brows」) 쌍반점으로 나눈다 */
function template(card, world) {
  const T = JSON.parse(JSON.stringify(D)), c = P.find(T, card), W = c.worlds[world], lore = world === 'lore';
  const X = W.look, S = L.SIL[world][X.sil], face = P.faceLine(c, world, 1);
  Object.assign(W, { role: '[ROLE]', materials: '[MATERIALS]', sharp: '[SHARP]', held: '[HELD]', costume: lore ? '[COSTUME]' : '[DETAILS]',
    colours: '[COLOURS]', scene: '[SCENE]', light: '[LIGHT]', top: '[TOP]', makeup: '[MAKEUP]' });
  W.person.hair = hasAccent(c) ? { main: '[HAIR_MAIN]', accent: '[HAIR_ACCENT]' } : { main: '[HAIR_MAIN]' };
  c.expression = '[EXPRESSION]';
  if (W.frame) W.frame = '[FRAME]';
  delete W.look.chest;   /* 틀은 실루엣 노출 글 그대로에서 [EXPOSURE] 를 뺀다 — GPT 설계의 가슴 재단은 GPT 가 고른다 */
  if (lore) W.exposure = '[EXPOSURE]';
  else Object.assign(W, { head: '[HEAD]', worn: '[WORN]', weapon: '[WEAPON]' });
  const r = P.build(T, card, world, 1);
  if (r.missing.length) throw new Error('설계가 비었다: ' + r.missing.join(', '));
  let t = r.text
    .replace(/\nSeen first in her face: .*/, '')   /* 외형 글 2판의 「먼저 보이는 두 곳」 은 우리 1안 얼굴이다 — GPT 설계는 새 얼굴이라 뺀다(2026-12-28) */
    .replace('Face: ' + face, 'Face: [FACE_SHAPE]; [EYES], fully open with the iris clearly visible; [BROWS]; [NOSE]; [LIPS]; ' + bare(W.person.skin) + '.')
    .replace('[HELD], [EXPRESSION].', '[HELD]; [EXPRESSION].')
    .replace('Silhouette: ' + S.en, 'Silhouette: [SILHOUETTE]')
    .replace(', ' + L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en, ', [HAIRSTYLE], [BANGS]');
  if (!lore) t = t.replace('Exposure (bold): ' + S.exposure, 'Exposure (bold): [EXPOSURE]');
  for (const k of ['FACE_SHAPE', 'EYES', 'LIPS', 'MAKEUP', 'HAIR_MAIN', 'EXPRESSION', 'SILHOUETTE', 'HAIRSTYLE', 'EXPOSURE'])
    if (t.indexOf('[' + k + ']') < 0) throw new Error('틀에 [' + k + '] 가 안 들어갔다 — 조립기 글이 바뀌었나');
  return t;
}
const hasAccent = c => /\{accent\}/.test(c.hair_feature || '');
/* 채운 글을 틀에 대어 [칸] 값을 뽑는다. 틀 밖 글이 한 글자라도 다르면 null */
/* 낱말 표 칸은 표 글을 먼저 대 본다 — 표 글이 쉼표를 품어(「worn half-up, half-down, …」) 그냥 [^\n]+? 이면 첫 쉼표에서 잘린다(2026-12-08). 표 밖 글은 뒤의 [^\n]+? 가 받아 검사가 이름을 대 준다 */
function listRe(world, name) {
  const F = L.FACE, ent = { SILHOUETTE: L.SIL[world], HAIRSTYLE: L.HAIR, BANGS: L.BANGS, FACE_SHAPE: F.face_shape, BROWS: F.brows, NOSE: F.nose, EYES: F.eyes, LIPS: F.lips }[name];
  if (!ent) return '[^\\n]+?';
  const alts = Object.values(ent).map(v => v.en.split('{c}').map(esc).join('[^\\n;]+?')).sort((a, b) => b.length - a.length);
  return '(?:' + alts.join('|') + '|[^\\n]+?)';
}
function readFill(card, world, text) {
  const t = template(card, world), names = [];
  const re = new RegExp('^' + t.split(TOK).map((p, i) => i % 2 ? (names.push(p), '(' + listRe(world, p) + ')') : esc(p)).join('') + '$');
  const m = re.exec(text);
  if (!m) return null;
  const out = {};
  names.forEach((n, i) => { out[n] = m[i + 1]; });
  return out;
}
/* 우리 두 안의 값 — 설계표에서 바로(우리 글은 얼굴 줄 꼴이 틀과 달라 틀에 대지 않는다) */
function oursFill(card, world, v) {
  const c = P.find(D, card), W = c.worlds[world], X = v === 2 ? W.alt : W.look, Pn = P.personOf(c, world, v), St = P.stageOf(c, world, v);
  return { ROLE: bare(St.role), SCENE: bare(St.scene), HELD: bare(St.held), LIGHT: bare(St.light), FRAME: W.frame ? bare(W.frame) : '', COSTUME: bare(v === 2 && X.costume ? X.costume : W.costume), DETAILS: bare(W.costume),
    MAKEUP: bare(P.makeupOf(c, world, v)), EXPRESSION: bare(c.expression), HAIR_MAIN: Pn.hair.main, EYE_COLOR: Pn.eye_color,
    face: { face_shape: Pn.face_shape, eyes: Pn.eyes, brows: Pn.brows, nose: Pn.nose, lips: Pn.lips } };
}

/* 어두운 피부엔 도톰한 입술 · 붉은 립 없음 — tools/bestiary-design.py 와 같은 낱말(2026-12-07) */
const DARK_SKIN = /\b(deep[- ]brown|dark[- ]brown|bronze|ebony|umber|mahogany|espresso|chocolate)\b/i, DARK_NO_LIPS = ['soft_full', 'heart'];
const RED_LIP = /\b(red|crimson|scarlet|cherry|ruby|coral|vermilion|berry|wine|plum|burgundy)\b/i;
const DARK_LIP = /\b(plum|burgundy|wine|oxblood|maroon|bronze|brown|deep red|deep rose|dark|black|crimson|berry)\b/i;
const huesOf = s => C.huesOf(s);
const FACE5 = ['face_shape', 'eyes', 'brows', 'nose', 'lips'];
const sameFace = (a, b) => FACE5.filter(k => a[k] === b[k]).length;

function choices(card, world) {
  const c = P.find(D, card), W = c.worlds[world], lore = world === 'lore', F = L.FACE, dark = DARK_SKIN.test(W.person.skin || '');
  const taken = [W.look.sil, W.alt.sil], htaken = [W.look.hair, W.alt.hair];
  const long = ['unicorn', 'qinglong', 'sphinx', 'wendigo'].indexOf(card) >= 0 || /very long|mane/.test(c.hair_feature);
  return {
    sils: Object.entries(L.SIL[world]).filter(([k]) => taken.indexOf(k) < 0),
    hairs: Object.entries(L.HAIR).filter(([k, v]) => htaken.indexOf(k) < 0 && !(lore && v.lore === false) && !(long && v.len === 'short')),
    bangs: Object.entries(L.BANGS),
    face_shape: Object.entries(F.face_shape), brows: Object.entries(F.brows), nose: Object.entries(F.nose),
    eyes: Object.entries(F.eyes).filter(([k]) => k !== 'monolid' || c.region === 'east'),
    lips: Object.entries(F.lips).filter(([k]) => !(dark && DARK_NO_LIPS.indexOf(k) >= 0)), dark
  };
}
/* 「{c}」 가 든 낱말 표 글에 대어 열쇠와 색을 뽑는다 — 「long almond-shaped hazel eyes」 → [almond, hazel] */
function withColour(list, text) {
  for (const [k, v] of list) {
    const [a, b] = v.en.split('{c}'), m = new RegExp('^' + esc(a) + '(.+?)' + esc(b) + '$').exec(text);
    if (m) return [k, m[1].trim()];
  }
  return null;
}
/* 채운 글의 얼굴 · 색 — 틀 밖이거나 목록 밖이면 그 칸은 null */
function faceOf(card, world, f) {
  const ch = choices(card, world), pick = (list, t) => (list.find(([, v]) => v.en === t) || [null])[0];
  const e = withColour(ch.eyes, f.EYES), l = withColour(ch.lips, f.LIPS);
  return { face_shape: pick(ch.face_shape, f.FACE_SHAPE), eyes: e && e[0], eye_color: e && e[1], brows: pick(ch.brows, f.BROWS), nose: pick(ch.nose, f.NOSE), lips: l && l[0], lip: l && l[1] };
}
const overlap = (a, b) => a.filter(h => b.indexOf(h) >= 0);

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
  else if (!lore && ['cleavage', 'underboob', 'sideboob'].every(k => f.EXPOSURE !== L.chestCut(sil[1].exposure, k))) errs.push('Exposure 는 고른 실루엣(' + sil[0] + ')의 노출 글을 글자 그대로(또는 가슴 재단 언더붑 · 사이드붑으로 바꾼 것)');
  if (!ch.hairs.some(([, v]) => v.en === f.HAIRSTYLE)) errs.push('머리 모양은 주문의 목록에서 우리 1안 · 2안이 아닌 것 하나를 글자 그대로');
  if (!ch.bangs.some(([, v]) => v.en === f.BANGS)) errs.push('앞머리는 주문의 목록에서 글자 그대로');
  const cos = lore ? 'COSTUME' : 'DETAILS';
  for (const k of [cos, 'SCENE', 'ROLE', 'MAKEUP', 'EXPRESSION']) {
    if ([o1[k], o2[k]].indexOf(bare(f[k])) >= 0) errs.push(k + ' 가 우리 설계와 같다 — 새로 짓는다');
  }
  // 얼굴 — 다섯 칸은 목록에서 글자 그대로(눈 · 입술은 {c} 자리에 색), 우리 두 안과 셋 이상 다르게(2026-12-08)
  const fc = faceOf(card, world, f);
  if (!fc.face_shape) errs.push('얼굴형([FACE_SHAPE])은 목록에서 글자 그대로');
  if (!fc.eyes) errs.push('눈([EYES])은 목록 글의 {c} 자리에 눈색을 넣어서' + (P.find(D, card).region === 'east' ? '' : ' — 홑꺼풀(monolid)은 동쪽 신수만'));
  if (!fc.brows) errs.push('눈썹([BROWS])은 목록에서 글자 그대로');
  if (!fc.nose) errs.push('코([NOSE])는 목록에서 글자 그대로');
  if (!fc.lips) errs.push('입술([LIPS])은 목록 글의 {c} 자리에 입술색을 넣어서' + (ch.dark ? ' — 어두운 피부엔 도톰한 · 하트 입술 없이' : ''));
  if (FACE5.every(k => fc[k])) for (const [n, o] of [['1안', o1], ['2안', o2]]) {
    const same = sameFace(fc, o.face); if (same > 2) errs.push('얼굴이 우리 ' + n + '과 ' + same + ' 칸 같다 — 다섯 칸 가운데 셋 이상 다르게');
  }
  if (fc.eye_color) {
    const h = huesOf(fc.eye_color), hit = overlap(h, huesOf(o1.EYE_COLOR).concat(huesOf(o2.EYE_COLOR)));
    if (!h.length) errs.push('눈색에 색 갈래가 안 보인다 — ' + fc.eye_color);
    else if (hit.length) errs.push('눈색이 우리 두 안과 같은 갈래(' + hit.join(' · ') + ') — 우리 ' + o1.EYE_COLOR + ' · ' + o2.EYE_COLOR);
  }
  const hm = huesOf(f.HAIR_MAIN), h1 = huesOf(o1.HAIR_MAIN), h2 = huesOf(o2.HAIR_MAIN);
  if (!hm.length) errs.push('머리 주색([HAIR_MAIN])에 색 갈래가 안 보인다');
  else if (overlap(hm, h1).length) errs.push('머리 주색이 우리 1안(' + o1.HAIR_MAIN + ')과 같은 갈래(' + overlap(hm, h1).join(' · ') + ') — 갈래를 바꾼다');
  else if (hm.join() === h2.join()) errs.push('머리 주색이 우리 2안(' + o2.HAIR_MAIN + ')과 같은 갈래 — 갈래를 바꾼다');
  const lipw = (fc.lip || '') + ' ' + String(f.MAKEUP).split(/[,;]/).filter(y => /\blips?\b|\bgloss\b/.test(y)).join(' ');
  if (DARK_LIP.test(fc.lip || '')) errs.push('입술색이 진하다 — ' + fc.lip);
  if (ch.dark && RED_LIP.test(lipw)) errs.push('어두운 피부에 붉은 입술 말(' + RED_LIP.exec(lipw)[0] + ')');
  if (other) {
    const ob = String(other).replace(/\r/g, '').trim().replace(/^SUMMARY:.*\n+/, ''), of = readFill(card, world, ob);
    if (of) {
      for (const k of ['SILHOUETTE', 'HAIRSTYLE', cos, 'SCENE', 'MAKEUP', 'EXPRESSION']) if (of[k] === f[k]) errs.push(k + ' 가 다른 GPT 설계와 같다');
      const ofc = faceOf(card, world, of);
      if (FACE5.every(k => fc[k] && ofc[k]) && sameFace(fc, ofc) > 2) errs.push('얼굴이 다른 GPT 설계와 ' + sameFace(fc, ofc) + ' 칸 같다 — 셋 이상 다르게');
      if (fc.eye_color && ofc.eye_color && huesOf(fc.eye_color).join() === huesOf(ofc.eye_color).join()) errs.push('눈색이 다른 GPT 설계와 같은 갈래');
      if (hm.length && hm.join() === huesOf(of.HAIR_MAIN).join()) errs.push('머리 주색이 다른 GPT 설계와 같은 갈래');
    }
  }
  for (const [k, v] of Object.entries(f)) if (v.trim().length < 3) errs.push(k + ' 가 비었다');
  if (/\b(girl|girls|teen|teenage|child|children|kid|schoolgirl|loli|nude|naked|topless|bottomless|nipples?)\b/i.test(body)) errs.push('금지 낱말');
  if (/\b(angular|sculpted|hollow(?:ed)?|deep-set|muscular|toned abs|wrinkles|pores)\b/i.test([f[cos], f.ROLE, f.MAKEUP, f.EXPRESSION, f.EYES, f.LIPS].join(' '))) errs.push('실사로 끄는 말');
  if (!lore && /\b(ears?|tail|horns?|wings?|scales?)\b/i.test(f.ROLE) && /growing from/i.test(f.ROLE)) errs.push('다섯 세계는 몸에 돋는 것이 없다');
  const w = P.words(body); if (w > MAX_WORDS) errs.push('너무 길다(' + w + ' 낱말 > ' + MAX_WORDS + ')');
  return errs;
}

/* 안마다의 몫(tools/gpt-deal.cjs) — 채운 글이 어느 안의 몫인지는 얼굴이 가장 많이 맞는 쪽. 다른 GPT 안을 같이 주면 서로 다른 몫이어야 한다.
   check · api-draw free 만 본다(stage 는 틀만 — 몫이 생기기 전에 그려 고른 그림도 올라가게) */
const Deal = require('./gpt-deal.cjs');
const deals = (card, world) => Deal.deal(D, card, world, choices(card, world), [oursFill(card, world, 1), oursFill(card, world, 2)]);
function dealErrors(card, world, text, other) {
  const ds = deals(card, world), clean = t => String(t).replace(/\r/g, '').trim().replace(/^SUMMARY:.*\n+/, '');
  const read = t => { const f = readFill(card, world, clean(t)); if (!f) return null; const fc = faceOf(card, world, f), n = d => Deal.FACE5.filter(k => fc[k] === d.face[k]).length; return { f, fc, d: n(ds[1]) > n(ds[0]) ? ds[1] : ds[0] }; };
  const a = read(text), b = other ? read(other) : null;
  if (!a) return [];   /* 틀이 깨진 것은 fillErrors 가 말한다 */
  const e = Deal.miss(a.d, a.f, a.fc, L.FACE).map(x => 'gpt' + a.d.g + ' 몫 — ' + x);
  if (b && b.d === a.d) e.push('두 GPT 설계가 같은 몫(gpt' + a.d.g + ')을 썼다');
  return e;
}
/* 앞에 고른 GPT 설계 — 같은 세계 최근 여덟 · 같은 신수의 다른 세계. 옆에 그림 저장소 기록이 있을 때만(없으면 빈 줄) */
const RECENT_DIR = path.join(ROOT, '..', 'bestiary-atelier-img', 'records');
function recent(card, world) {
  if (!fs.existsSync(RECENT_DIR)) return [];
  const rows = [], ko = Object.fromEntries(D.creatures.map(c => [c.key, c.ko]));
  for (const k of fs.readdirSync(RECENT_DIR)) for (const w of k === card ? P.WORLDS : [world]) for (const st of [P.STYLE_KEY, P.API_KEY]) {
    const f = path.join(RECENT_DIR, k, w + '.' + st + '-ui.json'); if (!fs.existsSync(f)) continue;
    let r; try { r = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { continue; }
    const g = r.generation || {}, d = r.design || g.design || ''; if (!/^gpt/.test(d) && k !== card) continue;
    const t = [r.prompt || '', g.submitted_prompt || ''].sort((a, b) => b.length - a.length)[0], role = (/reimagined as an adult woman — (.+?)\.(?:\s|$)/.exec(t) || [])[1] || '', sc = (/^World: (.+)$/m.exec(t) || [])[1] || '';
    rows.push({ k, w, at: String(r.imported || g.date || ''), s: '- ' + (ko[k] || k) + ' · ' + D.worlds[w].ko + ': ' + (((L.SIL[w] || {})[r.sil || g.sil] || {}).ko || '') + ' · ' + role.slice(0, 90) + ' · ' + sc.slice(0, 110) });
  }
  const own = rows.filter(x => x.k === card && x.w !== world), near = rows.filter(x => x.k !== card).sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 8);
  return own.length + near.length ? ['## 앞에 고른 그림(이와 닮은 역할 · 장면 · 옷을 피한다)', ...own.map(x => x.s), ...near.map(x => x.s), ''] : [];
}
function freeBrief(card, world) {
  const ds = deals(card, world);
  const c = P.find(D, card), lore = world === 'lore', ch = choices(card, world);
  const o = [oursFill(card, world, 1), oursFill(card, world, 2)];
  const L1 = c.worlds[world].look, L2 = c.worlds[world].alt, F = L.FACE, fk = (g, k) => F[g][k].ko;
  const faceKo = x => fk('face_shape', x.face.face_shape) + ' · ' + fk('eyes', x.face.eyes) + ' · ' + fk('brows', x.face.brows) + ' · ' + fk('nose', x.face.nose) + ' · ' + fk('lips', x.face.lips);
  const banHue = [...new Set(huesOf(o[0].EYE_COLOR).concat(huesOf(o[1].EYE_COLOR)))];
  return [
    '# GPT 설계 주문 — ' + c.ko + ' · ' + D.worlds[world].ko + '(' + world + ') · 시트 5 · 6',
    '',
    '아래 「틀」 을 그대로 두고 **[칸] 만** 영어로 채운 글 둘(gpt1 · gpt2)을 쓴다. 맨 앞은 `SUMMARY: <한 문장>` 과 빈 줄. 다 쓰면 그리기 전에',
    '`node tools/prompt-pack.cjs check ' + card + ' ' + world + ' <gpt2 글> --other <gpt1 글>` (gpt1 도 같은 식으로) — 「맞음」 일 때만 그린다.',
    '',
    '## 지킬 것',
    '- 같은 신수다 — 나이 · 몸 · 피부 · 성격' + (lore ? ' · 몸 특징 줄' : ' · 「몸은 사람」 줄') + '은 틀에 박혀 있다. 고치지 않는다.',
    '- **얼굴은 새 사람으로**(2026-12-08): 아래 몫의 글을 글자 그대로, [EYES] · [LIPS] 는 `{c}` 자리에 눈색 · 입술색을 넣어서. 몫은 다섯 칸 가운데 셋 이상이 우리 1안 · 2안과 다르게, gpt1 · gpt2 끼리도 셋 이상 다르게 나눠 놓았다.',
    '- 눈색은 우리 두 안의 갈래(' + banHue.join(' · ') + ')를 피한다. [HAIR_MAIN] 머리 주색은 우리 1안 갈래(' + huesOf(o[0].HAIR_MAIN).join(' · ') + ')를 피하고 2안(' + o[1].HAIR_MAIN + ')과도 다른 갈래로' +
      (hasAccent(c) ? ', [HAIR_ACCENT] 는 머리 특징의 덧색' : '') + '. gpt1 · gpt2 는 눈색 · 머리 주색 갈래도 서로 다르게.',
    '- [MAKEUP] 화장 한 줄(눈 · 볼 · 입술) — 입술 말은 [LIPS] 색과 맞춘다. [EXPRESSION] 표정 한마디 — 성격 줄에 어울리게, 우리 것(' + o[0].EXPRESSION + ')과 다르게.' +
      (ch.dark ? ' 어두운 피부 — 붉은 · 진한 입술 말 없이.' : ''),
    '- [SILHOUETTE] 는 그 안의 몫에서 하나를 **글자 그대로**' + (lore ? '. [COSTUME] · [EXPOSURE] 는 그 꼴에 맞는 ' + (c.origin || '그 땅') + '의 옷과 노출(과감 — 깊은 목선 · 맨어깨 · 맨허리 · 높은 트임 가운데서)을 새로 쓴다.' : ', [EXPOSURE] 는 그 실루엣의 노출 글을 **글자 그대로** — 가슴 재단을 바꾸려면 그 글에서 「cleavage」 가 든 첫 마디(쉼표 앞까지)를 「' + L.CHEST.underboob.en + '」(언더붑)이나 「' + L.CHEST.sideboob.en + '」(사이드붑)로 바꾸고, 그 마디에서 「cleavage」 뒤 꼬리는 그대로 둔다. [DETAILS] 는 꼴 없는 세부(재질 · 문양 · 장신구, 신수 「' + c.sign + '」 결)만.'),
    '- [HAIRSTYLE] · [BANGS] 도 그 안의 몫에서 글자 그대로. gpt1 · gpt2 는 실루엣 · 머리 모양 · 옷 · 장면이 서로 다르게.',
    lore ? '' : '- [HEAD] · [WORN] · [WEAPON] 은 세 표지 — 뜻은 우리 설계와 같게(머리 장식 · 입는 장비나 머리 · 「' + c.sign + '」을 실은 무기 한 자루), 생김새는 새로. 몸에 돋게 쓰지 않는다.',
    '- [ROLE] 역할 한마디 · [MATERIALS] 재질 빛 · [SHARP] 가장 또렷한 곳 · [HELD] 손에 든 것 · [SCENE] 장면 · [LIGHT] 빛 · [TOP] 머리끝(구도)' + (o[0].FRAME ? ' · [FRAME] 틀 안에 둘 것' : '') + ' — 우리 1안 · 2안과 다르게.',
    '- 그리지 않는 것: 어린 티 · 알몸 · 읽히는 글자 · 실존 캐릭터 · 끔찍한 것 · 실사로 끄는 얼굴 · 몸 말.',
    '',
    '## 우리 두 안(피한다)',
    '- 1안: 실루엣 ' + L.SIL[world][L1.sil].ko + ' · 머리 ' + L.HAIR[L1.hair].ko + ' · 앞머리 ' + L.BANGS[L1.bangs].ko + ' · 얼굴 ' + faceKo(o[0]) + ' · 눈 ' + o[0].EYE_COLOR + ' · 머리색 ' + o[0].HAIR_MAIN,
    '- 2안: 실루엣 ' + L.SIL[world][L2.sil].ko + ' · 머리 ' + L.HAIR[L2.hair].ko + ' · 앞머리 ' + L.BANGS[L2.bangs].ko + ' · 얼굴 ' + faceKo(o[1]) + ' · 눈 ' + o[1].EYE_COLOR + ' · 머리색 ' + o[1].HAIR_MAIN,
    '- 화장 1안: ' + o[0].MAKEUP,
    '- 화장 2안: ' + o[1].MAKEUP,
    ...(o[0].SCENE === o[1].SCENE ? ['- 장면(1 · 2안 같다): ' + o[0].SCENE] : ['- 장면 1안: ' + o[0].SCENE, '- 장면 2안: ' + o[1].SCENE]),
    '- 역할 1안: ' + o[0].ROLE + (o[1].ROLE !== o[0].ROLE ? ' · 2안: ' + o[1].ROLE : ''),
    '',
    ...recent(card, world),
    '## 안마다 받은 몫(2026-12-28 — 고른 GPT 설계 249장이 지킴이 · 기술자 역할, 옥상 · 공중 장면, 보라 눈, 같은 얼굴 두셋에 몰려 있었다)',
    '',
    '몫 안에서 이 신수의 전설에 가장 잘 붙는 것을 고르고, 그 세계 것으로 옮겨 쓴다. 무난한 쪽으로 두루뭉술하게 쓰지 말고 고른 것이 그림에서 한눈에 보이게 쓴다. `check` 가 몫을 본다.',
    '**쓰지 않는 것**: ' + Object.values(Deal.T.ban).map(b => b.ko).join(' · ') + '.',
    '',
    ...ds.flatMap(d => [...Deal.brief(d, L.FACE), '']),
    '## 실루엣 글(고른 것을 글자 그대로)',
    ...ds.flatMap(d => d.sil.map(([k, v]) => '- gpt' + d.g + ' · ' + v.ko + ' `' + k + '`\n  - Silhouette: ' + v.en + (lore ? '' : '\n  - Exposure: ' + v.exposure))),
    '',
    '## 머리 모양 글',
    ...ds.flatMap(d => d.hair.map(([k, v]) => '- gpt' + d.g + ' · ' + v.ko + ': ' + v.en)),
    '',
    '## 앞머리 글',
    ...ds.flatMap(d => d.bangs.map(([k, v]) => '- gpt' + d.g + ' · ' + v.ko + ': ' + v.en)),
    '',
    '## 틀',
    '',
    template(card, world)
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n') + '\n';
}

function uiRecord(card, world, v) {
  const c = P.find(D, card), r = P.build(D, card, world, v), X = c.worlds[world][v === 2 ? 'alt' : 'look'];
  return { creature: card, ko: c.ko, world, world_ko: D.worlds[world].ko, style: P.STYLE_KEY, size: [1024, 1536],
    design: v === 2 ? 'ours2' : 'ours1', sil: X.sil, hair: X.hair, bangs: X.bangs, prompt: r.text };
}

function cmdBuild(o) {
  const card = o._[0], worlds = o.world ? [o.world] : P.WORLDS;
  for (const w of worlds) need(card, w);
  if (!o.out) throw new Error('--out <폴더> 가 필요하다');
  fs.mkdirSync(o.out, { recursive: true });
  const c = P.find(D, card), rows = [];
  for (const w of worlds) {
    for (const v of [1, 2]) {
      const rec = uiRecord(card, w, v), suf = v === 2 ? '2' : '';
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

/* 그림 저장소가 여럿(2026-12-09 사용자 「신수공방 이미지 저장소 2번으로 바꿔줘」 · 2026-12-14 「원소, 신수, 삼국지 공방의 그림 저장소 윗 버전으로 올려줘. pages랑 secret  작업은 다 해놨어.」) —
   2026-12-19 넷째 — 사용자 「img-3처럼 뼈대 깔고 코드 저장소에 연결해줘」. 2026-12-28 다섯째 — 사용자 「신수 이미지 저장소 4번으로 바꿔줘. 저장소는 만들어놨어.」
   새 webp 는 열린 저장소(다섯째 --img5, 기본 ../bestiary-atelier-img-5)의 img/, 둘째 · 셋째 · 넷째(--img2 · --img3 · --img4)는 닫힘(교체만).
   기록은 첫째(--img)의 records/ 한 곳. 같은 이름이 저장소 어디에 있어도 멈춘다. 참고 그림은 다섯째 → 넷째 → 셋째 → 둘째 → 첫째 차례로 찾는다 */
function imgRepos(o) {
  const img = path.resolve(o.img || path.join(ROOT, '..', 'bestiary-atelier-img'));
  const img2 = path.resolve(o.img2 || path.join(ROOT, '..', 'bestiary-atelier-img-2'));
  const img3 = path.resolve(o.img3 || path.join(ROOT, '..', 'bestiary-atelier-img-3'));
  if (!fs.existsSync(path.join(img, 'img'))) throw new Error('--img <그림 저장소> 가 아니다: ' + img);
  if (!fs.existsSync(path.join(img2, 'img'))) throw new Error('--img2 <둘째 그림 저장소> 가 아니다: ' + img2 + ' — 옆에 bestiary-atelier-img-2 를 받는다');
  const img4 = path.resolve(o.img4 || path.join(ROOT, '..', 'bestiary-atelier-img-4'));
  const img5 = path.resolve(o.img5 || path.join(ROOT, '..', 'bestiary-atelier-img-5'));
  if (!fs.existsSync(path.join(img3, 'img'))) throw new Error('--img3 <셋째 그림 저장소> 가 아니다: ' + img3 + ' — 옆에 bestiary-atelier-img-3 을 받는다');
  if (!fs.existsSync(path.join(img4, 'img'))) throw new Error('--img4 <넷째 그림 저장소> 가 아니다: ' + img4 + ' — 옆에 bestiary-atelier-img-4 를 받는다');
  if (!fs.existsSync(path.join(img5, 'img'))) throw new Error('--img5 <다섯째 그림 저장소 — 새 그림> 가 아니다: ' + img5 + ' — 옆에 bestiary-atelier-img-5 를 받는다(2026-12-28 부터 새 그림은 여기)');
  const find = f => [img5, img4, img3, img2, img].map(d => path.join(d, 'img', f)).find(p => fs.existsSync(p)) || null;
  return { img, img2, img3, img4, img5, open: img5, find, regArgs: ['--img', img, '--img2', img2, '--img3', img3, '--img4', img4, '--img5', img5] };
}
function cmdStage(o) {
  const [card, world, png] = o._; need(card, world);
  const design = o.design;
  if (['ours1', 'ours2', 'gpt1', 'gpt2'].indexOf(design) < 0) throw new Error('--design 은 ours1 · ours2 · gpt1 · gpt2');
  const R = imgRepos(o), img = R.img;
  let rec;
  if (design.startsWith('ours')) {
    if (!o.pack) throw new Error('--pack <지시문 묶음 폴더> 가 필요하다');
    rec = JSON.parse(fs.readFileSync(path.join(o.pack, world + '-ui' + (design === 'ours2' ? '2' : '') + '.json'), 'utf8'));
    const now = P.build(D, card, world, design === 'ours2' ? 2 : 1).text;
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
    const fc = faceOf(card, world, f);   // 2026-12-08 GPT 설계의 얼굴 · 색 · 화장 · 표정도 적어 둔다
    rec.person = { face_shape: fc.face_shape, eyes: fc.eyes, brows: fc.brows, nose: fc.nose, lips: fc.lips, eye_color: fc.eye_color, lip: fc.lip,
      hair: Object.assign({ main: f.HAIR_MAIN }, f.HAIR_ACCENT ? { accent: f.HAIR_ACCENT } : {}) };
    rec.makeup = f.MAKEUP; rec.expression = f.EXPRESSION;
  }
  const file = card + '_' + world + '_' + P.STYLE_KEY + '_f.webp';
  const dst = path.join(R.open, 'img', file), recDst = path.join(img, 'records', card, world + '.' + P.STYLE_KEY + '-ui.json');
  const hit = R.find(file) || [recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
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
  console.log('  + ' + path.basename(R.open) + '/img/' + file + ' · ' + path.basename(img) + '/' + path.relative(img, recDst) + ' (' + design + ')');
  const g = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), ...R.regArgs], { encoding: 'utf8', cwd: ROOT });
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
  const R = imgRepos(o), img = R.img;
  /* 화풍 — 기본 지금 판, 2.5 API 로 그린 것은 --style bestiary_api25(계획도 BESTIARY_STYLE=bestiary_api25 로 짠 것, 2026-12-08) */
  const style = o.style || process.env.BESTIARY_STYLE || P.STYLE_KEY;
  if (P.STYLES.indexOf(style) < 0) throw new Error('화풍 열쇠가 아니다: ' + style);
  if (style === P.STYLE_KEY && /2\.5/.test(o.model || '')) throw new Error(o.model + ' 그림을 ' + style + ' 로 올리지 않는다 — --style ' + P.API_KEY);
  const name = world + '-casual' + n + '.' + style + '-ui.json';
  const src = [path.join(o.plan, name), path.join(o.plan, 'plan-' + world, name)].find(f => fs.existsSync(f));
  if (!src) throw new Error('계획 기록이 없다: ' + path.join(o.plan, name));
  const rec = JSON.parse(fs.readFileSync(src, 'utf8'));
  if (rec.card !== card || rec.world !== world) throw new Error('계획 기록의 신수 · 세계가 다르다: ' + rec.card + ' ' + rec.world);
  const refPath = rec.ref && R.find(rec.ref);
  if (!refPath || !fs.existsSync(refPath)) throw new Error('참고 그림(세계 그림)이 그림 저장소에 없다 — 세계 그림부터: ' + (rec.ref || '(ref 없음)'));
  const refSha = crypto.createHash('sha256').update(fs.readFileSync(refPath)).digest('hex');
  if (rec.ref_sha256 && rec.ref_sha256 !== refSha) throw new Error('계획 때 참고 그림과 지금 세계 그림이 다르다(ref_sha256) — 계획을 다시 짠다');
  const size = CASUAL_SIZE[(rec.scene || {}).aspect] || CASUAL_SIZE['2:3'];
  const file = card + '_' + world + '_' + style + '_f_casual' + n + '.webp';
  if (rec.file && rec.file !== file) throw new Error('계획 기록의 파일 이름이 다르다: ' + rec.file);
  const dst = path.join(R.open, 'img', file), recDst = path.join(img, 'records', card, name);
  const hit = R.find(file) || [recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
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
  console.log('  + ' + path.basename(R.open) + '/img/' + file + ' · ' + path.basename(img) + '/' + path.relative(img, recDst));
  const g = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), ...R.regArgs], { encoding: 'utf8', cwd: ROOT });
  process.stdout.write(g.stdout || ''); if (g.status) throw new Error(g.stderr || g.stdout || '등록 실패');
}

function parse(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { o[argv[i].slice(2)] = argv[i + 1]; i++; } else o._.push(argv[i]);
  }
  return o;
}
/* 자유 설계 제출본(2026-12-15 지시문 검토 4묶음, 사용자 「4번 묶음 진행」) — 「…」 를 채운 일상컷 지시문 → 그림 모델에 보낼 글(설계 주문 줄 — 머리 · 피할 최근 장면 · 자주 쓴 소품 · 사건 종류 · 기질 · 옷 갈래 … — 을 뺀 것,
   lib/casual-tree-v2.js freeSubmit). 채운 줄이 빠졌거나 Framing 이 출력과 다른 비율 · 방향을 말하면(freeCheck — 검토 I118) 쓰지 않고 1. 기록: free_prompt = 채운 지시문 통째, submitted_prompt = 이 글 */
function submit(file, out) {
  const text = fs.readFileSync(file, 'utf8').replace(/\s+$/, '');
  if (!/^FREE DESIGN: /m.test(text)) { console.error('FREE DESIGN 덩어리가 없다 — 자유 설계 칸만 제출본을 만든다: ' + file); return 1; }
  const errs = C2.freeCheck(text);
  if (errs.length) { console.error('틀림\n  ' + errs.join('\n  ')); return 1; }
  const sub = C2.freeSubmit(text), dst = out || file.replace(/(\.txt)?$/, '-submit.txt'), w = s => s.split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(dst, sub + '\n');
  console.log('→ ' + dst + ' — ' + w(sub) + ' 낱말(채운 지시문 ' + w(text) + ')');
  return 0;
}
function main() {
  const [cmd, ...rest] = process.argv.slice(2), o = parse(rest);
  if (cmd === 'build') { cmdBuild(o); return 0; }
  if (cmd === 'stage') { cmdStage(o); return 0; }
  if (cmd === 'stage-casual') { cmdStageCasual(o); return 0; }
  if (cmd === 'submit') return submit(o._[0], o.out);
  if (cmd === 'check') {
    const [card, world, file] = o._, text = fs.readFileSync(file, 'utf8');
    const other = o.other ? fs.readFileSync(o.other, 'utf8') : null, errs = fillErrors(card, world, text, other).concat(dealErrors(card, world, text, other));
    console.log(errs.length ? '틀림\n  ' + errs.join('\n  ') : '맞음 — ' + P.words(text) + ' 낱말');
    return errs.length ? 1 : 0;
  }
  console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 20).join('\n'));
  return 2;
}
if (require.main === module) { try { process.exit(main()); } catch (e) { console.error(e.message); process.exit(1); } }
module.exports = { template, readFill, fillErrors, dealErrors, deals, freeBrief, choices, oursFill, faceOf };
