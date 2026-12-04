# 신수 그림 생성 · 등록 규칙

그림을 만들기 전, 올리기 전, 이름을 붙이기 전에 읽는다. 손은 `tools/api-draw.cjs`, 등록은 `tools/register-images.py`, 그림 저장소는 옆의 `bestiary-atelier-img`(2026-12-04, 비공개 — 도감에 그림이 뜨려면 사용자가 공개로 바꾸고 Pages 를 켠다).

## 1. 반드시 지킬 것

- **그리기는 사용자가 신수 · 세계와 장 수를 말했을 때만 한다.** API 크레딧이 나간다. 「이대로 가자」 · 「차례를 만들자」는 그리라는 말이 아니다(2026-12-04 「이미지 허락없이 왜 계속 만들어?」).
- **그리는 것은 신수를 사람으로 만든 성인 여성 한 명이다.** 세계는 여섯 — `lore` · `fantasy` · `steampunk` · `cyberpunk` · `mecha` · `solarpunk`.
- **우리 설계 지시문은 조립기로 만든다**(`lib/prompt-bestiary.js`). 손으로 고쳐 쓰지 않는다 — 고칠 것이 있으면 설계표를 고치고 검사기를 돌린다.
- 세계 그림은 세로 2:3, **1024×1536**.
- 은밀한 부위는 가린다. 읽히는 글자 · 숫자 · 로고 · 워터마크 · 틀은 그리지 않는다.
- **원본 PNG 는 올리지 않는다.** webp(품질 90)로 바꿔 올린다(도구가 한다).
- **올리기 전에 사람이 본다.** 시트로 보여 주고 사람이 번호를 고른다.
- **계획대로 안 나오면 먼저 묻는다.** 다섯 세계에 몸 특징(귀 · 꼬리 · 뿔 · 날개)이 돋았거나, 솔라펑크가 시골 옷으로 나왔으면 원인만 적어 그림과 함께 보여 주고 사람이 정한다.

## 2. 세계마다 넉 장 → 사람이 고른다

사용자 2026-12-04 「기존 도시공방 같이 각 세계별로 이미지 만들고 설계문 2개 gpt 설계 2개해서 내가 보고 고르는식으로 하자」.
모델 `gpt-image-2.6-sunburst`, 품질 medium. 키는 환경 변수 `OPENAI_API_KEY` 로만 쓰고 값을 찍거나 적지 않는다. 작업 폴더(`$W`)는 세션 스크래치패드 — 원본 PNG 는 거기에만.

```bash
node tools/api-draw.cjs world <신수> <세계> --out $W            # 1 · 2 우리 설계 → <세계>-ours1.png · -ours2.png
node tools/api-draw.cjs brief <신수> <세계>                     # GPT 설계 주문(무엇을 그대로 두고 무엇을 새로 짓나)
node tools/api-draw.cjs check <신수> <세계> $W/<세계>-gpt2.txt --other $W/<세계>-gpt1.txt
node tools/api-draw.cjs free  <신수> <세계> --text $W/<세계>-gpt1.txt --tag gpt1 --out $W   # 3 · 4 GPT 설계
node tools/api-draw.cjs sheet $W/<세계>-sheet.jpg $W/<세계>-ours1.png $W/<세계>-ours2.png $W/<세계>-gpt1.png $W/<세계>-gpt2.png --labels 1,2,3,4
```

- **번호 — 1 · 2 우리 설계, 3 · 4 GPT 설계.**
- GPT 설계 둘은 Claude 가 주문을 읽고 쓴다(맨 앞 `SUMMARY:` 한 줄). 그대로 둘 것 — 화풍 · 얼굴 · 나이 · 몸 · 머리색 · 성격 · 몸 특징(전승) 또는 세 표지의 뼈대와 「몸은 사람」 줄(다섯 세계) · 노출 끝말 · 구도 · 금지. 새로 지을 것 — 역할 한마디 · 재질 · 머리 모양 · 옷 · 색 · 노출 모양 · 장면 · 자세 · 빛, 세 표지의 생김새. 우리 설계 · 서로와 옷 · 장면이 같으면 도구가 그리지 않는다.
- 막히면 도구가 같은 지시문으로 한 번 더 한다. 그래도 막힌 자리는 끝에 「막혀 건너뛴 자리」(종료 코드 3) — 노출 말만 한 단계 낮춰 다시, 그래도 막히면 멈추고 보고한다.

## 3. 파일 이름 · 올리기

`<신수>_<세계>_<화풍>_f.webp` — 예 `gumiho_lore_bestiary_paint_gloss_f.webp`. 화풍 열쇠는 늘 붙는다(화풍이 바뀌어도 옛 이름의 뜻이 안 바뀐다). 일상컷(뒤의 Task)은 `…_f_casualN.webp`.

```bash
node tools/api-draw.cjs stage <신수> --img ../bestiary-atelier-img $W/<세계>-<고른 것>.png=<세계> …
```

- 그림 저장소 `img/` 에 webp, `records/<신수>/<세계>.<화풍>-ui.json` 에 기록(지시문 · 모델 · 사용량 · png_sha256 · 우리/GPT 설계). **같은 이름이 있으면 멈춘다 — 덮지 않는다.** 바꾸려면 사람이 말한 뒤 옛 파일을 지우고 다시 올린다.
- 이어서 `tools/register-images.py` 가 `data/img.json` 을 다시 쓴다(이름 꼴 · 신수 · 세계 · 화풍 · 크기가 틀리면 쓰지 않는다).
- 커밋: 그림 저장소에 신수 하나(또는 세계 몇)씩 한 커밋, 코드 저장소에 `data/img.json` + `docs/PATCH.md` 한 칸. 둘 다 `pull --rebase` 뒤 일반 push.
- 도감은 `data/img.json` 에 적힌 것만 그린다(그림 주소는 그림 저장소 Pages).
