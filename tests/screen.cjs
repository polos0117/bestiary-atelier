/* 화면 검사 — 작은 정적 서버로 index.html 을 열어 카드 · 세계 탭 · 지시문 · 주소 · 좁은 화면을 본다. */
const assert = require('node:assert/strict');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const { chromium } = require('playwright');
const D = JSON.parse(fs.readFileSync('data/bestiary-design.json', 'utf8'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.md': 'text/markdown' };

const root = process.cwd();
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    const f = path.join(root, 'index.html');
    if (req.url === '/' || req.url.startsWith('/?')) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(fs.readFileSync(f)); }
    res.writeHead(404); return res.end();
  }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
  res.end(fs.readFileSync(p));
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
    await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    // 등록된 그림 하나(구미호 전승)를 흉내 — 그림 저장소 주소는 1×1 그림으로 받는다
    const k0 = D.creatures[0].key, f0 = k0 + '_lore_bestiary_cine_gloss_r2_f.webp';
    await page.route(/data\/img\.json/, r => r.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ img: { [k0]: { byStyle: { bestiary_cine_gloss_r2: { byForm: { lore: { f: f0 } } } } } }, added: {} }) }));
    await page.route(/bestiary-atelier-img/, r => r.fulfill({ status: 200, contentType: 'image/gif',
      body: Buffer.from('R0lGODlhAQABAAAAACw=', 'base64') }));
    await page.goto(base);
    await page.waitForSelector('.card');
    assert.equal(await page.locator('.card').count(), D.creatures.length, '카드 수');
    assert.equal(await page.title(), '신수 공방');
    assert.equal(await page.locator('.card .pic').count(), 1, '등록된 그림 하나만 카드에');
    assert.equal(await page.locator('.card').first().locator('.dots i.got').count(), 1, '그림 있는 세계 점');

    await page.locator('.card').first().click();
    await page.waitForSelector('#one.on .tab');
    assert.equal(await page.locator('.tab').count(), 6, '세계 탭 여섯');
    assert.match(page.url(), new RegExp('\\?c=' + D.creatures[0].key + '&w=lore$'));
    assert.match(await page.locator('.prompt pre').textContent(), /part of her own body/);
    assert.match(await page.locator('.frame img').getAttribute('src'), new RegExp(f0 + '$'), '전승 그림');
    await page.locator('.tab[data-w="mecha"]').click();
    assert.match(page.url(), /&w=mecha$/);
    assert.match(await page.locator('.prompt pre').textContent(), /Her weapon carries the third sign/);
    assert.equal(await page.locator('.signs > div').count(), 5, '실루엣 · 머리 · 세 표지');
    const v1 = await page.locator('.prompt pre').textContent();
    await page.locator('.variant[data-v="2"]').click();
    const v2 = await page.locator('.prompt pre').textContent();
    assert.notEqual(v1, v2, '2안 지시문이 다르다');
    assert.match(v2, /Silhouette: /);
    assert.equal(await page.locator('.variant[aria-pressed="true"]').getAttribute('data-v'), '2');
    assert.equal(await page.locator('.frame img').count(), 0, '그림 없는 세계는 빈 틀');

    await page.goBack();
    await page.waitForSelector('#list.on .card');

    await page.goto(base + '?c=' + D.creatures[D.creatures.length - 1].key + '&w=solarpunk');
    await page.waitForSelector('.tab[data-w="solarpunk"][aria-selected="true"]');

    /* 크게 보기(2026-12-05) — 세계 그림 + 일상컷 둘(1 · 90), 넘기기 단추 · 화살표 · 밀기 · 즐겨찾기 · 한글 설명 · 주소 p · Esc */
    const box = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    box.on('pageerror', e => errors.push(e.message));
    await box.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    const c1 = k0 + '_lore_bestiary_cine_gloss_r2_f_casual1.webp', c90 = k0 + '_lore_bestiary_cine_gloss_r2_f_casual90.webp';
    await box.route(/data\/img\.json/, r => r.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ img: { [k0]: { byStyle: { bestiary_cine_gloss_r2: { byForm: { lore: { f: f0, design: 'gpt1', casual: [c1, c90] } } } } } } }) }));
    await box.route(/data\/casual-index\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ version: 1, rows: [
      { card: k0, world: 'lore', n: 1, style: 'bestiary_cine_gloss_r2', required: 'life', requiredKo: '신수 장소', familyKo: '운동복', itemKo: '스키웨어', shadeKo: '파스텔',
        s: { pl: '빛나는 꽃의 바다', act: '꽃잎을 받는다', fr: '전신', ex: '차분함', ar: '2:3' } }] }) }));
    await box.route(/bestiary-atelier-img/, r => r.fulfill({ status: 200, contentType: 'image/gif', body: Buffer.from('R0lGODlhAQABAAAAACw=', 'base64') }));
    await box.goto(base + '?c=' + k0 + '&w=lore');
    await box.waitForSelector('.shot');
    assert.equal(await box.locator('.shot').count(), 2, '일상컷 칸 둘');
    assert.equal(await box.locator('.shots-h').textContent(), '일상컷 2');
    await box.locator('.frame .zoom').click();
    await box.waitForSelector('.lb:not([hidden])');
    assert.equal(await box.locator('.lb-count').textContent(), '1 / 3');
    assert.match(await box.locator('.lb-note').textContent(), /세계 그림 — GPT 1안/);
    assert(await box.locator('.lb-nav.prev').isDisabled(), '처음엔 이전 단추가 꺼진다');
    await box.locator('.lb-nav.next').click();
    assert.equal(await box.locator('.lb-count').textContent(), '2 / 3');
    await box.waitForFunction(() => /신수 장소/.test(document.querySelector('.lb-note').textContent));
    assert.match(await box.locator('.lb-note').textContent(), /빛나는 꽃의 바다/);
    assert.match(box.url(), new RegExp('&pic=' + c1.replace(/\./g, '\\.') + '$'), '주소에 연 그림');
    await box.locator('.lb-note .cnote-more').click();
    assert.equal(await box.locator('.lb-note .cnote-list').isVisible(), true, '더 보기');
    await box.keyboard.press('ArrowRight');
    assert.equal(await box.locator('.lb-sub').textContent(), '캐릭터만의 컷');
    assert(await box.locator('.lb-nav.next').isDisabled(), '끝에선 다음 단추가 꺼진다');
    const sb = await box.locator('.lb-stage').boundingBox();
    await box.mouse.move(sb.x + sb.width / 2 - 100, sb.y + sb.height / 2); await box.mouse.down(); await box.mouse.move(sb.x + sb.width / 2 + 100, sb.y + sb.height / 2); await box.mouse.up();
    assert.equal(await box.locator('.lb-count').textContent(), '2 / 3', '오른쪽으로 밀면 이전');
    await box.locator('.lb-fav').click();
    assert.equal(await box.locator('.lb-fav').getAttribute('aria-pressed'), 'true');
    const fav = await box.evaluate(() => JSON.parse(localStorage.getItem('atelier_favorites_v1') || '[]'));
    assert.equal(fav.length, 1); assert.equal(fav[0].a, 'bestiary'); assert.equal(fav[0].file, c1);
    assert.match(fav[0].link, new RegExp('^/bestiary-atelier/\\?c=' + k0 + '&w=lore&pic='));
    await box.keyboard.press('Escape');
    assert.equal(await box.locator('.lb').isHidden(), true, 'Esc 로 닫힌다');
    await box.waitForFunction(() => !/[?&]pic=/.test(location.search));   // 연 칸을 뒤로 걷는다(크게 보기는 한 칸 쌓인다)
    assert.match(box.url(), new RegExp('\\?c=' + k0 + '&w=lore$'));
    assert.equal(await box.locator('.shot[data-n="1"] .shot-fav').count(), 1, '담은 칸 표시');
    await box.goto(base + '?c=' + k0 + '&w=lore&p=' + c90);   // 옛 p 도 읽는다
    await box.waitForSelector('.lb:not([hidden])');
    assert.equal(await box.locator('.lb-count').textContent(), '3 / 3', '주소로 바로 연다');
    await box.close();

    /* 다른 공방 도감 기능(2026-12-07) — 새 그림 · 최근 띠 · 뒤로 가기 · 목록 스크롤 · 끝에서 다음 세계/신수 · 꽉 채우기 · 확대 · 거르기 · 목록형 · 모든 판 · 패치 기록 · 바탕 */
    const day = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const k1 = D.creatures[1].key, CS = 'bestiary_cine_gloss_r2', PS = 'bestiary_cine_gloss';   // 지금 판 · 옛 판(2026-12-08 판 올림 — 기본 보기는 지금 판만)
    const fA = k0 + '_lore_' + CS + '_f.webp', fA1 = k0 + '_lore_' + CS + '_f_casual1.webp', fB = k0 + '_lore_' + PS + '_f.webp';
    const fC = k0 + '_fantasy_' + CS + '_f.webp', fC1 = k0 + '_fantasy_' + CS + '_f_casual1.webp', fE = k1 + '_lore_' + CS + '_f.webp';
    const AS = 'bestiary_api25', fG = k1 + '_lore_' + AS + '_f.webp';   // 2.5 API 판(2026-12-08 — 열쇠에 숫자가 있어 고르개가 「지금 판」 으로 되돌아갔다)
    const reg = { img: {
      [k0]: { byStyle: { [CS]: { byForm: { lore: { f: fA, casual: [fA1] }, fantasy: { f: fC, casual: [fC1] } } }, [PS]: { byForm: { lore: { f: fB } } } } },
      [k1]: { byStyle: { [CS]: { byForm: { lore: { f: fE } } }, [AS]: { byForm: { lore: { f: fG } } } } } },
      added: { [fA]: day(3), [fA1]: day(0), [fC]: day(1), [fE]: '2025-01-01' } };
    const mk = async (w, h) => {
      const p = await browser.newPage({ viewport: { width: w || 1200, height: h || 700 } });
      p.on('pageerror', e => errors.push(e.message));
      p.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
      await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
      await p.route(/data\/img\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(reg) }));
      await p.route(/data\/casual-index\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"rows":[]}' }));
      await p.route(/bestiary-atelier-img/, r => r.fulfill({ status: 200, contentType: 'image/gif', body: Buffer.from('R0lGODlhAQABAAAAACw=', 'base64') }));
      return p;
    };
    const nav = await mk();
    await nav.goto(base + '?st=' + AS);
    await nav.waitForSelector('.card');
    assert.equal(await nav.locator('select[data-k="st"]').inputValue(), AS, '숫자 든 화풍 열쇠도 고른 채로');
    assert.match(await nav.locator('.card[data-c="' + k1 + '"] img.pic').getAttribute('src'), new RegExp(fG), '그 판 그림이 목록에');
    await nav.evaluate(() => localStorage.clear());
    await nav.goto(base);
    await nav.waitForSelector('.card');
    assert.equal(await nav.locator('.card[data-c="' + k0 + '"] .new-badge').textContent(), '새 2', '새 그림 둘(오늘 · 어제)');
    assert.equal(await nav.locator('.tools .new-n').textContent(), '새 그림 2');
    assert.equal(await nav.locator('.recent-pic').count(), 2, '최근 7일 — 신수 · 세계 묶음 둘(옛 것 · 날짜 없는 것 빼고)');
    assert.equal(await nav.locator('.recent-pic').first().getAttribute('data-file'), fA, '오늘 묶음 먼저, 묶음 안은 세계 그림부터');
    assert.match(await nav.locator('.recent-h span').textContent(), /3장/);
    assert.match(await nav.locator('#count').textContent(), new RegExp('세계 그림 3/' + D.creatures.length * D.world_order.length + ' · 일상컷 2'), '머리 진행 수(신수 × 세계)');
    // 목록 스크롤 — 신수를 열고 뒤로 단추로 돌아오면 그 자리
    const y0 = await nav.evaluate(() => { window.scrollTo(0, 500); return window.scrollY; });
    assert(y0 > 100, '스크롤할 만큼 길다');
    await nav.evaluate(k => document.querySelector('.card[data-c="' + k + '"]').click(), k1);
    await nav.waitForSelector('#one.on');
    await nav.locator('#back').click();
    await nav.waitForSelector('#list.on .card');
    await nav.waitForFunction(() => !location.search);
    assert.equal(await nav.evaluate(() => window.scrollY), y0, '목록 자리 그대로');
    // 크게 보기 위에서 뒤로 가기 — 크게 보기만 닫힌다
    await nav.goto(base + '?c=' + k0 + '&w=lore');
    await nav.waitForSelector('.frame .zoom');
    await nav.locator('.frame .zoom').click();
    await nav.waitForSelector('.lb:not([hidden])');
    await nav.goBack();
    await nav.waitForSelector('.lb', { state: 'hidden' });
    assert.equal(await nav.locator('#one.on').count(), 1, '신수 화면에 남는다');
    assert.match(nav.url(), new RegExp('\\?c=' + k0 + '&w=lore$'));
    // 끝에서 다음 세계 → 다음 신수
    await nav.locator('.frame .zoom').click();
    await nav.waitForSelector('.lb:not([hidden])');
    assert(!(await nav.locator('.lb-nav.next').isDisabled()));
    await nav.keyboard.press('ArrowRight'); await nav.keyboard.press('ArrowRight');
    assert.equal(await nav.locator('.lb-name').textContent(), D.creatures[0].ko + ' · ' + D.worlds.fantasy.ko, '다음 세계로');
    assert.match(nav.url(), new RegExp('w=fantasy&pic=' + fC.replace(/\./g, '\\.') + '$'));
    await nav.keyboard.press('ArrowRight'); await nav.keyboard.press('ArrowRight');
    assert.equal(await nav.locator('.lb-name').textContent(), D.creatures[1].ko + ' · ' + D.worlds.lore.ko, '다음 신수로');
    assert(await nav.locator('.lb-nav.next').isDisabled(), '맨 끝');
    await nav.keyboard.press('ArrowLeft');
    assert.equal(await nav.locator('.lb-sub').textContent(), '일상컷 1번', '앞 신수의 마지막 컷으로 돌아간다');
    // 꽉 채우기(기억) · 확대 — Esc 는 확대부터 끈다
    await nav.locator('.lb-fill').click();
    assert.equal(await nav.locator('.lb.fill').count(), 1);
    assert.equal(await nav.evaluate(() => localStorage.getItem('bestiary_lb_fill_v1')), 'true');
    await nav.locator('.lb-zoom').click();
    assert.equal(await nav.locator('.lb.zoomed').count(), 1);
    assert.match(await nav.locator('.lb-img').getAttribute('style'), /scale\(2\.5\)/);
    await nav.keyboard.press('Escape');
    assert.equal(await nav.locator('.lb.zoomed').count(), 0, 'Esc — 확대만 끈다');
    assert.equal(await nav.locator('.lb').isHidden(), false);
    await nav.keyboard.press('Escape');
    await nav.waitForSelector('.lb', { state: 'hidden' });
    await nav.waitForFunction(() => !/pic=/.test(location.search));
    assert.match(nav.url(), new RegExp('\\?c=' + k0 + '&w=lore$'), '처음 연 신수 화면으로');
    assert.equal(await nav.locator('.tab .new-mark').count(), 0, '본 그림은 새 표시가 없다');
    // 모든 판 — 옛 화풍 세계 그림이 「다른 판」 칸으로
    assert.equal(await nav.locator('.shot').count(), 1);
    await nav.evaluate(() => { const s = JSON.parse(localStorage.getItem('bestiary_dex_v1') || '{}'); s.st = 'all'; localStorage.setItem('bestiary_dex_v1', JSON.stringify(s)); });
    await nav.reload();
    await nav.waitForSelector('.shot');
    assert.equal(await nav.locator('.shot').count(), 2, '모든 판');
    assert.equal(await nav.locator('.shot.ed').getAttribute('data-file'), fB);
    await nav.close();

    const flt = await mk();
    await flt.goto(base);
    await flt.waitForSelector('.card');
    assert.deepEqual(await flt.locator('select[data-k="art"] option').allTextContents(), ['전체 보기', '그림 있는 것', '그림 없는 것', '새 그림만']);
    await flt.selectOption('select[data-k="art"]', 'none');
    assert.equal(await flt.locator('.card').count(), D.creatures.length - 2, '그림 없는 것');
    assert.match(flt.url(), /\?art=none$/);
    await flt.reload();
    await flt.waitForSelector('.card');
    assert.equal(await flt.locator('.card').count(), D.creatures.length - 2, '거르기를 기억한다');
    await flt.selectOption('select[data-k="art"]', 'new');
    assert.equal(await flt.locator('.card').count(), 1, '새 그림만');
    await flt.locator('.seen-all').click();
    assert.equal(await flt.locator('.card').count(), 0, '다 봤음');
    assert.equal(await flt.locator('.new-badge').count(), 0);
    await flt.selectOption('select[data-k="art"]', 'all');
    assert.equal(await flt.locator('.card').count(), D.creatures.length, '전체 보기');
    await flt.locator('.seg[aria-label="세계"] button[data-k="fantasy"]').click();
    await flt.selectOption('select[data-k="art"]', 'has');
    assert.equal(await flt.locator('.card').count(), 1, '판타지 그림 있는 것');
    await flt.locator('.reset').click();
    await flt.locator('#q').fill(D.creatures[1].ko);
    assert.equal(await flt.locator('.card').count(), 1, '찾기');
    await flt.locator('#q').fill('');
    await flt.locator('.seg button[data-k="small"]').click();
    assert.equal(await flt.locator('.grid.small').count(), 1, '작은 카드');
    await flt.locator('.seg button[data-k="list"]').click();
    assert.equal(await flt.locator('.row').count(), D.creatures.length, '목록형');
    assert.equal(await flt.locator('.row[data-c="' + k0 + '"] .row-slot:not(.none)').count(), 2, '세계 칸 둘');
    await flt.locator('.row[data-c="' + k0 + '"] .row-more').click();
    assert.equal(await flt.locator('.row-cas .shot').count(), 2, '펼친 일상컷');
    await flt.locator('.row[data-c="' + k0 + '"] .row-cas .shot').first().click();
    await flt.waitForSelector('.lb:not([hidden])');
    await flt.goBack();
    await flt.waitForSelector('.lb', { state: 'hidden' });
    assert.equal(await flt.locator('#list.on .row').count(), D.creatures.length, '목록 위 크게 보기를 닫으면 목록 그대로');
    await flt.selectOption('select[data-k="md"]', 'casual');
    assert.equal(await flt.locator('.row-slots').count(), 0, '일상컷만 — 세계 칸 없이');
    assert.equal(await flt.locator('.row-cas .shot').count(), 2);
    await flt.locator('.reset').click();
    assert.equal(await flt.locator('select[data-k="md"]').inputValue(), 'all', '거르기 풀기는 보기 · 화풍도 되돌린다');
    await flt.locator('.patch-open').click();
    await flt.waitForSelector('.patch-entry');
    await flt.locator('#room').click();
    assert.equal(await flt.evaluate(() => document.documentElement.dataset.theme), 'day', '바탕 바꾸기');
    await flt.close();

    const phone = await browser.newPage({ viewport: { width: 375, height: 800 } });
    await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await phone.goto(base + '?c=' + D.creatures[0].key + '&w=fantasy');
    await phone.waitForSelector('.prompt pre');
    const over = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 0, '좁은 화면에서 가로로 넘친다: ' + over);
    await phone.goto(base + '?view=list');
    await phone.waitForSelector('.row');
    assert(await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 0, '좁은 화면 목록형이 넘친다');
    await phone.close();
    /* 폴드 덮개(344×882, 2026-12-15) — 첫 화면에 카드 · 크기를 안 골랐으면 작게(두 줄) · 막대 누르는 자리 44px · 거르기 시트 열고 Esc 로 닫기 · 붙는 띠 */
    const cover = await browser.newPage({ viewport: { width: 344, height: 882 } });
    await cover.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await cover.goto(base); await cover.waitForSelector('#grid .card');
    assert(await cover.evaluate(() => document.querySelector('#grid .card').getBoundingClientRect().top < innerHeight / 2), '덮개 첫 화면 위쪽 반에 카드가 없다');
    assert.equal(await cover.evaluate(() => document.querySelector('#grid').className), 'grid small', '덮개 기본 카드는 작게');
    assert.equal(await cover.evaluate(() => [...document.querySelectorAll('#tools .bar button, #tools .bar input, .room')].filter(e => e.getBoundingClientRect().height < 44).length), 0, '막대 누르는 자리 44px');
    await cover.click('.filter-open');
    assert.equal(await cover.locator('#tools-panel.open').count(), 1, '거르기 시트 열림');
    await cover.selectOption('#tools-panel select[data-k="art"]', 'has');
    assert.equal(await cover.locator('#tools-panel.open').count(), 1, '시트 안에서 고르면 열린 채로');
    assert.equal(await cover.locator('.filter-open.on').textContent(), '거르기 · 1', '거르기 단추에 걸린 수(그림 · 보기 · 화풍 · 지역)');
    await cover.keyboard.press('Escape');
    assert.equal(await cover.locator('#tools-panel.open').count(), 0, 'Esc 로 시트 닫힘');
    /* 세계 · 화풍은 막대의 고르기 칸 두 개(2026-12-15 「A안으로」) — 세계 탭 · 시트 속 화풍은 없고, 화풍은 거르기 숫자에 안 센다 */
    assert.equal(await cover.locator('.bar .chips').count(), 0, '덮개엔 세계 탭 대신 고르기 칸');
    assert.equal(await cover.locator('#tools-panel select[data-k="st"]').count(), 0, '화풍은 시트가 아니라 막대에');
    await cover.selectOption('.bar .duo select[data-k="st"]', 'all');
    assert.equal(await cover.locator('.filter-open.on').textContent(), '거르기 · 1', '화풍은 거르기 숫자에 안 센다');
    await cover.selectOption('.bar .duo select[data-k="wf"]', 'fantasy');
    assert.equal(await cover.locator('.bar .duo select[data-k="wf"]').inputValue(), 'fantasy', '세계 고르기 칸이 고른 채로');
    assert(await cover.evaluate(() => [...document.querySelectorAll('.bar .duo .pick')].every(l => { const r = l.getBoundingClientRect(), a = getComputedStyle(l, '::after'); return r.height >= 44 && parseFloat(a.right) >= 14; })), '고르기 칸 44px · 화살표는 둥근 끝 안쪽');
    await cover.evaluate(() => window.scrollTo(0, 3000));
    assert(await cover.evaluate(() => Math.abs(document.querySelector('#tools').getBoundingClientRect().top) < 1), '내려도 거르기 띠가 위에 붙어 있다');
    assert(await cover.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 0, '덮개 화면이 가로로 넘친다');
    /* 폰 크롬의 글자 키우기(사용자 폰 ?vp 2026-12-15 — 찾기 칸이 넓어져 막대가 391px까지 밀렸다)를 흉내: 글자가 커도 막대는 화면 폭 안 */
    await cover.addStyleTag({ content: '.tools input[type=search], .filter-open { font-size: 20px !important }' });
    assert(await cover.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 0, '글자가 커지면 거르기 막대가 가로로 넘친다');
    await cover.close();
    assert.deepEqual(errors, [], '화면 오류');
    console.log('PASS 화면: 카드 ' + D.creatures.length + ' · 탭 6 · 그림 · 1안/2안 · 세 표지 · 주소 · 뒤로 · 크게 보기(넘기기 · 밀기 · 즐겨찾기 · 설명) · 새 그림 · 최근 띠 · 뒤로 가기 · 목록 자리 · 다음 세계/신수 · 채우기 · 확대 · 거르기 · 목록형 · 모든 판 · 패치 · 바탕 · 좁은 화면');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
