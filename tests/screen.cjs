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

    const phone = await browser.newPage({ viewport: { width: 375, height: 800 } });
    await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await phone.goto(base + '?c=' + D.creatures[0].key + '&w=fantasy');
    await phone.waitForSelector('.prompt pre');
    const over = await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 0, '좁은 화면에서 가로로 넘친다: ' + over);
    assert.deepEqual(errors, [], '화면 오류');
    console.log('PASS 화면: 카드 ' + D.creatures.length + ' · 탭 6 · 그림 · 1안/2안 · 세 표지 · 주소 · 뒤로 · 좁은 화면');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
