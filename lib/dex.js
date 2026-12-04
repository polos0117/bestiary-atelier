/* 도감 화면 — 신수 카드 목록 → 한 신수의 여섯 세계 · 세 표지 · 지시문.
   주소: ?c=<신수>&w=<세계>. 설계표는 data/bestiary-design.json 을 읽는다. */
(function () {
  'use strict';
  var P = window.PromptBestiary, W = window.W, L = window.LookBestiary;
  var D = null, IMG = {};
  /* 그림은 그림 저장소(bestiary-atelier-img)의 Pages 에서 읽는다. 등록은 data/img.json(tools/register-images.py) */
  var BASE = 'https://polos0117.github.io/bestiary-atelier-img/img/';
  function picOf(key, w) {
    var s = ((IMG[key] || {}).byStyle || {})[P.STYLE_KEY];
    var f = s && s.byForm && s.byForm[w] && s.byForm[w].f;
    return f ? BASE + encodeURIComponent(f) : '';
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
    return { c: q.get('c') || '', w: q.get('w') || '' };
  }
  function writeUrl(c, w, push) {
    var q = new URLSearchParams();
    if (c) q.set('c', c);
    if (c && w) q.set('w', w);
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
    var pic = picOf(c.key, w);
    body.appendChild(el('div', { class: 'frame' }, [pic
      ? el('a', { href: pic, target: '_blank', rel: 'noopener' }, [el('img', { src: pic, alt: c.ko + ' · ' + G.ko, loading: 'lazy', width: '1024', height: '1536' })])
      : el('span', { text: W('dex.no_image') })]));
    body.appendChild(el('div', {}, [
      el('p', { class: 'wdesc', text: G.desc + ' — ' + (w === 'lore' ? W('world.lore_note') : W('world.signs_note')) }),
      el('p', { class: 'wrole', text: X.role || '' }),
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
    var k = c.look || {};
    plate.appendChild(el('p', { class: 'face', text: W('look.face') + ' — ' + [L.FACE.face_shape[k.face_shape], L.FACE.eyes[k.eyes], L.FACE.brows[k.brows],
      L.FACE.nose[k.nose], L.FACE.lips[k.lips]].map(function (x) { return x ? x.ko : ''; }).join(' · ') + ' / ' + W('look.body') + ' ' + ((L.BODY[k.body] || {}).ko || '') }));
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
    if (u.c) open(u.c, u.w || 'lore', false); else showList();
  }

  function boot() {
    document.title = W('app.title');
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
