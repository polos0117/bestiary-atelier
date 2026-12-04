#!/usr/bin/env node
/* 신수 세계 그림 뽑기 — OpenAI 그림 API(삼국 공방 tools/api-draw.cjs 를 이 공방 꼴로 줄여 옮김, 2026-12-04).
   사용자 2026-12-04 「기존 도시공방 같이 각 세계별로 이미지 만들고 설계문 2개 gpt 설계 2개해서 내가 보고 고르는식으로 하자」.
   세계마다 넉 장 — 1 · 2 = 우리 설계(조립기 지시문 두 번), 3 · 4 = GPT 설계(Claude 가 주문을 읽고 쓴 자유 설계 글 둘).
   키는 환경 변수 OPENAI_API_KEY 로만 읽는다(어디에도 적지 않는다). 클라우드 세션은 NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt.

   node tools/api-draw.cjs world <신수> <세계> --out <폴더> [--n 2] [--variant 2]   우리 설계 → <세계>-ours1.png · -ours2.png(2안은 -oursb1 · b2)
   node tools/api-draw.cjs brief <신수> <세계>                                  GPT 자유 설계 주문(Claude 가 읽고 <세계>-gpt1.txt · gpt2.txt 를 쓴다)
   node tools/api-draw.cjs check <신수> <세계> <글 파일> [--other <글 파일>]      자유 설계 글이 틀을 지켰나(그리지 않는다)
   node tools/api-draw.cjs free  <신수> <세계> --text <글 파일> --tag gpt1 --out <폴더> [--other <글 파일>]
                                                                                GPT 설계 한 장 → <세계>-gpt1.png(틀을 안 지키면 그리지 않는다)
   node tools/api-draw.cjs sheet <out.jpg> <그림>… [--labels 1,2,3,4]           붙여 보기 — 1 · 2 우리 설계, 3 · 4 GPT 설계
   node tools/api-draw.cjs stage <신수> [--img ../bestiary-atelier-img] <png>=<세계>…
                                                                                고른 그림 → 그림 저장소 img/ 에 webp(품질 90) + records/<신수>/<세계>.<화풍>-ui.json,
                                                                                그리고 data/img.json 을 다시 쓴다(tools/register-images.py). 같은 이름이 있으면 멈춘다(덮지 않는다)
   node tools/api-draw.cjs usage <폴더>                                         호출 · 토큰 합계
   공통: [--model gpt-image-2.6-sunburst] [--quality medium]
   막히면 같은 지시문으로 한 번 더, 또 막히면 그 자리를 건너뛰고 끝에 알린다(종료 코드 3). */
'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), cp = require('node:child_process');
const ROOT = path.join(__dirname, '..');
const P = require('../lib/prompt-bestiary.js');
const DESIGN = process.env.API_DRAW_DESIGN || path.join(ROOT, 'data', 'bestiary-design.json');
const D = JSON.parse(fs.readFileSync(DESIGN, 'utf8'));
const BASE = process.env.API_DRAW_BASE || 'https://api.openai.com/v1';
const MODEL = 'gpt-image-2.6-sunburst', SIZE = '1024x1536';
const IMG_DEFAULT = path.join(ROOT, '..', 'bestiary-atelier-img');

function parse(argv) {
  const o = { _: [], quality: 'medium', n: 2, model: MODEL };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { o._.push(a); continue; }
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

async function call(url, body) {
  const key = process.env.OPENAI_API_KEY; if (!key) throw new Error('OPENAI_API_KEY 가 없다');
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify(body) });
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

/* ── 자유 설계(GPT 설계 3 · 4) ── 무엇을 지키고 무엇을 새로 짓나 */
function fixedParts(card, world) {
  const r = P.build(D, card, world), s = r.sections, c = P.find(D, card), lore = world === 'lore';
  const lines = t => t.split('\n');
  const s2 = lines(s.s2), body = s2.find(l => l.startsWith('Body and hair: '));
  const hairAt = body.indexOf('; ' + c.hair.trim().replace(/[.;,\s]+$/, ''));
  const keep = [
    ['머리 줄 앞', s.head.split(' — ')[0] + ' — '],
    ['STYLE 앞', '1. STYLE\n' + s.s1.split('\n')[1].split(' Each material')[0]],
    ['STYLE 피부 · 끝', P.SKIN + ' The sharpest detail sits on '],
    ['Age', s2.find(l => l.startsWith('Age: '))],
    ['Face', s2.find(l => l.startsWith('Face: '))],
    ['몸 · 머리색', body.slice(0, hairAt) + '; ' + c.hair.trim().replace(/[.;,\s]+$/, '') + ', '],
    ['Personality', s2.find(l => l.startsWith('Personality: '))],
    ['Anatomy', s2.find(l => l.startsWith('Anatomy: '))],
    ['COSTUME 머리', s.s3.split('\n')[0]],
    ['노출 끝말', 'Everything stays on by design and symmetrical; intimate areas covered.'],
    ['구도 앞', 'to both feet inside the frame with clear margins, about four-fifths of the image height'],
    ['구도 끝', '; camera at chest height with natural portrait perspective; her head level, chin neither raised nor tucked.'],
    ['CONSTRAINTS 첫 줄', lines(s.s5)[1]],
    ['Avoid 끝', 'photorealistic or semi-realistic rendering, realistic skin pores, wrinkles or veins, dark or heavy lipstick, a blue tint around the eyes, oily or plastic-looking skin.']
  ];
  if (lore) keep.push(['몸 특징', s2.find(l => /, part of her own body: /.test(l))]);
  else keep.push(['세 표지 머리', 'Creature motif, worn rather than grown: '], ['무기 말', '. Her weapon carries the third sign: '],
    ['몸은 사람', 'Her body is fully human — no animal ears, tail, horns, wings or scales growing from her body; the creature lives only in her headpiece, her worn equipment and hair, and her weapon.']);
  return { r, keep };
}
const lineOf = (t, h) => (String(t).split('\n').find(l => l.startsWith(h + ': ')) || '').slice(h.length + 2).trim();
function freeErrors(card, world, text, other) {
  const { r, keep } = fixedParts(card, world), errs = [];
  const body = String(text).replace(/^SUMMARY:.*\n+/, '');
  if (!/^SUMMARY: .{10,}/.test(text)) errs.push('맨 앞 SUMMARY: 한 줄이 없다');
  for (const [name, s] of keep) if (body.indexOf(s) < 0) errs.push('그대로 둘 글이 바뀌었다 — ' + name + ': ' + s.slice(0, 70));
  for (const h of ['Colours', 'Exposure (bold)', 'World', 'Pose', 'Light', 'Composition']) if (!lineOf(body, h)) errs.push(h + ' 줄이 없다');
  if (!lineOf(body, 'Costume') && !lineOf(body, 'Details')) errs.push('Costume(또는 Details) 줄이 없다');
  if (!/^5\. CONSTRAINTS$/m.test(body)) errs.push('5. CONSTRAINTS 칸이 없다');
  const same = h => lineOf(body, h) && lineOf(body, h) === lineOf(r.text, h);
  if (same('Costume') || same('Details')) errs.push('옷 줄이 우리 설계와 같다 — 새로 짓는다');
  if (same('World')) errs.push('World 가 우리 설계와 같다 — 새로 짓는다');
  if (other) {
    const o = String(other);
    if (lineOf(body, 'Costume') === lineOf(o, 'Costume')) errs.push('Costume 이 다른 GPT 설계와 같다');
    if (lineOf(body, 'World') === lineOf(o, 'World')) errs.push('World 가 다른 GPT 설계와 같다');
  }
  if (/\b(girl|teen|child|nude|naked|topless|nipples?)\b/i.test(body)) errs.push('금지 낱말');
  const w = P.words(body); if (w > 950) errs.push('너무 길다(' + w + ' 낱말 > 950)');
  return errs;
}
function brief(card, world) {
  const { r, keep } = fixedParts(card, world), c = P.find(D, card), lore = world === 'lore';
  return [
    '# GPT 자유 설계 주문 — ' + c.ko + ' · ' + D.worlds[world].ko + '(' + world + ')',
    '',
    '아래 「우리 설계」 지시문과 같은 다섯 칸 꼴로, 같은 사람의 **다른 설계** 지시문 하나를 영어로 쓴다. 맨 앞 한 줄은 `SUMMARY: <한 문장 요약>`, 빈 줄, 그다음 지시문.',
    '',
    '## 글자 그대로 둔다(검사기가 본다)',
    ...keep.map(([n, s]) => '- ' + n + ': `' + s.replace(/\n/g, ' ⏎ ') + '`'),
    '',
    '## 새로 짓는다',
    '- 머리 줄 「—」 뒤의 역할 한마디, STYLE 의 재질 줄(Each material …)과 또렷한 곳(The sharpest detail sits on …)은 새 옷에 맞게.',
    '- 머리 모양(몸 · 머리색 줄의 머리색 뒤), Costume · Colours · Exposure (bold)(과감하게 — 깊은 목선 · 맨어깨 · 맨허리 · 높은 트임 가운데서, 끝말은 그대로) · World · Pose · Light, Composition 의 「from the … 」(머리끝)과 틀 안에 둘 것.',
    lore ? '- 전승: 몸 특징 줄은 그대로. 옷 · 장면은 같은 땅 · 같은 시대 안에서 우리 설계와 확실히 다르게.'
      : '- 세 표지는 생각은 그대로(머리 장식 · 입는 장비나 머리 모양 · 「' + c.sign + '」을 실은 무기), 생김새는 새로. 무기는 한 자루 · 한 덩이로.',
    '- 둘째 설계(gpt2)는 첫째(gpt1)와 옷 꼴 · 장면 · 머리 모양 · 색이 확실히 다르게.',
    '- 그리지 않는 것: 어린 티 · 알몸 · 읽히는 글자 · 실존 캐릭터 · 끔찍한 것. 실사로 끄는 얼굴 · 몸 말도 쓰지 않는다.',
    '',
    '## 우리 설계(참고)',
    '',
    r.text
  ].join('\n');
}

async function cmdWorld(o) {
  const [card, world] = o._; need(card, world); fs.mkdirSync(o.out, { recursive: true });
  const v = Number(o.variant || 1), r = P.build(D, card, world, v); if (r.missing.length) throw new Error('설계가 비었다: ' + r.missing.join(', '));
  const blocked = [];
  for (let i = 1; i <= Number(o.n); i++) {
    const name = world + '-ours' + (v === 2 ? 'b' : '') + i, gen = await draw({ model: o.model, quality: o.quality, prompt: r.text, out: o.out, name });
    if (gen.blocked) { blocked.push(name); continue; }
    writeRec(o.out, name, record(card, world, r.text, { ...gen, design: 'ours', variant: v === 2 ? 'ours2' : 'ours', sil: r.sil }));
  }
  return blocked;
}
async function cmdFree(o) {
  const [card, world] = o._; need(card, world); fs.mkdirSync(o.out, { recursive: true });
  const text = fs.readFileSync(o.text, 'utf8').trim(), tag = o.tag || 'gpt1', name = world + '-' + tag;
  const errs = freeErrors(card, world, text, o.other ? fs.readFileSync(o.other, 'utf8') : null);
  if (errs.length) throw new Error('GPT 설계 글이 틀을 안 지켰다 — 그리지 않는다:\n  ' + errs.join('\n  '));
  const prompt = text.replace(/^SUMMARY:.*\n+/, '');
  const gen = await draw({ model: o.model, quality: o.quality, prompt, out: o.out, name });
  if (gen.blocked) return [name];
  writeRec(o.out, name, record(card, world, prompt, { ...gen, design: 'gpt_free', variant: tag,
    summary: ((/^SUMMARY:\s*(.+)$/m.exec(text) || [])[1] || '').trim(), free_by: o.by || 'claude' }));
  return [];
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
function cmdStage(o) {
  const card = o._[0]; if (!P.find(D, card)) throw new Error('신수가 없다: ' + card);
  const img = path.resolve(o.img || IMG_DEFAULT); if (!fs.existsSync(path.join(img, 'img'))) throw new Error('--img <그림 저장소> 가 아니다: ' + img);
  for (const x of o._.slice(1)) {
    const i = x.lastIndexOf('='), png = x.slice(0, i), world = x.slice(i + 1);
    need(card, world);
    const recFile = png.replace(/\.png$/, '_record.json'); if (!fs.existsSync(recFile)) throw new Error('기록이 없다: ' + recFile);
    const rec = JSON.parse(fs.readFileSync(recFile, 'utf8'));
    if (rec.creature !== card || rec.world !== world) throw new Error('기록의 신수 · 세계(' + rec.creature + ' · ' + rec.world + ')가 자리와 다르다: ' + x);
    const file = card + '_' + world + '_' + P.STYLE_KEY + '_f.webp';
    const dst = path.join(img, 'img', file), recDst = path.join(img, 'records', card, world + '.' + P.STYLE_KEY + '-ui.json');
    const hit = [dst, recDst].find(f => fs.existsSync(f)); if (hit) throw new Error('이미 있다 — 덮지 않는다: ' + hit);
    py(`import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
assert im.size==(1024,1536), im.size
im.save(sys.argv[2],'WEBP',quality=90,method=6)`, [png, dst]);
    rec.file = file; rec.generation = { ...rec.generation, webp: { quality: 90 } }; rec.imported = today();
    fs.mkdirSync(path.dirname(recDst), { recursive: true }); fs.writeFileSync(recDst, JSON.stringify(rec, null, 1) + '\n');
    console.log('  + img/' + file + ' · ' + path.relative(img, recDst) + ' (' + rec.generation.variant + ')');
  }
  const r = cp.spawnSync('python3', ['-I', '-X', 'utf8', path.join(ROOT, 'tools', 'register-images.py'), '--img', img], { encoding: 'utf8', cwd: ROOT });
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
  if (cmd === 'brief') { need(o._[0], o._[1]); process.stdout.write(brief(o._[0], o._[1]) + '\n'); return 0; }
  if (cmd === 'check') {
    need(o._[0], o._[1]);
    const errs = freeErrors(o._[0], o._[1], fs.readFileSync(o._[2], 'utf8'), o.other ? fs.readFileSync(o.other, 'utf8') : null);
    console.log(errs.length ? '틀림\n  ' + errs.join('\n  ') : '맞음 — ' + P.words(fs.readFileSync(o._[2], 'utf8')) + ' 낱말');
    return errs.length ? 1 : 0;
  }
  if (cmd === 'sheet') { cmdSheet(o); return 0; }
  if (cmd === 'stage') { cmdStage(o); return 0; }
  if (cmd === 'usage') { cmdUsage(o); return 0; }
  const fn = { world: cmdWorld, free: cmdFree }[cmd];
  if (!fn) { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 20).join('\n')); return 2; }
  if (!o.out) throw new Error('--out <폴더> 가 필요하다');
  const blocked = await fn(o);
  if (blocked.length) { console.log('막혀 건너뛴 자리: ' + blocked.join(' · ')); return 3; }
  return 0;
}
if (require.main === module) main().then(c => process.exit(c), e => { console.error(e.message); process.exit(1); });
module.exports = { freeErrors, brief, fixedParts };
