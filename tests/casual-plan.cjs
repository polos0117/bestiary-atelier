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
for (const k of ['gumiho', 'unicorn']) img.img[k] = { byStyle: { bestiary_cine_gloss: { byForm: Object.fromEntries(WORLDS.map(w => [w, { f: `${k}_${w}_bestiary_cine_gloss_f.webp` }])) } } };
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

let cutsSeen = 0;
for (const [i, world] of WORLDS.entries()) {
  const card = { ...M.cardOf('gumiho'), world };
  const slots = Array.from({ length: 11 }, (_, k) => k + 1);
  const res = M.plan(card, slots, [], { seed: 101 + i, size: 11, cosplayUsed: [] });
  const cuts = res.cuts, at = 'gumiho ' + world;
  assert.equal(cuts.length, 11, at + ': 열한 장');
  assert.deepEqual(M.check(cuts, card, [], [], { size: 11 }), [], at + ': 묶음 규칙');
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
    assert.equal(r.ref, `gumiho_${world}_bestiary_cine_gloss_f.webp`, w + ': 참고 그림은 그 세계 그림');
    assert('ref_sha256' in r, w + ': 기록에 ref_sha256 자리');
    assert.equal(r.file, `gumiho_${world}_bestiary_cine_gloss_f_casual${c.n}.webp`, w + ': 파일 이름');
    assert(t.startsWith('Use the attached image as the reference — her '), w + ': 첫 줄은 참고 그림');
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
  assert.equal(r90.file, `gumiho_${world}_bestiary_cine_gloss_f_casual90.webp`, at + ': 90번 파일 이름');
  assert(r90.prompt.includes(M.ownRow(card, world).place), at + ': 90번 직업 장소');
  if (world !== 'lore') assert(/^OWN EQUIPMENT: /m.test(r90.prompt), at + ': 90번은 원래 장비 일부');
  for (const lv of ['moderate', 'low']) assert(M.ownCut(card, world, lv, () => 0.4).outfit === M.ownRow(card, world).outfit[lv], at + ': 90번 단계 ' + lv);
}
/* 90번 자세는 세계마다 다르다 */
const presets = WORLDS.map(w => M.ownRow(card0, w).preset);
assert.equal(new Set(presets).size, presets.length, '90번 자세 추천이 세계마다 달라야 한다');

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
/* 세계 그림이 없는 세계는 안 짠다 */
const img2 = JSON.parse(JSON.stringify(img)); delete img2.img.gumiho.byStyle.bestiary_cine_gloss.byForm.mecha;
fs.writeFileSync(imgFile, JSON.stringify(img2));
const run2 = cp.spawnSync(process.execPath, [path.join(ROOT, 'tools/casual-plan.cjs'), 'gumiho', '--world', 'mecha', '--usage', 'none', '--cosplay-usage', 'none'], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(run2.status, 2, '세계 그림이 없는 세계는 멈춰야 한다');
assert(/세계 그림이 등록된 세계만/.test(run2.stderr), '멈춘 까닭');

/* 막힌 칸 노출 낮추기(--lower, 2026-12-05) — 노출 줄만 바뀌고 장면은 그대로 · 90번은 의상 줄이 그 단계 글 · 올리기는 안 된다 */
const lowDir = path.join(tmp, 'low'), tool = path.join(ROOT, 'tools/casual-plan.cjs');
const pr = cp.spawnSync(process.execPath, [tool, 'gumiho', '--world', 'fantasy', '--usage', 'none', '--cosplay-usage', 'none', '--seed', '5', '--slots', '2', '--records', tmp, '--out', lowDir], { env: { ...process.env }, encoding: 'utf8' });
assert.equal(pr.status, 0, '낮추기 시험 계획: ' + pr.stderr);
const rd = n => JSON.parse(fs.readFileSync(path.join(lowDir, `fantasy-casual${n}.bestiary_cine_gloss-ui.json`), 'utf8'));
const b2 = rd(2), b90 = rd(90);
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
function trimS(s) { return String(s).replace(/\s+/g, ' ').trim(); }

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`일상컷 계획 검사 통과 — 여섯 세계 × 열한 장 + 90번(지시문 ${cutsSeen} 장)`);
