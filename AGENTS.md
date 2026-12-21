# 작업 지침

## 코스튬 목록 현재 규칙(2026-12-07)
게임·애니 코스튬은 공방의 성인 인물이 자신의 얼굴과 몸으로 입는다. `data/game-cosplay.json` · `data/anime-cosplay.json`의 캐릭터별 `modest` 지정은 모두 제거했다. 모든 목록 항목은 일반 의상·자세·프롬프트 규칙을 따른다. `modest_ok`는 재단 분류와 선택 무게에 쓰는 별도 필드이며 캐릭터 제한이 아니다. 옛 기록용 호환 코드·검사 자료는 현재 목록의 제한 근거로 쓰지 않는다. 원본은 game-atelier, 사본은 pkm·element·sam·city·bestiary에 동기화한다.

코스튬 의상 구조(2026-12-07): 활성 재단 21개 → 실제 후보 65개. 새 계획은 `cosplay.outfit` 스냅샷과 `item`을 함께 보존한다. 예전 세 수영복 재단은 기록용으로 유지하고 새 선택은 `swim`으로 통합한다. 원본·파생 데이터는 game-atelier `tools/cosplay-outfits.cjs sync`로 다섯 공방에 동기화하며 일반 의상은 건드리지 않는다. 세부 계약은 `../game-atelier/docs/COSPLAY_OUTFITS.md`.

**신수 공방(bestiary-atelier)** — 세계 신화 · 전승의 신수 여든을 성인 여성 한 사람으로 의인화해, 같은 사람을 여섯 세계(전승 · 판타지 · 스팀펑크 · 사이버펑크 · 메카 · 솔라펑크)에 세우는 도감 공방. 2026-12-04 구미호 · 유니콘 시험 그림에서 설계 · 화풍을 정하고 세웠다.
설계: `docs/superpowers/specs/2026-12-04-bestiary-atelier-design.md` · 계획: `docs/superpowers/plans/2026-12-04-bestiary-atelier.md` — 일하기 전에 둘 다 읽는다.

2026-12-21 신수 여든(동쪽 47종) — 세계마다 160칸. 실루엣 상한은 전승 네 번(47 갈래), 다섯 세계 다섯 번(34~35 갈래). 전승 옷은 `tools/look-spread.py`의 `LORE_V1` · `LORE_V2`에 두 안을 고정한다.

## 먼저 읽을 것

| 문서 | 무엇 |
|---|---|
| 이 문서 | 규칙과 자리 |
| 설계 · 계획 | 정한 것과 남은 Task |
| `IMAGE_RULES.md` | 그림 만들기 · 이름 · 올리기 — 그림 작업 전에 |
| `docs/PATCH.md` | 무엇을 고쳤나(아래 규칙 5) |
| `docs/NEW_CREATURE.md` | 새 신수를 넣는 차례 — 고르는 기준 · 고정 값 · 설계표 · 일상컷 · 검사 · 지난번에 걸렸던 것(GPT · Claude 공통) |

## 자리

| 무엇 | 파일 |
|---|---|
| 설계표 | `data/bestiary-design.json` — 세계 사전 여섯 · 신수(한 사람 × 여섯 세계) |
| 검사기 | `tools/bestiary-design.py check` |
| 외형 · 실루엣 낱말 | `lib/look-bestiary.js` — 얼굴 다섯 칸 · 몸 · 머리 모양 · 앞머리 · 세계별 실루엣(노출 포함) |
| 나누기 | `tools/look-spread.py` — 빈 칸만 고르게 채운다(`--check` 는 쓰인 수만) |
| 조립기 | `lib/prompt-bestiary.js` — `PromptBestiary.build(D, 신수, 세계, 안)` → `{ text, sections, missing }` · 안은 1(look) · 2(alt) |
| 화면 | `index.html` · `lib/dex.js` · `lib/bestiary.css` — 도감(신수 카드 → 여섯 세계 · 지시문 복사 · 세계 그림 + 일상컷 칸) · 크게 보기(‹ › · 좌우 화살표 · 밀기 · Esc · 주소 `&p=<파일>`) · 즐겨찾기 `lib/favorites.js`(style-atelier `shared/` 사본 — 손으로 고치지 않는다, `a: bestiary`) · 설명 `lib/cnote.js`(공방 모음 `cnote.js` 사본) |
| 일상컷 색인 | `tools/casual-index.cjs` → `data/casual-index.json`(크게 보기 · 공방 모음 즐겨찾기의 한글 설명 — 등록 워크플로가 매시 쓴다) |
| 낱말 | `lib/words.js` — 화면에 나오는 말 |
| 그림 | GPT 세션 차례 `docs/GPT_WORLD.md` · `tools/prompt-pack.cjs`(지시문 묶음 · GPT 설계 검사 · 올리기) · `tools/api-draw.cjs`(시트, API 로 그릴 때만) · `tools/register-images.py` → `data/img.json`(워크플로 `register-images.yml`) · 그림 저장소 `../bestiary-atelier-img`(기록 · 옛 그림) · `../bestiary-atelier-img-2`(2026-12-09 ~ 12-14 그림, 닫힘) · `../bestiary-atelier-img-3`(2026-12-14 ~ 12-19 그림, 닫힘) · `../bestiary-atelier-img-4`(새 그림, 2026-12-19) |
| 일상컷 계획 | `tools/casual-plan.cjs` — 신수 × 세계 열한 장 + 90번(`--check` 검사), 규칙은 `IMAGE_RULES.md` 4 |
| 일상컷 지시문 | `lib/prompt-casual-bestiary.js`(조립 · 표지 줄 · 신수 장소를 트리에 붙임) · `lib/casual-text.js`(일상컷 글 · SIGN) · 공용 트리 `lib/casual-tree.js` · `lib/casual-tree-v2.js`(화풍공방 shared 사본) |
| 일상컷 표 | `data/bestiary-casual.json`(장소 묶음 — 세계 목록은 세계마다 24~25 · 전승 31(지역 `regions`) · 일반 장소 세계 글 `general_worlds`(트리 일반 장소 212곳의 판 · 스 · 사 · 메카 · 솔라펑크 글, 트리에 없는 세계만 — 도시와 같이 쓰는 트리 표는 손대지 않는다) · 숨기 · 금지 낱말 · 비슷한 장소 묶음 `similar_places` · 반복 줄이기 `variety`(자세 꼴 · 쏠림 상한 · 보조 축 · 장소 세부 조각 `place_parts` — 장소 줄 `parts` · `tree_parts`, 2026-12-17 5단계) · 신수 칸: 땅 · 표지 · 숨기 · 전승의 땅 · 인물 사건) · `data/casual-own.json`(90번) · `data/casual-tree.json` · `data/casual-tree-v2.json` · `data/world-props.json` · `data/game-cosplay.json` · `data/anime-cosplay.json`(game-atelier 사본) |
| 일상컷 올리기 | `tools/prompt-pack.cjs stage-casual` → 둘째 그림 저장소 `img/…_f_casualN.webp` · 첫째 `records/<신수>/<세계>-casualN.<화풍>-ui.json` → `data/img.json` `byForm.<세계>.casual` |
| 패치 기록 | `docs/PATCH.md` · `lib/patch.js` |
| 검사 | `tests/patch.cjs` · `tests/prompt-bestiary.cjs` · `tests/design.cjs` · `tests/screen.cjs` · `tests/prompt-pack.cjs` · `tests/casual-plan.cjs`(일상컷 계획 · 지시문) · `tests/casual-tables.cjs`(일상컷 표) |

## 지켜야 할 것

### 1. 한 신수 = 한 사람, 세계는 여섯
세계 열쇠는 정확히 `lore` · `fantasy` · `steampunk` · `cyberpunk` · `mecha` · `solarpunk`. 같은 신수가 여섯 세계 모두에 두는 것은 **나이(`look.age`) · 머리 특징(`hair_feature` — 「{main} hair … {accent} …」 꼴, 색은 비워 둔 자리) · 성격 · 기본 표정 · 얼굴 계통(`people`) · 얼굴 금지(`avoid_face`)** 뿐이다(사용자 2026-12-06 「나이랑 머리특징(안쪽에 색처럼), 성격, 기본표정,얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게 하고 싶어. 머리특징 안쪽색도 다르게」). 나머지 그 사람은 세계마다 `worlds.<세계>.person` — 얼굴 다섯 칸 · 몸 · 눈색 · 입술 · 피부 · 표(`mark`, 골라 씀) · 체격 · 머리색(`hair.main` · `hair.accent`). 전승이 바탕이고, 다섯 세계는 저마다 얼굴 두 칸(돌아가며)과 몸이 전승과 다르다(`tools/look-spread.py` 가 빈 칸만 채운다). 세계마다 바뀌는 것은 그 밖에 실루엣 · 머리 모양 · 앞머리 · 옷 세부 · 장면 · 표지다.

### 1-1. 외형 · 실루엣은 낱말 표에서 고르게(2026-12-04 사용자 「실루엣이랑 외형 고르게 먼저 만들어줘」)
- 얼굴 다섯 칸(얼굴형 · 눈 · 눈썹 · 코 · 입술)과 몸은 세계마다 `worlds.<세계>.person` 에(홑꺼풀 `monolid` 는 동쪽 신수만), 세계마다 두 안 — 1안 `worlds.<세계>.look` · 2안 `worlds.<세계>.alt` 에 실루엣(`sil`) · 머리 모양(`hair`) · 앞머리(`bangs`). 낱말은 `lib/look-bestiary.js` 한 곳, 손으로 문장을 쓰지 않는다.
- 값은 `tools/look-spread.py` 가 나눈다 — 가장 적게 쓰인 것, 실루엣은 신수 결(`mood`)과 태그가 맞는 것. 실루엣 표는 2026-12-07 세계마다 20~23 갈래로 늘렸다(사용자 「신수쪽은 설계를 따로하는데 그 기준값을 두고 분배하는거 아니야? 그 기준값이 부족하지않아?」 — 10~12 갈래에 20 칸이라 모두 두 번씩 쓰였다). 2026-12-12 신수 마흔(세계 80칸)에 맞춰 세계마다 27~29 갈래로 다시 늘렸다(사용자 「실루엣 꼴 새로 늘려줘」 — 전승 여덟 · 판타지 · 스팀펑크 · 솔라펑크 다섯~여섯 · 사이버펑크 여섯 · 메카 일곱). 넘친 칸은 새 신수 칸만 옮겼다. 2026-12-13 신수 쉰(세계 100칸)에 맞춰 또 늘렸다 — 전승 37(사리 · 나선 숄 · 부부 · 도롱이 치마 · 벨트 플래드 · 트임 소매 · 페플로스 · 스목) · 판타지 35 · 스팀펑크 35(내열 가죽 작업복 포함) · 사이버펑크 35 · 메카 34 · 솔라펑크 34. look-spread 는 덜 쓴 꼴을 먼저 주므로 새 신수에 새 꼴이 몰린다 — 역할 · 장면과 안 맞는 칸(열대 다리 기사에 극지 털옷 등)과 지닌 망토 위에 망토 실루엣이 겹치는 칸은 손으로 다시 짝지었다. 2026-12-16 신수 예순(세계 120칸, 사용자 「동아시아 위주로 10종 추가해줘」) — 다섯 세계 실루엣 상한은 네 번(120칸 ÷ 갈래 수 올림). 전승은 같은 날 동아시아 꼴 아홉을 더해 46 갈래 · 상한 세 번(사용자 「동아시아 전승 실루엣이 많이 모잘라?」 → 「응 늘려줘」 — 동쪽 신수가 전승 120칸 가운데 56칸인데 맞는 꼴이 다 차서 사리 · 통옷 · 나선 숄 꼴을 빌려 쓰고 있었다): `open_coat_shorts`(한텐 · 핫피에 짧은 하의) · `jacket_full_skirt`(짧은 저고리 · 풍성한 긴 치마 — 한복 · 유군 · 명대 오군) · `jacket_trousers`(저고리 · 통 넓은 바지) · `great_sleeve_robe`(원삼 · 대수삼 · 우치카케 같은 큰 소매 겉옷) · `wound_robe`(곡거 — 감아 여민 긴 옷) · `belted_po`(띠 두른 긴 포 · 속치마) · `kosode_obi`(고소데 · 넓은 오비) · `off_sleeve_robe`(한쪽 소매 벗은 추바) · `padded_coat`(솜 누비 겉옷). 옮긴 것은 그림 없는 새 열 종의 19칸뿐이다. 새 신수를 사본 여러 벌에서 따로 설계해 합치면 덜 쓴 꼴 · 얼굴이 같은 값으로 몰린다 — 합친 뒤 실루엣은 세계마다 남은 자리(상한 − 쓴 수)에 역할 · 장면을 보고 손으로 짝짓고, 얼굴은 새 칸만 다른 신수와 셋 이상 다르게 다시 푼다. `look-spread.py --respread [--dry]` 는 실루엣만 다시 나눈다 — 고른 그림이 있는 안(`data/img.json` ours1 · ours2)은 그대로, 전승은 옷 글에 맞춘 LORE_V1 · LORE_V2, 나머지는 한 세계에 한 번씩(결이 맞게). 새 꼴은 겉모양(재단 · 길이 · 부피 · 겹 · 갑옷 덮는 자리)이 달라야 하고 장식 · 솔기 · 마감 · 재질 차이는 새 꼴이 아니다. 전설이 정한 값만 PINS · LORE_V1 · LORE_V2 · LONG 으로 박는다. 새 신수를 더하면 빈 칸만 채운다.
- **새 신수 · 새 칸 규칙**(2026-12-10 사용자 「얼굴이 제일 크던데 난. 우리쪽 설계에 각진 얼굴이나 과장된 표정등이 나오던데」 → 그날 고른 그림 없는 칸을 고침 → 「신수공방에도 추가 하는 신수가 있으면 조정한 내용 반영 같이 할 수 있게 해줘」): 지금 판 · 2.5 판(`DRAWN_STYLES`)에 그림이 하나도 없는 신수 · 세계는 — 얼굴형에 각진 · 긴 것(`soft_square` · `diamond` · `long` — `FACE_HARD`) 없이(둥근 · 타원 · 하트 · 작은 · V 라인), 기본 표정(`expression`)은 과장 없이(다문 입 옅은 미소 · 차분한 눈 — `EXAGGERATED`: 히죽 · 비웃음 · 사나움 · 장난기 · 크게 웃음 · 입 벌림 등 없음), 자세는 서 있는 고정(`POSE`)에 손 글(`held` · `alt.held`)이 두 손 다 하는 일, 2안은 역할 · 손 · 장면 · 빛(`alt.role` · `alt.held` · `alt.scene` · `alt.light`)을 1안과 다르게 넷 다. `tools/look-spread.py` 가 새 칸에 각진 · 긴 얼굴형을 주지 않고, 검사기(`tools/bestiary-design.py` `new_cell_errors`)가 그림 없는 칸만 오류로 잡는다(그린 칸은 고른 그림이 있어 그대로 — 손 글은 알림).
- 다섯 세계의 노출은 실루엣이 정한다(낱말 표 `exposure`) — 세계 칸 `costume` 은 꼴 없는 세부(재질 · 문양 · 장신구)만. 전승은 그 땅 옷이라 1안 `costume` · `exposure`, 2안 `alt.costume` · `alt.exposure` 를 따로 쓴다.
- 가슴 재단(2026-12-09 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 「모든 공방」): 안마다 `look.chest` · `alt.chest` — `cleavage`(비움과 같다) · `underboob` · `sideboob`. 조립기가 노출 글에서 「(natural) cleavage」 가 든 첫 마디를 `lib/look-bestiary.js` `CHEST` 글로 바꾼다(`chestCut`, 꼬리는 살림 — 다섯 공방 같은 글). `tools/look-spread.py --chest` 가 빈 안에 세계마다 대략 다섯에 하나씩 언더붑 · 사이드붑을 적는다(고른 그림이 있는 안은 비워 둔다, 같은 신수 · 세계 1안 · 2안은 같은 재단이 아니게). 지시문이 낱말 한도를 넘는 안은 `cleavage`(아난시 전승 2안). GPT 설계 주문은 실루엣 노출 글 그대로나 그 글을 가슴 재단으로 바꾼 것 가운데서 고른다(`prompt-pack check`).
- **2안 색 구성**(2026-12-07 사용자 「세계컷 설계 1,2 안의 색상 구성을 다르게 해줘. 삼국공방처럼」 → 「같은 계열 안에서 바꾸기」): 1안은 `colours` 글 그대로, 2안은 `worlds.<세계>.colours_alt` = {main, rest, metal, accent, why} — 조립기 `coloursOf` 가 「<main> as the dominant colour, with <rest>, <metal> trim and small accents of <accent>」 로 싣는다. 삼국 공방 palette_personal 처럼 세 칸(주색 · 금속 · 덧색)이 모두 1안과 다르고(주색 · 덧색은 색 갈래가, 금속은 낱말이), 쓰는 색 · 금속 갈래는 1안 `colours` 글 안에서만(그 신수 · 세계로 읽히게). 1안에 금속이 없으면 metal 도 없다. 우리 2안이 고른 그림인 세계(`data/img.json` design ours2)는 비워 둔다 — 그 2안은 바꾸지 않는다. 그 밖에 비면 검사기가 막는다.
- **2안은 다른 사람**(2026-12-08 사용자 「케릭터 차이가 많이 안보여」 → 「2안 = 다른 얼굴 · 몸」 「머리색도 안마다 다르게」): `worlds.<세계>.alt.person`(얼굴 다섯 칸 · 몸 · 눈색 · 머리색 {main, accent} 는 꼭, 입술색 `lip` · 표 `mark` 는 골라)이 1안 `person` 위에 얹히고(피부 · 체격은 그대로 — 같은 신수), `alt.makeup` 이 2안 화장. 얼굴은 1안과 셋 이상 · 몸 · 눈색 갈래 · 머리 주색 갈래 · 화장이 모두 1안과 다르고, 같은 세계 다른 신수의 1안 · 2안 얼굴과도 셋 이상 다르다. 화장에 입술 말이 있으면 `alt.person.lip` 을 그 색으로(얼굴 줄과 엇갈리지 않게). 얼굴 · 몸 칸은 `tools/look-spread.py` 가 `alt.person` 의 빈 칸을 채운다. 조립기 `personOf(c, 세계, 안)` · `makeupOf` · `faceLine` · `hairOf`. 우리 2안이 고른 그림인 세계(지금 판)는 `alt.person` 을 두지 않는다.
- 검사기가 막는 것: 낱말 표에 없는 열쇠, 한 세계 안에서 얼굴 다섯 칸 가운데 셋 넘게 같은 두 신수 · 같은 머리색, 얼굴 · 몸이 전승과 똑같은 세계, 신수 칸에 남은 옛 꼴(`eye_color` · `hair` …), 한 세계의 1안 · 2안 같은 실루엣, 한 실루엣 세 번(신수가 늘면 세계 80칸 ÷ 실루엣 수 올림) 넘게, 다섯 세계의 `exposure` 칸.

### 2. 전승은 몸, 다섯 세계는 세 표지
- 전승(`lore`)은 그 신수가 전해진 땅 · 시대의 옷과 장면, 몸에 돋는 특징(`traits`)으로 그린다.
- 나머지 다섯 세계는 몸이 사람 그대로다. 신수는 **세 표지** — `head`(머리 장식) · `worn`(입는 장비나 머리 모양) · `weapon`(전설에서 온 무기)으로만 드러난다. 다섯 세계 칸에 몸 특징 칸이 있으면 검사기가 막는다.
- 솔라펑크는 밝은 가까운 미래 — 자연 재료를 공학으로 다듬은 옷(태양광 천 · 기술 니트 · 균사 가죽 · 바이오 수지 · 흰 복합재)과 수직 숲 도시. 시골 · 민속 · 중세 옷은 안 된다(사용자 2026-12-04).

### 3. 화풍은 조립기 한 곳
기본 화풍 열쇠 `bestiary_cine_gloss_r2`(2026-12-08 판 올림 — 사용자 「화풍키 버전 올려서 이전 이미지는 남기고, 신규로 그림 채워 넣을 수 있게」. 화풍 글은 그대로, 2안 · GPT 설계가 다른 사람이 되어 열쇠만 새로. 도감 기본 보기는 지금 판만 — 옛 판은 화풍 고르개로. 「고른 그림」 잠금(검사기 · look-spread)도 지금 판만 센다). 그 앞 `bestiary_cine_gloss`(2026-12-06 사용자 「4 5 6에 화풍도 붙인 내용 바탕으로 바꿔줘. 키값 새로 등록해서 기본 화풍으로 바꿔주고」) — 시네마 반실사 판타지 키 아트 + 피부 광택. **2.5 API 판 `bestiary_api25`**(2026-12-08 사용자 「구미호는 올릴려면 새로 키 만들고 올려야 될거 같아」) — 지시문은 `bestiary_cine_gloss_r2` 글 그대로, `gpt-image-2.5-sunburst` 로 그린 그림만 이 열쇠로 따로 올린다(`tools/api-draw.cjs stage --style bestiary_api25`, 기본 모델이 아닌 그림은 열쇠 없이 안 올라간다). 도감은 화풍 고르개로 본다 — 고른 그림 잠금은 지금 판만 센다. 세계 그림을 고르면 그 세계 일상컷 열두 장(1~11 · 90)은 묻지 않고 바로 그려 올린다(2026-12-08 사용자 「일상컷은 앞으로 물어보지말고 작업 바로해줘」). 글은 `lib/prompt-bestiary.js` 맨 위 상수(STYLE_HEAD · faceStyle · SKIN · STYLE_BODY · STYLE_LIGHT · STYLE_ALONE, 일상컷은 STYLE_CASUAL)에만 있다. 신수마다 바뀌는 것은 얼굴 줄의 `people`(예 Korean) · 재질 줄(`materials`)뿐이다(`sharp` 는 이 화풍에서 쓰지 않는다). 옛 열쇠 `bestiary_paint_gloss`(2026-12-04 「이거 바꾼걸로 가자」 — 손으로 칠한 판타지 + 애니 얼굴)는 올라간 그림 30장 · 일상컷의 이름으로 남는다 — `STYLES` 순서(새 것부터)로 도감이 그 세계의 새 화풍 그림을, 없으면 옛 화풍 그림을 보이고, 등록(`tools/register-images.py`)은 둘 다 적는다. 일상컷은 그 화풍의 세계 그림이 있어야 짠다. 화풍을 바꾸면 열쇠도 새로 짓고 옛 열쇠는 남긴다. 2026-12-04 글로시 림 · 삼국지 · 포켓몬 화풍과 견준 뒤 이 화풍으로 확정(「지금으로 가고 설계를 맞추는게 맞겠다」) — 그림이 마음에 안 들면 화풍보다 설계 글(얼굴 · 몸 · 옷)을 먼저 맞춘다.

### 4. 사람 · 노출 · 그리지 않는 것
- 모두 성인 여성 — 나이는 `look.age` 열쇠(삼국 · 원소 · 도시와 같은 열쇠 · 같은 글, `lib/look-bestiary.js` AGE — 열아홉(성인) · 동안 · 20대 초 · 중 · 후반 …, 글마다 adult). 사용자가 정한 신수는 `age_note`(구미호 · 서큐버스 열아홉), 나머지는 `tools/bestiary-design.py ages` 가 몫(20 · 20 · 25 · 20 · 15%)으로 나눈다. 노출은 과감하게(깊은 목선 · 맨어깨 · 맨허리 · 높은 트임) — 은밀한 부위는 가린다(조립기가 끝말을 붙인다). 어린 말 · 알몸 말은 검사기가 막는다.
- 원작 캐릭터를 다시 그리지 않는다 — 유명 게임 · 애니의 특정 캐릭터 얼굴 · 머리 · 의상을 따라 하지 않는다. 신수마다 얼굴 · 머리를 다르게(검사기가 같은 글을 막는다).
- 읽히는 글자 · 숫자 · 로고 · 워터마크 · 틀은 그리지 않는다.
- 피 · 상처 · 시체 같은 끔찍한 것은 그리지 않는다. 실제 민족의 성스러운 의례 복식을 흉내 내지 않는다.
- 눈 색은 노란 계열(amber · gold · honey · hazel)을 줄인다 — 전승이 꼭 요구할 때만.
- **머리 · 눈 색 고루**(2026-12-12 사용자 「머리색이랑 눈색 많이 안쓴것도 좀 쓰게 바꿔줘. 지금 남은거랑 신규추가에서」): 360 칸을 맨 끝 색 낱말로 세니 머리 주색은 검정 · 갈색 · 흰·은 · 빨강 · 금발, 눈은 갈색 · 초록 · 회색·은 · 파랑 · 호박·금이 85% 남짓이었다. 그림 없는 칸(새 신수 포함)은 1안 · 2안 중 하나 이상이 덜 쓴 갈래 — 머리 회색 · 초록 · 파랑 · 주황 · 보라 · 분홍 · 청록 · 노랑(`RARE_HAIR`), 눈 보라 · 청록 · 빨강 · 분홍 · 주황 · 검정(`RARE_EYE`) — 를 쓰고, 눈에 호박 · 금 · 꿀 · 개암은 없이. 갈래는 글의 맨 끝 색 낱말로 본다(「lilac-grey」 는 회색, 「grey-lilac」 은 보라). 검사기 `new_cell_errors` 가 잡고, `bestiary-design.py colors` 로 다시 센다. 그날 남은 20칸에서 머리 10 · 눈 14 자리를 바꿨다(그린 칸은 그대로).
- **실사로 가지 않는다**(2026-12-04 사용자 「너무 실사로 가면 안될거 같은데」 · 「진한색 입술도 피하는게」) — 얼굴 · 체격 칸에 골격 · 근육 말(angular · sculpted · hollow · high-bridged · squared jaw · deep-set · toned · muscular …)과 진한 입술 색(plum · wine · bronze · deep rose · dark …)을 쓰지 않는다. 검사기가 막는다.
- **어두운 피부엔 도톰한 입술 · 붉은 립 없음(2026-12-07 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아 … 다른 곳도 마찬가지」)** — 피부 글이 deep-brown · dark-brown · bronze · ebony · umber 쪽이면 입술 모양은 `soft_full` · `heart` 말고, 입술 색 · 화장의 입술 말에 red · crimson · coral · berry · wine · plum 같은 붉은 말을 두지 않는다(누드 · 로즈베이지 쪽). `tools/bestiary-design.py check` 가 막는다.

### 5. 고쳤으면 적는다
파일을 고쳤으면 `docs/PATCH.md` 맨 위에 한 칸 적는다. 커밋 메시지로 갈음하지 않는다.

```
## 2026-12-04 · claude · 무엇을 바꿨나
- data/foo.json — 왜 고쳤나
```

날짜는 `2026-12-04` 꼴, 누가는 `claude` 또는 `gpt`, 새 칸이 맨 위로 간다. `node tests/patch.cjs` 가 모양을 본다. html 이 읽는 js · css 를 고치면 `?v=` 를 올린다.

### 6. 화면에 말을 적지 않는다
화면에 나오는 말은 `lib/words.js`. 설계표의 글(신수 이름 · 설명 · 세계 설명)은 자료라서 화면이 그대로 읽는다.

### 7. 그림은 이 저장소에 두지 않는다
그림은 옆 저장소 넷 — 새 webp 는 `bestiary-atelier-img-4/img/`(2026-12-19 부터 — 둘째 `bestiary-atelier-img-2`(약 1.4 GB) · 셋째 `bestiary-atelier-img-3` 은 닫혔다, 교체만), 기록은 `bestiary-atelier-img/records/`(첫 저장소 img/ 는 약 830 MB 로 닫혔다 — 이미 있는 이름의 교체만, 2026-12-09) — 에, 등록은 이 저장소 `data/img.json`. 세계마다 여섯 장(1 · 2 우리 1안, 3 · 4 우리 2안, 5 · 6 GPT 설계)을 GPT 세션이 그려 사람이 고른다 — 차례는 `docs/GPT_WORLD.md`. 원본 PNG 는 어디에도 올리지 않는다.
**API 로 그리는 것은 사용자가 그 신수 · 그 세계를 그리라고 말했을 때만** — 크레딧이 나간다. 도구 · 설계를 준비한 뒤엔 멈추고 묻는다(2026-12-04 허락 없이 구미호 24장을 그렸다가 사용자 「이미지 허락없이 왜 계속 만들어?」).

### 8. 자세 · 손 · 직업컷 글을 같이 본다(2026-12-15 — 사용자 작업 지시문 「자세-모순-고치기」 H-4)
값 하나를 고치면 그 값을 믿고 쓴 다른 글이 안 따라온다(2026-11-23 `kneel_clasp` 를 한 손 무릎으로 바꾸고 직업컷 「hands clasped」 줄이 남았던 것).
- 자세 추천 · 손 · 소품 동작의 값을 바꾸면 그 열쇠를 쓰는 직업컷 줄(`data/casual-own.json` 의 `preset` · `use`)을 다 뽑아 활동 글과 견준다 — `node tests/own-check.cjs`(글 × 추천 대조 · 추천 한글 이름의 방향, 공용 원본 화풍공방 `shared/tests/`)가 잡히는 것을 말한다.
- 직업컷 활동 글은 그 추천의 손 · 자세 · 시선 줄을 옆에 풀어 놓고 쓴다. 두 손으로 일하는 직업은 `sig_work`(쥐는 자리를 장면 메모가 정한다 — 직업컷만), 한 손에 든 물건은 `sig_hold` · `sig_raise` · `sig_low`, 도구를 말하면 `use` 를 꼭 단다.
- 기질 행 · 상황 노출 · 소품 동작을 더하면 같이 나가는 줄(구도 · 손 · PROP)과 한 지시문으로 지어 읽어 본다 — `node tests/pose-scan.cjs`(뒤 3/4 반응 손 · 반응 방향 · 직업컷 반응 손 · 뒷모습 상황 · 옆모습 카메라 쪽 동작 · 「이것만 든다」 — 공용 원본).
- **방향형 컷**(2026-12-17 사용자 「캐릭터 외형과 화풍은 엄격하게 고정하고, 장면 연출은 생성 모델에 좀 더 자유를 주는 방향」 → 「응 4단계도 진행해줘」): 판 2 새 컷 가운데 고정형(사건 · 90번 · 무기 손질 · 자유 설계 · 두 손 소품 동작 · 표 `variety.staging` 의 운동 · 구도 못박기 · 트임 · 역광)이 아닌 컷은 `scene.staging: 'free'` — 지시문엔 두 손 · 다리 · 받침 줄 대신 MOMENT(손동작이 뜻인 추천을 어느 손인지 말하지 않고) · STAGING 한 줄, PROP 은 「무엇을 든다」 만(「그것만 든다」 없음 — 시키지 않은 작은 물건은 막지 않는다). 묶음 안의 다양성은 계획기가 쥔다 — 그 컷의 몸 방향 · 머리 · 카메라 · 시선은 추천 값이 아니라 `stagize` 가 엔진 검사 · 묶음 규칙 · 쏠림 상한 안에서 다시 뽑는다. 그러니 방향형 컷의 손 값을 고쳐도 손 줄 모순은 없지만, 손 표에 새 값을 더하면 순간 글(`no_moment_hands` · `moment_en`)이 읽히는지 본다(`tests/casual-plan.cjs` · `tests/pose-scan.cjs` G).

- **장소 세부 조각**(2026-12-17 5단계): 장소 글을 조각(`parts` — 필수 · 공간 구조 · 선택 요소)으로 나누면 자세 · 사건이 기대는 물건이 선택 요소로 빠질 수 있다 — 계획기가 그 컷이 쓰는 장소 특징(표 `variety.place_parts.feature_words`)과 사건 · 순간 · 숨기 글에 이름이 나온 선택 요소를 늘 싣지만, 특징 낱말에 없는 이름(새 받침 · 새 특징)을 쓰면 `feature_words` 에도 더한다.

## 검사

**검사는 `node tools/check.cjs` 한 줄로, 일 한 묶음이 끝났을 때 한 번만**(2026-12-15 사용자 「검사 비율 줄여줘」). 바꾼 파일(origin/main 과 견줘 커밋한 것 + 아직 안 한 것)에 걸린 검사만 골라 돌리고, 같은 입력으로 이미 통과한 검사는 건너뛴다. 무거운 검사(`tests/check.json` 의 `heavy`)는 바뀐 파일의 짝일 때만 돌고 나머지는 「미룸」 줄에 이름만 찍힌다 — 그 부분을 크게 고쳤을 때만 `--heavy`, 여러 공방의 구조를 바꿨을 때만 `--all`. 무엇이 걸리는지만 보려면 `--list`. 고치는 중간마다 돌리지 않고, 아래 목록을 줄줄이 돌리지 않는다(아래는 「무슨 검사가 있나」 목록이다). 지시문 글 몇 마디만 바꿨으면 검사 없이 바뀐 지시문을 뽑아 본다. 새 검사가 10초를 넘기면 `tests/check.json` 의 `heavy` 에 적는다. `tools/check.cjs` 는 화풍공방 `shared/tools/` 의 사본이라 여기서 고치지 않는다.
