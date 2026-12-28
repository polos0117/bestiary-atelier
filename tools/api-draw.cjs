#!/usr/bin/env node
/* 신수 세계 그림 뽑기 — OpenAI 그림 API(삼국 공방 tools/api-draw.cjs 를 이 공방 꼴로 줄여 옮김, 2026-12-04).
   사용자 2026-12-04 「기존 도시공방 같이 각 세계별로 이미지 만들고 설계문 2개 gpt 설계 2개해서 내가 보고 고르는식으로 하자」.
   기본 길은 GPT 세션이 그리는 것(docs/GPT_WORLD.md · tools/prompt-pack.cjs). 이 도구는 사용자가 「API 로」 신수 · 세계 · 장수를 말했을 때만.
   키는 환경 변수 OPENAI_API_KEY 로만 읽는다(어디에도 적지 않는다). 클라우드 세션은 NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt.

   node tools/api-draw.cjs world <신수> <세계> --out <폴더> [--n 2] [--variant 2]   우리 설계 → <세계>-ours1.png · -ours2.png(2안은 -oursb1 · b2)
   (GPT 설계 주문 · 검사는 tools/prompt-pack.cjs build · check — 이 도구는 API 로 그릴 때만. 사용자가 허락한 신수 · 세계 · 장수만)
   node tools/api-draw.cjs free  <신수> <세계> --text <글 파일> --tag gpt1 --out <폴더> [--other <글 파일>]
                                                                                GPT 설계 한 장 → <세계>-gpt1.png(틀을 안 지키면 그리지 않는다)
   node tools/api-draw.cjs casual <계획 폴더> --world <세계> --out <폴더> [--slots 1,2] [--free N=<채운 지시문>] [--ref-size 768|0]
                                                                                일상컷(images/edits, 참고 그림 = 계획의 ref 세계 그림) → <세계>-casualN.png + -casualN_generation.json
                                                                                (화풍은 BESTIARY_STYLE · --style — 계획을 짠 화풍, 올리기는 prompt-pack stage-casual --generation)
   node tools/api-draw.cjs sheet <out.jpg> <그림>… [--labels 1,2,3,4]           붙여 보기 — 1 · 2 우리 설계, 3 · 4 GPT 설계
   node tools/api-draw.cjs stage <신수> [--img ../bestiary-atelier-img] [--img2 ../bestiary-atelier-img-2] [--img3 ../bestiary-atelier-img-3] [--img4 ../bestiary-atelier-img-4] [--img5 ../bestiary-atelier-img-5] [--style bestiary_api25] <png>=<세계>…
                                                                                고른 그림 → 둘째 그림 저장소 img/ 에 webp(품질 90) + 첫째 records/<신수>/<세계>.<화풍>-ui.json,
                                                                                그리고 data/img.json 을 다시 쓴다(tools/register-images.py). 같은 이름이 있으면 멈춘다(덮지 않는다)
   node tools/api-draw.cjs usage <폴더>                                         호출 · 토큰 합계
   공통: [--model gpt-image-2.6-sunburst] [--quality medium]
   2.5 API(--model gpt-image-2.5-sunburst)로 그린 것은 stage --style bestiary_api25 로 올린다(파일 · 기록 이름이 그 열쇠, 2026-12-08)
   막히면 같은 지시문으로 한 번 더, 또 막히면 그 자리를 건너뛰고 끝에 알린다(종료 코드 3). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..');
const P = require('../lib/prompt-bestiary.js');
require('../lib/casual-tree-v2.js'); const C2 = globalThis.AtelierCasualTreeV2;   /* 자유 설계 제출본 · 검사(2026-12-15 freeSubmit · freeCheck) */
const DESIGN = process.env.API_DRAW_DESIGN || path.join(ROOT, 'data', 'bestiary-design.json');
const D = JSON.parse(fs.readFileSync(DESIGN, 'utf8'));
const BASE = process.env.API_DRAW_BASE || 'https://api.openai.com/v1';
const MODEL = 'gpt-image-2.6-sunburst', SIZE = '1024x1536';

function parse(argv) {
  const o = { _: [], quality: 'medium', n: 2, model: MODEL };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { o._.push(a); continue; }
    if (a === '--free') { (o.free = o.free || []).push(argv[i + 1]); i++; continue; }   /* 일상컷 자유 칸 — 여러 번 */
    o[a.slice(2)] = argv[i + 1]; i++;
  }
  return o;
}
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const today = () => new Date().toISOString().slice(0, 10);
function py(code, args) { const r = cp.spawnSync('python3', ['-c', code, ...args], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr || 'python 실패'); return r.stdout; }
function logUsage(out, row) { fs.appendFileSync(path.join(out, 'usage.jsonl'), JSON.stringify(row) + '\n'); }
function need(card, world) {
  if (!P.find(D, card)) throw new Error('신수가 없다: ' + card);
  if (P.WORLDS.indexOf(world) < 0) throw new Error('세계는 ' + P.WORLDS.join(' · '));
}

async function call(url, body, isForm) {
  const key = process.env.OPENAI_API_KEY; if (!key) throw new Error('OPENAI_API_KEY 가 없다');
  const r = await fetch(url, { method: 'POST', headers: isForm ? { Authorization: 'Bearer ' + key } : { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: isForm ? body : JSON.stringify(body) });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) { /* 글 그대로 */ }
  if (!r.ok) { const e = new Error((j && j.error && j.error.message) || t.slice(0, 300)); e.status = r.status; e.safety = /safety|rejected/i.test(e.message); throw e; }
  return j;
}
async function draw({ model, quality, prompt, out, name }) {
  const retries = [];
  for (let n = 1; n <= 2; n++) {
    const t0 = Date.now();
    try {
      const j = await call(BASE + '/images/generations', { model, prompt, n: 1, size: SIZE, quality, output_format: 'png' });
      const png = Buffer.from(j.data[0].b64_json, 'base64');
      fs.writeFileSync(path.join(out, name + '.png'), png);
      retries.push({ n, status: 'ok' });
      const gen = { tool: 'tools/api-draw.cjs', model, endpoint: 'images/generations', size: [1024, 1536], quality, usage: j.usage || null,
        seconds: (Date.now() - t0) / 1000, png_sha256: sha(png), prompt_sha256: sha(prompt), retries, date: today() };
      logUsage(out, { name, model, output_tokens: (j.usage || {}).output_tokens || null, input_tokens: (j.usage || {}).input_tokens || null, seconds: gen.seconds, at: new Date().toISOString() });
      console.log(name + ' 받았다 ' + gen.seconds.toFixed(1) + '초');
      return gen;
    } catch (e) {
      retries.push({ n, status: e.safety ? 'safety' : 'error ' + (e.status || '') });
      logUsage(out, { name, model, blocked: !!e.safety, error: e.message.slice(0, 160), at: new Date().toISOString() });
      console.log(name + ' 막힘(' + n + ') — ' + e.message.slice(0, 140));
    }
  }
  return { blocked: true, retries };
}
function record(card, world, prompt, gen) {
  const c = P.find(D, card);
  return { creature: card, ko: c.ko, world, world_ko: D.worlds[world].ko, style: P.STYLE_KEY, prompt, generation: gen };
}
function writeRec(out, name, rec) { fs.writeFileSync(path.join(out, name + '_record.json'), JSON.stringify(rec, null, 1) + '\n'); }

/* GPT 설계 글의 틀 · 검사는 tools/prompt-pack.cjs 한 곳(주문 = 묶음의 <세계>-free.txt) */
const Pack = require('./prompt-pack.cjs');

async function cmdWorld(o) {
  const [card, world] = o._; need(card, world); fs.mkdirSync(o.out, { recursive: true });
  const v = Number(o.variant || 1), r = P.build(D, card, world, v); if (r.missing.length) throw new Error('설계가 비었다: ' + r.missing.join(', '));
  const blocked = [];
  for (let i = 1; i <= Number(o.n); i++) {
    const name = world + '-ours' + (v === 2 ? 'b' : '') + i, gen = await draw({ model: o.model, quality: o.quality, prompt: r.text, out: o.out, name });
    if (gen.blocked) { blocked.push(name); continue; }
    writeRec(o.out, name, record(card, world, r.text, { ...gen, design: v === 2 ? 'ours2' : 'ours1', sil: r.sil }));
  }
  return blocked;
}
async function cmdFree(o) {
  const [card, world] = o._; need(card, world); fs.mkdirSync(o.out, { recursive: true });
  const text = fs.readFileSync(o.text, 'utf8').trim(), tag = o.tag || 'gpt1', name = world + '-' + tag;
  const other = o.other ? fs.readFileSync(o.other, 'utf8') : null, errs = Pack.fillErrors(card, world, text, other).concat(Pack.dealErrors(card, world, text, other));
  if (errs.length) throw new Error('GPT 설계 글이 틀을 안 지켰다 — 그리지 않는다:\n  ' + errs.join('\n  '));
  const prompt = text.replace(/^SUMMARY:.*\n+/, '');
  const gen = await draw({ model: o.model, quality: o.quality, prompt, out: o.out, name });
  if (gen.blocked) return [name];
  writeRec(o.out, name, record(card, world, prompt, { ...gen, design: tag,
    summary: ((/^SUMMARY:\s*(.+)$/m.exec(text) || [])[1] || '').trim(), free_by: o.by || 'claude' }));
  return [];
}
/* 일상컷(2026-12-08 사용자 「일상컷도 2.5로 이어서 만들어서 같은 키로 올려줘」) — 계획 기록(casual-plan --out)의 지시문 그대로, 참고 그림은 그림 저장소의 그 세계 그림.
   자유 칸(「…」 이 남은 지시문)은 --free N=<채운 지시문> 이 없으면 그리지 않는다. 막히면 같은 글로 한 번 더 — 그래도 막히면 끝에 알린다(노출 낮추기는 casual-plan --lower) */
const CASUAL_SIZE = { '2:3': '1024x1536', '1:1': '1024x1024', '3:2': '1536x1024' };
async function cmdCasual(o) {
  const dir = o._[0], world = o.world; if (!dir || P.WORLDS.indexOf(world) < 0) throw new Error('casual <계획 폴더> --world <세계>');
  const style = o.style || process.env.BESTIARY_STYLE || P.STYLE_KEY; if (P.STYLES.indexOf(style) < 0) throw new Error('화풍 열쇠가 아니다: ' + style);
  fs.mkdirSync(o.out, { recursive: true });
  const re = new RegExp('^' + world + '-casual(\\d+)\\.' + style + '-ui\\.json$'), free = {};
  [].concat(o.free || []).forEach(x => { const i = x.indexOf('='); free[Number(x.slice(0, i))] = x.slice(i + 1); });
  const want = o.slots ? String(o.slots).split(',').map(Number) : null, blocked = [];
  const recs = fs.readdirSync(dir).map(f => [re.exec(f), f]).filter(([m]) => m).map(([m, f]) => [Number(m[1]), f]).filter(([n]) => !want || want.includes(n)).sort((a, b) => a[0] - b[0]);
  if (!recs.length) throw new Error('계획 기록이 없다(' + style + '): ' + dir);
  const R = imgRepos(o), refSize = o['ref-size'] == null ? 768 : Number(o['ref-size']);
  for (const [n, f] of recs) {
    const rec = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), name = world + '-casual' + n;
    const prompt = free[n] ? fs.readFileSync(free[n], 'utf8').trim() : rec.prompt;
    if (/: …/.test(prompt)) { console.log(name + ' — 자유 칸이 비었다(--free ' + n + '=<채운 지시문>) · 건너뜀'); blocked.push(name); continue; }
    const bad = free[n] ? C2.freeCheck(prompt) : [];   /* 출력과 다른 비율 · 방향(2026-12-15 검토 I118) */
    if (bad.length) { console.log(name + ' — 자유 설계 덩어리: ' + bad.join(' · ') + ' · 건너뜀'); blocked.push(name); continue; }
    /* 그림 모델에 보낼 글(2026-12-15 지시문 검토 4묶음) — 자유 칸은 설계 주문 줄(머리 · 피할 최근 장면 · 사건 종류 · 옷 갈래 …)을 뺀 제출본. 채운 지시문은 기록 free_prompt, 보낸 글은 submitted_prompt */
    const send = free[n] ? C2.freeSubmit(prompt) : prompt;
    const ref = rec.ref && R.find(rec.ref); if (!ref) throw new Error('참고 그림이 그림 저장소에 없다: ' + rec.ref);
    let sent = ref;
    if (refSize) { sent = path.join(o.out, '.ref-' + refSize + '-' + path.basename(ref, '.webp') + '.png');
      if (!fs.existsSync(sent)) py(`import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').resize((int(sys.argv[3]),int(sys.argv[4])),Image.LANCZOS).save(sys.argv[2])`, [ref, sent, String(refSize), String(Math.round(refSize * 1.5))]); }
    const size = CASUAL_SIZE[(rec.scene || {}).aspect] || CASUAL_SIZE['2:3'], retries = [];
    let gen = null;
    for (let k = 1; k <= 2 && !gen; k++) {
      const t0 = Date.now();
      try {
        const fd = new FormData();
        fd.append('model', o.model); fd.append('prompt', send); fd.append('size', size); fd.append('quality', o.quality); fd.append('n', '1');
        fd.append('image[]', new Blob([fs.readFileSync(sent)], { type: 'image/png' }), path.basename(sent));
        const j = await call(BASE + '/images/edits', fd, true), png = Buffer.from(j.data[0].b64_json, 'base64');
        fs.writeFileSync(path.join(o.out, name + '.png'), png); retries.push({ n: k, status: 'ok' });
        gen = { tool: 'tools/api-draw.cjs', model: o.model, endpoint: 'images/edits', size: size.split('x').map(Number), quality: o.quality, usage: j.usage || null,
          seconds: (Date.now() - t0) / 1000, png_sha256: sha(png), prompt_sha256: sha(send), ref_sent: sent === ref ? null : { size: [refSize, Math.round(refSize * 1.5)], sha256: sha(fs.readFileSync(sent)) }, retries, date: today() };
        if (free[n]) { gen.free_prompt = prompt; if (send !== prompt) gen.submitted_prompt = send; }
        logUsage(o.out, { name, model: o.model, endpoint: 'images/edits', output_tokens: (j.usage || {}).output_tokens || null, input_tokens: (j.usage || {}).input_tokens || null, seconds: gen.seconds, at: new Date().toISOString() });
        console.log(name + ' 받았다 ' + gen.seconds.toFixed(1) + '초');
      } catch (e) {
        retries.push({ n: k, status: e.safety ? 'safety' : 'error ' + (e.status || '') });
        logUsage(o.out, { name, model: o.model, blocked: !!e.safety, error: e.message.slice(0, 160), at: new Date().toISOString() });
        console.log(name + ' 막힘(' + k + ') — ' + e.message.slice(0, 140));
      }
    }
    if (!gen) { blocked.push(name); continue; }
    fs.writeFileSync(path.join(o.out, name + '_generation.json'), JSON.stringify(gen, null, 1) + '\n');
  }
  return blocked;
}
function cmdSheet(o) {
  const [outFile, ...files] = o._;
  py(`import sys
from PIL import Image, ImageDraw, ImageFont
out=sys.argv[1]; fs=sys.argv[3:]; lab=sys.argv[2].split(',')
W,H,TOP=420,630,30
try: F=ImageFont.truetype('/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',20)
except Exception: F=ImageFont.load_default()
im=Image.new('RGB',(W*len(fs),TOP+H),'white'); d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    t=Image.open(f).convert('RGB'); t.thumbnail((W,H)); im.paste(t,(i*W+(W-t.width)//2,TOP))
    d.text((i*W+8,5),lab[i] if i<len(lab) else str(i+1),fill='black',font=F)
im.save(out,quality=88)`, [outFile, o.labels || files.map((_, i) => i + 1).join(','), ...files]);
  console.log('→ ' + outFile);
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
  const card = o._[0]; if (!P.find(D, card)) throw new Error('신수가 없다: ' + card);
  const R = imgRepos(o), img = R.img;
  for (const x of o._.slice(1)) {
    const i = x.lastIndexOf('='), png = x.slice(0, i), world = x.slice(i + 1);
    need(card, world);
    const recFile = png.replace(/\.png$/, '_record.json'); if (!fs.existsSync(recFile)) throw new Error('기록이 없다: ' + recFile);
    const rec = JSON.parse(fs.readFileSync(recFile, 'utf8'));
    if (rec.creature !== card || rec.world !== world) throw new Error('기록의 신수 · 세계(' + rec.creature + ' · ' + rec.world + ')가 자리와 다르다: ' + x);
    /* 화풍 열쇠 — 기본 모델(MODEL)로 그린 것은 P.STYLE_KEY, 다른 모델(2.5 API)로 그린 것은 --style 로 그 열쇠(P.API_KEY)를 꼭 준다(2026-12-08) */
    const model = (rec.generation || {}).model, style = o.style || (model === MODEL ? P.STYLE_KEY : null);
    if (!style) throw new Error(model + ' 로 그린 그림이다 — --style ' + P.API_KEY + ' 처럼 화풍 열쇠를 준다: ' + x);
    if (P.STYLES.indexOf(style) < 0) throw new Error('화풍 열쇠가 아니다: ' + style + ' (' + P.STYLES.join(' · ') + ')');
    if (style === P.STYLE_KEY && model !== MODEL) throw new Error(model + ' 그림을 ' + style + ' 로 올리지 않는다 — --style ' + P.API_KEY);
    rec.style = style;
    const file = card + '_' + world + '_' + style + '_f.webp';
    const dst = path.join(R.open, 'img', file), recDst = path.join(img, 'records', card, world + '.' + style + '-ui.json');
    const hit = R.find(file) || [recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
    py(`import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
assert im.size==(1024,1536), im.size
im.save(sys.argv[2],'WEBP',quality=90,method=6)`, [png, dst]);
    rec.file = file; rec.generation = { ...rec.generation, webp: { quality: 90 } }; rec.imported = today();
    fs.mkdirSync(path.dirname(recDst), { recursive: true }); fs.writeFileSync(recDst, JSON.stringify(rec, null, 1) + '\n');
    console.log('  + ' + path.basename(R.open) + '/img/' + file + ' · ' + path.basename(img) + '/' + path.relative(img, recDst) + ' (' + rec.generation.design + ')');
  }
  const r = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), ...R.regArgs], { encoding: 'utf8', cwd: ROOT });
  process.stdout.write(r.stdout || ''); if (r.status) throw new Error(r.stderr || '등록 실패');
}
function cmdUsage(o) {
  const f = path.join(o._[0], 'usage.jsonl'); if (!fs.existsSync(f)) { console.log('기록 없음'); return; }
  const rows = fs.readFileSync(f, 'utf8').trim().split('\n').map(l => JSON.parse(l)), ok = rows.filter(r => !r.error);
  console.log('호출 ' + rows.length + ' · 그림 ' + ok.length + ' · 막힘 ' + (rows.length - ok.length) +
    ' · 출력 토큰 ' + ok.reduce((a, r) => a + (r.output_tokens || 0), 0));
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2), o = parse(rest);
  if (cmd === 'sheet') { cmdSheet(o); return 0; }
  if (cmd === 'stage') { cmdStage(o); return 0; }
  if (cmd === 'usage') { cmdUsage(o); return 0; }
  const fn = { world: cmdWorld, free: cmdFree, casual: cmdCasual }[cmd];
  if (!fn) { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 20).join('\n')); return 2; }
  if (!o.out) throw new Error('--out <폴더> 가 필요하다');
  const blocked = await fn(o);
  if (blocked.length) { console.log('막혀 건너뛴 자리: ' + blocked.join(' · ')); return 3; }
  return 0;
}
if (require.main === module) main().then(c => process.exit(c), e => { console.error(e.message); process.exit(1); });
module.exports = {};
