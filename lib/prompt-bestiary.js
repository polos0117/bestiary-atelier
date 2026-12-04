/* 신수 공방 세계 그림 지시문 조립기.
   설계표(data/bestiary-design.json) 한 신수 × 한 세계 → 다섯 칸 지시문.
   전승(lore)은 몸에 돋는 특징, 나머지 다섯 세계는 세 표지(머리 장식 · 입는 장비나 머리 · 전설의 무기).
   화풍 글(STYLE · FACE · SKIN · FIGURE)은 2026-12-04 사용자가 고른 섞은 화풍 — 처음 구미호 화풍 + 포켓몬 공방 얼굴 문구(눈꺼풀 뺌) · 피부 광택 · 몸매.
   첫 줄 · Avoid 끝은 실사 막기(같은 날 「너무 실사로 가면 안될거 같은데」 → 시험 B · 「진한색 입술도 피하는게」). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PromptBestiary = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STYLE_KEY = 'bestiary_paint_gloss';
  var FACE = 'An adult anime face drawn to her own Face line below — her own eye size and shape, nose, mouth and jaw, not one shared default face.';
  var SKIN = 'Her skin has a glossy sheen — smooth, bright specular highlights on her shoulders, collarbones, chest, arms and thighs, a polished lustrous finish over her skin tone, never wet or oily.';
  var FIGURE = 'an hourglass figure with a subtly full bust, a slim waist and very wide, curvy rounded hips that flow smoothly into softly full thighs, the line tapering gradually toward the knees with no sudden narrowing below the hips, and slender lower legs — never thick or heavy, with a soft, smooth stomach and slender, softly rounded arms';
  var STYLE_HEAD = 'A hand-painted anime fantasy illustration — a drawn character, not a photograph or a semi-realistic 3D render: an anime face with large, expressive eyes, a small simplified nose and clean, tapered line art, the painterly brushwork carrying her clothes, hair and the background.';
  var STYLE_HAND = 'Fine, tapered lines around the eyelids and mouth, soft colour transitions across the cheeks, loose brushstrokes at the edges of the hair.';
  var HUMAN = 'Her body is fully human — no animal ears, tail, horns, wings or scales growing from her body; the creature lives only in her headpiece, her worn equipment and hair, and her weapon.';
  var ANATOMY = 'one head, two arms and two legs, each joined at its natural joint; natural hands with five fingers';
  var EXPOSURE_TAIL = 'Everything stays on by design and symmetrical; intimate areas covered.';
  var POSE = 'standing confidently, her body turned slightly while her face looks toward the viewer';
  var TOP = 'top of her head or headpiece';
  var AVOID_TAIL = 'photorealistic or semi-realistic rendering, realistic skin pores, wrinkles or veins, dark or heavy lipstick, a blue tint around the eyes, oily or plastic-looking skin.';
  var WORLDS = ['lore', 'fantasy', 'steampunk', 'cyberpunk', 'mecha', 'solarpunk'];

  function end(s) { s = String(s || '').trim(); return /[.!?]$/.test(s) ? s : s + '.'; }
  function bare(s) { return String(s || '').trim().replace(/[.;,\s]+$/, ''); }

  function find(D, key) {
    var list = (D && D.creatures) || [];
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }

  /* 빈 칸 — 그 세계에 필요한데 비어 있는 칸 이름들 */
  var NEED_ALL = ['role', 'hair', 'held', 'costume', 'colours', 'exposure', 'scene', 'light'];
  var NEED_LORE = ['label', 'traits_label', 'traits', 'materials', 'sharp', 'top', 'constraint', 'avoid'];
  var NEED_WORLD = ['head', 'worn', 'weapon'];
  function missing(c, world) {
    var out = [];
    if (!c) return ['creature'];
    ['intro', 'age', 'face', 'build', 'hair', 'personality', 'expression'].forEach(function (k) { if (!c[k]) out.push(k); });
    var W = c.worlds && c.worlds[world];
    if (!W) { out.push('worlds.' + world); return out; }
    NEED_ALL.concat(world === 'lore' ? NEED_LORE : NEED_WORLD).forEach(function (k) { if (!W[k]) out.push(world + '.' + k); });
    return out;
  }

  function build(D, key, world) {
    if (WORLDS.indexOf(world) < 0) throw new Error('없는 세계: ' + world);
    var c = find(D, key);
    var miss = missing(c, world);
    if (miss.length) return { text: '', sections: null, missing: miss };
    var W = c.worlds[world], G = D.worlds[world] || {}, lore = world === 'lore';

    var head = 'A full-body character image, vertical 2:3 (1024×1536): the ' + bare(c.intro) +
      ', reimagined as an adult woman — ' + bare(W.role) + '.';

    var s1 = '1. STYLE\n' + [STYLE_HEAD, FACE, STYLE_HAND,
      'Each material catches the light in its own way: ' + bare(W.materials || G.materials) + '.',
      SKIN, 'The sharpest detail sits on ' + bare(W.sharp || G.sharp) + '.'].join(' ');

    var sign = lore
      ? bare(W.traits_label) + ', part of her own body: ' + end(W.traits)
      : 'Creature motif, worn rather than grown: ' + bare(W.head) + '; ' + bare(W.worn) +
        '. Her weapon carries the third sign: ' + bare(W.weapon) + '. ' + HUMAN;
    var s2 = '2. CHARACTER\n' + [
      'Age: ' + end(c.age),
      'Face: ' + end(c.face),
      'Body and hair: ' + FIGURE + ', ' + bare(c.build) + '; ' + bare(c.hair) + ', ' + bare(W.hair) + '.',
      sign,
      'Personality: ' + end(c.personality),
      'Anatomy: ' + ANATOMY + (lore && W.anatomy ? '; ' + bare(W.anatomy) : '') + '.'
    ].join('\n');

    var s3 = '3. COSTUME AND EQUIPMENT — ' + (lore ? W.label : G.label) + '\n' + [
      'Costume: ' + end(W.costume),
      'Colours: ' + end(W.colours),
      'Exposure (bold): ' + end(W.exposure) + ' ' + EXPOSURE_TAIL
    ].join('\n');

    var s4 = '4. SCENE\n' + [
      'World: ' + end(W.scene),
      'Pose: ' + POSE + ', ' + bare(W.held) + ', ' + bare(c.expression) + '.',
      'Light: ' + end(W.light),
      'Composition: her whole figure from the ' + bare(W.top || TOP) +
        ' to both feet inside the frame with clear margins, about four-fifths of the image height' +
        (W.frame ? ', ' + bare(W.frame) : '') +
        '; camera at chest height with natural portrait perspective; her head level, chin neither raised nor tucked.'
    ].join('\n');

    var second = c.second ? 'no second character, ' + c.second + ' or other animal' : 'no second character or animal';
    var avoid = lore ? bare(W.avoid) : bare(G.avoid_body) + ', ' + bare(c.avoid_face);
    var s5 = '5. CONSTRAINTS\n' + 'One figure only — ' + second +
      '. No captions, lettering, logo, watermark or frame border. ' + end(lore ? W.constraint : G.constraint) +
      '\nAvoid: ' + avoid + ', ' + AVOID_TAIL;

    var sections = { head: head, s1: s1, s2: s2, s3: s3, s4: s4, s5: s5 };
    return { text: [head, s1, s2, s3, s4, s5].join('\n\n'), sections: sections, missing: [] };
  }

  function words(t) { return String(t || '').split(/\s+/).filter(Boolean).length; }

  return { STYLE_KEY: STYLE_KEY, WORLDS: WORLDS, FACE: FACE, SKIN: SKIN, FIGURE: FIGURE,
    find: find, missing: missing, build: build, words: words };
});
