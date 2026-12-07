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
    const X = c.worlds[w][v === 2 ? 'alt' : 'look'], L = P.LOOK;
    assert.deepEqual(r.missing, [], at + ': 빈 칸 ' + r.missing.join(','));
    const t = r.text;
    assert.match(t, /^A full-body character image, vertical 2:3 \(1024×1536\): the .+, reimagined as an adult woman — .+\.\n\n1\. STYLE\n/, at + ': 머리 줄');
    for (const h of ['1. STYLE', '2. CHARACTER', '3. COSTUME AND EQUIPMENT — ', '4. SCENE', '5. CONSTRAINTS']) assert(t.includes(h), at + ': 칸 ' + h);
    for (const s of [P.STYLE_HEAD, P.faceStyle(c.people), P.SKIN, L.BODY[c.worlds[w].person.body].en + L.BODY_TAIL]) assert(t.includes(s), at + ': 화풍 · 몸 글이 빠졌다');
    assert(t.includes('Silhouette: ' + L.SIL[w][X.sil].en), at + ': 그 안의 실루엣');
    assert(t.includes(L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en), at + ': 그 안의 머리 · 앞머리');
    assert(t.includes(L.FACE.face_shape[c.worlds[w].person.face_shape].en + '; '), at + ': 얼굴형(그 세계의 그 사람)');
    assert(t.includes(P.hairOf(c, w)), at + ': 그 세계 머리색');
    assert(/fully open with the iris clearly visible/.test(t), at + ': 눈 뜸');
    assert(!/\{c\}/.test(t), at + ': 색 자리가 안 채워졌다');
    assert(!/delicately drawn eyelids/.test(t), at + ': 눈꺼풀 말은 뺐다');
    assert(t.includes('Everything stays on by design and symmetrical; intimate areas covered.'), at + ': 노출 끝말');
    assert(/Avoid: .+, a blue tint around the eyes, oily or plastic-looking skin\.$/.test(t), at + ': Avoid 끝');
    assert(!/\.\./.test(t.replace(/\.\.\./g, '')), at + ': 마침표 두 번');
    assert(!/ ,|,,|;;|; ;/.test(t), at + ': 쉼표 · 쌍반점 꼴');
    if (w !== 'lore') assert(t.includes('Exposure (bold): ' + L.SIL[w][X.sil].exposure), at + ': 다섯 세계 노출은 실루엣에서');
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
const cut = JSON.parse(JSON.stringify(D));
delete cut.creatures[0].worlds.mecha.weapon;
assert.deepEqual(P.build(cut, cut.creatures[0].key, 'mecha').missing, ['mecha.weapon'], '빈 무기는 missing 으로');
const a1 = P.build(D, 'gumiho', 'fantasy', 1).text, a2 = P.build(D, 'gumiho', 'fantasy', 2).text;
assert.notEqual(a1, a2, '1안 · 2안이 같다');
assert.equal(P.build(D, 'gumiho', 'fantasy').text, a1, '안을 안 주면 1안');
console.log('PASS 조립기: ' + n + '장(신수 ' + D.creatures.length + ' × 세계 ' + P.WORLDS.length + ' × 두 안) · 가장 긴 것 ' + most + ' 낱말');
