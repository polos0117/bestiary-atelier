'use strict';
/* GPT 설계(시트 5 · 6)에 안마다 다른 방향을 나눠 준다 — 2026-12-28 사용자 「gpt 설계컷 (5,6번) 도 이전에 설계한 이미지랑 비슷하게 만드는 경우가 많아.
   무난한 조합으로 이제 설계를 하는것 같은데, 이것도 좀 다양화 시켜줬으면 해」. 주문서(prompt-pack freeBrief)가 목록만 주고 「다르게」 라고만 해서 늘 두세 값에 몰렸다.
   표는 data/gpt-deal.json. 몫은 설계표의 신수 차례 × 세계 × 안으로만 정해진다 — 기록 · 폴더를 안 읽어 언제 뽑아도 같고, 검사(prompt-pack check)가 같은 몫을 다시 뽑아 견준다.
   세계마다 섞은 줄을 앞에서부터 떼어 주므로 이어 그리는 신수끼리 몫이 겹치지 않는다. */
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const P = require('../lib/prompt-bestiary.js'), L = P.LOOK, C = require('../lib/prompt-casual-bestiary.js');
const T = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'gpt-deal.json'), 'utf8'));
const FACE5 = ['face_shape', 'eyes', 'brows', 'nose', 'lips'];
const FACE_HARD = ['soft_square', 'diamond', 'long'];   /* 각진 · 긴 얼굴형은 새 칸에 안 준다(2026-12-10, tools/look-spread.py 와 같은 말) */
const ROUND_NO_BODY = ['voluptuous', 'soft_plush'];   /* 이 몸(1안 값이 박힌다)엔 둥근 얼굴을 안 준다 — 얼굴까지 살쪄 보인다(2026-12-29, tools/look-spread.py 와 같은 말) */
const HUES = ['blue', 'green', 'grey', 'brown', 'red', 'pink', 'orange', 'purple', 'teal', 'black'], HAIR_HUES = HUES.concat(['white', 'yellow']);

const num = s => parseInt(crypto.createHash('sha256').update(s).digest('hex').slice(0, 12), 16);
const shuffled = (list, seed, id) => list.slice().sort((a, b) => num(seed + '|' + id(a)) - num(seed + '|' + id(b)));
/* 섞은 줄에서 n 번째 몫 k 개 — 못 쓰는 것은 건너뛰고 뒤에서 채운다 */
function take(list, seed, n, k, ok, id) {
  id = id || (x => (Array.isArray(x) ? x[0] : x.key || x));
  const L0 = shuffled(list, seed, id), out = [];
  for (let i = 0; i < L0.length && out.length < k; i++) { const x = L0[(n * k + i) % L0.length]; if (!ok || ok(x)) out.push(x); }
  return out;
}
/* 전승 실루엣은 땅 옷이라 동쪽 · 그 밖을 나눈다 — 그 쪽 신수가 한 번이라도 쓴 꼴만 */
function loreSils(D, card) {
  const c = P.find(D, card), east = c.region === 'east', s = new Set();
  D.creatures.filter(x => (x.region === 'east') === east).forEach(x => { s.add(x.worlds.lore.look.sil); s.add(x.worlds.lore.alt.sil); });
  return s;
}
/* 두 안의 몫 — ch 는 prompt-pack choices(우리 두 안이 쓴 실루엣 · 머리를 뺀 목록), ours 는 [우리 1안, 2안] 의 값(oursFill) */
function deal(D, card, world, ch, ours) {
  const at = D.creatures.findIndex(c => c.key === card), K = T.pick, out = [], lore = world === 'lore', ls = lore ? loreSils(D, card) : null;
  const eyeNo = new Set(C.huesOf(ours[0].EYE_COLOR).concat(C.huesOf(ours[1].EYE_COLOR))), hairNo = new Set(C.huesOf(ours[0].HAIR_MAIN).concat(C.huesOf(ours[1].HAIR_MAIN)));
  const noRound = ROUND_NO_BODY.includes(D.creatures[at].worlds[world].person.body);
  const dup = (a, b) => FACE5.filter(f => a[f] === b[f]).length;
  for (const g of [0, 1]) {
    const n = at * 2 + g, prev = out[0], w = world + '|', free = (ax, x) => !prev || !prev[ax].some(y => (y.key || y[0] || y) === (x.key || x[0] || x));
    const pick = ax => take(T[ax].filter(r => !r.worlds || r.worlds.includes(world)), w + ax, n, K[ax], x => free(ax, x));
    const d = { g: g + 1 };
    d.sil = take(ch.sils, w + 'sil', n, lore ? K.sil_lore : K.sil, x => free('sil', x) && (!ls || ls.has(x[0])));
    d.hair = take(ch.hairs, w + 'hair', n, K.hair, x => free('hair', x));
    d.bangs = take(ch.bangs, w + 'bangs', n, K.bangs, x => free('bangs', x));
    d.eye_hue = take(HUES, w + 'eye', n, K.eye_hue, x => !eyeNo.has(x) && free('eye_hue', x));
    d.hair_hue = take(HAIR_HUES, w + 'hairhue', n, K.hair_hue, x => !hairNo.has(x) && free('hair_hue', x));
    for (const ax of ['role', 'place', 'light', 'hands', 'tone', 'detail', 'mood']) d[ax] = pick(ax);
    d.lip = take(ch.dark ? T.lip_dark : T.lip, w + 'lip', n, 1)[0];
    /* 얼굴 다섯 칸 — 칸마다 섞은 줄에서 하나씩. 우리 두 안 · 다른 GPT 안과 셋 이상 다를 때까지 한 칸씩 민다 */
    for (let s = 0; s < 400 && !d.face; s++) {
      const F = {}; FACE5.forEach((f, i) => { const l = shuffled(ch[f].map(x => x[0]).filter(k => f !== 'face_shape' || (!FACE_HARD.includes(k) && !(noRound && k === 'round'))), w + f, x => x); F[f] = l[(n + (s ? Math.floor(s / Math.pow(3, i)) : 0)) % l.length]; });
      if (ours.every(o => dup(F, o.face) <= 2) && (!prev || (F.face_shape !== prev.face.face_shape && dup(F, prev.face) <= 2))) d.face = F;
    }
    if (!d.face) throw new Error('얼굴 몫을 못 나눴다: ' + card + ' ' + world);
    out.push(d);
  }
  return out;
}
const HUE_KO = { blue: '파랑', green: '초록', grey: '회색', brown: '갈색', red: '빨강', pink: '분홍', orange: '주황', purple: '보라', teal: '청록', black: '검정', white: '흰 · 은', yellow: '노랑 · 금발' };
/* 주문서에 싣는 글 */
function brief(d, F) {
  const ko = r => r.ko + (r.words ? ' (`' + r.words.join('` · `') + '`)' : ''), one = l => l.map(ko).join(' / ');
  return ['### gpt' + d.g + ' 의 몫',
    '- [FACE_SHAPE] ' + F.face_shape[d.face.face_shape].en, '- [EYES] ' + F.eyes[d.face.eyes].en + ' — 눈색은 ' + d.eye_hue.map(h => HUE_KO[h] + '(' + h + ')').join(' 이나 '),
    '- [BROWS] ' + F.brows[d.face.brows].en, '- [NOSE] ' + F.nose[d.face.nose].en, '- [LIPS] ' + F.lips[d.face.lips].en + ' — 입술색은 ' + d.lip + ' 쪽',
    '- [HAIR_MAIN] ' + d.hair_hue.map(h => HUE_KO[h] + '(' + h + ')').join(' 이나 '),
    '- [HAIRSTYLE] 이 가운데 하나: ' + d.hair.map(x => x[1].ko).join(' / '), '- [BANGS] 이 가운데 하나: ' + d.bangs.map(x => x[1].ko).join(' / '),
    '- [SILHOUETTE] 이 가운데 하나: ' + d.sil.map(x => x[1].ko + ' `' + x[0] + '`').join(' / '),
    '- [ROLE] 이 가운데 하나: ' + one(d.role), '- [SCENE] 이 가운데 하나 — 괄호 안 영어 낱말 하나를 꼭 넣는다: ' + one(d.place),
    '- [LIGHT] 이 가운데 하나 — 괄호 안 영어 낱말 하나를 꼭 넣는다: ' + one(d.light), '- [HELD] 이 가운데 하나(두 손 다): ' + one(d.hands),
    '- [COLOURS] 이 가운데 하나: ' + one(d.tone), '- 옷 세부의 주인공 하나: ' + one(d.detail), '- [EXPRESSION] 이 가운데 하나(입은 다문다 · 과장 없이): ' + one(d.mood)];
}
const has = (rows, t) => rows.some(r => r.words.some(w => new RegExp('\\b' + w.replace(/[- ]/g, '[- ]') + '(?:s|es)?\\b', 'i').test(t)));
/* 채운 글(readFill 값 f · 얼굴 fc)이 그 안의 몫을 지켰나 */
function miss(d, f, fc, F) {
  const e = [], T1 = s => String(s || '');
  FACE5.forEach(k => { if (fc[k] !== d.face[k]) e.push('얼굴 ' + k + ' 은 몫(' + F[k][d.face[k]].ko + ')으로'); });
  if (!C.huesOf(fc.eye_color).some(h => d.eye_hue.includes(h))) e.push('눈색은 몫의 갈래(' + d.eye_hue.map(h => HUE_KO[h]).join(' · ') + ')로 — 지금 ' + fc.eye_color);
  if (!C.huesOf(f.HAIR_MAIN).some(h => d.hair_hue.includes(h))) e.push('머리 주색은 몫의 갈래(' + d.hair_hue.map(h => HUE_KO[h]).join(' · ') + ')로 — 지금 ' + f.HAIR_MAIN);
  if (!d.sil.some(x => x[1].en === f.SILHOUETTE)) e.push('실루엣은 몫(' + d.sil.map(x => x[1].ko).join(' · ') + ') 가운데서');
  if (!d.hair.some(x => x[1].en === f.HAIRSTYLE)) e.push('머리 모양은 몫(' + d.hair.map(x => x[1].ko).join(' · ') + ') 가운데서');
  if (!d.bangs.some(x => x[1].en === f.BANGS)) e.push('앞머리는 몫(' + d.bangs.map(x => x[1].ko).join(' · ') + ') 가운데서');
  if (!has(d.place, T1(f.SCENE))) e.push('장면은 몫(' + d.place.map(r => r.ko).join(' · ') + ') 가운데서 — 그 영어 낱말이 없다');
  if (!has(d.light, T1(f.LIGHT))) e.push('빛은 몫(' + d.light.map(r => r.ko).join(' · ') + ') 가운데서 — 그 영어 낱말이 없다');
  for (const [k, F1] of [['role', f.ROLE], ['scene', f.SCENE], ['light', f.LIGHT], ['held', f.HELD]]) { const m = new RegExp(T.ban[k].re, 'i').exec(T1(F1)); if (m) e.push(T.ban[k].ko + ' — 「' + m[0] + '」 을 뺀다'); }
  return e;
}
module.exports = { T, deal, brief, miss, FACE5, HUE_KO };
