/* 도감 화면 — 신수 카드 목록 → 한 신수의 여섯 세계 · 세 표지 · 지시문.
   주소: ?c=<신수>&w=<세계>. 설계표는 data/bestiary-design.json 을 읽는다. */
(function () {
  'use strict';
  var P = window.PromptBestiary, W = window.W;
  var D = null;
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
      var dots = el('div', { class: 'dots', 'aria-hidden': 'true' },
        D.world_order.map(function (w) { return el('i', { style: 'background:' + wc(w), title: D.worlds[w].ko }); }));
      grid.appendChild(el('button', { class: 'card', type: 'button', onclick: function () { open(c.key, 'lore', true); } }, [
        el('span', { class: 'no', text: String(i + 1).padStart(2, '0') }),
        el('h2', { text: c.ko }),
        el('div', { class: 'en', text: c.key }),
        el('div', { class: 'meta' }, [el('b', { text: c.origin }), document.createTextNode(' · ' + W('dex.sign') + ' ' + c.sign)]),
        el('p', { class: 'sum', text: c.summary }),
        dots
      ]));
    });
    $('#count').textContent = W('app.count', { n: D.creatures.length, w: D.world_order.length });
  }

  function signRow(label, text) {
    return el('div', {}, [el('dt', { text: label }), el('dd', { text: text })]);
  }

  function renderWorld(c, w) {
    var X = c.worlds[w] || {}, G = D.worlds[w];
    var body = $('#world');
    body.textContent = '';
    body.style.setProperty('--wc', wc(w));
    var signs = w === 'lore'
      ? [signRow(W('sign.traits'), X.traits || '')]
      : [signRow(W('sign.head'), X.head || ''), signRow(W('sign.worn'), X.worn || ''), signRow(W('sign.weapon'), X.weapon || '')];
    var r = P.build(D, c.key, w);
    var pre = el('pre', { text: r.text || '' });
    var copy = el('button', { class: 'copy', type: 'button', text: W('prompt.copy'), onclick: function () {
      if (!r.text) return;
      var done = function () { copy.textContent = W('prompt.copied'); copy.classList.add('done');
        setTimeout(function () { copy.textContent = W('prompt.copy'); copy.classList.remove('done'); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(r.text).then(done, function () {});
    } });
    body.appendChild(el('div', { class: 'frame' }, [el('span', { text: W('dex.no_image') })]));
    body.appendChild(el('div', {}, [
      el('p', { class: 'wdesc', text: G.desc + ' — ' + (w === 'lore' ? W('world.lore_note') : W('world.signs_note')) }),
      el('p', { class: 'wrole', text: X.role || '' }),
      el('dl', { class: 'signs' }, signs),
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
    fetch('data/bestiary-design.json?v=' + (window.DESIGN_V || '1'))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { D = d; renderList(); route(); })
      .catch(function () { $('#grid').appendChild(el('p', { class: 'fail', text: W('load.fail') })); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
