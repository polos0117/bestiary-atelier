/* 도감 화면 — 신수 카드 목록 → 한 신수의 여섯 세계 · 세 표지 · 지시문 · 일상컷.
   주소: ?c=<신수>&w=<세계>[&pic=<그림 파일>](pic — 크게 보기로 연 그림, 다른 공방 도감 · 공방 모음 전체 그림 찾기와 같은 이름. 옛 p 도 읽는다). 설계표는 data/bestiary-design.json 을 읽는다.
   크게 보기(2026-12-05 사용자 「크게보기랑 옆으로 넘기기버튼, 옆으로 슬라이드 넘기기, 즐겨찾기, 생성시 쓴 한글 설명」 → 「응 옮겨서 만들어줘」 — 도시공방 꼴):
     그 세계의 세계 그림 → 일상컷(번호 차례, 90번 끝)을 한 줄로. 이전 · 다음 단추 · 좌우 화살표 · 옆으로 밀기 · Esc 닫기.
     즐겨찾기 — lib/favorites.js(공용 사본, 공방 모음 내 즐겨찾기에 모인다, a = bestiary). 설명 — 일상컷은 data/casual-index.json 한 줄을 lib/cnote.js 로(펼침은 기억하지 않는다),
     세계 그림은 고른 설계(우리 1 · 2안 · GPT 1 · 2안)와 역할. */
(function () {
  'use strict';
  var P = window.PromptBestiary, W = window.W, L = window.LookBestiary;
  var D = null, IMG = {};
  /* 그림은 그림 저장소(bestiary-atelier-img)의 Pages 에서 읽는다. 등록은 data/img.json(tools/register-images.py) */
  var BASE = 'https://polos0117.github.io/bestiary-atelier-img/img/';
  /* 그 세계 그림 — 화풍 열쇠를 새 것부터(P.STYLES): 새 화풍 그림이 있으면 그것, 없으면 옛 화풍 그림(2026-12-06 기본 화풍을 bestiary_cine_gloss 로) */
  function formOf(key, w) {
    var by = (IMG[key] || {}).byStyle || {}, list = P.STYLES || [P.STYLE_KEY];
    for (var i = 0; i < list.length; i++) { var s = by[list[i]], b = s && s.byForm && s.byForm[w]; if (b && b.f) return b; }
    return null;
  }
  function picOf(key, w) { var b = formOf(key, w); return b ? BASE + encodeURIComponent(b.f) : ''; }
  function urlOf(f) { return BASE + encodeURIComponent(f); }
  /* 그 세계의 그림 줄 — 세계 그림 하나 + 일상컷(등록부 casual — 번호 차례, 90번은 끝) */
  function shotsOf(key, w) {
    var b = formOf(key, w); if (!b || !b.f) return [];
    var cuts = (b.casual || []).map(function (f) { var m = /_casual(\d+)\.webp$/.exec(f); return { file: f, n: m ? Number(m[1]) : 0 }; })
      .filter(function (x) { return x.n; }).sort(function (a, b) { return a.n - b.n; });
    return [{ file: b.f, n: 0, design: b.design || '' }].concat(cuts);
  }
  var $ = function (s, el) { return (el || document).querySelector(s); };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.style.cssText = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }
  function wc(w) { return 'var(--w-' + w + ')'; }

  function readUrl() {
    var q = new URLSearchParams(location.search);
    return { c: q.get('c') || '', w: q.get('w') || '', p: q.get('pic') || q.get('p') || '' };
  }
  function writeUrl(c, w, push, pic) {
    var q = new URLSearchParams();
    if (c) q.set('c', c);
    if (c && w) q.set('w', w);
    if (c && w && pic) q.set('pic', pic);
    var url = location.pathname + (q.toString() ? '?' + q : '');
    history[push ? 'pushState' : 'replaceState'](null, '', url);
  }

  function renderList() {
    var grid = $('#grid');
    grid.textContent = '';
    D.creatures.forEach(function (c, i) {
      var pic = picOf(c.key, 'lore');
      grid.appendChild(el('button', { class: 'card' + (pic ? ' has-pic' : ''), type: 'button', onclick: function () { open(c.key, 'lore', true); } }, [
        pic ? el('img', { class: 'pic', src: pic, alt: '', loading: 'lazy', width: '1024', height: '1536' }) : null,
        el('span', { class: 'no', text: String(i + 1).padStart(2, '0') }),
        el('h2', { text: c.ko }),
        el('div', { class: 'en', text: c.key }),
        el('div', { class: 'meta' }, [el('b', { text: c.origin }), document.createTextNode(' · ' + W('dex.sign') + ' ' + c.sign)]),
        el('p', { class: 'sum', text: c.summary }),
        el('div', { class: 'dots', 'aria-hidden': 'true' },
          D.world_order.map(function (w) { return el('i', { class: picOf(c.key, w) ? 'got' : '', style: 'background:' + wc(w), title: D.worlds[w].ko }); }))
      ]));
    });
    $('#count').textContent = W('app.count', { n: D.creatures.length, w: D.world_order.length });
  }

  function signRow(label, text) {
    return el('div', {}, [el('dt', { text: label }), el('dd', { text: text })]);
  }

  var VARIANT = 1;
  function lookRows(c, w, slot) {
    var Y = (c.worlds[w] || {})[slot] || {}, S = (L.SIL[w] || {})[Y.sil];
    return [signRow(W('look.sil'), S ? S.ko : ''),
      signRow(W('look.hair'), (L.HAIR[Y.hair] || {}).ko + ' · ' + (L.BANGS[Y.bangs] || {}).ko)];
  }
  /* 세계마다 조금 다른 그 사람(2026-12-06) — 얼굴 · 몸은 그 세계 탭의 person */
  function faceRow(c, w) {
    var k = P.personOf(c, w);
    return el('p', { class: 'face', text: W('look.face') + ' — ' + [L.FACE.face_shape[k.face_shape], L.FACE.eyes[k.eyes], L.FACE.brows[k.brows],
      L.FACE.nose[k.nose], L.FACE.lips[k.lips]].map(function (x) { return x ? x.ko : ''; }).join(' · ') + ' / ' + W('look.body') + ' ' + ((L.BODY[k.body] || {}).ko || '') });
  }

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
    var pic = picOf(c.key, w), shots = shotsOf(c.key, w);
    var left = el('div', { class: 'left' }, [el('div', { class: 'frame' }, [pic
      ? el('button', { class: 'zoom', type: 'button', 'aria-label': W('dex.zoom') + ' — ' + W('dex.world_pic'), onclick: function () { Box.open(c, w, 0); } },
        [el('img', { src: pic, alt: c.ko + ' · ' + G.ko, loading: 'lazy', width: '1024', height: '1536' })])
      : el('span', { text: W('dex.no_image') })])]);
    if (shots.length > 1) {
      left.appendChild(el('h3', { class: 'shots-h', text: W('dex.casual', { n: shots.length - 1 }) }));
      left.appendChild(el('div', { class: 'shots' }, shots.slice(1).map(function (s, i) {
        return el('button', { class: 'shot', type: 'button', 'data-n': String(s.n), 'aria-label': W('dex.zoom') + ' — ' + cutLabel(s.n), onclick: function () { Box.open(c, w, i + 1); } }, [
          el('img', { src: urlOf(s.file), alt: '', loading: 'lazy' }),
          el('span', { class: 'shot-n', text: s.n === OWN_N ? '★' : String(s.n) }),
          FAV && FAV.has(A, s.file) ? el('span', { class: 'shot-fav', text: '♥' }) : null]);
      })));
    }
    body.appendChild(left);
    body.appendChild(el('div', {}, [
      el('p', { class: 'wdesc', text: G.desc + ' — ' + (w === 'lore' ? W('world.lore_note') : W('world.signs_note')) }),
      el('p', { class: 'wrole', text: X.role || '' }),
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
    });
  }

  /* ── 크게 보기 ── */
  var A = 'bestiary', OWN_N = 90, FAV = window.AtelierFavorites, CN = window.AtelierCnote;
  function cutLabel(n) { return !n ? W('dex.world_pic') : n === OWN_N ? W('dex.own') : W('dex.cut', { n: n }); }
  var cnIdx = null;
  function cnLoad() {
    if (!cnIdx) cnIdx = fetch('data/casual-index.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var m = {}; ((j && j.rows) || []).forEach(function (r) { if (r && r.card && r.style && r.n) m[CN.rowFile(r)] = r; }); return m;
    }).catch(function () { return {}; });
    return cnIdx;
  }
  var Box = (function () {
    var root = null, st = null, more = false, touch = null, moved = false, sayT = 0;
    function build() {
      root = el('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', hidden: '' }, [
        el('div', { class: 'lb-top' }, [
          el('div', { class: 'lb-title' }, [el('b', { class: 'lb-name' }), el('span', { class: 'lb-sub' })]),
          el('span', { class: 'lb-count' }),
          el('button', { class: 'lb-fav', type: 'button', 'aria-pressed': 'false', onclick: fav }),
          el('button', { class: 'lb-x', type: 'button', 'aria-label': W('dex.close'), text: '✕', onclick: close })]),
        el('div', { class: 'lb-stage', onclick: function (e) { if (e.target === e.currentTarget && !moved) close(); moved = false; } }, [
          el('button', { class: 'lb-nav prev', type: 'button', 'aria-label': W('dex.prev'), text: '‹', onclick: function () { step(-1); } }),
          el('img', { class: 'lb-img', alt: '' }),
          el('button', { class: 'lb-nav next', type: 'button', 'aria-label': W('dex.next'), text: '›', onclick: function () { step(1); } })]),
        el('div', { class: 'lb-note', 'aria-live': 'polite' }),
        el('div', { class: 'lb-say', role: 'status' })]);
      document.body.appendChild(root);
      var stage = $('.lb-stage', root);
      stage.addEventListener('pointerdown', function (e) { touch = { x: e.clientX, y: e.clientY }; moved = false; });
      stage.addEventListener('pointerup', function (e) {
        if (!touch) return; var dx = e.clientX - touch.x, dy = e.clientY - touch.y; touch = null; moved = Math.abs(dx) > 10 || Math.abs(dy) > 10;   /* 밀고 뗀 뒤의 click 은 닫기가 아니다 */
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      });
      stage.addEventListener('pointercancel', function () { touch = null; });
      $('.lb-note', root).addEventListener('click', function (e) {
        if (!e.target.closest('.cnote-more')) return;
        more = !more; note(); var b = $('.lb-note .cnote-more', root); if (b) b.focus();
      });
      document.addEventListener('keydown', function (e) {
        if (!st || root.hidden) return;
        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      });
    }
    function cur() { return st && st.list[st.i]; }
    function note() {
      var box = $('.lb-note', root), s = cur(); if (!s) return;
      if (!s.n) {
        var X = st.c.worlds[st.w] || {}, d = s.design ? W('dex.design.' + s.design) : '';
        box.textContent = '';
        box.appendChild(el('p', { class: 'cnote-l1' }, [el('b', { text: W('dex.world_pic') }), document.createTextNode(d ? ' — ' + d : '')]));
        if (X.role) box.appendChild(el('p', { class: 'cnote-l2', lang: 'en', text: X.role }));
        return;
      }
      box.textContent = '';
      cnLoad().then(function (m) {
        var now = cur(); if (!now || now.file !== s.file || root.hidden) return;
        box.innerHTML = m[s.file] ? CN.html(m[s.file], more, 'lb-cnote-list') : '';
      });
    }
    function paint() {
      var s = cur(), n = st.list.length;
      var img = $('.lb-img', root);
      img.src = urlOf(s.file); img.alt = st.c.ko + ' · ' + D.worlds[st.w].ko + ' · ' + cutLabel(s.n);
      $('.lb-name', root).textContent = st.c.ko + ' · ' + D.worlds[st.w].ko;
      $('.lb-sub', root).textContent = cutLabel(s.n);
      $('.lb-count', root).textContent = (st.i + 1) + ' / ' + n;
      $('.lb-nav.prev', root).disabled = st.i <= 0;
      $('.lb-nav.next', root).disabled = st.i >= n - 1;
      var on = !!(FAV && FAV.has(A, s.file)), fb = $('.lb-fav', root);
      fb.setAttribute('aria-pressed', on ? 'true' : 'false'); fb.textContent = (on ? '♥ ' : '♡ ') + W('dex.fav');
      more = false; note();
      writeUrl(st.c.key, st.w, false, s.file);
    }
    function step(d) { if (!st) return; var i = st.i + d; if (i < 0 || i >= st.list.length) return; st.i = i; paint(); }
    function say(t) { var b = $('.lb-say', root); b.textContent = t; b.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(function () { b.classList.remove('on'); }, 1600); }
    function fav() {
      var s = cur(); if (!s || !FAV) return;
      var had = FAV.has(A, s.file), url = urlOf(s.file);
      var on = FAV.toggle({ a: A, key: st.c.key, file: s.file, title: st.c.ko + ' · ' + D.worlds[st.w].ko, sub: cutLabel(s.n), thumb: url, full: url,
        link: '/bestiary-atelier/?c=' + encodeURIComponent(st.c.key) + '&w=' + encodeURIComponent(st.w) + '&pic=' + encodeURIComponent(s.file), at: new Date().toISOString() });
      say(on ? W('dex.fav.added') : had && !FAV.has(A, s.file) ? W('dex.fav.removed') : (FAV.message() || W('dex.fav.blocked')));
      paint(); renderWorld(st.c, st.w);
    }
    function open(c, w, i) {
      if (!root) build();
      var list = shotsOf(c.key, w); if (!list.length) return;
      st = { c: c, w: w, list: list, i: Math.max(0, Math.min(i || 0, list.length - 1)), back: document.activeElement };
      root.hidden = false; document.body.classList.add('lb-open');
      paint(); $('.lb-x', root).focus();
    }
    function openFile(c, w, file) { var i = shotsOf(c.key, w).map(function (s) { return s.file; }).indexOf(file); if (i >= 0) open(c, w, i); }
    function close() {
      if (!root || root.hidden) return;
      root.hidden = true; document.body.classList.remove('lb-open');
      var back = st && st.back; if (st) writeUrl(st.c.key, st.w, false); st = null;
      if (back && back.focus) back.focus();
    }
    return { open: open, openFile: openFile, close: close, isOpen: function () { return !!(root && !root.hidden); } };
  })();

  function open(key, w, push) {
    var c = P.find(D, key);
    if (!c) return showList(push);
    if (D.world_order.indexOf(w) < 0) w = 'lore';
    $('#list').classList.remove('on');
    $('#one').classList.add('on');
    var plate = $('#plate');
    plate.textContent = '';
    var tabs = el('div', { class: 'tabs', role: 'tablist' }, D.world_order.map(function (k) {
      return el('button', { class: 'tab', type: 'button', role: 'tab', 'data-w': k, style: '--wc:' + wc(k), text: D.worlds[k].ko,
        onclick: function () { writeUrl(c.key, k, false); renderWorld(c, k); } });
    }));
    var src = el('div', { class: 'src' }, (c.src || []).map(function (u, i) {
      return el('a', { href: u, target: '_blank', rel: 'noopener', text: (i ? ' · ' : '') + decodeURIComponent(u.split('/').pop()) });
    }));
    plate.appendChild(el('h2', { text: c.ko }));
    plate.appendChild(el('div', { class: 'en', text: c.key + ' · ' + c.origin + ' · ' + W('region.' + c.region) }));
    plate.appendChild(el('p', { class: 'sum', text: c.summary }));
    plate.appendChild(src);
    plate.appendChild(tabs);
    plate.appendChild(el('div', { class: 'world', id: 'world' }));
    writeUrl(c.key, w, push);
    renderWorld(c, w);
    document.title = c.ko + ' · ' + W('app.title');
    window.scrollTo(0, 0);
  }

  function showList(push) {
    $('#one').classList.remove('on');
    $('#list').classList.add('on');
    document.title = W('app.title');
    if (push !== undefined) writeUrl('', '', push);
  }

  function route() {
    var u = readUrl();
    Box.close();
    if (u.c) { open(u.c, u.w || 'lore', false); var c = P.find(D, u.c); if (c && u.p) Box.openFile(c, D.world_order.indexOf(u.w) < 0 ? 'lore' : u.w, u.p); } else showList();
  }

  function boot() {
    document.title = W('app.title');
    if (FAV && FAV.setMessages) FAV.setMessages({ full: W('dex.fav.full'), quota: W('dex.fav.quota') });
    $('#title').textContent = W('app.title');
    $('#sub').textContent = W('app.sub');
    $('#back').textContent = '← ' + W('dex.back');
    $('#back').addEventListener('click', function () { showList(true); });
    window.addEventListener('popstate', route);
    var img = fetch('data/img.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; }, function () { return {}; })
      .then(function (j) { IMG = (j && j.img) || {}; }, function () {});
    fetch('data/bestiary-design.json?v=' + (window.DESIGN_V || '1'))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { D = d; return img; })
      .then(function () { renderList(); route(); })
      .catch(function () { $('#grid').appendChild(el('p', { class: 'fail', text: W('load.fail') })); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
