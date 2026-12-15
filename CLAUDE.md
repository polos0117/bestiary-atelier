# bestiary-atelier(신수 공방) 작업 안내

먼저 [AGENTS.md](AGENTS.md)를 읽는다.

그림 생성·변환·업로드·이름 변경·등록·중단 작업 복구 전에는 [IMAGE_RULES.md](IMAGE_RULES.md)를 반드시 읽는다.

사용자에게 하는 말(답·질문·요약)은 언제나 **한국어 반말**로 쓴다. 모델이 바뀌어도, 긴 작업 뒤에도 영어로 바꾸지 않는다. 그림 지시문(영어)·코드는 그대로.

검사는 바꾼 만큼만 돌린다:
- 무엇을 돌릴지는 `node tools/check.cjs` 가 고른다(2026-12-15 사용자 「검사 비율 줄여줘」) — 일 한 묶음이 끝났을 때 한 번. 바꾼 파일에 걸린 검사만 · 같은 입력으로 이미 통과한 것은 건너뜀 · 무거운 검사는 짝 파일이 바뀔 때만(나머지는 「미룸」 으로 이름만 — 그 부분을 크게 고쳤을 때만 `--heavy`). 고치는 중간마다 돌리지 않는다.
- 설계표 글 몇 마디(낱말 · 문장 교체) — `python3 -I -X utf8 tools/bestiary-design.py check` 하나. 바뀐 지시문을 직접 뽑아 새 글이 들어갔는지 본다.
- 지시문 조립 코드(`lib/prompt-bestiary.js`) — `node tests/prompt-bestiary.cjs` 만.
- 화면 코드 — `node tests/screen.cjs` 만.
- 기질 · 상황 노출 · 소품 동작 · 자세 추천 · 직업컷 글 — `node tests/own-check.cjs` · `node tests/pose-scan.cjs`(2026-12-15 자세 모순 고치기 H-2).
- 여러 구조를 크게 바꿀 때만 전체 검사(`tests/*.cjs`).
