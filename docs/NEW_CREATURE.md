# 새 신수 넣기 — 작업자 지시문

사용자 2026-12-18 「이번엔 gpt 한테 맡겨볼려고 하는데」 → 「응 작업자 지시문 만들어서 넣어줘」. 신수를 더할 때(GPT · Claude 어느 세션이든) 이 차례대로 한다. 규칙 원문은 `AGENTS.md` 「지켜야 할 것」 1 · 1-1 · 2 · 4 · 8 과 `IMAGE_RULES.md` 4절 — 이 문서는 그 차례와 걸리는 곳을 모은 것이다. 규칙이 서로 다르면 `AGENTS.md` 가 이긴다.

**검사가 통과할 때까지 고친다.** 대부분의 규칙은 `tools/bestiary-design.py check` 와 검사 파일이 잡는다. 그림은 그리지 않는다(그리기는 사용자가 신수 · 세계 · 장 수를 말했을 때만).

## 0. 먼저 읽을 것
1. `AGENTS.md` 전부, `IMAGE_RULES.md` 4절(일상컷).
2. 본보기 — `data/bestiary-design.json` 의 `dokkaebi` · `kappa` · `samjoko` 칸을 **통째로**(파이썬으로 뽑아서). 모든 칸의 글 길이 · 말투 · 구체성을 여기에 맞춘다.
3. `data/bestiary-casual.json` 의 `creatures.kappa`(땅 · 표지 · 숨기 · 전승의 땅 · 사건) · `heritage`, `data/casual-own.json` 의 `note` 와 `cards.kappa`(90번 직업컷).
4. `lib/look-bestiary.js` — `SIL`(세계별 실루엣) · `HAIR` · `BANGS` · `BODY` · `FACE` · `CHEST` · `AGE`.
5. `docs/PATCH.md` 의 「2026-12-16 · claude · 신수 열 더」 · 「동아시아 전승 실루엣 여덟 더」 칸 — 지난번에 무엇을 하고 어디서 걸렸나.

JSON 은 파이썬으로 읽고 쓴다(`json.dump(…, ensure_ascii=False, indent=1)` + 끝 줄바꿈 — 세 파일 모두 이 꼴). 이미 있는 신수 칸은 한 글자도 바꾸지 않는다.

## 1. 어떤 신수를 고르나
- **이미 있는 것과 꼴이 안 겹치게.** 지금 백스물 종 — 목록은 `README.md`. 뱀 · 용(청룡 · 나가 · 백사 · 닌키 난카 · 멜뤼진), 새(주작 · 가릉빈가 · 피닉스 · 텐구 · 썬더버드 · 페리 · 삼족오 · 학 아내), 물의 신수(세이렌 · 셀키 · 루살카 · 엔칸타두 · 켈피 · 갓파 · 용문 잉어 · 운디네), 날씨 · 하늘 정령(실프 · 운사 · 한발 · 아메온나), 나무 정령(고다마 · 훌드라 · 모란 화요 · 기지무나), 사자 · 범 꼴 수호수(해태 · 라마수 · 그리핀 · 백호 · 설사자)는 이미 많다 — 같은 갈래를 또 넣으려면 역할을 뚜렷이 다르게 잡는다.
- **전승이 실제로 있고 근거 주소를 달 수 있는 것.** `summary` 는 알려진 내용만(지어내지 않는다). `src` 는 실제로 있는 https 위키백과 주소 — 그 전승을 다룬 문서만. 한국어 문서가 없으면 엉뚱한 문서(동물 · 영화 · 국기)를 달지 말고 영어 문서 하나만.
- **상징을 세 표지로 옮길 수 있는 것** — `head`(머리 장식) · `worn`(입는 장비) · `weapon`(전설에서 온 무기).
- **빼는 것** — 시체 · 피 · 상처가 핵심인 것, 읽히는 글씨(부적 등)가 핵심인 것, 실제 민족의 성스러운 의례 복식 · 지금도 섬기는 신. 얼굴은 끝까지 사람이다.
- 사용자가 갈래 · 지역 · 수를 말했으면 그대로. 고른 까닭과 뺀 후보를 패치 기록에 적는다.

## 2. 신수마다 고정하는 값(맨 위 칸)
`key`(소문자 · 숫자 · `_`) · `ko` · `origin` · `region`(east · west · south · mideast · africa · americas · oceania) · `people`(얼굴 계통) · `mood` · `second` · `avoid_face` · `summary` · `sign` · `src` · `intro` · `look`(`{"age": …, "v": 2}` — v 2 는 외형 글 2판, 새 신수는 꼭) · `hair_feature`(「… {main} hair … {accent} …」 꼴) · `personality` · `expression` · `worlds`.
- `mood` 는 열셋 가운데 셋: trick · elegant · agile · noble · flowing · fierce · dark · regal · sea · playful · bold · warrior · cold.
- **나이 몫** — 전체 수의 19세 20% · 동안 20% · 20대 초 25% · 중 20% · 후 15%(`nineteen` · `baby_faced` · `early_20s` · `mid_20s` · `late_20s`). 지금 백스물 종은 24 · 24 · 30 · 24 · 18. 새로 넣는 수를 더한 목표에 맞춰 직접 박고 `python3 -I -X utf8 tools/bestiary-design.py ages --dry` 가 「바꾼 신수 0」 이어야 한다(`--dry` 없이 돌리지 않는다). 열 종을 더하면 다섯 나이대에 둘씩.
- `expression` 은 과장 없이(다문 입 옅은 미소 · 차분한 눈). 결이 fierce 여도 히죽 · 비웃음 · 사나움 낱말은 검사가 막는다.
- `intro` · `personality` · `hair_feature` 는 모든 지시문에 들어간다 — **짧게**(낱말 상한 4절).
- 사건 열쇠 앞머리(예: `kpa_`)는 다른 신수와 안 겹치게.

## 3. 설계표 — 여섯 세계 × 두 안
세계 열쇠는 `lore` · `fantasy` · `steampunk` · `cyberpunk` · `mecha` · `solarpunk`.
- **전승(`lore`)** — 그 땅 · 그 시대의 일상 · 궁중 · 민속 옷과 장면, 몸에 돋는 특징 `traits`(작고 곱게 — 징그러운 몸 · 동물 얼굴 없음). 1안 `costume` · `exposure`, 2안 `alt.costume` · `alt.exposure` 를 따로 쓴다. 전승 실루엣(`look.sil` · `alt.sil`)은 **쓴 옷 글에 맞는 열쇠를 직접 고른다**(`SIL.lore` — 1안 · 2안 다르게).
- **다섯 세계** — 몸은 사람 그대로, 신수는 세 표지로만. `exposure` 칸 없음(실루엣이 정한다). `costume` 은 꼴 없는 세부(재질 · 문양 · 장신구)만 — 옷의 꼴 말을 쓰지 않는다. 무기 글에는 무기 낱말이 꼭 들어간다. 솔라펑크는 밝은 가까운 미래(시골 · 민속 옷 금지).
- **역할** — 세계마다 다른 직업 · 장면. 2안(`alt.role` · `held` · `scene` · `light`)은 1안과 넷 다 다르다. `held` · `alt.held` 는 두 손이 다 하는 일(오른손 · 왼손 각각).
- **2안은 다른 사람** — `alt.person`(얼굴 · 몸 · 눈색 · 머리색) · `alt.makeup`. 2안 색 구성 `colours_alt` {main, rest, metal, accent, why} 는 1안 `colours` 글의 색 계열 안에서 주색 · 금속 · 덧색 셋 다 1안과 다르게.
- **색** — (신수, 세계)마다 1안 · 2안 중 하나 이상은 머리 주색이 덜 쓴 갈래(회색 · 초록 · 파랑 · 주황 · 보라 · 분홍 · 청록 · 노랑), 눈색이 덜 쓴 갈래(보라 · 청록 · 빨강 · 분홍 · 주황 · 검정). 눈에 호박 · 금 · 꿀 · 개암 없음. 갈래는 글의 **맨 끝 색 낱말**로 읽힌다. 한 세계 안에서 머리색 짝이 다른 신수와 글자까지 같으면 안 된다 — 그 신수의 색 주제에서 나온 구체적인 이름을 쓴다.
- **사람 규칙** — 모두 성인 여성. 노출은 과감하되 은밀한 부위는 가린다. 실사로 끄는 말(angular · sculpted · toned …) · 진한 입술색 · 금지 낱말(girl · child · kid · teen · nude · naked … — 「kid leather」 도 걸린다) 없음. 읽히는 글자 없음(두루마리 · 깃발은 「without writing」). 어두운 피부엔 도톰한 입술 · 붉은 립 없음.
- **직접 쓰지 않는 칸** — 얼굴 다섯 칸 · 몸 · 다섯 세계의 실루엣 · 머리 모양 · 앞머리 · 가슴 재단은 비워 두고 도구가 채운다:
  ```
  python3 -I -X utf8 tools/look-spread.py
  python3 -I -X utf8 tools/look-spread.py --chest
  ```
  채워진 뒤 **역할 · 장면과 어긋난 실루엣**(추운 장면에 수영복, 지닌 망토 위에 망토 꼴)은 그 세계에서 덜 쓰인 다른 열쇠로 손으로 바꾼다(`look-spread.py --check` 가 쓰인 수를 보여 준다).
- **실루엣 상한** — 한 실루엣은 세계마다 「신수 수 × 2 ÷ 갈래 수 올림」 번까지(백스물 종 — 전승 4번 · 다섯 세계 6번. 다섯 세계에 남은 자리는 세계마다 서른이고 거의 다 한 번씩이라, 열 종을 더 넣고 나면 꼴을 늘려야 한다. 2026-12-25 다섯 세계를 45 갈래로 늘려 세계마다 270자리 — 신수 135종까지. 2026-12-27 전승을 72 갈래로 늘려 288자리 — 신수 144종까지). 신수가 늘면 칸이 늘어 상한 계산이 바뀐다. 맞는 꼴이 다 찼으면 안 맞는 꼴을 빌려 쓰지 말고, 사용자에게 꼴을 늘릴지 묻는다(2026-12-16 동아시아 전승 꼴이 모자라 사리 · 통옷 꼴을 빌려 썼다가 꼴 여덟을 더했다).

## 3-1. 글 분량 · 틀 글 — 검사가 막는다(2026-12-18)
검사를 통과하는 가장 짧은 글을 쓰지 않는다. 2026-12-18 에 들어온 열 종이 검사는 다 통과했는데 장면 · 빛 · 역할이 한 구절이고 옷 글이 세계마다 같은 문장에 낱말만 갈아 끼운 꼴이라, 그리면 신수끼리 옷과 장면이 비슷해진다.
- **칸마다 낱말 수**(아직 그림이 없는 신수 — `tools/bestiary-design.py` `THIN_MIN`): 역할 7 · 손 14 · 옷 16 · 장면 18 · 빛 8 낱말 이상. 이건 바닥이다 — 본보기는 역할 13 · 손 27 · 옷 31 · 장면 36 · 빛 19 낱말쯤이다. 역할은 「누가 · 어디의 · 무엇을 하는」, 장면은 건물 · 물건 · 뒤 배경, 빛은 시간과 빛이 닿는 곳까지.
- **틀 글 금지**: 같은 세계 · 같은 칸(옷 · 재질 · 장면 · 빛)에서 여섯 낱말 구절을 다른 신수 여럿과 같이 쓰면 막힌다(신수마다 열둘까지 — 옛 예순은 많아야 다섯). 「silk and leather, … small matching clasps and contrasting edge bindings」 같은 공통 문장을 두고 낱말만 바꾸지 말고, 그 신수의 전승에서 나온 재질 · 문양 · 물건 · 색 이름으로 칸마다 새로 쓴다. 전승 옷 글은 실루엣 글을 옮겨 적지 않는다 — 옷감 · 색 · 무늬 · 장신구 · 신발을 적는다.
- **일상컷**(`tests/casual-tables.cjs`): 사건 글 18 낱말 · 전승의 땅 글 13 낱말 이상(본보기 33 · 28). 사건은 무슨 일이 왜 벌어졌고 그녀가 지금 무엇을 하고 있는지, 땅은 그곳에 무엇이 있는지.

## 4. 지시문 낱말 상한 1050
세계컷 지시문은 장마다 1050 낱말 안(`node tests/prompt-bestiary.cjs`). 전승이 자주 넘는다 — 넘으면 뜻은 두고 겹치는 말을 걷는다(옷 · 장면 · 재질 · 특징 · 제약 글, 그리고 모든 장에 들어가는 소개 · 성격 · 머리 특징).

## 5. 일상컷 쪽
- `data/bestiary-casual.json`
  - `creatures.<key>`: `land_en` · `sign_en` · `hide`{`conceal`,`giveaway`} · `lore_land` 여덟 곳(`base` 는 트리에 있는 장소 열쇠) · `events` 열둘 안팎(전설에서 나온 일 — `kind` · `exprs` · `frames` · `places` 는 표에 실제로 있는 값만, `types` 는 `["<key>"]`).
  - `creatures.<key>.home`: 신수별 장소(2026-12-28 새 열 종부터) — 다섯 세계(전승 말고)마다 네 곳 이상 `{ key, ko, base, en, indoor?, hide?, gear? }`. 도시 공방 생활 장면의 신수판이다: 그 신수의 전승과 그 세계에서 맡은 일(설계표 `role` · `scene`)에서 나온, 그녀가 실제로 드나들 곳. 물가 하나(수영복 칸) · 쉬는 곳 · 사람 많은 곳(`hide`) · 일터나 바깥을 섞고, 여섯 세계에서 같은 곳을 옷만 갈아입히지 않는다. 글은 18 낱말 이상, 무엇이 있는지 여섯 가지 안팎(앉거나 기댈 것 하나는 꼭), 그 세계 금지 낱말 없이. 어울리는 자기 사건(`events[].places`)에 `hm_<key>_<세계>_<k>` 를 넣고, 세계 목록 · 일반 장소와 같은 곳으로 보이면 `similar_places` 에 묶는다.
  - `heritage.creatures.<key>`: 고향 옷 묶음(korea · china · japan … 없으면 `[]`).
  - `places.world.lore` 의 일반 전승 장소 — 같은 지역 신수가 붙은 곳의 `creatures` 목록에 더한다(동쪽: `mountain_shrine` · `village_well` · `bamboo_grove`).
  - 계절이 뜻인 사건(설 · 눈 · 한여름)은 그 계절로 묶는다(`cseason`, 장소 `seasons`).
- `data/casual-own.json` 의 `cards.<key>` — 90번 직업컷 여섯 세계(`job_ko` · `base` · `place` · `activity` · `preset` · `use` · `ofam` · `prop` · `outfit`{bold · moderate · low}).
  - **여섯 세계의 `preset` 은 서로 다 다르다.** 그 `base` 장소에서 되는 자세만. 앉기 · 쪼그리기는 계획기에서 깨지는 칸이 많다 — 서기 · 가장자리 자세와 `sig_*` 가 안전하다.
  - 활동 글은 그 자세 추천의 손 · 자세 · 시선과 모순 없이(두 손으로 일하면 `sig_work`, 한 손에 든 물건은 `sig_hold` · `sig_raise` · `sig_low`, 도구를 말하면 `use`).

## 6. 마무리
- `tools/look-spread.py` 의 `LORE_V1` · `LORE_V2` 에 새 신수의 전승 1안 · 2안 실루엣을 적는다(`--respread` 가 옷 글과 다른 꼴로 바꾸지 않게).
- `README.md` 의 이름 목록과 수, `index.html` 의 `DESIGN_V` 를 하나 올린다(`lib/look-bestiary.js` 를 고쳤으면 그 `?v=` 도), `AGENTS.md` 의 신수 수.
- `docs/PATCH.md` 맨 위(머리말 아래 첫 `##` 자리)에 한 칸 — 사용자 말 인용, 고른 신수와 까닭, 파일마다 무엇을.

## 7. 검사(다 통과할 때까지)
```
python3 -I -X utf8 tools/bestiary-design.py check      # PASS, 새 신수에 대한 「알림」 도 0
python3 -I -X utf8 tools/bestiary-design.py ages --dry # 바꾼 신수 0
node tools/check.cjs --heavy                           # 바꾼 파일에 걸린 검사 전부
node tests/own-check.cjs
```
그리고 새 신수 × 여섯 세계 × 두 안의 지시문을 조립기(`lib/prompt-bestiary.js` 의 `PromptBestiary.build(D, 신수, 세계, 안)`)로 실제로 뽑아 **직접 읽는다** — 옷 꼴 ↔ 실루엣, 손 글 ↔ 든 것, 장면 ↔ 빛, 표지 ↔ 역할, 한 손에 두 가지 일.

## 8. 지난번에 걸렸던 것
- 머리 특징 글과 머리색 글에 같은 낱말이 있으면 겹쳐 나온다(「glossy glossy」 · 「fine fine silver」).
- `frame`(구도) · `anatomy` · 다섯 세계의 `costume` 은 **두 안이 같이 쓴다** — 1안 소품 이름(「the whole lance」)을 적으면 2안과 어긋난다. 「both hands and everything she holds inside the frame」 처럼 쓴다.
- 「한 사람만」 줄과 부딪히는 먼 사람들을 장면 글에 넣지 않는다.
- 옷 글과 노출 글이 어긋난다(옷은 「좁은 소매」 인데 노출은 「소매 없음」).
- 기운(`aura`) 글이 손에 없는 물건을 말한다(「around her staff」).
- 여러 세션이 따로 설계해 합치면 덜 쓴 얼굴 · 실루엣이 같은 값으로 몰린다 — 한 표에서 차례로 넣거나, 합친 뒤 새 칸만 `look-spread` 로 다시 나누고 실루엣은 역할을 보고 손으로 다시 짝짓는다.
- **얼굴 조합이 먼저 바닥난다**(2026-12-23) — 한 세계의 모든 1안 · 2안 얼굴이 다섯 칸 가운데 셋 이상 달라야 해서, 여든 종 때 남은 조합이 세계마다 3~12개뿐이었다(필요한 것은 20). `lib/look-bestiary.js` `FACE` 에 눈 · 눈썹 · 코 · 입술 여섯을 더해 풀었다. 열 종을 또 더하기 전에 남은 조합부터 세어 보고, 모자라면 화풍공방 core 낱말에서 부드러운 것만 가져온다.
- `look-spread` 는 얼굴을 신수 차례로 채워 새 칸끼리 겹치기 쉽다 — 새 칸만 다섯 칸 조합을 훑어 다시 푼다.
