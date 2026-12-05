/* 화면에 나오는 말 — 한 곳. W('app.title') */
(function (root) {
  'use strict';
  var WORDS = {
    'app.title': '신수 공방',
    'app.sub': '세계의 신수가 한 사람으로, 여섯 세계에 선다',
    'app.count': '신수 {n} · 세계 {w}',
    'dex.origin': '전해진 곳',
    'dex.sign': '표지',
    'dex.open': '펼치기',
    'dex.close': '닫기',
    'dex.back': '도감으로',
    'dex.no_image': '그림 없음',
    'dex.zoom': '크게 보기',
    'dex.world_pic': '세계 그림',
    'dex.casual': '일상컷 {n}',
    'dex.cut': '일상컷 {n}번',
    'dex.own': '캐릭터만의 컷',
    'dex.prev': '이전 그림',
    'dex.next': '다음 그림',
    'dex.fav': '즐겨찾기',
    'dex.fav.added': '즐겨찾기에 담았다',
    'dex.fav.removed': '즐겨찾기에서 뺐다',
    'dex.fav.blocked': '저장이 막혀 못 담았다',
    'dex.fav.full': '즐겨찾기가 가득 찼다({max}장) — 공방 모음의 내 즐겨찾기에서 몇 장 빼면 다시 담을 수 있다',
    'dex.fav.quota': '이 브라우저의 저장 공간이 모자라 저장하지 못했다 — 담아 둔 그림은 그대로다',
    'dex.design.ours1': '우리 1안',
    'dex.design.ours2': '우리 2안',
    'dex.design.gpt1': 'GPT 1안',
    'dex.design.gpt2': 'GPT 2안',
    'world.lore_note': '몸에 돋는 특징',
    'world.signs_note': '세 표지 — 몸은 사람 그대로',
    'sign.traits': '몸의 특징',
    'sign.head': '머리 장식',
    'sign.worn': '입는 것 · 머리',
    'sign.weapon': '무기',
    'look.face': '얼굴',
    'look.body': '몸',
    'look.sil': '실루엣',
    'look.hair': '머리 · 앞머리',
    'look.variant': '{n}안',
    'prompt.title': '세계 그림 지시문',
    'prompt.words': '{n} 낱말',
    'prompt.copy': '지시문 복사',
    'prompt.copied': '복사했어',
    'prompt.missing': '설계가 비었다: {list}',
    'region.east': '동양',
    'region.west': '서양',
    'region.south': '남아시아',
    'region.africa': '아프리카',
    'region.americas': '아메리카',
    'region.oceania': '오세아니아',
    'patch.title': '바뀐 것',
    'load.fail': '설계표를 못 읽었다 — 주소로 열었는지 본다(파일로 열면 못 읽는다)'
  };
  function W(key, vars) {
    var s = Object.prototype.hasOwnProperty.call(WORDS, key) ? WORDS[key] : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ''; });
    return s;
  }
  W.WORDS = WORDS;
  root.W = W;
  if (typeof module !== 'undefined' && module.exports) module.exports = W;
})(typeof window !== 'undefined' ? window : globalThis);
