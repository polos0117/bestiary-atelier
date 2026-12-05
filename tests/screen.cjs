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
    const k0 = D.creatures[0].key, f0 = k0 + '_lore_bestiary_paint_gloss_f.webp';
    await page.route(/data\/img\.json/, r => r.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ img: { [k0]: { byStyle: { bestiary_paint_gloss: { byForm: { lore: { f: f0 } } } } } }, added: {} }) }));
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
    const c1 = k0 + '_lore_bestiary_paint_gloss_f_casual1.webp', c90 = k0 + '_lore_bestiary_paint_gloss_f_casual90.webp';
    await box.route(/data\/img\.json/, r => r.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ img: { [k0]: { byStyle: { bestiary_paint_gloss: { byForm: { lore: { f: f0, design: 'gpt1', casual: [c1, c90] } } } } } } }) }));
    await box.route(/data\/casual-index\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ version: 1, rows: [
      { card: k0, world: 'lore', n: 1, style: 'bestiary_paint_gloss', required: 'life', requiredKo: '신수 장소', familyKo: '운동복', itemKo: '스키웨어', shadeKo: '파스텔',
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
    assert.doesNotMatch(box.url(), /&pic=/);
    assert.equal(await box.locator('.shot[data-n="1"] .shot-fav').count(), 1, '담은 칸 표시');
    await box.goto(base + '?c=' + k0 + '&w=lore&p=' + c90);   // 옛 p 도 읽는다
    await box.waitForSelector('.lb:not([hidden])');
    assert.equal(await box.locator('.lb-count').textContent(), '3 / 3', '주소로 바로 연다');
    await box.close();

    const phone = await browser.newPage({ viewport: { width: 375, height: 800 } });
    await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await phone.goto(base + '?c=' + D.creatures[0].key + '&w=fantasy');
    await phone.waitForSelector('.prompt pre');
    const over = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 0, '좁은 화면에서 가로로 넘친다: ' + over);
    assert.deepEqual(errors, [], '화면 오류');
    console.log('PASS 화면: 카드 ' + D.creatures.length + ' · 탭 6 · 그림 · 1안/2안 · 세 표지 · 주소 · 뒤로 · 크게 보기(넘기기 · 밀기 · 즐겨찾기 · 설명) · 좁은 화면');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
