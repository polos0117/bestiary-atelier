/* 조립기 검사 — 모든 신수 × 여섯 세계가 빈 칸 없이 다섯 칸으로 조립되는지, 화풍 글 · 세 표지 · 노출 끝말 · 낱말 수. */
const assert = require('node:assert/strict');
const P = require('../lib/prompt-bestiary.js');
const D = require('../data/bestiary-design.json');

const MAX_WORDS = 900;
let n = 0, most = 0;
assert.deepEqual(P.WORLDS, D.world_order, '조립기와 설계표의 세계 차례가 다르다');
for (const c of D.creatures) {
  for (const w of P.WORLDS) {
    const at = c.key + ' ' + w;
    const r = P.build(D, c.key, w);
    assert.deepEqual(r.missing, [], at + ': 빈 칸 ' + r.missing.join(','));
    const t = r.text;
    assert.match(t, /^A full-body character image, vertical 2:3 \(1024×1536\): the .+, reimagined as an adult woman — .+\.\n\n1\. STYLE\n/, at + ': 머리 줄');
    for (const h of ['1. STYLE', '2. CHARACTER', '3. COSTUME AND EQUIPMENT — ', '4. SCENE', '5. CONSTRAINTS']) assert(t.includes(h), at + ': 칸 ' + h);
    for (const s of [P.FACE, P.SKIN, P.FIGURE]) assert(t.includes(s), at + ': 화풍 글이 빠졌다');
    assert(!/delicately drawn eyelids/.test(t), at + ': 눈꺼풀 말은 뺐다');
    assert(t.includes('Everything stays on by design and symmetrical; intimate areas covered.'), at + ': 노출 끝말');
    assert(/Avoid: .+, a blue tint around the eyes, oily or plastic-looking skin\.$/.test(t), at + ': Avoid 끝');
    assert(!/\.\./.test(t.replace(/\.\.\./g, '')), at + ': 마침표 두 번');
    assert(!/ ,|,,|;;|; ;/.test(t), at + ': 쉼표 · 쌍반점 꼴');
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
console.log('PASS 조립기: ' + n + '장(신수 ' + D.creatures.length + ' × 세계 ' + P.WORLDS.length + ') · 가장 긴 것 ' + most + ' 낱말');
