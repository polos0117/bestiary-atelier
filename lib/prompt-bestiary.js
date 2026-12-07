/* BEGIN generated world-wardrobe runtime */
(function(r){r.AtelierWorldWardrobePolicy={"version":1,"preserve":"Keep the original silhouette, coverage, specified materials, colours, motifs and equipment unchanged.","label":"Construction and finish","ui":{"label":"세계 의상 변형","original":"기존 설계 그대로","auto":"구성과 마감 고르기","finish":"마감만 고르기","manual":"직접 입력한 의상을 지우면 변형을 고를 수 있어요."},"options":[{"key":"robe_gore","ko":"세로 폭 연결","en":"the existing robe panels joined with long vertical seams","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","game"],"needs":["robe"],"blocks":["panel_fixed"]},{"key":"robe_diagonal","ko":"사선 폭 연결","en":"diagonal seam divisions within the existing robe panels","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","game"],"needs":["robe"],"blocks":["panel_fixed"]},{"key":"cloth_contour","ko":"곡선 패널 구성","en":"curved panel seams following the existing garment shape","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["panel_fixed","seamless"]},{"key":"cloth_vertical","ko":"세로 패널 구성","en":"narrow vertical seam divisions within the existing fabric panels","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["panel_fixed","seamless"]},{"key":"coat_yoke","ko":"곡선 요크 구성","en":"a curved seam-defined yoke within the existing coat","kind":"construction","slot":"panel","worlds":["steampunk","cyberpunk","solarpunk","game"],"needs":["coat"],"blocks":["panel_fixed","backless"]},{"key":"coat_side","ko":"옆판 구성","en":"long side-panel seams in the existing coat","kind":"construction","slot":"panel","worlds":["steampunk","cyberpunk","solarpunk","game"],"needs":["coat"],"blocks":["panel_fixed"]},{"key":"armour_stagger","ko":"엇갈린 장갑 배열","en":"staggered joints between the existing armour plates","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["panel_fixed"]},{"key":"armour_align","ko":"정렬 장갑 배열","en":"aligned joints between the existing armour plates","kind":"construction","slot":"panel","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["panel_fixed"]},{"key":"corset_channels","ko":"코르셋 채널 구성","en":"paired vertical reinforcement channels within the existing corset","kind":"construction","slot":"panel","worlds":["steampunk","fantasy","game"],"needs":["corset"],"blocks":["panel_fixed"]},{"key":"tech_curves","ko":"곡선 기술 패널","en":"curved seam divisions within existing technical fabric panels","kind":"construction","slot":"panel","worlds":["cyberpunk","solarpunk","mecha","game"],"needs":["technical","cloth"],"blocks":["panel_fixed","seamless"]},{"key":"tech_angles","ko":"각진 기술 패널","en":"angular seam divisions within existing technical fabric panels","kind":"construction","slot":"panel","worlds":["cyberpunk","solarpunk","mecha","game"],"needs":["technical","cloth"],"blocks":["panel_fixed","seamless"]},{"key":"knit_sections","ko":"니트 구획 짜임","en":"subtle directional knit sections within the existing garment","kind":"construction","slot":"panel","worlds":["solarpunk","cyberpunk","game"],"needs":["knit"],"blocks":["pattern_fixed"]},{"key":"silk_weave","ko":"비단 직조 결","en":"a more distinct weave in the existing silk","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["silk"],"blocks":["surface_fixed"]},{"key":"cloth_weave","ko":"직물 결","en":"a finer weave in the existing opaque woven fabric","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["woven"],"blocks":["surface_fixed","sheer"]},{"key":"leather_grain","ko":"가죽 결","en":"a finer grain in the existing leather","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["leather"],"blocks":["surface_fixed"]},{"key":"metal_brush","ko":"금속 가공 결","en":"fine directional brushing on existing unpolished metal surfaces","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["metal"],"blocks":["surface_fixed","gloss"]},{"key":"metal_polish","ko":"금속 광택 정돈","en":"an even polish on already polished metal surfaces","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["metal","gloss"],"blocks":[]},{"key":"lacquer_even","ko":"칠 마감 정돈","en":"an even finish on the existing lacquer","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","game"],"needs":["lacquer"],"blocks":[]},{"key":"knit_weave","ko":"기술 니트 짜임","en":"more defined stitches at the original knit gauge","kind":"finish","slot":"surface","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["knit"],"blocks":["pattern_fixed"]},{"key":"seam_finish","ko":"기존 솔기 마감","en":"precisely finished existing garment seams","kind":"finish","slot":"edge","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["cloth"],"blocks":["edge_fixed","seamless"]},{"key":"plate_edge","ko":"기존 장갑 테두리","en":"cleanly finished existing armour plate edges","kind":"finish","slot":"edge","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["armour"],"blocks":["edge_fixed"]},{"key":"hardware_finish","ko":"기존 금속 부품","en":"a cleaner finish on the original fittings","kind":"finish","slot":"hardware","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["hardware"],"blocks":["hardware_fixed"]},{"key":"embroider_thread","ko":"기존 자수 결","en":"finer thread definition within the original embroidery","kind":"finish","slot":"ornament","worlds":["lore","samguk","fantasy","steampunk","cyberpunk","mecha","solarpunk","game"],"needs":["embroidery"],"blocks":[]},{"key":"solar_grid","ko":"태양광 직조 정돈","en":"a more precise weave around the existing solar cells","kind":"finish","slot":"surface","worlds":["solarpunk"],"needs":["solar"],"blocks":[]},{"key":"resin_finish","ko":"바이오 수지 마감","en":"an even surface on existing bio-resin parts","kind":"finish","slot":"surface","worlds":["solarpunk"],"needs":["resin"],"blocks":["surface_fixed"]}]};})(typeof window!=="undefined"?window:globalThis);
/* Optional, versioned world-costume variations. The original prompt stays byte
   identical unless a caller explicitly supplies a selection or snapshot. */
(function(root){
 'use strict';
 var P=root.AtelierWorldWardrobePolicy, copy=function(x){return JSON.parse(JSON.stringify(x));};
 function context(c){return [c.atelier,c.card,c.world,c.variant||1].join('|');}
 function section(text){
  var m=/^3[.)] [^\n]*(?:COSTUME|OUTFIT|WARDROBE|ARMOU?R)[^\n]*\n[\s\S]*?(?=^4[.)] |$(?![\s\S]))/m.exec(text);
  if(m)return {text:m[0].replace(/\s+$/,''),start:m.index};
  if (/^3[.)] /m.test(text)) return null;
  var rows=String(text).split('\n'),take=rows.filter(function(l){return /^(?:COSTUME|Costume|Outfit|SILHOUETTE|Silhouette|MECHA DETAILS|ARMOR|Armour|Armor|FORM —)/.test(l);});
  return take.length?{text:take.join('\n'),start:-1}:null;
 }
 function inspect(text,c){
  var s=section(text);if(!s)return {supported:false,tags:[],occupied:[],base:''};
  var lines=s.text.split('\n'),shape=lines.filter(function(l){return /^Silhouette:/i.test(l);}).join(' ')||s.text;
  var garment=lines.filter(function(l){return !/^(?:[345][.)]|Exposure|Colours|Colors|Signature|Weapon|Held)/i.test(l);}).join(' ').replace(/\bno [^;.,]+/gi,'');
  var tags=[],add=function(k,re,source){if(re.test((source||garment).toLowerCase()))tags.push(k);};
  add('cloth',/\b(?:robe|dress|skirt|coat|shirt|vest|jacket|tunic|cape|fabric|cloth|silk|knit|textile|bodysuit|suit|corset)\b/);
  add('robe',/\b(?:robe|kimono|hanfu|jeogori|tunic)\b/,shape);add('coat',/\b(?:coat|jacket)\b/,shape);
  add('armour',/\b(?:armou?r|plates?|pauldrons?|breastplate|lamellar|greaves)\b/,shape);
  add('corset',/\bcorset\b/,shape);add('technical',/\b(?:technical|tech|photovoltaic|solar|sensor|composite|nanofiber|polymer)\b/);
  add('silk',/\bsilk\b/);add('woven',/\b(?:woven|silk|linen|cotton|canvas|twill|denim)\b/);
  add('knit',/\b(?:knit|knitted|knitwear)\b/);add('leather',/\bleather\b/);add('metal',/\b(?:metal|steel|iron|brass|bronze|copper|titanium)\b/);
  add('gloss',/\b(?:polished|glossy|mirror|shiny)\b/);add('lacquer',/\blacquer\w*\b/);add('sheer',/\b(?:sheer|mesh|transparent|lace|tulle)\b/);
  add('hardware',/\b(?:buckles?|clasps?|rivets?|fittings?|fasteners?)\b/);add('embroidery',/\bembroider\w*\b/);
  add('solar',/\b(?:solar cells|photovoltaic)\b/);add('resin',/\bbio[- ]resin\b/);add('seamless',/\b(?:seamless|laser-cut)\b/);add('backless',/\b(?:backless|open-back)\b/);
  var fixed={panel:/\b(?:diagonal|vertical|horizontal|curved|angular|staggered|aligned|segmented|overlapping|ribbed|quilted)\b[^.;]{0,36}\b(?:panels?|plates?|seams?|scales?|joints?)\b/i,
   surface:/\b(?:brushed|engraved|hammered|embossed|matte|mirror|etched|textured)\b/i,edge:/\b(?:piping|binding|trim|edging|embroidered hem|filigree edges)\b/i,
   hardware:/\b(?:engraved|jeweled|carved|sculpted)\b[^.;]{0,24}\b(?:buckles?|clasps?|fasteners?)\b/i,pattern:/\b(?:pattern|grid|brocade|jacquard|stripes?|printed|embroidery)\b/i};
  var occupied=[];Object.keys(fixed).forEach(function(k){if(fixed[k].test(garment)){tags.push(k+'_fixed');occupied.push(k);}});
  return {supported:true,base:s.text,tags:tags,occupied:occupied,world:c.world};
 }
 function candidates(text,c){
  var a=inspect(text,c);if(!a.supported)return [];
  return P.options.filter(function(o){return o.worlds.indexOf(c.world)>=0&&a.occupied.indexOf(o.slot)<0&&(o.needs||[]).every(function(k){return a.tags.indexOf(k)>=0;})&&!(o.blocks||[]).some(function(k){return a.tags.indexOf(k)>=0;});});
 }
 function hash(s){var n=2166136261;for(var i=0;i<s.length;i++)n=Math.imul(n^s.charCodeAt(i),16777619);return n>>>0;}
 function plan(text,c,choice){
  choice=choice||'original';if(choice==='original')return null;
  var a=inspect(text,c);if(!a.supported)throw new Error('World wardrobe: no costume section');
  var pool=candidates(text,c),picked=[],seed=hash(context(c)+'|'+(c.seed||0));
  var constructions=pool.filter(function(o){return o.kind==='construction';});
  if(choice!=='finish'){
   var row=choice==='auto'?constructions[seed%Math.max(1,constructions.length)]:constructions.filter(function(o){return o.key===choice;})[0];
   if(!row&&choice!=='auto')throw new Error('World wardrobe: incompatible construction '+choice);
   if(row)picked.push(row);
  }
  var finish=pool.filter(function(o){return o.kind==='finish'&&!picked.some(function(x){return x.slot===o.slot;});});
  if(finish.length)picked.push(finish[Math.floor(seed/97)%finish.length]);
  return {version:1,context:context(c),choice:choice,base:a.base,profile:{tags:a.tags,occupied:a.occupied,world:a.world},options:copy(picked),label:P.label,preserve:P.preserve};
 }
 function valid(s,c){return !!(s&&s.version===1&&s.context===context(c)&&typeof s.base==='string'&&typeof s.label==='string'&&typeof s.preserve==='string'&&Array.isArray(s.options)&&s.options.length<=2&&s.options.every(function(o){return o&&typeof o.en==='string'&&typeof o.slot==='string';})&&new Set(s.options.map(function(o){return o.slot;})).size===s.options.length);}
 function render(text,s,c){
  if(!s)return text;if(!valid(s,c))throw new Error('World wardrobe: invalid or different character/world/design snapshot');
  var base=section(text);if(!base)throw new Error('World wardrobe: no costume section');
  var addition=s.options.length?'\n'+s.label+': '+s.options.map(function(o){return o.en;}).join('; ')+'. '+s.preserve:'';
  if(base.start>=0)return text.slice(0,base.start)+s.base+addition+text.slice(base.start+base.text.length);
  // Legacy line formats retain all unrelated lines and insert after the last costume line.
  var original=base.text.split('\n'),saved=s.base.split('\n');
  if(original.length!==saved.length)throw new Error('World wardrobe: legacy format changed');
  var i=0,out=text.split('\n').map(function(l){return original.indexOf(l)>=0?saved[i++]:l;}).join('\n');
  var last=saved[saved.length-1],at=out.lastIndexOf(last)+last.length;return out.slice(0,at)+addition+out.slice(at);
 }
 function resolve(text,c,selection){if(selection==null)return null;if(typeof selection==='string')return plan(text,c,selection);if(typeof selection!=='object')throw new Error('World wardrobe: invalid selection');return selection;}
 root.AtelierWorldWardrobe={policy:P,inspect:inspect,candidates:candidates,plan:plan,render:render,resolve:resolve,valid:valid,context:context};
 if(typeof module==='object'&&module.exports)module.exports=root.AtelierWorldWardrobe;
})(typeof window!=='undefined'?window:globalThis);
/* END generated world-wardrobe runtime */
/* 신수 공방 세계 그림 지시문 조립기.
   설계표(data/bestiary-design.json) 한 신수 × 한 세계 → 다섯 칸 지시문.
   전승(lore)은 몸에 돋는 특징, 나머지 다섯 세계는 세 표지(머리 장식 · 입는 장비나 머리 · 전설의 무기).
   화풍 글은 아래 STYLE_KEY 풀이(2026-12-06 시네마 반실사 + 피부 광택 — 그 전 bestiary_paint_gloss 는 애니 얼굴). 몸매는 lib/look-bestiary.js BODY(신수마다 하나).
   Avoid 끝은 사진 · 과장된 애니 비율 · 진한 입술 막기(2026-12-04 「진한색 입술도 피하는게」).
   얼굴 · 몸 · 머리 모양 · 앞머리 · 실루엣은 lib/look-bestiary.js 낱말에서(같은 날 「실루엣이랑 외형 고르게」 — tools/look-spread.py 가 나눈다).
   세계마다 두 안 — build(D, 신수, 세계, 1) 은 worlds.<세계>.look, 2 는 worlds.<세계>.alt(실루엣 · 머리 · 앞머리, 전승은 옷 · 노출도). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./look-bestiary.js'));
  else root.PromptBestiary = factory(root.LookBestiary);
})(typeof self !== 'undefined' ? self : this, function (L) {
  'use strict';

  /* 화풍 열쇠 — 기본은 bestiary_cine_gloss(2026-12-06 사용자 「4 5 6에 화풍도 붙인 내용 바탕으로 바꿔줘. 키값 새로 등록해서 기본 화풍으로 바꿔주고」 —
     사용자가 붙인 구미호 전승 글의 화풍: 시네마 반실사 판타지 키 아트 + 피부 광택). 옛 bestiary_paint_gloss(손으로 칠한 애니 얼굴)는 올라간 그림의 열쇠로만 남는다 —
     STYLES 는 새 것부터, 도감 · 등록이 둘 다 읽는다 */
  var STYLE_KEY = 'bestiary_cine_gloss';
  var STYLES = ['bestiary_cine_gloss', 'bestiary_paint_gloss'];
  var SKIN = 'Her skin has a glossy sheen — smooth, bright specular highlights on her shoulders, collarbones, chest, arms and thighs, a polished lustrous finish over her skin tone, never wet or oily.';
  var STYLE_HEAD = 'Cinematic semi-realistic fantasy key art, a premium hand-painted illustration with dimensional light and believable, gently idealized adult proportions.';
  function faceStyle(people) { return 'A refined ' + (people ? bare(people) + ' ' : '') + "adult woman's face interpreted naturally from the Face design below: softly modeled features, nuanced eyes, elegant natural nose and lips, no exaggerated anime proportions."; }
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
  function personOf(c, world) { return ((c.worlds || {})[world] || {}).person || {}; }
  function hairOf(c, world) { var h = personOf(c, world).hair || {}; return String(c.hair_feature || '').replace('{main}', bare(h.main)).replace('{accent}', bare(h.accent)); }
  function missing(c, world, variant) {
    var out = [];
    if (!c) return ['creature'];
    ['intro', 'hair_feature', 'personality', 'expression'].forEach(function (k) { if (!c[k]) out.push(k); });
    if (!(c.look && L.AGE[c.look.age])) out.push('look.age');
    var W = c.worlds && c.worlds[world];
    if (!W) { out.push('worlds.' + world); return out; }
    var Pn = W.person || {};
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
    return out;
  }

  function faceLine(c, world) {
    var F = L.FACE, k = personOf(c, world);
    return F.face_shape[k.face_shape].en + '; ' + L.fill(F.eyes[k.eyes].en, bare(k.eye_color)) +
      ', fully open with the iris clearly visible; ' + F.brows[k.brows].en + ', ' + F.nose[k.nose].en + ', ' +
      L.fill(F.lips[k.lips].en, bare(k.lip)) + (k.mark ? '; ' + bare(k.mark) : '') + '; ' + bare(k.skin) + '.';
  }

  function buildBase(D, key, world, variant) {
    if (WORLDS.indexOf(world) < 0) throw new Error('없는 세계: ' + world);
    variant = variant === 2 ? 2 : 1;
    var c = find(D, key);
    var miss = missing(c, world, variant);
    if (miss.length) return { text: '', sections: null, missing: miss };
    var W = c.worlds[world], G = D.worlds[world] || {}, lore = world === 'lore';
    var X = variant === 2 ? W.alt : W.look, S = L.SIL[world][X.sil];
    var Pn = personOf(c, world);
    var note = W.hair_note || G.hair_note;

    var head = 'A full-body character image, vertical 2:3 (1024×1536): the ' + bare(c.intro) +
      ', reimagined as an adult woman — ' + bare(W.role) + '.';

    var s1 = '1. STYLE\n' + [STYLE_HEAD, faceStyle(c.people), SKIN, STYLE_BODY, STYLE_LIGHT, STYLE_ALONE,
      'Each material catches the light in its own way: ' + bare(W.materials || G.materials) + '.'].join(' ');

    var sign = lore
      ? bare(W.traits_label) + ', part of her own body: ' + end(W.traits)
      : 'Creature motif, worn rather than grown: ' + bare(W.head) + '; ' + bare(W.worn) +
        '. Her weapon carries the third sign: ' + bare(W.weapon) + '. ' + HUMAN;
    var s2 = '2. CHARACTER\n' + [
      'Age: ' + end(L.AGE[c.look.age].en),
      'Face: ' + faceLine(c, world),
      W.makeup ? 'Makeup: ' + end(W.makeup) : '',
      'Body and hair: ' + L.BODY[Pn.body].en + L.BODY_TAIL + ', ' + bare(Pn.build) + '; ' + bare(hairOf(c, world)) + ', ' +
        L.HAIR[X.hair].en + ', ' + L.BANGS[X.bangs].en + (note ? ', ' + bare(note) : '') + (W.hair_care ? ', ' + bare(W.hair_care) : '') + '.',
      W.skin_mark ? 'Skin marks: ' + bare(W.skin_mark) + SKIN_MARK_TAIL : '',
      sign,
      'Personality: ' + end(c.personality),
      'Anatomy: ' + ANATOMY + (lore && W.anatomy ? '; ' + bare(W.anatomy) : '') + '.'
    ].filter(Boolean).join('\n');

    var s3 = '3. COSTUME AND EQUIPMENT — ' + (lore ? W.label : G.label) + '\n' + [
      'Silhouette: ' + end(S.en),
      (lore ? 'Costume: ' + end(variant === 2 ? X.costume : W.costume) : 'Details: ' + end(W.costume)),
      'Colours: ' + end(W.colours),
      'Exposure (bold): ' + end(lore ? (variant === 2 ? X.exposure : W.exposure) : S.exposure) + ' ' + EXPOSURE_TAIL
    ].join('\n');

    var s4 = '4. SCENE\n' + [
      'World: ' + end(W.scene),
      W.aura ? 'Power: ' + end(W.aura) : '',
      'Pose: ' + POSE + ', ' + bare(W.held) + ', ' + bare(c.expression) + '.',
      'Light: ' + end(W.light),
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


  var Wardrobe = (typeof window !== 'undefined' ? window : globalThis).AtelierWorldWardrobe;
  function wardrobeContext(key, world, variant) { return { atelier: 'bestiary', card: key, world: world, variant: variant || 1 }; }
  function planWorldWardrobe(D, key, world, variant, choice) { return Wardrobe.plan(buildBase(D,key,world,variant).text, wardrobeContext(key,world,variant), choice); }
  function worldWardrobeOptions(D,key,world,variant) { return Wardrobe.candidates(buildBase(D,key,world,variant).text, wardrobeContext(key,world,variant)); }
  function build(D, key, world, variant, opts) {
    var out = buildBase(D,key,world,variant); if (!opts || !opts.wardrobe || out.missing.length) return out;
    var ctx = wardrobeContext(key,world,variant), snap = Wardrobe.resolve(out.text,ctx,opts.wardrobe);
    out.text = Wardrobe.render(out.text,snap,ctx); out.worldWardrobe = snap;
    out.sections.s3 = Wardrobe.inspect(out.text,ctx).base;
    return out;
  }
  function words(t) { return String(t || '').split(/\s+/).filter(Boolean).length; }

  /* STYLE_CASUAL · SKIN · AVOID_TAIL — 일상컷 조립기(lib/prompt-casual-bestiary.js)가 같은 화풍 글을 쓴다(2026-12-05) */
  return { STYLE_KEY: STYLE_KEY, STYLES: STYLES, WORLDS: WORLDS, SKIN: SKIN, LOOK: L, STYLE_HEAD: STYLE_HEAD, STYLE_CASUAL: STYLE_CASUAL, AVOID_TAIL: AVOID_TAIL, faceStyle: faceStyle, personOf: personOf, hairOf: hairOf,
    find: find, missing: missing, build: build, planWorldWardrobe: planWorldWardrobe, worldWardrobeOptions: worldWardrobeOptions, words: words };
});
