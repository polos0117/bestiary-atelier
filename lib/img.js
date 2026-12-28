/* 그림 주소(2026-12-05) — 공방 모음의 전체 그림 찾기(gallery-data.js libFrom)가 이 글을 받아 AtelierImg.imgURL · thumbURL 로 쓴다.
   썸네일 폴더가 없어 thumbURL 도 원본 주소다. 도감 lib/dex.js 의 BASES 와 같다.
   그림 저장소가 둘(2026-12-09 사용자 「신수공방 이미지 저장소 2번으로 바꿔줘」) — 0 번 bestiary-atelier-img 는 약 830 MB 로 닫힘(교체만),
   1 번 bestiary-atelier-img-2 가 새 그림(2026-12-09 ~ 12-14, 약 1.4 GB 로 닫힘 — 교체만), 2 번 bestiary-atelier-img-3(2026-12-14 ~ 12-19, 닫힘), 3 번 bestiary-atelier-img-4(2026-12-19 ~ 12-28, 닫힘), 4 번 bestiary-atelier-img-5 가 2026-12-28 부터 새 그림. 어느 파일이 몇 번에 있는지는 등록기가 img.json 의 where 에 적는다(0 번은 안 적는다 — 옛 주소 그대로).
   차례는 tools/register-images.py 의 SHARDS 와 같다. 저장소를 더할 때는 이 목록 끝에만 붙인다 */
(function (root) {
  'use strict';
  var BASES = ['https://polos0117.github.io/bestiary-atelier-img/img/',
               'https://polos0117.github.io/bestiary-atelier-img-2/img/',
               'https://polos0117.github.io/bestiary-atelier-img-3/img/',    /* 2 번 — 2026-12-14 ~ 12-19 새 그림(닫힘, 교체만) */
               'https://polos0117.github.io/bestiary-atelier-img-4/img/',    /* 3 번 — 2026-12-19 ~ 12-28 새 그림(닫힘, 교체만) */
               'https://polos0117.github.io/bestiary-atelier-img-5/img/'];   /* 4 번 — 2026-12-28 부터 새 그림(사용자 「신수 이미지 저장소 4번으로 바꿔줘. 저장소는 만들어놨어.」) */
  var WHERE = {};
  function enc(f) { return encodeURIComponent(f).replace(/'/g, '%27'); }
  function imgURL(f) { return (BASES[WHERE[f]] || BASES[0]) + enc(f); }
  /* img.json 을 읽는 쪽이 불러 저장소 자리를 맞춘다. where 가 없는 문서면 비운다 */
  function setShards(doc) {
    var w = (doc && doc.where) || {}, out = {}, k;
    for (k in w) if (w[k] > 0 && w[k] < BASES.length && w[k] === Math.floor(w[k])) out[k] = w[k];
    WHERE = out;
  }
  root.AtelierImg = { BASES: BASES, imgURL: imgURL, thumbURL: imgURL, setShards: setShards };
})(typeof window !== 'undefined' ? window : globalThis);
