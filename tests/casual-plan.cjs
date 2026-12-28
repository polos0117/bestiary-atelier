require('./cosplay-catalog.cjs');
/* 일상컷 계획기 검사(2026-12-05) — 구미호 세계 그림을 여섯 세계에 등록한 척(등록부 사본)하고 세계마다 열한 장 묶음 + 90번을 짠 뒤
   필수 컷 · 인물 사건 하나 · 숨기 하나 · 표지(머리 장식 · 무기 장신구 · 입는 장비 · 코스프레 · 무기 손질) · 전승 몸 특징 · 참고 그림 줄 · 90번 지시문을 본다.
   표가 빈 신수(유니콘)는 계획기가 빠진 것을 말하고 멈춰야 한다. 그림 API 는 부르지 않는다. */
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), cp = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bestiary-casual-'));
const imgFile = path.join(tmp, 'img.json'), img = { img: {}, added: {} };
for (const k of ['gumiho', 'unicorn']) img.img[k] = { byStyle: { bestiary_cine_gloss_r2: { byForm: Object.fromEntries(WORLDS.map(w => [w, { f: `${k}_${w}_bestiary_cine_gloss_r2_f.webp` }])) } } };
fs.writeFileSync(imgFile, JSON.stringify(img));
process.env.BESTIARY_IMG_FILE = imgFile;
process.env.BESTIARY_IMG_REPO = tmp;   /* 참고 그림 파일은 없다 — ref_sha256 은 null */

const M = require('../tools/casual-plan.cjs');
const P = require('../lib/prompt-casual-bestiary.js');
const T = require('../lib/casual-text.js');
const BC = M.BC, G = BC.creatures.gumiho;
const D = require('../data/bestiary-design.json'), GD = D.creatures.find(c => c.key === 'gumiho');
const NO_SIGN_FAMS = ['swimwear', 'lingerie', 'bath'];
const chunk = s => String(s || '').split(/[;—]/)[0].trim();

/* 등록 그림 있는 세계 = 일상컷을 짤 세계 */
const card0 = M.cardOf('gumiho');
assert.deepEqual(card0.worlds, WORLDS, '등록부 사본의 여섯 세계가 짤 세계여야 한다');
assert.deepEqual(M.missingFor(card0, WORLDS), [], '구미호 표에 빈 곳이 없어야 한다');

/* 유니콘 솔라펑크의 프리렌 코스튬은 일반 의상·자세·프롬프트 규칙을 따른다. */
{
  const card = { ...M.cardOf('unicorn'), world: 'solarpunk' };
  const cosplay = { source: 'anime', game: 'frieren', character: 'Frieren', cut: 'sporty', round: 1 };
  assert.equal(M.cosModest(cosplay), false, '프리렌 코스튬 분류');
  const res = M.plan(card, Array.from({ length: 11 }, (_, i) => i + 1), [], { seed: 5, size: 11, cosplayUsed: [], cosPick: cosplay });
  const cut = res.cuts.find(c => c.cosplay);
  assert.equal(cut.cosplay.character, 'Frieren');
  assert.equal(cut.item, 'gc_sporty_adult');
  assert.deepEqual(M.check(res.cuts, card, []), []);
  assert.equal(cut.axes.skin_exposure, 'bold');
  const prompt = M.record(card, 'solarpunk', cut).prompt;
  assert(prompt.includes('a daring adult cosplay of Frieren'));
  assert(!prompt.includes('no alluring pose'));
  assert(!prompt.includes('a faithful cosplay of Frieren'));
}

let cutsSeen = 0, colorCut = null;
const VARY_SEEN = [];
for (const [i, world] of WORLDS.entries()) {
  const card = { ...M.cardOf('gumiho'), world };
  const slots = Array.from({ length: 11 }, (_, k) => k + 1);
  const res = M.plan(card, slots, [], { seed: 101 + i, size: 11, cosplayUsed: [] });
  const cuts = res.cuts, at = 'gumiho ' + world;
  if (!colorCut) { const c = cuts.find(c => c.color && !c.sfree && !M.isCosplay(c)); if (c) colorCut = { card, world, cut: c }; }   /* 여러 색 묶음 검사에 쓴다 */
  assert.equal(cuts.length, 11, at + ': 열한 장');
  assert.deepEqual(M.check(cuts, card, [], [], { size: 11 }), [], at + ': 묶음 규칙');
  VARY_SEEN.push({ card, world, cuts });   /* 새 묶음 판(2026-12-17) — 아래에서 본다 */
  /* 필수 갈래 — 신수 장소 · 노출 셋 · 코스프레 · 상황 · 자유 둘 */
  assert.equal(cuts.filter(c => c.lifeMust).length, 1, at + ': 신수 장소 필수 컷 하나');
  const must = cuts.find(c => c.lifeMust);
  assert(M.lifeOf(must.place), at + ': 필수 컷은 신수 장소(전승의 땅 · 도시괴담 · 꿈 · 세계 목록)');
  for (const t of ['lingerie', 'swimwear', 'roleplay']) assert.equal(cuts.filter(c => M.requiredType(c) === t).length, 1, at + ': 필수 ' + t);
  assert.equal(cuts.filter(c => M.isCosplay(c)).length, 1, at + ': 코스프레 하나');
  assert.equal(cuts.filter(c => c.sfree).length, 2, at + ': 자유 설계 둘');
  assert.equal(cuts.filter(c => c.situ).length, 1, at + ': 상황 노출 하나');
  /* 인물 사건 — 정확히 하나, 그 신수 사건, 그 사건이 받는 거리(frames) */
  const ch = cuts.filter(M.isCharEvent);
  assert.equal(ch.length, 1, at + ': 인물 사건 하나');
  const ev = G.events.find(e => e.key === ch[0].event);
  assert(ev, at + ': 인물 사건은 구미호 사건표에서');
  assert(!ev.frames || ev.frames.includes(ch[0].frame), at + ': 인물 사건의 거리는 그 사건 frames 안');
  assert(!ev.worlds || ev.worlds.includes(world), at + ': 인물 사건의 세계');
  /* 숨기 — 정확히 하나, 사람 틈 장소, 사건 · 상황 · 손질 없음 */
  const hide = cuts.filter(c => c.hide);
  assert.equal(hide.length, 1, at + ': 사람 사이에 숨기 하나');
  assert(P.hideOk(BC, M.T2, hide[0].place), at + ': 숨기 장소');
  assert(!hide[0].event && !hide[0].situ && !M.isGear(hide[0]) && !M.isCosplay(hide[0]), at + ': 숨기 컷은 사건 · 상황 · 손질 · 코스프레 없이');
  /* 표지 자리 */
  const gear = cuts.filter(M.isGear);
  assert(gear.length <= 1, at + ': 무기 손질은 묶음에 한 장까지');
  if (world === 'lore') assert.equal(gear.length, 0, at + ': 전승 세계엔 무기가 없다');
  for (const c of cuts) {
    const w = at + ' 칸 ' + c.n;
    if (M.isCosplay(c) || M.isGear(c)) assert(!c.charm && !c.worn, w + ': 코스프레 · 손질 컷엔 장신구 · 장비 디테일 없음');
    else {
      assert(P.CHARM_SPOTS.includes(c.charm), w + ': 장신구 자리 하나');
      if (c.sfree || NO_SIGN_FAMS.includes(c.ofam)) assert(['neck', 'ear', 'wrist'].includes(c.charm), w + ': 맨살 옷은 목 · 귀 · 손목');
    }
    if (c.worn) assert(M.wornKind(c, world), w + ': 입는 장비 디테일은 보통 옷 컷에만');
  }
  /* 세계컷 색 넷 · 디테일 셋(2026-12-11) — 받는 컷만, 색 컷엔 옷 색 · shade · 무늬 없음, 한 갈래에 다 몰리지 않음 */
  {
    const wc = cuts.filter(c => c.wcol), wd = cuts.filter(c => c.wdet);
    assert.equal(wc.length, Math.min(M.WCOL_N, cuts.filter(M.wcolOk).length), at + ': 세계컷 색 넷');
    assert.equal(wd.length, Math.min(M.WDET_N, cuts.filter(M.wdetOk).length), at + ': 세계컷 디테일 셋');
    for (const c of wc) { assert(M.wcolOk(c), at + ' 칸 ' + c.n + ': 세계컷 색 받는 컷'); assert(!c.color && !c.shade && !(c.ostyle || {}).pattern, at + ' 칸 ' + c.n + ': 세계컷 색 컷에 옷 색 · 무늬'); }
    for (const c of wd) assert(M.wdetOk(c), at + ' 칸 ' + c.n + ': 세계컷 디테일 받는 컷');
    assert(!cuts.some(c => (c.sfree || M.isCosplay(c)) && (c.wcol || c.wdet)), at + ': 코스프레 · 자유 설계엔 없다');
    for (const xs of [wc, wd]) assert(new Set(xs.map(M.kindOf)).size > 1, at + ': 한 갈래에 몰림');
  }
  const el = cuts.filter(c => M.wornKind(c, world)), worn = cuts.filter(c => c.worn).length;
  if (world === 'lore') assert.equal(worn, 0, at + ': 전승 세계는 장비 디테일 없음');
  else assert.equal(worn, Math.round(el.length / 2), at + ': 장비 디테일은 고를 수 있는 컷의 반');

  /* 지시문 */
  const W = GD.worlds[world];
  for (const c of cuts) {
    const r = M.record(card, world, c), t = r.prompt, w = at + ' 칸 ' + c.n;
    cutsSeen++;
    /* 세계 결(2026-12-05) — 코스프레 · 전승의 지금 · 꿈 장소 말고는 WORLD STYLE 줄, 꾸밈 둘은 종류가 다르게, 데니어 줄의 nylon 은 그 세계 천 */
    const sk = P.styleKey(world, !c.sfree && c.place ? P.placeRow(BC, c.place) : null), ws = P.styleRow(M.PROPS, sk);
    if (M.isCosplay(c) || !ws) assert(!/WORLD STYLE/.test(t) && !c.wtouch, w + ': 세계 결이 없어야 할 컷에 붙음');
    else {
      assert(new RegExp('^WORLD STYLE' + (c.sfree ? ' \\(required\\)' : '') + ': ', 'm').test(t), w + ': WORLD STYLE 줄이 없다');
      assert.equal((c.wtouch || []).length, 2, w + ': 꾸밈 둘');
      const tk = c.wtouch.map(k => ws.touches.find(x => x.key === k)); assert.notEqual(tk[0].kind, tk[1].kind, w + ': 꾸밈 종류가 겹침');
      for (const x of tk) { assert(t.includes(x.en), w + ': 꾸밈 글'); assert(P.touchOk(x, c), w + ': 꾸밈 ' + x.key + ' 이 이 컷에 안 맞음'); }
      const g = c.sfree ? (c.gfree && P.famGroup(M.PROPS, c.gfree)) : !c.ofree && P.famGroup(M.PROPS, c.ofam);
      if (g) assert(t.includes(ws.groups[g].en), w + ': 옷 갈래 세계판 ' + g);
      if (/-denier/.test(t) && !c.sfree) assert(!/-denier nylon/.test(t) && t.includes('-denier ' + ws.hosiery), w + ': 데니어 천이 그 세계 것');
    }
    assert.equal(r.ref, `gumiho_${world}_bestiary_cine_gloss_r2_f.webp`, w + ': 참고 그림은 그 세계 그림');
    assert('ref_sha256' in r, w + ': 기록에 ref_sha256 자리');
    assert.equal(r.file, `gumiho_${world}_bestiary_cine_gloss_r2_f_casual${c.n}.webp`, w + ': 파일 이름');
    assert(t.startsWith('Use the attached image as the reference — her '), w + ': 첫 줄은 참고 그림');
    /* 세계컷 색 · 디테일 줄 — 등록부에 design 이 없으면 색 글 없이 「참고 그림의 옷 색 구성」 만 */
    assert.equal(/^WORLD COLOURS: /m.test(t), !!c.wcol, w + ': WORLD COLOURS 줄은 wcol 컷에만');
    if (c.wcol) assert(t.includes(T.CASUAL.short.worldColoursImage), w + ': 설계 모름 — 참고 그림 색 구성 글');
    assert.equal(/^WORLD DETAIL: /m.test(t), !!c.wdet, w + ': WORLD DETAIL 줄은 wdet 컷에만');
    assert.equal(t.includes(T.CASUAL.short.leaveMotif.trim()), !!c.wdet, w + ': 내려놓는 줄의 무늬 한 마디는 wdet 컷에만');
    assert.equal(!!r.scene.wcol, !!c.wcol, w + ': 기록 scene 에 wcol'); assert.equal(!!r.scene.wdet, !!c.wdet, w + ': 기록 scene 에 wdet');
    assert(/\bAvoid: .*oily or plastic-looking skin/.test(t), w + ': Avoid 에 화풍 끝말');
    assert(/intimate areas covered|stays fully opaque|fully covered/.test(t) || c.sfree, w + ': 가림 말');
    assert(!/\{[a-z_]+\}/.test(t), w + ': 안 채운 자리 ' + (t.match(/\{[a-z_]+\}/) || [''])[0]);
    assert(!/\b(girl|teen|teenage|child|schoolgirl|loli|young-looking)\b/i.test(t.replace(/no (?:child|teen)[^.]*\./gi, '')), w + ': 미성년 낱말');
    if (M.isCosplay(c)) {
      assert(t.includes(T.SIGN.cosplay), w + ': 코스프레엔 표지 없음 줄');
      assert(!/^HEAD ORNAMENT:|^SIGNATURE ACCESSORY:|^WORN SIGN:/m.test(t), w + ': 코스프레엔 표지 셋 다 없다');
    } else if (world === 'lore') {
      assert(/^SIGNATURE ACCESSORY: /m.test(t) && t.toLowerCase().includes(chunk(G.sign_en).toLowerCase()), w + ': 전승 — 신수 표지 장신구');
      if (c.hide) assert(/^HIDING AMONG PEOPLE: /m.test(t) && t.includes(G.hide.giveaway), w + ': 전승 숨기 — 감추고 작은 단서 하나');
      else assert(/^BODY: her fox traits stay exactly as in the attached image/m.test(t), w + ': 전승 — 몸 특징 그대로');
      assert(!/^HEAD ORNAMENT:/m.test(t), w + ': 전승엔 머리 장식 줄이 없다');
    } else {
      assert(/^HEAD ORNAMENT: /m.test(t) && t.includes(chunk(W.head).split(' ').slice(0, 5).join(' ')), w + ': 머리 장식 — 작은 머리 소품');
      if (M.isGear(c)) assert(/^OFF-DUTY GEAR CARE: /m.test(t), w + ': 손질 컷은 진짜 무기');
      else {
        assert(/^SIGNATURE ACCESSORY: off duty she carries no weapon/m.test(t), w + ': 무기는 들지 않는다');
        assert(t.includes(T.SIGN.forms[c.charm]), w + ': 장신구 자리 글');
      }
      assert.equal(/^WORN SIGN: /m.test(t), !!c.worn, w + ': 장비 디테일 줄은 worn 컷에만');
      if (c.hide) assert(/HIDING AMONG PEOPLE|blends into/i.test(t), w + ': 숨기 줄');
    }
  }
  /* 90번 — 그 세계 직업, 단계 bold, 장비 일부 */
  const oc = M.ownCut(card, world, 'bold', () => 0.4), r90 = M.record(card, world, oc);
  assert.equal(oc.n, 90, at + ': 90번');
  assert.equal(r90.file, `gumiho_${world}_bestiary_cine_gloss_r2_f_casual90.webp`, at + ': 90번 파일 이름');
  assert(r90.prompt.includes(M.ownRow(card, world).place), at + ': 90번 직업 장소');
  if (world !== 'lore') assert(/^OWN EQUIPMENT: /m.test(r90.prompt), at + ': 90번은 원래 장비 일부');
  for (const lv of ['moderate', 'low']) assert(M.ownCut(card, world, lv, () => 0.4).outfit === M.ownRow(card, world).outfit[lv], at + ': 90번 단계 ' + lv);
  assert.equal(!!oc.wcol, !P.colorFixed(oc.outfit), at + ': 90번은 늘 세계컷 색(옷 글에 색이 박혔으면 없음)');
  assert.equal(/^WORLD COLOURS: /m.test(r90.prompt), !!oc.wcol, at + ': 90번 WORLD COLOURS 줄'); assert(!/^WORLD DETAIL: /m.test(r90.prompt), at + ': 90번엔 디테일 없음');
}
/* 90번 자세는 세계마다 다르다 */
const presets = WORLDS.map(w => M.ownRow(card0, w).preset);
assert.equal(new Set(presets).size, presets.length, '90번 자세 추천이 세계마다 달라야 한다');
/* 90번 손에 든 것은 직업 도구(2026-12-08 — use 가 빠진 41칸이 트리 기본 소품 전화 · 컵 · 카메라를 들었다).
   손이 소품을 쥐는 자세면 그 물건 동작(sig_*)이어야 한다 — 직업 도구와 같은 뜻의 트리 동작 둘만 예외 */
{
  const SAME = ['sphinx.steampunk', 'succubus.mecha'], OWNF = require('../data/casual-own.json');
  for (const k of Object.keys(OWNF.cards)) for (const w of WORLDS) {
    const oc = M.ownCut(M.cardOf(k), w, 'bold', () => 0.4);
    if (oc.use && !oc.use.startsWith('sig_')) assert(SAME.includes(k + '.' + w), `90번 ${k}.${w}: 직업 도구 대신 ${oc.use} 를 든다 — 표에 use(sig_*)를 적는다`);
  }
}

/* 무기 손질 — 그 장소(#b_gear)에서만, 진짜 무기 글 */
const gearCard = { ...M.cardOf('gumiho'), world: 'fantasy' };
const gearPlace = M.BPLACES.find(k => (M.T2.v2.places[k] || []).includes('b_gear') && k.startsWith('wd_fantasy_'));
assert(gearPlace, '판타지 세계 목록에 무기 손질 장소가 있어야 한다');
{
  const C2 = globalThis.AtelierCasualTreeV2, g = { ...gearCard.g, world: 'fantasy', land: 'gumiho' }, base = { treeV: 2, era: 'now', place: gearPlace, ofam: 'homewear' };
  let sc = null;
  for (const k of M.T2.v2.presets.map(x => x.key).filter(k => C2.presetOk(M.T2, base, k, g))) {
    const n = C2.set(M.T2, C2.repair(M.T2, C2.applyPreset(M.T2, base, k), g, l => l[0]), 'use', 'weapon_polish', g, l => l[0]);
    if (n.use === 'weapon_polish') { sc = n; break; }
  }
  assert(sc && M.isGear(sc), '무기 손질 동작이 그 장소에서 되어야 한다');
  const t = M.record(gearCard, 'fantasy', { ...sc, n: 3 }).prompt;
  assert(/^OFF-DUTY GEAR CARE: /m.test(t) && t.includes(chunk(GD.worlds.fantasy.weapon).split(' ').slice(0, 5).join(' ')), '손질 컷은 진짜 무기 글');
  assert(!/off duty she carries no weapon/.test(t), '손질 컷엔 「무기 없음」 줄이 없다');
  assert(!M.BPLACES.some(k => k.startsWith('wd_lore_') && (M.T2.v2.places[k] || []).includes('b_gear')), '전승 세계 목록엔 손질 장소가 없다');
}

/* 셋째 판(2026-12-07 — 구미호 2 · 메두사 1 · 2 · 청룡 2 · 세이렌 2 가 넷째 · 다섯째 세계에서 「규칙을 다 지키는 묶음을 못 찾았다」 로 멈춘 것):
   tests/casual-plan-fill.json 은 구미호 `--fresh --seed 2` 메카 세계가 받던 다른 세계 · 묶음 컷 110 장(그림 저장소 기록 + 앞 네 세계 계획) — 첫 판 · 둘째 판(옛 그대로)은 이 위에서 800 번을 다 버린다(80 초쯤이라 여기선 안 돌린다).
   셋째 판(막히는 칸 먼저 · 추천이 남은 곳만 · 막히면 그 칸만 다시)만 돌려(startPhase) 규칙을 다 지키는 묶음 · 인물 사건(다른 세계가 다 쓴 구미호 사건) 한 장 · 숨기 한 장을 본다 */
{
  const FX = require('./casual-plan-fill.json'), card = { ...M.cardOf(FX.card), world: FX.world }, others = FX.others;
  const res = M.plan(card, Array.from({ length: 11 }, (_, i) => i + 1), [], { seed: FX.seed, size: 11, others, cosplayUsed: others.filter(c => c.cosplay).map(c => ({ ...c.cosplay })), startPhase: 2 });
  assert(res.fill && res.prune, '셋째 판으로 짜야 한다');
  assert.deepEqual(M.check(res.cuts, card, [], others, { size: 11 }), [], '셋째 판 묶음 규칙');
  const ch = res.cuts.filter(M.isCharEvent);
  assert.equal(ch.length, 1, '셋째 판: 인물 사건 하나');
  assert(G.events.some(e => e.key === ch[0].event) && !ch[0].hide && !ch[0].situ, '셋째 판: 인물 사건은 구미호 사건 · 숨기 · 상황 컷이 아닌 컷');
  assert.equal(res.cuts.filter(c => c.hide).length, 1, '셋째 판: 숨기 하나');
  assert.equal(res.cuts.filter(c => c.situ).length, 1, '셋째 판: 상황 노출 하나');
  assert(!res.cuts.some(c => !c.sfree && others.some(o => o.preset === c.preset)), '셋째 판: 다른 세계가 쓴 자세 추천은 안 쓴다');
}

/* 열 신수 모두 표가 찼다(2026-12-05) · 유니콘도 여섯 세계가 짜진다 */
for (const c of D.creatures) assert.deepEqual(M.missingFor(M.cardOf(c.key), WORLDS), [], c.key + ' 표에 빈 곳');
const run = cp.spawnSync(process.execPath, [path.join(ROOT, 'tools/casual-plan.cjs'), 'unicorn', '--world', 'all', '--usage', 'none', '--cosplay-usage', 'none'], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(run.status, 0, '유니콘 여섯 세계가 짜져야 한다: ' + run.stderr);
/* 표가 빈 신수는 멈춘다 — 빈 칸을 흉내 낸다 */
{
  const keep = M.BC.creatures.unicorn;
  M.BC.creatures.unicorn = { ...keep, land_en: '', hide: { ...keep.hide, conceal: '' }, lore_land: [], events: [] };
  try {
    const miss = M.missingFor(M.cardOf('unicorn'), WORLDS).join(' ');
    for (const s of ['creatures.unicorn.events', 'creatures.unicorn.lore_land', 'creatures.unicorn.land_en', 'creatures.unicorn.hide.conceal']) assert(miss.includes(s), '빠진 것 목록에 ' + s + ': ' + miss);
  } finally { M.BC.creatures.unicorn = keep; }
}
/* 세계컷 색 · 디테일(2026-12-11) — 고른 안의 색 글(1안 colours · 2안 coloursOf) · GPT 설계는 색 글 없음 · 옛 장면(깃발 없음)은 새 줄 없음 · 몫 나누기 */
{
  const W = 'fantasy', card = { ...M.cardOf('gumiho'), world: W }, PB = require('../lib/prompt-bestiary.js'), SH = T.CASUAL.short;
  const res = M.plan(card, Array.from({ length: 11 }, (_, i) => i + 1), [], { seed: 102, size: 11, cosplayUsed: [] });
  const cc = { ...res.cuts.find(c => c.wcol), wdet: true }, plain = res.cuts.find(c => !c.wcol && !c.wdet && !c.sfree && !M.isCosplay(c));
  assert(cc.wcol && plain, '세계컷 색 컷과 둘 다 아닌 컷');
  const withDesign = d => { const j = JSON.parse(JSON.stringify(img)); j.img.gumiho.byStyle.bestiary_cine_gloss_r2.byForm[W].design = d; fs.writeFileSync(imgFile, JSON.stringify(j)); return M.record(card, W, cc).prompt; };
  const colLine = t => (t.match(/^WORLD COLOURS: .*$/m) || [''])[0];
  const o1 = withDesign('ours1'), o2 = withDesign('ours2'), g1 = withDesign('gpt1'), g2 = withDesign('gpt2');
  fs.writeFileSync(imgFile, JSON.stringify(img));
  const PCB = require('../lib/prompt-casual-bestiary.js'), Wd = GD.worlds[W], p1 = PCB.colourOnly(PB.coloursOf(Wd, 1).replace(/[.;:]+$/, '')), p2 = PCB.colourOnly(PB.coloursOf(Wd, 2).replace(/[.;:]+$/, ''));
  assert(!/armou?r|undersuit|magic|sensor lights?/i.test(PCB.colourOnly('white and vermilion armour, black undersuit, with small gold sensor lights')) && /light blue/.test(PCB.colourOnly('light blue and white')), '색 글은 색만(갑옷 · 속슈트 · 빛 낱말 덜기, light blue 는 둔다)');
  assert(colLine(o1).includes('— ' + p1 + '. Its dominant colour'), '1안 — 1안 색 글: ' + colLine(o1));
  assert(colLine(o2).includes('— ' + p2 + '. Its dominant colour') && p1 !== p2, '2안 — 2안 색 글(coloursOf 2): ' + colLine(o2));
  for (const t of [o1, o2]) assert(colLine(t).includes('as her outfit in the attached image') && colLine(t).includes('not the costume'), '색 글이 있어도 참고 그림 옷 · 옷 아님');
  for (const t of [g1, g2]) assert.equal(colLine(t), SH.worldColoursImage, 'GPT 설계 — 색 글 없이 참고 그림 색 구성만');
  assert(!/^Outfit: .* — in /m.test(o1) && !/the outfit colour reads clearly/.test(o1), '세계컷 색 컷의 옷 줄엔 옷 색 묶음이 없다');
  assert(o1.indexOf('WORLD COLOURS:') > o1.indexOf('Outfit: ') && o1.indexOf('WORLD DETAIL:') > o1.indexOf(SH.leaveMotif.trim()), '줄 차례 — 옷 줄 뒤 색, 내려놓는 줄 뒤 디테일');
  /* 깃발이 없는 옛 장면 — 새 줄이 하나도 없다 · 기록 scene 에 깃발 칸 없음 */
  const old = M.record(card, W, plain);
  assert(!/^WORLD COLOURS:|^WORLD DETAIL:/m.test(old.prompt) && !old.prompt.includes(SH.leaveMotif.trim()), '옛 장면엔 새 줄 없음');
  assert(!('wcol' in old.scene) && !('wdet' in old.scene), '옛 장면 기록에 깃발 칸 없음');
  /* 조립기 방어 — 코스프레 · 색이 박힌 옷엔 wcol 이 와도 줄이 없다 */
  const cos = res.cuts.find(M.isCosplay);
  assert(!/^WORLD COLOURS:|^WORLD DETAIL:/m.test(M.record(card, W, { ...cos, wcol: true, wdet: true }).prompt), '코스프레엔 세계컷 색 · 디테일 줄 없음');
  assert(!/^WORLD COLOURS:/m.test(M.record(card, W, { ...plain, outfit: 'a black slip dress', item: '', wcol: true }).prompt), '색이 박힌 옷엔 세계컷 색 줄 없음');
  /* 몫 — 이미 있는 컷이 가진 몫은 빼고, 몇 칸만 다시 짜면 새 칸 비율만큼 */
  const FAMS8 = ['everyday', 'lingerie', 'swimwear', 'roleplay', 'everyday', 'everyday', 'everyday', 'everyday'];
  const dummy = (n, x = {}) => Array.from({ length: n }, (_, i) => ({ n: i + 1, ofam: FAMS8[i % 8], outfit: 'a flowing dress', lifeMust: i === 0, ...x }));
  for (let seed = 1; seed <= 20; seed++) {
    let x = seed; const rr = () => (x = (x * 69069 + 1) % 4294967296) / 4294967296, r0 = M.worldize(dummy(8), [], rr);
    assert.equal(r0.filter(c => c.wcol).length, 4); assert.equal(r0.filter(c => c.wdet).length, 3);
    for (const f of ['wcol', 'wdet']) assert(r0.filter(c => c[f] && M.kindOf(c) === 'plain').length <= 2, 'seed ' + seed + ': 한 갈래는 몫의 반까지(' + f + ')');
  }
  assert.equal(M.worldize(dummy(3).map(c => ({ ...c, ofam: 'everyday', lifeMust: false })), [], () => 0.5).filter(c => c.wcol).length, 3, '한 갈래뿐이면 몫의 반을 넘겨 채운다');
  const r1 = M.worldize(dummy(1), dummy(7, { wcol: true, wdet: true }).slice(0, 4).concat(dummy(3)), () => 0.5);
  assert(!r1[0].wcol && !r1[0].wdet, '이미 몫이 찬 묶음엔 더 없음');
  const r2 = M.worldize(dummy(2), dummy(6), () => 0.5);
  assert.equal(r2.filter(c => c.wcol).length, 1, '옛 깃발 없는 묶음 두 칸 다시 — 넷 × 2/8 = 1');
  assert(M.check([{ ...cc, color: 'pastel' }], card, []).some(e => /세계컷 색 컷에 옷 색/.test(e)), '검사 — 세계컷 색 컷에 옷 색');
  assert(M.check([{ ...cos, wcol: true }], card, []).some(e => /세계컷 색은 코스프레/.test(e)), '검사 — 코스프레에 세계컷 색');
}
/* 세계 그림이 없는 세계는 안 짠다 */
const img2 = JSON.parse(JSON.stringify(img)); delete img2.img.gumiho.byStyle.bestiary_cine_gloss_r2.byForm.mecha;
fs.writeFileSync(imgFile, JSON.stringify(img2));
const run2 = cp.spawnSync(process.execPath, [path.join(ROOT, 'tools/casual-plan.cjs'), 'gumiho', '--world', 'mecha', '--usage', 'none', '--cosplay-usage', 'none'], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(run2.status, 2, '세계 그림이 없는 세계는 멈춰야 한다');
assert(/세계 그림이 등록된 세계만/.test(run2.stderr), '멈춘 까닭');

/* 막힌 칸 노출 낮추기(--lower, 2026-12-05) — 노출 줄만 바뀌고 장면은 그대로 · 90번은 의상 줄이 그 단계 글 · 올리기는 안 된다 */
const lowDir = path.join(tmp, 'low'), tool = path.join(ROOT, 'tools/casual-plan.cjs');
const pr = cp.spawnSync(process.execPath, [tool, 'gumiho', '--world', 'fantasy', '--usage', 'none', '--cosplay-usage', 'none', '--seed', '5', '--slots', '2', '--records', tmp, '--out', lowDir], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(pr.status, 0, '낮추기 시험 계획: ' + pr.stderr);
const rd = n => JSON.parse(fs.readFileSync(path.join(lowDir, `fantasy-casual${n}.bestiary_cine_gloss_r2-ui.json`), 'utf8'));
const b2 = rd(2), b90 = rd(90);
assert(b2.read && b2.read.usage === 'none' && b2.read.otherWorlds && typeof b2.read.otherWorlds === 'object', '일상컷 기록에 계획 때 읽은 것(read) — ' + JSON.stringify(b2.read));
/* 계획 파일 · 기록에 세계컷 색 · 디테일 깃발이 남는다(2026-12-11) */
{
  const pj = JSON.parse(fs.readFileSync(path.join(lowDir, 'plan.json'), 'utf8')).cuts.find(c => c.n === 2);
  assert.equal(!!pj.wcol, !!b2.scene.wcol, 'plan.json 과 기록의 wcol'); assert.equal(!!pj.wdet, !!b2.scene.wdet, 'plan.json 과 기록의 wdet');
  assert(pj.wcol || pj.wdet || !M.wdetOk(pj), '한 칸만 짜도 몫(넷 × 1/1)만큼 붙는다');
  assert.equal(/^WORLD COLOURS: /m.test(b2.prompt), !!b2.scene.wcol, '기록 지시문의 WORLD COLOURS');
  assert.equal(!!b90.scene.wcol, !P.colorFixed(b90.scene.outfit), '90번 기록 scene.wcol');
}
const lo = a => cp.spawnSync(process.execPath, [tool, 'gumiho', '--world', 'fantasy', '--lower', a, '--plan', lowDir], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(lo('2=moderate,90=low').status, 0, '낮추기');
const a2 = rd(2), a90 = rd(90);
assert.equal(a2.scene.axes.skin_exposure, 'moderate'); assert.deepEqual(a2.lowered, [{ from: 'bold', to: 'moderate' }]);
assert.notEqual(a2.prompt, b2.prompt, '칸 2 지시문이 그대로');
const lines = t => t.split('\n'), d2 = lines(a2.prompt).filter((l, i) => l !== lines(b2.prompt)[i]);
assert(d2.length === 1 && /^Outfit:/.test(d2[0]), '칸 2: 노출 말고 다른 줄이 바뀜 — ' + d2.join(' / '));
assert.equal(a90.scene.outfit, M.ownRow(M.cardOf('gumiho'), 'fantasy').outfit.low, '90번 의상 줄이 low 글');
assert.equal(a90.own.level, 'low');
assert.equal(lo('2=moderate').status, 2, '같은 단계로 다시(올리기)를 못 막음');
/* 다른 세계 — 몸은 사람 · 입는 장비를 이름으로 벗긴다(2026-12-05 「일상컷 꼬리장식 숨기기가 잘 안먹나봐」), 90번은 장비 일부가 되니 「뒤로 끌리는 것 없음」 줄은 뺀다 */
assert(/fully human/.test(b2.prompt) && /Nothing tail-, wing- or fin-like/.test(b2.prompt) && /her worn equipment \(nine long sashes/.test(b2.prompt), '판타지 일상컷에 사람 몸 · 장비 벗기 줄이 없다');
assert(/fully human/.test(a90.prompt) && !/Nothing tail-/.test(a90.prompt), '90번 사람 몸 줄');
assert.equal(lo('2=bold').status, 2, '올리기를 못 막음');

/* 세계 결 표 — 세계마다 바탕 · 묶음 여덟 · 꾸밈(종류 넷 이상) · 무늬 · 데니어 천, 묶음은 있는 옷 갈래만, 그 세계 금지 낱말 없음 */
{
  const CL = M.PROPS.clothes, fams = new Set(require('../data/casual-tree.json').outfits.map(f => f.key)), GK = Object.keys(CL.family_groups);
  assert.equal(GK.length, 8, '묶음 여덟');
  const seenFam = new Set();
  for (const [g, list] of Object.entries(CL.family_groups)) for (const f of list) { assert(fams.has(f), '없는 옷 갈래 ' + f); assert(!seenFam.has(f), '두 묶음에 든 갈래 ' + f); seenFam.add(f); assert(CL.group_ko[g], '묶음 한글 ' + g); }
  for (const f of ['traditional', 'drape', 'retro', 'game_cosplay']) assert(!seenFam.has(f), f + ' 는 묶음에 넣지 않는다(옷 자체가 시대)');
  for (const sk of ['fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk', 'lore_old']) {
    const ws = CL[sk], at = '세계 결 ' + sk;
    assert(ws && ws.en && ws.ko && ws.prints && ws.hosiery, at + ': 바탕 · 무늬 · 데니어 천');
    for (const g of GK) assert(ws.groups[g] && ws.groups[g].en && ws.groups[g].ko, at + ': 묶음 ' + g);
    assert(ws.touches.length >= 8 && new Set(ws.touches.map(x => x.kind)).size >= 4, at + ': 꾸밈 여덟 · 종류 넷 이상');
    assert.equal(new Set(ws.touches.map(x => x.key)).size, ws.touches.length, at + ': 꾸밈 열쇠 겹침');
    const all = [ws.en, ws.prints, ws.hosiery, ...Object.values(ws.groups).map(x => x.en), ...ws.touches.map(x => x.en)].join(' ');
    assert(M.worldOk(sk, all), at + ': 그 세계 금지 낱말 — ' + (all.match(M.BANNED[sk]) || [])[0]);
  }
  /* 머리 칸이 있으면 머리 꾸밈 없음 · 가까운 구도엔 신발 없음 */
  const sp = CL.steampunk.touches, hair = sp.find(x => x.kind === 'hair'), shoe = sp.find(x => x.kind === 'shoes');
  assert(!P.touchOk(hair, { hair: 'x', frame: 'full_body' }) && P.touchOk(hair, { frame: 'full_body' }), '머리 칸 · 머리 꾸밈');
  assert(!P.touchOk(shoe, { frame: 'waist_up' }) && P.touchOk(shoe, { frame: 'full_body' }), '구도 · 신발');
  const st = M.stylize([{ n: 1, place: 'x', ofam: 'everyday', frame: 'waist_up', hair: 'y' }], [], () => 0.3, 'steampunk')[0];
  assert.equal(st.wtouch.length, 2); assert(st.wtouch.every(k => !['hair', 'shoes'].includes(sp.find(x => x.key === k).kind)), '계획기가 머리 · 신발 꾸밈을 걸렀다');
}

/* 밤 컷의 빛(2026-12-06 — 솔라펑크 밤 컷에 「sunlit」 · 「strong sunlight」 · 「a sunny square」 가 붙던 것). 세계 밝은 분위기는 그대로, 실제 빛은 시간대 · 날씨 */
{
  const NIGHT = ['night_out', 'past_midnight'];
  assert.deepEqual(BC.times.filter(x => x.night).map(x => x.key), NIGHT, '밤 시간대 표시');
  for (const k of ['water_beach', 'pet_dove_square', 'wd_solarpunk_forest_cafe', 'wd_fantasy_guild_hall', 'll_siren_sunset_cove'])
    assert(M.placeRules(k).times && !M.placeRules(k).times.some(t => NIGHT.includes(t)), k + ': 낮 글 장소는 밤 시간대를 안 받는다');
  assert.deepEqual(M.placeRules('wd_fantasy_guild_hall').times, ['midday']); assert.equal(M.placeRules('cafe').times, null, '시간 글 없는 장소는 그대로');
  const o = { world: 'solarpunk', tree: require('../data/casual-tree.json'), tree2: M.tree2raw, bc: BC, props: M.PROPS };
  const at = (time, x = {}) => P.buildCasual(D, 'qinglong', { place: 'park_pond', frame: 'full_body', season: 'summer', time, ...x }, o);
  const day = at('midday'), night = at('night_out'), cold = at('past_midnight', { season: 'winter', cityWeather: 'clear_cold' });
  const W = BC.world_lines.worlds.solarpunk;
  assert(!/sunlit/.test(W.guard_en) && /hopeful/.test(W.guard_en), '솔라펑크 guard — 시간 없는 밝은 분위기');
  assert(day.includes(trimS(W.guard_en)) && !day.includes(trimS(W.night_en)), '낮 — night_en 없음');
  for (const t of [night, cold]) {
    assert(t.includes(trimS(W.night_en)) && /\bhopeful\b/.test(t), '밤 — 밝은 분위기 + 밤 빛');
    assert(!/\b(?:sunlit|sunlight|sunny|sunshine|daylight)\b/i.test(t.replace(/^(?:Style|Light): .*$/gm, '')), '밤 지시문에 해 낱말 — ' + (t.match(/^.*\b(?:sunlit|sunlight|sunny|sunshine|daylight)\b.*$/im) || [])[0]);
  }
  assert(/a hot, close night/.test(night) && /strong sunlight/.test(day), '한여름 — 밤 글 · 낮 글');
  assert(/frozen night sky/.test(cold), '맑고 찬 날 — 밤 글');
  const hat = M.PROPS.clothes.solarpunk.touches.find(x => x.key === 'sun_hat');
  assert(!P.touchOk(hat, { frame: 'full_body', time: 'night_out' }) && P.touchOk(hat, { frame: 'full_body', time: 'midday' }), '밤엔 해 가리개 모자 없음');
}
/* 여러 색 조합(2026-12-07, 명세 2판) — 새 묶음 넷(투톤 · 톤온톤 · 포인트 · 컬러 블록)은 multi · line · shade 표, 무늬도 multi(line · shade 없음).
   계획기는 한 묶음 안 여러 색 · 단색 반반, 새 묶음 컷엔 shade 를 적고 조립은 {color} = shade en(계획에 없으면 hash 로 하나) */
{
  const colors = T.CASUAL.colors, by = k => colors.find(c => c.key === k), NEW = ['twotone', 'tonal', 'pop', 'block'];
  assert.equal(colors.length, 19, '옷 색 묶음 열아홉(옛 열둘 + 새 넷 + 2026-12-28 공통 색 셋)');
  assert.deepEqual(colors.filter(c => c.multi).map(c => c.key), ['pattern', ...NEW], '여러 색 묶음 — 무늬 + 새 넷');
  assert(!by('pattern').line && by('pattern').shades.length >= 7, '무늬는 colorLine 그대로 · shade 일곱 넘게(2026-12-14 삼국 shade 옮김)');
  assert(colors.reduce((a, c) => a + (c.shades || []).length, 0) >= 96, '구체 색(shade) 아흔여섯 넘게 — 옛 열둘 묶음에도 삼국 · 원소와 같은 70(2026-12-14)');
  assert(colors.every(c => !('weight' in c)), 'weight 칸 없음(2판 — 갈래 먼저 반반)');
  assert(NEW.every((k, i) => by(k).shades.length >= [8, 6, 7, 5][i]), 'shade 수 — 8 · 6 · 7 · 5 넘게');
  const HUES = ['pink', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'brown', 'black', 'white', 'grey'];
  for (const k of NEW) for (const x of by(k).shades) assert(x.ko && x.en && x.hues.length && x.hues[0] === x.hue && x.hues.every(h => HUES.includes(h)), k + '.' + x.key + ' shade 칸');
  for (const w of ['fantasy', 'steampunk', 'solarpunk', 'lore_old']) for (const k of NEW) assert(M.worldOk(w, by(k).en + ' ' + by(k).line), k + ' 묶음 글에 ' + w + ' 금지 낱말');
  /* 계획기 — 한 묶음 안 multi · 단색 반반(색 붙는 컷 여덟이면 넷 · 넷), 다른 쪽 안에선 앞서 쓴 묶음 뒤로 */
  const dummy = n => Array.from({ length: n }, (_, i) => ({ n: i + 1, outfit: 'a flowing dress' }));
  for (let seed = 1; seed <= 20; seed++) {
    let x = seed; const rc = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
    const cuts = M.colorize(dummy(8), [], [], rc, 'cyberpunk'), m = cuts.filter(c => M.isMulti(c.color)).length;
    assert.equal(m, 4, 'seed ' + seed + ': 여덟 중 multi 넷');
    assert.equal(new Set(cuts.map(c => c.color)).size, 8, 'seed ' + seed + ': 한 묶음 안 같은 묶음 없음');
  }
  const usedM = ['pattern', 'twotone', 'tonal'].map(color => ({ color }));
  for (let seed = 1; seed <= 10; seed++) { let x = seed; const rc = () => (x = (x * 69069 + 1) % 4294967296) / 4294967296;
    const got = M.colorize(dummy(4), [], usedM, rc, 'cyberpunk').filter(c => M.isMulti(c.color)).map(c => c.color);
    assert.deepEqual(got.sort(), ['block', 'pop'], '앞서 쓴 multi 묶음은 뒤로 — ' + got); }
  /* (b) shade — 머리 갈래(hues)에 든 것 피함 · 그 세계 금지 낱말 shade 거름 · 한 묶음 안 같은 shade 없음 · shade 는 그 묶음 것 */
  const cyb = { ...M.cardOf('gumiho'), world: 'cyberpunk' }, hair = P.hairHues(D, 'gumiho', 'cyberpunk');   /* silver-lilac → grey · purple */
  assert.deepEqual(hair, ['grey', 'purple'], '머리 갈래 읽기');
  const tn = M.shadeize(Array.from({ length: 4 }, (_, i) => ({ n: i + 1, color: 'tonal' })), cyb, 'cyberpunk', [], [], () => 0.3).map(c => c.shade);
  assert.equal(new Set(tn).size, 4, '한 묶음 안 같은 shade 없음');
  assert(!tn.includes('tonal_grey') && !tn.includes('tonal_purple'), '머리 갈래(grey · purple) shade 피함 — ' + tn);
  const all6 = M.shadeize(Array.from({ length: 6 }, (_, i) => ({ n: i + 1, color: 'tonal' })), cyb, 'cyberpunk', [], [], () => 0.3).map(c => c.shade);
  assert.equal(new Set(all6).size, 6, '머리 갈래를 다 피하면 남는 게 없을 때 안 피함');
  const steam = { ...M.cardOf('gumiho'), world: 'steampunk' };
  const bl = M.shadeize(Array.from({ length: 5 }, (_, i) => ({ n: i + 1, color: 'block' })), steam, 'steampunk', [], [], () => 0.5).map(c => c.shade);
  assert(!bl.includes('block_mustard'), '스팀펑크 금지 낱말 rust 든 shade 거름 — ' + bl);
  { const ps = M.shadeize([{ n: 1, color: 'pastel', shade: 'navy_white' }], cyb, 'cyberpunk')[0].shade; assert(by('pastel').shades.some(x => x.key === ps), '다른 묶음 shade 는 그 묶음 shade 로 다시 — ' + ps); }
  assert(M.check([{ ...colorCut.cut, color: 'pastel', shade: 'navy_white' }], colorCut.card, []).some(e => /shade navy_white/.test(e)), '검사 — shade 는 그 묶음 것');
  /* (a) 새 묶음은 line 글 + shade en, 말이 두 번 나오지 않음 · 옛 묶음은 colorLine + 묶음 en 그대로 */
  assert(colorCut, '옷 색이 붙은 보통 컷이 있어야 한다');
  const { card, world, cut } = colorCut, outfitOf = x => (M.record(card, world, { ...cut, ...x }).prompt.match(/^Outfit: .*$/m) || [''])[0];
  for (const k of NEW) {
    const [pre, post] = by(k).line.split('{color}'), core = pre.replace(/^ — (?:in )?/, '').replace(/[,;\s]+$/, '').trim();
    for (const x of by(k).shades) {
      const o = outfitOf({ color: k, shade: x.key });
      assert(o.includes(pre + x.en) && o.includes(post), k + '.' + x.key + ' — line + shade en: ' + o);
      assert(!o.includes(by(k).en) && !o.includes('the outfit colour reads clearly at first glance'), k + '.' + x.key + ' — 묶음 en · colorLine 없음');
      if (core) { assert(!x.en.includes(core), k + '.' + x.key + ' — shade 안에 line 앞말'); assert.equal(o.split(core).length, 2, k + '.' + x.key + ' — line 앞말 한 번: ' + o); }
    }
    const h1 = outfitOf({ color: k, shade: undefined }), h2 = outfitOf({ color: k, shade: undefined });
    assert(h1 === h2 && by(k).shades.some(x => h1.includes(pre + x.en)), k + ' — 계획에 shade 가 없으면 hash 로 늘 같은 shade');
  }
  /* 옛 열둘(line 없음 — 2026-12-14 삼국 shade 70 옮김)은 colorLine + shade en, 묶음 en(「such as …」)은 안 실림 */
  for (const k of ['pastel', 'pattern']) for (const x of by(k).shades) { const o = outfitOf({ color: k, shade: x.key }); assert(o.includes(' — in ' + x.en) && !o.includes(by(k).en), k + '.' + x.key + ' — colorLine + shade en: ' + o); }
  /* (c) 색이 박힌 옷(colorFixed)엔 안 붙는다 — 계획기도 조립기도 */
  const fixed = { ...cut, outfit: 'a black slip dress', item: '', color: 'twotone', shade: 'navy_white' };
  assert.equal(M.colorize([{ ...fixed }])[0].color, undefined, 'colorFixed 옷엔 계획기가 색을 안 단다');
  const fo = (M.record(card, world, fixed).prompt.match(/^Outfit: .*$/m) || [''])[0];
  assert(fo.startsWith('Outfit: a black slip dress') && !fo.includes('navy blue and crisp white') && !fo.includes('each on its own piece'), 'colorFixed 옷엔 색 줄 없음: ' + fo);
}
function trimS(s) { return String(s).replace(/\s+/g, ' ').trim(); }
/* 사건 전용 금지 낱말(2026-12-12 — 고구려 논길에 「빠진 인이어 모니터」): 옛 장소 · 판타지는 인이어 · 자전거 · 택시 · 자판기, 스팀펑크는 인이어 · 택시만 */
{ const inear = 'her in-ear monitor has slipped out mid-step', bike = 'the chain of her bicycle has just slipped off — she is crouched beside the bike';
  for (const w of ['lore_old', 'fantasy', 'steampunk']) assert(!M.eventWordOk(w, inear), w + ' 인이어 사건 막힘');
  assert(!M.eventWordOk('lore_old', bike) && !M.eventWordOk('fantasy', bike) && M.eventWordOk('steampunk', bike), '자전거 — 옛 장소 · 판타지만 막힘(스팀펑크는 그 시대에도 있다)');
  for (const w of ['cyberpunk', 'mecha', 'solarpunk', 'lore']) assert(M.eventWordOk(w, inear) && M.eventWordOk(w, bike), w + ' 은 그대로');
  assert(!M.EV_BANNED.note && !('note' in M.EV_BANNED), '설명 칸은 낱말 목록 아님'); }

/* 등 덮는 옷(2026-12-14 — data/bestiary-casual.json back_cover): 날개 · 꼬리가 있는 신수의 전승 세계 컷엔 망토 · 긴 코트 · 로브 · 배낭이 없다.
   숨기 · 코스프레 칸 · 다른 세계 · 날개 · 꼬리 없는 신수는 그대로. 옷 꾸밈(겹쳐 입기 시스루 로브)도 고를 때 빠진다 */
{ const BRE = new RegExp(M.BC.back_cover.re, 'i'), slots = Array.from({ length: 11 }, (_, i) => i + 1);
  let seen = 0;
  for (const key of ['gumiho', 'unicorn', 'medusa']) for (const seed of [3, 7]) {
    const card = { ...M.cardOf(key), world: 'lore' }, res = M.plan(card, slots, [], { seed, size: 11, cosplayUsed: [] });
    assert.deepEqual(M.check(res.cuts, card, []), [], key + ' 전승 묶음 규칙');
    const winged = key !== 'medusa';
    for (const c of res.cuts) {
      if (winged && !c.sfree && !c.ofree && !c.hide && !M.isCosplay(c)) { seen++; assert(!BRE.test(c.outfit || ''), key + ' ' + c.n + '번 등 덮는 옷'); }
      if (winged && c.ostyle && c.ostyle.layer) assert.notEqual(c.ostyle.layer, 'sheer_robe', key + ' 겹쳐 입기 로브');
    }
    const plain = res.cuts.find(c => !c.sfree && !c.ofree && !c.hide && !M.isCosplay(c));
    const errs = M.check(res.cuts.map(c => c === plain ? { ...c, outfit: 'a wool cape coat over a fine knit dress with ankle boots' } : c), card, []).filter(e => /back_cover/.test(e));
    assert.equal(errs.length, winged ? 1 : 0, key + ' 망토 코트를 넣으면 ' + (winged ? '잡는다' : '그대로'));
    const hid = res.cuts.find(c => c.hide);
    if (hid) assert.equal(M.check(res.cuts.map(c => c === hid ? { ...c, outfit: 'a long trench coat over a knit dress' } : c), card, []).filter(e => /back_cover/.test(e)).length, 0, key + ' 숨기 컷은 긴 코트 그대로');
  }
  const solar = { ...M.cardOf('gumiho'), world: 'solarpunk' }, sres = M.plan(solar, slots, [], { seed: 3, size: 11, cosplayUsed: [] }), sp = sres.cuts.find(c => !c.sfree && !c.ofree && !M.isCosplay(c));
  assert.equal(M.check(sres.cuts.map(c => c === sp ? { ...c, outfit: 'a wool cape coat over a fine knit dress' } : c), solar, []).filter(e => /back_cover/.test(e)).length, 0, '다른 세계는 그대로');
  assert(seen > 20, '본 컷 ' + seen);
}

/* 보이는 꼴 · 보조 축 · 쏠림 상한(2026-12-17 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 — 2 · 3단계):
   표 similar_places 열쇠가 다 있는 장소 · 묶음은 둘 이상 · 갓파 기송관 우체국 둘은 한 묶음, 자세 꼴 열쇠(rail_rear · rail_rear_3q 같은 꼴),
   위 여섯 세계 새 묶음 — 판(vary)이 적히고 비슷한 장소 · 같은 꼴 둘 없음 · 보조 축 부딪힘 없음 · 되는 축은 늘 고름,
   판 없는 옛 컷엔 새 규칙이 안 걸린다(같은 묶음에서 판만 지우면 걸림이 사라진다) */
{
  const gen = new Set([...require('../data/casual-tree.json').places, ...(require('../data/casual-tree-v2.json').extra_places || [])].map(p => p.key).concat(Object.keys(P.placeIndex(BC))));
  assert(M.VARY >= 1, '표 variety.version');
  for (const [k, g] of Object.entries(M.SIMILAR)) {
    assert(Array.isArray(g.places) && g.places.length >= 2 && String(g.why || '').trim(), 'similar_places ' + k + ' — 둘 이상 · why');
    for (const p of g.places) assert(gen.has(p), 'similar_places ' + k + ' — 없는 장소 ' + p);
    for (const w of g.worlds || []) assert(WORLDS.includes(w), 'similar_places ' + k + ' — 세계 ' + w);
  }
  /* 최근 장소(near) · 신수별 장소(home) — 2026-12-28 사용자 「장소 둘 다 진행」: 최근 스물넷 묶음 안에서만 세고, 바로 앞 여섯 묶음이 쓴 곳은 LAST_W, 그 세계 것만 */
  { const sets = Array.from({ length: 30 }, (_, i) => ({ world: 'mecha', order: '1|' + String(i).padStart(2, '0'), places: ['p' + i, 'same'] })), n = M.nearPlaces([...sets, { world: 'fantasy', order: '9', places: ['elsewhere'] }], 'mecha');
    assert.equal(n.place.same, M.NEAR_SETS); assert(!n.place.p0 && n.place.p29 === 1 && !n.place.elsewhere, '최근 묶음 · 그 세계만 센다');
    assert.equal(Object.keys(n.last).filter(k => k !== 'same').length, M.LAST_SETS, '바로 앞 묶음'); assert(n.last.p29 && !n.last.p20);
    const cuts = [['a', 'mecha', 'cafe'], ['a', 'fantasy', 'home_kitchen']].map(([c, w, place]) => M.tagScene({ place }, w, c)), u = M.sceneUsage('', 'x', cuts, 'mecha');
    assert(!u.near && !JSON.stringify(cuts).includes('_world'), '기록 없이(none) 짜면 옛 무게 · 세계 표는 기록에 안 남는다');
    for (const k of Object.keys(P.placeIndex(BC)).filter(k => k.startsWith('hm_'))) { const pr = P.placeRow(BC, k), row = globalThis.AtelierCasualTreeV2.place(M.T2, k); assert(pr.creature && pr.world && row.worlds_only.length === 1 && row.worlds_only[0] === pr.world, k + ' — 그 신수 · 그 세계만');
      assert.deepEqual(M.T2.v2.place_lands[k], [pr.creature], k); } }
  assert(M.looksSame('tube_post', 'wd_steampunk_tube_post_hall', 'steampunk'), '갓파 스팀펑크 2 · 5번 기송관 우체국은 한 묶음');
  assert(!M.looksSame('street_laundromat', 'ul_laundromat', 'fantasy') && M.looksSame('street_laundromat', 'ul_laundromat', 'lore'), '세계가 정해진 묶음은 그 세계에서만');
  assert.equal(M.SHAPE_OF.get('rail_rear'), M.SHAPE_OF.get('rail_rear_3q'), '난간 뒷모습 둘은 같은 꼴');
  assert.notEqual(M.SHAPE_OF.get('rail_rear'), M.SHAPE_OF.get('stand_rear_env'), '난간 기대기와 그냥 서기는 다른 꼴');
  let filled = 0, can = 0;
  for (const { card, world, cuts } of VARY_SEEN) {
    const sc = cuts.filter(c => !c.sfree), at = 'gumiho ' + world + ' 새 묶음';
    assert(sc.every(c => c.vary === M.VARY), at + ': 판(vary)');
    if (sc.some(c => c.varyLoose)) continue;   /* 넷째 판(풀어 짠 묶음)은 아래 규칙을 안 본다 */
    for (let i = 0; i < sc.length; i++) for (let j = i + 1; j < sc.length; j++) {
      assert(!M.looksSame(sc[i].place, sc[j].place, world), at + ': 비슷한 장소 ' + sc[i].place + ' · ' + sc[j].place);
      assert(sc[i].preset === sc[j].preset || M.shapeOfCut(sc[i]) !== M.shapeOfCut(sc[j]), at + ': 같은 자세 꼴 ' + sc[i].preset + ' · ' + sc[j].preset);
    }
    for (const c of sc) {
      assert.equal(M.auxClashFree(c), '', at + ' ' + c.n + ': 보조 축 부딪힘');
      for (const ax of ['light', 'depth', 'spot']) { const l = M.auxCands(c, ax, card).filter(v => !M.auxClash({ ...c, [ax]: v }, ax)); if (!l.length || (ax === 'light' && c.situ === 'sheer_light')) continue; can++; if (c[ax]) filled++; else assert.fail(at + ' ' + c.n + ': 되는 보조 축 ' + ax + ' 이 비었다'); }
    }
    /* 판을 지우면(옛 기록) 새 규칙이 안 걸린다 — 두 컷을 같은 꼴 · 비슷한 장소로 만들어 본다 */
    const a = sc.find(c => !M.capExempt(c)) || sc[0], b = sc.find(c => c !== a && c.preset);
    const twin = cuts.map(c => c === b ? { ...c, place: 'tube_post' } : c === a ? { ...c, place: 'wd_steampunk_tube_post_hall' } : c);
    if (world === 'steampunk') {
      assert(M.check(twin, card, []).some(e => /similar_places/.test(e)), at + ': 비슷한 장소를 넣으면 잡는다');
      assert(!M.check(twin.map(c => { const { vary, staging, ...x } = c; return x; }), card, []).some(e => /similar_places|similar_presets|variety/.test(e)), at + ': 판 없는 옛 컷엔 안 걸린다');
    }
  }
  assert(filled === can && can > 50, '되는 빛 · 깊이 · 화면 자리는 늘 고른다 ' + filled + '/' + can);
  /* 부딪힘 — 뒤 3/4 에 역광, 유리 너머에 얕은 벽 */
  assert(M.auxClash({ light: 'back', body: 'rear_3q' }) && M.auxClash({ view: 'glass', depth: 'flat' }) && !M.auxClash({ light: 'side', body: 'rear_3q' }), '보조 축 부딪힘 표');
  /* 쏠림 상한은 무게 — 상한이 찬 꼴을 보통 칸이 고를 무게가 깎인다(필수 칸은 그대로) */
  { const fake = Array.from({ length: 6 }, (_, i) => ({ n: i + 1, posture: 'stand', support: 'none', camera: 'eye', gaze: 'camera', head: 'with_body', place: 'p' + i }));
    const card = { ...M.cardOf('gumiho'), world: 'lore' }, p = { key: 'x', posture: 'stand', support: 'none', camera: 'eye', gaze: 'camera', head: 'with_body' };
    assert(M.varyRoom(card, fake, false).weight(p) < 0.01 && M.varyRoom(card, fake, true).weight(p) > M.varyRoom(card, fake, false).weight(p), '쏠림 상한 무게'); }
  assert(M.auxClash({ spot: 'low_small', event: 'x' }) && !M.auxClash({ spot: 'low_small' }), "'*' 는 비지 않은 아무 값");
}

/* 방향형 컷(staging 'free', 2026-12-17 4단계 — 사용자 「캐릭터 외형과 화풍은 엄격하게 고정하고, 장면 연출은 생성 모델에 좀 더 자유를 주는 방향」 → 「응 4단계도 진행해줘」):
   위 여섯 세계 새 묶음 — 고정형 갈래(사건 · 무기 손질 · 두 손 소품 동작 · 표 variety.staging)엔 없고, 방향형 컷의 지시문은 STAGING 하나 · 손 · 다리 · 받침 줄 없음 · 「그것만 든다」 없음,
   같은 장면에서 staging 만 지우면 옛 글(손 줄) 그대로 · 고정형 한 손 소품 컷엔 「그것만 든다」 가 남는다 · 순간 글은 어느 손인지 말하지 않는다 · 쏠림 상한이 찬 값은 다시 뽑지 않는다 */
{
  assert(M.STG && M.VARY >= 2, '표 variety.staging · 판 2');
  let stg = 0, all = 0, oneProp = 0, moment = 0;
  for (const { card, world, cuts } of VARY_SEEN) {
    for (const c of cuts.filter(x => !x.sfree)) {
      all++; const at = 'gumiho ' + world + ' ' + c.n, u = globalThis.AtelierCasualTreeV2.use(M.T2, c.use);
      if (c.staging) assert(M.stageable(c), at + ': 방향형은 고정형 갈래가 아닌 컷');
      if (c.event || M.isGear(c) || (u && u.hands === 'both')) assert(!c.staging, at + ': 사건 · 무기 손질 · 두 손 소품 동작은 고정형');
      const p = M.record(card, world, c).prompt;
      if (c.staging) {
        stg++;
        assert.equal((p.match(/^STAGING:/gm) || []).length, 1, at + ': STAGING 줄 하나');
        assert(!/^(?:RIGHT HAND|LEFT HAND|BOTH HANDS|LEGS|SUPPORT):/m.test(p), at + ': 손 · 다리 · 받침 줄 없음');
        assert(!/\bin PROP\b|\bnear arm\b|\bfar arm\b|it is all she holds|her own (?:right|left) hand/.test(p), at + ': 빠진 줄을 가리키는 글 · 「그것만 든다」 · 손 좌우 없음');
        if (/^MOMENT:/m.test(p)) { moment++; assert(!/^MOMENT:.*\b(?:right|left)\b/m.test(p), at + ': 순간 글에 좌우 없음'); }
        const { staging, ...fixed } = c, q = M.record(card, world, fixed).prompt;   /* 같은 장면 고정형 — 옛 글 그대로(손 줄) */
        assert(!/^STAGING:/m.test(q) && (/^(?:RIGHT HAND|BOTH HANDS):/m.test(q) || /^PROP:/m.test(q)), at + ': staging 을 지우면 고정형 글');
      } else {
        assert(!/^STAGING:|^MOMENT:/m.test(p), at + ': 고정형엔 STAGING · MOMENT 없음');
        if (u && u.hands === 'one' && !c.event) { oneProp++; assert(/^PROP: with her own (?:right|left) hand .*it is all she holds/m.test(p), at + ': 고정형 한 손 소품은 「그것만 든다」 그대로'); }
      }
    }
  }
  assert(stg >= 6 && stg < all, '방향형 컷이 있다 ' + stg + '/' + all);
  /* 순간 글 — 한 손 값은 「one …」 · 둘째는 「her other …」 · 두 손 값은 글 그대로 · 좌우가 박힌 두 손 값은 표 · 뜻 없는 손 · 소품 손은 없다 */
  { const mo = (right, left) => P.stagingMoment(M.T2, { right, left }, BC);
    assert.deepEqual(mo('hair_tuck', 'natural'), ['one hand tucks hair behind her ear']);
    assert.deepEqual(mo('cheek', 'chin_table'), ['the fingertips of one hand rest lightly on her cheek', 'her other hand cups her chin, that elbow resting on the table']);
    assert.deepEqual(mo('arms_crossed', 'arms_crossed'), ['her arms are folded loosely across her chest']);
    assert(/^she lifts a slim conductor's baton/.test(mo('baton_beat', 'baton_beat')[0]), '좌우가 박힌 두 손 값은 표 moment_en');
    assert.deepEqual(mo('natural', 'down'), []); assert.deepEqual(mo('prop', 'rail'), []);
    for (const h of require('../data/casual-tree-v2.json').hands) for (const x of mo(h.key, 'natural').concat(mo('natural', h.key))) assert(!/\{side\}|\b(?:right|left)\b|^one fingertips\b/.test(x), '순간 글 ' + h.key + ': ' + x); }
  /* 쏠림 상한 — 눈높이 · 카메라 보기 · 머리 = 몸 방향이 이미 찬 묶음에서 다시 뽑는 컷은 그 값을 안 고른다(후보가 있으면) */
  { const { card, cuts } = VARY_SEEN.find(x => x.cuts.some(c => c.staging && M.stageCombos(c, x.card.g).some(y => y.camera !== 'eye' && y.gaze !== 'camera' && y.head !== 'with_body')));
    const c = cuts.find(x => x.staging && M.stageCombos(x, card.g).some(y => y.camera !== 'eye' && y.gaze !== 'camera' && y.head !== 'with_body'));
    const full = Array.from({ length: 4 }, (_, i) => ({ n: 20 + i, posture: 'sit_floor', support: 'none', body: ['front', 'front_3q', 'side', 'rear_3q'][i], head: 'with_body', camera: 'eye', gaze: 'camera', place: 'x' + i, preset: '' }));
    for (let s = 1; s <= 8; s++) { const one = { ...c, staging: undefined }; M.stagize([one], full, (() => { let a = s * 7919; return () => ((a = (a * 1103515245 + 12345) % 2147483648) / 2147483648); })(), null, card.g);
      assert(one.staging === 'free' && one.camera !== 'eye' && one.gaze !== 'camera' && one.head !== 'with_body', '상한이 찬 값은 다시 뽑지 않는다 ' + [one.camera, one.gaze, one.head]); } }
  /* 옛 컷(판 · staging 없음)에 staging 을 붙이면 묶음 검사가 잡는다 */
  { const { card, cuts } = VARY_SEEN[0], ev = cuts.find(c => c.event);
    assert(M.check(cuts.map(c => c === ev ? { ...c, staging: 'free' } : c), card, [], [], { size: 11 }).some(e => /방향형/.test(e)), '사건 컷에 staging — 잡는다'); }
  /* 기록 읽기 구멍(2026-12-17 1단계 검증) — 색인 폴더 · 없는 폴더는 멈춘다 · 기록이 있는 세계는 등록이 없어도 다른 세계 */
  { const recs = path.join(tmp, 'rr'), idx = path.join(tmp, 'idx'); fs.mkdirSync(path.join(recs, 'gumiho'), { recursive: true }); fs.mkdirSync(idx, { recursive: true });
    fs.writeFileSync(path.join(idx, 'casual-index.json'), '{}'); fs.writeFileSync(path.join(recs, 'gumiho', 'mecha-casual3.' + M.STYLE + '-ui.json'), '{}');
    assert.deepEqual(M.readGaps(recs, M.sceneFiles, 'x', '--usage'), [], '기록 폴더는 통과');
    assert(M.readGaps(idx, M.sceneFiles, 'x', '--usage').some(e => /일상컷 기록.*없다/.test(e)) && M.readGaps(path.join(tmp, 'nope'), M.sceneFiles, 'x', '--usage').some(e => /없는 폴더/.test(e)), '색인 · 없는 폴더는 멈춘다');
    assert.throws(() => M.cosplayReposOk({ 'cosplay-usage': idx }), /일상컷 기록.*없다/, '--cosplay-usage 를 줘도 본다'); assert(M.cosplayReposOk({ 'cosplay-usage': 'none' }));
    const c2 = { ...M.cardOf('gumiho'), worlds: ['lore', 'fantasy'] };
    assert.deepEqual(M.otherWorldList(c2, [path.join(recs, 'gumiho')]), ['lore', 'fantasy', 'mecha'], '기록이 있는 세계도 다른 세계로'); }
}

/* 장소 세부 조각(2026-12-17 5단계 — 사용자 「같은 옵션이 배정되더라도 장면이 다르게 구성되도록 생성룰을 개선」 → 「5단계 진행해줘」):
   위 여섯 세계 새 묶음 — 조각이 있는 장소의 판 3 컷엔 placeParts(표의 core · 공간 구조 · 선택 요소 그대로), Place 줄은 조립한 글(조각을 지우면 본 문장 그대로) · 낱말 수가 본 문장의 len 몫 안(꼭 싣는 것이 늘린 것 말고),
   자세가 기대는 특징(난간 · 카운터)은 core 에 없으면 그 특징 낱말이 든 조각을, 숨기 컷 글의 「crowd」 는 군중 조각을 늘 싣는다, 덜 쓴 조각부터, 판 2 컷 · 자유 설계 · 직업컷엔 없다 */
{
  const C2v = globalThis.AtelierCasualTreeV2, PPc = M.PARTS, band = PPc.len;
  assert(M.VARY >= M.PARTS_FROM && M.PARTS_FROM === 3, '판 3 · place_parts.from');
  let parted = 0, can = 0;
  for (const { card, world, cuts } of VARY_SEEN) for (const c of cuts) {
    const at = 'gumiho ' + world + ' ' + c.n, pp = c.sfree || c.own ? null : P.placeParts(C2v.place(M.T2, c.place), world, BC);
    if (!pp) { assert(!c.placeParts, at + ': 조각 없는 장소 · 자유 설계 · 직업컷엔 placeParts 없음'); continue; }
    can++; assert(c.placeParts, at + ': 조각이 있는 장소 ' + c.place + ' 인데 placeParts 가 없다'); parted++;
    const x = c.placeParts, p = M.record(card, world, c).prompt, orig = P.placeEn(C2v.place(M.T2, c.place), world, BC);
    assert.equal(x.core, pp.core, at + ': core 는 표 그대로');
    assert(!x.layout || pp.layouts.includes(x.layout), at + ': 공간 구조는 표에서');
    assert(x.details.length >= 1 && x.details.every(d => pp.details.includes(d)) && new Set(x.details).size === x.details.length, at + ': 선택 요소는 표에서 · 겹치지 않게');
    assert.deepEqual(x.details, pp.details.filter(d => x.details.includes(d)), at + ': 선택 요소는 표 차례');
    const line = (/^Place: (.+)$/m.exec(p) || [])[1] || '';
    assert.equal(line, P.partsText(x) + '.', at + ': Place 줄은 조립한 글');
    if (x.details.length <= 3) assert(M.wordCount(line) <= Math.ceil(M.wordCount(orig) * band[1]) + 1, at + ': 낱말 수 ' + M.wordCount(line) + ' — 본 문장 ' + M.wordCount(orig));
    const { placeParts, ...bare } = c; assert.equal(((/^Place: (.+)$/m.exec(M.record(card, world, bare).prompt) || [])[1]), orig.replace(/\.?$/, '.'), at + ': 조각을 지우면 본 문장 그대로');
  }
  assert(parted === can && parted >= 15, '조각이 있는 장소의 새 컷은 다 조각 ' + parted + '/' + can);
  /* 꼭 싣는 것 — 난간에 기대는 자세(rail_waist)는 카운터가, 숨기 컷은 군중이 */
  const card = { ...M.cardOf('kappa'), world: 'steampunk' }, R = s => { let a = s * 7919 + 1; return () => ((a = (a * 1103515245 + 12345) % 2147483648) / 2147483648); };
  for (let s = 1; s <= 12; s++) {
    const lean = { n: 1, vary: 3, place: 'wd_steampunk_tube_post_hall', posture: 'lean_rail', support: 'none' };
    M.partize([lean], [], R(s), null, card);
    assert(lean.placeParts && [lean.placeParts.layout || '', ...lean.placeParts.details].some(d => M.FEAT_RE.rail_waist.test(d)), '난간 · 카운터에 기대면 카운터 조각 ' + JSON.stringify(lean.placeParts));
    const hid = { n: 2, vary: 3, place: 'wd_steampunk_opera_foyer', posture: 'stand', support: 'none', hide: true };
    M.partize([hid], [], R(s), null, card);
    assert(hid.placeParts.details.some(d => /crowd/.test(d)), '숨기 컷은 군중 조각 ' + JSON.stringify(hid.placeParts));
  }
  /* 덜 쓴 것부터 — 기록에서 둘만 안 쓴 선택 요소면 그 둘 */
  { const pp = P.placeParts(C2v.place(M.T2, 'wd_steampunk_tube_post_hall'), 'steampunk', BC), keep = pp.details.slice(2, 4);
    const usage = { place: {}, parts: Object.fromEntries(pp.details.filter(d => !keep.includes(d)).map(d => ['wd_steampunk_tube_post_hall|' + d, 9])) };
    for (let s = 1; s <= 6; s++) { const c = { n: 1, vary: 3, place: 'wd_steampunk_tube_post_hall', posture: 'stand', support: 'none' }; M.partize([c], [], R(s), usage, card);
      assert(keep.every(d => c.placeParts.details.includes(d)), '덜 쓴 선택 요소부터 ' + c.placeParts.details); } }
  /* 판 2 컷(4단계에 짠 계획) · 직접 쓴 장소 글엔 안 붙는다 */
  { const a = { n: 1, vary: 2, place: 'wd_steampunk_tube_post_hall', posture: 'stand' }, b = { n: 2, vary: 3, place: 'wd_steampunk_tube_post_hall', posture: 'stand', placeText: 'x' };
    M.partize([a, b], [], R(1), null, card); assert(!a.placeParts && !b.placeParts, '판 2 · placeText 컷엔 조각 없음'); }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`일상컷 계획 검사 통과 — 여섯 세계 × 열한 장 + 90번(지시문 ${cutsSeen} 장)`);
