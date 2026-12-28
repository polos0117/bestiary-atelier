# GPT 세션 — 세계 그림 여섯 장 → 사람이 고른다

사용자 2026-12-04 「이미지는 gpt쪽에서 만들거야. 다른 공방처럼 몇가지 시안 보고 내가 고르는걸로」. 도시 공방 세계컷 차례를 이 공방 꼴로 줄였다.
GPT 세션이 그리고, 사람이 번호를 고르고, 고른 한 장만 그림 저장소에 올린다. 등록(`data/img.json`)은 워크플로가 한다.
그리기 전에 `IMAGE_RULES.md` 를 읽는다. 사람이 신수 · 세계를 말한 것만 그린다. 세계 그림을 고르면 그 세계 일상컷까지 이어서 그리고, 다 그리면 고르지 않고 전부 올린다(5, 사용자 2026-12-05 「응 이어서 그리게 바꿔줘」 · 「자동으로 다 올리게 바꿔줘」).

## 0. 받기

```bash
git clone https://github.com/polos0117/bestiary-atelier.git
git clone https://github.com/polos0117/bestiary-atelier-img.git   # 옆에(../bestiary-atelier-img) — 기록(records/) · 옛 그림
git clone https://github.com/polos0117/bestiary-atelier-img-2.git # 옆에(../bestiary-atelier-img-2) — 2026-12-09 ~ 12-14 그림(닫힘, 교체만) · 참고 그림
git clone https://github.com/polos0117/bestiary-atelier-img-3.git # 옆에(../bestiary-atelier-img-3) — 2026-12-14 ~ 12-19 그림(닫힘, 교체만) · 참고 그림
git clone https://github.com/polos0117/bestiary-atelier-img-4.git # 옆에(../bestiary-atelier-img-4) — 2026-12-19 ~ 12-28 그림(닫힘, 교체만) · 참고 그림
git clone https://github.com/polos0117/bestiary-atelier-img-5.git # 옆에(../bestiary-atelier-img-5) — 새 그림 webp(2026-12-28 부터)
cd bestiary-atelier
node tools/prompt-pack.cjs build <신수> --out pack/<신수>          # 세계 하나만: --world <세계>
```

`pack/` 은 커밋하지 않는다(`.gitignore`). 묶음 안 — 세계마다
`<세계>-prompt.txt`(우리 1안) · `<세계>-prompt2.txt`(우리 2안) · `<세계>-free.txt`(GPT 설계 주문) · `<세계>-ui.json` · `-ui2.json`(기록 바탕) · `INDEX.md`.

## 1. GPT 설계 둘 쓰기

`<세계>-free.txt` 를 읽고 「틀」 의 **[칸] 만** 채운 글 둘 — `pack/<신수>/<세계>-gpt1.txt` · `-gpt2.txt`. 맨 앞 줄 `SUMMARY: <한 문장>`, 빈 줄, 그다음 채운 틀.

- **안마다 받은 몫을 지킨다**(2026-12-28 사용자 「gpt 설계컷 (5,6번) 도 이전에 설계한 이미지랑 비슷하게 만드는 경우가 많아 … 좀 다양화 시켜줬으면 해」): 주문서의 「안마다 받은 몫」 — 얼굴 다섯 칸은 정해 준 글 그대로, 눈 · 머리색은 정해 준 갈래, 실루엣 · 머리 모양 · 앞머리 · 역할 · 장면 · 빛 · 손 · 색 짜임 · 세부 · 표정은 받은 몇 가지 가운데 하나. gpt1 은 gpt1 의 몫, gpt2 는 gpt2 의 몫만. 장면 · 빛은 괄호 안 영어 낱말 하나를 꼭 넣는다. 주문서의 「쓰지 않는 것」(지킴이 · 기술자 역할, 옥상 · 공중 · 온실 · 관측소, 늦은 오후 따뜻한 빛 · 반사광, 허리께 손 · 기계 손잡이)은 쓰지 않는다. 받은 것을 그 세계 · 그 신수의 전설로 옮기되 두루뭉술하게 흐리지 않는다. 예전에 뽑은 주문서가 있으면 `build` 로 다시 뽑는다.
- 주문서를 뽑기 전에 `../bestiary-atelier-img` 를 `git pull` 한다 — 「앞에 고른 그림」 목록이 거기서 나온다. 거기 적힌 것과 닮은 역할 · 장면 · 옷은 피한다.
- 틀 밖 글(화풍 · 나이 · 몸 · 피부 · 성격 · 몸 특징 또는 「몸은 사람」 · 구도 · 금지)은 한 글자도 고치지 않는다.
- 얼굴은 새 사람으로(2026-12-08 「GPT 둘 얼굴도 열기」): [FACE_SHAPE] · [BROWS] · [NOSE] 는 몫의 글 그대로, [EYES] · [LIPS] 는 몫의 글 `{c}` 에 색을 넣어. 우리 두 안 · 다른 GPT 설계와 다섯 칸 가운데 셋 이상 다르게. 눈색은 우리 두 안의 갈래를, [HAIR_MAIN] 은 우리 1안 갈래와 2안 갈래를 피하고 gpt1 · gpt2 끼리도 다르게. [MAKEUP] · [EXPRESSION] 도 새로(입술 말은 [LIPS] 색과 맞게, 어두운 피부엔 붉은 · 진한 입술 말 없이). 올릴 때 기록에 얼굴 · 색 · 화장 · 표정이 남고, 등록부에 화장 · 머리 주색이 적혀 일상컷이 따른다.
- [SILHOUETTE] · [HAIRSTYLE] · [BANGS] 는 주문의 몫에서 글자 그대로(우리 두 안이 쓴 것은 없다). 다섯 세계의 [EXPOSURE] 는 고른 실루엣의 노출 글 그대로.
- 옷([COSTUME] · [DETAILS]) · 장면 · 역할은 우리 두 안과 다르게, gpt1 · gpt2 끼리도 실루엣 · 머리 · 옷 · 장면이 다르게.

그리기 전에 꼭:

```bash
node tools/prompt-pack.cjs check <신수> <세계> pack/<신수>/<세계>-gpt1.txt --other pack/<신수>/<세계>-gpt2.txt
node tools/prompt-pack.cjs check <신수> <세계> pack/<신수>/<세계>-gpt2.txt --other pack/<신수>/<세계>-gpt1.txt
```

「맞음」 이 아니면 그리지 않는다 — 고쳐 쓰고 다시 본다.

## 2. 여섯 장 그리기

| 번호 | 지시문 |
|---|---|
| 1 · 2 | `<세계>-prompt.txt` 를 두 번(우리 1안) |
| 3 · 4 | `<세계>-prompt2.txt` 를 두 번(우리 2안) |
| 5 · 6 | `<세계>-gpt1.txt` · `<세계>-gpt2.txt` 의 SUMMARY 줄 아래 글 |

- 세로 2:3, **1024×1536**. 참고 그림 없이 글만. 지시문은 고치지 않고 그대로 붙인다.
- 막히면 같은 글로 한 번 더. 또 막히면 그 자리는 비우고 끝에 알린다(노출을 스스로 낮추지 않는다 — 사람이 정한다).
- 원본 PNG 는 작업 자리에만 둔다(`pack/<신수>/<세계>-1.png` … `-6.png`).

## 3. 보이고 멈춘다

```bash
node tools/api-draw.cjs sheet pack/<신수>/<세계>-sheet.jpg pack/<신수>/<세계>-{1,2,3,4,5,6}.png --labels 1,2,3,4,5,6
```

시트를 보이고 **멈춘다.** 사람이 세계마다 번호 하나를 말한다(예 「판타지 3」). 고르지 않은 세계는 올리지 않는다. 마음에 드는 게 없다면 그 세계는 비운다.

## 4. 고른 한 장 올리기

| 번호 | `--design` |
|---|---|
| 1 · 2 | `ours1 --pack pack/<신수>` |
| 3 · 4 | `ours2 --pack pack/<신수>` |
| 5 | `gpt1 --free pack/<신수>/<세계>-gpt1.txt` |
| 6 | `gpt2 --free pack/<신수>/<세계>-gpt2.txt` |

```bash
node tools/prompt-pack.cjs stage <신수> <세계> pack/<신수>/<세계>-<번호>.png --design <위 표> --img ../bestiary-atelier-img --img2 ../bestiary-atelier-img-2 --img3 ../bestiary-atelier-img-3 --img4 ../bestiary-atelier-img-4 --img5 ../bestiary-atelier-img-5 --model <그린 모델> --by gpt-session
```

- 다섯째 그림 저장소 `bestiary-atelier-img-5/img/<신수>_<세계>_bestiary_cine_gloss_r2_f.webp`(품질 90 — 2026-12-28 부터, 그 전엔 넷째 · 셋째 · 둘째) + 첫째 `bestiary-atelier-img/records/<신수>/<세계>.bestiary_cine_gloss_r2-ui.json`(지시문 · 고른 안 · png_sha256). **같은 이름이 있으면 멈춘다 — 덮지 않는다.**
- 우리 안은 묶음의 지시문이 지금 설계표와 같은지 본다 — 다르면 `build` 를 다시 돌리고 그 글로 그렸는지 확인한다.
- 두 그림 저장소만 커밋 · push — 다섯째(webp) · 첫째(기록) 신수 하나 한 커밋씩, `git pull --rebase` 뒤 일반 push. 첫째 ~ 넷째 img/ 에는 새 webp 를 두지 않는다(닫힘 — 등록이 통째로 멈춘다). 코드 저장소는 커밋하지 않는다 — 등록은 워크플로(`.github/workflows/register-images.yml`, 한 시간마다 · Actions 의 Run workflow)가 적는다.
- stage 가 고친 `data/img.json` 은 **아직 되돌리지 않는다** — 5 의 일상컷 계획이 이 등록을 읽는다. 5 가 끝나면 `git checkout data/img.json`.
- 올렸으면 묻지 않고 바로 5 로 간다.

## 5. 일상컷 — 세계 그림을 고르면 이어서

4 로 세계 그림을 올린 세계마다 이어서 그린다(묻지 않는다). 그 세계 그림이 참고 그림이다. 규칙은 `IMAGE_RULES.md` 4.
이미 일상컷이 등록된 세계는 계획기가 남은 칸만 짠다. 고르지 않아 비운 세계는 일상컷도 없다.

```bash
node tools/casual-plan.cjs <신수> --world <세계> --out pack/<신수>/casual      # 4 에서 고친 data/img.json 을 그대로 둔 채
```

- 계획 전에 두 그림 저장소를 `git pull` 한다 — 계획기가 그 신수의 다른 세계 컷(피할 장면) · 공방 전체 쓴 횟수를 거기서 읽는다. 없으면 멈춘다(2026-12-09).
- 세계와 세계 사이에도(앞 세계를 올린 뒤 다음 세계를 짜기 전) 코드 저장소 · 그림 저장소를 `git pull` 해 등록부 · 기록을 받은 뒤 짠다(2026-12-17 — 오래된 등록부로 앞 세계를 못 보고 같은 자세를 다시 고른 묶음이 있었다. 이제 계획기는 기록이 있는 세계도 다른 세계로 보고, 등록이 없으면 「알림」 을 찍는다). `--usage` · `--cosplay-usage` 에 사본 · 요약 · 색인 폴더를 주지 않는다 — 일상컷 기록이 없는 폴더면 멈춘다(비우려면 `none` 만).
- 첫 계획엔 `--records` 를 주지 않는다(그건 막힌 칸 다시 짜기 ③ 에만). 줘도 다른 세계 컷은 그림 저장소 · `pack/<신수>/casual` 에서 같이 읽는다.
- 여러 신수를 그리기 전에 몰아서 짜도 된다 — 계획기가 `pack/` 아래 아직 안 그린 다른 신수 계획을 쓴 횟수에 더한다. 짠 뒤 `plan.json` 의 `read`(다른 세계 컷 수 · 센 기록 수 · 안 그린 계획 수)를 한 번 본다.

- 계획을 짠 뒤 조립기가 바뀌었으면(`git pull` 로 받은 뒤) 아직 안 그린 칸은 `node tools/casual-plan.cjs <신수> --world <세계> --rebuild <칸들|all> --plan pack/<신수>/casual` — 장면은 그대로, 지시문만 새 글로.
- 칸마다 `<세계>-casualN-prompt.txt` — **참고 그림(그 세계 그림 `../bestiary-atelier-img-5/img/<신수>_<세계>_bestiary_cine_gloss_r2_f.webp` — 2026-12-19 ~ 12-28 에 올린 것은 `../bestiary-atelier-img-4/img/`, 2026-12-14 ~ 12-19 에 올린 것은 `../bestiary-atelier-img-3/img/`, 2026-12-09 ~ 12-14 는 `../bestiary-atelier-img-2/img/`, 그 전은 `../bestiary-atelier-img/img/`)을 붙여 images/edits 로** 그 글 그대로, 칸마다 한 장. 크기는 지시문 Output 줄(2:3 · 1:1 · 3:2). 90번도 같다 — 한 세계 열두 장.
- 자유 칸(✦ 10 · 11)은 지시문의 「…」 를 채워 그리고(채운 옷은 `WORLD STYLE (required)` 줄의 그 세계 결 · 꾸밈 둘을 따른다), 그림 모델에는 `node tools/prompt-pack.cjs submit <채운 지시문 파일>` 의 제출본(`-submit.txt` — 설계 주문 줄을 뺀 글, 2026-12-15)을 넘긴다. 채운 지시문은 `generation.free_prompt` · `free_design`, 넘긴 글은 `submitted_prompt` 로 남긴다. 코스프레 칸은 그린 캐릭터 · 재단을 `generation.cosplay` 로.
- **막히면 — 다시 · 노출 낮추기 · 계획 바꾸기**(다른 공방과 같다, 사용자 2026-12-05 「일상컷 다른공방처럼 수위 낮춰가며 그리게 바꿔줘」):
  ① 같은 글로 한 번 더(90번은 두 번 더). ② 또 막히면 노출을 한 단계 낮춰 다시 쓴 글로 — 과감 → 보통 → 적게, 단계마다 한 번(90번은 세 번):
  `node tools/casual-plan.cjs <신수> --world <세계> --lower <칸>=moderate --plan pack/<신수>/casual`(그다음 `=low`). 노출 줄(90번은 의상 줄)만 바뀐다 — 낱말을 손으로 고쳐 필터를 더듬지 않는다.
  ③ 적게에서도 막히면 그 칸만 계획을 바꾼다(갈래는 그대로, 장소 · 옷 · 자세가 바뀐다): `node tools/casual-plan.cjs <신수> --world <세계> --slots <칸> --seed <다른 수> --records pack/<신수>/casual --out pack/<신수>/casual` — 새 글도 ①② 를 밟는다. 계획 바꾸기는 한 번, 그래도 막히면 비우고 끝에 알린다. 90번은 계획을 바꾸지 않고 비운다.
  시트 이름표에 낮춘 단계를 단다(예 `3(보통)`). 올릴 때 `--generation` 에 `retries: [{ "level": "bold", "result": "blocked" }, …]` 를 남긴다(낮춘 단계는 계획 기록 `lowered` 에 벌써 있다).
- **다 그리면 묻지 않고 그린 것 전부 올린다**(사용자 2026-12-05 「gpt 세션에서 일상컷은 이미지 생성 완료 후 자동으로 다 올리게 바꿔줘」). 고르는 차례는 세계 그림(3)에만 있다. 칸마다
  `node tools/prompt-pack.cjs stage-casual <신수> <세계> <번호> <png> --plan pack/<신수>/casual --img ../bestiary-atelier-img --img2 ../bestiary-atelier-img-2 --img3 ../bestiary-atelier-img-3 --img4 ../bestiary-atelier-img-4 --img5 ../bestiary-atelier-img-5 [--generation <json>] --model <모델> --by gpt-session`.
  비운 칸(끝까지 막힘)은 올리지 않는다. 같은 이름이 있으면 그 칸만 건너뛰고 알린다(덮지 않는다).
- 두 그림 저장소만 커밋 · push(둘째 webp · 첫째 기록, 신수 하나 한 커밋씩). 끝나면 코드 저장소 `git checkout data/img.json` — 등록은 워크플로가 적는다.
- 올린 뒤 보고용으로 여섯 장씩 두 시트를 보인다 — `node tools/api-draw.cjs sheet pack/<신수>/casual/<세계>-sheet-a.jpg <png 1~6> --labels 1,2,3,4,5,6` · `-sheet-b.jpg <png 7~11 · 90> --labels 7,8,9,10,11,90` — 와 비운 칸 · 낮춘 칸. 사람이 빼라는 컷이 있으면 그때 그림 저장소에서 지운다(그 webp 는 있는 저장소에서 · 기록은 첫째에서).
