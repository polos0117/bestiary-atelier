/* 조립기 검사 — 모든 신수 × 여섯 세계 × 두 안이 빈 칸 없이 다섯 칸으로 조립되는지, 화풍 글 · 외형 · 실루엣 · 세 표지 · 노출 끝말 · 낱말 수. */
const assert = require('node:assert/strict');
const P = require('../lib/prompt-bestiary.js');
const D = require('../data/bestiary-design.json');

const MAX_WORDS = 1050;   /* 2026-12-06 화장 · 피부 표시 · 기운 줄이 열 신수에(가장 긴 것 983). 앞서 950 — 시네마 화풍 글이 길다 — 사용자가 붙인 구미호 전승 글이 930 낱말(GPT 설계 검사 prompt-pack 한도와 같게) */
let n = 0, most = 0;
assert.deepEqual(P.WORLDS, D.world_order, '조립기와 설계표의 세계 차례가 다르다');
for (const c of D.creatures) {
  for (const w of P.WORLDS) for (const v of [1, 2]) {
    const at = c.key + ' ' + w + ' ' + v + '안';
    const r = P.build(D, c.key, w, v);
    const X = c.worlds[w][v === 2 ? 'alt' : 'look'], L = P.LOOK, Pn = P.personOf(c, w, v);   /* 2안은 다른 사람(2026-12-08 — alt.person 을 1안 위에 얹는다) */
    const v2 = L.lookV(c, w) === 2;
    assert.deepEqual(r.missing, [], at + ': 빈 칸 ' + r.missing.join(','));
    const t = r.text;
    assert.match(t, /^A full-body character image, vertical 2:3 \(1024×1536\): the .+, reimagined as an adult woman — .+\.\n\n1\. STYLE\n/, at + ': 머리 줄');
    for (const h of ['1. STYLE', '2. CHARACTER', '3. COSTUME AND EQUIPMENT — ', '4. SCENE', '5. CONSTRAINTS']) assert(t.includes(h), at + ': 칸 ' + h);
    for (const s of [P.STYLE_HEAD, v2 ? P.faceStyle2(c.people) : P.faceStyle(c.people), P.SKIN, v2 ? L.BODY2[Pn.body].en + L.BODY_TAIL2 : L.BODY[Pn.body].en + L.BODY_TAIL]) assert(t.includes(s), at + ': 화풍 · 몸 글이 빠졌다');
    assert(t.includes('Silhouette: ' + L.SIL[w][X.sil].en), at + ': 그 안의 실루엣');
    assert(t.includes(L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en), at + ': 그 안의 머리 · 앞머리');
    assert(t.includes('Face: ' + P.faceLine(c, w, v)), at + ': 얼굴 줄(그 안의 그 사람)');
    assert(t.includes(L.FACE.face_shape[Pn.face_shape].en + '; '), at + ': 얼굴형(그 안의 그 사람)');
    assert.equal(t.includes('\nSeen first in her face: ' + L.faceKey(Pn) + '.\n'), v2, at + ': 얼굴에서 먼저 보이는 두 곳은 외형 글 2판에만');
    assert(t.includes(P.hairOf(c, w, v)), at + ': 그 안의 머리색');
    if (P.makeupOf(c, w, v)) assert(t.includes('Makeup: ' + P.makeupOf(c, w, v).replace(/\.?$/, '.')), at + ': 그 안의 화장');
    assert(/fully open with the iris clearly visible/.test(t), at + ': 눈 뜸');
    assert(!/\{c\}/.test(t), at + ': 색 자리가 안 채워졌다');
    assert(!/delicately drawn eyelids/.test(t), at + ': 눈꺼풀 말은 뺐다');
    assert(t.includes('Everything stays on by design and symmetrical; intimate areas covered.'), at + ': 노출 끝말');
    assert(/Avoid: .+, a blue tint around the eyes, oily or plastic-looking skin\.$/.test(t), at + ': Avoid 끝');
    assert(!/\.\./.test(t.replace(/\.\.\./g, '')), at + ': 마침표 두 번');
    assert(!/ ,|,,|;;|; ;/.test(t), at + ': 쉼표 · 쌍반점 꼴');
    if (w !== 'lore') assert(t.includes('Exposure (bold): ' + L.chestCut(L.SIL[w][X.sil].exposure, X.chest)), at + ': 다섯 세계 노출은 실루엣에서(가슴 재단을 거쳐)');
    if (X.chest && X.chest !== 'cleavage') assert((t.includes(L.CHEST[X.chest].en) || t.includes(L.CHEST[X.chest].window)) && !/(^|[^o] )cleavage(?! line)/.test(t.split('\n').find(l => l.startsWith('Exposure'))), at + ': 가슴 재단 ' + X.chest + ' 이 노출 줄의 가슴골을 바꿨다');
    if (w === 'lore' && v === 2) assert(t.includes('Costume: ' + c.worlds.lore.alt.costume), at + ': 전승 2안 옷');
    /* 2안 색 구성(2026-12-07) — 1안은 colours 글 그대로, 2안은 colours_alt 가 있으면 주색 · 금속 · 덧색 꼴 */
    const Wc = c.worlds[w], A = v === 2 && Wc.colours_alt;
    if (A) {
      assert(t.includes('Colours: ' + A.main + ' as the dominant colour, with ' + A.rest + (A.metal ? ', ' + A.metal + ' trim' : '') + ' and small accents of ' + A.accent + '.\n'), at + ': 2안 색 구성');
      assert(!t.includes('Colours: ' + Wc.colours), at + ': 2안이 1안 색 글을 쓴다');
    } else assert(t.includes('Colours: ' + Wc.colours + '\n'), at + ': 1안 색 글 그대로');
    if (w === 'lore') {
      assert(/, part of her own body: /.test(t), at + ': 전승은 몸 특징 줄');
      assert(!/Creature motif/.test(t), at + ': 전승엔 세 표지 줄이 없다');
    } else {
      assert(/Creature motif, worn rather than grown: .+; .+\. Her weapon carries the third sign: .+\. Her body is fully human/.test(t), at + ': 세 표지 줄');
      assert(!/part of her own body/.test(t), at + ': 다섯 세계엔 몸 특징이 없다');
    }
    const words = P.words(t);
    assert(words <= MAX_WORDS, at + ': 낱말 ' + words + ' > ' + MAX_WORDS);
    most = Math.max(most, words);
    n++;
  }
}
assert.throws(() => P.build(D, 'gumiho', 'modern'), /없는 세계/);
assert.deepEqual(P.build(D, 'nobody', 'lore').missing, ['creature']);
/* 외형 글 2판(2026-12-28 「2차 말고 1차로 하자」) — 새 신수만, 그려 놓은 신수 · 세계는 옛 글. 얼굴 낱말마다 먼저 보이는 점수가 있다 */
{ const L = P.LOOK, of = k => P.find(D, k);
  assert.equal(L.lookV(of('jacheong'), 'lore'), 1); assert.equal(L.lookV(of('jacheong'), 'mecha'), 2); assert.equal(L.lookV(of('gumiho'), 'lore'), 1); assert.equal(L.lookV(of('golem'), 'lore'), 2);
  for (const f of L.FACE_FIELDS) assert.deepEqual(Object.keys(L.FACE_KEY[f]).sort(), Object.keys(L.FACE[f]).sort(), f + ': FACE_KEY 점수가 빠졌다'); }
const cut = JSON.parse(JSON.stringify(D));
delete cut.creatures[0].worlds.mecha.weapon;
assert.deepEqual(P.build(cut, cut.creatures[0].key, 'mecha').missing, ['mecha.weapon'], '빈 무기는 missing 으로');
const a1 = P.build(D, 'gumiho', 'fantasy', 1).text, a2 = P.build(D, 'gumiho', 'fantasy', 2).text;
assert.notEqual(a1, a2, '1안 · 2안이 같다');
assert.equal(P.build(D, 'gumiho', 'fantasy').text, a1, '안을 안 주면 1안');
/* 2안 = 다른 사람(2026-12-08) — 모든 세계에서 얼굴 줄 · 화장 · 머리색 · 몸이 1안과 다르다. 피부 · 체격은 같다 */
for (const c of D.creatures) for (const w of P.WORLDS) {
  const at = c.key + ' ' + w, p1 = P.personOf(c, w, 1), p2 = P.personOf(c, w, 2);
  assert.notEqual(P.faceLine(c, w, 2), P.faceLine(c, w, 1), at + ': 2안 얼굴이 1안과 같다');
  assert.notEqual(P.makeupOf(c, w, 2), P.makeupOf(c, w, 1), at + ': 2안 화장이 1안과 같다');
  assert.notEqual(P.hairOf(c, w, 2), P.hairOf(c, w, 1), at + ': 2안 머리색이 1안과 같다');
  assert.notEqual(p2.body, p1.body, at + ': 2안 몸이 1안과 같다');
  assert.equal(p2.skin, p1.skin, at + ': 피부는 같은 신수');
  assert.equal(p2.build, p1.build, at + ': 체격 글은 같은 신수');
  assert.equal(c.worlds[w].person.face_shape, p1.face_shape, at + ': personOf 가 설계표를 바꿨다');
}
const noAlt = JSON.parse(JSON.stringify(D)); delete noAlt.creatures[0].worlds.lore.alt.person; delete noAlt.creatures[0].worlds.lore.alt.makeup;
assert.equal(P.faceLine(noAlt.creatures[0], 'lore', 2), P.faceLine(noAlt.creatures[0], 'lore', 1), 'alt.person 이 없으면 2안도 1안 사람(고른 2안 그림 칸)');
console.log('PASS 조립기: ' + n + '장(신수 ' + D.creatures.length + ' × 세계 ' + P.WORLDS.length + ' × 두 안) · 가장 긴 것 ' + most + ' 낱말');
