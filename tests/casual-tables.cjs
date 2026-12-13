/* 일상컷 표 검사(2026-12-05) — data/bestiary-casual.json · data/casual-own.json 의 모양.
   장소 묶음 크기 · 받침(트리 장소) · 금지 낱말 · 신수 칸 · 구미호 사건(8 개 이상 · frames · 장소) · 90번 줄. 다른 아홉 신수는 틀만(빈 것은 계획기가 말한다). */
const assert = require('node:assert/strict');
const BC = require('../data/bestiary-casual.json'), OWN = require('../data/casual-own.json');
const D = require('../data/bestiary-design.json');
const tree = require('../data/casual-tree.json'), tree2 = require('../data/casual-tree-v2.json');
const P = require('../lib/prompt-casual-bestiary.js');
const C2 = globalThis.AtelierCasualTreeV2;

const WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk'];
const CARDS = D.creatures.map(c => c.key), FRAMES = ['face_close', 'chest_up', 'waist_up', 'three_quarter', 'full_body', 'environmental'];
const T2 = C2.make(P.bestiaryTree(tree2, tree, BC, D), tree);
const treeHas = k => !!C2.place(T2, k);

/* 장소 묶음 — 도시괴담 · 꿈 · 여섯 세계 목록은 12~32(2026-12-13 세계 목록을 25 · 전승 31 로 늘렸다) */
const lists = { urban_legend: BC.places.urban_legend, dream: BC.places.dream, ...Object.fromEntries(WORLDS.map(w => ['world.' + w, BC.places.world[w]])) };
const seen = new Set();
for (const [name, rows] of Object.entries(lists)) {
  assert(Array.isArray(rows) && rows.length >= 12 && rows.length <= 32, name + ': 장소 12~32 — ' + (rows || []).length);
  for (const r of rows) {
    const at = name + '.' + r.key;
    for (const k of ['key', 'ko', 'base', 'en']) assert(r[k], at + ': ' + k);
    assert(treeHas(r.base), at + ': 받침 ' + r.base + ' 가 트리에 없다');
    assert(!seen.has(name + r.key), at + ': 열쇠가 겹친다'); seen.add(name + r.key);
    if (name === 'world.lore' && r.creatures) assert(r.creatures.length && r.creatures.every(k => D.creatures.some(c => c.key === k)), at + ': creatures 는 설계표 열쇠');
    if (name === 'world.lore' && r.regions) assert(r.regions.length && r.regions.every(g => D.creatures.some(c => c.region === g)), at + ': regions 는 설계표 region(없으면 모든 신수)');
    if (name === 'dream') assert(!(r.weathers || []).length && !(r.seasons || []).length, at + ': 꿈은 날씨 · 계절 없이');
  }
}
/* 숨기 장소가 세계마다 있다 */
for (const w of WORLDS) assert(BC.places.world[w].some(r => r.hide) || BC.places.urban_legend.some(r => r.hide), w + ': 숨기 장소');
assert(BC.hide.general_groups.length && BC.hide.lore && BC.hide.world, '숨기 글 · 일반 장소 묶음');

/* 금지 낱말 — 장소 글에 그 세계 금지 낱말이 없다 */
for (const w of ['fantasy', 'steampunk', 'solarpunk']) {
  const re = P.bannedRe(BC, w);
  for (const r of BC.places.world[w]) assert(!re.test(r.en), `world.${w}.${r.key}: 금지 낱말 「${(r.en.match(re) || [''])[0]}」`);
}
const reOld = P.bannedRe(BC, 'lore_old');
for (const r of BC.places.world.lore) assert(!reOld.test(r.en), 'world.lore.' + r.key + ': 옛 장소 금지 낱말');

/* 일반 장소 세계 글(general_worlds, 2026-12-13) — 트리 일반 장소(세계 전용 자리 빼고)만, 트리에 이미 있는 세계 글은 다시 쓰지 않는다, 다섯 세계 · ko · en · 금지 낱말 */
const GW = BC.general_worlds || {}, GEN = [...tree.places, ...(tree2.extra_places || [])].filter(p => !p.worlds_only);
for (const [k, ws] of Object.entries(GW)) {
  if (k === 'note') continue;
  const p = GEN.find(x => x.key === k);
  assert(p, 'general_worlds.' + k + ': 트리 일반 장소가 아니다');
  for (const [w, x] of Object.entries(ws)) {
    const at = 'general_worlds.' + k + '.' + w;
    assert(WORLDS.includes(w) && w !== 'lore', at + ': 다섯 세계만');
    assert(!(p.worlds || {})[w], at + ': 트리에 이미 그 세계 글이 있다');
    assert(x.ko && x.en, at + ': ko · en');
    if (['fantasy', 'steampunk', 'solarpunk'].includes(w)) { const re = P.bannedRe(BC, w); assert(!re.test(x.en), at + ': 금지 낱말 「' + (x.en.match(re) || [''])[0] + '」'); }
    assert.equal(P.placeEn(C2.place(T2, k), w, BC), x.en, at + ': 조립기가 이 글을 쓴다');
  }
}

/* 신수 칸 — 열 신수 모두 틀(sign_en · hide.giveaway), 구미호는 채움 */
assert.deepEqual(Object.keys(BC.creatures).sort(), CARDS.slice().sort(), '설계표 신수와 일상컷 신수가 같다');
for (const k of CARDS) {
  const c = BC.creatures[k];
  for (const f of ['land_en', 'sign_en', 'hide', 'lore_land', 'events']) assert(f in c, k + ': 칸 ' + f);
  assert(c.sign_en && c.hide.giveaway, k + ': 표지 장신구 · 숨기 단서 글');
}
/* 열 신수 모두 — 땅 · 숨기 · 전승의 땅 · 인물 사건 · 90번 */
const FILLED = CARDS;   /* 2026-12-05 열 신수 모두 채웠다 — 빈 신수도 막는다 */
assert(FILLED.includes('gumiho'), '구미호는 채움');
const evKeys = new Set(), ownPresets = {};
for (const k of FILLED) {
  const G = BC.creatures[k];
  assert(G.land_en && G.hide.conceal && G.lore_land.length >= 6, k + ' — 땅 · 숨기 · 전승의 땅(여섯 곳 이상)');
  assert(G.events.length >= 8, k + ' 인물 사건 8 개 이상');
  for (const r of G.lore_land) { for (const f of ['key', 'ko', 'base', 'en']) assert(r[f], k + '.lore_land.' + r.key + ': ' + f); assert(treeHas(r.base), k + '.lore_land.' + r.key + ': 받침'); }
  for (const e of G.events) {
    const at = k + '.events.' + e.key;
    for (const f of ['key', 'kind', 'ko', 'en', 'places', 'frames']) assert(e[f] && (!Array.isArray(e[f]) || e[f].length), at + ': ' + f);
    assert(!evKeys.has(e.key), at + ': 열쇠가 겹친다'); evKeys.add(e.key);
    assert(e.frames.every(f => FRAMES.includes(f)), at + ': frames');
    assert(e.places.every(p => p.startsWith('#') || p.startsWith('@') || treeHas(p)), at + ': 없는 장소 ' + e.places.filter(p => !treeHas(p)).join(','));
    assert(!/\b(girl|teen|child|children|kid|schoolgirl)\b/i.test(e.en), at + ': 미성년 낱말');
    if (e.worlds) assert(e.worlds.every(w => WORLDS.includes(w)), at + ': worlds');
  }
  assert(T2.v2.events.filter(e => (e.types || []).includes(k)).length === G.events.length, '트리에 ' + k + ' 사건이 types: [' + k + '] 로 붙는다');
  /* 90번 — 여섯 세계, 단계 셋, 자세는 세계마다 다르게, 받침 · 자세가 트리에서 된다 */
  const OG = (OWN.cards[k] || {}).worlds || {};
  assert.deepEqual(Object.keys(OG).sort(), WORLDS.slice().sort(), k + ' 90번 — 여섯 세계');
  for (const w of WORLDS) {
    const r = OG[w], at = 'own.' + k + '.' + w;
    for (const f of ['job_ko', 'base', 'place', 'activity', 'preset', 'outfit']) assert(r[f], at + ': ' + f);
    for (const lv of OWN.levels) assert(r.outfit[lv], at + ': outfit.' + lv);
    assert(treeHas(r.base), at + ': 받침');
    assert(C2.presetOk(T2, { treeV: 2, era: 'now', place: r.base, ofam: r.ofam || 'everyday' }, r.preset, { world: w, land: '' }) || r.use, at + ': 자세 추천이 받침에서 된다');
  }
  assert.equal(new Set(WORLDS.map(w => OG[w].preset)).size, WORLDS.length, k + ' 90번 자세는 세계마다 다르다');
}
assert.equal(OWN.number, 90); assert.deepEqual(OWN.levels, ['bold', 'moderate', 'low']);
const G = BC.creatures.gumiho;

/* 때를 말하는 장소는 그때만(2026-12-05 — 「해 질 녘 성벽」 이 한밤으로 짜였다) */
{
  const rows = [], TIMED = /\b(at (sunset|dawn|dusk|midnight|night)|past midnight|late at night|in the morning|at night|full moon)\b/;
  (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (x.key && x.base && x.en) rows.push(x); Object.values(x).forEach(walk); } })(require('../data/bestiary-casual.json'));
  for (const r of rows) if (TIMED.test(r.en)) assert(Array.isArray(r.times) && r.times.length, '때를 말하는 장소에 times 가 없다: ' + r.key);
}

/* 트리 손질 소품 */
assert(tree2.props.some(p => p.key === 'own_weapon' && p.places.includes('#b_gear')), '무기 손질 소품은 #b_gear 장소만');
assert.deepEqual(tree2.once_groups.gear_care.uses, ['weapon_polish', 'weapon_tune'], '무기 손질은 묶음에 한 장(once_groups)');
console.log(`일상컷 표 검사 통과 — 장소 묶음 ${Object.keys(lists).length} · 채운 신수 ${FILLED.length} · 인물 사건 ${evKeys.size} · 90번 ${FILLED.length}×${WORLDS.length}`);
