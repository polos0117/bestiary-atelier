/* 신수 공방 외형 · 실루엣 낱말 — 한 곳(2026-12-04 사용자 「실루엣이랑 외형 고르게 먼저 만들어줘」).
   얼굴 다섯 칸 · 몸 · 머리 모양 · 앞머리는 신수마다, 실루엣은 세계마다 1안 · 2안으로 나눠 준다(tools/look-spread.py).
   한 신수는 여섯 세계 모두 같은 얼굴 · 몸 · 머리색이다(AGENTS 규칙 1) — 세계마다 바뀌는 것은 실루엣 · 머리 모양 · 앞머리 · 옷.
   실사로 끄는 말(angular · sculpted · high-bridged · toned …)은 넣지 않는다 — 설계표 검사기와 같은 금지.
   {c} 자리에 신수의 눈 색 · 입술 색이 들어간다. tags 는 나누기 도구가 신수 결(MOOD)과 맞춰 보는 말. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LookBestiary = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FACE = {
    face_shape: {
      oval: { ko: '달걀형', en: 'a smooth oval face with a gently tapered chin' },
      heart: { ko: '하트형', en: 'a heart-shaped face, softly wide at the brow and tapering to a small pointed chin' },
      round: { ko: '둥근형', en: 'a round, soft face with full cheeks and a small rounded chin' },
      long: { ko: '긴 달걀형', en: 'a gently long oval face with a slender jaw' },
      v_line: { ko: '브이라인', en: 'a slim V-line face with a neat pointed chin' },
      soft_square: { ko: '부드러운 각', en: 'a softly squared face with a gentle, rounded jawline' },
      diamond: { ko: '마름모형', en: 'a diamond-shaped face with gently lifted cheekbones and a narrow chin' },
      petite: { ko: '작은 얼굴', en: 'a small, delicate face with a short, softly rounded chin' }
    },
    eyes: {
      almond: { ko: '아몬드 눈', en: 'long almond-shaped {c} eyes' },
      round_large: { ko: '크고 둥근 눈', en: 'large, round {c} eyes' },
      upturned: { ko: '살짝 올라간 눈', en: '{c} eyes whose outer corners lift gently upward' },
      droopy: { ko: '처진 눈', en: 'soft, gently downturned {c} eyes' },
      fox: { ko: '여우 눈', en: 'long {c} fox eyes slanting upward at the outer corners' },
      phoenix: { ko: '봉황 눈', en: 'long {c} phoenix eyes with sharply lifted outer corners' },
      doe: { ko: '사슴 눈', en: 'large {c} doe eyes with a soft lower lid' },
      cat: { ko: '고양이 눈', en: '{c} cat eyes with a clear upward flick at the outer corners' },
      monolid: { ko: '홑꺼풀 긴 눈', en: 'long {c} monolid eyes with no visible eyelid crease' },
      double_lid: { ko: '또렷한 쌍꺼풀', en: 'bright {c} eyes with a clear double-eyelid crease' },
      wide_set: { ko: '넓게 놓인 큰 눈', en: 'large, wide-set {c} eyes' },
      peach_blossom: { ko: '복사꽃 눈', en: 'soft {c} peach-blossom eyes with a curved lower lid' }   /* 2026-12-23 신수 아흔 — 한 세계 얼굴 180칸이 서로 셋 이상 달라야 해서 남은 조합이 세계마다 열 안팎뿐이었다. 화풍공방 core 낱말에서 눈 하나 · 눈썹 둘 · 코 둘 · 입술 하나 */
    },
    brows: {
      straight_thin: { ko: '가는 일자 눈썹', en: 'thin, straight brows' },
      soft_arch: { ko: '부드러운 아치', en: 'softly arched brows' },
      high_arch: { ko: '높은 아치', en: 'gracefully high-arched brows' },
      straight_thick: { ko: '굵은 일자 눈썹', en: 'thick, straight brows' },
      feathered: { ko: '깃털 눈썹', en: 'soft, feathered brows' },
      lifted: { ko: '올라간 눈썹', en: 'brows that lift at the outer ends' },
      faint: { ko: '옅은 눈썹', en: 'faint, pale brows' },
      soft_round: { ko: '둥근 눈썹', en: 'soft, rounded brows' },
      straight_short: { ko: '짧은 일자 눈썹', en: 'short, straight brows' }
    },
    nose: {
      button: { ko: '동그란 코', en: 'a small button nose with a rounded tip' },
      petite_straight: { ko: '작고 곧은 코', en: 'a small, straight nose' },
      upturned: { ko: '들린 코', en: 'a small nose with an upturned tip' },
      slim: { ko: '가늘고 단정한 코', en: 'a slim, refined nose' },
      snub: { ko: '짧은 코', en: 'a short snub nose' },
      pointed: { ko: '끝이 뾰족한 코', en: 'a small nose with a delicately pointed tip' },
      straight_narrow: { ko: '곧고 좁은 코', en: 'a straight, narrow nose' },
      soft_tip: { ko: '끝이 부드러운 코', en: 'a gently sloped nose with a soft, natural tip' }
    },
    lips: {
      soft_full: { ko: '도톰한 입술', en: 'softly full {c} lips' },
      small_bow: { ko: '작은 활 입술', en: 'small, bow-shaped {c} lips' },
      heart: { ko: '하트 입술', en: 'plush, heart-shaped {c} lips' },
      thin_bow: { ko: '얇은 큐피드 입술', en: 'thin {c} lips with a defined cupid\'s bow' },
      wide_smile: { ko: '넓은 입', en: 'a generous mouth whose corners lift easily, lips of {c}' },
      cat_mouth: { ko: '고양이 입', en: 'a cat-like mouth with upturned corners, lips of {c}' },
      soft_medium: { ko: '보통 입술', en: 'soft, medium {c} lips' },
      m_lip: { ko: '엠자 입술', en: '{c} lips with a softly M-shaped upper lip' }
    }
  };
  /* 나이 — 삼국 · 원소 · 도시와 같은 열쇠 · 같은 글(style-atelier core v15 FACE_DESIGN.age, 「AGE: 」 뗀 것). 설계표 look.age 에 열쇠(2026-12-06 사용자 「공방마다 나이저장방식도 통일해줘」) */
  var AGE = {
    nineteen: { ko: '열아홉(성인)', en: "nineteen years old adult — a fresh, youthful adult face; no facial lines." },
    baby_faced: { ko: '동안', en: "a baby-faced adult woman in her twenties — a fresh, youthful face that looks younger than her years, softly rounded cheeks and bright eyes; clearly a grown woman; no facial lines." },
    early_20s: { ko: '20대 초반', en: "early twenties — an adult face; no facial lines." }   /* 삼국 · 도시처럼 「about twenty」 대신(성인 말이 글에) */,
    mid_20s: { ko: '20대 중반', en: "mid-twenties — a young-adult face; no facial lines." },
    late_20s: { ko: '20대 후반', en: "late twenties — a clear adult face; no wrinkles, folds or under-eye bags." },
    early_30s: { ko: '30대 초반', en: "early thirties — a poised, graceful face; at most faint lines, no deep folds or under-eye bags." },
    late_30s: { ko: '30대 후반', en: "late thirties — a glamorous, alluring mature beauty in her prime: confident, sensual poise, a knowing gaze and a ripe, womanly figure; smooth, radiant skin with at most the faintest lines at the eye corners; never old, tired, gaunt or matronly." }
  };
  var FACE_FIELDS = ['face_shape', 'eyes', 'brows', 'nose', 'lips'];

  /* 몸 — 모두 곡선 갈래(사용자가 고른 몸매 결). 끝말(BODY_TAIL)이 모두에 붙는다 */
  var BODY = {
    hourglass: { ko: '모래시계', en: 'an hourglass figure with a subtly full bust, a slim waist and very wide, curvy rounded hips that flow smoothly into softly full thighs' },
    tall_curvy: { ko: '키 큰 곡선', en: 'a tall, long-legged figure with a full bust, a narrow waist and rounded hips' },
    petite_curvy: { ko: '작고 볼륨', en: 'a petite, compact figure, curvaceous on a small frame — a full bust and rounded hips' },
    pear: { ko: '배 모양', en: 'a pear-shaped figure — slimmer shoulders, a modest bust, a narrow waist, full rounded hips and softly full thighs' },
    willowy: { ko: '버들 곡선', en: 'a willowy, long-limbed figure with soft curves — a gentle bust, a slender waist and softly rounded hips' },
    voluptuous: { ko: '풍만', en: 'a voluptuous figure, generously curved at the bust, hips and thighs' },
    busty_slender: { ko: '가는 팔다리 · 풍만한 가슴', en: 'a slender-limbed figure with a full bust, a narrow waist and rounded hips' },
    soft_plush: { ko: '말랑한 곡선', en: 'a softly plush, curvy figure — a full bust, wide soft hips and full thighs' },
    long_legged: { ko: '긴 다리', en: 'a compact torso over very long legs, with a full bust and rounded hips' },
    wasp_waist: { ko: '개미허리', en: 'a wasp-waisted figure — a full bust, a very narrow waist and dramatically wide, rounded hips' },
    statuesque: { ko: '조각상 같은 장신', en: 'a statuesque, tall figure with a long neck, gracefully broad shoulders and full curves' }
  };
  var BODY_TAIL = ', the line from hip to knee tapering gradually with no sudden narrowing, and slender lower legs — never thick or heavy, with a soft, smooth stomach and slender, softly rounded arms';

  /* 머리 모양 — 머리색은 신수 칸(hair)이 정한다. len: long(긴 머리만) · short · any. lore: false 는 전승(옛 땅 · 옛 시대)에 주지 않는 요즘 머리 */
  var HAIR = {
    long_loose: { ko: '길게 풀어 내림', len: 'long', en: 'worn long and loose down her back' },
    high_pony: { ko: '높은 포니테일', len: 'long', en: 'tied in a high, swinging ponytail at the crown' },
    low_pony: { ko: '낮은 포니테일', len: 'long', en: 'tied in a low ponytail at the nape' },
    side_braid: { ko: '옆 땋은 머리', len: 'long', en: 'gathered into one thick braid over her shoulder' },
    back_braid: { ko: '뒤로 땋은 머리', len: 'long', en: 'woven into a single long braid down her back' },
    twin_tails: { ko: '양갈래', len: 'long', lore: false, en: 'tied in two long tails high on her head' },
    half_up: { ko: '반묶음', len: 'long', en: 'worn half-up, half-down, the top section tied back' },
    hime: { ko: '히메컷', len: 'long', en: 'cut long with blunt cheek-length sidelocks and a straight hem' },
    side_swept: { ko: '한쪽으로 넘김', len: 'long', en: 'swept over one shoulder from a deep side part' },
    updo: { ko: '올림머리', len: 'any', en: 'pinned into an elegant updo, a few strands falling at her neck' },
    chignon: { ko: '낮은 쪽머리', len: 'any', en: 'gathered into a low chignon at the nape' },
    double_buns: { ko: '양쪽 번', len: 'any', en: 'twisted into two buns high on her head' },
    bob: { ko: '단발', len: 'short', en: 'cut into a chin-length bob' },
    lob: { ko: '어깨 단발', len: 'short', lore: false, en: 'cut to a shoulder-length lob' },
    wolf_cut: { ko: '울프컷', len: 'short', lore: false, en: 'cut in a shaggy, layered wolf cut to the shoulders' },
    pixie: { ko: '픽시컷', len: 'short', lore: false, en: 'cut into a short, tousled pixie cut' }
  };
  var BANGS = {
    blunt: { ko: '일자 앞머리', en: 'with blunt straight bangs' },
    wispy: { ko: '시스루 앞머리', en: 'with light, wispy bangs' },
    side: { ko: '옆으로 넘긴 앞머리', en: 'with long side-swept bangs' },
    curtain: { ko: '커튼 앞머리', en: 'with parted curtain bangs' },
    centre: { ko: '가운데 가르마', en: 'parted in the centre with no bangs' },
    back: { ko: '넘긴 이마', en: 'swept back off her forehead' }
  };

  /* 실루엣 — 세계마다. en 은 옷의 꼴, exposure 는 그 꼴의 노출(과감). 전승은 문화가 옷을 정해서 꼴만 두고 노출은 신수 칸이 쓴다 */
  var SIL = {
    lore: {
      long_wrap: { ko: '높이 감싼 긴 치마', tags: ['elegant', 'flowing'], en: 'a long skirt wrapped high on the body, full to the ankles, under a short upper garment' },
      draped: { ko: '핀 고정 드레이프', tags: ['flowing', 'sea', 'regal'], en: 'a softly draped dress pinned at the shoulders, falling in long folds' },
      layered_robe: { ko: '겹옷 · 긴 소매', tags: ['regal', 'flowing', 'noble'], en: 'layered robes and an open outer coat with long, wide trailing sleeves' },
      fitted_gown: { ko: '몸판 드레스', tags: ['noble', 'elegant', 'dark'], en: 'a fitted bodice over a long, flaring skirt' },
      short_tunic: { ko: '짧은 튜닉', tags: ['agile', 'warrior'], en: 'a short belted tunic or jacket over bare legs and wrapped legs or sandals' },
      two_piece: { ko: '허리 드러낸 투피스', tags: ['bold', 'playful', 'sea'], en: 'a short fitted top and a long low-slung skirt, a band of bare waist between' },
      column: { ko: '기둥 드레스', tags: ['regal', 'bold'], en: 'a slim, straight column dress falling from a broad collar' },
      hunter: { ko: '사냥꾼 차림', tags: ['agile', 'fierce', 'cold'], en: 'a short fitted coat or vest over a short skirt and tall boots — practical and close to the body' },
      cape_gown: { ko: '망토 드레스', tags: ['dark', 'noble', 'cold'], en: 'a long gown under a heavy shoulder cape' },
      sash_robe: { ko: '띠 두른 겉옷', tags: ['warrior', 'elegant'], en: 'a wrapped robe cinched by a wide sash, the skirt split for walking' },
      high_waist: { ko: '가슴 위 높은 허리 치마', tags: ['flowing', 'regal', 'elegant'], en: 'a long, full skirt tied high just above the bust, falling straight to the floor under a short open jacket' },
      pleated_divided: { ko: '짧은 주름 하의', tags: ['agile', 'warrior'], en: 'a short wide-sleeved jacket over a short pleated divided skirt above the knee, the legs wrapped below' },
      sideless_surcoat: { ko: '옆 트인 덧옷', tags: ['noble', 'elegant'], en: 'a long underdress beneath a sleeveless overgown cut deeply open at both sides' },
      pleated_wrap: { ko: '주름 감싼 옷', tags: ['regal', 'flowing', 'sea'], en: 'a robe of fine narrow pleats wrapped around the body and knotted beneath the bust, falling straight to the ankles' },
      kaftan: { ko: '앞트임 긴 겉옷', tags: ['regal', 'noble', 'cold'], en: 'a long open-fronted coat-dress closed only at the waist, over slim trousers or a long underskirt' },
      tunic_trousers: { ko: '트임 긴 상의 · 바지', tags: ['agile', 'elegant', 'trick'], en: 'a long close-fitting tunic slit high at both sides over loose trousers gathered at the ankle' },
      fur_parka: { ko: '모피 겉옷', tags: ['cold', 'fierce'], en: 'a hooded fur-edged outer robe to mid-thigh over fitted leggings and tall soft boots' },
      tiered_skirts: { ko: '겹 주름치마', tags: ['playful', 'elegant'], en: 'a laced fitted bodice over many tiered layers of full skirt to mid-calf, a shawl over the shoulders' },
      period_armour: { ko: '옛 갑옷', tags: ['warrior', 'fierce', 'noble'], en: 'period armour — a scale or lamellar cuirass over a knee-length robe or skirt, armoured shoulders and greaves' },
      veil_mantle: { ko: '머리부터 두른 긴 천', tags: ['dark', 'noble', 'trick'], en: 'a long veil-mantle covering the head and shoulders and falling to the knees over a long fitted underdress' },
      work_apron: { ko: '앞치마 작업복', tags: ['agile', 'playful'], en: 'a short wrap jacket with rolled sleeves over a full knee-length skirt, a long work apron tied over it and wrapped leggings below' },   /* 2026-12-11 새 신수 열(불가사리 등) — 전승 꼴이 스물 칸에 꽉 차서 하나 더 */
      long_vest: { ko: '긴 민소매 겉옷', tags: ['elegant', 'noble'], en: 'a long sleeveless over-vest open down the front and falling to the knees, over a fitted top and an ankle-length skirt' },
      hooded_cape: { ko: '두건 어깨 망토', tags: ['cold', 'sea', 'dark'], en: 'a hooded cape falling to the elbows over a fitted knee-length dress, soft boots or bare feet below' },
      halter_gown: { ko: '목끈 드레스', tags: ['flowing', 'sea', 'bold'], en: 'a halter-necked bodice tied behind the neck, leaving the shoulders and back bare, over a long gathered skirt' },
      vest_trousers: { ko: '짧은 조끼 · 넓은 바지', tags: ['agile', 'playful', 'trick'], en: 'a short open vest or cropped jacket over a wrapped breast-band, with wide trousers gathered at the waist and ankle' },
      diagonal_mantle: { ko: '사선 겉천', tags: ['regal', 'flowing', 'noble'], en: 'a long mantle wrapped diagonally around the body and thrown over one shoulder, over a sleeveless ankle-length underdress' },
      trailing_train: { ko: '끌리는 긴 옷자락', tags: ['regal', 'noble', 'elegant'], en: 'a long fitted outer robe or gown whose skirt sweeps back into a long train pooling on the floor behind her' },
      hitched_robe: { ko: '걷어 올린 여행 옷', tags: ['agile', 'cold'], en: 'a long robe hitched up to mid-calf with a cord at the waist for walking, layered hems showing, over bare lower legs and sandals' },
      cuirass_strips: { ko: '흉갑 · 끈 치마', tags: ['warrior', 'fierce', 'agile'], en: 'a moulded cuirass to the waist over a short skirt of hanging strips, greaves and a short cloak pinned at one shoulder' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      sari_drape: { ko: '주름 감아 어깨로 넘긴 긴 천', tags: ['flowing', 'elegant', 'regal'], en: 'a very long cloth wrapped around the waist into a long skirt with deep front pleats, its end drawn up across the body and over one shoulder, above a short fitted blouse' },
      spiral_shawl: { ko: '나선으로 감은 술 천', tags: ['regal', 'noble', 'dark'], en: 'a long fringed shawl wound spirally around the body from the ankles up to one shoulder, its fringed edges tracing diagonal lines' },
      boubou: { ko: '통으로 떨어지는 넓은 옷', tags: ['regal', 'flowing', 'noble'], en: 'a very wide, flowing robe falling straight from the shoulders to the ankles, its sides open from the shoulder to the hip' },
      poncho_skirt: { ko: '어깨 비옷 · 곧은 긴 치마', tags: ['cold', 'trick', 'agile'], en: 'a broad square cape of fibre or cloth over the shoulders, falling to the waist, above a long straight skirt' },
      belted_plaid: { ko: '허리에 띠 두른 큰 모직 천', tags: ['cold', 'warrior', 'agile'], en: 'a great length of woollen cloth belted at the waist into a long pleated skirt, its upper part drawn up over the shoulders as a shawl and pinned at the breast' },
      slashed_sleeves: { ko: '트임 부푼 소매 · 긴 치마', tags: ['noble', 'bold', 'elegant'], en: 'a fitted bodice with big puffed sleeves slashed to show the lining beneath, over a full ankle-length skirt' },
      peplos: { ko: '겹접어 허리 맨 모직 드레스', tags: ['noble', 'flowing', 'warrior'], en: 'a folded-over woollen dress belted at the waist, its overfold hanging to the hips, the side left open from the hip down' },
      smock_dress: { ko: '헐렁한 작업 겉옷', tags: ['agile', 'playful'], en: 'a loose gathered smock to the knee tied with a cord at the waist, sleeves rolled, over bare legs and simple shoes' },
      open_coat_shorts: { ko: '짧은 겉옷 · 가슴띠 · 짧은 하의', tags: ['agile', 'playful', 'trick'], en: 'a short open-fronted work coat worn loose over a wrapped breast-band and brief shorts, a sash low at the hips, bare legs and sandals' },   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 · 2026-12-16 신수 예순 — open_coat_shorts(동아시아 일옷: 한텐 · 핫피에 짧은 하의) */
      /* 2026-12-16 동아시아 전승 꼴 여덟(사용자 「동아시아 전승 실루엣이 많이 모잘라?」 → 「응 늘려줘」) — 동쪽 신수가 전승 120칸 가운데 56칸인데 맞는 꼴이 다 차서
         사리 · 통옷 · 나선 숄 꼴을 빌려 쓰고 있었다. 46 갈래라 상한은 세 번 */
      jacket_full_skirt: { ko: '짧은 저고리 · 풍성한 긴 치마', tags: ['elegant', 'flowing', 'playful'], en: 'a very short cross-collared jacket tied at the chest above a full skirt tied high at the waist and falling to the ankles' },
      jacket_trousers: { ko: '짧은 저고리 · 통 넓은 바지', tags: ['agile', 'warrior', 'bold'], en: 'a short wrap jacket or open vest over wide trousers tied low at the waist and bound at the ankles with cords' },
      great_sleeve_robe: { ko: '큰 소매 겉옷', tags: ['regal', 'noble', 'flowing'], en: 'a wide outer robe with very broad hanging sleeves, worn open or loosely tied over a wrapped under-dress and falling to the ankles' },
      wound_robe: { ko: '감아 여민 긴 옷', tags: ['elegant', 'regal', 'flowing'], en: 'a long robe whose curved front panel winds spirally around the body, cinched by a sash, with wide sleeves and a flaring hem' },
      belted_po: { ko: '띠 두른 긴 포 · 속치마', tags: ['regal', 'noble', 'cold'], en: 'a long cross-collared robe with banded edges, closed at the waist by a belt or sash and parted below it over a long underskirt' },
      kosode_obi: { ko: '여며 입은 옷 · 넓은 허리띠', tags: ['elegant', 'agile', 'trick'], en: 'a wrapped straight-cut robe to the knee or ankle, held by a wide sash tied at the back, its sleeves tied back or pushed up' },
      off_sleeve_robe: { ko: '한쪽 소매 벗은 긴 겉옷', tags: ['bold', 'noble', 'cold'], en: 'a long, heavy wrap robe cinched with a wide sash so it blouses at the waist, one sleeve slipped off and hanging at the back' },
      padded_coat: { ko: '솜 누비 겉옷', tags: ['cold', 'agile', 'fierce'], en: 'a padded, quilted wrap coat to mid-thigh tied with a sash, over fitted leggings and tall padded boots' },
      /* 2026-12-21 신수 여든 — 동쪽 짧은 일옷 · 춤옷 꼴이 다 차 pleated_divided 가 다섯 번이 됐다(사용자 「새 꼴 더해줘」). 47 갈래, 상한은 그대로 네 번 */
      jacket_wrap_skirt: { ko: '짧은 저고리 · 짧은 두름치마', tags: ['agile', 'playful', 'trick'], en: 'a short wide-sleeved jacket worn open over a wrapped breast-band, with a short wrap skirt tied at one hip above the knee, the shins bound with cords' },
      /* 2026-12-23 신수 아흔 — 전승 180칸, 동쪽 꼴이 거의 다 네 번씩 차 여덟을 더했다. 55 갈래, 상한은 그대로 네 번 */
      belted_tunic_pleats: { ko: '엉덩이 덮는 띠 저고리 · 긴 주름치마', tags: ['noble', 'agile', 'warrior'], en: 'a hip-length crossed jacket with contrasting banded edges, belted low at the hips, over a long finely pleated skirt' },
      round_collar_robe: { ko: '둥근 깃 띠 두른 긴 포', tags: ['noble', 'agile', 'trick'], en: 'a slim round-collared robe to the shins, belted at the hips and slit high at both sides over trousers tucked into soft boots' },
      fur_vest_skirt: { ko: '털 댄 배자 · 긴 치마', tags: ['cold', 'playful', 'elegant'], en: 'a short sleeveless fur-edged vest left open over a very short jacket, above a full skirt gathered high and hitched up at one side' },
      long_open_coat: { ko: '앞 트인 좁고 긴 겉옷 · 주름치마', tags: ['elegant', 'flowing', 'trick'], en: 'a narrow, straight open coat to the knee with long side slits and slim sleeves, worn over a strapless chest wrap and a pleated ankle-length skirt' },
      cloud_collar_skirt: { ko: '구름 어깨 장식 · 앞자락 주름치마', tags: ['regal', 'noble', 'bold'], en: 'a scalloped cloud-shaped shoulder collar over a cropped fitted jacket, above a long skirt with a flat front panel and pleated sides' },
      dudou_gauze: { ko: '마름모 가슴 앞치마 · 얇은 겉옷', tags: ['bold', 'flowing', 'playful'], en: 'a diamond-shaped halter chest-apron tied at the neck and bare back, low loose silk trousers and a sheer open robe hanging from the elbows' },
      karaori_hakama: { ko: '두꺼운 무늬 겉옷 · 끌리는 바지치마', tags: ['regal', 'fierce', 'dark'], en: 'a stiff brocade outer robe folded open wide at the neck and shoulders over very long, full divided trousers whose hems trail on the floor' },
      waist_tied_robe: { ko: '벗어 허리에 두른 겉옷', tags: ['dark', 'flowing', 'elegant'], en: 'a slim wrapped under-robe with a second, wider robe slipped off the shoulders and tied around the waist, its body and sleeves hanging like a great open overskirt behind her' }
    },
    fantasy: {
      full_plate: { ko: '판금 기사형', tags: ['warrior', 'noble'], en: 'full plate armour with big rounded pauldrons, a sculpted breastplate, armoured tassets, greaves and a short heraldic tabard — a solid knight\'s silhouette', exposure: 'the plate opened by design at a deep neckline window with natural cleavage and at bare upper thighs between the tassets and the greaves' },
      battle_mage: { ko: '전투 마법사형', tags: ['elegant', 'trick'], en: 'a light breastplate and bracers over robe panels split from the waist — half armour, half robe', exposure: 'a deep plunging neckline with natural cleavage, bare shoulders, the robe panels split high to the hip on both sides, showing her legs as she stands' },
      sorceress_gown: { ko: '마녀 드레스형', tags: ['dark', 'elegant', 'regal'], en: 'a long, close-fitting sorceress gown with a high standing collar, long flared sleeves and a trailing hem', exposure: 'a deep V neckline to the waist with natural cleavage, an open back, a high slit to the hip' },
      ranger: { ko: '레인저형', tags: ['agile', 'cold'], en: 'a short fitted leather jerkin with a hooded half-cape, a belt of pouches and tall boots — light and agile', exposure: 'the jerkin laced low into a deep neckline with natural cleavage, a bare midriff, short leather shorts over bare upper thighs above the boots' },
      valkyrie: { ko: '전장 처녀형', tags: ['warrior', 'bold'], en: 'a short armoured corselet with sculpted shoulder guards, a pleated metal-strip skirt, greaves and a long cloak', exposure: 'the corselet cut into a deep neckline with natural cleavage, bare shoulders, the strip skirt short over bare thighs' },
      priestess: { ko: '성녀형', tags: ['noble', 'flowing', 'sea'], en: 'flowing layered temple robes with a jewelled stole and a tall collar piece — long vertical lines', exposure: 'the robes parted into a deep neckline with natural cleavage, bare shoulders and arms, the layers slit high at one side to the hip' },
      duelist: { ko: '결투가형', tags: ['agile', 'trick', 'fierce'], en: 'a fitted, high-collared duelist\'s coat cut away at the front into long tails, a corset and tall boots', exposure: 'the coat open over a corset cut into a deep neckline with natural cleavage, the front cut away to show bare thighs above the boots' },
      blade_dancer: { ko: '검무사형', tags: ['playful', 'bold', 'sea'], en: 'a two-piece blade-dancer\'s outfit — a jewelled bra top, a low-slung skirt of long cloth panels, armlets and sashes', exposure: 'the jewelled top showing natural cleavage and a fully bare midriff, the long panels parting to show her legs to the hip' },
      queen_armour: { ko: '여왕 갑주형', tags: ['regal', 'dark', 'bold'], en: 'an ornate queen\'s armour-gown — a sculpted gilded bodice, a high collar, an armoured overskirt open over a long train', exposure: 'the bodice cut into a deep sweetheart neckline with natural cleavage and bare shoulders, the overskirt open at the front over bare legs' },
      mail_dress: { ko: '사슬 경장형', tags: ['warrior', 'cold'], en: 'a fine chainmail dress under a short open tabard, small paired pauldrons and armoured gloves', exposure: 'the mail dress cut into a deep neckline with natural cleavage, sleeveless, the short hem high over bare thighs' },
      huntress: { ko: '수렵 모피형', tags: ['fierce', 'cold', 'agile'], en: 'a fur-trimmed huntress outfit — a short leather corset, a fur mantle on the shoulders, a hip wrap and wrapped boots', exposure: 'the corset cut low with natural cleavage, a bare midriff, the hip wrap open at the sides over bare thighs' },
      archmage: { ko: '대마도사형', tags: ['regal', 'trick', 'flowing'], en: 'a voluminous archmage\'s coat-robe with wide sleeves and an upturned collar, worn open over a short fitted dress', exposure: 'the fitted dress cut into a deep neckline with natural cleavage, the coat-robe open at the front, the dress short over bare thighs' },
      kimono_armour: { ko: '기모노 경갑형', tags: ['warrior', 'elegant'], en: 'a short kimono-cut robe wrapped and belted over light lacquered plates at the shoulders and thighs, wide trailing sleeves', exposure: 'the robe wrapped low into a deep neckline with natural cleavage, slipping off one shoulder, the short hem over bare thighs between the thigh plates' },
      druid: { ko: '드루이드 겹천형', tags: ['flowing', 'trick', 'cold'], en: 'an asymmetric wrap of layered cloth panels in uneven lengths, one long trailing mantle over one shoulder, wrapped forearms and bare feet', exposure: 'the wrap crossed into a deep neckline with natural cleavage, one shoulder bare, the panels parting to show her legs to the hip' },
      gladiator: { ko: '검투사형', tags: ['warrior', 'bold', 'fierce'], en: 'a single-shoulder armour piece and a leather harness over a short skirt of hanging leather strips, sandals laced to the knee', exposure: 'a strapped breast-band showing natural cleavage, a bare midriff, the strip skirt short over bare thighs' },
      hooded_cloak: { ko: '두건 망토형', tags: ['dark', 'trick', 'cold'], en: 'a full-length hooded cloak closed at the throat and falling to the ankles, parted at the front over a short fitted dress', exposure: 'the cloak parted over the dress cut into a deep neckline with natural cleavage, the dress short over bare thighs' },
      ballgown: { ko: '무도회 드레스형', tags: ['regal', 'noble', 'elegant'], en: 'a regal ball gown with a fitted bodice and an enormous wide skirt sweeping to the floor', exposure: 'an off-shoulder sweetheart neckline with natural cleavage and bare shoulders, the great skirt parted at the front by a high slit to the thigh' },
      monk: { ko: '무도가형', tags: ['agile', 'warrior'], en: 'a sleeveless wrapped martial top and wide trousers bound at the ankle, a long sash with trailing tails, wrapped forearms', exposure: 'the wrap top cut into a deep neckline with natural cleavage, bare shoulders and arms, a bare midriff, the trousers slit along the outer leg to the hip' },
      general_armour: { ko: '장군 비늘갑형', tags: ['regal', 'warrior', 'noble'], en: 'a general\'s long coat of scale armour split into front and back panels to the shin, a high collar and broad shoulder guards', exposure: 'the scale coat opened at a deep neckline window with natural cleavage, the long panels split high at both sides over bare thighs' },
      bard: { ko: '음유시인형', tags: ['playful', 'trick'], en: 'a short doublet with puffed sleeves over a flared mini skirt, a short shoulder cape and thigh-high boots', exposure: 'the doublet laced low into a deep neckline with natural cleavage, the flared skirt short over bare thighs above the boots' },
      shrine_maiden: { ko: '무녀형', tags: ['noble', 'flowing', 'sea'], en: 'a wide-sleeved white upper robe over voluminous pleated skirt-trousers, long detached sleeves tied at the shoulder', exposure: 'the upper robe opened into a deep neckline with natural cleavage, bare shoulders between the detached sleeves, the skirt-trousers slit at the side to the hip' },
      assassin: { ko: '암살자형', tags: ['dark', 'agile', 'trick'], en: 'close dark layers — a short hooded mantle to the elbows, a wrapped bodice, arm wraps and a short split skirt over leggings', exposure: 'the wrapped bodice cut into a deep neckline with natural cleavage, a bare midriff, the split skirt showing bare thighs above the leggings' },
      asym_armour: { ko: '한쪽 판금형', tags: ['fierce', 'bold', 'warrior'], en: 'asymmetric half-plate — one great pauldron and a fully armoured arm on one side, the other side bare — over a short belted skirt and greaves', exposure: 'a fitted top cut into a deep neckline with natural cleavage, the unarmoured shoulder and arm bare, the skirt short over bare thighs' },
      sky_captain: { ko: '선장 코트형', tags: ['sea', 'bold', 'trick'], en: 'a fitted sea-captain\'s coat with wide turned-back cuffs over a loose open shirt, a wide sash, high-waisted breeches and cuffed boots', exposure: 'the shirt open into a deep neckline with natural cleavage, the coat cut away at the front, the breeches cropped high over bare thighs above the boots' },
      falconer: { ko: '기마 수렵형', tags: ['noble', 'agile', 'cold'], en: 'a cropped high-collared riding jacket, a long riding skirt split open at the front over fitted breeches, one long leather gauntlet', exposure: 'the jacket cut low into a deep neckline with natural cleavage, a bare midriff below it, the riding skirt parting to the hip over bare thighs above tall boots' },
      brigandine: { ko: '브리건딘 경장형', tags: ['warrior', 'playful', 'bold'], en: 'a short riveted brigandine jacket with puffed sleeves over a short full skirt and tall boots', exposure: 'the brigandine laced open at a deep neckline with natural cleavage, the short full skirt over bare upper thighs above the boots' },
      capelet_coat: { ko: '겹어깨 여행 외투형', tags: ['cold', 'noble', 'trick'], en: 'a long travelling coat with three layered capelets at the shoulders, worn open over a short fitted dress and tall boots', exposure: 'the short dress beneath cut into a deep neckline with natural cleavage, bare thighs between its hem and the boots inside the open coat' },
      long_tabard: { ko: '긴 태버드형', tags: ['noble', 'warrior', 'regal'], en: 'an ankle-length tabard split high at both sides over close leggings, a wide belt and a single armoured shoulder', exposure: 'the tabard cut into a deep neckline with natural cleavage, its side splits open to the hip over bare thighs' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      fae_petal: { ko: '꽃잎 드레스형', tags: ['playful', 'flowing', 'trick'], en: 'a short dress of layered petal-cut panels with long sheer panels trailing behind from the waist, bare legs and soft slippers', exposure: 'the petal bodice cut into a deep neckline with natural cleavage and bare shoulders, the petal hem high over bare thighs' },
      buckle_longcoat: { ko: '버클 롱코트형', tags: ['dark', 'fierce', 'cold'], en: 'a long fitted leather coat flaring from the waist to the shins, buckled straps crossing the chest, tall boots', exposure: 'the coat buttoned only at the waist, open above into a deep neckline with natural cleavage and parted below over bare thighs' },
      apprentice: { ko: '견습 마법사형', tags: ['playful', 'trick', 'agile'], en: 'a short hooded capelet over a fitted laced blouse and a high-waisted pleated short skirt, stockings and buckle shoes', exposure: 'the laced blouse open into a deep neckline with natural cleavage, the pleated skirt short over bare thighs above the stockings' },
      sky_knight: { ko: '비룡 기수형', tags: ['warrior', 'agile', 'bold'], en: 'a cropped armoured riding jacket with a high collar, plated riding trousers and tall stirrup boots', exposure: 'the jacket cropped and open at a deep neckline with natural cleavage, a bare midriff above the plated trousers' },
      puff_coatdress: { ko: '퍼프 소매 코트드레스형', tags: ['noble', 'playful', 'regal'], en: 'a fitted brocade coat-dress with huge puffed sleeves and a short flared hem, over stockings and heeled boots', exposure: 'the coat-dress cut into a deep square neckline with natural cleavage, the flared hem short over bare thighs above the stockings' },
      ribbon_robe: { ko: '리본 갈래 로브형', tags: ['flowing', 'trick', 'sea'], en: 'a sleeveless high-necked robe that splits below the waist into many narrow ribbons falling to the floor', exposure: 'a keyhole opening at the high neck with natural cleavage, bare shoulders and arms, her legs showing between the ribbons as she stands' },
      bell_sleeve: { ko: '종 소매 원피스형', tags: ['elegant', 'trick', 'dark'], en: 'a short fitted dress with enormous bell sleeves sweeping from the elbow to the knee, thigh-high boots', exposure: 'the dress cut into a deep neckline with natural cleavage, the short hem over bare thighs above the boots' }   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 */
    },
    steampunk: {
      corset_shorts: { ko: '코르셋 반바지형', tags: ['agile', 'bold'], en: 'a laced leather corset over a short shirt, high-waisted shorts, a tool belt and laced boots — a trim workshop silhouette', exposure: 'the corset cut low into a deep neckline with natural cleavage, bare shoulders, short shorts over bare upper thighs above the boots' },
      bustle_gown: { ko: '버슬 드레스형', tags: ['elegant', 'noble', 'regal'], en: 'a Victorian gown with a fitted corseted bodice and a short front over a long bustled train behind', exposure: 'an off-shoulder neckline with natural cleavage above the bodice, the front cut high to show bare thighs above laced boots' },
      aviator: { ko: '비행사형', tags: ['agile', 'bold', 'playful'], en: 'a cropped leather flight jacket with a fleece collar, a fitted blouse, flight breeches and tall boots', exposure: 'the blouse unbuttoned low into a deep neckline with natural cleavage, a bare midriff under the cropped jacket, the breeches cut short over bare thighs' },
      tailcoat: { ko: '연미복형', tags: ['trick', 'playful', 'dark'], en: 'a cropped tailcoat with long split tails, a waistcoat-corset and a short ruffled skirt with thigh-high stockings', exposure: 'the waistcoat-corset cut into a deep neckline with natural cleavage, bare arms, the ruffled skirt short over bare thighs above the stockings' },
      ironclad: { ko: '리벳 철갑형', tags: ['warrior', 'fierce'], en: 'a riveted iron breastplate and broad pauldrons over a bustled skirt, heavy boots — a solid armoured industrial shape', exposure: 'the breastplate opened at a deep neckline with natural cleavage, the bustled skirt cut short at the front over bare thighs' },
      engineer: { ko: '기술자 앞치마형', tags: ['agile', 'warrior'], en: 'a heavy leather work apron over a sleeveless top, a tool harness and big leather gauntlet gloves — a hands-on engineer\'s shape', exposure: 'the sleeveless top cut low with natural cleavage under the apron bib, the apron open at the sides over short shorts and bare thighs' },
      explorer: { ko: '탐험가형', tags: ['agile', 'cold', 'sea'], en: 'an explorer\'s outfit — a fitted short-sleeved field jacket, a wide belt with pouches and a compass, a short pleated skirt, gaiters and boots', exposure: 'the jacket open over a low-cut camisole with natural cleavage, a bare midriff, the short skirt over bare thighs' },
      duster: { ko: '롱코트형', tags: ['cold', 'fierce', 'dark'], en: 'a long canvas duster coat worn open over a corset and short breeches', exposure: 'the coat open over a corset cut into a deep neckline with natural cleavage, a band of bare waist, short breeches over bare thighs' },
      diver: { ko: '잠수복형', tags: ['sea', 'bold'], en: 'a brass-age diving-suit outfit — a fitted rubberised-canvas suit with a brass collar ring, riveted shoulder plates and weighted boots', exposure: 'the suit cut open by design into a deep neckline below the brass collar with natural cleavage, cut high at the hips over bare thighs' },
      officer: { ko: '장교 제복형', tags: ['regal', 'noble', 'warrior'], en: 'a cropped military dress jacket with brass epaulettes and frogging, a high collar, a short fitted skirt and tall riding boots', exposure: 'the jacket worn open over a low-cut corset with natural cleavage, the short skirt over bare thighs above the boots' },
      gauntlets: { ko: '기계 팔형', tags: ['fierce', 'bold'], en: 'a trim outfit dominated by two large brass mechanical gauntlets covering her forearms', exposure: 'a low-cut sleeveless corset top with natural cleavage, bare shoulders and upper arms, short shorts over bare thighs' },
      cage_crinoline: { ko: '드러난 크리놀린형', tags: ['elegant', 'playful', 'trick'], en: 'an exposed cage crinoline of brass hoops over a short ruffled skirt, a corseted bodice and laced boots', exposure: 'the bodice cut into a deep neckline with natural cleavage and bare shoulders, the ruffled skirt short over bare thighs inside the hoops' },
      riding_habit: { ko: '승마복형', tags: ['noble', 'elegant', 'cold'], en: 'a fitted riding-habit jacket over a long skirt draped up and fastened high at one hip, tall riding boots', exposure: 'the jacket open over a low-cut corset with natural cleavage, the skirt drawn up to show one bare leg to the hip above the boot' },
      overalls: { ko: '작업 멜빵형', tags: ['playful', 'agile'], en: 'loose canvas overalls with one strap down and the legs rolled to mid-thigh, a bandeau beneath and work boots', exposure: 'the bandeau showing natural cleavage and bare shoulders, the bib hanging loose at one side over a bare waist, the rolled legs over bare thighs' },
      gunslinger: { ko: '총잡이형', tags: ['fierce', 'bold', 'agile'], en: 'a cropped bolero over a corset, a low-slung double holster belt, leather chaps over short shorts and tall boots', exposure: 'the corset cut into a deep neckline with natural cleavage, a bare midriff, the chaps open at the thigh over short shorts' },
      sailor: { ko: '갑판 선원형', tags: ['playful', 'sea'], en: 'a sailor blouse with a broad square collar, a high-waisted short pleated skirt and laced deck boots', exposure: 'the blouse tied up and opened low into a deep neckline with natural cleavage, a bare midriff, the pleated skirt short over bare thighs' },
      brass_tutu: { ko: '놋쇠 튀튀형', tags: ['elegant', 'playful', 'bold'], en: 'a rigid tutu of layered brass leaves standing out from the hips, a corset bodice and laced ballet boots', exposure: 'the corset bodice cut into a deep sweetheart neckline with natural cleavage and bare shoulders, bare thighs below the tutu' },
      mourning_gown: { ko: '상복 드레스형', tags: ['dark', 'noble', 'cold'], en: 'a long-sleeved Victorian mourning dress with a high lace collar and a narrow skirt to the floor', exposure: 'a keyhole cut below the collar showing natural cleavage, a long narrow slit up the front of the skirt to the thigh' },
      leg_brace: { ko: '다리 외골격형', tags: ['bold', 'fierce', 'warrior'], en: 'a short dress braced by full-length brass exoskeleton struts running from hip to heel on both legs', exposure: 'the dress cut into a deep neckline with natural cleavage, sleeveless, the hem short over bare thighs between the struts' },
      bloomers: { ko: '자전거 블루머형', tags: ['playful', 'agile'], en: 'a cycling outfit — a cropped jacket with puffed sleeves, wide gathered bloomers to the knee and lace-up boots', exposure: 'the jacket open over a low-cut blouse with natural cleavage, a band of bare waist, the bloomers cut short and gathered over bare thighs' },
      alchemist: { ko: '연금술사 두건형', tags: ['trick', 'dark'], en: 'a long hooded robe of heavy oiled leather slit up the front to the waist, worn over a corset with a belt of vials', exposure: 'the robe open over a corset cut into a deep neckline with natural cleavage, the front slit showing bare legs to the hip' },
      trouser_suit: { ko: '와이드 바지 정장형', tags: ['noble', 'trick', 'cold'], en: 'a waistcoat-corset over wide high-waisted trousers flaring to the floor, sleeves rolled to the elbow', exposure: 'the waistcoat-corset cut into a deep V neckline with natural cleavage, bare arms, the trousers slit along the outer leg to the hip' },
      tea_gown: { ko: '티 가운형', tags: ['flowing', 'elegant', 'noble'], en: 'a loose, uncorseted tea gown of layered chiffon with long hanging sleeves and a short train', exposure: 'the chiffon wrapped into a deep neckline with natural cleavage and slipping off the shoulders, the front of the skirt parted to the thigh' },
      pelisse: { ko: '펠리스 어깨걸이형', tags: ['bold', 'noble', 'fierce'], en: 'a short fur-trimmed pelisse jacket slung from one shoulder over a corset, a tight short skirt and tall boots', exposure: 'the corset cut low into a deep neckline with natural cleavage, the tight short skirt over bare upper thighs above the boots' },
      fencing_jacket: { ko: '펜싱복형', tags: ['agile', 'noble', 'cold'], en: 'a fitted quilted fencing jacket buttoned to one side, a short split skirt over fitted breeches and soft fencing boots', exposure: 'the jacket unbuttoned at the top into a deep neckline with natural cleavage, the short split skirt and cropped breeches over bare thighs' },
      ulster_cape: { ko: '케이프 외투형', tags: ['cold', 'trick', 'dark'], en: 'a long ulster coat with a tiered shoulder cape, worn open over a short fitted dress and buttoned gaiters', exposure: 'the dress beneath cut into a deep neckline with natural cleavage, bare thighs between its short hem and the gaiters' },
      bathing_dress: { ko: '해수욕 드레스형', tags: ['sea', 'playful', 'bold'], en: 'a striped bathing dress with short puffed sleeves and a flared hem above the knee, laced bathing shoes', exposure: 'the bathing dress cut into a deep square neckline with natural cleavage, the flared hem high over bare thighs' },
      hussar_breeches: { ko: '기병 바지형', tags: ['warrior', 'bold', 'agile'], en: 'a frogged hussar\'s jacket cropped at the ribs over tight riding breeches and polished knee boots', exposure: 'the jacket open over a corset into a deep neckline with natural cleavage, a bare midriff above the high-waisted breeches' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      jockey_silks: { ko: '기수 복장형', tags: ['agile', 'playful', 'bold'], en: 'a loose satin jockey blouse with puffed sleeves belted over white riding breeches and tall black boots', exposure: 'the blouse open at the collar into a deep neckline with natural cleavage, the breeches close-fitting above the boots' },
      tennis_whites: { ko: '테니스 흰옷형', tags: ['noble', 'playful', 'elegant'], en: 'a crisp white high-collared blouse and a long pleated tennis skirt, low lace-up shoes', exposure: 'the blouse unbuttoned into a deep neckline with natural cleavage, the pleated skirt slit at the side to the thigh' },
      music_hall: { ko: '뮤직홀 무희형', tags: ['bold', 'playful', 'trick'], en: 'a short sequined dancing dress with a fringed hem, long satin opera gloves and heeled boots', exposure: 'the dress cut low into a deep neckline with natural cleavage, bare shoulders and upper arms above the gloves, the fringed hem over bare thighs' },
      lab_coat: { ko: '연구원 가운형', tags: ['cold', 'trick', 'noble'], en: 'a long white canvas laboratory coat worn open over a waistcoat-corset and a short split skirt, laced boots', exposure: 'the corset beneath cut into a deep neckline with natural cleavage, bare thighs below the short skirt inside the open coat' },
      arctic_furs: { ko: '극지 탐험 털옷형', tags: ['cold', 'fierce', 'warrior'], en: 'a hooded fur-lined anorak to mid-thigh over quilted trousers and fur-topped boots', exposure: 'the anorak unlaced at the front into a deep neckline with natural cleavage above a fitted corset' },
      shirtwaist: { ko: '셔츠웨이스트형', tags: ['noble', 'agile', 'cold'], en: 'a crisp shirtwaist blouse with leg-of-mutton sleeves tucked into a long A-line walking skirt, a wide belt', exposure: 'the blouse unbuttoned into a deep neckline with natural cleavage, the walking skirt slit at the front to the thigh' },
      foundry_leathers: { ko: '내열 가죽 작업복형', tags: ['fierce', 'warrior', 'bold'], en: 'a heat-proof leather work bodice laced at the sides, wide-legged leather trousers tucked into heavy boots, and long leather gauntlets', exposure: 'the bodice cut low into a deep neckline with natural cleavage, bare shoulders and upper arms above the gauntlets' }   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 */
    },
    cyberpunk: {
      long_coat: { ko: '반사 롱코트형', tags: ['cold', 'dark', 'regal'], en: 'an ankle-length reflective coat worn open over fitted layers — a long, flowing street silhouette', exposure: 'the fitted top beneath cut into a deep neckline with natural cleavage, a bare midriff, short shorts over bare thighs inside the open coat' },
      cropped_harness: { ko: '크롭 재킷 하네스형', tags: ['agile', 'fierce'], en: 'a cropped jacket with crossing strap-and-buckle harnesses, short bottoms and tall boots', exposure: 'a crop top with a deep neckline and natural cleavage, a bare midriff, short shorts over bare upper thighs' },
      bodysuit: { ko: '보디슈트형', tags: ['dark', 'trick', 'sea'], en: 'a sleek, skin-tight bodysuit with panel lines and glowing seams under a short open jacket', exposure: 'the bodysuit cut by design into a deep plunging neckline with natural cleavage and high-cut at the hips over bare thighs' },
      racer: { ko: '레이서 슈트형', tags: ['bold', 'agile'], en: 'a racing suit with the top half unzipped and tied at the waist by its sleeves, a bandeau beneath, racing boots', exposure: 'the bandeau showing natural cleavage and a bare midriff, the suit\'s upper half tied at her hips' },
      wrap_coat: { ko: '테크 랩코트형', tags: ['elegant', 'regal', 'flowing'], en: 'a short techwear wrap coat with wide sleeves over a fitted inner layer, a wide buckled sash belt', exposure: 'the wrap crossed low into a deep neckline with natural cleavage, the hem short over bare thighs with a high slit at one side' },
      hoodie: { ko: '오버사이즈 후드형', tags: ['playful', 'trick'], en: 'an oversized cropped hoodie jacket falling off the shoulders over a fitted bra top, bike shorts and chunky sneakers', exposure: 'the jacket slipping off both shoulders, the bra top showing natural cleavage and a bare midriff, short bike shorts over bare thighs' },
      corp_suit: { ko: '기업 정장형', tags: ['regal', 'cold', 'noble'], en: 'a sharp tailored suit — a cropped structured blazer, a high-waisted pencil mini skirt, sheer stockings and heels', exposure: 'the blazer open over a low-cut camisole with natural cleavage, a band of bare waist, the pencil skirt short over bare thighs' },
      vinyl_dress: { ko: '비닐 원피스형', tags: ['dark', 'bold', 'playful'], en: 'a glossy vinyl mini dress with a high collar and cut-outs, long gloves and thigh-high boots', exposure: 'a keyhole cut-out at the chest showing natural cleavage, cut-outs at the waist, the hem very short over bare thighs above the boots' },
      netrunner: { ko: '넷러너형', tags: ['trick', 'cold'], en: 'a loose cropped tech cardigan over a sports bra, a strapped cargo mini skirt, cables and a neck rig', exposure: 'the sports bra showing natural cleavage and a bare midriff, the mini skirt over bare thighs' },
      tactical: { ko: '전술 조끼형', tags: ['warrior', 'fierce'], en: 'a fitted tactical vest with plates and pouches over a sleeveless top, cargo shorts, gloves and combat boots', exposure: 'the vest open at the front over a low-cut sleeveless top with natural cleavage, a bare midriff, short cargo shorts over bare thighs' },
      idol: { ko: '무대 아이돌형', tags: ['playful', 'sea', 'bold'], en: 'a stage idol outfit — a structured corset top with glowing trim, a short tiered skirt, arm warmers and platform boots', exposure: 'the corset top cut into a deep neckline with natural cleavage and bare shoulders, a bare midriff, the tiered skirt short over bare thighs' },
      puffer: { ko: '오버사이즈 패딩형', tags: ['cold', 'playful'], en: 'a huge oversized cropped puffer jacket over a high-cut leotard and thigh-high boots', exposure: 'the leotard cut into a deep plunging neckline with natural cleavage and high at the hips over bare thighs, the puffer slipping off her shoulders' },
      qipao: { ko: '하이넥 치파오형', tags: ['elegant', 'dark', 'regal'], en: 'a high-collared sleeveless qipao mini dress with deep side slits and long fingerless gloves', exposure: 'a keyhole cut-out below the collar showing natural cleavage, bare shoulders, side slits to the hip over bare thighs' },
      poncho_cape: { ko: '비대칭 판초형', tags: ['trick', 'cold', 'dark'], en: 'a large asymmetric cape-poncho falling to the knee on one side over a fitted short bodysuit', exposure: 'the bodysuit cut into a deep neckline with natural cleavage and high at the hips over bare thighs where the poncho lifts' },
      jersey: { ko: '저지 · 트랙 팬츠형', tags: ['playful', 'bold', 'agile'], en: 'an oversized sleeveless sports jersey cut short, low-slung track pants with snap buttons open down the sides, sneakers', exposure: 'the jersey cut away under the arms showing natural cleavage at the sides, a bare midriff, the snaps open to show her legs to the hip' },
      biker: { ko: '바이커형', tags: ['fierce', 'bold'], en: 'a cropped armoured biker jacket over a leather corset, chaps-style leather trousers open at the thigh and heavy boots', exposure: 'the corset cut into a deep neckline with natural cleavage, a bare midriff, bare thighs showing through the chaps' },
      medic: { ko: '응급 의료형', tags: ['cold', 'trick', 'noble'], en: 'a fitted short medic\'s coat-dress zipped down the front, a utility harness with pouches, gloves and ankle boots', exposure: 'the zip opened low into a deep neckline with natural cleavage, the coat-dress short over bare thighs' },
      hooded_cloak: { ko: '두건 클로크형', tags: ['dark', 'cold', 'fierce'], en: 'a long hooded cloak of techcloth closed at the neck and falling to the shins, parted over fitted layers', exposure: 'the cloak parted over a fitted top with a deep neckline and natural cleavage, a bare midriff, short shorts over bare thighs' },
      bubble_skirt: { ko: '벌룬 스커트형', tags: ['playful', 'bold'], en: 'a tight halter top and a sculpted, inflated bubble mini skirt with platform heels', exposure: 'the halter cut into a deep neckline with natural cleavage, bare shoulders and back, a bare midriff, bare thighs below the bubble skirt' },
      fishtail_gown: { ko: '머메이드 드레스형', tags: ['elegant', 'sea', 'dark'], en: 'a floor-length fishtail gown fitted to the knee and flaring into a wide trailing hem', exposure: 'a deep plunging neckline with natural cleavage, bare shoulders and back, a high slit up the fitted skirt to the thigh' },
      asym_leg: { ko: '비대칭 한쪽 다리형', tags: ['bold', 'trick'], en: 'an asymmetric one-shoulder top and one-legged trousers — one leg covered to the ankle, the other bare — with a single tall boot', exposure: 'the one-shoulder top cut into a deep neckline with natural cleavage, a bare midriff, one leg bare from the hip' },
      shirt_dress: { ko: '오버셔츠 원피스형', tags: ['playful', 'elegant'], en: 'an oversized collared shirt worn as a belted mini dress, sleeves pushed up, over thigh-high boots', exposure: 'the shirt unbuttoned low into a deep neckline with natural cleavage, slipping off one shoulder, the hem short over bare thighs above the boots' },
      sweater_dress: { ko: '니트 원피스형', tags: ['playful', 'cold'], en: 'an oversized knit sweater dress slipping off one shoulder, thigh-high socks and platform boots', exposure: 'the knit falling off one shoulder into a deep neckline with natural cleavage, the hem short over bare thighs above the socks' },
      mesh_maxi: { ko: '메시 레이어 맥시형', tags: ['dark', 'elegant', 'trick'], en: 'a sheer long-sleeved mesh top under a strappy cropped corset, a low-slung maxi skirt split to the hip', exposure: 'the corset cut into a deep neckline with natural cleavage under the mesh, a bare midriff, the skirt split to the hip over a bare leg' },
      clear_raincoat: { ko: '투명 레인코트형', tags: ['trick', 'playful', 'sea'], en: 'a transparent hooded vinyl raincoat to the knee, worn open over a short slip dress', exposure: 'the slip dress cut into a deep neckline with natural cleavage, its short hem over bare thighs inside the open raincoat' },
      armour_skirt: { ko: '경장갑 스커트형', tags: ['warrior', 'bold', 'fierce'], en: 'a hard-shell armoured corset and a plated armoured mini skirt over a fine mesh undersuit, armoured boots', exposure: 'the armoured corset opened by design at a deep neckline window with natural cleavage, the plated mini skirt over bare upper thighs' },
      bomber: { ko: '봄버 재킷형', tags: ['bold', 'playful', 'agile'], en: 'an oversized satin bomber jacket worn off the shoulders over a tube top and a short pleated skirt, platform sneakers', exposure: 'the tube top cut low with natural cleavage, a bare midriff, the short skirt over bare thighs' },
      slip_gown: { ko: '슬립 드레스형', tags: ['elegant', 'dark', 'regal'], en: 'a slinky floor-length slip gown with a bare back and a high thigh slit, long gloves', exposure: 'the slip gown cut into a deep cowl neckline with natural cleavage, the back bare to the waist, the slit open to the hip' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      skater: { ko: '스케이터형', tags: ['playful', 'agile', 'bold'], en: 'a baggy cropped tee, wide skate trousers slung low on the hips, a chain at the belt and chunky skate shoes', exposure: 'the cropped tee cut wide at the neck over a bandeau with natural cleavage, a bare midriff above the low trousers' },
      mod_dress: { ko: '모드 미니형', tags: ['playful', 'bold', 'elegant'], en: 'a boxy A-line mini dress with a high round collar and bold geometric panels, glossy go-go boots', exposure: 'a keyhole cut-out below the high collar with natural cleavage, the boxy hem short over bare thighs' },
      tulle_punk: { ko: '튤 스커트 펑크형', tags: ['dark', 'playful', 'fierce'], en: 'a black tulle ballerina skirt over cycling shorts, a cropped leather jacket and combat boots', exposure: 'a bra top beneath the cropped jacket with natural cleavage, a bare midriff, the tulle skirt short over bare thighs' },
      bandage_dress: { ko: '밴디지 원피스형', tags: ['bold', 'dark', 'regal'], en: 'a tight bandage mini dress of crossing elastic bands with a long faux-fur coat slung over the shoulders', exposure: 'the bands crossing into a deep neckline with natural cleavage, the dress short over bare thighs' },
      overall_shorts: { ko: '멜빵 반바지형', tags: ['playful', 'agile'], en: 'tech overall shorts with one strap down over a cropped mesh top, knee socks and platform sneakers', exposure: 'the cropped top cut low with natural cleavage, a bare midriff at the open side of the overalls' },
      boilersuit: { ko: '보일러슈트형', tags: ['cold', 'warrior', 'agile'], en: 'a loose boilersuit unzipped to the sternum with the sleeves pushed up and heavy work boots', exposure: 'the boilersuit unzipped into a deep neckline with natural cleavage over a bandeau, the legs rolled above the knee' },
      cape_blazer: { ko: '케이프 블레이저형', tags: ['regal', 'cold', 'noble'], en: 'a sharp blazer worn as a cape over the shoulders, a fitted sleeveless bodysuit and a high-waisted micro skirt, heels', exposure: 'the bodysuit cut into a deep neckline with natural cleavage, the micro skirt over bare thighs' }   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 */
    },
    mecha: {
      slim_armour: { ko: '슬림 장갑형', tags: ['agile', 'elegant'], en: 'one layer of thin, close-fitting hard armour — a chest plate, segmented plates down to the hips, shoulder guards, gauntlets, thigh plates and armoured boots, actuator joints at elbows and knees', exposure: 'armour and undersuit open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      heavy_frame: { ko: '중장갑형', tags: ['warrior', 'fierce', 'regal'], en: 'heavy layered armour — broad shoulder plates, a sculpted chest plate, a segmented plate skirt, thick gauntlets and heavy greaves — a massive, grounded silhouette', exposure: 'the armour open by design at a deep neckline window with cleavage, the plate skirt split high at both sides over bare upper thighs' },
      pilot_suit: { ko: '파일럿 슈트형', tags: ['agile', 'bold', 'sea'], en: 'a glossy, skin-tight pilot suit with hard plates only at the shoulders, forearms, hips and shins, a ringed neck collar', exposure: 'the suit cut by design into a diamond window at the chest with cleavage and at the midriff, high-cut at the hips over bare thighs' },
      aerial: { ko: '공중 경장형', tags: ['agile', 'trick', 'playful'], en: 'light, slender armour with long pointed heel-like leg armour and slim blade fins on the forearms, built for flight', exposure: 'a deep neckline window with cleavage, a bare midriff between the chest and hip plates, bare upper thighs' },
      knight_frame: { ko: '기사 프레임형', tags: ['noble', 'regal'], en: 'knight-like mecha armour — a tall crested collar, a long armoured coat-tail skirt falling to the ankles at the back, gauntlets and sabatons', exposure: 'the front open by design at a deep neckline window with cleavage and at bare upper thighs below the chest plate' },
      work_frame: { ko: '작업 프레임형', tags: ['bold', 'cold'], en: 'a working exoframe — a sleeveless fitted undersuit, a rigid harness frame over the shoulders and spine, oversized mechanical gauntlets and boots', exposure: 'the sleeveless undersuit cut low into a deep neckline with cleavage, short at the hips over bare thighs' },
      armour_coat: { ko: '장갑 코트형', tags: ['dark', 'cold', 'fierce'], en: 'a long armoured coat of overlapping plates worn open over a fitted undersuit', exposure: 'the coat open over the undersuit cut into a deep neckline with cleavage and a bare midriff, high at the hips over bare thighs' },
      idol_unit: { ko: '아이돌 유닛형', tags: ['playful', 'sea', 'elegant'], en: 'a stage-unit armour — a plated corset, a short flared plate skirt, detached armoured sleeves and boots', exposure: 'the plated corset cut into a deep sweetheart neckline with cleavage and bare shoulders, the plate skirt short over bare thighs' },
      lamellar: { ko: '무사 프레임형', tags: ['warrior', 'noble'], en: 'layered lamellar-style mecha plates — big squared shoulder guards, a split plate skirt and armoured sleeves', exposure: 'a deep neckline window with cleavage, the split skirt open at the front over bare upper thighs' },
      deep_sea: { ko: '심해 프레임형', tags: ['sea', 'cold'], en: 'a rounded deep-sea mecha suit — smooth shoulder domes, a sleek chest shell and segmented limbs', exposure: 'the chest shell opened by design into a deep neckline with cleavage, bare upper thighs between the hip shell and the leg segments' },
      asym_frame: { ko: '비대칭 중무장형', tags: ['fierce', 'bold'], en: 'asymmetric armour — one massive armoured arm and shoulder block on one side, the other side slim and light, segmented leg armour', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; the light side\'s upper arm bare' },
      thruster_skirt: { ko: '추진 스커트형', tags: ['elegant', 'flowing', 'regal'], en: 'a slim upper body plate over a wide flared skirt of thruster plates fanning out from the hips, armoured boots', exposure: 'a deep neckline window with cleavage and bare shoulders, the thruster plates parted at the front over bare upper thighs' },
      minimal_plate: { ko: '최소 장갑형', tags: ['bold', 'playful'], en: 'minimal armour — a plated bra-cuirass, hip plates and long armoured gloves and boots over a sheer undersuit', exposure: 'the bra-cuirass showing cleavage, a bare midriff, bare upper thighs between the hip plates and the boots' },
      shield_binder: { ko: '방패 바인더형', tags: ['noble', 'warrior', 'regal'], en: 'two big shield binders mounted at the shoulders over slim armour and a long split plate skirt', exposure: 'the chest plate open by design at a deep neckline window with cleavage, the plate skirt split high at the front over bare upper thighs' },
      stealth_frame: { ko: '스텔스 프레임형', tags: ['dark', 'trick', 'cold'], en: 'a smooth matte stealth frame of flat faceted plates fitted tight to the body, a high neck guard and narrow limbs', exposure: 'the plates open by design at a deep neckline window with cleavage and at a bare midriff, high at the hips over bare thighs' },
      binder_long: { ko: '긴 바인더 판형', tags: ['regal', 'dark'], en: 'long rigid binder plates hanging from the shoulders to the ankles behind slim front armour', exposure: 'the front armour open by design at a deep neckline window with cleavage and at bare upper thighs between the binders' },
      tank_frame: { ko: '하체 중장형', tags: ['warrior', 'fierce'], en: 'a heavy lower body — thick armoured legs and a wide hip skirt of plates — under a light, close-fitting upper body plate', exposure: 'the light upper plate cut into a deep neckline window with cleavage and bare shoulders, a bare band of midriff above the hip skirt' },
      long_plate_skirt: { ko: '긴 판 치마형', tags: ['elegant', 'noble'], en: 'a plated bodice and a floor-length skirt of long vertical plates split at the front, armoured gloves', exposure: 'the plated bodice cut into a deep sweetheart neckline with cleavage and bare shoulders, the front split showing bare legs to the thigh' },
      wide_leg_frame: { ko: '넓은 다리판형', tags: ['warrior', 'noble', 'cold'], en: 'a short plated jacket over wide trouser-legs of layered hanging plates to the ankle', exposure: 'the jacket open by design at a deep neckline window with cleavage, the layered leg plates parted at the sides over bare upper thighs' },
      collar_mantle: { ko: '깃 갑주형', tags: ['regal', 'cold'], en: 'a tall frame with a huge layered collar of plates encircling the shoulders, slim plated limbs and a narrow waist', exposure: 'a deep neckline window with cleavage below the collar plates, bare upper thighs below the hip plates' },
      wing_pack: { ko: '등 날개 팩형', tags: ['agile', 'bold', 'playful'], en: 'slim armour with a large folding wing unit mounted on the back, its blades folded high behind the shoulders', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      fin_corset: { ko: '등 지느러미 코르셋형', tags: ['elegant', 'sea', 'regal'], en: 'a rigid hard-shell corset cuirass with a tall fan of back fins rising behind the shoulders, short hip plates and long plated boots', exposure: 'the corset cuirass open by design at a deep neckline window with cleavage, bare upper thighs between the hip plates and the boots' },
      ring_unit: { ko: '링 유닛형', tags: ['regal', 'trick', 'cold'], en: 'slim armour with a large ring unit encircling her back at shoulder height, standing clear of the body', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      cuirassier: { ko: '흉갑 기병형', tags: ['noble', 'warrior', 'cold'], en: 'a long rounded breastplate shell to the hips with a backplate, long armoured gauntlets to the shoulder and thigh-high plated boots', exposure: 'the breastplate open by design at a deep neckline window with cleavage, bare upper thighs between the shell and the boots' },
      twin_arm: { ko: '대형 쌍팔형', tags: ['fierce', 'bold', 'warrior'], en: 'two oversized armoured forearm units reaching to the elbows over slim, light body armour', exposure: 'the body armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      flare_sleeve: { ko: '긴 판 소매형', tags: ['elegant', 'flowing', 'regal'], en: 'slim armour with long flared plate sleeves falling from the elbows to below the hands', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      open_exo: { ko: '골조 외골격형', tags: ['agile', 'cold', 'trick'], en: 'a light open exoskeleton of thin struts along the arms, spine and legs over a fitted undersuit, almost no plates', exposure: 'the undersuit open by design at a deep neckline window with cleavage and at bare upper thighs between the leg struts; everywhere else covered' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      hover_boots: { ko: '추진 부츠형', tags: ['agile', 'bold', 'playful'], en: 'slim armour with oversized thruster boots to the knee and small thruster pods at the hips', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs above the boots; everywhere else fully covered' },
      plate_minidress: { ko: '판 미니드레스형', tags: ['elegant', 'playful', 'noble'], en: 'a plated mini-dress armour flaring from the waist into a short hem of overlapping scales, armoured stockings', exposure: 'the plated bodice open by design at a deep neckline window with cleavage, bare upper thighs between the scale hem and the stockings' },
      ring_segment: { ko: '마디 고리형', tags: ['trick', 'sea', 'cold'], en: 'flexible armour of overlapping rings fitted close from the neck to the ankles, like a segmented column', exposure: 'the rings open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      sensor_vanes: { ko: '센서 안테나형', tags: ['cold', 'trick', 'noble'], en: 'slim armour with tall antenna-like sensor vanes rising from the shoulder blades and a sensor disc at one hip', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      heavy_upper: { ko: '상체 중장형', tags: ['fierce', 'warrior', 'bold'], en: 'a heavy armoured upper body — a broad chest shell and huge shoulder blocks — over long, slim armoured legs', exposure: 'the chest shell open by design at a deep neckline window with cleavage, bare upper thighs above the slim leg armour' },
      manipulator_pack: { ko: '보조팔 백팩형', tags: ['cold', 'noble', 'agile'], en: 'rounded armour with soft padded segments and a backpack unit carrying two folded mechanical manipulator arms', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' },
      racing_fairing: { ko: '레이싱 페어링형', tags: ['bold', 'agile', 'fierce'], en: 'aerodynamic racing armour with a long swept-back spine fin and teardrop shoulder fairings', exposure: 'the armour open by design at a deep neckline window with cleavage and at bare upper thighs; everywhere else fully covered' }   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 */
    },
    solarpunk: {
      cropped_jacket: { ko: '크롭 재킷형', tags: ['agile', 'bold'], en: 'a cropped structured jacket over a fitted crop top, tailored high-waisted shorts and sleek composite boots', exposure: 'the jacket open over a crop top with a deep neckline and natural cleavage, a bare midriff, short shorts over bare thighs' },
      wrap_dress: { ko: '랩 드레스형', tags: ['elegant', 'flowing'], en: 'an asymmetric engineered-knit wrap dress with a composite belt and ankle-strap sandals', exposure: 'the wrap crossed into a deep neckline with natural cleavage and bare shoulders, a high wrap slit to the hip on one side' },
      jumpsuit: { ko: '점프슈트형', tags: ['agile', 'cold'], en: 'a sleek sleeveless utility jumpsuit of technical knit with clean seams, a modular belt and short boots', exposure: 'the front zip opened into a deep neckline with natural cleavage, bare shoulders, the legs cut short over bare thighs' },
      overcoat: { ko: '긴 겉옷형', tags: ['flowing', 'regal', 'noble'], en: 'a long, light open overcoat over a fitted bandeau and wide-leg cropped trousers slit along the outer leg', exposure: 'the bandeau showing natural cleavage and a bare midriff, the overcoat open, the trouser slits running to the hip' },
      halter_skirt: { ko: '홀터 롱스커트형', tags: ['elegant', 'dark', 'regal'], en: 'a sculpted halter top and a long asymmetric overskirt over fitted shorts', exposure: 'the halter cut into a deep neckline with natural cleavage, bare shoulders and back, a bare midriff, the overskirt open at the front over bare thighs' },
      field_suit: { ko: '현장 조사형', tags: ['agile', 'warrior', 'cold'], en: 'a sleek field-research outfit — a fitted vest with sample pockets over a sports top, a short cargo skirt and gaiters', exposure: 'the sports top showing natural cleavage and a bare midriff, the short skirt over bare thighs' },
      dive_suit: { ko: '잠수 슈트형', tags: ['sea', 'bold'], en: 'a sleek bio-neoprene one-piece suit with paneling and magnetic seams, short fin-boots', exposure: 'the suit opened by a front zip into a deep neckline with natural cleavage, sleeveless, cut high at the hips over bare thighs' },
      cape_dress: { ko: '케이프 원피스형', tags: ['noble', 'trick'], en: 'a short structured shift dress with a light shoulder cape of translucent solar film', exposure: 'the dress cut into a deep scooped neckline with natural cleavage, sleeveless under the cape, the hem short over bare thighs' },
      harness_two: { ko: '하네스 투피스형', tags: ['bold', 'playful', 'fierce'], en: 'a two-piece of a sculpted bra top and a high-waisted mini skirt, with a slim exo-harness around the shoulders and waist', exposure: 'the bra top showing natural cleavage and a fully bare midriff, the mini skirt over bare thighs' },
      tailored: { ko: '재단 정장형', tags: ['regal', 'cold', 'trick'], en: 'a tailored technical suit — a sleeveless waistcoat top and high-waisted wide shorts', exposure: 'the waistcoat cut into a deep V neckline with natural cleavage, bare arms and a band of bare waist, the shorts over bare thighs' },
      light_gown: { ko: '빛 드레스형', tags: ['elegant', 'sea', 'dark'], en: 'a floor-length column gown with a sculpted bodice and a sheer overlayer', exposure: 'the bodice cut into a deep plunging neckline with natural cleavage, bare shoulders, a long front slit to the hip' },
      palazzo: { ko: '팔라초 팬츠형', tags: ['flowing', 'elegant'], en: 'a one-shoulder cropped top and floor-length pleated palazzo trousers of technical fabric', exposure: 'the one-shoulder top cut into a deep neckline with natural cleavage, a bare midriff, the trousers slit along the outer leg to the hip' },
      petal_skirt: { ko: '꽃잎 스커트형', tags: ['playful', 'elegant'], en: 'a fitted bodice and a short skirt of layered stiff petal-shaped panels flaring at the hips', exposure: 'the bodice cut into a deep sweetheart neckline with natural cleavage and bare shoulders, the petal skirt short over bare thighs' },
      utility_kilt: { ko: '유틸리티 킬트형', tags: ['agile', 'warrior'], en: 'a cropped vest and a wrap utility kilt with deep side pleats, knee boots', exposure: 'the vest open over a crop top with natural cleavage, a bare midriff, the kilt short over bare thighs' },
      cycle_suit: { ko: '사이클 슈트형', tags: ['agile', 'bold'], en: 'a sleek one-shoulder cycling unitard to mid-thigh under a cropped windbreaker', exposure: 'the unitard cut into a deep neckline with natural cleavage, one shoulder bare, bare thighs below the hem' },
      solar_poncho: { ko: '태양막 판초형', tags: ['cold', 'trick'], en: 'a broad, square poncho of solar film over a fitted short slip dress', exposure: 'the slip dress cut into a deep neckline with natural cleavage, the hem short over bare thighs below the poncho' },
      pinafore: { ko: '정원사 앞치마 드레스형', tags: ['playful', 'agile'], en: 'a gardener\'s pinafore dress — a bib front, wide pockets and a short flared skirt over a bandeau', exposure: 'the bib cut low at the sides over the bandeau with natural cleavage, bare shoulders and back, the skirt short over bare thighs' },
      tiered_skirt: { ko: '층층 롱스커트형', tags: ['flowing', 'sea', 'playful'], en: 'a bandeau and a long skirt of light layered tiers swaying to the ankle', exposure: 'the bandeau showing natural cleavage and a bare midriff, the tiers parted at one side by a slit to the hip' },
      asym_drape: { ko: '한쪽 어깨 드레이프형', tags: ['elegant', 'regal'], en: 'a draped one-shoulder dress with an asymmetric hem running from the knee to the ankle', exposure: 'the drape cut into a deep neckline with natural cleavage, one shoulder bare, the short side of the hem over a bare thigh' },
      coat_dress: { ko: '민소매 코트 원피스형', tags: ['cold', 'noble', 'trick'], en: 'a long sleeveless coat-dress belted at the waist and open from the hip down', exposure: 'the coat-dress crossed into a deep V neckline with natural cleavage, bare arms, the skirt open from the hip over bare legs' },
      romper: { ko: '롬퍼형', tags: ['playful', 'bold'], en: 'a short structured romper with puffed sleeves and a wide belt, sneakers', exposure: 'the romper cut into a deep neckline with natural cleavage, a cut-out at the waist, the legs cut short over bare thighs' },
      corset_cargo: { ko: '코르셋 카고형', tags: ['warrior', 'fierce', 'agile'], en: 'a structured corset top and long cargo trousers with knee pads and boots', exposure: 'the corset cut into a deep neckline with natural cleavage and bare shoulders, a band of bare waist above the low-slung trousers' },
      wrap_jacket: { ko: '랩 재킷 바지형', tags: ['elegant', 'agile', 'noble'], en: 'a short wrap jacket with wide sleeves and a soft wide belt over slim cropped trousers and composite sandals', exposure: 'the jacket wrapped into a deep neckline with natural cleavage, a narrow bare waist above the belt' },
      balloon_trousers: { ko: '벌룬 팬츠형', tags: ['playful', 'flowing', 'sea'], en: 'a fitted bandeau top and voluminous balloon trousers gathered at the ankle, flat sandals', exposure: 'the bandeau cut low with natural cleavage, bare shoulders and a bare midriff above the low-slung trousers' },
      trench_mini: { ko: '트렌치 미니형', tags: ['noble', 'cold', 'trick'], en: 'a short belted trench-cut coat dress with a flared hem above the knee and sleek ankle boots', exposure: 'the coat dress open at the collar into a deep neckline with natural cleavage, the flared hem high over bare thighs' },
      sarong_knot: { ko: '매듭 셔츠 사롱형', tags: ['sea', 'playful', 'flowing'], en: 'a cropped shirt knotted under the bust and a long sarong-wrap skirt tied at the hip', exposure: 'the knotted shirt open into a deep neckline with natural cleavage, a bare midriff, the sarong parting at the knot to the thigh' },
      peplum: { ko: '페플럼형', tags: ['regal', 'elegant', 'bold'], en: 'a sculpted peplum top flaring at the hips over slim ankle trousers and pointed composite flats', exposure: 'the peplum top cut into a deep neckline with natural cleavage and bare shoulders' },
      hooded_shell: { ko: '후드 셸형', tags: ['cold', 'agile', 'trick'], en: 'a light hooded shell jacket to the hip over a fitted crop top and short compression skirt, trail shoes', exposure: 'the shell open over a crop top with a deep neckline and natural cleavage, a bare midriff, the short skirt over bare thighs' },   /* 2026-12-12 신수 마흔 — 세계 80칸을 한 꼴 세 번까지로 채우게 새 꼴(사용자 「실루엣 꼴 새로 늘려줘」) */
      beekeeper_smock: { ko: '양봉 작업복형', tags: ['playful', 'agile', 'cold'], en: 'a loose white beekeeping smock to mid-thigh, gathered at the wrists, over cropped trousers and boots', exposure: 'the smock open at the front over a bandeau with natural cleavage, bare shoulders as it slips' },
      knit_set: { ko: '니트 세트형', tags: ['elegant', 'playful', 'flowing'], en: 'a cropped knit cardigan and a matching knit midi skirt with a long side slit', exposure: 'the cardigan buttoned low into a deep neckline with natural cleavage, the side slit open to the thigh' },
      long_vest_shorts: { ko: '롱 베스트형', tags: ['bold', 'agile', 'noble'], en: 'a long open vest to the knee over a bandeau and tailored short shorts, sandals', exposure: 'the bandeau cut low with natural cleavage, a bare midriff, short shorts over bare thighs inside the open vest' },
      shirt_midi: { ko: '셔츠 미디형', tags: ['noble', 'cold', 'elegant'], en: 'an oversized shirt of technical linen tucked into a high-waisted midi skirt with deep pockets', exposure: 'the shirt unbuttoned into a deep neckline with natural cleavage, the midi skirt slit at the front to the thigh' },
      cape_wide: { ko: '케이프 와이드형', tags: ['regal', 'cold', 'flowing'], en: 'a short shoulder cape over a fitted sleeveless bodysuit and wide flared trousers', exposure: 'the bodysuit cut into a deep neckline with natural cleavage, bare arms below the cape' },
      swim_wrap: { ko: '수영복 랩스커트형', tags: ['sea', 'bold', 'playful'], en: 'a sculpted one-piece swimsuit under an open sheer wrap skirt, flat sandals', exposure: 'the swimsuit cut into a deep neckline with natural cleavage and high at the hips, the sheer wrap open over bare legs' }   /* 2026-12-13 신수 쉰 — 세계 100칸, 34 갈래 넘게 */
    }
  };

  function fill(t, c) { return String(t).replace('{c}', c); }

  /* 가슴 재단 — 안마다(worlds.<세계>.look.chest · alt.chest). 비었거나 cleavage 면 노출 글 그대로, underboob · sideboob 이면
     노출 글에서 「(natural) cleavage」 가 든 첫 마디(메카는 「with cleavage」)(쉼표 · 세미콜론 · 줄표로 나눔)를 아래 글로 바꾸고 그 뒤 꼬리는 살린다.
     2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」(다섯 공방 같은 글) */
  var CHEST = {
    cleavage: { ko: '가슴골', en: '' },
    underboob: { ko: '언더붑', en: 'the top cut short at the underbust, the soft lower curve of her bust showing beneath its edge, no cleavage line', window: 'an underbust opening, the lower curve of her bust showing below the plate edge, no cleavage line' },
    sideboob: { ko: '사이드붑', en: 'the top open at both sides from the underarm, showing the side curve of her bust, no cleavage line', window: 'side openings from the underarm, the side curve of her bust showing, no cleavage line' }
  };
  /* 가슴 창(갑옷 · 메카 「… window with (natural) cleavage」)은 창 자리만 window 글(명사구)로 바꿔 앞뒤 말(「open by design at」 · 「and at …」)을 살린다.
     그 밖엔 마디 앞을 en 으로, 꼬리 「framed by …」 · 「and …」 는 쉼표로 잇는다(2026-12-09 사용자 「응 메카 줄 다듬어줘」) */
  var WINDOW = /(?:an? )?(?:deep )?(?:open )?(?:plunging )?(?:diamond )?(?:neckline |chest )?window\b[^,;]*?(?:natural )?cleavage(?: framed by the chest plates)?/;
  function chestCut(text, cut) {
    var C = cut && cut !== 'cleavage' && CHEST[cut];
    if (!C || !text) return String(text || '');
    var parts = String(text).split(/(,|;| — )/), i, m, w, tail;
    for (i = 0; i < parts.length; i += 2) {
      m = /(?:natural )?cleavage/.exec(parts[i]);
      if (!m) continue;
      w = WINDOW.exec(parts[i]);
      if (w && C.window) {
        tail = parts[i].slice(w.index + w[0].length);
        parts[i] = parts[i].slice(0, w.index) + C.window + tail.replace(/^ and /, ', and ');
      } else {
        tail = parts[i].slice(m.index + m[0].length);
        parts[i] = parts[i].match(/^\s*/)[0] + C.en + tail.replace(/^ framed by (.+)$/, ', $1 framing it').replace(/^ and at /, ', ').replace(/^ and /, ', ');
      }
      return parts.join('');
    }
    return String(text);
  }


  return { AGE: AGE, FACE: FACE, FACE_FIELDS: FACE_FIELDS, BODY: BODY, BODY_TAIL: BODY_TAIL, HAIR: HAIR, BANGS: BANGS, SIL: SIL, CHEST: CHEST, fill: fill, chestCut: chestCut };
});
