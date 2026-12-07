/* 바탕(공간) — 다른 공방의 lib/workspace-theme.js 꼴. 겉모습만 바꾸고 설계 · 지시문은 건드리지 않는다.
   신수 공방은 양피지 도감 하나라 바탕은 둘: night(어두운 서고, 기본) · day(밝은 서재).
   html[data-theme] 로 걸고 localStorage 에 기억한다. 화면 높이(--atelier-vh)도 다른 공방처럼 맞춘다. */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'bestiary_room_v1';
  var COLORS = { night: '#15110d', day: '#efe3c8' };
  function norm(v) { return COLORS[v] ? v : 'night'; }
  function apply(v) {
    root.dataset.theme = norm(v);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = COLORS[root.dataset.theme];
  }
  function read() { var v; try { v = localStorage.getItem(KEY); } catch (e) {} apply(v); }
  var frame = 0;
  function fit() {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function () {
      frame = 0;
      var vv = window.visualViewport, h = vv && vv.height ? vv.height : window.innerHeight;
      if (h) root.style.setProperty('--atelier-vh', Math.round(h * 100) / 100 + 'px');
    });
  }
  read(); fit();
  window.addEventListener('resize', fit, { passive: true });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit, { passive: true });
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) { read(); window.dispatchEvent(new Event('atelier-appearance')); } });
  window.AtelierAppearance = {
    themes: Object.freeze(Object.keys(COLORS)),
    get: function () { return { theme: root.dataset.theme }; },
    set: function (key, value) {
      if (key !== 'theme') return;
      apply(value);
      try { localStorage.setItem(KEY, root.dataset.theme); } catch (e) {}
      window.dispatchEvent(new Event('atelier-appearance'));
    }
  };
})();
