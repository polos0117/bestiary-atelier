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
    await page.goto(base);
    await page.waitForSelector('.card');
    assert.equal(await page.locator('.card').count(), D.creatures.length, '카드 수');
    assert.equal(await page.title(), '신수 공방');

    await page.locator('.card').first().click();
    await page.waitForSelector('#one.on .tab');
    assert.equal(await page.locator('.tab').count(), 6, '세계 탭 여섯');
    assert.match(page.url(), new RegExp('\\?c=' + D.creatures[0].key + '&w=lore$'));
    assert.match(await page.locator('.prompt pre').textContent(), /part of her own body/);
    await page.locator('.tab[data-w="mecha"]').click();
    assert.match(page.url(), /&w=mecha$/);
    assert.match(await page.locator('.prompt pre').textContent(), /Her weapon carries the third sign/);
    assert.equal(await page.locator('.signs > div').count(), 3, '세 표지');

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
    console.log('PASS 화면: 카드 ' + D.creatures.length + ' · 탭 6 · 세 표지 · 주소 · 뒤로 · 좁은 화면');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
