/* 그림 주소(2026-12-05) — 공방 모음의 전체 그림 찾기(gallery-data.js libFrom)가 이 글을 받아 AtelierImg.imgURL · thumbURL 로 쓴다.
   그림 저장소는 하나(bestiary-atelier-img)이고 썸네일 폴더가 없어 thumbURL 도 원본 주소다. 도감 lib/dex.js 의 BASE 와 같다. */
(function (root) {
  'use strict';
  var BASE = 'https://polos0117.github.io/bestiary-atelier-img/img/';
  function enc(f) { return encodeURIComponent(f).replace(/'/g, '%27'); }
  function imgURL(f) { return BASE + enc(f); }
  root.AtelierImg = { BASES: [BASE], imgURL: imgURL, thumbURL: imgURL, setShards: function () {} };
})(typeof window !== 'undefined' ? window : globalThis);
