# 신수 그림 생성 · 등록 규칙

그림을 만들기 전, 올리기 전, 이름을 붙이기 전에 읽는다. 그리는 손은 **GPT 세션**(`docs/GPT_WORLD.md` · `tools/prompt-pack.cjs`), 등록은 `tools/register-images.py`(워크플로가 돌린다), 그림 저장소는 옆의 `bestiary-atelier-img`(2026-12-04 공개 — 도감에 그림이 뜨려면 두 저장소 모두 Pages 를 켠다).

**그림 저장소 여럿(2026-12-09 사용자 「신수공방 이미지 저장소 2번으로 바꿔줘」)** — 첫 저장소 `bestiary-atelier-img` 의 img/ 가 약 830 MB(Pages 1 GB 한도)라 닫았다.
- **2026-12-14 부터 새 webp 는 셋째 `bestiary-atelier-img-3/img/`**(사용자 「원소, 신수, 삼국지 공방의 그림 저장소 윗 버전으로 올려줘. pages랑 secret  작업은 다 해놨어.」 — 둘째 img/ 가 약 1.4 GB 로 닫혔다, 교체만). 2026-12-09 ~ 12-14 새 그림은 둘째 `bestiary-atelier-img-2`.
- 기록(`records/`)은 계속 첫 저장소 한 곳. 올리기 도구(`prompt-pack stage` · `stage-casual` · `api-draw stage`)가 알아서 나눠 쓴다(`--img` 첫째 · `--img2` 둘째 · `--img3` 셋째, 기본은 옆 폴더 — 셋 다 옆에 받아 둔다).
- 그래서 커밋도 둘 — 셋째에 webp, 첫째에 기록. 둘 다 `pull --rebase` 뒤 일반 push.
- 첫째 · 둘째 img/ 에는 이미 등록된 이름의 교체만 둔다. 새 이름을 거기 두거나 두 저장소에 같은 이름이 있으면 등록기가 멈춘다.
- 어느 파일이 몇 번 저장소에 있는지는 등록기가 `data/img.json` 의 `where`(1 = 둘째 · 2 = 셋째, 첫째는 안 적는다)에 적고 도감 · 공방 모음이 그 주소로 읽는다(`lib/img.js` · `lib/dex.js` BASES). `tools/api-draw.cjs` 는 사용자가 「API 로」 그리라 할 때만.

## 1. 반드시 지킬 것

- **그리기는 사용자가 신수 · 세계와 장 수를 말했을 때만 한다.** API 크레딧이 나간다. 「이대로 가자」 · 「차례를 만들자」는 그리라는 말이 아니다(2026-12-04 「이미지 허락없이 왜 계속 만들어?」).
- **그리는 것은 신수를 사람으로 만든 성인 여성 한 명이다.** 세계는 여섯 — `lore` · `fantasy` · `steampunk` · `cyberpunk` · `mecha` · `solarpunk`.
- **우리 설계는 세계마다 두 안** — 1안(`build(…, 1)`) · 2안(`build(…, 2)`, 다른 실루엣 · 머리 모양 · 앞머리 · 색 구성, 전승은 다른 옷). 2안 색 구성은 `worlds.<세계>.colours_alt`(주색 · 금속 · 덧색 — 1안 색 계열 안에서 세 칸 모두 1안과 다르게, 사용자 2026-12-07 「세계컷 설계 1,2 안의 색상 구성을 다르게 해줘. 삼국공방처럼」 → 「같은 계열 안에서 바꾸기」). 우리 2안이 이미 고른 그림인 세계는 비워 둔다(2안 그대로). 2026-12-08부터 **2안은 다른 사람** — `alt.person` · `alt.makeup` 으로 얼굴 · 몸 · 눈색 · 머리색 · 화장이 1안과 다르다(피부 · 체격 · 나이 · 성격은 같은 신수, AGENTS.md 4절).
- **세계마다 조금 다른 그 사람**(사용자 2026-12-06 「각 세계별로 캐릭터 설계도 조금씩 바꾸는게 좋을거 같아. 일상컷때는 거의 다 비슷해져서」): 설계표 `worlds.<세계>` 의 골라 쓰는 칸 `makeup`(화장) · `hair_care`(머리 손질 · 장식, 머리색은 그대로) · `skin_mark`(피부 표시 — 몸에 돋는 것이 아니라 피부 위에) · `aura`(이물 기운의 그 세계판). 조립기가 Makeup · Skin marks · Power 줄로 싣고, 화장 · 피부 표시는 그 세계 일상컷에도 따라간다(화장 · 옷 색이 피하는 머리 갈래는 고른 안의 것 — 2안은 `alt`, GPT 설계는 등록부 `data/img.json` 의 makeup · hair, 2026-12-08). 그 위에 2026-12-06 「나이랑 머리특징(안쪽에 색처럼), 성격, 기본표정,얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게」 — 얼굴 다섯 칸 · 몸 · 눈색 · 입술 · 피부 · 표 · 체격 · 머리색(겉 · 안쪽)도 세계마다 `worlds.<세계>.person` 에. 전승이 바탕, 다섯 세계는 얼굴 두 칸과 몸이 전승과 다르다. 그래서 앞서 그린 그림의 얼굴 · 머리색은 지금 설계와 맞지 않는다(화풍이 바뀌어 다시 그린다). 열 신수 모두 채웠다(구미호 시험 뒤 2026-12-06 「나머지 아홉 이물들도 화장,피부표시, 기운칸도 넣어줘」 — 머리 손질까지 넷 다 — 「머리 손질 칸도 넣어줘」).
- **우리 설계 지시문은 조립기로 만든다**(`lib/prompt-bestiary.js`). 손으로 고쳐 쓰지 않는다 — 고칠 것이 있으면 설계표를 고치고 검사기를 돌린다.
- 세계 그림은 세로 2:3, **1024×1536**.
- 은밀한 부위는 가린다. 읽히는 글자 · 숫자 · 로고 · 워터마크 · 틀은 그리지 않는다.
- **원본 PNG 는 올리지 않는다.** webp(품질 90)로 바꿔 올린다(도구가 한다).
- **세계 그림은 올리기 전에 사람이 본다.** 시트로 보여 주고 사람이 번호를 고른다. 일상컷은 고르지 않는다 — GPT 세션이 다 그리면 그린 것 전부 올리고 시트로 알린다(사용자 2026-12-05 「일상컷은 이미지 생성 완료 후 자동으로 다 올리게 바꿔줘」, `docs/GPT_WORLD.md` 5).
- **계획대로 안 나오면 먼저 묻는다.** 다섯 세계에 몸 특징(귀 · 꼬리 · 뿔 · 날개)이 돋았거나, 솔라펑크가 시골 옷으로 나왔으면 원인만 적어 그림과 함께 보여 주고 사람이 정한다.

## 2. 세계마다 여섯 장 → 사람이 고른다

사용자 2026-12-04 「기존 도시공방 같이 각 세계별로 이미지 만들고 설계문 2개 gpt 설계 2개해서 내가 보고 고르는식으로 하자」 → 「이미지는 gpt쪽에서 만들거야. 다른 공방처럼 몇가지 시안 보고 내가 고르는걸로」.
차례 전부는 `docs/GPT_WORLD.md`. 줄이면:

- `node tools/prompt-pack.cjs build <신수> --out pack/<신수>` — 세계마다 우리 1안 · 2안 지시문, GPT 설계 주문(`-free.txt`).
- **번호 — 1 · 2 우리 1안, 3 · 4 우리 2안, 5 · 6 GPT 설계(gpt1 · gpt2).**
- GPT 설계는 주문 틀의 **[칸] 만** 채운다(실루엣 · 머리 모양 · 앞머리 · 얼굴 다섯 칸은 목록에서, 눈색 · 입술색 · 머리색 · 화장 · 표정 · 옷 · 장면 · 역할 · 세 표지 생김새는 새로 — 2026-12-08 「GPT 둘 얼굴도 열기」). 틀 밖 글(화풍 · 나이 · 몸 · 피부 · 성격 · 몸 특징 또는 「몸은 사람」 · 구도 · 금지)은 그대로 — `prompt-pack check` 가 「맞음」 이어야 그린다.
- 여섯 장을 시트로 보이고 멈춘다. 사람이 고른 한 장만 `prompt-pack stage … --design ours1|ours2|gpt1|gpt2` 로 올린다.
- 막히면 같은 글로 한 번 더, 또 막히면 비우고 알린다 — 노출을 낮추는 것은 사람이 정한다.

API 로 그릴 때(사용자가 말했을 때만): `api-draw.cjs world … [--variant 2]` · `free --text <채운 글> --tag gpt1`(검사는 `prompt-pack` 과 같다) · `sheet` · `stage`. 모델 `gpt-image-2.6-sunburst`, 키는 `OPENAI_API_KEY` 로만, 값을 찍거나 적지 않는다. 사용자가 「2.5 API 로」 라 하면 `--model gpt-image-2.5-sunburst` 로 그리고 `stage … --style bestiary_api25` 로 올린다 — 파일 `<신수>_<세계>_bestiary_api25_f.webp` · 기록 `<세계>.bestiary_api25-ui.json`(지시문은 지금 판 글 그대로, 2026-12-08). 그 세계 일상컷도 같은 열쇠로: `BESTIARY_STYLE=bestiary_api25` 를 붙여 `casual-plan.cjs … --out <계획>` → `api-draw.cjs casual <계획> --world <세계> --out <폴더> --model gpt-image-2.5-sunburst [--free N=<채운 지시문>]`(참고 그림 = 그 판 세계 그림, images/edits) → `prompt-pack.cjs stage-casual … --style bestiary_api25 --generation <폴더>/<세계>-casualN_generation.json`(자유 칸은 그 json 에 `free_design` 을 더해서, 코스프레 칸은 `cosplay`).

## 3. 파일 이름 · 올리기

`<신수>_<세계>_<화풍>_f.webp` — 예 `gumiho_lore_bestiary_cine_gloss_r2_f.webp`. 화풍 열쇠는 늘 붙는다(화풍이 바뀌어도 옛 이름의 뜻이 안 바뀐다). 기본 화풍은 `bestiary_cine_gloss_r2`(2026-12-08 판 올림 — 글은 같고 2안 · GPT 설계가 다른 사람), 그 전 그림은 `bestiary_cine_gloss`(2026-12-06) · `bestiary_paint_gloss` 이름 그대로 남는다. 일상컷은 `…_f_casualN.webp`(아래 4).

```bash
node tools/prompt-pack.cjs stage <신수> <세계> <고른 png> --design ours1|ours2|gpt1|gpt2 (--pack pack/<신수> | --free <채운 글>) --img ../bestiary-atelier-img --img2 ../bestiary-atelier-img-2 --img3 ../bestiary-atelier-img-3
```

- 둘째 그림 저장소 `img/` 에 webp, 첫째 `records/<신수>/<세계>.<화풍>-ui.json` 에 기록(지시문 · 모델 · png_sha256 · `generation.design`). **같은 이름이 있으면 멈춘다 — 덮지 않는다.** 바꾸려면 사람이 말한 뒤 옛 파일을 지우고 다시 올린다.
- 등록: `tools/register-images.py` 가 `data/img.json` 을 쓴다(이름 꼴 · 신수 · 세계 · 화풍 · 크기가 틀리면 쓰지 않는다, 기록의 고른 안 `design` 도 적는다). GPT 세션은 그림 저장소만 커밋하고, 코드 저장소는 워크플로(`register-images.yml`, 한 시간마다)가 되커밋한다.
- 커밋: 두 그림 저장소에 신수 하나(또는 세계 몇)씩 한 커밋씩(둘째 webp · 첫째 기록), `pull --rebase` 뒤 일반 push.
- 도감은 `data/img.json` 에 적힌 것만 그린다(그림 주소는 그림 저장소 Pages).

## 4. 일상컷 — 신수마다 · 세계마다 열한 장 + 90번

사용자 2026-12-05 결정. 계획은 `tools/casual-plan.cjs`, 지시문은 `lib/prompt-casual-bestiary.js`(일상컷 글 `lib/casual-text.js`), 표는 `data/bestiary-casual.json` · `data/casual-own.json`(트리 `data/casual-tree*.json` · 세계 소품 `data/world-props.json` · 코스프레 목록은 game-atelier 사본).

- **등록된 세계 그림이 있는 세계만** 짠다 — 그 그림이 참고 그림(images/edits)이다. 기록에 `ref` · `ref_sha256`.
- 묶음 열한 장 = 정해 둔 아홉(신수 장소 하나 · 란제리풍 · 수영복 · 역할극 · 코스프레(게임 · 애니 번갈아) · 상황 노출 · 보통 컷) + 자유 설계 둘(옷 자유 · 갈래 자유). 90번(캐릭터만의 컷)은 세계마다 한 장 더, 노출 bold → moderate → low.
- 장소 묶음 — 전승의 땅(신수마다 그 땅) · 도시괴담(요즘 도시의 밤) · 꿈의 세계 · 여섯 세계 목록 · 일반 장소(World 줄이 그 세계로 바꾼다). 전승 세계의 옛 장소는 그 시대 옷 · 금지 낱말(`lore_old`). 사건 글엔 사건 전용 금지 낱말도 본다(`banned_event` — 옛 장소 · 판타지: 인이어 · 자전거 · 택시 · 자판기, 스팀펑크: 인이어 · 택시, 2026-12-12 고구려 논길에 「빠진 인이어 모니터」 사건이 붙었던 것). `banned` 와 따로 — 그건 옷 · 장소 · 색에도 쓰인다.
- **사람 사이에 숨기** — 묶음에 정확히 한 장, 사람 틈 장소(`hide` 장소 · `hide.general_groups`, `hide.never` 는 빼고). 전승: 몸 특징을 감추고 작은 단서 하나(`creatures.<신수>.hide`). 다른 세계: 군중에 섞이고 작은 표지 장신구만 단서.
- **인물 사건** — 신수 전설에서 8 개 이상(`creatures.<신수>.events`, 거리 `frames`), 묶음에 정확히 하나.
- **표지** — 무기는 들지 않는다: 작은 장신구 하나(목 · 귀 · 손목 · 가방 · 허리 — 머리 아님, 맨살 옷은 목 · 귀 · 손목). 예외는 무기 손질 컷(묶음에 한 장까지, `#b_gear` 장소). 머리 장식은 늘 작은 머리 소품 하나. 입는 장비는 보통 옷 컷의 반에 옷 디테일 하나(수영복 · 란제리풍 · 목욕 · 자유 · 코스프레 · 숨기 · 손질엔 없다). 코스프레엔 표지 셋 다 없다. 90번 · 손질 컷은 원래 장비 일부를 보여도 된다. 전승: 몸 특징 + 신수 표지(`sign_en`)를 장신구로.
- **세계컷 색 · 디테일**(2026-12-11 사용자 「1,2,3 다 해줘」 — 일상컷이 세계컷 특징 · 색 조합을 더 닮게): 묶음 열한 장에 세계컷 색(`wcol`) 넷 — 옷 색 묶음 · shade · 무늬 대신 `WORLD COLOURS:` 줄(고른 세계 그림이 우리 1안이면 `colours`, 2안이면 2안 색 글 `coloursOf`, GPT 설계면 색 글 없이 「참고 그림 옷의 색 구성」, 주색은 주색 · 나머지는 둘째 옷 · 덧색은 작게, 일상복이지 코스튬이 아님) · 세계컷 디테일(`wdet`) 셋 — `WORLD DETAIL:` 줄(참고 그림 옷의 무늬 · 테두리 · 모티프 하나를 프린트 · 트림 · 자수 · 작은 판으로, 머리 장식 · 무기 · 입는 장비는 제 표지 줄 몫), 내려놓는 줄엔 「물건은 그대로 두고 무늬 하나만」 한 마디. 둘은 따로 고른다(한 컷에 둘 다 될 수 있다). 코스프레 · 자유 설계엔 없고 세계컷 색은 색이 박힌 옷(`colorFixed`)에도 없다. 90번은 늘 세계컷 색(옷 글에 색이 박혔으면 없음). 계획기 `worldize` · 조립기 · 색인 「더 보기」(세계컷 색 · 세계컷 디테일). 옛 기록(깃발 없음)은 예전 그대로.
- 사람은 모두 성인 여성, 은밀한 부위는 가린다, 읽히는 글자 · 로고 없음 — 노출 규칙은 도시 공방과 같다.
- 열 신수 표가 다 찼다(2026-12-05). 새 신수 표가 비면 계획기가 빠진 것을 적고 멈춘다(끝 코드 3) — 표를 채운 뒤 다시.

```bash
node tools/casual-plan.cjs <신수> --world all|<세계> [--seed N] --out pack/<신수>/casual [--pending <뿌리,…>|none]   # 묶음 + 지시문 · 기록 바탕
node tools/casual-plan.cjs <신수> --check <기록 폴더> --world <세계>                          # 그린 묶음 검사
node tools/casual-plan.cjs <신수> --world <세계> --lower 3=moderate[,90=low] --plan <계획 폴더>   # 막힌 칸 노출만 한 단계 낮춤
node tools/prompt-pack.cjs stage-casual <신수> <세계> <번호> <png> --plan pack/<신수>/casual [--generation <json>] --img ../bestiary-atelier-img --img2 ../bestiary-atelier-img-2 --img3 ../bestiary-atelier-img-3
```

계획기가 읽는 것(2026-12-09 — 사용자 「중복 조사」): 그림 저장소 `records/` 전체 쓴 횟수(화풍 이름에 숫자가 든 판 · `_r2` · `api25` 포함, 저장소가 없으면 멈춘다 — 일부러 비우려면 `--usage none`) · 그 신수 다른 세계 컷(`--records` 를 줘도 그림 저장소 · `--out` 계획 폴더에서 같이) · 아직 안 그린 다른 신수 계획(기본 `pack/` 과 `--out` 의 두 칸 위를 네 칸까지 — `--pending` 으로 바꾸거나 `none`). 무엇을 읽었는지는 `plan.json` 의 `read`.

- 그리기 — GPT 세션은 사용자가 세계 그림을 고른 세계면 이어서 그린다(`docs/GPT_WORLD.md` 5, 사용자 2026-12-05 「응 이어서 그리게 바꿔줘」). **API 로는 사용자가 신수 · 세계 · 장 수를 말했을 때만**(크레딧). 어느 쪽이든 사람이 본 뒤 올린다. 크기는 계획의 화면비(1024×1536 · 1024×1024 · 1536×1024).
- **밤 컷의 빛**(2026-12-06 — 솔라펑크 밤 컷에 「sunlit」 · 「strong sunlight」 · 「a sunny square」 가 붙던 것): 세계 분위기(밝고 희망적인 솔라펑크)는 World · guard 줄이 쥐고, 실제 빛은 Time of day · Weather 줄만 쥔다. `data/bestiary-casual.json` — 밤 시간대(`times` 의 `night`: 저녁 밤 · 한밤)면 세계 `night_en`(솔라펑크: 맑은 따뜻한 등불 · 은은히 빛나는 화분 · 불 켜진 창, 어둡거나 네온 아님)이 guard 뒤에, 계절 · 날씨는 `en_night`(한여름 · 맑고 찬 날). 장소 글에 시간이 박힌 곳(sunny · sunset · morning · midday …)은 표 `place_times` 로 계획기가 그 시간대만 준다. 꾸밈의 `not_times`(솔라 챙 모자)는 밤에 안 고른다. 이미 올린 그림 · 기록은 그대로.
- **세계 결**(사용자 2026-12-05 「같은 수영복이나 일상복이라도 차이가 나게」 → 「응 다 해줘」): 같은 옷도 세계가 만들면 다르게 — 표는 `data/world-props.json` `clothes`. 세계(전승은 옛 장소만 `lore_old`)마다 바탕(천 · 잠금) · 옷 갈래 묶음 여덟(평상복 · 겉옷 · 드레스 · 수영복 · 홈웨어 · 속옷 · 운동복 · 제복)의 그 세계판 · 무늬 · 데니어 줄의 nylon 자리 천, 그리고 컷마다 꾸밈 둘(장신구 · 머리 · 화장 · 신발 · 가방 중 종류가 다르게, 계획 `wtouch` — 머리 칸이 있으면 머리 꾸밈 · 가까운 구도엔 신발 없음). 조립기가 `WORLD STYLE:` 줄로 싣는다(자유 설계 컷은 `WORLD STYLE (required):`). 옷 모양 · 가림 · 노출은 Outfit 줄 그대로 — 결만 그 세계. 전통 · 신화 드레이프 · 레트로 · 서브컬처 · 무대 · 할로윈 갈래는 옷 자체가 시대라 묶음 없이 바탕 · 꾸밈 · 무늬만. 코스프레 · 90번 · 전승 세계의 지금 · 꿈 장소엔 없다. 색인은 「더 보기」 옷 꾸밈 칸에 「스팀펑크 결 · 수영복 · 카메오 초커 · …」.
- **막히면 — 다시 · 노출 낮추기 · 계획 바꾸기**(원소 · 도시와 같다, 사용자 2026-12-05 「일상컷 다른공방처럼 수위 낮춰가며 그리게 바꿔줘」): ① 같은 지시문으로 한 번 더(90번은 두 번 더). ② 또 막히면 노출을 한 단계씩(bold → moderate → low) 단계마다 한 번(90번은 세 번) — `casual-plan.cjs <신수> --world <세계> --lower <칸>=moderate|low --plan <계획 폴더>` 가 그 칸의 노출 줄(90번은 표의 그 단계 의상 글)만 바꿔 지시문 · 기록을 다시 쓰고 기록에 `lowered: [{ from, to }]`. 다른 말은 바꾸지 않는다. ③ low 에서도 막히면 그 칸만 계획을 바꾼다 — `--slots <칸> --seed <다른 수> --records <계획 폴더> --out <계획 폴더>`(같은 갈래로 장소 · 옷 · 자세가 바뀐다), 새 글도 ①② 를 밟고, 계획 바꾸기는 한 번. 그래도 막히면 비우고 보고한다(90번은 ③ 없이 비운다). 시도는 `generation.retries`.
- 자유 칸은 `generation.free_prompt`(채운 지시문 통째) · `free_design` · `submitted_prompt`(그림 모델에 넘긴 제출본 — `prompt-pack.cjs submit`, 설계 주문 줄을 뺀 글, 2026-12-15), 코스프레 칸은 `generation.cosplay = { source, game, character, cut }` 을 `--generation` 으로 남긴다 — `--check` 가 본다.
- 올리면 `img/…_f_casualN.webp` + `records/<신수>/<세계>-casualN.<화풍>-ui.json`, 등록부 `byForm.<세계>.casual`(파일 목록). 덮지 않는다.
