/* 신수 공방 세계 그림 지시문 조립기.
   설계표(data/bestiary-design.json) 한 신수 × 한 세계 → 다섯 칸 지시문.
   전승(lore)은 몸에 돋는 특징, 나머지 다섯 세계는 세 표지(머리 장식 · 입는 장비나 머리 · 전설의 무기).
   화풍 글은 아래 STYLE_KEY 풀이(2026-12-06 시네마 반실사 + 피부 광택 — 그 전 bestiary_paint_gloss 는 애니 얼굴). 몸매는 lib/look-bestiary.js BODY(신수마다 하나).
   Avoid 끝은 사진 · 과장된 애니 비율 · 진한 입술 막기(2026-12-04 「진한색 입술도 피하는게」).
   얼굴 · 몸 · 머리 모양 · 앞머리 · 실루엣은 lib/look-bestiary.js 낱말에서(같은 날 「실루엣이랑 외형 고르게」 — tools/look-spread.py 가 나눈다).
   세계마다 두 안 — build(D, 신수, 세계, 1) 은 worlds.<세계>.look, 2 는 worlds.<세계>.alt(실루엣 · 머리 · 앞머리, 전승은 옷 · 노출도) · 색 구성 worlds.<세계>.colours_alt(coloursOf). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./look-bestiary.js'));
  else root.PromptBestiary = factory(root.LookBestiary);
})(typeof self !== 'undefined' ? self : this, function (L) {
  'use strict';

  /* 화풍 열쇠 — 기본은 bestiary_cine_gloss(2026-12-06 사용자 「4 5 6에 화풍도 붙인 내용 바탕으로 바꿔줘. 키값 새로 등록해서 기본 화풍으로 바꿔주고」 —
     사용자가 붙인 구미호 전승 글의 화풍: 시네마 반실사 판타지 키 아트 + 피부 광택). 옛 bestiary_paint_gloss(손으로 칠한 애니 얼굴)는 올라간 그림의 열쇠로만 남는다 —
     STYLES 는 새 것부터, 도감 · 등록이 둘 다 읽는다.
     2026-12-08 판을 올렸다 — bestiary_cine_gloss_r2(화풍 글은 글자 그대로, 열쇠만 새로). 사용자 「지금 그림 있는것도 같이 바꿔줘. 그리고 화풍키 버전 올려서
     이전 이미지는 남기고, 신규로 그림 채워 넣을 수 있게 바꿔줘」 — 우리 2안이 다른 사람(얼굴 · 몸 · 눈색 · 머리색 · 화장)이 되고 GPT 설계도 얼굴을 열어
     옛 그림(bestiary_cine_gloss)의 설계와 달라졌다. 옛 그림은 옛 열쇠에 그대로, 새 판은 처음엔 비어 있다(도감 기본 목록은 지금 판, 옛 판은 화풍 고르개로) */
  var STYLE_KEY = 'bestiary_cine_gloss_r2';
  /* 2.5 API 판(2026-12-08 사용자 「구미호는 올릴려면 새로 키 만들고 올려야 될거 같아」 — 구미호 전승을 gpt-image-2.5-sunburst 로 그렸다):
     지시문은 STYLE_KEY 글 그대로, 그린 모델만 다르다. 파일 · 기록 이름에 이 열쇠를 붙여 2.6 그림(STYLE_KEY)과 따로 둔다(tools/api-draw.cjs stage --style) */
  var API_KEY = 'bestiary_api25';
  var STYLES = ['bestiary_cine_gloss_r2', 'bestiary_api25', 'bestiary_cine_gloss', 'bestiary_paint_gloss'];
  var SKIN = 'Her skin has a glossy sheen — smooth, bright specular highlights on her shoulders, collarbones, chest, arms and thighs, a polished lustrous finish over her skin tone, never wet or oily.';
  var STYLE_HEAD = 'Cinematic semi-realistic fantasy key art, a premium hand-painted illustration with dimensional light and believable, gently idealized adult proportions.';
  function faceStyle(people) { return 'A refined ' + (people ? bare(people) + ' ' : '') + "adult woman's face interpreted naturally from the Face design below: softly modeled features, nuanced eyes, elegant natural nose and lips, no exaggerated anime proportions."; }
  /* 외형 글 2판(look.v 2, 2026-12-28 「1차로 하자」) — 모두를 한 얼굴로 끌던 「softly modeled … elegant natural nose and lips」 대신 */
  function faceStyle2(people) { return 'A refined ' + (people ? bare(people) + ' ' : '') + "adult woman's face that belongs to her alone: the face outline, eye shape, brows, nose and mouth written in the Face design below are drawn exactly as described and stay clearly recognisable, in natural human proportions — not a generic pretty face, no exaggerated anime proportions."; }
  var STYLE_BODY = 'Retain subtly translucent tones of her own skin, graceful anatomy and fine controlled brushwork.';
  var STYLE_LIGHT = "Dramatic but readable cinematic lighting appropriate to the specified world and time of day, luminous rim accents, nuanced reflected light and layered atmospheric depth. Rich restrained color grading grounded in this world's specified palette. Physically convincing materials, selectively sharp details on the face, hands and signature equipment; softer painterly distant scenery. Illustrated fantasy realism, not a photograph or plastic CGI.";
  var STYLE_ALONE = 'Generate this image independently from text alone, with no reference image and no imitation of previous generated portraits. Honor all character and world design details below.';
  /* 일상컷 Style 줄(참고 그림이 얼굴을 정한다 — 얼굴 줄 · 「글만으로」 줄 없이) */
  var STYLE_CASUAL = [STYLE_HEAD, SKIN, STYLE_BODY, STYLE_LIGHT].join(' ');
  var HUMAN = 'Her body is fully human — no animal ears, tail, horns, wings or scales growing from her body; the creature lives only in her headpiece, her worn equipment and hair, and her weapon.';
  var ANATOMY = 'one head, two arms and two legs, each joined at its natural joint; natural hands with five fingers';
  var EXPOSURE_TAIL = 'Everything stays on by design and symmetrical; intimate areas covered.';
  var POSE = 'standing confidently, her body turned slightly while her face looks toward the viewer';
  var TOP = 'top of her head or headpiece';
  /* 세계마다 조금 다른 그 사람(2026-12-06 사용자 「각 세계별로 캐릭터 설계도 조금씩 바꾸는게 좋을거 같아. 일상컷때는 거의 다 비슷해져서」) —
     worlds.<세계>.makeup(화장) · hair_care(머리 손질 · 장식, 머리색은 그대로) · skin_mark(피부 표시) · aura(이물 기운의 그 세계판). 다 골라 쓰는 칸.
     얼굴 · 눈색 · 머리색 · 몸은 세계가 바뀌어도 같다. 화장 · 피부 표시는 일상컷에도 따라간다(lib/prompt-casual-bestiary.js) */
  var SKIN_MARK_TAIL = ' — flat on the skin.';
  var AVOID_TAIL = 'photographic rendering, exaggerated anime proportions, harsh skin pores or veins, dark or heavy lipstick, a blue tint around the eyes, oily or plastic-looking skin.';
  var WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk'];

  function end(s) { s = String(s || '').trim(); return /[.!?]$/.test(s) ? s : s + '.'; }
  function bare(s) { return String(s || '').trim().replace(/[.;,\s]+$/, ''); }

  /* 2안 색 구성(2026-12-07 사용자 「세계컷 설계 1,2 안의 색상 구성을 다르게 해줘. 삼국공방처럼」 → 「같은 계열 안에서 바꾸기」) —
     1안은 worlds.<세계>.colours 그대로. 2안은 worlds.<세계>.colours_alt = {main, rest, metal, accent, why}: 1안 색 계열 안에서 주색 · 금속 · 덧색 세 칸을 모두 1안과 다르게
     (삼국 공방 palette_personal 의 「2안은 세 칸 모두 1안과 다르다」). 계열 · 세 칸 검사는 tools/bestiary-design.py check. colours_alt 가 없으면(2안 그림이 이미 고른 그림인 세계) 1안 글 그대로 */
  function coloursOf(W, variant) {
    var A = variant === 2 && W ? W.colours_alt : null;
    if (!A) return (W || {}).colours;
    return bare(A.main) + ' as the dominant colour, with ' + bare(A.rest) + (A.metal ? ', ' + bare(A.metal) + ' trim' : '') +
      ' and small accents of ' + bare(A.accent);
  }

  function find(D, key) {
    var list = (D && D.creatures) || [];
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }

  /* 빈 칸 — 그 세계 · 그 안에 필요한데 비었거나 낱말 표에 없는 칸 이름들 */
  var NEED_ALL = ['role', 'held', 'costume', 'colours', 'scene', 'light'];
  var NEED_LORE = ['exposure', 'label', 'traits_label', 'traits', 'materials', 'sharp', 'top', 'constraint', 'avoid'];
  var NEED_WORLD = ['head', 'worn', 'weapon'];
  /* 사람 — 여섯 세계 공통은 나이(look.age) · 머리 특징 틀(hair_feature) · 성격 · 표정 · 얼굴 계통(people) · 얼굴 금지(avoid_face),
     얼굴 · 몸 · 눈 · 입술 · 피부 · 표시 · 자세 · 머리 색은 세계마다 worlds.<세계>.person(2026-12-06 사용자 「나머지 설계는 세계별로 조금씩 다르게」) */
  var PERSON_NEED = { face_shape: L.FACE.face_shape, eyes: L.FACE.eyes, brows: L.FACE.brows, nose: L.FACE.nose, lips: L.FACE.lips, body: L.BODY };
  /* 우리 2안은 다른 얼굴(2026-12-08 사용자 「케릭터 차이가 많이 안보여. 조금 더 다양한 선택지가 있었음 좋겠는데」 → 2안 다른 얼굴 · 몸 · 머리색도 안마다):
     worlds.<세계>.alt.person(얼굴 다섯 칸 · 몸 · 눈색 · 머리색 · 입술색)이 1안 person 위에 덮인다. 없으면(그림을 고른 옛 세계) 1안 그대로 */
  function personOf(c, world, variant) {
    var W = (c.worlds || {})[world] || {}, P = W.person || {}, A = variant === 2 && W.alt && W.alt.person;
    if (!A) return P;
    var o = {}; Object.keys(P).forEach(function (k) { o[k] = P[k]; }); Object.keys(A).forEach(function (k) { o[k] = A[k]; });
    return o;
  }
  /* 장면 칸 — 2안은 worlds.<세계>.alt 의 role · held · scene · light · aura 가 있으면 그것(2026-12-10 사용자 「역할을 다양하게」
     「자세는 고정 … 손동작만 추가」 「빛이랑 장면을 다르게 주는건 1.2안 다르게」). 없으면 1안 그대로 — 고른 그림이 있는 안은 그 글을 그대로 둔다 */
  var STAGE = ['role', 'held', 'scene', 'light', 'aura'];
  function stageOf(c, world, variant) {
    var W = (c.worlds || {})[world] || {}, A = variant === 2 && W.alt || {}, out = {};
    STAGE.forEach(function (k) { out[k] = A[k] || W[k] || ''; });
    return out;
  }
  function makeupOf(c, world, variant) { var W = (c.worlds || {})[world] || {}; return (variant === 2 && W.alt && W.alt.makeup) || W.makeup || ''; }
  function hairOf(c, world, variant) { var h = personOf(c, world, variant).hair || {}; return String(c.hair_feature || '').replace('{main}', bare(h.main)).replace('{accent}', bare(h.accent)); }
  function missing(c, world, variant) {
    var out = [];
    if (!c) return ['creature'];
    ['intro', 'hair_feature', 'personality', 'expression'].forEach(function (k) { if (!c[k]) out.push(k); });
    if (!(c.look && L.AGE[c.look.age])) out.push('look.age');
    var W = c.worlds && c.worlds[world];
    if (!W) { out.push('worlds.' + world); return out; }
    var Pn = personOf(c, world, variant);
    Object.keys(PERSON_NEED).forEach(function (k) { if (!PERSON_NEED[k][Pn[k]]) out.push(world + '.person.' + k); });
    ['eye_color', 'lip', 'skin', 'build'].forEach(function (k) { if (!Pn[k]) out.push(world + '.person.' + k); });
    if (!(Pn.hair && Pn.hair.main)) out.push(world + '.person.hair.main');
    if (/\{accent\}/.test(c.hair_feature || '') && !(Pn.hair && Pn.hair.accent)) out.push(world + '.person.hair.accent');
    NEED_ALL.concat(world === 'lore' ? NEED_LORE : NEED_WORLD).forEach(function (k) { if (!W[k]) out.push(world + '.' + k); });
    var slot = variant === 2 ? 'alt' : 'look', X = W[slot] || {};
    if (!(L.SIL[world] || {})[X.sil]) out.push(world + '.' + slot + '.sil');
    if (!L.HAIR[X.hair]) out.push(world + '.' + slot + '.hair');
    if (!L.BANGS[X.bangs]) out.push(world + '.' + slot + '.bangs');
    if (variant === 2 && world === 'lore') ['costume', 'exposure'].forEach(function (k) { if (!X[k]) out.push('lore.alt.' + k); });
    if (X.chest && !L.CHEST[X.chest]) out.push(world + '.' + slot + '.chest');
    return out;
  }

  function faceLine(c, world, variant) {
    var F = L.FACE, k = personOf(c, world, variant);
    return F.face_shape[k.face_shape].en + '; ' + L.fill(F.eyes[k.eyes].en, bare(k.eye_color)) +
      ', fully open with the iris clearly visible; ' + F.brows[k.brows].en + ', ' + F.nose[k.nose].en + ', ' +
      L.fill(F.lips[k.lips].en, bare(k.lip)) + (k.mark ? '; ' + bare(k.mark) : '') + '; ' + bare(k.skin) + '.';
  }

  function build(D, key, world, variant) {
    if (WORLDS.indexOf(world) < 0) throw new Error('없는 세계: ' + world);
    variant = variant === 2 ? 2 : 1;
    var c = find(D, key);
    var miss = missing(c, world, variant);
    if (miss.length) return { text: '', sections: null, missing: miss };
    var W = c.worlds[world], G = D.worlds[world] || {}, lore = world === 'lore';
    var X = variant === 2 ? W.alt : W.look, S = L.SIL[world][X.sil];
    var Pn = personOf(c, world, variant), mk = makeupOf(c, world, variant);
    var v2 = L.lookV(c, world) === 2;
    var note = W.hair_note || G.hair_note, St = stageOf(c, world, variant);

    var head = 'A full-body character image, vertical 2:3 (1024×1536): the ' + bare(c.intro) +
      ', reimagined as an adult woman — ' + bare(St.role) + '.';

    var s1 = '1. STYLE\n' + [STYLE_HEAD, (v2 ? faceStyle2 : faceStyle)(c.people), SKIN, STYLE_BODY, STYLE_LIGHT, STYLE_ALONE,
      'Each material catches the light in its own way: ' + bare(W.materials || G.materials) + '.'].join(' ');

    var sign = lore
      ? bare(W.traits_label) + ', part of her own body: ' + end(W.traits)
      : 'Creature motif, worn rather than grown: ' + bare(W.head) + '; ' + bare(W.worn) +
        '. Her weapon carries the third sign: ' + bare(W.weapon) + '. ' + HUMAN;
    var s2 = '2. CHARACTER\n' + [
      'Age: ' + end(L.AGE[c.look.age].en),
      'Face: ' + faceLine(c, world, variant),
      v2 ? 'Seen first in her face: ' + L.faceKey(Pn) + '.' : '',
      mk ? 'Makeup: ' + end(mk) : '',
      'Body and hair: ' + (v2 ? L.BODY2[Pn.body].en + L.BODY_TAIL2 : L.BODY[Pn.body].en + L.BODY_TAIL) + ', ' + bare(Pn.build) + '; ' + bare(hairOf(c, world, variant)) + ', ' +
        L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en + (note ? ', ' + bare(note) : '') + (W.hair_care ? ', ' + bare(W.hair_care) : '') + '.',
      W.skin_mark ? 'Skin marks: ' + bare(W.skin_mark) + SKIN_MARK_TAIL : '',
      sign,
      'Personality: ' + end(c.personality),
      'Anatomy: ' + ANATOMY + (lore && W.anatomy ? '; ' + bare(W.anatomy) : '') + '.'
    ].filter(Boolean).join('\n');

    var s3 = '3. COSTUME AND EQUIPMENT — ' + (lore ? W.label : G.label) + '\n' + [
      'Silhouette: ' + end(S.en),
      (lore ? 'Costume: ' + end(variant === 2 ? X.costume : W.costume) : 'Details: ' + end(W.costume)),
      'Colours: ' + end(coloursOf(W, variant)),
      'Exposure (bold): ' + end(L.chestCut(lore ? (variant === 2 ? X.exposure : W.exposure) : S.exposure, X.chest)) + ' ' + EXPOSURE_TAIL
    ].join('\n');

    var s4 = '4. SCENE\n' + [
      'World: ' + end(St.scene),
      St.aura ? 'Power: ' + end(St.aura) : '',
      'Pose: ' + POSE + ', ' + bare(St.held) + ', ' + bare(c.expression) + '.',
      'Light: ' + end(St.light),
      'Composition: her whole figure from the ' + bare(W.top || TOP) +
        ' to both feet inside the frame with clear margins, about four-fifths of the image height' +
        (W.frame ? ', ' + bare(W.frame) : '') +
        '; camera at chest height with natural portrait perspective; her head level, chin neither raised nor tucked.'
    ].filter(Boolean).join('\n');

    var second = c.second ? 'no second character, ' + c.second + ' or other animal' : 'no second character or animal';
    var avoid = lore ? bare(W.avoid) : bare(G.avoid_body) + ', ' + bare(c.avoid_face);
    var s5 = '5. CONSTRAINTS\n' + 'One figure only — ' + second +
      '. No captions, lettering, logo, watermark or frame border. ' + end(lore ? W.constraint : G.constraint) +
      '\nAvoid: ' + avoid + ', ' + AVOID_TAIL;

    var sections = { head: head, s1: s1, s2: s2, s3: s3, s4: s4, s5: s5 };
    return { text: [head, s1, s2, s3, s4, s5].join('\n\n'), sections: sections, missing: [], variant: variant, sil: X.sil };
  }

  function words(t) { return String(t || '').split(/\s+/).filter(Boolean).length; }

  /* STYLE_CASUAL · SKIN · AVOID_TAIL — 일상컷 조립기(lib/prompt-casual-bestiary.js)가 같은 화풍 글을 쓴다(2026-12-05) */
  return { STYLE_KEY: STYLE_KEY, API_KEY: API_KEY, STYLES: STYLES, WORLDS: WORLDS, SKIN: SKIN, LOOK: L, STYLE_HEAD: STYLE_HEAD, STYLE_CASUAL: STYLE_CASUAL, AVOID_TAIL: AVOID_TAIL, faceStyle: faceStyle, faceStyle2: faceStyle2, personOf: personOf, stageOf: stageOf, makeupOf: makeupOf, faceLine: faceLine, coloursOf: coloursOf, hairOf: hairOf,
    find: find, missing: missing, build: build, words: words };
});
