#!/usr/bin/env node
/* 일상컷 색인(2026-12-05) — 그림 저장소 records 의 일상컷 기록을 읽어 data/casual-index.json 을 쓴다. 그림은 읽지 않는다.
   사용자 2026-12-05 「도감에서는 어떻게 나와? 크게보기랑 옆으로 넘기기버튼, 옆으로 슬라이드 넘기기, 즐겨찾기, 생성시 쓴 한글 설명 다 있는건가?」 → 「응 옮겨서 만들어줘」.
   꼴은 도시 · 원소 · 삼국 · 포켓몬 색인과 같다 — 도감 크게 보기(lib/cnote.js)와 공방 모음 즐겨찾기(cnote.js)가 이 꼴만 읽는다:
     { version: 1, atelier: "bestiary", built, source, rows: [{ card, name, world, worldKo, n, date, style, path, required, requiredKo,
       family, familyKo, item, itemKo, shade, shadeKo, cosplay, free, s? }] }
   신수 공방은 묶음 규칙이 컷마다 정해져 있어(장면 칸 lifeMust · hide · 인물 사건 · 노출 갈래 · 상황 · 무기 손질) 계획 파일 없이 장면만으로 필수를 적는다 —
   한 컷이 여럿을 맡으면 「신수 장소 · 사람 사이에 숨기」 처럼 잇는다.
   s(장면 풀이): pl 장소 · act 하는 일(인물 사건이면 사건 이름) · fr 구도 · 더 보기 ex 표정 · gz 시선 · bd 몸 방향 · cam 카메라 · ln 렌즈 · tm 시간대 · ss 계절 · wt 날씨 · si 상황 노출 · mo 표지 · os 세계 결(옷 꾸밈) · ar 화면비.
   자유 설계 컷은 GPT 가 채운 Place · Activity · Framing 줄을 영어 그대로(en: 1).

     node tools/casual-index.cjs [--repos <그림 저장소>] [--out <파일>] [--check]
       --repos 기본 옆의 ../bestiary-atelier-img(등록 워크플로는 img-repo). 저장소가 없으면 쓰지 않고 멈춘다 */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const M = require('./casual-plan.cjs'), T = require('../lib/casual-text.js');
const CT = globalThis.AtelierCasualTree, C2 = globalThis.AtelierCasualTreeV2;
const tree = JSON.parse(read('data/casual-tree.json')), T2 = M.T2, tree2 = T2.v2;
const D = JSON.parse(read('data/bestiary-design.json'));
const GC = JSON.parse(read('data/game-cosplay.json')), AN = (() => { try { return JSON.parse(read('data/anime-cosplay.json')); } catch (e) { return { games: [], cuts: [] }; } })();
const ATELIER = 'bestiary', OUT = 'data/casual-index.json', REPO = 'bestiary-atelier-img', OWN_N = M.OWN_N;
const EXPOSE = (tree.required || {}).outfits || ['lingerie', 'swimwear', 'roleplay'];
const COS_FAM = (tree.cosplay || {}).outfit || 'game_cosplay';
const REC_RX = /^([a-z]+)-casual(\d+)\.([a-z0-9_]+)-ui\.json$/;
const FREE_KO = { ofree: '옷 자유', gfree: '갈래 자유', sfree: '장면 자유', xfree: '갈래 · 상황 자유' };
const FRAME_KO = { face_close: '얼굴 클로즈업', detail: '디테일', chest_up: '가슴 위', waist_up: '허리 위', three_quarter: '3/4', full_body: '전신', environmental: '환경' };
const LENS_KO = { portrait85: '85mm 인물', natural50: '50mm 표준', documentary35: '35mm 준광각', wide24: '24mm 광각' };
const CHARM_KO = { neck: '목걸이', ear: '귀걸이', wrist: '팔찌', bag: '가방 장식', belt: '허리 장식' };
/* 표정 한글 — 도시 lib/prompt-spec.js EXPRESSION_OPTIONS 의 한글(이 공방 casual-text 엔 영어 풀이만 있다) */
const EXPR_KO = { calm: '차분함', focused: '집중', soft_smile: '옅은 미소', half_smile: '은은한 미소', playful: '장난기', confident: '자신감', sensual: '자연스러운 섹시', provocative: '도발적이되 비노출',
  sleepy: '졸린 느낌', candid: '생활감', mildly_annoyed: '약간 짜증', surprised: '놀람', curious: '호기심', serious: '진지함', amused: '재미있어하는', bored: '심드렁함', pensive: '생각에 잠긴', smug: '우쭐한',
  gentle: '온화함', determined: '결의에 찬', exhausted: '지친', nostalgic: '아련한', unimpressed: '시큰둥함', flustered: '당황한', proud: '자랑스러운', wistful: '그리운 듯한', mischievous: '짓궂은',
  relieved: '안도한', cold_smile: '차가운 미소', laughing: '소리내어 웃는 · 눈 감김', laughing_open: '소리내어 웃는 · 눈 뜬 채', wink: '윙크', lip_bite: '입술 깨물기', heavy_lidded: '나른한 눈', knowing_smirk: '비웃는 미소', pout: '입술 내밀기 · 눈 뜬 채', pout_kiss: '입술 내밀기 · 눈 감고' };

const by = (list, k) => (Array.isArray(list) && k ? list.find(x => x && x.key === k) : null) || null;
const str = v => (typeof v === 'string' ? v.trim() : '');
const nz = v => (v == null || v === '' ? null : v);
const ko = x => (x && str(x.ko)) || '';
const head = s => String(s || '').split(' — ')[0].trim();
const normName = s => str(s).toLowerCase().replace(/\s+/g, ' ');
const day = s => (/^\d{4}-\d{2}-\d{2}/.exec(String(s || '')) || [''])[0];
const loadJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };

const cardKo = k => ((D.creatures || []).find(c => c.key === k) || {}).ko || k;
const worldKo = w => ((D.worlds || {})[w] || {}).ko || '';
const famKo = k => { const f = k && (C2.family(T2, k) || CT.family(tree, k)); return (f && f.ko) || null; };
const itemKo = (fam, k) => { const it = fam && k && (C2.item(T2, fam, k) || CT.item(tree, fam, k)); return (it && it.ko) || null; };
const colorKo = (k, sh) => { const c = by((T.CASUAL || {}).colors, k) || {}, x = sh && by(c.shades || [], sh); return (x && x.ko ? (c.ko ? c.ko + ' · ' : '') + x.ko : c.ko) || null; };   /* 여러 색 묶음은 shade 한글까지(2026-12-07) */
const situKo = k => head((by((T.CASUAL || {}).situations, k) || {}).ko || k);
const placeKo = k => { if (!k) return ''; let p = null; try { p = C2.place(T2, k); } catch (e) { p = null; } return ko(p) || ko(by(tree.places, k)); };
function characterKo(L, game, name) {
  const gm = ((L || {}).games || []).find(g => g.key === game); if (!gm) return null;
  const ch = (gm.characters || []).find(c => [c.name].concat(c.aka || []).some(n => normName(n) === normName(name)));
  if (ch && ch.ko) return ch.ko;
  return !gm.many && gm.character_ko ? gm.character_ko : null;
}

/* ── 자유 설계 — GPT 가 채운 줄 ── */
const lineIn = (t, name) => { const m = [...String(t || '').matchAll(new RegExp('(?:^|\\n)[ \\t]*' + name + ':[ \\t]*([^\\n]*)', 'g'))].map(x => x[1].trim()).filter(x => x && !/^…/.test(x)); return m[0] || null; };
function freeLine(r, name) {
  const g = r.generation || {}, fd = g.free_design;
  if (fd && typeof fd === 'object' && !Array.isArray(fd)) { const v = fd[name] || fd[name.toLowerCase()]; if (v && !/^…/.test(String(v).trim())) return String(v).trim(); }
  return lineIn(typeof fd === 'string' ? fd : '', name) || lineIn(g.free_prompt, name);
}
const freeKind = s => (s.gfree ? 'gfree' : s.xfree ? 'xfree' : s.ofree ? 'ofree' : s.sfree ? 'sfree' : null);

/* ── 코스프레 — generation.cosplay(그린 것) > scene.cosplay ── */
function cosplayOf(r) {
  const s = r.scene || {}, sc = s.cosplay, gn = (r.generation || {}).cosplay;
  if (s.ofam !== COS_FAM && !sc && !gn) return null;
  const filled = x => x && str(x.character);
  const source = ((gn && gn.source) || (sc && sc.source)) === 'anime' ? 'anime' : 'game', L = source === 'anime' ? AN : GC;
  const game = (gn && gn.game) || (sc && sc.game) || '';
  const character = filled(gn) ? str(gn.character) : filled(sc) ? str(sc.character) : '';
  const cut = (gn && gn.cut) || (sc && sc.cut) || String(s.item || '').replace(/^gc_/, '').replace(/_adult$/, '').split('__')[0];
  const gm = (L.games || []).find(g => g.key === game) || {};
  const chosen = (sc && sc.outfit) || (gn && gn.outfit);
  return { ...(chosen ? { outfit: chosen.key, outfitKo: chosen.ko } : {}), source, game, gameKo: gm.ko || null, character: character || null, characterKo: character ? characterKo(L, game, character) : null,
    cut: cut || null, cutKo: (by(L.cuts, cut) || by(GC.cuts, cut) || {}).ko || null, by: filled(sc) ? 'planner' : 'gpt', round: Number((sc && sc.round) || 1) };
}

/* ── 필수 — 장면 칸만으로(신수 묶음 규칙은 컷마다 정해져 있다) ── */
function requiredOf(n, s, r) {
  if (n === OWN_N || s.own) return ['own', '캐릭터만의 컷'];
  if (s.ofam === COS_FAM || s.cosplay) return ['cosplay', (((r.generation || {}).cosplay || {}).source || (s.cosplay || {}).source) === 'anime' ? '애니 · 만화 코스프레' : '게임 코스프레'];
  const tags = [];
  if (s.lifeMust) tags.push(['life', '신수 장소']);
  if (s.hide) tags.push(['hide', '사람 사이에 숨기']);
  if (s.event && M.isCharEvent(s)) tags.push(['event', '인물 사건']);
  if (!freeKind(s) && EXPOSE.includes(s.ofam)) tags.push([s.ofam, '노출 갈래(' + (famKo(s.ofam) || s.ofam) + ')']);
  if (s.situ) tags.push(['situ', '상황 노출(' + situKo(s.situ) + ')']);
  if (M.isGear(s)) tags.push(['gear', '무기 손질']);
  return tags.length ? [tags[0][0], tags.map(t => t[1]).join(' · ')] : null;
}

/* 세계 결(2026-12-05) — 지시문에 WORLD STYLE 줄이 든 기록만: 「스팀펑크 결 · 수영복 · 카메오 초커 · 짧은 레이스 장갑」 */
function styleKo(s, r) {
  if (!/WORLD STYLE/.test(String(r.prompt || ''))) return '';
  const P = require('../lib/prompt-casual-bestiary.js'), pr = !s.sfree && s.place ? P.placeRow(M.BC, s.place) : null, ws = P.styleRow(M.PROPS, P.styleKey(r.world, pr));
  if (!ws) return '';
  const fam = s.sfree ? s.gfree : s.ofree ? '' : s.ofam, g = fam && P.famGroup(M.PROPS, fam), G = M.PROPS.clothes || {};
  return [str(ws.ko).split(' — ')[0], g && (G.group_ko || {})[g], ...P.touchesOf(ws, s).map(ko)].filter(Boolean).join(' · ');
}

/* ── 장면 풀이 ── */
function detail(s, r) {
  const o = {};
  const put = (k, v) => { if (v) o[k] = v; };
  if (freeKind(s) && s.sfree) {
    put('pl', freeLine(r, 'Place')); put('act', freeLine(r, 'Activity')); put('fr', freeLine(r, 'Framing'));
    if (o.pl || o.act || o.fr) o.en = 1;
  } else {
    put('pl', s.placeText && s.own ? '' : placeKo(s.place));
    const ev = s.event && M.evRow(s.event), u = s.use && by(tree2.prop_uses, s.use), pr = s.preset && by(tree2.presets, s.preset), po = s.posture && by(tree2.postures, s.posture);
    put('act', s.own ? str((r.own || {}).job_ko) && str((r.own || {}).job_ko) + ' 일' : ev ? ko(ev) : ko(u) || ko(pr) || ko(po));
    put('fr', FRAME_KO[s.frame] || '');
    put('ex', EXPR_KO[s.expr] || '');
    if (!ev) { put('gz', ko(by(tree2.gaze, s.gaze))); put('bd', ko(by(tree2.body, s.body))); }
    put('cam', ko(by(tree2.camera, s.camera)));
    put('ln', LENS_KO[(tree2.lens || {})[s.frame]] || '');
  }
  put('tm', ko(by(M.BC.times, s.time)));
  put('ss', ko(by(M.BC.seasons, s.season)));
  put('wt', head(ko(by(M.BC.weather, s.cityWeather))));
  put('si', s.situ ? situKo(s.situ) : '');
  put('mo', [s.charm && CHARM_KO[s.charm] ? '장신구 ' + CHARM_KO[s.charm] : '', s.worn ? '장비 디테일' : '', s.wcol ? '세계컷 색' : '', s.wdet ? '세계컷 디테일' : '', (r.lowered || []).length ? '노출 낮춤 ' + r.lowered[r.lowered.length - 1].to : ''].filter(Boolean).join(' · '));
  put('os', styleKo(s, r));
  put('ar', s.aspect || '');
  return Object.keys(o).length ? o : null;
}

function scan(dir, name) {
  const top = path.join(dir, 'records'), recs = [];
  if (!fs.existsSync(top)) return recs;
  for (const card of fs.readdirSync(top).sort()) {
    const d = path.join(top, card); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).sort()) {
      const m = REC_RX.exec(f); if (!m) continue;
      const r = loadJson(path.join(d, f)); if (!r || !r.scene) continue;
      recs.push({ card, world: m[1], n: Number(m[2]), style: m[3], r, date: day(r.imported) || day((r.generation || {}).date) || day(r.date), at: `${name}/records/${card}/${f}` });
    }
  }
  return recs;
}
function rowOf(x) {
  const r = x.r, s = r.scene || {}, fk = freeKind(s), req = requiredOf(x.n, s, r);
  const row = { card: x.card, name: cardKo(x.card), world: x.world, worldKo: worldKo(x.world), n: x.n, date: x.date, style: x.style, path: x.at,
    required: req ? req[0] : null, requiredKo: req ? req[1] : null, family: null, familyKo: null, item: null, itemKo: null, shade: null, shadeKo: null, cosplay: null, free: null };
  if (req && req[0] === 'own') row.itemKo = nz(str((r.own || {}).job_ko));
  else if (fk) {
    if (fk === 'gfree') { row.family = s.gfree; row.familyKo = famKo(s.gfree); }
    row.free = { kind: fk, kindKo: FREE_KO[fk], outfit: freeLine(r, 'Outfit') };
  } else {
    row.family = nz(s.ofam); row.familyKo = famKo(s.ofam);
    if (s.ofam === COS_FAM) row.cosplay = cosplayOf(r);
    else { row.item = nz(s.item); row.itemKo = itemKo(s.ofam, s.item); row.shade = nz(s.color); row.shadeKo = row.shade ? colorKo(s.color, s.shade) : null; }
  }
  const det = detail(s, r); if (det) row.s = det;
  return row;
}
function build(dir, built = new Date().toISOString()) {
  const rows = scan(dir, REPO).map(rowOf);
  rows.sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0) || a.card.localeCompare(b.card) || a.world.localeCompare(b.world) || a.n - b.n);
  return { version: 1, atelier: ATELIER, built, source: [REPO], rows };
}
/* 줄이 같으면 그대로 둔다 — built 만 바뀌어 매시 커밋되지 않게 */
function write(doc, file) {
  const old = loadJson(file);
  if (old && JSON.stringify(old.rows) === JSON.stringify(doc.rows)) return false;
  fs.writeFileSync(file, JSON.stringify(doc) + '\n');
  return true;
}
function main(argv) {
  const opt = {}; for (let i = 0; i < argv.length; i++) { const k = argv[i].replace(/^--/, ''); opt[k] = k === 'check' ? true : argv[++i]; }
  const dir = path.resolve(opt.repos || path.join(ROOT, '..', REPO));
  if (!fs.existsSync(path.join(dir, 'records'))) { console.error('그림 저장소가 없다: ' + dir + ' — 받은 뒤 다시(반쪽 색인으로 덮지 않는다)'); return 2; }
  const doc = build(dir);
  console.log(`일상컷 색인 — ${doc.rows.length} 줄 · 필수 ${doc.rows.filter(r => r.required).length} · 코스프레 ${doc.rows.filter(r => r.cosplay).length} · 자유 설계 ${doc.rows.filter(r => r.free).length} · 장면 풀이 ${doc.rows.filter(r => r.s).length}`);
  if (opt.check) return 0;
  const file = opt.out ? path.resolve(opt.out) : path.join(ROOT, OUT);
  console.log(write(doc, file) ? '→ ' + path.relative(process.cwd(), file) : '달라진 줄 없음 — 그대로');
  return 0;
}
module.exports = { build, rowOf, requiredOf, detail, write };
if (require.main === module) process.exit(main(process.argv.slice(2)));
