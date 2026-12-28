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
/* 글 분량(2026-12-18 사용자 검토 → 「응 넣어줘」) — 그날 들어온 열 종의 사건 글이 한 줄(평균 11 낱말 — 옛 예순은 33, 가장 짧은 것 21), 전승의 땅 글이 12 낱말(옛 28 · 가장 짧은 것 14)이었다.
   사건은 무슨 일이 왜 벌어졌고 그녀가 지금 무엇을 하는지, 땅은 그곳에 무엇이 있는지 적는다 */
const EVENT_WORDS = 18, LAND_WORDS = 13, thin = [];
for (const k of FILLED) {
  const G = BC.creatures[k];
  assert(G.land_en && G.hide.conceal && G.lore_land.length >= 6, k + ' — 땅 · 숨기 · 전승의 땅(여섯 곳 이상)');
  assert(G.events.length >= 8, k + ' 인물 사건 8 개 이상');
  for (const e of G.events) if (String(e.en || '').split(/\s+/).length < EVENT_WORDS) thin.push(k + ' 사건 ' + e.key);
  for (const r of G.lore_land) if (String(r.en || '').split(/\s+/).length < LAND_WORDS) thin.push(k + ' 땅 ' + r.key);
  for (const r of G.lore_land) { for (const f of ['key', 'ko', 'base', 'en']) assert(r[f], k + '.lore_land.' + r.key + ': ' + f); assert(treeHas(r.base), k + '.lore_land.' + r.key + ': 받침'); }
  /* 신수별 장소(home, 2026-12-28) — 있으면 다섯 세계 모두 넷 이상(물가 하나씩은 — 수영복 칸이 세계 목록의 한두 곳으로 몰렸다), 글 분량 · 받침 · 금지 낱말 · 한 신수 안에서 같은 열쇠 없음 */
  if (G.home) {
    assert.deepEqual(Object.keys(G.home).sort(), WORLDS.filter(w => w !== 'lore').sort(), k + '.home: 다섯 세계 모두');
    const hk = new Set();
    for (const [w, rows] of Object.entries(G.home)) {
      assert(rows.length >= 4, `${k}.home.${w}: 넷 이상`);
      assert(rows.some(r => (T2.v2.places[r.base] || []).some(f => /water/.test(f))), `${k}.home.${w}: 물가 하나`);
      const re = P.bannedRe(BC, w);
      for (const r of rows) {
        const at = `${k}.home.${w}.${r.key}`, en = String(r.en || '');
        for (const f of ['key', 'ko', 'base', 'en']) assert(r[f], at + ': ' + f);
        assert(treeHas(r.base), at + ': 받침'); assert(!hk.has(r.key), at + ': 열쇠가 겹친다'); hk.add(r.key);
        if (en.split(/\s+/).length < EVENT_WORDS) thin.push(k + ' 신수 장소 ' + r.key);
        assert(!re || !re.test(en), at + ': 금지 낱말 「' + ((en.match(re) || [''])[0]) + '」');
        assert(!/\b(girl|teen|child|children|kids?|schoolgirl|academy)\b/i.test(en), at + ': 미성년 낱말');
        assert(C2.place(T2, `hm_${k}_${w}_${r.key}`), at + ': 트리에 붙는다');
      }
    }
  }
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
{ const by = {}; for (const t of thin) { const k = t.split(' ')[0]; by[k] = (by[k] || 0) + 1; }
  assert(!thin.length, '글이 짧다(사건 ' + EVENT_WORDS + ' · 전승의 땅 ' + LAND_WORDS + ' 낱말 아래) — ' + Object.keys(by).map(k => k + ' ' + by[k] + '줄').join(' · ') + ' — 예: ' + thin.slice(0, 3).join(', ')); }
assert.equal(OWN.number, 90); assert.deepEqual(OWN.levels, ['bold', 'moderate', 'low']);
const G = BC.creatures.gumiho;

/* 때를 말하는 장소는 그때만(2026-12-05 — 「해 질 녘 성벽」 이 한밤으로 짜였다) */
{
  const rows = [], TIMED = /\b(at (sunset|dawn|dusk|midnight|night)|past midnight|late at night|in the morning|at night|full moon)\b/;
  (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (x.key && x.base && x.en) rows.push(x); Object.values(x).forEach(walk); } })(require('../data/bestiary-casual.json'));
  for (const r of rows) if (TIMED.test(r.en)) assert(Array.isArray(r.times) && r.times.length, '때를 말하는 장소에 times 가 없다: ' + r.key);
}

/* 장소 세부 조각(2026-12-17 5단계 — 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」) — 표 variety.place_parts · 장소 줄 parts · general_worlds parts · tree_parts.
   꼴(core · layouts 둘~셋 · details 여섯~여덟), 조립기가 그 조각을 그 장소 · 세계에 쓴다, 그 세계 금지 낱말 없음(본 글이 되는 세계에서), 본 글에 없는 때 · 날씨 낱말 없음(꿈은 날씨 없음),
   읽히는 글자가 될 물건은 「no readable · without writing · blank · plain」 과 함께, 조립한 줄(공간 구조 평균 + 선택 요소 둘 평균)이 본 글 낱말 수의 0.7~1.3 */
{
  const PP = BC.variety.place_parts, wc = x => (String(x || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
  assert(PP && PP.from >= 3 && BC.variety.version >= PP.from && PP.feature_words && PP.len && PP.details, 'variety.place_parts — from · len · details · feature_words, 판이 from 이상');
  for (const re of Object.values(PP.feature_words)) new RegExp('\\b(?:' + re + ')\\b', 'i');
  const TIME_ROWS = BC.place_times.rows.map(r => new RegExp(r.re, 'i'));
  const WEATHER = /\b(?:rain|rainy|snow|snowy|mist|misty|fog|foggy|frost|frosty|storm|stormy|drizzle|sunny|cloudy|overcast|puddles?)\b/gi;
  const TEXTY = /\b(?:signs?|signage|posters?|menus?|chalkboards?|newspapers?|labels?|maps?|charts?|banners?|scrolls?|parchments?)\b/i, NOTEXT = /no readable|without writing|blank|plain/i;
  const sets = [], errs = [], ok = (c, m) => { if (!c) errs.push(m); };
  for (const [name, rows] of Object.entries(lists)) for (const r of rows) if (r.parts) {
    const key = name === 'urban_legend' ? 'ul_' + r.key : name === 'dream' ? 'dr_' + r.key : 'wd_' + name.slice(6) + '_' + r.key;
    sets.push({ at: name + '.' + r.key, key, en: r.en, parts: r.parts, worlds: name.startsWith('world.') ? [name.slice(6)] : WORLDS, dream: name === 'dream' });
  }
  for (const [k, ws] of Object.entries(GW)) if (k !== 'note') for (const [w, x] of Object.entries(ws)) if (x.parts) sets.push({ at: 'general_worlds.' + k + '.' + w, key: k, en: x.en, parts: x.parts, worlds: [w] });
  for (const [k, ws] of Object.entries(BC.tree_parts || {})) if (k !== 'note') for (const [w, x] of Object.entries(ws)) {
    const p = C2.place(T2, k); assert(p, 'tree_parts.' + k + ': 트리 장소가 아니다');
    const okW = WORLDS.filter(v => (!p.worlds_only || p.worlds_only.includes(v)) && (w === '*' ? !((p.worlds || {})[v]) && !((GW[k] || {})[v]) : v === w));
    assert(okW.length, 'tree_parts.' + k + '.' + w + ': 이 글을 쓰는 세계가 없다');
    for (const v of okW) assert.equal(P.placeEn(p, v, BC), x.from, 'tree_parts.' + k + '.' + w + ': from 이 지금 트리 글과 다르다(' + v + ')');
    sets.push({ at: 'tree_parts.' + k + '.' + w, key: k, en: x.from, parts: x, worlds: okW });
  }
  assert(sets.length >= 150, '장소 세부 조각이 150 곳 이상 — ' + sets.length);
  for (const s of sets) {
    const { core, layouts = [], details = [] } = s.parts, all = [core, ...layouts, ...details];
    ok(core && core.trim() && !/—/.test(core), s.at + ': core(대시 없이)');
    ok(layouts.length >= 2 && layouts.length <= 3, s.at + ': layouts 둘~셋 — ' + layouts.length);
    ok(details.length >= 6 && details.length <= 8, s.at + ': details 여섯~여덟 — ' + details.length);
    ok(new Set(all).size === all.length, s.at + ': 같은 조각이 둘');
    ok(all.every(x => typeof x === 'string' && x.trim() && !/[.;—]/.test(x) && !/\band$/.test(x)) && ![...layouts, ...details].some(x => /,/.test(x)), s.at + ': 조각은 마침표 · 대시 없는 구절(공간 구조 · 선택 요소는 쉼표도 없이 — 목록 안의 목록이 된다)');
    ok(!layouts.some(x => new RegExp('\\b' + x.replace(/^\w+ /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(core)), s.at + ': 공간 구조가 core 와 겹친다');
    for (const v of s.worlds) ok(P.placeParts(C2.place(T2, s.key), v, BC) === s.parts, s.at + ': 조립기가 ' + v + ' 에서 이 조각을 안 쓴다');
    for (const v of s.worlds) { const re = P.bannedRe(BC, P.banKey(BC, v, s.key)); if (re && !re.test(s.en)) for (const x of all) ok(!re.test(x), `${s.at}: ${v} 금지 낱말 「${(x.match(re) || [''])[0]}」 — ${x}`); }
    for (const x of all) {
      TIME_ROWS.forEach(re => ok(!re.test(x) || re.test(s.en), `${s.at}: 본 글에 없는 때 낱말 — ${x}`));
      if (!s.dream) for (const m of x.match(WEATHER) || []) ok(new RegExp('\\b' + m.toLowerCase().replace(/(?:y|s)$/, '')).test(s.en.toLowerCase()), `${s.at}: 본 글에 없는 날씨 낱말 「${m}」 — ${x}`);
      ok(!TEXTY.test(x) || NOTEXT.test(x), `${s.at}: 읽히는 글자가 될 물건엔 no readable writing — ${x}`);
    }
    const avg = list => list.reduce((a, x) => a + wc(x), 0) / list.length, two = wc(core) + avg(layouts) + 2 * avg(details) + 1, o = wc(s.en);
    ok(two >= o * 0.7 && two <= o * 1.3, `${s.at}: 조립한 줄 평균 ${two.toFixed(1)} 낱말 — 본 글 ${o} 의 0.7~1.3 밖`);
  }
  assert(!errs.length, '장소 세부 조각 ' + errs.length + ' 곳 — \n' + errs.slice(0, 40).join('\n'));
  const ex = { core: 'a hall', layout: 'under a dome', details: ['a clock', 'benches', 'a stair'] };
  assert.equal(P.partsText(ex), 'a hall, under a dome — a clock, benches and a stair', '조립 꼴');
}

/* 트리 손질 소품 */
assert(tree2.props.some(p => p.key === 'own_weapon' && p.places.includes('#b_gear')), '무기 손질 소품은 #b_gear 장소만');
assert.deepEqual(tree2.once_groups.gear_care.uses, ['weapon_polish', 'weapon_tune'], '무기 손질은 묶음에 한 장(once_groups)');
console.log(`일상컷 표 검사 통과 — 장소 세부 조각 ${Object.values(lists).flat().filter(r => r.parts).length + Object.keys(BC.tree_parts || {}).length - 1 + Object.values(GW).filter(w => w && typeof w === 'object').reduce((a, w) => a + Object.values(w).filter(x => x && x.parts).length, 0)} 곳 · 장소 묶음 ${Object.keys(lists).length} · 채운 신수 ${FILLED.length} · 인물 사건 ${evKeys.size} · 90번 ${FILLED.length}×${WORLDS.length}`);
