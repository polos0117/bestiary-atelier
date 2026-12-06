/* 설계표 검사기를 돌리고, 망가뜨린 표를 검사기가 잡는지 본다. */
const assert = require('node:assert/strict');
const cp = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const D = JSON.parse(fs.readFileSync('data/bestiary-design.json', 'utf8'));

function run(table) {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'bst-')), 'd.json');
  fs.writeFileSync(f, JSON.stringify(table));
  const r = cp.spawnSync('python3', ['-I', '-X', 'utf8', 'tools/bestiary-design.py', 'check', f], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}
const ok = run(D);
assert.equal(ok.code, 0, ok.out);

const bad = [
  ['세계 빠짐', t => { delete t.creatures[0].worlds.solarpunk; }, /세계는 여섯 모두/],
  ['다섯 세계에 몸 특징', t => { t.creatures[0].worlds.fantasy.traits = 'fox ears'; }, /몸 특징 칸/],
  ['무기 빈 칸', t => { t.creatures[0].worlds.mecha.weapon = ''; }, /mecha\.weapon 비었다/],
  ['어린 말', t => { t.creatures[0].worlds.lore.costume += ' like a schoolgirl'; }, /금지 낱말/],
  ['나이 글 칸(옛 꼴)', t => { t.creatures[0].age = 'late twenties'; }, /look\.age 열쇠 하나/],
  ['없는 나이 열쇠', t => { t.creatures[0].look.age = 'teen'; }, /look\.age 는/],
  ['닮은 얼굴', t => { t.creatures[1].look = { ...t.creatures[0].look }; }, /얼굴이 .+ 와 너무 닮았다/],
  ['없는 실루엣', t => { t.creatures[0].worlds.mecha.look.sil = 'robe'; }, /mecha\.look\.sil 이 낱말 표에 없다/],
  ['1안 2안 같은 실루엣', t => { const W = t.creatures[0].worlds.fantasy; W.alt.sil = W.look.sil; }, /1안 · 2안 실루엣이 같다/],
  ['다섯 세계 노출 칸', t => { t.creatures[0].worlds.cyberpunk.exposure = 'x'; }, /실루엣이 정한다/],
  ['전승 2안 옷 없음', t => { delete t.creatures[0].worlds.lore.alt.costume; }, /전승 2안은 옷/],
  ['열쇠 겹침', t => { t.creatures[1].key = t.creatures[0].key; }, /열쇠가 겹친다/],
  ['세계 열쇠', t => { t.worlds.modern = t.worlds.mecha; }, /세계 열쇠는 정확히/],
  ['근거 주소', t => { t.creatures[0].src = ['ko.wikipedia.org/x']; }, /src 는 https/],
  ['실사 얼굴 말', t => { t.creatures[0].mark = 'an angular jaw'; }, /실사로 끄는 말: angular/],
  ['진한 입술', t => { t.creatures[1].lip = 'deep plum'; }, /입술 색이 진하다/],
  ['없는 몸', t => { t.creatures[0].look.body = 'muscular'; }, /look\.body 가 낱말 표에 없다/],
  ['모르는 칸', t => { t.creatures[0].worlds.cyberpunk.wings = 'x'; }, /모르는 칸/]
];
for (const [name, edit, re] of bad) {
  const t = JSON.parse(JSON.stringify(D));
  edit(t);
  const r = run(t);
  assert.equal(r.code, 1, name + ': 걸려야 한다\n' + r.out);
  assert.match(r.out, re, name);
}
console.log('PASS 설계표: ' + ok.out.trim().split('\n').pop() + ' · 망가뜨린 표 ' + bad.length + '가지 다 걸림');
