/* 도감 화면 — 신수 카드 목록 → 한 신수의 여섯 세계 · 세 표지 · 지시문 · 일상컷.
   주소: ?c=<신수>&w=<세계>[&pic=<그림 파일>](pic — 크게 보기로 연 그림, 다른 공방 도감 · 공방 모음 전체 그림 찾기와 같은 이름. 옛 p 도 읽는다). 설계표는 data/bestiary-design.json 을 읽는다.
   크게 보기(2026-12-05 사용자 「크게보기랑 옆으로 넘기기버튼, 옆으로 슬라이드 넘기기, 즐겨찾기, 생성시 쓴 한글 설명」 → 「응 옮겨서 만들어줘」 — 도시공방 꼴):
     그 세계의 세계 그림 → 일상컷(번호 차례, 90번 끝)을 한 줄로. 이전 · 다음 단추 · 좌우 화살표 · 옆으로 밀기 · Esc 닫기.
     즐겨찾기 — lib/favorites.js(공용 사본, 공방 모음 내 즐겨찾기에 모인다, a = bestiary). 설명 — 일상컷은 data/casual-index.json 한 줄을 lib/cnote.js 로(펼침은 기억하지 않는다),
     세계 그림은 고른 설계(우리 1 · 2안 · GPT 1 · 2안)와 역할.
   다른 공방 도감 기능 옮기기(2026-12-07 사용자 「추천 순서대로 다 만들어줘」):
     뒤로 가기 — 목록 → 신수는 한 칸 쌓고(push), 세계 탭 · 넘기기는 갈아 끼운다(replace). 크게 보기도 한 칸 쌓아 뒤로 가기가 그것만 닫는다. 목록 스크롤은 돌아오면 그 자리.
     새 그림 — data/img.json added(등록 날짜)가 오늘 · 어제이고 아직 크게 보기로 안 연 그림(bestiary_seen_v1). 카드 · 탭 · 칸에 「새」, 새 그림만 거르기, 최근 등록 띠(7일 · 24장), 다 봤음.
     목록형 · 작은 카드, 화풍(새 화풍 먼저 · 화풍마다 · 모든 판), 보기(세계 + 일상 · 세계 그림만 · 일상컷만), 찾기 · 지역 · 세계 · 그림 거르기 — 주소(목록 화면) + bestiary_dex_v1 에 기억.
     크게 보기 — 꽉 채우기(기억) · 확대(2.5배, 끌어 옮기기, 두 번 눌러 켜고 끔) · 끝에서 다음 세계 → 다음 신수로 넘어간다. 머리에 세계 그림 · 일상컷 수. */
(function () {
  'use strict';
  var P = window.PromptBestiary, W = window.W, L = window.LookBestiary;
  var D = null, IMG = {}, ADDED = {}, WHERE = {};
  /* 그림은 그림 저장소의 Pages 에서 읽는다. 등록은 data/img.json(tools/register-images.py).
     저장소가 여럿(2026-12-09 사용자 「신수공방 이미지 저장소 2번으로 바꿔줘」) — 0 번 bestiary-atelier-img(닫힘 · 교체만) · 1 번 bestiary-atelier-img-2(2026-12-14 부터 닫힘 · 교체만) · 2 번 bestiary-atelier-img-3(2026-12-19 부터 닫힘 · 교체만) · 3 번 bestiary-atelier-img-4(2026-12-28 부터 닫힘 · 교체만) · 4 번 bestiary-atelier-img-5(새 그림).
     어느 파일이 몇 번에 있는지는 img.json 의 where(0 번은 안 적는다 — 옛 주소 그대로). lib/img.js 의 BASES · tools/register-images.py 의 SHARDS 와 같은 차례 */
  var BASES = ['https://polos0117.github.io/bestiary-atelier-img/img/', 'https://polos0117.github.io/bestiary-atelier-img-2/img/',
               'https://polos0117.github.io/bestiary-atelier-img-3/img/', 'https://polos0117.github.io/bestiary-atelier-img-4/img/',
               'https://polos0117.github.io/bestiary-atelier-img-5/img/'], SHARD = {};   /* 2 번 bestiary-atelier-img-3(2026-12-14 ~ 12-19, 닫힘 · 교체만) · 3 번 bestiary-atelier-img-4(2026-12-19 ~ 12-28, 닫힘 · 교체만) · 4 번 bestiary-atelier-img-5 — 2026-12-28 부터 새 그림 */
  var A = 'bestiary', OWN_N = 90, FAV = window.AtelierFavorites, CN = window.AtelierCnote;
  var $ = function (s, el) { return (el || document).querySelector(s); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] == null) return;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.style.cssText = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) n.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return n;
  }
  function wc(w) { return 'var(--w-' + w + ')'; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k) || 'null'); sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  /* ── 보기 설정 — 목록 화면 주소 + localStorage ── */
  var SKEY = 'bestiary_dex_v2', SKEY_OLD = 'bestiary_dex_v1';
  var ARTS = ['all', 'has', 'none', 'new'], MODES = ['all', 'world', 'casual'], VIEWS = ['grid', 'list'], SIZES = ['normal', 'small'];
  var DEF = { q: '', rg: '', wf: '', art: 'all', st: '', md: 'all', view: 'grid', size: '' };
  var S = {};
  function clean(o) {
    var s = {}; o = o || {};
    s.q = typeof o.q === 'string' ? o.q.slice(0, 40) : '';
    s.rg = /^[a-z]+$/.test(o.rg || '') ? o.rg : '';
    s.wf = /^[a-z]+$/.test(o.wf || '') ? o.wf : '';
    s.art = ARTS.indexOf(o.art) >= 0 ? o.art : 'all';
    s.st = o.st === 'all' || /^[a-z][a-z0-9_]*$/.test(o.st || '') ? o.st : '';   /* 열쇠에 숫자(bestiary_api25 · _r2)도 — 2026-12-08 고르면 「지금 판」 으로 되돌아갔다 */
    s.md = MODES.indexOf(o.md) >= 0 ? o.md : 'all';
    s.view = VIEWS.indexOf(o.view) >= 0 ? o.view : 'grid';
    s.size = SIZES.indexOf(o.size) >= 0 ? o.size : '';
    return s;
  }
  function readSettings() {
    var s = store(SKEY) || (function () { var o = store(SKEY_OLD); if (o) delete o.size; return o; })() || {}, q = new URLSearchParams(location.search);
    if (!q.get('c')) Object.keys(DEF).forEach(function (k) { if (q.has(k)) s[k] = q.get(k); });
    S = clean(s);
  }
  function listQuery() {
    var q = new URLSearchParams();
    Object.keys(DEF).forEach(function (k) { if (S[k] && S[k] !== DEF[k]) q.set(k, S[k]); });
    return q.toString();
  }
  function setS(k, v) {
    S[k] = v; S = clean(S); store(SKEY, S);
    if (onList()) go('', '', '', 'replace');
    renderTools(); renderList();
  }

  /* ── 주소 ── */
  function readUrl() {
    var q = new URLSearchParams(location.search);
    return { c: q.get('c') || '', w: q.get('w') || '', p: q.get('pic') || q.get('p') || '' };
  }
  /* how: push | replace. replace 는 지금 칸의 표(state)를 그대로 둔다 — 목록에서 왔다는 표가 탭을 눌러도 남게 */
  function go(c, w, pic, how, state) {
    var q;
    if (c) { q = new URLSearchParams(); q.set('c', c); if (w) q.set('w', w); if (w && pic) q.set('pic', pic); q = q.toString(); }
    else q = listQuery();
    var url = location.pathname + (q ? '?' + q : '');
    if (how === 'push') history.pushState(state || null, '', url);
    else history.replaceState(state === undefined ? history.state : state, '', url);
  }
  function hs() { return history.state || {}; }

  /* ── 그림 ── */
  function allStyles(key) {
    var list = (P.STYLES || [P.STYLE_KEY]).slice();
    Object.keys(((IMG[key] || {}).byStyle) || {}).forEach(function (s) { if (list.indexOf(s) < 0) list.push(s); });
    return list;
  }
  /* 그 세계의 판들 — 고른 화풍(S.st): 비면 지금 판(P.STYLE_KEY) 하나, all 이면 있는 판 모두, 아니면 그 화풍 하나.
     2026-12-08 판을 올리며(bestiary_cine_gloss_r2) 「비면 새 화풍 먼저」(옛 판 그림으로 넘어가기)를 지금 판만으로 — 새 판 도감을 처음부터 채운다(옛 판은 고르개로) */
  function formsOf(key, w, st) {
    var by = (IMG[key] || {}).byStyle || {}, out = [];
    st = st === undefined ? S.st : st;
    allStyles(key).forEach(function (s) { var f = by[s] && by[s].byForm && by[s].byForm[w]; if (f && f.f) out.push({ s: s, b: f }); });
    if (st === 'all') return out;
    if (st) return out.filter(function (x) { return x.s === st; });
    return out.filter(function (x) { return x.s === P.STYLE_KEY; });
  }
  function formOf(key, w) { var x = formsOf(key, w)[0]; return x ? x.b : null; }
  function urlOf(f) { return (BASES[SHARD[f]] || BASES[0]) + encodeURIComponent(f); }
  function picOf(key, w) { var b = formOf(key, w); return b ? urlOf(b.f) : ''; }
  function cutsOf(b) {
    return (b.casual || []).map(function (f) { var m = /_casual(\d+)\.webp$/.exec(f); return { file: f, n: m ? Number(m[1]) : 0 }; })
      .filter(function (x) { return x.n; }).sort(function (a, b) { return a.n - b.n; });
  }
  /* 그 세계의 그림 줄 — 판마다 세계 그림 하나 + 일상컷(번호 차례, 90번은 끝). md: all | world | casual */
  function shotsOf(key, w, md, st) {
    var out = [];
    formsOf(key, w, st).forEach(function (x, k) {
      if (md !== 'casual') out.push({ file: x.b.f, n: 0, design: x.b.design || '', style: x.s, ed: k });
      if (md !== 'world') cutsOf(x.b).forEach(function (c) { c.style = x.s; c.ed = k; out.push(c); });
    });
    return out;
  }
  function worldsF() { return S.wf && D.world_order.indexOf(S.wf) >= 0 ? [S.wf] : D.world_order; }
  function filesOf(key, md) {
    var out = [];
    worldsF().forEach(function (w) { shotsOf(key, w, md || S.md).forEach(function (s) { out.push(s.file); }); });
    return out;
  }
  function find(key) { for (var i = 0; i < D.creatures.length; i++) if (D.creatures[i].key === key) return D.creatures[i]; return null; }
  function styleName(s) { var t = W('style.' + s); return t === 'style.' + s ? s : t; }

  /* ── 새 그림 — 등록 날짜가 오늘 · 어제이고 아직 안 연 것 ── */
  var SEEN_KEY = 'bestiary_seen_v1', SEEN = {};
  function day(n) { var d = new Date(); d.setDate(d.getDate() - n); var p = function (x) { return (x < 10 ? '0' : '') + x; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function loadSeen() { SEEN = {}; (store(SEEN_KEY) || []).forEach(function (f) { SEEN[f] = 1; }); }
  function saveSeen() {
    var keep = day(14);   /* 두 주 지난 것은 어차피 새 그림이 아니라 버린다 */
    store(SEEN_KEY, Object.keys(SEEN).filter(function (f) { return (ADDED[f] || '') >= keep; }));
  }
  function isNew(f) { return !!ADDED[f] && ADDED[f] >= day(1) && !SEEN[f]; }
  function seen(f) { if (!isNew(f)) return; SEEN[f] = 1; saveSeen(); }
  function allNew() { return Object.keys(WHERE).filter(isNew); }
  function newMark(cls) { return el('span', { class: 'new-mark' + (cls ? ' ' + cls : ''), title: W('dex.new.title'), text: W('dex.new') }); }

  /* ── 머리 ── */
  function renderCount() {
    var all = D.creatures.length * D.world_order.length, got = 0, cas = 0;
    D.creatures.forEach(function (c) { D.world_order.forEach(function (w) {
      var f = formsOf(c.key, w); if (f.length) got++;
      f.forEach(function (x) { cas += cutsOf(x.b).length; });
    }); });
    $('#count').textContent = W('app.count', { n: D.creatures.length, w: D.world_order.length }) + ' · ' + W('app.progress', { a: got, b: all, c: cas });
  }
  function renderRoom() {
    var b = $('#room'), AP = window.AtelierAppearance; if (!b || !AP) return;
    var t = AP.get().theme;
    b.textContent = W(t === 'day' ? 'room.night' : 'room.day');
  }

  /* ── 도구 띠 — 막대(찾기 · 거르기 단추 · 세계 칸) + 판(나머지). 좁은 화면(폴드 덮개 · 폰)에선 판이 아래에서 올라오는 시트,
     넓은 화면에선 막대 아래에 그대로 펼친다(2026-12-15 사용자 「모바일 환경(폴드5) 에서 보기 편하게」 → 「이대로 진행」) ── */
  var NARROW = '(max-width: 600px)', SHEET = false;
  function narrow() { return !!(window.matchMedia && window.matchMedia(NARROW).matches); }
  function sizeNow() { return S.size || (narrow() ? 'small' : 'normal'); }   /* 크기를 안 골랐으면 좁은 화면은 작게(두 줄), 넓은 화면은 보통 */
  /* 시트 단추에 적는 「걸린 거르기 수」 — 막대에 이미 보이는 찾기 · 세계 · 화풍은 빼고 시트 안의 것만 센다 */
  function activeCount() {   /* 그림 · 보기 · 지역(사용자 2026-12-15 「그림·보기·화풍·지역만 세서」 → 화풍이 막대로 나와 「숫자에서 빼줘」) — 모양 · 크기는 보는 방식이라 안 센다 */
    return ['art', 'md', 'rg'].filter(function (k) { return S[k] !== DEF[k]; }).length;
  }
  function seg(label, key, items, word, cur) {
    cur = cur === undefined ? S[key] : cur;
    return el('div', { class: 'seg', role: 'group', 'aria-label': label }, items.map(function (k) {
      return el('button', { type: 'button', 'data-k': k || 'all', 'aria-pressed': cur === k ? 'true' : 'false', text: word(k),
        onclick: function () { setS(key, S[key] === k && k ? '' : k); } });
    }));
  }
  function pick(label, key, items, word) {
    var s = el('select', { 'aria-label': label, 'data-k': key, onchange: function () { setS(key, s.value); } }, items.map(function (k) {
      return el('option', { value: k, text: word(k) });
    }));
    s.value = S[key];
    return el('label', { class: 'pick' }, [el('span', { text: label }), s]);
  }
  function sheet(open) {
    SHEET = !!open && narrow();
    var p = $('#tools-panel'), dim = $('#tools-dim'), b = $('.filter-open');
    if (p) p.classList.toggle('open', SHEET);
    if (dim) dim.hidden = !SHEET;
    if (b) b.setAttribute('aria-expanded', SHEET ? 'true' : 'false');
    document.body.classList.toggle('sheet-open', SHEET);   /* 시트가 열리면 뒤 목록이 같이 밀리지 않게 */
  }
  function renderTools() {
    var box = $('#tools'); if (!box) return;
    var ae = document.activeElement, focus = ae && ae.id === 'q' ? ae.selectionStart : -1;
    var refocus = ae && ae.closest && ae.closest('#tools-panel, .bar .seg, .bar .duo') && ae.dataset.k ? (ae.tagName === 'SELECT' ? 'select[data-k="' + ae.dataset.k + '"]' : '.seg[aria-label="' + ae.closest('.seg').getAttribute('aria-label') + '"] button[data-k="' + ae.dataset.k + '"]') : '';
    box.textContent = '';
    var regions = [];
    D.creatures.forEach(function (c) { if (regions.indexOf(c.region) < 0) regions.push(c.region); });
    var styles = [];
    D.creatures.forEach(function (c) { allStyles(c.key).forEach(function (s) { if (styles.indexOf(s) < 0 && Object.keys((IMG[c.key] || {}).byStyle || {}).indexOf(s) >= 0) styles.push(s); }); });
    var q = el('input', { id: 'q', type: 'search', placeholder: W('tools.search'), 'aria-label': W('tools.search'), value: S.q,
      oninput: function () { S.q = q.value; S = clean(S); store(SKEY, S); go('', '', '', 'replace'); renderList(); } });
    q.value = S.q;
    var n = activeCount(), nw = allNew().length;
    var nar = narrow(), worldWord = function (k) { return k ? D.worlds[k].ko : W('tools.all'); };
    var stPick = function () { return pick(W('tools.style'), 'st', [''].concat(styles, ['all']), function (k) { return !k ? W('tools.style.auto') : k === 'all' ? W('tools.style.all') : styleName(k); }); };
    /* 좁은 화면은 세계 탭 대신 세계 · 화풍 고르기 칸 두 개를 한 줄에(2026-12-15 사용자 「세계 고르는 탭을 … 셀렉트박스로」 · 「화풍고르기는 도감 메인으로」 → 「A안으로」). 넓은 화면은 그대로 탭 */
    var world = nar ? el('div', { class: 'duo' }, [pick(W('tools.world'), 'wf', [''].concat(D.world_order), worldWord), stPick()])
      : seg(W('tools.world'), 'wf', [''].concat(D.world_order), worldWord);
    if (!nar) world.classList.add('chips');
    box.appendChild(el('div', { class: 'bar' }, [
      el('div', { class: 'bar-top' }, [q,
        el('button', { type: 'button', class: 'filter-open' + (n ? ' on' : ''), 'aria-controls': 'tools-panel', 'aria-expanded': 'false',
          text: n ? W('tools.filter.n', { n: n }) : W('tools.filter'), onclick: function () { sheet(true); var f = $('#tools-panel select'); if (f) f.focus(); } })]),
      world]));
    var open = SHEET && narrow();   /* 열린 채로 다시 지을 땐 처음부터 열린 꼴로 — 다시 올라오는 효과 · 가려진 칸에 포커스 못 줌을 막는다 */
    box.appendChild(el('div', { class: 'dim', id: 'tools-dim', hidden: open ? null : true, onclick: function () { sheet(false); } }));
    box.appendChild(el('div', { class: 'panel' + (open ? ' open' : ''), id: 'tools-panel', role: 'group', 'aria-label': W('tools.sheet') }, [
      el('div', { class: 'grab', 'aria-hidden': 'true' }),
      el('div', { class: 'tools-row picks' }, [
        pick(W('tools.art'), 'art', ARTS, function (k) { return W('tools.art.' + k); }),
        pick(W('tools.mode'), 'md', MODES, function (k) { return W('tools.mode.' + k); }),
        nar ? null : stPick()
      ]),
      el('div', { class: 'tools-row' }, [
        seg(W('tools.region'), 'rg', [''].concat(regions), function (k) { return k ? W('region.' + k) : W('tools.all'); })
      ]),
      el('div', { class: 'tools-row' }, [
        seg(W('tools.view'), 'view', VIEWS, function (k) { return W('tools.view.' + k); }),
        S.view === 'grid' ? seg(W('tools.size'), 'size', SIZES, function (k) { return W('tools.size.' + k); }, sizeNow()) : null,
        el('span', { class: 'shown', id: 'shown' }),
        nw ? el('span', { class: 'new-n', text: W('tools.new', { n: nw }) }) : null,
        nw ? el('button', { type: 'button', class: 'seen-all', text: W('tools.seen'), onclick: function () {
          allNew().forEach(function (f) { SEEN[f] = 1; }); saveSeen(); renderTools(); renderList();
        } }) : null,
        el('button', { type: 'button', class: 'reset', text: W('tools.reset'), onclick: function () {
          ['q', 'rg', 'wf', 'art', 'md', 'st'].forEach(function (k) { S[k] = DEF[k]; });   /* 보기 · 화풍도(2026-12-15 「같이 풀기」) — 거르기 단추 숫자가 풀기 뒤에 남지 않게 */ store(SKEY, S); go('', '', '', 'replace'); renderTools(); renderList();
        } })
      ]),
      el('div', { class: 'sheet-act' }, [
        el('button', { type: 'button', class: 'sheet-done', id: 'sheet-done', onclick: function () {
          sheet(false); var g = $('#grid'); if (g) window.scrollTo(0, Math.max(0, g.getBoundingClientRect().top + window.scrollY - (box.querySelector('.bar') || g).offsetHeight - 12));
        } })
      ])
    ]));
    sheet(SHEET);   /* 시트 안에서 고르면 띠를 새로 짓는다 — 열린 채로 둔다 */
    if (refocus) { var rf = box.querySelector(refocus); if (rf) rf.focus(); }
    if (focus >= 0) { var qn = $('#q'); qn.focus(); try { qn.setSelectionRange(focus, focus); } catch (e) {} }
  }

  /* ── 최근 등록 띠 — 7일 안에 올라온 그림을 신수 · 세계 묶음으로, 새 것부터 24묶음 ── */
  function renderRecent() {
    var box = $('#recent'); if (!box) return;
    box.textContent = '';
    var since = day(6), files = Object.keys(WHERE).filter(function (f) { return (ADDED[f] || '') >= since; });
    var by = {}, groups = [];
    files.forEach(function (f) {
      var at = WHERE[f], k = at.key + '|' + at.w, g = by[k];
      if (!g) { g = by[k] = { key: at.key, w: at.w, files: [], at: '' }; groups.push(g); }
      g.files.push(f); if (ADDED[f] > g.at) g.at = ADDED[f];
    });
    groups.sort(function (a, b) { return a.at === b.at ? D.creatures.indexOf(find(a.key)) - D.creatures.indexOf(find(b.key)) || D.world_order.indexOf(a.w) - D.world_order.indexOf(b.w) : (a.at < b.at ? 1 : -1); });
    groups = groups.filter(function (g) { return find(g.key); }).slice(0, 24);
    box.hidden = !groups.length;
    if (!groups.length) return;
    var total = groups.reduce(function (n, g) { return n + g.files.length; }, 0);
    box.appendChild(el('div', { class: 'recent-h' }, [el('h2', { text: W('recent.title') }), el('span', { text: W('recent.note', { n: total }) })]));
    box.appendChild(el('div', { class: 'recent-row' }, groups.map(function (g) {
      var c = find(g.key), order = shotsOf(g.key, g.w, 'all', 'all').map(function (s) { return s.file; });
      g.files.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
      var f = g.files[0];
      return el('button', { type: 'button', class: 'recent-pic', 'data-file': f, 'aria-label': W('dex.zoom') + ' — ' + c.ko + ' · ' + D.worlds[g.w].ko,
        onclick: function () { Box.openFile(c, g.w, f, true); } }, [
        el('img', { src: urlOf(f), alt: '', loading: 'lazy', decoding: 'async' }),
        el('span', { class: 'recent-cap', text: c.ko + ' · ' + D.worlds[g.w].ko + (g.files.length > 1 ? ' · ' + g.files.length : '') }),
        g.files.some(isNew) ? newMark() : null]);
    })));
  }

  /* ── 목록 ── */
  function shown() {
    var qs = S.q.trim().toLowerCase();
    return D.creatures.filter(function (c) {
      if (S.rg && c.region !== S.rg) return false;
      if (qs) {
        var t = [c.ko, c.key, c.origin, c.sign, c.people || '', W('region.' + c.region)].join(' ').toLowerCase();
        if (t.indexOf(qs) < 0) return false;
      }
      if (S.art === 'all') return true;
      var files = filesOf(c.key);
      if (S.art === 'has') return files.length > 0;
      if (S.art === 'none') return !files.length;
      return files.some(isNew);
    });
  }
  function progressOf(key) {
    var got = 0, cas = 0;
    D.world_order.forEach(function (w) { var f = formsOf(key, w); if (f.length) got++; f.forEach(function (x) { cas += cutsOf(x.b).length; }); });
    return W('card.progress', { a: got, b: D.world_order.length, c: cas });
  }
  function card(c) {
    var w0 = S.wf || 'lore', pic = picOf(c.key, w0), nn = filesOf(c.key, 'all').filter(isNew).length;
    return el('button', { class: 'card' + (pic ? ' has-pic' : ''), type: 'button', 'data-c': c.key, onclick: function () { openFromList(c.key, w0); } }, [
      pic ? el('img', { class: 'pic', src: pic, alt: '', loading: 'lazy', width: '1024', height: '1536' }) : null,
      el('span', { class: 'no', text: String(D.creatures.indexOf(c) + 1).padStart(2, '0') }),
      nn ? el('span', { class: 'new-badge', title: W('dex.new.title'), text: W('dex.new.n', { n: nn }) }) : null,
      el('h2', { text: c.ko }),
      el('div', { class: 'en', text: c.key }),
      el('div', { class: 'meta' }, [el('b', { text: c.origin }), ' · ' + W('dex.sign') + ' ' + c.sign]),
      el('p', { class: 'sum', text: c.summary }),
      el('div', { class: 'prog', text: progressOf(c.key) }),
      el('div', { class: 'dots', 'aria-hidden': 'true' },
        D.world_order.map(function (w) { return el('i', { class: picOf(c.key, w) ? 'got' : '', style: 'background:' + wc(w), title: D.worlds[w].ko }); }))
    ]);
  }
  var OPEN_KEY = 'bestiary_open_v1', OPEN = {};
  function row(c) {
    var ws = worldsF(), cas = [], nn = filesOf(c.key, 'all').filter(isNew).length;
    ws.forEach(function (w) { var l = shotsOf(c.key, w, 'casual'); if (l.length) cas.push({ w: w, list: l }); });
    var ncas = cas.reduce(function (n, g) { return n + g.list.length; }, 0);
    var open = S.md === 'casual' || (S.md === 'all' && OPEN[c.key]);
    var slots = S.md === 'casual' ? null : el('div', { class: 'row-slots' }, ws.map(function (w) {
      var l = shotsOf(c.key, w, 'world'), n = shotsOf(c.key, w, 'casual').length;
      if (!l.length) return el('span', { class: 'row-slot none', style: '--wc:' + wc(w), title: W('list.none', { world: D.worlds[w].ko }) }, [el('span', { class: 'row-face' }), el('small', { text: D.worlds[w].ko })]);
      return el('span', { class: 'row-slot', style: '--wc:' + wc(w) }, [
        el('button', { type: 'button', class: 'row-face', 'data-file': l[0].file, 'aria-label': W('dex.zoom') + ' — ' + c.ko + ' · ' + D.worlds[w].ko,
          onclick: function () { Box.openFile(c, w, l[0].file, true); } }, [el('img', { src: urlOf(l[0].file), alt: '', loading: 'lazy', decoding: 'async' }),
          l.some(function (s) { return isNew(s.file); }) ? newMark() : null]),
        el('small', { text: D.worlds[w].ko + (n ? ' · ' + n : '') })]);
    }));
    return el('article', { class: 'row', 'data-c': c.key }, [
      el('div', { class: 'row-head' }, [
        el('button', { type: 'button', class: 'row-who', onclick: function () { openFromList(c.key, S.wf || 'lore'); } }, [
          el('b', { text: c.ko }), el('small', { text: c.origin + ' · ' + W('region.' + c.region) + ' · ' + progressOf(c.key) })]),
        nn ? el('span', { class: 'new-badge', text: W('dex.new.n', { n: nn }) }) : null,
        S.md === 'all' && ncas ? el('button', { type: 'button', class: 'row-more', 'aria-expanded': open ? 'true' : 'false',
          text: open ? W('list.less') : W('list.more', { n: ncas }),
          onclick: function () { if (OPEN[c.key]) delete OPEN[c.key]; else OPEN[c.key] = 1; sstore(OPEN_KEY, OPEN); renderList(); } }) : null]),
      slots,
      open && cas.length ? el('div', { class: 'row-cas' }, cas.map(function (g) {
        return el('div', { class: 'row-cas-g', style: '--wc:' + wc(g.w) }, [el('p', { text: D.worlds[g.w].ko }),
          el('div', { class: 'row-cas-grid' }, g.list.map(function (s) {
            return el('button', { type: 'button', class: 'shot', 'data-file': s.file, 'aria-label': W('dex.zoom') + ' — ' + c.ko + ' · ' + D.worlds[g.w].ko + ' · ' + cutLabel(s.n),
              onclick: function () { Box.openFile(c, g.w, s.file, true); } }, [
              el('img', { src: urlOf(s.file), alt: '', loading: 'lazy', decoding: 'async' }),
              el('span', { class: 'shot-n', text: s.n === OWN_N ? '★' : String(s.n) }),
              isNew(s.file) ? newMark('corner') : null]);
          }))]);
      })) : null
    ]);
  }
  function renderList() {
    var grid = $('#grid'), list = shown();
    grid.textContent = '';
    grid.className = S.view === 'list' ? 'rows' : 'grid' + (sizeNow() === 'small' ? ' small' : '');
    list.forEach(function (c) { grid.appendChild(S.view === 'list' ? row(c) : card(c)); });
    if (!list.length) grid.appendChild(el('p', { class: 'empty', text: W('tools.empty') }));
    var sh = $('#shown'); if (sh) sh.textContent = W('tools.shown', { n: list.length, all: D.creatures.length });
    var sd = $('#sheet-done'); if (sd) sd.textContent = W('tools.sheet.done', { n: list.length });
    renderCount(); renderRecent();
  }

  /* ── 한 신수 ── */
  function signRow(label, text) {
    return el('div', {}, [el('dt', { text: label }), el('dd', { text: text })]);
  }
  var VARIANT = 1;
  function lookRows(c, w, slot) {
    var Y = (c.worlds[w] || {})[slot] || {}, S2 = (L.SIL[w] || {})[Y.sil];
    return [signRow(W('look.sil'), S2 ? S2.ko : ''),
      signRow(W('look.hair'), (L.HAIR[Y.hair] || {}).ko + ' · ' + (L.BANGS[Y.bangs] || {}).ko)];
  }
  /* 세계마다 조금 다른 그 사람(2026-12-06) — 얼굴 · 몸은 그 세계 탭의 person */
  function faceRow(c, w) {
    var k = P.personOf(c, w);
    return el('p', { class: 'face', text: W('look.face') + ' — ' + [L.FACE.face_shape[k.face_shape], L.FACE.eyes[k.eyes], L.FACE.brows[k.brows],
      L.FACE.nose[k.nose], L.FACE.lips[k.lips]].map(function (x) { return x ? x.ko : ''; }).join(' · ') + ' / ' + W('look.body') + ' ' + ((L.BODY[k.body] || {}).ko || '') });
  }
  function cutLabel(n) { return !n ? W('dex.world_pic') : n === OWN_N ? W('dex.own') : W('dex.cut', { n: n }); }
  function shotLabel(s) { return !s.n && s.ed ? W('dex.edition') + ' · ' + styleName(s.style) : cutLabel(s.n); }

  var CUR = null;   /* 지금 펼친 신수 { c, w } */
  function renderWorld(c, w) {
    var X = c.worlds[w] || {}, G = D.worlds[w], slot = VARIANT === 2 ? 'alt' : 'look';
    var body = $('#world');
    body.textContent = '';
    body.style.setProperty('--wc', wc(w));
    var signs = w === 'lore'
      ? [signRow(W('sign.traits'), X.traits || '')]
      : [signRow(W('sign.head'), X.head || ''), signRow(W('sign.worn'), X.worn || ''), signRow(W('sign.weapon'), X.weapon || '')];
    var r = P.build(D, c.key, w, VARIANT);
    var vbar = el('div', { class: 'variants', role: 'group' }, [1, 2].map(function (v) {
      return el('button', { class: 'variant', type: 'button', 'data-v': String(v), 'aria-pressed': VARIANT === v ? 'true' : 'false',
        text: W('look.variant', { n: v }), onclick: function () { VARIANT = v; renderWorld(c, w); } });
    }));
    var pre = el('pre', { text: r.text || '' });
    var copy = el('button', { class: 'copy', type: 'button', text: W('prompt.copy'), onclick: function () {
      if (!r.text) return;
      var done = function () { copy.textContent = W('prompt.copied'); copy.classList.add('done');
        setTimeout(function () { copy.textContent = W('prompt.copy'); copy.classList.remove('done'); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(r.text).then(done, function () {});
    } });
    var shots = shotsOf(c.key, w, 'all'), first = shots[0];
    var left = el('div', { class: 'left' }, [el('div', { class: 'frame' }, [first
      ? el('button', { class: 'zoom', type: 'button', 'data-file': first.file, 'aria-label': W('dex.zoom') + ' — ' + W('dex.world_pic'), onclick: function () { Box.openFile(c, w, first.file); } },
        [el('img', { src: urlOf(first.file), alt: c.ko + ' · ' + G.ko, loading: 'lazy', width: '1024', height: '1536' }), isNew(first.file) ? newMark('corner') : null])
      : el('span', { text: W('dex.no_image') })])]);
    var rest = shots.slice(1), ncas = rest.filter(function (s) { return s.n; }).length;
    if (rest.length) {
      left.appendChild(el('h3', { class: 'shots-h', text: W('dex.casual', { n: ncas }) }));
      left.appendChild(el('div', { class: 'shots' }, rest.map(function (s) {
        return el('button', { class: 'shot' + (s.n ? '' : ' ed'), type: 'button', 'data-n': String(s.n), 'data-file': s.file, 'aria-label': W('dex.zoom') + ' — ' + shotLabel(s),
          onclick: function () { Box.openFile(c, w, s.file); } }, [
          el('img', { src: urlOf(s.file), alt: '', loading: 'lazy' }),
          el('span', { class: 'shot-n', text: !s.n ? W('dex.edition') : s.n === OWN_N ? '★' : String(s.n) }),
          s.ed ? el('span', { class: 'shot-st', text: styleName(s.style) }) : null,
          FAV && FAV.has(A, s.file) ? el('span', { class: 'shot-fav', text: '♥' }) : null,
          isNew(s.file) ? newMark('corner') : null]);
      })));
    }
    body.appendChild(left);
    body.appendChild(el('div', {}, [
      el('p', { class: 'wdesc', text: G.desc + ' — ' + (w === 'lore' ? W('world.lore_note') : W('world.signs_note')) }),
      el('p', { class: 'wrole', text: (VARIANT === 2 && X.alt && X.alt.role) || X.role || '' }),   /* 2안 역할(2026-12-10) */
      faceRow(c, w),
      vbar,
      el('dl', { class: 'signs' }, lookRows(c, w, slot).concat(signs)),
      el('div', { class: 'prompt' }, [
        el('div', { class: 'bar' }, [
          el('h3', { text: W('prompt.title') }),
          el('span', { class: 'n', text: r.text ? W('prompt.words', { n: P.words(r.text) }) : '' }),
          copy
        ]),
        r.missing.length ? el('p', { class: 'warn', text: W('prompt.missing', { list: r.missing.join(', ') }) }) : pre
      ])
    ]));
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.setAttribute('aria-selected', t.dataset.w === w ? 'true' : 'false');
      var m = $('.new-mark', t), nw = shotsOf(c.key, t.dataset.w, 'all', 'all').some(function (s) { return isNew(s.file); });
      if (nw && !m) t.appendChild(newMark('dot')); else if (!nw && m) m.remove();
    });
  }

  /* ── 크게 보기 ── */
  var cnIdx = null;
  function cnLoad() {
    if (!cnIdx) cnIdx = fetch('data/casual-index.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var m = {}; ((j && j.rows) || []).forEach(function (r) { if (r && r.card && r.style && r.n) m[CN.rowFile(r)] = r; }); return m;
    }).catch(function () { return {}; });
    return cnIdx;
  }
  var FILL_KEY = 'bestiary_lb_fill_v1', ZOOM = 2.5;
  var Box = (function () {
    var root = null, st = null, more = false, touch = null, moved = false, sayT = 0, z = 1, tx = 0, ty = 0, drag = null;
    function build() {
      root = el('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', hidden: '' }, [
        el('div', { class: 'lb-top' }, [
          el('div', { class: 'lb-title' }, [el('b', { class: 'lb-name' }), el('span', { class: 'lb-sub' })]),
          el('span', { class: 'lb-count' }),
          el('button', { class: 'lb-tool lb-fill', type: 'button', 'aria-pressed': 'false', onclick: function () { setFill(!root.classList.contains('fill')); } }),
          el('button', { class: 'lb-tool lb-zoom', type: 'button', 'aria-pressed': 'false', title: W('dex.zoom.hint'), onclick: function () { zoom(z > 1 ? 1 : ZOOM); } }),
          el('button', { class: 'lb-fav', type: 'button', 'aria-pressed': 'false', onclick: fav }),
          el('button', { class: 'lb-x', type: 'button', 'aria-label': W('dex.close'), text: '✕', onclick: close })]),
        el('div', { class: 'lb-stage', onclick: function (e) { if (e.target === e.currentTarget && !moved && z === 1) close(); moved = false; } }, [
          el('button', { class: 'lb-nav prev', type: 'button', 'aria-label': W('dex.prev'), text: '‹', onclick: function () { step(-1); } }),
          el('img', { class: 'lb-img', alt: '' }),
          el('button', { class: 'lb-nav next', type: 'button', 'aria-label': W('dex.next'), text: '›', onclick: function () { step(1); } })]),
        el('div', { class: 'lb-note', 'aria-live': 'polite' }),
        el('div', { class: 'lb-say', role: 'status' })]);
      document.body.appendChild(root);
      setFill(!!store(FILL_KEY), true);
      var stage = $('.lb-stage', root);
      stage.addEventListener('pointerdown', function (e) {
        if (e.target.closest('.lb-nav')) return;
        touch = { x: e.clientX, y: e.clientY }; moved = false;
        if (z > 1) { drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty }; try { stage.setPointerCapture(e.pointerId); } catch (x) {} }
      });
      stage.addEventListener('pointermove', function (e) {
        if (!drag) return;
        tx = drag.tx + (e.clientX - drag.x); ty = drag.ty + (e.clientY - drag.y); moved = true; place();
      });
      stage.addEventListener('pointerup', function (e) {
        if (!touch) return; var dx = e.clientX - touch.x, dy = e.clientY - touch.y; touch = null; moved = moved || Math.abs(dx) > 10 || Math.abs(dy) > 10;   /* 밀고 뗀 뒤의 click 은 닫기가 아니다 */
        if (drag) { drag = null; return; }
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      });
      stage.addEventListener('pointercancel', function () { touch = null; drag = null; });
      stage.addEventListener('dblclick', function (e) {
        if (e.target.closest('.lb-nav')) return;
        if (z > 1) return zoom(1);
        var r = stage.getBoundingClientRect();   /* 누른 자리가 가운데로 오게 */
        zoom(ZOOM, (r.left + r.width / 2 - e.clientX) * (ZOOM - 1), (r.top + r.height / 2 - e.clientY) * (ZOOM - 1));
      });
      $('.lb-note', root).addEventListener('click', function (e) {
        if (!e.target.closest('.cnote-more')) return;
        more = !more; note(); var b = $('.lb-note .cnote-more', root); if (b) b.focus();
      });
      document.addEventListener('keydown', function (e) {
        if (!st || root.hidden) return;
        if (e.key === 'Escape') { e.preventDefault(); if (z > 1) zoom(1); else close(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      });
    }
    function setFill(on, quiet) {
      root.classList.toggle('fill', on);
      var b = $('.lb-fill', root); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? W('dex.fit') : W('dex.fill');
      if (!quiet) store(FILL_KEY, on);
    }
    function place() {
      var img = $('.lb-img', root);
      img.style.transform = z > 1 ? 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')' : '';
    }
    function zoom(to, x, y) {
      z = to; tx = to > 1 ? (x || 0) : 0; ty = to > 1 ? (y || 0) : 0;
      root.classList.toggle('zoomed', z > 1);
      var b = $('.lb-zoom', root); b.setAttribute('aria-pressed', z > 1 ? 'true' : 'false'); b.textContent = z > 1 ? W('dex.zoom.out') : W('dex.zoom.in');
      place();
    }
    function cur() { return st && st.list[st.i]; }
    function note() {
      var box = $('.lb-note', root), s = cur(); if (!s) return;
      if (!s.n) {
        var X = st.c.worlds[st.w] || {}, d = s.design ? W('dex.design.' + s.design) : '';
        box.textContent = '';
        box.appendChild(el('p', { class: 'cnote-l1' }, [el('b', { text: W('dex.world_pic') }), d ? ' — ' + d : '', s.ed ? ' · ' + styleName(s.style) : '']));
        var role = /^gpt/.test(s.design || '') ? '' : (s.design === 'ours2' && X.alt && X.alt.role) || X.role;   /* GPT 설계는 우리 역할이 아니다 · 2안 역할(2026-12-10) */
        if (role) box.appendChild(el('p', { class: 'cnote-l2', lang: 'en', text: role }));
        return;
      }
      box.textContent = '';
      cnLoad().then(function (m) {
        var now = cur(); if (!now || now.file !== s.file || root.hidden) return;
        box.innerHTML = m[s.file] ? CN.html(m[s.file], more, 'lb-cnote-list') : '';
      });
    }
    /* 이 세계 앞뒤로 그림이 있는 세계 — 세계 차례, 끝나면 다음 신수 */
    function seq(c, w) { return shotsOf(c.key, w, S.md); }
    function spot(dir) {
      var cs = D.creatures, ws = D.world_order, ci = cs.indexOf(st.c), wi = ws.indexOf(st.w);
      for (var k = 0; k < cs.length * ws.length + 1; k++) {
        wi += dir;
        if (wi < 0 || wi >= ws.length) { ci += dir; if (ci < 0 || ci >= cs.length) return null; wi = dir > 0 ? 0 : ws.length - 1; }
        var l = seq(cs[ci], ws[wi]); if (l.length) return { c: cs[ci], w: ws[wi], list: l };
      }
      return null;
    }
    function paint() {
      var s = cur(), n = st.list.length;
      zoom(1);
      var img = $('.lb-img', root);
      img.src = urlOf(s.file); img.alt = st.c.ko + ' · ' + D.worlds[st.w].ko + ' · ' + shotLabel(s);
      $('.lb-name', root).textContent = st.c.ko + ' · ' + D.worlds[st.w].ko;
      $('.lb-sub', root).textContent = shotLabel(s) + (isNew(s.file) ? ' · ' + W('dex.new') : '');
      $('.lb-count', root).textContent = (st.i + 1) + ' / ' + n;
      $('.lb-nav.prev', root).disabled = st.i <= 0 && !spot(-1);
      $('.lb-nav.next', root).disabled = st.i >= n - 1 && !spot(1);
      var on = !!(FAV && FAV.has(A, s.file)), fb = $('.lb-fav', root);
      fb.setAttribute('aria-pressed', on ? 'true' : 'false'); fb.textContent = (on ? '♥ ' : '♡ ') + W('dex.fav');
      more = false; note();
      seen(s.file);
      go(st.c.key, st.w, s.file, 'replace');
    }
    function step(d) {
      if (!st) return; var i = st.i + d;
      if (i >= 0 && i < st.list.length) { st.i = i; return paint(); }
      var sp = spot(d); if (!sp) return;
      st.c = sp.c; st.w = sp.w; st.list = sp.list; st.i = d > 0 ? 0 : sp.list.length - 1;
      paint(); say(W('dex.cross', { name: sp.c.ko, world: D.worlds[sp.w].ko }));
    }
    function say(t) { var b = $('.lb-say', root); b.textContent = t; b.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(function () { b.classList.remove('on'); }, 1600); }
    function fav() {
      var s = cur(); if (!s || !FAV) return;
      var had = FAV.has(A, s.file), url = urlOf(s.file);
      var on = FAV.toggle({ a: A, key: st.c.key, file: s.file, title: st.c.ko + ' · ' + D.worlds[st.w].ko, sub: shotLabel(s), thumb: url, full: url,
        link: '/bestiary-atelier/?c=' + encodeURIComponent(st.c.key) + '&w=' + encodeURIComponent(st.w) + '&pic=' + encodeURIComponent(s.file), at: new Date().toISOString() });
      say(on ? W('dex.fav.added') : had && !FAV.has(A, s.file) ? W('dex.fav.removed') : (FAV.message() || W('dex.fav.blocked')));
      paint();
    }
    /* 열기 — file 이 지금 보기(S.md)에 없으면(일상컷만 보기에서 세계 그림을 눌렀다 등) 그 세계의 판 모두에서 찾는다.
       사람이 누른 것은 뒤로 가기가 크게 보기만 닫도록 한 칸 쌓는다. 주소로 연 것(route)은 쌓지 않고, 앞으로 가기로 돌아온 칸(restore)은 이미 쌓여 있다 */
    function openFile(c, w, file, user) {
      if (!root) build();
      var list = seq(c, w), i = list.map(function (s) { return s.file; }).indexOf(file);
      if (i < 0) { list = shotsOf(c.key, w, 'all', 'all'); i = list.map(function (s) { return s.file; }).indexOf(file); }
      if (i < 0) return false;
      var over = onList() ? 'list' : 'one';
      if (over === 'list') saveListY();
      st = { c: c, w: w, list: list, i: i, back: document.activeElement, over: over, pushed: user !== 'route' };
      if (user !== 'route' && user !== 'restore') go(c.key, w, file, 'push', { lb: 1, over: over, from: hs().from || '' });
      root.hidden = false; document.body.classList.add('lb-open');
      paint(); $('.lb-x', root).focus();
      return true;
    }
    /* 닫기 — 쌓은 칸이면 뒤로(지금 칸만 걷힌다), 아니면 주소에서 pic 만 뺀다 */
    function close() {
      if (!root || root.hidden) return;
      var pushed = st && st.pushed && hs().lb;
      var was = hide();
      if (pushed) history.back();
      else if (was) { if (was.over === 'one') { if (!CUR || CUR.c !== was.c.key || CUR.w !== was.w) openPage(was.c, was.w); go(was.c.key, was.w, '', 'replace'); } else go('', '', '', 'replace'); }
    }
    /* 숨기기만 — 주소는 건드리지 않는다(뒤로 가기 뒤 route 가 부른다) */
    function hide() {
      if (!root || root.hidden) return null;
      root.hidden = true; document.body.classList.remove('lb-open');
      var was = st; st = null; zoom(1);
      var f = was && was.back && was.back.dataset ? was.back.dataset.file : '';
      if (onList()) { renderTools(); renderList(); restoreListY(); }
      else if (CUR && find(CUR.c)) renderWorld(find(CUR.c), CUR.w);   /* 넘기다 다른 세계 · 신수로 갔어도 뒤 화면의 새 표시 · 즐겨찾기를 고친다 */
      var t = f ? document.querySelector('[data-file="' + f.replace(/"/g, '') + '"]') : null;
      if (t && t.focus) t.focus({ preventScroll: true }); else if (was && was.back && was.back.isConnected && was.back.focus) was.back.focus({ preventScroll: true });
      return was;
    }
    return { openFile: openFile, close: close, hide: hide, isOpen: function () { return !!(root && !root.hidden); } };
  })();

  /* ── 화면 오가기 ── */
  var Y_KEY = 'bestiary_list_y', listY = 0;
  function onList() { return $('#list').classList.contains('on'); }
  function saveListY() { listY = window.scrollY || 0; sstore(Y_KEY, listY); }
  function restoreListY() { var y = listY || sstore(Y_KEY) || 0; window.scrollTo(0, y); }

  function openPage(c, w) {
    if (D.world_order.indexOf(w) < 0) w = 'lore';
    if (onList()) saveListY();
    $('#list').classList.remove('on');
    $('#one').classList.add('on');
    var plate = $('#plate');
    plate.textContent = '';
    var tabs = el('div', { class: 'tabs', role: 'tablist' }, D.world_order.map(function (k) {
      return el('button', { class: 'tab', type: 'button', role: 'tab', 'data-w': k, style: '--wc:' + wc(k), text: D.worlds[k].ko,
        onclick: function () { go(c.key, k, '', 'replace'); CUR = { c: c.key, w: k }; renderWorld(c, k); } });
    }));
    var src = el('div', { class: 'src' }, (c.src || []).map(function (u, i) {
      return el('a', { href: u, target: '_blank', rel: 'noopener', text: (i ? ' · ' : '') + decodeURIComponent(u.split('/').pop()) });
    }));
    plate.appendChild(el('h2', { text: c.ko }));
    plate.appendChild(el('div', { class: 'en', text: c.key + ' · ' + c.origin + ' · ' + W('region.' + c.region) + ' · ' + progressOf(c.key) }));
    plate.appendChild(el('p', { class: 'sum', text: c.summary }));
    plate.appendChild(src);
    plate.appendChild(tabs);
    plate.appendChild(el('div', { class: 'world', id: 'world' }));
    CUR = { c: c.key, w: w };
    renderWorld(c, w);
    document.title = c.ko + ' · ' + W('app.title');
    window.scrollTo(0, 0);
  }
  function openFromList(key, w) {
    var c = find(key); if (!c) return;
    saveListY();
    go(c.key, w, '', 'push', { from: 'list' });
    openPage(c, w);
  }
  function showList() {
    var was = !onList();
    $('#one').classList.remove('on');
    $('#list').classList.add('on');
    CUR = null;
    document.title = W('app.title');
    if (was) { renderTools(); renderList(); restoreListY(); }
  }
  /* 뒤로 단추 — 목록에서 왔으면 브라우저 뒤로(한 칸 걷기), 주소로 바로 왔으면 목록을 한 칸 쌓는다 */
  function backToList() {
    if (hs().from === 'list') history.back();
    else { go('', '', '', 'push'); showList(); }
  }

  function route() {
    var u = readUrl(), h = hs();
    if (!u.p || !h.lb) Box.hide();
    if (!u.c) return showList();
    var c = find(u.c);
    if (!c) { go('', '', '', 'replace'); return showList(); }
    var w = D.world_order.indexOf(u.w) < 0 ? 'lore' : u.w;
    if (!(u.p && h.over === 'list')) { if (onList() || !CUR || CUR.c !== c.key || CUR.w !== w) openPage(c, w); }
    if (u.p && !Box.isOpen()) Box.openFile(c, w, u.p, h.lb ? 'restore' : 'route');
  }

  /* ── 패치 기록 — docs/PATCH.md 를 열 때 한 번 읽는다(다른 공방 꼴) ── */
  function renderPatch() {
    var box = $('#patch'), PT = window.AtelierPatch; if (!box || !PT) return;
    var log = null;
    function draw(open) {
      box.textContent = '';
      if (!open) return box.appendChild(el('button', { type: 'button', class: 'patch-open', onclick: function () { draw(true); } }, [el('span', { 'aria-hidden': 'true', text: '◷ ' }), W('patch.open')]));
      var panel = el('section', { class: 'patch-panel', 'aria-label': W('patch.title') }, [
        el('div', { class: 'patch-head' }, [el('h3', { text: W('patch.title') }), el('button', { type: 'button', class: 'patch-close', text: W('patch.close'), onclick: function () { draw(false); } })])]);
      var body = el('div', { class: 'patch-body' }, [el('p', { class: 'patch-empty', text: W('patch.loading') })]);
      panel.appendChild(body); box.appendChild(panel);
      var fill = function () {
        body.textContent = '';
        if (log.failed) return body.appendChild(el('p', { class: 'patch-empty', text: W('patch.fail') }));
        if (!log.entries.length) return body.appendChild(el('p', { class: 'patch-empty', text: W('patch.none') }));
        body.appendChild(el('ul', { class: 'patch-list' }, log.entries.slice(0, 40).map(function (e) {
          return el('li', { class: 'patch-entry' }, [el('div', { class: 'patch-when' }, [el('span', { text: e.date }), el('span', { class: 'patch-who', text: e.who })]),
            el('strong', { text: e.title }), e.items.length ? el('ul', {}, e.items.map(function (x) { return el('li', { text: x }); })) : null]);
        })));
      };
      if (log) return fill();
      fetch(PT.PATH, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
        .then(function (t) { log = { entries: PT.parse(t) }; }, function () { log = { entries: [], failed: true }; }).then(fill);
    }
    draw(false);
  }

  function boot() {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    document.title = W('app.title');
    if (FAV && FAV.setMessages) FAV.setMessages({ full: W('dex.fav.full'), quota: W('dex.fav.quota') });
    $('#title').textContent = W('app.title');
    $('#sub').textContent = W('app.sub');
    $('#back').textContent = '← ' + W('dex.back');
    $('#back').addEventListener('click', backToList);
    var room = $('#room');
    if (room && window.AtelierAppearance) {
      room.setAttribute('aria-label', W('room.label'));
      room.addEventListener('click', function () { var AP = window.AtelierAppearance; AP.set('theme', AP.get().theme === 'day' ? 'night' : 'day'); });
      window.addEventListener('atelier-appearance', renderRoom);
      renderRoom();
    }
    readSettings(); loadSeen();
    var top = el('button', { type: 'button', class: 'to-top', hidden: true, 'aria-label': W('tools.top'), text: '↑', onclick: function () {
      var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } });
    document.body.appendChild(top);
    window.addEventListener('scroll', function () { top.hidden = !onList() || window.scrollY < window.innerHeight; }, { passive: true });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && SHEET) { e.preventDefault(); sheet(false); var b = $('.filter-open'); if (b) b.focus(); } });
    if (window.matchMedia) { var mq = window.matchMedia(NARROW), re = function () { sheet(false); if (D && onList()) { renderTools(); renderList(); } };
      if (mq.addEventListener) mq.addEventListener('change', re); else if (mq.addListener) mq.addListener(re); }
    OPEN = sstore(OPEN_KEY) || {};
    listY = sstore(Y_KEY) || 0;
    window.addEventListener('popstate', route);
    var img = fetch('data/img.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; }, function () { return {}; })
      .then(function (j) {
        IMG = (j && j.img) || {}; ADDED = (j && j.added) || {};
        var w = (j && j.where) || {}; SHARD = {}; Object.keys(w).forEach(function (f) { var i = w[f]; if (i > 0 && i < BASES.length && i === Math.floor(i)) SHARD[f] = i; });
      }, function () {});
    /* 설계표가 한 번 못 오면(Pages 「Rate limit」 429 · 잘린 캐시 사본) 잠깐 뒤 캐시를 건너뛰어 한 번 더 받는다 — 2026-12-14 사용자 「설계표를 못 읽었다는 메시지만」 */
    var design = function (again) {
      return fetch('data/bestiary-design.json?v=' + (window.DESIGN_V || '1'), again ? { cache: 'reload' } : undefined)
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .catch(function (e) { if (again) throw e; return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return design(true); }); });
    };
    /* 외형 낱말 · 지시문 조립기가 안 섰으면(휴대폰 캐시에 잘린 사본 · Pages 429 — 2026-12-14 「Cannot read properties of undefined (reading 'STYLES')」)
       캐시를 건너뛰어 그 둘을 한 번 더 받는다. 조립기는 외형 낱말을 읽으며 서므로 차례대로 */
    var scripts = function () {
      if (window.PromptBestiary && window.LookBestiary) return;
      var t = '&_=' + Date.now(), add = function (name) {
        var old = document.querySelector('script[src*="' + name + '.js"]'), src = (old ? old.getAttribute('src') : 'lib/' + name + '.js?v=0') + t;
        return new Promise(function (ok, no) {
          var s = document.createElement('script'); s.src = src; s.onload = ok;
          s.onerror = function () { no(new Error(name + '.js 를 못 받았다')); };
          document.head.appendChild(s);
        });
      };
      return (window.LookBestiary ? Promise.resolve() : add('look-bestiary')).then(function () { return add('prompt-bestiary'); }).then(function () {
        P = window.PromptBestiary; L = window.LookBestiary;
        if (!P || !L) throw new Error((L ? 'prompt' : 'look') + '-bestiary.js 를 못 읽었다');
      });
    };
    design(false)
      .then(function (d) { D = d; return img; })
      .then(scripts)
      .then(function () {
        /* 그림 → 신수 · 세계 찾기표(최근 등록 띠) */
        Object.keys(IMG).forEach(function (key) {
          var by = IMG[key].byStyle || {};
          Object.keys(by).forEach(function (s) { Object.keys((by[s] || {}).byForm || {}).forEach(function (w) {
            var b = by[s].byForm[w]; if (!b || !b.f || D.world_order.indexOf(w) < 0) return;
            WHERE[b.f] = { key: key, w: w, s: s }; (b.casual || []).forEach(function (f) { WHERE[f] = { key: key, w: w, s: s }; });
          }); });
        });
        renderTools(); renderList(); renderPatch(); route();
      })
      .catch(function (e) {   /* 왜 못 읽었는지(HTTP 몇 · 글 깨짐 · 화면 오류)를 같이 적어야 휴대폰에서 본 사람이 알려 줄 수 있다 */
        $('#grid').appendChild(el('p', { class: 'fail', text: W('load.fail') + ' · ' + String((e && (e.message || e)) || '?').slice(0, 120) }));
        if (window.console) console.warn(e);
      });
    if (window.AtelierFresh) window.AtelierFresh.watch();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
