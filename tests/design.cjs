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
  ['닮은 얼굴', t => { t.creatures[1].worlds.mecha.person = { ...t.creatures[0].worlds.mecha.person, hair: { main: 'teal' } }; }, /mecha 얼굴이 .+ 와 너무 닮았다/],
  ['전승과 똑같은 세계', t => { const W = t.creatures[0].worlds; W.fantasy.person = { ...W.lore.person, hair: { main: 'teal', accent: 'gold' } }; }, /fantasy\.person 얼굴 · 몸이 전승과 똑같다/],
  ['같은 머리색', t => { const W = t.creatures; W[1].worlds.steampunk.person.hair = { ...W[0].worlds.steampunk.person.hair }; }, /steampunk 머리색이 .+ 와 같다/],
  ['옛 꼴 공통 칸', t => { t.creatures[0].eye_color = 'amber'; }, /세계마다 다르다/],
  ['그 사람 빈 칸', t => { delete t.creatures[0].worlds.solarpunk.person.skin; }, /solarpunk\.person\.skin 비었다/],
  ['안쪽 색 빈 칸', t => { delete t.creatures[0].worlds.mecha.person.hair.accent; }, /hair\.accent 비었다/],
  ['서쪽 홑꺼풀', t => { const c = t.creatures.find(c => c.region !== 'east'); c.worlds.lore.person.eyes = 'monolid'; }, /monolid 는 동쪽/],
  ['없는 실루엣', t => { t.creatures[0].worlds.mecha.look.sil = 'robe'; }, /mecha\.look\.sil 이 낱말 표에 없다/],
  ['1안 2안 같은 실루엣', t => { const W = t.creatures[0].worlds.fantasy; W.alt.sil = W.look.sil; }, /1안 · 2안 실루엣이 같다/],
  ['다섯 세계 노출 칸', t => { t.creatures[0].worlds.cyberpunk.exposure = 'x'; }, /실루엣이 정한다/],
  ['전승 2안 옷 없음', t => { delete t.creatures[0].worlds.lore.alt.costume; }, /전승 2안은 옷/],
  ['열쇠 겹침', t => { t.creatures[1].key = t.creatures[0].key; }, /열쇠가 겹친다/],
  ['세계 열쇠', t => { t.worlds.modern = t.worlds.mecha; }, /세계 열쇠는 정확히/],
  ['근거 주소', t => { t.creatures[0].src = ['ko.wikipedia.org/x']; }, /src 는 https/],
  ['실사 얼굴 말', t => { t.creatures[0].worlds.fantasy.person.mark = 'an angular jaw'; }, /실사로 끄는 말: angular/],
  ['진한 입술', t => { t.creatures[1].worlds.cyberpunk.person.lip = 'deep plum'; }, /입술 색이 진하다/],
  ['없는 몸', t => { t.creatures[0].worlds.lore.person.body = 'muscular'; }, /person\.body 가 낱말 표에 없다/],
  ['모르는 칸', t => { t.creatures[0].worlds.cyberpunk.wings = 'x'; }, /모르는 칸/],
  /* 새 신수 칸(2026-12-10 「추가 하는 신수가 있으면 조정한 내용 반영」) — 그림 없는 신수 · 세계만: 각진 · 긴 얼굴형 없음 · 두 손 · 2안 장면 넷 · 과장 없는 표정 */
  ...(() => {
    const nw = (t, f) => { const c = JSON.parse(JSON.stringify(t.creatures[0])); c.key = 'testnew'; f(c); t.creatures.push(c); };
    return [
      ['새 신수 각진 얼굴', t => nw(t, c => { c.worlds.fantasy.person.face_shape = 'soft_square'; }), /fantasy 1안 얼굴형 soft_square — 새 칸엔/],
      ['새 신수 2안 긴 얼굴', t => nw(t, c => { c.worlds.mecha.alt.person.face_shape = 'long'; }), /mecha 2안 얼굴형 long — 새 칸엔/],
      ['새 신수 한 손', t => nw(t, c => { c.worlds.cyberpunk.held = 'a glowing fan'; }), /cyberpunk\.held — 새 칸은 두 손/],
      ['새 신수 2안 장면 없음', t => nw(t, c => { delete c.worlds.steampunk.alt.scene; }), /steampunk\.alt 역할 · 손 · 장면 · 빛 — 새 칸은/],
      ['새 신수 과장된 표정', t => nw(t, c => { c.expression = 'a wicked grin'; }), /기본 표정에 과장된 말/],
      /* 머리 · 눈 색 고루(2026-12-12 「많이 안쓴것도 좀 쓰게」) — 1안 · 2안 중 하나는 덜 쓴 갈래, 눈은 호박 · 금 없이, 모르는 색 낱말 없이 */
      ['새 신수 흔한 머리색만', t => nw(t, c => { const W = c.worlds.mecha; W.person.hair.main = 'jet-black'; W.alt.person.hair = { main: 'warm chestnut-brown', accent: 'gold' }; }), /mecha 머리 주색 — 1안 · 2안 중 하나는 덜 쓴/],
      ['새 신수 흔한 눈색만', t => nw(t, c => { const W = c.worlds.solarpunk; W.person.eye_color = 'soft brown'; W.alt.person.eye_color = 'clear green'; }), /solarpunk 눈색 — 1안 · 2안 중 하나는 덜 쓴/],
      ['새 신수 둥근 얼굴 + 풍만', t => nw(t, c => { c.worlds.fantasy.person.face_shape = 'round'; c.worlds.fantasy.person.body = 'voluptuous'; }), /fantasy 1안 둥근 얼굴 \+ voluptuous 몸/],
      ['새 신수 호박 눈', t => nw(t, c => { c.worlds.fantasy.person.eye_color = 'warm amber'; }), /fantasy 1안 눈색 「warm amber」 — 새 칸 눈은 호박/],
      ['새 신수 모르는 눈색', t => nw(t, c => { c.worlds.cyberpunk.alt.person.eye_color = 'clear starlight'; }), /cyberpunk 2안 눈색 「clear starlight」 — 갈래를 모르는/]
    ];
  })(),
  /* 2안 색 구성(2026-12-07) — 같은 계열 안에서 주색 · 금속 · 덧색 세 칸 모두 1안과 다르게 */
  ...(() => {
    const at = D => D.creatures.find(c => c.key === 'phoenix').worlds.mecha;
    return [
      ['2안 색 빈 칸', t => { delete at(t).colours_alt; }, /mecha\.colours_alt 비었다/],
      ['2안 주색이 1안과 같은 갈래', t => { at(t).colours_alt.main = 'scarlet armour'; }, /main 이 1안 주색과 같은 갈래/],
      ['2안 금속이 1안과 같다', t => { at(t).colours_alt.metal = 'gold'; }, /metal 이 1안 금속\(gold\)과 같다/],
      ['2안 덧색이 1안과 같은 갈래', t => { at(t).colours_alt.accent = 'amber sensor light'; }, /accent 가 1안 덧색/],
      ['2안 색이 계열 밖', t => { at(t).colours_alt.rest = 'teal plates and a black undersuit'; }, /1안 색 계열 밖이다: teal/],
      ['2안 금속이 계열 밖', t => { at(t).colours_alt.metal = 'silver'; }, /계열 밖이다: metal:silver/],
      /* 2안 안에서도 덧색은 주색 · 둘째 색 · 금속과 다른 갈래(2026-12-07) */
      ['2안 덧색이 2안 둘째 색과 같은 갈래', t => { at(t).colours_alt.accent = 'white sensor light'; }, /2안 주색 · 둘째 색 · 금속과 같은 갈래\(white\)/],
      ['2안 덧색이 2안 금속과 같은 갈래', t => { at(t).colours_alt.accent = 'golden sensor light'; }, /2안 주색 · 둘째 색 · 금속과 같은 갈래\(metal:gold\)/],
      ['2안 덧색이 1안 끝 with 빛과 같은 갈래', t => { t.creatures.find(c => c.key === 'sphinx').worlds.mecha.colours_alt.accent = 'amber sensor light'; }, /1안 덧색\(lapis-blue accents, with small amber sensor lights\)과 같은 갈래\(orange\)/]
    ];
  })()
];
for (const [name, edit, re] of bad) {
  const t = JSON.parse(JSON.stringify(D));
  edit(t);
  const r = run(t);
  assert.equal(r.code, 1, name + ': 걸려야 한다\n' + r.out);
  assert.match(r.out, re, name);
}
console.log('PASS 설계표: ' + ok.out.trim().split('\n').pop() + ' · 망가뜨린 표 ' + bad.length + '가지 다 걸림');
