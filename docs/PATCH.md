<!-- 2026-12-16: Yali solarpunk selection 1 and all twelve casual images uploaded through connected GitHub app, non-force main updates. Casual 2 uses a fully clothed everyday alternative after the original was rejected. Original generated images preserved. -->
Warning: truncated output (original token count: 68349)
Total output lines: 1735

# 패치 기록

파일을 고친 쪽이 직접 한 칸 적는다. 규칙은 `AGENTS.md` 의 "5. 고쳤으면 적는다" 에 있다.

모양은 두 줄이 전부다. 한 칸은 `##` 으로 시작하고 `날짜 · 누가 · 무엇을 바꿨나` 를
가운뎃점으로 나눈다. 그 아래 `-` 줄에 `파일 — 왜/무엇` 을 파일마다 하나씩 적는다.
날짜는 `2026-12-04` 꼴, 누가는 `claude` 또는 `gpt`, 새 칸이 위로 간다.
이 안내글은 첫 `##` 앞이라 읽히지 않는다. `node tests/patch.cjs` 가 모양을 본다.







## 2026-12-17 · gpt · 학 아내 판타지 2번과 일상컷 등록
- .github/workflows/register-images.yml — 선택 2번 세계컷과 일상컷 1~11·90번 자동 등록 요청. 원본 보존, 정사각형 1·2·6·7번은 비율 유지 축소.

## 2026-12-17 · gpt · 가마이타치 판타지 2번과 일상컷 열두 장 등록
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90을 이미지·기록 저장소 main에 추가한 뒤 도감과 일상컷 색인 자동 등록을 요청. data/img.json은 직접 편집하지 않는다.
- 그림 저장소 — WebP 13장·생성 기록 13건·참고 해시 12개와 일상컷 묶음 검사 통과. 정사각형 1·2·3·8·9번은 등록용 사본만 비례 축소했으며 원본은 재생성 없이 보존. 실제 의상·구도·표정 차이와 5번 코스프레 식별 한계는 생성 기록에 남김.

## 2026-12-17 · gpt · 설사자 전승 3번과 일상컷 열두 장 등록
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90을 이미지·기록 저장소 main에 일반 갱신한 뒤 도감·색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- 그림 저장소 — WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 3·6·8번은 등록용 사본만 자르지 않고 비례 축소. 원본·실제 자세와 의상 차이 기록을 보존했다.

## 2026-12-17 · gpt · 년수 전승 3번 등록 재개
- 생성되어 있던 세계컷 3번과 일상컷 1~11·90의 WebP 13장 및 생성 기록을 원격 main에 반영했다. 기존 이미지와 다른 화풍 등록은 보존했다.
- .github/workflows/register-images.yml — 자동 등록을 요청한다. data/img.json은 워크플로가 갱신한다. 이미지 재생성 없이 원본 바이트·크기·참고 이미지 해시를 확인했다.

## 2026-12-16 · gpt · 가마이타치 전승 1번과 일상컷 열두 장
- .github/workflows/register-images.yml — 선택 1번(ours1) 세계컷과 일상컷 1~11·90의 자동 등록 요청. 도감 데이터는 등록기가 작성하며 직접 편집하지 않는다.
- 그림 저장소 — WebP 13장·생성 기록 13건·참고 해시 12개 검증. 2번은 원래 탈의 장면 생성 차단 후 완전히 입은 실내복 대안으로 등록하여 란제리 갈래는 미충족이다. 6번은 스키 리프트 대신 도시 광장으로 생성됐고 다른 관찰된 차이도 기록했다. 정사각형 2·90번은 등록용 사본만 비례 축소했고 원본은 모두 보존했다. 묶음 검사는 계획 구조만 통과했으며 실제 그림의 차이는 생성 기록을 따른다.

## 2026-12-16 · gpt · 학아내 전승 2번과 일상컷 열두 장 등록
- .github/workflows/register-images.yml — 선택 2번(ours1) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 이미지 해시 12개·일상컷 묶음 검사 통과. 정사각형 7·9번은 등록용 사본만 비례 축소했고 원본과 관찰된 자세·의상 차이는 보존했다. 재생성 없이 등록한다.

## 2026-12-16 · gpt · 갓파 전승 3번과 일상컷 등록
- .github/workflows/register-images.yml — 선택 3번(ours2) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 2·9번은 등록용 사본만 비례 축소했고, 생성 원본과 실제 자세·의상 차이는 기록에 보존했다.

## 2026-12-16 · gpt · 용문잉어 전승 2번과 일상컷 열두 장
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90을 등록하도록 요청. 도감 데이터는 자동 등록기가 작성한다. 자동 등록 3d8090e와 워크플로 성공을 확인했고 세계컷 1장·일상컷 12장·색인 12행이 모두 반영됐다.
- 그림 저장소 — WebP 13장과 생성 기록, 참고 해시 12개를 검사. 정사각형 3·8번은 자르지 않고 비례 축소하고 생성 원본은 모두 보존했다.

## 2026-12-16 · gpt · 불개 전승 일상컷 계획의 꼬리 가림 후보 제외
- tools/casual-plan.cjs — 꼬리·날개를 가리는 옷은 전승 의상 후보 단계에서 제외하여 최종 검사에서 반복 탈락하던 문제를 고쳤다. 숨기·코스프레 예외 유지. 불개 계획 첫 시도와 관련 검사 통과.

## 2026-12-16 · gpt · 삼족오 전승 1번과 일상컷 등록
- .github/workflows/register-images.yml — 선택 1번(ours1) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 2번은 원래 장면의 생성 차단 후 한 차례 재계획했고, 1·2·6·8·90번은 등록용 사본만 비례 축소했다. 원본은 보존하고 관찰된 차이와 11번 중복 회피 메타데이터 정정을 기록했다.

## 2026-12-16 · gpt · 옥토끼 솔라펑크 1번과 일상컷 자동 등록 요청
- .github/workflows/register-images.yml — 선택한 세계컷 1장과 일상컷 12장을 이미지·기록 저장소 main에 추가한 뒤 자동 등록을 요청. 13개 WebP 크기·참고 이미지 해시와 일상컷 묶음 검사 통과. 원본을 재생성하지 않고 보존했고, 정사각형 1·2·9·90번만 자르지 않고 비례 축소. 실제 구도·의상 차이는 생성 기록에 남김.

## 2026-12-16 · gpt · 타누키 솔라펑크 6번 및 일상컷 등록
- .github/workflows/register-images.yml — 선택 6번(gpt2) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 2·3·4·8·90번은 등록용 사본만 비례 축소했고, 생성 원본과 관찰된 의상·자세 차이는 보존했다. 재생성·삭제·강제 갱신 없음.

## 2026-12-16 · gpt · 라마수 솔라펑크 6번 및 일상컷 등록
- .github/workflows/register-images.yml — 선택 6번(gpt2) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 1·2·4번은 등록용 사본만 비례 축소했고, 생성 원본과 관찰된 의상·자세 차이는 기록에 보존했다. 재생성·삭제·강제 갱신 없음.

## 2026-12-16 · gpt · 닌키 난카 솔라펑크 2번 선택 등록 요청
- .github/workflows/register-images.yml — 세계컷 2번과 일상컷 1·3~11·90 등록·색인 자동 작업을 실행한다. 2번 일상컷은 생성 차단으로 비워 두며 원본은 재생성 없이 보존했다.

## 2026-12-16 · gpt · 엔칸타두 솔라펑크 6번 및 일상컷 등록
- .github/workflows/register-images.yml — 선택한 세계컷 6번(gpt2)과 일상컷 1~11·90의 이미지·기록 반영 후 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 1·6·7·90번은 등록용 사본만 비례 축소했으며 원본과 관찰된 차이를 보존했다.

## 2026-12-16 · gpt · 살라만더 솔라펑크 세계컷 4번과 일상컷 등록

- .github/workflows/register-images.yml — 세계컷 4번과 일상컷 1~11·90의 그림·기록 main 반영 후 자동 등록을 실행한다. 원본은 보존하고 재생성하지 않았다.

## 2026-12-16 · gpt · 엔칸타두 메카 2번 및 일상컷 업로드 복구
- .github/workflows/register-images.yml — 선택 2번(ours1) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 자동 도감·일상컷 색인 등록을 요청한다. data/img.json은 직접 고치지 않는다.
- 보관 파일에서 기존 결과를 복구해 WebP 13장·참고 해시 12개를 검증했다. 생성 원본은 재생성 없이 보존했고, 정사각형 1·2·4·7·90번만 등록용 사본을 비례 축소했다. 관찰된 차이는 생성 기록에 보존했다.

## 2026-12-16 · gpt · 켈피 솔라펑크 5번 및 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 5번(gpt1)과 일상컷 1~11·90의 이미지·기록을 main에 반영한 뒤 도감과 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 2·4·6·8·9·90번은 등록 사본만 비율대로 축소했고 원본은 재생성 없이 보존했다. 자세·의상·조명 차이는 생성 기록에 남겼다.

## 2026-12-16 · claude · 동아시아 전승 실루엣 여덟 더 — 빌려 쓴 꼴을 제 꼴로

- lib/look-bestiary.js — 사용자 「동아시아 전승 실루엣이 많이 모잘라?」 → 「응 늘려줘」. 동쪽 신수가 60종 중 28종 · 전승 120칸 중 56칸인데, 동아시아 옷에 맞는 꼴(겹옷 · 띠 두른 겉옷 · 짧은 주름 하의 · 긴 민소매 겉옷 등)이 모두 상한까지 차서 새 열 종 8칸이 사리 · 서아프리카 통옷 · 메소포타미아 나선 숄 꼴을 빌려 쓰고 있었다. 전승 꼴 여덟: `jacket_full_skirt`(짧은 저고리 · 풍성한 긴 치마) · `jacket_trousers`(저고리 · 통 넓은 바지) · `great_sleeve_robe`(큰 소매 겉옷) · `wound_robe`(감아 여민 긴 옷) · `belted_po`(띠 두른 긴 포 · 속치마) · `kosode_obi`(여며 입은 옷 · 넓은 허리띠) · `off_sleeve_robe`(한쪽 소매 벗은 긴 겉옷) · `padded_coat`(솜 누비 겉옷). 38 → 46 갈래라 상한이 네 번에서 세 번으로
- data/bestiary-design.json — 그림 없는 새 열 종의 전승 19칸만 옮겼다(옛 신수 칸은 그대로 — 네 번 찬 꼴 열넷에서 새 칸 하나씩 빠져 모두 세 번 안). 빌려 쓴 8칸: 우렁각시 1안 · 용문 잉어 2안 · 년수 1안 → 저고리 · 긴 치마, 우렁각시 2안(원삼) · 년수 2안 · 학 아내 2안 → 큰 소매 겉옷, 용문 잉어 1안 · 백택 2안 → 감아 여민 옷. 그 밖에 삼족오 1안 · 백택 1안 · 설사자 2안 → 띠 두른 포, 삼족오 2안 · 불개 1안 → 저고리 · 바지, 학 아내 1안 · 가마이타치 2안 · 갓파 2안 → 고소데 · 오비, 설사자 1안 → 한쪽 소매 벗은 추바, 불개 2안 → 솜 누비 겉옷, 가마이타치 1안 → 일옷(`open_coat_shorts`). 옷 · 노출 글은 꼴에 맞게 열 칸을 손봤다(용문 잉어 2안은 어깨로 넘긴 천 대신 두 팔에 건 긴 숄, 삼족오 2안은 무용총 그림대로 저고리에 통 넓은 바지, 학 아내 1안은 무릎 길이 고소데에 넓은 오비 등). 낱말 상한 안(가장 긴 것 1049)
- tools/look-spread.py — 새 열 종의 전승 꼴(LORE_V1 · LORE_V2)을 옮긴 값으로
- index.html — DESIGN_V 10, look-bestiary.js ?v=10
- AGENTS.md — 전승 46 갈래 · 상한 셋, 새 꼴 아홉의 뜻

## 2026-12-16 · gpt · 페가수스 솔라펑크 1번과 일상컷 등록
- .github/workflows/register-images.yml — 선택 1번(ours1) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 자동 도감 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 정사각형 3·6·8·90번은 등록용 사본만 비례 축소했고 생성 원본과 실제 자세·의상 차이는 기록에 보존했다. 재생성·삭제·강제 갱신 없음.
## 2026-12-16 · claude · 신수 열 더 — 삼족오 · 불개 · 우렁각시 · 용문 잉어 · 백택 · 년수 · 갓파 · 학 아내 · 가마이타치 · 설사자

- data/bestiary-design.json — 사용자 「신수공방에 추가 신수(괴수,괴이,영물,전승) 등 동아시아 위주로 10종 추가해줘」. 쉰 → 예순. 한국 셋(삼족오 영물 · 불개 괴수 · 우렁각시 전승), 중국 셋(백택 영물 · 년수 괴수 · 용문 잉어 전승), 일본 셋(갓파 괴이 · 학 아내 전승 · 가마이타치 괴이), 티베트 하나(설사자 영물). 이미 있는 것과 겹치는 쪽은 뺐다(이무기 — 뱀 · 용 계열이 이미 다섯, 강시 — 시체 · 부적 글씨 규칙). 나이는 AGE_SHARE 예순 목표(19세 12 · 동안 12 · 20대 초 15 · 중 12 · 후 9)에 맞춰 다섯 나이대에 둘씩 박아 `ages --dry` 0. 세계마다 1안 · 2안 중 하나는 덜 쓴 머리 · 눈 갈래, 노란 눈 없음. 설계는 사본 다섯 벌에서 두 종씩 따로 쓰고 합쳤다 — 합치니 덜 쓴 실루엣(견습 마법사형 8번 등)과 얼굴이 같은 값으로 몰려, 다섯 세계 실루엣 100칸은 남은 자리(상한 4 − 쓴 수)에 역할 · 장면을 보고 손으로 다시 짝짓고, 얼굴 · 몸은 새 칸만 60종 기준으로 다시 나눈 뒤 다른 신수와 셋 이상 다르게 28칸을 풀었다(옛 신수 칸은 그대로). 전승은 넘친 다섯 칸만 옮기고 옷 글을 꼴에 맞췄다 — 갓파 1안 `open_coat_shorts`(새 꼴) · 2안 걷어 올린 유카타(`hitched_robe`), 삼족오 2안 짧은 주름 하의(`pleated_divided`), 설사자 2안 `long_vest`, 백택 1안 겹옷(`layered_robe`). 낱말 상한 1050 을 넘던 전승 글은 뜻을 두고 줄였다(가장 긴 것 1050). 근거 주소는 전승 문서만 — 학 아내 · 우렁각시 · 설사자는 맞는 한국어 위키 문서가 없어 영어 문서 하나
- data/bestiary-casual.json — 열의 땅 여덟 곳 · 사건 열둘 안팎(사건 열쇠 앞머리 sj · bg · ur · ly · bz · nia · kpa · ts · km · snl). 유산 묶음: 삼족오 · 불개 · 우렁각시 korea, 백택 · 년수 · 용문 잉어 china, 갓파 · 학 아내 · 가마이타치 japan, 설사자 없음. 동쪽 일반 전승 장소 셋(산 사당 · 마을 우물 · 대숲)에 붙였다. 년수의 설 · 섣달그믐 사건과 겨울 장소는 겨울로 묶었다(한여름에 「해가 바뀌는 순간」 이 짜이지 않게)
- data/casual-own.json — 열의 90번(세계마다 다른 일 · 다른 자세). 서기 · 가장자리 자세와 sig_* 위주
- lib/look-bestiary.js — 전승 실루엣 `open_coat_shorts`(짧은 겉옷 · 가슴띠 · 짧은 하의 — 한텐 · 핫피 같은 동아시아 일옷). 새 열 종의 일옷이 짧은 튜닉 하나에 몰려서. 38 갈래(40 이 되면 상한이 3 으로 내려간다)
- tools/look-spread.py — 새 열 종의 전승 1안 · 2안 꼴을 LORE_V1 · LORE_V2 에 박았다(`--respread` 가 옷 글과 다른 꼴로 바꾸지 않게)
- index.html — DESIGN_V 9, look-bestiary.js ?v=9
- README.md · AGENTS.md — 신수 예순, 실루엣 상한 넷과 합친 뒤 손질하는 차례

## 2026-12-16 · gpt · 페가수스 메카 선택 3번 및 일상컷 등록
- 세계컷 3번(ours2)과 일상컷 1~11·90번을 추가한다. 원본은 재생성 없이 보존했다.
- WebP 13장 크기·참고 해시 12개·일상컷 묶음을 확인했다. 정사각형 2·6·90번은 등록용 사본만 비례 축소했고, 실제 자세·의상·구도 차이는 생성 기록에 남겼다.
- .github/workflows/register-images.yml — 이미지·기록 반영 후 도감과 일상컷 색인을 자동 등록한다. data/img.json은 직접 편집하지 않는다.

## 2026-12-16 · gpt · 닌키난카 메카 1번과 일상컷 등록
- .github/workflows/register-images.yml — 선택한 세계컷 1번(ours1)과 일상컷 1~11·90의 이미지·기록 main 반영 후 자동 도감 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사를 통과했다. 정사각형 1·2·7·9·90번은 등록용 사본만 비례 축소했다. 5번은 생성 전 거절로 같은 코스프레 갈래를 다시 계획해 제작했고, 생성된 원본은 재생성 없이 보존했다. 자세·의상·장비 차이는 생성 기록에 남겼다.

## 2026-12-16 · gpt · 라마수 메카 등록
- .github/workflows/register-images.yml — 세계컷 1번과 일상컷 1~11·90의 도감 자동 등록 요청. 원본 보존, 재생성 없음.

## 2026-12-16 · gpt · 타누키 메카 2번과 일상컷 등록
- .github/workflows/register-images.yml — 선택 세계컷 2번(ours1)과 일상컷 1~11·90의 이미지·생성 기록 main 반영 후 자동 도감 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사를 통과했다. 정사각형 4·8·9번 등록 사본만 비례 축소했고, 원본은 재생성 없이 보존했다. 실제 의상·자세·구도 차이는 기록에 남겼다.

## 2026-12-16 · gpt · 옥토끼 메카 4번과 일상컷 자동 등록
- .github/workflows/register-images.yml — 선택 4번(ours2) 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- WebP 13장·참고 해시 12개와 일상컷 묶음 검사 통과. 정사각형 7·8·9·90번은 등록용 사본만 비례 축소했으며 생성 원본과 실제 자세·의상 차이는 기록에 보존했다. 재생성·삭제·강제 갱신 없음.

## 2026-12-16 · gpt · 도깨비 메카 선택 2번 및 일상컷 등록
- 세계컷 2번(ours1)과 일상컷 1~11·90번 이미지 및 생성 기록을 main에 반영했다. 원본은 재생성 없이 보존했다.
- WebP 13장·참고 해시 12개·일상컷 묶음 검사를 통과했다. 정사각형 4·6·7·8·9·90번은 등록용 사본만 비율을 유지해 축소했고, 자세·의상·장면 차이를 기록에 남겼다.
- .github/workflows/register-images.yml — 도감 및 일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.

## 2026-12-16 · gpt · 도깨비 사이버펑크 4번과 일상컷 자동 등록
- .github/workflows/register-images.yml — 세계컷 4번(ours2)과 일상컷 1~11·90의 이미지·기록을 main에 반영한 뒤 자동 도감 등록을 요청한다. 원본은 재생성 없이 보존하고 data/img.json은 직접 편집하지 않는다.

## 2026-12-16 · gpt · 옥토끼 사이버펑크 4번과 일상컷 등록
- .github/workflows/register-images.yml — 선택한 4번(ours2) 세계컷과 일상컷 1~11·90의 자동 도감·일상컷 색인 등록을 요청한다. 이미지 13장·참고 해시 12개·묶음 검사 통과.
- 생성 원본은 재생성 없이 보존했다. 정사각형 1·2·9번만 등록용 사본을 비례 축소했으며 의상·자세·눈색 등 관찰된 차이는 생성 기록에 남겼다.

## 2026-12-16 · gpt · 얄리 사이버펑크 5번과 일상컷 자동 등록
- .github/workflows/register-images.yml — 세계컷 5번(gpt1)과 일상컷 1~11·90을 이미지·기록 저장소 main에 반영한 뒤 자동 도감 등록을 요청한다. data/img.json은 직접 편집하지 않는다.
- 13개 WebP의 계획 크기와 12개 참고 해시를 확인했다. 정사각형 1·2·3·7·9·90번은 자르지 않고 비율대로 축소했으며 원본과 실제 자세·구도·의상 차이를 기록에 보존했다. 재생성·삭제·강제 갱신 없음.

## 2026-12-16 · gpt · 닌키난카 사이버펑크 1번 및 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 1번(ours1)과 일상컷 1~11·90의 이미지·생성 기록 main 반영 후 자동 도감 등록을 요청한다. data/img.json은 직접 고치지 않는다.
- WebP 13장과 참고 해시 12개 및 일상컷 묶음 검사를 통과했다. 정사각형 2·4·7번은 등록용 사본만 비율을 유지해 축소했고, 원본을 재생성 없이 보존했다. 자세·의상·눈색·잔존 장비 차이는 생성 기록에 남겼다.
## 2026-12-16 · gpt · 라마수 사이버펑크 선택 4번 및 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 4번(ours2)과 일상컷 1~11·90번 자동 도감 등록 요청. WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과.
- 생성 원본 보존·재생성 없음. 정사각형 3·4·6·9·90번은 등록용 사본만 비례 축소했으며 실제 의상·자세·구도 차이는 생성 기록에 남겼다.

## 2026-12-16 · gpt · 살라만더 사이버펑크 선택 1번 및 일상컷 등록
- 세계컷 1번(ours1)과 일상컷 1~11·90번을 등록한다. 원본 생성 이미지는 재생성 없이 보존했다.
- 정사각형 1·8·9·90번은 등록용 사본만 비율을 유지해 1024×1024로 축소했다. 자세·구도 차이는 생성 기록에 남겼다.
- .github/workflows/register-images.yml — 두 이미지 저장소 반영 후 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 고치지 않는다.

## 2026-12-15 · gpt · 켈피 사이버펑크
- 세계컷 4번(우리 2안), 일상컷 1~11 · 90 등록 요청. 이미지 13장과 기록을 main에 추가. 생성 원본 보존, 재생성 없음. 일부 자세·의상·구도 차이는 기록에 남김.

## 2026-12-15 · gpt · 페가수스 사이버펑크 1번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택한 세계컷 1장과 일상컷 1~11·90의 자동 도감 등록을 요청. 원본 보존, 임의 재생성 없음. WebP 13장·참고 해시 12개 검증, 실제 자세·의상·구도 차이는 기록에 보존.

## 2026-12-15 · gpt · 페가수스 스팀펑크 5번과 일상컷 자동 등록
- .github/workflows/register-images.yml — 세계컷 5번(gpt1)과 일상컷 1~11·90번의 이미지·생성 기록 main 반영을 확인하고 자동 도감 등록을 실행한다. 원본 보존, 재생성 없음.

## 2026-12-15 · gpt · 살라만더 스팀펑크 선택 6번과 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 1장과 일상컷 1~11·90(12장)을 그림·기록 저장소 main 반영 후 자동 등록. 13개 WebP와 참고 해시 12개·일상컷 묶음 검사 통과. 3·4·8·9·90번 정사각형 비례 축소, 원본 보존·재생성 없음. 실제 자세·의상·소품 차이는 생성 기록에 보존

## 2026-12-15 · gpt · 엔칸타두 스팀펑크 1번과 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 1번(ours1)과 일상컷 1~11·90 자동 등록 요청. 원본 보존·재생성 없음, 정사각형 4·6·8번 비례 축소와 관찰된 차이를 기록.

## 2026-12-15 · gpt · 닌키난카 스팀펑크 6번과 일상컷 등록
- 선택 6번(gpt2) 세계컷 1장과 일상컷 1~11·90(12장)을 그림 저장소 main에 추가. 기존 그림과 원본은 보존하고 재생성하지 않았다.
- 13개 WebP와 12개 참고 이미지 해시를 확인. 정사각형 1·2·7·8번은 자르지 않고 비율대로 축소. 3·5·8번의 기존 의상·장소·구도 중복 4건과 실제 자세·소품 차이는 생성 기록에 남겼다.
- .github/workflows/register-images.yml — 등록 요청을 추가해 도감과 일상컷 색인을 자동 생성한다(data/img.json 직접 편집 없음).

## 2026-12-15 · claude · 검사 고르개 — 바꾼 파일에 걸린 검사만(사용자 「검사 비율 줄여줘」)
- tools/check.cjs — 새 도구(화풍공방 `shared/tools/` 사본). `node tools/check.cjs` 한 줄이 바꾼 파일(origin/main 과 견줘 커밋한 것 + 아직 안 한 것)에 걸린 검사만 골라 돌린다. 걸린 파일은 검사 글에 적힌 파일 이름을 따라가 찾고(실제로 읽는 파일과 견줘 놓친 것 없음), 같은 입력으로 이미 통과한 검사는 건너뛰고(`.git/atelier-check.json` — 커밋 안 됨), 무거운 검사는 바뀐 파일의 짝일 때만 돌고 나머지는 「미룸」 으로 이름만 알린다(`--heavy` · `--all` · `--list` · `--why`). 전체 10개 76초 — 직업컷 표 하나를 바꾸면 5개 54초 → 4개 21초
- tests/check.json — 이 공방 설정: 무거운 검사(10초 넘는 것) 3개와 잰 시간 · 짝(pair) — lib/prompt-*.js → pose-scan.cjs · data/casual-own.json → pose-scan.cjs/own-check.cjs
- AGENTS.md — 「검사」 절 머리에 규칙: 검사는 이 한 줄로 일 한 묶음 끝에 한 번, 고치는 중간마다 돌리지 않고 아래 목록을 줄줄이 돌리지 않는다(「바꾼 만큼만」 이 CLAUDE.md 에만 있어 GPT 세션이 읽는 이 문서에는 검사 목록만 있었다)
- CLAUDE.md — 같은 규칙 한 줄

## 2026-12-15 · claude · 직업컷 자세 겹침 풀기(사용자 「신수 직업컷 수정」)
- data/casual-own.json — 자세 모순 고치기로 자세를 옮기면서 한 신수의 여섯 세계 90번 자세가 겹친 열한 신수 열세 줄을 안 쓴 자세로(`tests/casual-tables.cjs` 「90번 자세는 세계마다 다르다」가 깨져 있었다). 손 모양 · 몸 방향이 같은 갈래에서 그 줄 장소에 되는 것만 골랐다: phoenix lore · jinn lore → wrap_close, phoenix · fae · nekomata · thunderbird mecha · yukionna steampunk → camera_shot, sphinx mecha → stand_raise_3q, tengu mecha → raise_chest, tengu steampunk → stand_hold_full(손 sig_low), asena mecha → light_check(손 sig_raise), balam cyberpunk → light_check, banshee mecha → prop_detail. 바뀐 자세와 안 맞는 글 세 줄만 고쳤다 — tengu steampunk 「reading the wind with her chin lifted」, balam cyberpunk 「standing side-on at the parapet」, banshee mecha 「standing at the rail before the great window」
## 2026-12-15 · gpt · 라마수 스팀펑크 2번과 일상컷 12장 자동 등록 요청
- .github/workflows/register-images.yml — 세계컷·일상컷 이미지와 생성 기록 main 반영 뒤 도감·일상컷 색인 자동 등록 실행. 13장 크기·12개 참고 해시 확인, 정사각 3·7·8·90번 전체 화면 비례 축소, 생성 원본 보존·재생성 없음. 묶음 검사에서 다른 세계와 장소·자세 중복 알림 5건은 생성 기록에 보존

## 2026-12-15 · gpt · 얄리 스팀펑크 선택 5번 · 세계컷과 일상컷 12장 자동 등록 요청
- .github/workflows/register-images.yml — 세계컷 1장·일상컷 12장과 생성 기록을 main에 반영하고 자동 등록 실행. 원본 보존·정사각형 비례 축소·참고 해시 검증, 실제 자세·구도 차이를 기록

## 2026-12-15 · claude · 검사 손질 — 줄 찾기 색인(사용자 「검사 수정 실제로 진행해줘」)
- lib/casual-tree-v2.js — 공용 원본(화풍공방 shared/) 맞춤: `by()` 가 표 배열을 처음 볼 때 열쇠 색인을 지어 둔다(줄 하나 찾을 때마다 배열을 훑던 것 — 계획 · 지시문은 고치기 전과 글자 그대로, 계획 시간은 절반쯤). `freeCheck` 의 틀린 것 글은 영어로(다른 공방 낱말 검사가 깨져 있었다)

## 2026-12-15 · gpt · 타누키 스팀펑크 선택 5번 · 세계컷과 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 1장과 일상컷 12장의 이미지·기록 main 반영 후 자동 등록 실행. 생성 원본 보존, 재생성 없음

## 2026-12-15 · gpt · 옥토끼 스팀펑크 세계컷 6번과 일상컷 자동 등록 요청
- .github/workflows/register-images.yml — 세계컷 1장·일상컷 12장 및 생성 기록 커밋을 등록 워크플로로 반영, 원본 보존·비례 축소·참고 해시 검사 완료

## 2026-12-15 · gpt · 도깨비 스팀펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 기존 장면 6912컷과 전승·판타지 각 11컷 대조. 정사각 3·6·8·9·90번 전체 화면 보존 비례 축소. 생성 원본 보존·재생성 없음, 실제 자세·의상·구도 차이 기록. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · claude · 자세 모순 고치기 5 — 남은 직업컷 줄 · 시선(C-7)(사용자 「남은것 작업해줘」)
- tests/own-check.cjs — 공용 원본(화풍공방 shared/tests) 맞춤: C-7 시선 규칙을 더했다. 자세 추천 시선이 카메라인데 글이 「watching · surveying · looking over …」, 든 것인데 「watching the …」, 위인데 「looking down」 이면 틀림(하이픈 낱말 「bird-watching」 은 뺀다)
- data/casual-own.json — C-3 자세 바꾸기로 생긴 시선 어긋남 6줄(naga · balam · baekho · banshee 둘 · thunderbird — 자세 추천 시선이 든 것이라 「looking down over the city」 · 「looking out at the nebula」 같은 글을 든 소품을 보는 글로)

## 2026-12-15 · claude · 자세 모순 고치기 4 — 쥐는 법(G) · 뒷모습 코스프레 상징 줄 · jog_env 이름(사용자 「추천대로 진행」)
- lib/casual-tree-v2.js — 공용 원본 동기화: farSignTail — 뒤쪽 몸(뒤 3/4 · 등) 코스프레 컷의 상징 줄 끝에 「뒤에서 보이는 것으로만(머리 장식 · 등 문장 · 망토 · 메거나 든 것), 앞을 렌즈로 비틀지 않는다」
- lib/prompt-casual-bestiary.js — 코스프레 상징 줄에 farSignTail
- data/casual-tree-v2.json — jog_env 한글 이름 「조깅 — 풍경 속 옆모습」 → 「조깅 — 풍경 속 뒷모습, 어깨 너머 돌아보기」(값이 뒤 3/4 + 어깨 너머)
- tests/own-check.cjs — 공용 원본 동기화: jog_env 를 빼던 줄을 없앰

## 2026-12-15 · claude · 자세 모순 고치기 3 — 직업컷 글 · 소품 동작(C-3 · C-4 · C-5) · 재발 방지 검사와 일하는 법(H-1 · H-3 · H-4)(사용자 작업 지시문 「자세-모순-고치기」)
- lib/casual-tree-v2.js · data/casual-tree-v2.json — 공용 원본 동기화: 소품 동작 sig_work(「works with {prop}」 · 손 자리는 직업컷 장면 메모가 정한다, own_only — 직업컷만), useFits 가 own_only 동작은 ownProp 있는 컷만
- data/casual-own.json — (C-3) 도구 글인데 소품 동작이 없던 38줄: 그 장소에서 되는 소품 추천 + 동작으로(prop_detail · counter_cup · stand_use · counter_work … — 계획기가 줄마다 직업컷을 짓는지 확인, 돌아보는 추천은 글이 돌아볼 때만), tengu/mecha · griffin/solarpunk 글을 한 손 동작에 맞추고 succubus/mecha 는 태블릿을 안 든 글로 · prop 뺌, naga/cyberpunk 돌아보기 · balam/cyberpunk 웅크림 글을 추천에 맞춤, (C-4) sig_both → sig_work 61줄
- data/casual-tree-v2.json — 추천 한글 이름에 방향 더함(mg_isle 「(뒷모습)」, 어깨 너머 돌아보기 추천 uw_glass_side · sp_balloon · cp_roof_rail · curtain_open_waist · conduct_beat_three 「(어깨 너머 돌아보기)」), kneel_clasp note(열쇠 이름은 옛 뜻)
- tests/own-check.cjs — 새 검사(공용 원본): 직업컷 활동 글 × 자세 추천 · 소품 동작(두 손 모음 · 두 손 · 허리 손 · 무릎 · 앉기 · 웅크림 · 걷기 · 돌아보기 · 도구인데 소품 동작 없음) + 추천 한글 이름의 방향(H-3)
- AGENTS.md — 「자세 · 손 · 직업컷 글을 같이 본다」 절(H-4), CLAUDE.md — 검사는 바꾼 만큼만 목록에 own-check · pose-scan 한 줄

## 2026-12-15 · claude · 자세 모순 고치기 2 — 뒷모습 상황(D) · 옆모습 카메라 쪽 소품(E) · 이것만 든다 × 반응 물건(F) · 조립 지시문 검사(H-2)(사용자 작업 지시문 「자세-모순-고치기」)
- lib/casual-tree-v2.js — 공용 원본 동기화: (D) situOk — 상황 표 front 줄(앞에서만 보이는 상황)은 뒤쪽 몸(뒤 3/4 · 등) 컷에 안, (E) useFits — 「toward / at the camera」 소품 동작(건배 · 내밀기 · 전단 · 물총 · 의자 돌리기)은 옆모습 컷에 안
- lib/casual-text.js — 상황 노출 undone · knot · tie_loose · sleeves_up · snow_flurry · dryer_gust 에 "front": true
- tests/pose-scan.cjs — 새 검사(공용 원본, 손으로 고치지 않는다): 표본 카드 여섯 × 세계 × 씨앗 하나로 묶음 여덟 장 + 직업컷을 지어 A-1 · A-2 · B · C · D · E · F 모순이 하나라도 나오면 1. 기질 표 · 상황 노출 · 소품 동작 · 자세 추천을 고치면 돌린다

## 2026-12-15 · claude · 새 다리 자세 열 — 공통 v2 자세 · 장소 특징 · 추천(사용자 「새 다리 자세 진행」)
- data/casual-tree-v2.json — 공통 원본(shared/sync-casual.cjs) 동기화: 자세 열 — 한쪽 다리 뒤로 접어 서기 · 징검다리 건너기 · 웅덩이 뛰어넘기 · 해먹에 누워 흔들리기 · 벤치에 누워 한쪽 무릎 세우기 · 빙글 돌기 · 신나서 뛰어오르기 · 달리기 · 얕은 물에서 물 차기 · 앉아 구두 신기(다리가 보이는 무릎 위 · 전신 · 배경 구도만, 해먹 · 벤치는 전신 · 배경만), 장소 특징 stones · hammock · bench · wade(그 공방에 있는 장소에만), 두 팔 균형 손 · 하이힐 신기 손이 새 자세를 받고, 추천 열(달리다 뒤돌아보기 포함). 시험 계획(도시 810 · 삼국 540 · 원소 540 · 신수 1620컷)에서 새 자세 31 · 12 · 10 · 59컷

## 2026-12-15 · claude · 지시문 검토 5묶음 — 시간 · 날씨 · 재질 · 소품 글 순서(사용자 「응 진행해줘」)
- lib/casual-tree-v2.js — 공용 원본 동기화: propAction(소품 동작 글의 {prop} 자리가 문장 가운데면 소품 글 첫 마디만 넣고 쉼표 · 「 — 」 뒤 꾸밈은 문장 끝에 — 검토 C433), 사건 틀 {her_gift} · {her} 는 소품 글 첫 쉼표 앞까지
- data/bestiary-casual.json — place_times 에 밤 줄(night · midnight · starry · moonlit … — 「하룻밤 만에」 · night robe 빼고 — 꿈 장면 「별 사이 밤기차」 에 아침 출근길, 검토 I510), banned 판타지 · 스팀펑크 · 옛 장소에 vinyl · latex · PVC(검토 C001), 장마 글에서 「under low grey skies」 뺌(검토 I432)
- tools/casual-plan.cjs — textTimes 줄끼리 겹치는 시간대가 없으면 앞 것을 둔다
- lib/prompt-casual-bestiary.js — 사건 틀 소품 글은 첫 쉼표 앞까지, PROP 줄을 propAction 으로(꾸밈은 문장 끝 — 「…, its brim edge glowing faintly at chest height」 같은 것)

## 2026-12-15 · claude · 지시문 검토 4묶음 — 자유 설계 제출본 분리 · 비율 · 구도 규칙(사용자 「4번 묶음 진행」)
- lib/casual-tree-v2.js — 공용 원본 동기화: freeSubmit(채운 자유 설계 지시문에서 설계 주문 줄 — 머리 · 피할 최근 장면 · 자주 쓴 소품 · 사건 종류 · 사건 거리 · 기질 · 옷 갈래 · 같은 묶음 옷 말고 · 열린 상황 목록 — 을 뺀 제출본), freeCheck(안 채운 줄, Framing 이 Output · FRAME 줄과 다른 비율 · 방향 — 검토 I118)
- lib/casual-text.js — FREE_DESIGN head 자유 설계 머리말 끝에 네 문장 — 한 순간만(검토 C059), 출력 비율로 Framing(I118), 활동 물건이 다 보이는 구도(S216), 그림 모델엔 채운 줄만 간다
- tools/api-draw.cjs — 자유 칸은 freeCheck 로 거르고 제출본으로 그린다, 기록 submitted_prompt
- tools/prompt-pack.cjs — submit 명령
- IMAGE_RULES.md · docs/GPT_WORLD.md — 자유 칸은 제출본으로 그리고 기록 submitted_prompt

## 2026-12-15 · claude · 지시문 검토 3묶음 — 구도 범위 + 구도 비율(사용자 「3번 묶음 진행」 · 구도 제안 · 「전신 하나를 줄이고 허리 위를 하나 늘려줘」)
- lib/casual-tree-v2.js — 공용 원본 동기화: 구도 몫 frameQuota · frameAlloc · frameCap(가까이 13 · 허리 22 · 무릎 25 · 전신 25 · 배경 15 — 여덟 장 1 · 2 · 2 · 2 · 1, 열한 장 1 · 2 · 3 · 3 · 2), 발이 안 보이는 구도면 옷 글에서 신발 조각 빼기(fitOutfit), 얼굴 클로즈업엔 팔 한 줄(armText) 없음, 다리가 특징인 옷(미니 · 반바지 · 높은 트임 · 스타킹)은 가까운 컷에 안 고름(코스프레 빼고)
- data/casual-tree-v2.json — 허리 · 무릎에서 일어나는 사건(매듭 다시 묶기 · 벨트 · 무릎 위 뜨개 · 고양이 …)은 그 부위가 보이는 구도만, 걷기는 무릎 위 이상 · 한 발 올리기는 허리 위 빼고, 전신 구도 글에 「화면 높이를 크게 채운다」
- tools/casual-plan.cjs — 구도를 여섯 가지 고루 대신 공용 frameQuota 몫으로, 묶음 규칙 · 둘째 판 거르기의 구도 한도도 frameCap 으로(하반신이 보이는 구도: 실측 49~64% → 시험 70~82%)
- lib/prompt-casual-bestiary.js - 조립부 — Outfit 줄에 fitO(발이 안 보이는 구도면 신발 조각 빼기 — 직업컷 · 코스프레 원문은 그대로), 얼굴 클로즈업이면 팔꿈치 꼬리 없음

## 2026-12-15 · claude · 지시문 검토 2묶음 — 눈 · 손 · 기질 반응(사용자 「2번 묶음 진행」)
- data/bestiary-casual.json · data/casual-tree-v2.json — 눈 감은 사건 열아홉(볕 쬐며 졸기 · 눈 감고 비 맞기 …)의 표정 후보에서 눈 뜬 calm · curious · proud 빼고, 둘이 안 되면 sleepy · relieved(검토 I245 · I432)
- lib/casual-text.js · lib/prompt-casual-bestiary.js — 사건 글이 눈을 감게 하면 사건 시선 줄을 gazeClosed 로

## 2026-12-15 · claude · 지시문 검토 1묶음 — 작은 확실한 수정(사용자 「1번부터 시작」)
- tools/casual-plan.cjs — 직업컷(ownCut) 표정에서 입술 내밀기(EXPR_PRESET_ONLY)를 뺀다 — 자세의 시선 줄과 「눈 감고 입술」 이 부딪혔다(검토 S202 · E024)
- data/casual-tree-v2.json — 손 hip 글 「rests on her hip」 → 「rests at her waist, elbow out」(허리 위 컷의 「골반은 화면 밖」 과 부딪혔다)
- lib/casual-text.js — 상황 knot · waist_tied 는 허리 위 이상 구도만, waist_tied 옷 조건에서 coat · parka · trench 빼기
## 2026-12-15 · claude · 좁은 화면 세계 · 화풍 고르기 칸 한 줄
- lib/dex.js — 사용자 「세계 고르는 탭을 … 셀렉트박스로」 · 「화풍고르기는 도감 메인으로」 → 「A안으로」. 좁은 화면(600px 이하)은 세계 탭 대신 막대에 세계 · 화풍 고르기 칸 두 개, 화풍은 시트에서 뺐다. 넓은 화면은 그대로(「넓은 화면에서는 그대로두고」). 화풍이 막대에 보이니 거르기 숫자에서 뺐다(「숫자에서 빼줘」)
- lib/bestiary.css — .duo 두 칸 · 자체 화살표를 둥근 끝 안쪽(오른쪽 16px)에(「화살표 위치가 너무 밖에 있어서」)
- tests/screen.cjs — 덮개에 세계 탭 · 시트 속 화풍 없음, 화풍은 숫자에 안 셈, 세계 칸 고르기, 칸 44px · 화살표 안쪽
- index.html — bestiary.css v9 · dex.js v16

## 2026-12-15 · claude · 임시 화면 폭 살피기(?vp) 걷기
- index.html — 사용자 폰에서 inner 344 · scroll 344 · 넘친 칸 없음을 확인해 ?vp 표시를 지웠다

## 2026-12-15 · claude · 폰 크롬에서 거르기 막대가 화면 밖으로 밀리던 것
- lib/bestiary.css — 사용자 폰 ?vp: client 344 · scroll 391, 범인 div.bar-top. 막대(grid) 한 칸이 속 내용 폭을 따라가 크롬이 글자를 키우면 찾기 칸이 넓어져 391px까지 밀렸다. 한 칸을 minmax(0, 1fr) 로 묶었다
- tests/screen.cjs — 덮개 화면에서 찾기 칸 · 거르기 단추 글자를 20px 로 키워도 가로로 안 넘치는지
- index.html — bestiary.css v8

## 2026-12-15 · claude · 임시 화면 폭 살피기(?vp)
- index.html — 폴드 덮개에서 처음 열 때 확대돼 맨 위로 단추가 잘린다는 말(사용자 2026-12-15). 내 쪽 크롬 흉내로는 안 나와 폰에서 숫자를 본다. 주소에 ?vp 가 있을 때만 왼쪽 위에 폭 · 배율 · 넘친 칸을 띄운다. 원인 찾으면 지운다

## 2026-12-15 · claude · 거르기 풀기가 보기 · 화풍도 되돌림
- lib/dex.js — 사용자 「같이 풀기」. 풀기가 찾기 · 지역 · 세계 · 그림만 되돌려, 보기나 화풍을 바꿔 둔 채 풀면 거르기 단추가 「거르기 · 1」 로 남았다. 보기(md) · 화풍(st)도 기본값으로.
- index.html — dex.js v15.
- tests/screen.cjs — 일상컷만 보기에서 풀기를 누르면 보기가 「세계 + 일상」 으로.

## 2026-12-15 · claude · 폴드 덮개 화면 — 거르기 막대 · 시트, 작게 두 줄, 목록 가로 한 줄
- lib/dex.js — 사용자 「모바일 환경(폴드5) 에서 보기 편하게, 상단에 셀렉트 박스랑 하단 리스트 ui 수정안 검토해줘」 → 「이대로 진행」. 도구 띠를 막대(찾기 · 거르기 단추 · 세계 칸)와 판(그림 · 보기 · 화풍 · 지역 · 모양 · 크기 · 다 봤음 · 풀기)으로 나눴다. 600px 아래에선 판이 아래에서 올라오는 시트(어둡게 깐 뒤 · Esc · 「N개 보기」로 닫힘), 넓은 화면은 막대 아래에 그대로. 거르기 단추의 숫자는 그림 · 보기 · 화풍 · 지역 가운데 기본값과 다른 것의 수(사용자 「그림·보기·화풍·지역만 세서」). 크기를 안 고르면 좁은 화면은 작게(두 줄) — 옛 저장(bestiary_dex_v1)의 size 는 늘 normal 이 들어 있어 골랐는지 몰라 v2 로 옮기며 뺐다. 「맨 위로」 단추.
- lib/bestiary.css — 누르는 자리 44px(찾기 · 셀렉트 · 칸 · 단추 · 낮/밤). 600px 아래: 머리 한 줄(부제 · 장식 숨김, 낮/밤 오른쪽 위) · 거르기 띠가 위에 붙음 · 세계 칸 가로로 밀기 · 시트 · 최근 썸네일 72px · 목록 보기 세계 그림 가로 한 줄.
- lib/words.js — 거르기 · 거르기 · {n} · 거르기 설정 · {n}개 보기 · 맨 위로 · 크기.
- index.html — bestiary.css v7 · words.js v8 · dex.js v14.
- tests/screen.cjs — 폴드 덮개 344×882: 첫 화면 카드 · 작게 · 44px · 시트 열고 닫기 · 붙는 띠 · 넘침 0.

## 2026-12-15 · gpt · 도깨비 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 1~11·90번 도감·일상컷 설명 자동 등록 실행. WebP 13장과 참고 해시 12개, 묶음 검사 통과. 정사각 3·7·8번 전체 화면 보존 비례 축소. 자세·구도·계절·6번 현대 비상구 표지 차이 기록, 원본 보존·재생성 없음. 공용 Git과 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · gpt · 옥토끼 판타지 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 2안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 공방 사용 6840컷과 전승 11컷 대조. 정사각 3·4·7·8번 전체 화면 보존 비례 축소. 4번 의상 프롬프트의 헤드셋 마이크가 그대로 나온 판타지 불일치와 실제 자세·의상 차이를 생성 기록에 보존. 생성 원본 재생성 없음. 공용 Git·전용 sparse worktree, 일반 push. data/img.json은 워크플로가 작성한다.


## 2026-12-15 · gpt · 타누키 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 기존 장면 6828컷과 전승 11컷 대조. 정사각 3·6·8번 전체 화면 보존 비례 축소. 실제 자세·구도·의상 차이 기록, 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · gpt · 얄리 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 1안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 공방 사용 6816컷과 전승 11컷 대조. 정사각 3·7·9·90 전체 화면 보존 비례 축소. 실제 구도·자세·의상 차이 기록, 원본 보존·재생성 없음. 공용 Git과 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · gpt · 닌키난카 판타지 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 2안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 사용 장면 6744컷과 전승 11컷 대조. 정사각 1·8번 전체 화면 보존 비례 축소. 실제 자세·구도 차이 기록, 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · gpt · 살라만더 판타지 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 2안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 사용 기록 6720컷 대조. 정사각 4·6·8·9번 전체 화면 보존 비례 축소. 실제 자세·의상·소품 차이를 기록하고 원본 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-15 · gpt · 라마수 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 1안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 사용 기록 6466컷과 진행 계획 21컷 대조. 정사각 2·6·8·90번 전체 화면 보존 비례 축소. 실제 자세·의상·소품 차이는 생성 기록에 보존하고 원본 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 엔칸타두 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 사용 기록 6708컷 대조. 정사각 4·7번 전체 화면 보존 비례 축소. 생성 원본 보존·재생성 없음, 실제 자세·의상·소품 차이 기록. 공용 Git·전용 sparse worktree와 force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 켈피 판타지 4번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 4번(ours2)과 일상컷 1~11·90 등록 요청. 원본 보존, 재생성 없음.

## 2026-12-14 · gpt · 페가수스 전승 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 사용 기록 6,600컷과 진행 계획 12컷 대조. 정사각 4·8번 전체 화면 보존 비례 축소. 실제 자세·의상·소품 차이 기록, 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 켈피 전승 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 기존 사용 기록 6540컷 대조. 정사각 2·9번 전체 화면 보존 비례 축소. 실제 자세·의상·소품 차이 기록, 생성 원본 재생성 없음. 공용 Git·전용 sparse worktree와 force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 엔칸타두 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 GPT 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 장면 사용 기록 6504컷 대조. 정사각 2·9·90번은 전체 화면을 보존해 비례 축소. 실제 자세·의상·소품 차이 기록, 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree와 force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 얄리 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. WebP 13장·참고 해시 12개·묶음 검사 통과. 장면 기록 6,475컷과 진행 계획 21컷 대조. 정사각 3번은 전체 화면을 보존해 비례 축소. 실제 의상·자세·소품 차이 기록, 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · claude · 동물 무늬 · 가죽 · 페이크 퍼 옷 열일곱(사용자 「레오파드 가죽이랑 털옷 넣어줘. 비슷한 계열 옷 더 넣어도 좋을거 같은데」)
- data/casual-tree.json · data/casual-tree-v2.json — 화풍공방 공통 원본 동기화(레오파드 아홉 · 지브라 · 파이톤 · 스네이크 · 크록 · 타이거 · 카우 · 화이트 폭스 · 밍크 — 털은 faux-fur, start_median)
- data/bestiary-casual.json back_cover — 「long … coat」 · 스윙코트 · 파카도 등 덮는 옷(새 퍼 롱코트 · 밍크 코트 · 스윙코트 · 파카가 날개 · 꼬리 신수의 전승 컷에 안 오게)

## 2026-12-14 · gpt · 옥토끼 전승 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 장면 기록 6408컷과 진행 계획 12컷 대조. 정사각형 2·90번 전체 화면 비례 축소, 자유 11번 가로 원본 보존. 실제 자세·의상·소품 차이 기록, 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree와 force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 바쿠 솔라펑크 2번과 일상컷 12장 등록
- data/img.json — 선택 2번(ours1) 세계컷과 1~11·90번 일상컷을 셋째 이미지 저장소에 추가하고 기존 등록을 보존.
- data/casual-index.json — 일상컷 설명 12줄과 자유 설계·코스프레 기록을 추가.

## 2026-12-14 · gpt · 네코마타 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 다섯 세계 각 11컷·사용 기록 6237컷·진행 계획 9컷 대조. 정사각 4·9번 전체 화면 보존 비례 축소. 자세·의상·소품 차이는 생성 기록에 보존. 원본 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 백사 솔라펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷 및 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 다른 다섯 세계 각 11컷, 사용 기록 6168컷, 진행 계획 24컷 대조. 정사각형 2·3·7·8·90번 전체 화면 보존 비례 축소. 실제 자세·의상·장소 차이를 기록하고 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 반시 솔라펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 다섯 세계 각 11컷·공방 기록 6216컷 대조. 정사각 6·7·8번 전체 화면 보존 비례 축소. 실제 자세·의상·구도 차이는 생성 기록에 보존하고 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 게임과 애니·만화 코스튬 921명 추가
- data/game-cosplay.json — 붕괴 두 작품·명조·니케·젠레스 존 제로·페그오·원신 400명을 포함해 561명 추가(472 → 1,033명). 주인공 고정 6작품은 이전 기록과 의상 문구를 보존하도록 추가 인물을 코스튬 전용 목록으로 분리했다.
- data/anime-cosplay.json — 메구밍을 포함한 코노스바 14명·DC 55명·마블 85명 등 360명 추가(203 → 563명). 두 작품의 기존 키를 유지하고 표시 이름을 영화에서 전체 시리즈로 넓혔다.
- tools/casual-plan.cjs — 목록 확대에 따라 한 번의 추첨에서 같은 재단의 장소와 의상 검사를 한 번만 수행한다. 캐릭터별 추첨 가중치와 세계별 조건은 유지했다.

## 2026-12-14 · claude · 코스튬 고르기 캐릭터 위주(사용자 「케릭터 위주로 변경해줘」)
- tools/casual-plan.cjs — 작품을 남은 인원의 제곱근 무게로 먼저 뽑던 것(11-15 B — 큰 작품 캐릭터는 덜, 주인공 하나 작품은 5~6배 자주)을 캐릭터 한 줄에서 바로: 안 입은 캐릭터가 어디든 남았으면 그 가운데(여자 2 · 남자 1), 다 입었으면 덜 입은 캐릭터(cosplayPool). cosplayWeight 뺌
- data/game-cosplay.json — 게임공방 원본 사본(주인공 female)

## 2026-12-14 · claude · 공통 옷 11 · 장소 4 · 자세 · 세계 원단 · 배색 위치(사용자 xlsx 검토 「응 순서대로 진행해줘」 2번)
- data/casual-tree.json · data/casual-tree-v2.json · data/bestiary-casual.json — 화풍공방 공통 원본 동기화(장소 4 · 옷 11 · 자세 · 손 · 추천 · start_median, 메카 · 솔라펑크 글), 세계 원단 18 · 배색 위치 축
- data/bestiary-casual.json back_cover — 날개 · 꼬리 신수(전승 traits)의 전승 세계 컷엔 망토 · 긴 코트 · 로브 · 배낭 같은 등 덮는 옷 없음(숨기 · 코스프레 · 자유 칸 빼고)
- tools/casual-plan.cjs — back_cover 검사 · 옷 꾸밈에서 등 덮는 값 빼기, 옷 꾸밈에 세계 넘김(전승은 세계 원단 없음), 세계컷 색 컷은 배색 위치도 지움
- lib/casual-tree-v2.js — 공용 모듈 사본
- tests/casual-plan.cjs — 등 덮는 옷 검사(구미호 · 유니콘 · 메두사, 숨기 컷 · 다른 세계 그대로)

## 2026-12-14 · claude · 옷 색 옛 열둘 묶음에 구체 색 70(삼국 공방 shade 옮김)
- lib/casual-text.js — 사용자 「응 순서대로 진행해줘」(일상컷 · 색 검토 1번): 파스텔 · 비비드 … 열둘 묶음이 「such as …」 예시 글 그대로라 맨 앞 색(분홍)이 몰렸다. 삼국 · 원소 · 도시와 같은 shade 70 — 색 갈래 16 · 구체 색 96. 계획기 · 조립부는 이미 shade 를 다룬다(덜 쓴 것 · 머리 갈래 피함 · 세계 금지 낱말 거름 · 없으면 hash)
- tests/casual-plan.cjs — 무늬 · 옛 묶음도 shade(96), 옛 묶음 지시문은 colorLine + shade en

## 2026-12-14 · claude · 새 그림은 셋째 그림 저장소(bestiary-atelier-img-3)로
- tools/register-images.py — 사용자 「신수 공방의 그림 저장소 윗 버전으로 올려줘」: 저장소 목록에 img-3 · `--img3` 를 더하고 둘째를 닫는다(닫힌 저장소의 새 이름은 등록 실패). 기록은 그대로 첫 저장소
- tools/prompt-pack.cjs · tools/api-draw.cjs — 그림 저장소 셋을 한 곳(imgRepos)에서 풀고, 새 webp 는 열린 셋째 저장소로. 옆에 img-3 이 없으면 받으라고 멈춘다
- tools/casual-plan.cjs — 참고 그림 찾기에 셋째 저장소(BESTIARY_IMG_REPO3)를 먼저 본다
- lib/img.js · lib/dex.js · index.html — 그림 주소 목록에 img-3(where 2), dex.js ?v=13
- .github/workflows/register-images.yml — img-3 을 받아(없어도 계속) `--img3` 로 등록
- tests/prompt-pack.cjs — 새 그림이 셋째 저장소 · where 2 로 가는지, 닫힌 둘째 저장소에 새 이름이 있으면 멈추는지 본다
- IMAGE_RULES.md · AGENTS.md · docs/GPT_WORLD.md — 셋째 저장소를 받고 쓰는 법(GPT 세션은 img-3 을 옆에 받아야 한다). 그림 저장소 뼈대는 bestiary-atelier-img-3 f5dd665. 바꾸기 전 둘째 저장소의 백사 메카 13장은 54b8df7 로 먼저 등록

## 2026-12-14 · claude · 외형 낱말 · 조립기 스크립트가 안 서면 다시 받기
- lib/dex.js — 사용자 휴대폰에서 「Cannot read properties of undefined (reading 'STYLES')」: look-bestiary.js 가 안 서면(받기 실패 · 잘린 캐시 사본) 조립기도 못 서서 목록이 통째로 안 뜬다(재현: look-bestiary.js 404 · 오류 → 같은 문구). 설계표를 받은 뒤 둘 중 하나라도 없으면 캐시를 건너뛰어 look → prompt 차례로 한 번 더 받고, 그래도 없으면 어느 파일인지 적는다
- index.html — look-bestiary.js ?v=8 · prompt-bestiary.js ?v=12(12-09 · 12-10 에 글이 바뀌었는데 판이 그대로 11 이었다) · dex.js ?v=12

## 2026-12-14 · claude · 설계표를 한 번 못 받아도 다시 받기 · 못 읽은 까닭 보이기
- lib/dex.js — 사용자 「신수공방 들어가면 … 설계표를 못 읽었다는 메시지만」. 지금 판은 444 가지 주소(보기 설정 · 신수 50 × 세계 6)에서 오류 0 이라 배포된 쪽에서 설계표를 받는 데서 넘어진 것(Pages 429 · 잘린 캐시 사본)으로 보고, 첫 받기가 실패하면 1.5 초 뒤 캐시를 건너뛰어(cache: reload) 한 번 더 받는다. 그래도 못 읽으면 까닭(HTTP 몇 · 글 깨짐 · 화면 오류)을 문구 뒤에 붙인다
- index.html — dex.js ?v=11

## 2026-12-14 · gpt · 셀키 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 다섯 세계 각 11컷·사용 기록 6132컷·진행 계획 24컷 대조. 정사각형 1·3·4·7·90번 전체 화면 보존 비례 축소. 실제 자세·의상·구도 차이는 생성 기록에 보존하고 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 멜뤼진 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 다른 다섯 세계 각 11컷·사용 기록 6120컷·진행 계획 12컷 대조. 정사각 1·4번 전체 화면 보존 비례 축소. 실제 자세·의상·추가 소품 차이는 생성 기록에 보존하고 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 그리핀 솔라펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번 및 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 4d8127180cdd1178b0f65f30998d31b73a91a7a1, 기록 main 6bf4b6a613a31de67f8532704e0c64e0253a7d32. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 다섯 세계 각 11컷과 사용 기록 6108컷 대조. 정사각형 6·7·8번 전체 화면 보존 비례 축소. 실제 자세·표정·장식 차이는 기록하고 원본 보존·재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 루가루 솔라펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 이미지 main 496289ea16e8683990a379eeaf3c3520526a9b1c, 기록 main 91b148fc08325f2646cdd15854067f5725226256. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 기존 다섯 세계 각 11컷과 타 신수 사용 장면 6108컷 대조. 정사각형 2·7·9·90번 전체 화면 보존 비례 축소, 실제 의상·자세 차이는 기록. 원본 보존·재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 등록 워크플로가 작성한다.

## 2026-12-14 · gpt · 반시 메카 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 이미지 main a92971e7c8fac912eb75120757eda3cd60bd60d0, 기록 main 29ba321888dbca080f5990165a21a0d4172bf581. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 네 세계 각 11컷과 사용 기록 5940컷·진행 계획 12컷 대조. 정사각 2·6·7·9·90번 전체 화면 보존 비례 축소. 생성 차이는 기록하고 원본은 재생성 없이 보존. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-14 · gpt · 썬더버드 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90 도감 및 설명 색인 자동 등록 실행. 이미지 main d10d4e301086371161f25f24d0d1b63f74df1c25, 기록 main a686c260c03ca995c72301972223f67759184b23. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 전승·판타지 각 11컷과 사용 기록 5652컷·진행 계획 12컷 대조. 정사각형 2·7·8·90번 전체 화면 보존 비례 축소. 실제 자세·의상 차이와 8번 손가락 표현 불명확을 기록. 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-14 · gpt · 멜뤼진 스팀펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 1~11·90 자동 도감 등록 요청. 13 WebP 규격·12개 참고 해시·묶음 검사 통과. 정사각 2·4·7·90번 비례 축소, 원본과 실제 의상·자세 차이 기록 보존. 재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영.

## 2026-12-13 · claude · 공방 공통 일상컷 장소 16 · 옷 20 넣기
- data/casual-tree.json — 공통 장소 16(라벤더 들판 · 벚꽃 길 · 은행나무 길 · 과수원 · 포도밭 · 등대 절벽 · 항구 잔교 · 갯바위 · 도예 공방 · 피아노 연습실 · 레코드 가게 · 빈티지 옷가게 · 옥상 영화관 · 천문관 · 와인 셀러 · 향초 공방)을 같은 묶음 뒤에, 하는 일 places 에 그 장소, 옷 갈래 끝에 공통 옷(작업복 · 실내복 · 평상복 — 비옷 둘 · 계절 넷). 사용자 「공통 배경이랑 의상도 다른 공방에 넣어줘」. 원본은 화풍공방 shared/data/casual-common.json, node shared/sync-casual.cjs 가 쓴다 — 손으로 고치지 않는다
- data/casual-tree-v2.json — 그 장소의 장소 특징(places), 옷의 손 · 활동 특징(outfit_features.add)
- data/bestiary-casual.json — general_worlds 에 공통 장소 16의 메카 · 솔라펑크 글(버전1 표 장소는 세 세계 글만)

## 2026-12-13 · claude · 일상컷 배경 넓히기 — 일반 장소 세계 글 · 세계 목록 · 메카 · 솔라펑크 세계 사건

- data/bestiary-casual.json — 사용자 「일상 컷 분배가 신수공방은 부족한 느낌이야. 배경이나 의상 등이 비슷한 장면이 많이 있던데. 도시공방쪽이나 삼국지공방 참고해서 장소나 의상, 사건등을 늘려주고」. (1) `general_worlds` — 트리 일반 장소 212곳(세계 전용 자리 빼고)에 트리에 없는 세계 글 915줄: 메카 · 솔라펑크는 전부, 판 · 스 · 사는 빈 곳. 의자 · 난간 · 물 · 손잡이 같은 받침은 현대 글과 같은 자리에 두어 자세가 그대로 선다(판타지 자전거 길만 조랑말로 바뀌어 빼 둠). 도시 공방 세계 글(장면마다 세 세계)처럼 배경이 그 세계 물건으로 바뀐다. (2) 세계 목록 판 · 스 · 사 · 메카 · 솔라펑크 +12씩(24~25), 전승 +18(지역마다 셋 — 차밭 누각 · 수도원 약초 회랑 · 대상 숙소 · 세노테 · 강가 장터 · 계단 우물 …). 받침은 덜 쓴 갈래(온천 · 저녁 · 동물 · 겨울 · 가게 · 캠퍼스 · 집)로, 길거리 갈래는 없이 — 활동이 안 맞던 받침 다섯(풍력 초원에 골프장 등)은 손으로 바꿨다.
- data/casual-tree-v2.json — 세계 사건 메카 w_me_* 여섯 · 솔라펑크 w_so_* 여섯(배식 로봇 실수 · 중력 흔들림 · 인공 하늘 노을 오류 · 꽃가루 바람 · 빗물 정원 넘침 …). 지금까지 판 · 스 · 사에만 있었다.
- AGENTS.md — 일상컷 표 줄에 세계 목록 크기 · general_worlds.

## 2026-12-13 · claude · 일상컷 — 일반 장소 세계 글 자리 · 길거리 갈래 덜

- lib/prompt-casual-bestiary.js — 사용자 「일상 컷 분배가 신수공방은 부족한 느낌이야. 배경이나 의상 등이 비슷한 장면이 많이」. 진단해 보니 메카 · 솔라펑크엔 일반 장소(242곳)의 세계 글이 하나도 없고 판 · 스 · 사도 190곳쯤 비어, World 줄 하나가 배경을 같은 벽 · 빛으로 만들었다. `placeEn(p, world, BC)` 가 트리 worlds 가 없으면 이 공방 표 `general_worlds` 를 본다(도시와 바이트까지 같은 트리 표는 그대로). 글은 다음 기록에 채운다.
- tools/casual-plan.cjs — 장소 풀 · 금지 낱말 · 견본 글이 같은 placeEn(BC) 을 쓴다. 장소 갈래 무게 GROUP_WEIGHT — 길거리(street) 0.5(시뮬 2,160 장면에 21%, 다음 갈래의 두 배).
- tests/casual-tables.cjs — general_worlds 검사(트리 일반 장소만 · 트리에 있는 세계 글은 다시 쓰지 않음 · 금지 낱말 · 조립기가 그 글을 씀). 세계 목록 크기 12~32.

## 2026-12-13 · claude · 신수 열 더 — 도깨비 · 옥토끼 · 타누키 · 얄리 · 라마수 · 닌키 난카 · 엔칸타두 · 살라만더 · 페가수스 · 켈피

- data/bestiary-design.json — 사용자 「신수 추가작업 해줘」. 마흔 → 쉰. 동쪽 셋(한 · 중 · 일), 남인도 · 아시리아 · 만딩카 · 아마존 하나씩, 서쪽 셋(연금술 · 그리스 · 스코틀랜드). 나이는 AGE_SHARE 쉰 목표(19세 10 · 동안 10 · 20대 초 13 · 중 10 · 후 7)에 맞춰 박아 `ages --dry` 0. 세계마다 1안 · 2안 중 하나는 덜 쓴 머리 · 눈 갈래, 노란 눈 없음. 얼굴은 look-spread 가 채운 뒤 다른 신수와 셋 이상 겹친 새 칸 일곱만 덜 쓴 값으로 한두 칸 바꿨다(옛 신수 칸은 그대로). 실루엣은 look-spread 가 덜 쓴 새 꼴을 몰아 줘서 역할 · 장면과 어긋난 칸(열대 다리 기사에 극지 털옷, 주전자 땜장이에 수영복, 사막 관문 건축가에 수영복 랩스커트 등)과 지닌 망토 위에 망토 실루엣이 겹친 칸을 손으로 다시 짝지었다.
- data/bestiary-casual.json — 열의 땅 여덟 곳 · 사건 열둘 안팎. 유산 묶음: 도깨비 korea · 옥토끼 china · 타누키 japan · 얄리 south_asia · 닌키 난카 west_africa · 켈피 scotland. 동 · 서쪽 일반 전승 장소에 붙이고 페가수스는 marble_cliff 에도.
- data/casual-own.json — 열의 90번(세계마다 다른 일). 앉기 · 쪼그리기 자세가 계획기에서 깨지던 칸은 서기 · 가장자리 자세와 sig_* 로.
- lib/look-bestiary.js — 스팀펑크 내열 가죽 작업복(foundry_leathers, 용광로 앞 살라만더). 오늘 넣은 뮤직홀 무희형에서 짧은 망토를 빼고 오페라 장갑으로(지닌 망토와 겹쳐서).
- index.html — DESIGN_V 8, look-bestiary.js ?v=7.
- README.md · AGENTS.md — 신수 쉰, 실루엣 갈래 수와 새 신수 실루엣 손질.

## 2026-12-13 · gpt · 썬더버드 솔라펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 이미지 main 7f94cd6ecb79abae4c8e4be3de577e15e3c29a86, 기록 main 69bc2e5999cc44bea2b258907c2f37c17d6b40de. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 기존 네 세계 각 11컷과 사용 기록 6048컷·진행 계획 36컷 대조. 3번은 미생성 차단 후 한 차례 장면 재계획하여 생성. 정사각 8·9·90번 전체 화면 보존 비례 축소, 실제 의상·자세·머리 차이는 기록. 생성된 원본은 재생성 없이 보존. 공용 Git·별도 sparse worktree와 force=false 일반 반영. data/img.json은 등록 워크플로가 작성한다.

## 2026-12-13 · claude · 신수 쉰을 앞두고 실루엣 꼴 더 늘리기

- lib/look-bestiary.js — 신수가 마흔에서 쉰이 되면 세계마다 100칸이라 실루엣마다 세 번까지 두려면 34 갈래가 넘어야 한다(사용자 「실루엣 꼴 새로 늘려줘」). 전승 +8(사리 · 나선 숄 · 부부 · 도롱이 치마 · 벨트 플래드 · 트임 소매 · 페플로스 · 스목), 판타지 · 스팀펑크 +6~7, 사이버펑크 · 메카 +7, 솔라펑크 +6 — 이제 37 · 35 · 34 · 35 · 34 · 34 갈래.
- tools/look-spread.py — 새로 들일 신수 열(도깨비 · 옥토끼 · 타누키 · 얄리 · 라마수 · 닌키 난카 · 엔칸타두 · 살라만더 · 페가수스 · 켈피)의 전승 1안 · 2안 꼴을 미리 박는다(설계표에 들어오기 전엔 쓰이지 않는다).
- index.html — look-bestiary.js ?v=6.

## 2026-12-13 · gpt · 썬더버드 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·설명 색인 등록 실행. 이미지 main d0cecb2ac60a7206878938f418eb418902b777a0, 기록 main 864ec3ac91c837d9750c3ad79387fa64848824da. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 네 세계 각 11컷·공용 사용 기록 6012컷 대조. 정사각 3·8·9번 전체 화면 보존 비례 축소. 실제 자세·구도·의상 차이 기록 및 원본 보존, 재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 루가루 메카 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90 도감 및 설명 색인 자동 등록 실행. 이미지 main 02fe899720d3b3905cf6ea1321c58db56220cb22, 기록 main 14a90458fdaf5e6a673a643168e4affd9020524e. 13 WebP 규격·12개 참고 해시·일상컷 묶음 검사 통과. 다른 네 세계 각 11컷과 공방 기록 6012컷 대조. 정사각 3·7·9번 전체 화면 보존 비례 축소. 실제 자세·의상·구도 차이를 기록하고 원본 보존·재생성 없음. 공용 Git·별도 sparse worktree 사용, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 멜뤼진 메카 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90의 자동 도감·설명 색인 등록 실행. 이미지 main e5636d07495a76aaabd3688ec83f2d8e2a8417bc, 기록 main b8a1c0d610e0df8e619a357b5b1b67f4ab490245. 13 WebP 크기·12 참고 해시·묶음 검사 통과. 다른 네 세계 각 11컷과 공용 사용 기록 5967컷 대조. 정사각 1·3·9·90번은 전체 화면 보존 비례 축소. 생성 차이는 기록하고 원본은 재생성 없이 보존. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 그리핀 메카 선택 4번과 일상컷 등록
- .github/workflows/register-images.yml — 세계컷과 일상컷 1~11·90 자동 등록 요청, 원본 보존·임의 재생성 없음.

## 2026-12-13 · gpt · 셀키 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main eb07211954772160bbe30c8939fc9596dc411da4, 기록 main 31b6e4ee72d089c24f1928d8c75398db9d659bf1. 13 WebP 규격·12 참고 해시·일상 묶음 검사 통과. 전승·판타지·스팀펑크·사이버펑크 각 11컷과 사용 기록 5928컷 대조. 정사각 4·7·9·90번 전체 화면 보존 비례 축소. 실제 의상·자세·장비 차이 기록 및 원본 보존, 재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 가릉빈가 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 242bdf7eb24a7a80faf4ca20e97a87890355dfd0, 기록 main 1de4bb2d846a89af7d60e797788f741804ed815e. 13 WebP 규격·12 참고 해시·묶음 검사 통과. 다른 세계 네 곳 각 11컷·사용 기록 5868컷 대조. 정사각 3·4·7·9·90번 비례 축소, 원본과 실제 자세·의상 차이 기록 보존, 재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 백사 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 6246f0a83bb6ab01022016caa640a06eca5b488e, 기록 main d56e9258247c69a3cca3ba7db7e2510dd5080b42. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 다른 네 세계 각 11컷과 사용 기록 5901컷·진행 계획 33컷 대조. 정사각 3·4·6·9·90번 전체 화면 보존 비례 축소. 실제 자세·의상·구도 차이와 원본 해시 보존, 재생성 없음. 공용 Git·별도 sparse worktree 사용, force=false 일반 반영. data/img.json은 워크플로가 작성한다.


## 2026-12-13 · gpt · 네코마타 메카 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 6c3c0376baa5409deabd806176de28020e681faa, 기록 main 47812a13088426cd35a50ce3194dc61055b70191. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 정사각 2·7·8·9번 전체 화면 보존 비례 축소. 실제 자세·의상·소품 차이와 2번 최초 생성 실패 후 같은 글 재시도를 기록. 생성된 원본은 재생성 없이 보존. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 바쿠 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main e99e42b7730e04f72031638e16934569bd4766dd, 기록 main 7921cee5ad126427283f6c52a88f673077ddb741. 13 WebP 규격·참고 해시 12개·묶음 검사 통과. 정사각 3·8·9·90번은 전체 화면 보존 비례 축소. 실제 의상·구도·자세 차이를 기록하고 원본 보존, 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 바쿠 사이버펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90 도감 및 설명 색인 자동 등록 실행. 이미지 main 2a0d997dcc3b0c79e93e7a7c16df97e1f22e951f, 기록 main 1f6eed8413f15a2a26ba9e06a42d7b8c5755d4b6. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 전승·판타지·스팀펑크 각 11컷과 사용 기록 5832컷 대조. 정사각형 2·4·8·90번 전체 화면 보존 비례 축소. 실제 의상·자세 차이는 생성 기록에 보존하고 재생성하지 않았다. 공용 Git·전용 sparse worktree 사용, Git 인증 제한으로 연결된 GitHub에서 force=false로 main 전진 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 네코마타 사이버펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main c2b0fb19857088242460d79a23fd4d7b8835f8f9, 기록 main bfb8e7cfcab61d5d18b1baa7788e01c7ff4a2528. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 다른 세계 각 11컷·사용 기록 5784컷·진행 계획 24컷 대조. 정사각 2·4·7·8번 전체 보존 비례 축소. 실제 자세·의상·구도 차이는 기록하고 원본 보존·재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 백사 사이버펑크 세계컷 4번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택한 세계컷과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감 및 일상컷 색인 자동 등록을 실행한다. 원본을 재생성하지 않고 보존했으며 구도·의상 차이는 생성 기록에 남겼다.

## 2026-12-13 · gpt · 가릉빈가 사이버펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷(1번)과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 6d283ec70c81bf68dec7fd3018f6b5df29b15859, 기록 main eed4f6c31fb4e3eb6ba0c2098e50f1357d589532. 13 WebP 규격·12 참고 해시·일상 묶음 검사 통과. 세 세계 각 11컷·사용 기록 5736컷 대조. 정사각 3·7·8번 전체 화면 보존 비례 축소. 원본과 실제 자세·의상·구도 차이 기록 보존, 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 멜뤼진 사이버펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 11445140ac762f1f521348ce81a2c799d601ce4d, 기록 main 2c354d8018144ef55a9725e0de6068ac7236d5ba. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 다른 세계 각 11컷·사용 기록 5724컷·진행 계획 24컷 대조. 정사각형 8·9·90번 전체 화면 보존 비례 축소. 실제 자세·의상·구도 차이는 생성 기록에 남기고 원본을 보존했으며 재생성하지 않았다. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 루가루 사이버펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main a486caaf032093f855123cbb8d97bd2252eea192, 기록 main 19241e159abadd002b2eef008b304eb353f1ca8f. WebP 13장 크기·참고 해시 12개 통과. 정사각 4·90번 전체 보존 비례 축소. 최종 다른 세계 대조에서 2번 의상·7번 구도 반복 발견, 실제 표현 차이와 함께 기록하고 생성 원본을 재생성 없이 보존. 공용 Git·전용 sparse worktree 사용, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 썬더버드 사이버펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 설계 2안 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 7ea13db6af7d7e747dacdcc7669446736bdee6cd, 기록 main aaf724c9d8236c2b7c669cc9857d5d72f707d0ef. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 정사각 6·7·9번은 원본 보존 비례 축소. 일부 자세·소품 차이는 기록하고 생성 이미지는 재생성하지 않음. 공용 Git·전용 sparse worktree·force=false 반영.

## 2026-12-13 · gpt · 루가루 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록을 실행한다. 이미지 main c4f4119dac0e8e9e3a898bbcb2739320c8cbba5e, 기록 main f23eaaab4a41b6924758cdc77af9dc4cca92627a. WebP 13장·참고 해시 12개·묶음 검사 통과. 전승·판타지 각 11컷, 사용 기록 5652컷과 진행 계획 12컷을 대조했다. 정사각 3·8번 전체 화면 보존 비례 축소, 실제 자세·의상·구도 차이와 원본 해시를 기록했다. 재생성 없음. 공용 Git·별도 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 그리핀 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90 도감 및 설명 색인 자동 등록 실행. 이미지 main 70c376d7ca076e42bd3802a6a01a62ab3c4d218b, 기록 main c1a75d848269cfadf0a8085ffe45448a92380390. WebP 13장 규격·참고 해시 12개·일상컷 묶음 검사 통과. 전승·판타지 각 11컷과 사용 기록 5592컷·진행 계획 12컷 대조. 정사각 1·4번 전체 보존 비례 축소, 실제 의상·자세·구도 차이는 기록. 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 셀키 스팀펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 1~11·90 도감 자동 등록 요청. WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 전승·판타지 각 11컷과 사용 집계 5556컷 대조. 정사각 1·6·7·90번 전체 보존 비례 축소. 실제 의상·자세 차이를 기록하고 원본을 보존했으며 재생성하지 않았다. 공용 Git·전용 sparse worktree와 force=false 일반 반영.

## 2026-12-13 · gpt · 반시 스팀펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷(2번)과 일상컷 1~11·90 도감 및 설명 색인 자동 등록 요청. 이미지 main 3ef0d59482d6d73498163ef7fc5500eefec0f95b, 기록 main 8fd70fe81aaa189175592dad519f3f50e7514506. 세계컷 원본 해시 복구 검증, WebP 13장 규격·참고 해시 12개·묶음 검사 통과. 사용 기록 5544컷과 전승·판타지 각 11컷 대조. 정사각 2·4·7·90번 전체 화면 보존 비례 축소, 실제 의상·자세·구도 차이 기록. 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 가릉빈가 스팀펑크 등록
- 세계컷 5번(gpt1)과 일상컷 1~11·90을 등록한다. 원본을 보존하며 재생성하지 않았고, 실제 표현 차이와 정사각형 비례 축소를 생성 기록에 남겼다.
- .github/workflows/register-images.yml — 그림·기록 main 반영 후 도감 자동 등록을 요청한다. data/img.json은 워크플로가 작성한다.

## 2026-12-13 · gpt · 백사 스팀펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷(2번)과 일상컷 1~11·90 자동 등록 실행. 이미지 main 126cc68b8509cd393a48f545b0f678c3f759ce0c, 기록 main 76a4a63c3b02cb047a63aa05819b7ce19b32a01e. WebP 13장·참고 해시 12개·일상컷 묶음 검사 통과. 전승·판타지 각 11컷과 사용 기록 5472컷 대조. 정사각형 4·6·7·8·90번은 전체 화면 보존 축소, 실제 자세·의상 차이를 기록하고 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 네코마타 스팀펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 및 일상컷 1~11·90 자동 등록 요청. 이미지 main 93ea11a799135331aa83a28a45e96715dce193a8, 기록 main 2730db0dcb57940fc95cf6c76b108b14b87db4cd. WebP 13장 규격·참고 해시·묶음 검사 통과. 사용 기록 5424컷과 전승·판타지 각 11컷 대조. 정사각형 1·8·9·90번은 전체 화면 비례 축소, 실제 자세·의상·구도 차이를 기록에 보존. 재생성 없음. 공용 Git·전용 sparse worktree 사용, force=false 일반 반영.

## 2026-12-13 · gpt · 바쿠 스팀펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷 및 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 8d197d549c51827740b9a206806ed77485ff6b1b, 기록 main 492f8c144febc5047310c60e75c118c18a3f79b2. WebP 13장 크기·참고 해시·묶음 검사 통과. 공방 기록 5424컷·진행 계획 12컷·전승 11컷 대조. 정사각 1·6·7·90번 전체 화면 유지 축소, 실제 의상·자세·배경 차이 기록. 생성 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 바쿠 판타지 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 바쿠 판타지 세계컷 ours2(3번)와 일상컷 1~11·90 자동 등록 실행. 이미지 main 94fd1895de21d89feb39f551da549bd74a9e147a, 기록 main 8f8c22d994c512e7805d7d6054469e5413ecda0d. WebP 13장 규격·12개 참고 해시·일상컷 묶음 검사 통과. 전승 11컷과 공방 사용 기록 5394컷 대조. 4번 최초 출력 차단 후 동일문 재시도 성공, 정사각 2·3·6번 전체 보존 축소. 원본·실제 의상 및 자세 차이 보존, 완성 원본 재생성 없음. 공용 Git·별도 sparse worktree 사용, force=false 일반 반영.

## 2026-12-13 · gpt · 네코마타 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90 자동 등록 실행. 이미지 main 297dfe41fe51c3ca71f725bbf08726ffcf6c98fd, 기록 main 40c877d3c257ee23e3fb74cfd0c1c4bf84b5b14f. WebP 13장 규격·참고 해시·묶음 검사 통과, 기존 전승 11컷·사용 이력 5397컷·진행 계획 21컷 대조. 정사각형 6번은 화면 전체를 유지해 비례 축소했다. 실제 자세·의상·소품 차이를 기록하고 원본을 보존했으며 재생성하지 않았다. 공용 Git 및 전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 백사 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 85f92803bbf2b37c3a26e3c32f2aae6f14fa5d89, 기록 main ca3a4953db6f179eb8148b4550c47f7fd526f597. WebP 13장 규격·12개 참고 해시·묶음 검사 통과. 공방 사용 기록 5316컷·진행 계획 24컷·전승 일상컷 11컷 대조. 정사각 2·3번은 전체 화면 유지 비례 축소, 실제 의상·자세·장면 차이 기록. 생성 원본 보존, 완성 이미지 재생성 없음. 공용 Git·별도 sparse worktree, 최신 main 위 force=false 일반 반영.

## 2026-12-13 · gpt · 가릉빈가 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷 및 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main b971828c00d82f7190f6980edd22d56338710a0e, 기록 main 7f3c189514974a26fb5924b9325b6bad5ca82246. WebP 13장 규격·참고 해시·묶음 검사 통과. 공방 사용 기록 5292컷과 전승 11컷 대조. 정사각 1·4·8·9·90번은 전체 화면 비례 축소, 실제 자세·소품·의상·시간대 차이 기록. 원본 보존·재생성 없음. 공용 Git·전용 sparse worktree 사용, force=false 일반 반영.

## 2026-12-13 · gpt · 반시 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 반시 판타지 세계컷 ours1(2번)과 일상컷 1~11·90 자동 등록 실행. 생성 원본과 관찰된 설계 차이를 보존하고 재생성하지 않았다. 정사각형 4·6·7번은 자르지 않고 비율을 유지해 축소했다. 이미지·기록 저장소 main에 강제 갱신 없이 반영했다.

## 2026-12-13 · gpt · 셀키 판타지 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 셀키 판타지 세계컷 ours1(1번) 및 일상컷 1~11·90 등록 실행. 생성 원본 보존, 일상 9 동일문 재시도, 3·4·6 정사각형 비율 유지 축소, 설계 차이는 생성 기록에 보존.

## 2026-12-13 · gpt · 그리핀 판타지 5번 등록
- `.github/workflows/register-images.yml` — 5번 세계컷과 일상컷 12장 자동 등록 요청. 이미지와 생성 기록을 각각 main에 반영했고 원본은 재생성 없이 보존했다. 정사각형 1·9·90번은 내용 변경이나 자르기 없이 1024×1024로 축소했다.

## 2026-12-13 · gpt · 멜뤼진 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 41cbe2da5425f4ff241a9569ae35f909fa5e285e, 기록 main 041abafc7f317eb3037be191a5d95a996af37aa5. WebP 13장 규격·참고 해시·원본 해시·묶음 검사 통과, 공방 기록 5244컷과 진행 중 12컷 및 전승 11컷 대조. 정사각 3·9번 전체 화면 유지 비례 축소. 생성 원본 보존, 실제 의상·자세·소품 차이 기록, 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 루가루 판타지 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷 및 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main 036ace1c8340b349e51a072e541c462b9ffecd41, 기록 main b189b6e5e2b413a60ef91e9ad0a56ff22b2a6c22. WebP 13장 규격·참고 해시·묶음 검사 통과. 기존 사용 기록 5232컷과 전승 일상컷 대조. 정사각 8·9·90번은 전체 화면 보존 축소. 자유 설계·코스프레 및 실제 구도·소품 차이를 기록하고 생성 원본 보존, 재생성 없음. 공용 Git·별도 sparse worktree 사용, force=false 일반 반영.

## 2026-12-13 · gpt · 썬더버드 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 1f718bdf0ff54534fc5708c013b0462a2416ab38, 기록 main b30942e413b0a9424a3827078d1f9cb27a033341. WebP 13장 규격·12개 참고 해시·묶음 검사 통과. 공방 사용 기록 5208컷과 전승 일상컷 11컷 대조. 정사각 4·9번은 전체 화면 유지 비례 축소, 실제 의상·구도·소품 차이 기록. 생성 원본 보존, 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 썬더버드 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main 0f0afb2d0a6474414fdfe2f743e64606fc4e501e, 기록 main 766aca1b24e26201fc894f4dbbdd6e2c7f6bb974. WebP 13장 규격·참고 해시·묶음 검사 통과, 사용 기록 5172컷·진행 계획 12컷 대조. 정사각 3·6·9·90번은 전체 화면 유지 축소, 실제 의상·구도 차이와 미완료 요청 재시도 기록. 완성 원본 재생성 없음. 공용 Git·전용 sparse worktree, force=false 일반 반영.

## 2026-12-13 · gpt · 루가루 전승 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90의 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 SHA256·원본 해시·묶음 검사 통과. 공방 장면 사용 기록 5160컷 비교, 3번 정사각 출력은 전체 화면 보존 축소. 5번 최초 생성 차단 후 단계별 시도와 한 차례 재계획으로 겨울 코스프레 완성. 실제 의상·자세·시대 소품 차이를 기록하고 완성 원본 보존, 재생성 없음. 이미지 main 02bbc20ef484999e5362a94698d7226206475058, 기록 main e5cb77f6ea1cb28993442497268c6876d74569ba. 공용 Git·전용 sparse worktree 재사용, force=false 일반 반영.

## 2026-12-13 · gpt · 멜뤼진 전승 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 3번(우리 2안)과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 기존 5112컷과 진행 중 계획 12컷 대조. 정사각 1·2·90번은 전체 화면 유지 축소. 생성 원본 보존, 실제 의상·구도·숨기 차이 기록, 재생성 없음. 이미지 main f60b42dc47db72abf9151f14fde8e5a17365dd69, 기록 main 49cfa1dfc94a6fd8e6c1b44bd046772c383c4e69. 공용 Git·전용 sparse worktree 사용, force=false 일반 반영.

## 2026-12-13 · gpt · 그리핀 전승 5번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 1안 세계컷과 일상컷 1~11·90의 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 SHA256·일상컷 묶음 검사 통과. 공방 사용 기록 5076컷 및 진행 계획 12컷 대조, 7·90번 정사각 출력은 전체 화면 보존 축소. 자유 설계·코스프레와 실제 의상·구도 차이를 기록하고 생성 원본 보존, 재생성 없음. 이미지 main c24ffd6e0ee7e0e486f7f70edc7c97da47dc88db, 기록 main 1866f446daf527ef0da2d4844757225174cba95e. 공용 Git·전용 sparse worktree 재사용, force=false 일반 반영.

## 2026-12-13 · gpt · 셀키 전승 1번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90의 자동 도감·설명 색인 등록 실행. WebP 13장 규격·참고 SHA256·일상컷 묶음 검사 통과. 공방 사용 기록 5064컷 비교, 3·9번 정사각 출력은 전체 화면 보존 축소. 자유 설계·코스프레와 실제 의상·구도 차이를 기록하고 생성 원본 보존, 재생성 없음. 이미지 main f8b61696d8cecfd7bb82e37742760efc6fcc235b, 기록 main e46cc01ae309f1dfc5d3bcaef69f2b68eb8e2cd1. 공용 Git·전용 sparse worktree 사용, force=false 일반 반영.

## 2026-12-12 · gpt · 반시 전승 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 1번(우리 1안)과 일상컷 1~11·90의 도감·설명 색인 자동 등록을 요청한다. WebP 13장 규격·참고 해시와 일상컷 묶음 검사 통과, 공방 기록 5028컷 대조. 이미지 main 74b56a3f6705624d0f8ee2357887067ec3f39aac, 기록 main f47b891310a5d5d8eb5d438401dbd042a15e9068. 정사각형 4·9번은 전체 화면 유지 축소, 실제 의상·장식·구도 차이 기록. 공용 Git·전용 sparse worktree 재사용, 완성 원본 재생성·기존 작업 삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 가릉빈가 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 9ce28f6710ee555f3662ed8f5091ae1da3132fd1, 기록 main 4da3ebd7b83e9e0838b10c4f80fff5b9923947eb. 13장 WebP 크기·12개 참고 해시·묶음 검사 통과. 공용 Git·별도 sparse worktree 재사용, 사용 기록 4968컷 대조. 원본과 실제 의상·자세·소품 차이 보존, 9·90번은 전체 화면 비례 축소. 재생성·강제 갱신·기존 작업 삭제 없음.

## 2026-12-12 · gpt · 백사 전승 3번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 9fa64ed0a2cb8afbfbff725a076339c9e188931d, 기록 main 933eb5a0e4a27b60c412bd33e521f669cf31d219. WebP 13장 규격·참고 해시 및 11장 묶음 검사 통과. 공방 사용 기록 4980컷 대조. 정사각형 3·4·7·90번은 원본 전체를 유지해 비례 축소. 자유 설계·코스프레와 실제 의상·구도 차이를 기록하고 원본 보존. 차단·재생성 없음. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋으로 force=false 일반 반영.

## 2026-12-12 · gpt · 네코마타 전승 4번과 일상컷 등록
- .github/workflows/register-images.yml — 선택한 우리 2안과 일상컷 1~11·90의 도감·썸네일 자동 등록을 요청. 원본 보존, 실제 의상·귀·숨기 차이 기록, 정사각형 사본만 무자르기 축소.

## 2026-12-12 · gpt · 바쿠 전승 6번과 일상컷 자동 등록 요청
- .github/workflows/register-images.yml — 세계컷 6번(gpt2)과 일상컷 1~11·90의 이미지·기록 main 반영 후 자동 등록 실행. 생성 원본 보존, 실제 구도 차이 기록.

## 2026-12-12 · gpt · 불가사리 솔라펑크 6번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 8d75af2f47585777040aba0367a69047ba2f38e3, 기록 main 6ba3d648ac17a94e528cbbb6a5d3ba7dbc9fee8f. WebP 13장 규격·참고 해시 및 11장 묶음 검사 통과. 다른 세계 55컷·공방 사용 기록 4704컷 대조. 공용 Git과 별도 sparse worktree 재사용, 정사각형 4·7·8번은 전체 화면 유지 축소. 완성 원본 보존, 실제 자세·소품·구도 차이와 자유 설계·코스프레 기록. 차단·재생성 없음. 최신 main 자식 커밋으로 force=false 일반 반영.

## 2026-12-12 · claude · 실루엣 꼴 늘리기 — 세계마다 27~29 갈래, 한 꼴 세 번까지
- lib/look-bestiary.js — 새 꼴 서른여섯: 전승 여덟(긴 민소매 겉옷 · 두건 어깨 망토 · 목끈 드레스 · 짧은 조끼 넓은 바지 · 사선 겉천 · 끌리는 긴 옷자락 · 걷어 올린 여행 옷 · 흉갑 끈 치마), 판타지 다섯, 스팀펑크 여섯, 사이버펑크 여섯, 메카 일곱, 솔라펑크 여섯. 겉모양(재단 · 길이 · 부피 · 겹)이 옛 꼴과 다르게. 사용자 「실루엣 꼴 새로 늘려줘」 — 신수 마흔이라 세계 80칸이 꼴 수 × 3 을 넘었다
- data/bestiary-design.json — 넘친 칸 91개를 새 꼴로 옮겼다. 모두 새 신수 열의 칸(그림 없음)이고 옛 신수 서른은 그대로. 다섯 세계는 역할에 맞게 손으로 고른 18칸 포함, 세부 글이 새 꼴과 부딪힌 두 칸(가릉빈가 판타지 소매 · 썬더버드 스팀펑크 앞치마)을 고쳤다. 전승 17칸은 옷 · 노출 글을 새 꼴로 다시 썼다(셀키 손 글 하나 포함). 썬더버드 판타지 2안 장면 글을 줄여 1050 낱말 안으로
- tools/look-spread.py — 새 신수 LORE_V1 · LORE_V2 를 새 전승 꼴로, 주석 바로잡음
- AGENTS.md — 실루엣 표 27~29 갈래
- index.html — look-bestiary.js ?v=5, DESIGN_V 7

## 2026-12-12 · gpt · 해태 솔라펑크 6번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택한 GPT 2안 세계컷과 일상컷 1~11·90의 이미지·기록 main 커밋을 연결해 자동 도감·설명 색인을 갱신한다. 원본 보존, 생성 차이 기록, 정사각 출력은 자르지 않고 비례 축소

## 2026-12-12 · gpt · 기린 솔라펑크 1번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90 자동 등록 실행. WebP 13장 규격·참고 이미지 SHA256·일상컷 묶음 검사 통과. 다른 세계 55컷과 공방 기록 4728컷 대조. 이미지 main 0af44a53ff91ebbd811c6dc18b4fbb2344544901, 기록 main d75c399cd37986b82038d1a49ae9c0460565dcbc. 2·4·7·9번 전체 화면 보존 축소, 실제 의상·구도 및 5번 모자 문자 차이 기록. 공용 Git·전용 sparse worktree 사용, 완성 원본 보존, 재생성·기존 작업 삭제·강제 갱신 없음.

## 2026-12-12 · claude · 새 신수 열 설계 — 네코마타 · 바쿠 · 백사 · 가릉빈가 · 셀키 · 반시 · 멜뤼진 · 그리핀 · 썬더버드 · 루가루
- data/bestiary-design.json — 새 신수 열(동쪽 넷 · 서쪽 넷 · 아메리카 둘), 여섯 세계 1안 · 2안. 새 칸 규칙(센 얼굴 없음 · 잔잔한 표정 · 두 손 · 2안 장면 넷)과 색 규칙(세계마다 덜 쓴 머리 · 눈 갈래 하나 이상, 노란 눈 없음)을 지켰다. 나이는 몫대로 둘씩(19세 · 동안 · 20대 초 · 중 · 후) — `ages` 다시 돌려도 0. 그림 없음
- data/bestiary-casual.json — 열 신수의 전승의 땅 여덟 곳 · 인물 사건 11~12개, 고향 옷(네코마타 · 바쿠 일본, 백사 중국, 가릉빈가 한국, 셀키 스코틀랜드), 일반 전승 장소 묶음(동쪽 셋 · 서쪽 둘, 그리핀은 대리석 절벽도)
- data/casual-own.json — 열 신수 90번 여섯 세계(세계마다 다른 일 · 자세). 손에 트리 기본 컵을 들던 세 칸(백사 메카 · 루가루 사이버 · 셀키 솔라)은 use sig_hold 로 직업 소품을 들게
- tools/look-spread.py — 새 신수 전승 1안 · 2안 실루엣(LORE_V1 · LORE_V2)을 옷 글에 맞춰 박았다. 세계 80칸이라 실루엣마다 네 번까지(앞 칸 검사기 상한)
- README.md · index.html — 신수 마흔, DESIGN_V 6

## 2026-12-12 · gpt · 유키온나 솔라펑크 4번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main d0778ba8256d759213969ed4743cfa060383a49e, 기록 main d317babf250d559643121504c7d033ecc077f454. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 다른 세계 55컷과 공방 사용 기록 4740컷 비교. 정사각형 2·3·8번 전체 화면 보존 축소. 자유 설계·코스프레 및 실제 의상·구도 차이 기록, 원본 재생성 없음. 공용 Git·전용 sparse worktree 재사용, 최신 main 자식 커밋 force=false 일반 반영.

## 2026-12-12 · gpt · 주작 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 2번(ours1)과 일상컷 1~11·90 이미지·기록을 각 저장소 main에 일반 fast-forward 방식으로 반영하고 도감·일상컷 색인 자동 등록을 요청한다. 원본을 보존했으며 정사각형 출력은 전체 화면을 유지해 비례 축소했다. 8번 의상 날개 장식과 자세·소품 차이는 생성 기록에 남겼다.

## 2026-12-12 · claude · 패치 기록 잘린 568줄 되살림
- docs/PATCH.md — 61ce90c(페리 솔라펑크 등록 요청)가 기록을 쓰며 2026-12-10~12-08 사이 568줄을 「…tokens truncated…」 한 줄로 덮었다(날짜가 깨져 `tests/patch.cjs` 가 실패). 그 앞 판(61ce90c^)에서 잘린 칸들을 그대로 되살렸다 — 위에 새로 붙은 칸은 그대로

## 2026-12-12 · claude · 실루엣 상한을 신수 수에 맞춤
- tools/bestiary-design.py — 한 실루엣 상한을 세 번 고정에서 「세 번 또는 (신수 수 × 2 ÷ 그 세계 실루엣 수) 올림」으로. 신수 마흔(새 열 마리)이면 세계마다 80칸이 실루엣 20~23 × 3 을 넘는다. 지금 서른에선 그대로 세 번
- AGENTS.md — 검사기가 막는 것 줄을 같은 말로

## 2026-12-12 · gpt · 가고일 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main fdb7c1a0ff407712d487962413ba19225a9cb5a5, 기록 main f1943e31d7fffa705b79e578ee71917893610710. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 다른 세계 55컷·공방 기록 4644컷 대조, 공용 Git과 별도 sparse worktree 및 기존 사용 기록 요약 재사용. 정사각형 1·2·7·8·90번 전체 화면 축소. 실제 의상·구도·장비 차이, 자유 설계·코스프레와 출력 차단으로 중단된 묶음의 동일 글 재시도 기록. 완성 원본 보존, 재생성·기존 작업 삭제·강제 갱신 없음. 최신 main 자식 커밋을 force=false 일반 반영.

## 2026-12-12 · gpt · 발키리 솔라펑크 4번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 513f9f20d2178e5d9daf5ba62f50f492f6acb4b1, 기록 main 04cfd5f1cfc7b3d01ee3e02ce0279b7c3c966b0d. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 다른 세계 55컷·공방 기록 4716컷 대조. 공용 Git·전용 sparse worktree 재사용, 과거 기록은 메모리에서만 읽음. 정사각형 1·3·7·8·90번 전체 화면 보존 축소. 자유 설계·코스프레와 실제 구도·의상 차이 기록. 최신 main 자식 커밋 force=false 일반 반영, 생성 원본 보존과 기존 작업 유지.

## 2026-12-12 · gpt · 뱀파이어 솔라펑크 5번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 2eff7560c38fe431140dc155b8fd66730430b31c, 기록 main 02d69763e52e41d331a3221528951f3cc85bfb8c. WebP 13장 규격·참고 해시 및 일상컷 묶음 검사 통과. 다른 세계 55컷과 공방 사용 기록 비교, 최신 누락 요약 123개 추가 확인. 정사각형 1·2·4번 전체 화면 보존 축소. 생성 원본 보존, 실제 의상·자세·구도 차이를 기록하고 재생성 없음. 공용 Git·별도 sparse worktree 사용. 최신 main 자식 커밋 force=false 일반 반영, 기존 작업 보존.

## 2026-12-12 · gpt · 페리 솔라펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. WebP 13장 규격·참고 해시 및 일상컷 묶음 검사 통과. 페리 다른 세계 55컷·공방 사용 이력 4585컷 비교. 정사각형 7·8번 원본 전체 보존 축소. 실제 의상·구도·사건 차이 기록, 원본 재생성 없음. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋 force=false 일반 반영. 이미지 main 1b796fbfdefcc2bb1db565b0e9256285931a3f75, 기록 main b5b482ea410f88e82c8ffa124bb26891c04e5948.

## 2026-12-12 · gpt · 페리 메카 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main d6fc243ca5f3b4af371ae69cbfa18df4d6db8f77, 기록 main 834d644a9a4534d93577de85afe5ad6d60688422. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 페리 다른 세계 44컷·공방 사용 4620컷·예약 24컷 대조, 기존 요약 재사용과 최신 기록 요약만 추가. 정사각형 1·3·4·8번은 자르지 않고 전체 축소. 자유 설계·코스프레·실제 자세와 의상 차이 기록. 공용 Git·별도 sparse worktree 재사용, 최신 main 자식 커밋 force=false 일반 반영. 원본 보존, 재생성·기존 작업 삭제 없음.

## 2026-12-12 · gpt · 뱀파이어 메카 2번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main c9117bb66542c26b175b1880c7e46020df8864cc, 기록 main 7c13bc6b6ff9943613f34ab2f666ffa1ccf1a622. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 다른 세계 44컷·공방 기록 4632컷·예약 36컷 대조. 정사각형 1·3·6·7·90번 전체 화면 보존 축소. 자유 설계·코스프레·실제 구도와 의상 차이 기록. 공용 Git·전용 sparse worktree 재사용. 최신 main의 자식 커밋을 force=false 일반 반영, 원본 보존과 기존 작업 유지.

## 2026-12-12 · gpt · 발키리 메카 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 216ae021f59e99f00f7dbb47a73ec43e4be4d19c, 기록 main 1c8eeef3527e9522f13847e340be898c1de99318. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 다른 세계 44컷·공방 기록 4608컷·예약 24컷 비교. 정사각형 3·4·7·9·90번 전체 화면 보존 축소. 자유 설계·코스프레·실제 의상·자세·배경 차이 기록. 공용 Git·전용 sparse worktree 재사용, 사용 기록 요약 재사용과 최신 요약만 추가. 최신 main 자식 커밋 force=false 일반 반영. 생성 원본 보존, 완성 이미지 재생성·기존 작업 삭제 없음.

## 2026-12-12 · gpt · 가고일 메카 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main 379e7d243de3ad26a4c1464288d425c89eb410f9, 기록 main 4b93f74752ff8859776798a29a6956199e03bf89. WebP 13장 규격·참고 해시 및 일상컷 묶음 검사 통과. 다른 세계 44컷·공방 기록 4548컷 비교. 정사각형 2·7·8·90번 원본 전체 보존 축소. 실제 구도·의상·사건 우선 생성 차이와 5번 상품 글자 무늬를 기록. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋 force=false 일반 반영. 완성 이미지 재생성·기존 작업 삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 주작 메카 2번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main d3e2dd59bb2e56372aa0d904e7c5f21d0c02e0b6, 기록 main 59503294901fad02cd5e4e8f87ddedd01350c951. WebP 13장 규격·참고 해시와 일상컷 묶음 검사 통과. 다른 세계 44컷·공방 기록 4584컷·예약 24컷 비교. 정사각형 4·7·8·90번은 원본 전체 보존 축소. 실제 의상·자세·구도·인물 사건 우선의 생성 차이를 기록. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋 force=false 일반 반영. 완성 이미지 재생성·기존 작업 삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 현무 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 공용 Git·별도 sparse worktree와 기존 사용 기록 요약 재사용. 생성 원본 보존, 자세·구도 차이 기록, 정사각형은 자르지 않고 축소. 이미지 main 9ad908bab44870c1f8904fdcb89a1e312f44121e, 기록 main 8a01ea9284eeb7dbac8d7610ef3fec25547f42ad. 최신 main 자식 커밋 force=false 일반 반영.

## 2026-12-12 · gpt · 유키온나 메카 5번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번과 일상컷 1~11·90 자동 등록 요청. 이미지 main d49415e66160ef671d60a048989337c748e26547, 기록 main 012b737e7a1d143e036549f43e10a54e023ea030. WebP 13장 규격과 참고 해시·묶음 검사 통과. 다른 세계 44컷·공방 기록 4560컷·예약 12컷 대조. 정사각형 2·6·8·9·90번 전체 화면 보존 축소. 자유 설계·코스프레·실제 자세와 의상 차이 기록. 공용 Git·별도 sparse worktree 재사용. 최신 main 자식 커밋 force=false 일반 반영. 원본 보존, 완성 이미지 재생성·기존 작업 삭제 없음.

## 2026-12-12 · gpt · 기린 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main f06cb2afa07f11f79331c374a147d4487976544a, 기록 main 9a56a9faee3167d510831be369f41cb4adecfc3f. WebP 13장 규격·참고 해시와 일상컷 묶음 검사 통과. 다른 세계 44컷·공방 사용 기록 4560컷 비교. 정사각형 4·7·8·90번은 전체 화면 비례 축소. 자유 설계·코스프레·실제 구도 차이 기록, 생성 원본 보존. 공용 Git·별도 sparse worktree 재사용, 최신 main 부모 커밋을 force=false로 일반 반영.

## 2026-12-12 · gpt · 해태 메카 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 7a1bdf84897f6e83eebbe52eac8c5dc86daa47dd, 기록 main bfc64b38e731c5c874795ebff20728614501aae5. WebP 13장 규격·참고 해시와 일상컷 묶음 검사 통과. 다른 세계 44컷·공방 사용 기록 4557컷·예약 9컷 비교. 정사각형 4·9·90번 원본 전체 보존 축소. 자유 설계·코스프레·실제 의상·자세 차이 기록. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋 force=false 일반 반영. 생성 원본 재생성·기존 작업 삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 불가사리 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90 도감·설명 색인 등록 요청. 이미지 main 63e458dab1426444ea3e7985dfb98d81b89c4d45, 기록 main 408c677ca339fa936087d88111f9a54e3d86cab0. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 7번은 두 차례 bold 출력 차단 후 moderate로 처음 완성, 완성 이미지 재생성 없음. 정사각형 2·7·8·90 원본 전체 보존 축소, 실제 의상·구도·사건 차이를 generation.actual_notes에 기록. 공용 Git·전용 sparse worktree 재사용, 불가사리 다른 세계 33컷·공방 사용 기록 4464컷 대조, 과거 기록은 기존 요약 재사용과 최신 24컷 요약만 추가. 연결된 GitHub에서 최신 main 부모·force=false 일반 갱신, 다른 작업 보존.

## 2026-12-12 · gpt · 불가사리 사이버펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 실행. 이미지 main 42033504d511ad2b3883e0556f421f0f8deb4c45, 기록 main d6426f6b2aa61e659c3832287570b5b26e89a30e. WebP 13장 크기·참고 해시와 11장 묶음 검사 통과. 다른 세계 33컷·공방 사용 기록 4452컷 비교. 정사각형 4·7·90번 전체 화면 보존 축소. 생성 지시문·자유 설계·코스프레·실제 사건 및 의상·구도 차이 기록. 공용 Git·전용 sparse worktree 재사용, 원본 보존, 재생성·기존 작업 삭제·강제 갱신 없음. 최신 main의 자식 커밋을 force=false로 일반 반영.

## 2026-12-12 · gpt · 해태 사이버펑크 4번 및 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 24e963ce0a034f65207df24257b681ae51f97512, 기록 main 915338e7db30d15f3eaec86a0863a01cf6519976. WebP 13장 규격·참고 해시와 11장 묶음 검사 통과. 정사각형 3·4·7·90번은 전체 화면을 보존해 1024×1024로 축소. 해태 다른 세계 33컷·공방 기록 4500컷·예약 12컷 비교. 실제 의상·구도·장면 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree 사용, 최신 main 자식 커밋 force=false 일반 반영. 생성 이미지 재생성·기존 작업 삭제·강제 push 없음.

## 2026-12-12 · gpt · 기린 사이버펑크 2번 및 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 1안 세계컷과 일상컷 1~11·90의 자동 등록 실행. 생성 원본과 지시문을 보존하고 자세·소품 차이 및 정사각형 출력의 무자르기 축소를 기록했다.

## 2026-12-12 · gpt · 유키온나 사이버펑크 3번 및 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택한 우리 2안 세계컷과 일상컷 1~11·90의 자동 등록 실행. 원본과 생성 당시 지시문 스냅샷을 보존하고 결과 차이를 기록했다.

## 2026-12-12 · claude · 머리 · 눈 색 고루 — 남은 칸 바꾸기 · 새 칸 규칙
- data/bestiary-design.json — 그림 없는 20칸(해태 · 기린 · 유키온나 · 현무 · 주작 · 가고일 · 발키리 · 페리 · 뱀파이어의 미래 세계)에서 머리 주색 10 · 덧색 4 · 눈색 14 자리를 덜 쓴 갈래(머리 청록 · 보라 · 파랑 · 분홍 · 주황, 눈 보라 · 청록 · 분홍 · 빨강)로 — 사용자 「머리색이랑 눈색 많이 안쓴것도 좀 쓰게 바꿔줘. 지금 남은거랑 신규추가에서」. 그린 칸은 그대로(현무 사이버펑크는 작업 중 GPT 세션이 그려 등록해 되돌렸다)
- tools/bestiary-design.py — 색 갈래(맨 끝 색 낱말) · RARE_HAIR · RARE_EYE · 새 칸 규칙(1안 · 2안 중 하나 이상 덜 쓴 갈래, 눈 호박 · 금 없이, 모르는 색 낱말 없이) · `colors` 세기 명령
- tests/design.cjs — 망가뜨린 표 넷(흔한 머리색만 · 흔한 눈색만 · 호박 눈 · 모르는 눈색)
- AGENTS.md — 머리 · 눈 색 고루 규칙

## 2026-12-12 · gpt · 현무 사이버펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 9b30ccb65628e55b8cdd9739ae71e084c1a11219, 기록 main 2616fe859b568ff3187b2512f7ef3fcc4f82aefd. WebP 13장 규격·참고 해시와 11장 묶음 검사 통과. 정사각형 2·8번 원본 전체 보존 축소. 현무 다른 세계 44컷·공방 사용 기록 4404컷 비교, 자유 설계·코스프레·실제 구도·의상·사건 차이를 기록. 생성 이미지 재생성·노출 하향·기존 작업 삭제·강제 갱신 없음. 공용 Git·전용 sparse worktree 재사용, 연결된 GitHub에서 최신 main을 부모로 force=false 일반 갱신.

## 2026-12-12 · gpt · 주작 사이버펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 316dacf15bbe94fdad08d7d9a68bc5af30f5f2cb, 기록 main e9e6f61e4b699db98d2de64d0f45f55e8d1b79d5. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 1·2·7·9·90번 정사각형 원본은 전체 화면 보존 후 1024×1024로 축소. 실제 의상·자세·소품·인물 사건 우선 생성 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree, 주작 전승·판타지·스팀펑크 각 11컷 및 공방 사용 기록 4413컷·예약 9컷 비교. 완성 이미지 재생성·삭제·강제 갱신 없음. 최신 main의 자식 커밋으로 force=false 일반 갱신.

## 2026-12-12 · gpt · 가고일 사이버펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main c1b53c60dfc2507db94f4c4a5cfb5c82aace9732, 기록 main db61644cc307729b11aa9a99d1804342a2a1e6d3. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 다른 세계 33컷과 사용 이력 4368컷 대조. 정사각형 1·3·8번은 전체 보존 축소. 실제 구도·의상·사건 차이 기록. 생성 원본 보존, 재생성·노출 하향·삭제·강제 갱신 없음. 공용 Git·별도 sparse worktree 재사용, 연결된 GitHub를 통해 최신 main 자식 커밋 일반 반영.

## 2026-12-12 · gpt · 발키리 사이버펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main cc6329c291d8bce526e3a936e52ff28233e085bd, 기록 main 12c6e1c85e253b12b5959b77d251f740dda07f13. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 정사각형 컷은 전체 화면을 보존한 비례 축소로 1024×1024에 맞춤. 다른 세계 33컷·공방 사용 이력 4365컷을 비교하고 자유 설계·코스프레·실제 구도 및 의상 차이를 기록. 공용 Git 재사용·별도 sparse worktree 사용. 생성된 원본 보존, 재생성·삭제·강제 갱신 없음. 셸 push 인증이 없어 연결된 GitHub로 최신 main의 자식 커밋을 force=false로 반영.

## 2026-12-12 · gpt · 페리 사이버펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 0a65e950c30dfb1144f67303529502dd02fb6a7d, 기록 main bcfd93699003f15a183858b09d2090640ba344ee. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 정사각형 4·7·90번은 전체 화면 보존 후 1024×1024 축소. 10번은 자유 설계 Framing과 고정 Output 충돌로 정사각형 생성되어 원본 전체를 보존해 비율 축소 후 위아래 단색 여백으로 계획 규격 1024×1536에 맞춤. 실제 의상·구도·소품 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree, 다른 신수 사용 기록 4320컷·예약 12컷과 페리 전승·판타지 각 11컷 비교. 완성본 재생성·기존 작업 삭제·강제 갱신 없음. 연결된 GitHub에서 최신 main의 자식 커밋으로 force=false 갱신.

## 2026-12-12 · gpt · 뱀파이어 사이버펑크 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main ecf7bc51505e3149dbf0cc3c7b59531b3d122132, 기록 main 53f9ef4795edf49bbe17d022569b62dc7fb9423d. 13장 WebP 크기·참고 해시·11장 묶음 검사 통과. 정사각형 3·8·9·90번 원본은 전체 화면 보존 후 1024×1024 축소. 실제 의상·구도·소품·동작 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree와 기존 장면 요약 4,316건, 미완료 예약 21컷, 뱀파이어 전승·판타지 각 11컷 및 스팀펑크 계획 11컷 비교. 완성본 재생성·기존 작업 삭제·강제 push 없음. 연결된 GitHub에서 최신 main을 부모로 한 force=false 일반 갱신.

## 2026-12-12 · gpt · 페리 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 89d15a31d2a392f0539800bfe5dd7f8155839ea8, 기록 main b03e9f7b2ea41e00361be27f7c5ac860b1ac8043. 11번 긴 생성 기록의 전송 잘림을 전체 원문으로 복구하고 설명 색인 재등록 요청. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 정사각형 7·90번은 전체 화면을 보존해 1024×1024 축소. 실제 구도·의상·소품·시계 숫자 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree, 페리 전승·판타지 각 11컷과 공방 기록 4293건·예약 21컷 비교. 완성본 재생성·기존 작업 삭제·강제 갱신 없음. 연결된 GitHub에서 최신 main의 자식 커밋으로 비강제 일반 갱신.

## 2026-12-12 · gpt · 뱀파이어 스팀펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main a0b86a9753a9931385187d961b7acf171a76edd2, 기록 main 4619cb3803bab5b7d3cf3c163f82acfbd3a6c96c. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 정사각형 8·9·90번 전체 화면 보존 후 1024×1024 축소. 의상·구도·문자 모양·90번 지팡이 등 생성 차이는 generation.actual_notes에 기록. 5번은 첫 출력 차단 후 같은 글로 한 번 더 시도해 완성. 공용 Git·별도 sparse worktree, 공방 장면 4293건·뱀파이어 전승/판타지 22컷·예약 9컷 비교. 완성 이미지 재생성·삭제·강제 갱신 없이 연결된 GitHub에서 최신 main을 부모로 일반 갱신.

## 2026-12-12 · gpt · 발키리 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 6번 세계컷과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 0a1e7a7dde852f9fe3355a2a05211a49df72e541, 기록 main a27a0435e8ec3bd373c37b95d41ab9b35afb221d. 13장 WebP 크기·참고 해시·11장 묶음 검사 통과. 정사각형 원본은 전체 화면 보존 후 1024×1024 축소, 완성 원본 재생성 없음. 11번 첫 생성 차단 후 같은 지시문 재시도 성공, 수위 변경 없음. 실제 구도·의상·시간·문자 생성 차이는 generation.actual_notes 기록. 공용 Git·별도 sparse worktree·발키리 전승/판타지 22컷 및 공방 사용 요약 비교. 최신 main 부모·force=false 일반 갱신, 다른 작업 보존.

## 2026-12-12 · claude · 일상컷 계획기 — 사건 전용 금지 낱말(옛 장소에 인이어 모니터)
- data/bestiary-casual.json — 사용자 「응 계획기 구멍만 고쳐줘」. GPT 일상컷 대조에서 주작 전승 4번(과 아난시 · 나가 전승 4번 API)이 고구려 논길 같은 옛 장소에 「빠진 인이어 모니터」 사건을 받았다 — 장소에 안 묶인 사건(옷 · 어디서나)의 현대 낱말이 금지 목록에 없었다. `banned_event` 새 칸: lore_old · fantasy 는 in-ear monitor · in-ear · bicycle · bike · taxi · vending machine, steampunk 는 in-ear monitor · in-ear · taxi(자전거 · 자판기 · 자동차는 그 시대에도 있다). `banned` 와 따로(그건 옷 · 장소 · 색에도 쓰여 bike 를 넣으면 바이크 쇼츠까지 빠진다)
- tools/casual-plan.cjs — `EV_BANNED` · `eventWordOk`: 사건 고르기 · 묶음 검사(eventFits)가 장소 열쇠(옛 장소면 lore_old)로 사건 전용 목록도 본다. 이제 `--check` 가 그린 컷 열한 장을 잡는다(옛 장소 인이어 3 · 판타지 인이어 1 · 자전거 1 · 스팀펑크 인이어 6) — 그림은 그대로
- tests/casual-plan.cjs — 세 세계 인이어 막힘 · 자전거는 옛 장소 · 판타지만 · 다른 세계 그대로
- IMAGE_RULES.md — 4절 장소 묶음 줄에 사건 전용 금지 낱말

## 2026-12-12 · gpt · 가고일 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 자동 등록 요청. 이미지 main 7bf91af55639a0a2c41cb1b788a1afaaabccc916, 기록 main 33f42076280de6b50311d5ee1c0925fc8aa6ec24. WebP 13장 크기·참고 해시·11장 묶음 검사 통과. 정사각형 4·9번은 전체 화면 보존 후 1024×1024 축소. 실제 의상·구도·소품·숫자 생성 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree·가고일 전승/판타지 22컷·다른 신수 메타데이터 및 예약 비교 사용. 완성 이미지 재생성·기존 작업 삭제·강제 push 없음. 연결된 GitHub로 최신 main을 부모로 한 force=false 갱신.

## 2026-12-12 · gpt · 주작 스팀펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 0df33952e17489b647535f85672ace27d13a1117, 기록 main b0fb58037e2b7a8856baebcc8d081311634a78b3. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 정사각형 3·10번은 전체 화면 보존 후 1024×1024 축소, 10번은 실제 정사각형 구도를 기록. 장면·자세·의상·소품·생성된 숫자 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree, 필요한 장면·코스프레 요약 4,248건으로 중복 확인, 주작 전승·판타지 각 11컷 비교. 생성 이미지 재생성·기존 작업 삭제·강제 갱신 없이 연결된 GitHub에서 최신 main의 자식 커밋으로 일반 갱신.

## 2026-12-12 · gpt · 현무 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 2043c1c2c6277be84cf8ff8dd10f875ac17da4e7, 기록 main 42f8f18a79f7cd265d333025c57674f3dcdaade7. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 정사각형 2·3·8·9·90번은 전체 화면 보존 후 1024×1024 축소. 실제 의상·자세·구도·소품·생성된 문자와 시계 숫자 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree와 장면·코스프레 메타데이터 4,239건, 현무 전승·판타지·솔라펑크 각 12컷 비교. 완성 이미지 재생성·기존 작업 삭제·강제 갱신 없음. 연결된 GitHub에서 최신 main을 부모로 비강제 fast-forward 갱신.

## 2026-12-12 · gpt · 현무 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 0c529157964120cd0a25887d7ccc5ed48a18406c, 기록 main 0a43fe27c69d90eabeed2ea89a3e3e5b601d41c1. WebP 13장 규격·참고 해시·11장 묶음 검사 통과. 정사각형 1·4·90번 전체 화면 보존 후 1024×1024 축소. 8번은 bold 두 번 차단 후 moderate에서 최초 완성. 계획·실제 구도와 소품 차이는 generation.actual_notes에 명시. 공용 Git·별도 sparse worktree, 장면 메타데이터 4176건(다른 신수 4152컷), 현무 전승·판타지 각 11컷 비교. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 유키온나 스팀펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90 자동 등록 요청. 이미지 main 5b766759dadf293d18319eb35318ca23522d5978, 기록 main a0af4ed234eb19df1f4e6d4ae7e7e4746731c9d0. WebP 13장 규격·참고 해시·일상 묶음 검사 통과. 정사각형 3·6·8·90번은 전체 화면 유지 후 1024×1024 축소. 실제 의상·자세·장면·소품·생성된 시계 표기 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree, 공방 기록 4155건과 전승·판타지 각 11컷 비교. 연결된 GitHub 경로로 main을 force=false 갱신. 완성본 재생성·삭제 없음.

## 2026-12-12 · gpt · 기린 스팀펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90 자동 등록 요청. 이미지 main 442dcbcb690e22f0b15306f20dcd9b58cf087aea, 기록 main d7063fd2bfb65b4da178b7ea62c1641cd7714853. WebP 13장 규격·참고 해시 및 일상 묶음 검사 통과. 정사각형 4·9·90번은 원본 전체를 유지해 1024×1024로 축소. 실제 의상·자세·구도 차이는 generation.actual_notes에 기록. 공용 Git·전용 sparse worktree와 장면·코스프레 메타데이터 4119건 사용. 완성 이미지 재생성·삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 해태 스팀펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 667ac4d3bdbc1233d3216094bb0197dbb748a7d0, 기록 main 08e9f70d1d1f3404a1268e483c82500a09216a75. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 8·9번은 원본 전체를 보존해 1024×1024로 축소. 실제 의상·구도·소품과 코스프레 차이는 generation.actual_notes에 명시. 공용 Git·별도 sparse worktree, 공방 장면 메타데이터 4104건(다른 신수 4080컷)과 해태 전승·판타지 각 11컷 비교. 완성 이미지 재생성·삭제·강제 갱신 없음.

## 2026-12-12 · gpt · 불가사리 스팀펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 5fc2680af1be98bdd70e45294765543e27dfbfa8, 기록 main 4a4a1d07e7d6cf83dbcb61a87983196937547f2f. WebP 13장 규격·참고 해시와 일상컷 묶음 검사 통과. 정사각형 1·9·90번은 전체 화면 보존 후 1024×1024 축소. 자세·소품·의상의 실제 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree 사용, 전승·판타지 22컷과 공방 사용 장면 4,068건 비교. 완성본 재생성·삭제·강제 갱신 없음. 셸 Git 인증 부재로 연결된 GitHub에서 최신 main을 부모로 한 비강제 fast-forward 갱신 사용.

## 2026-12-11 · claude · 일상컷에 세계컷 색 · 디테일
- tools/casual-plan.cjs — 사용자 「1,2,3 다 해줘」: worldize 가 묶음 열한 장에 세계컷 색(wcol) 넷 · 세계컷 디테일(wdet) 셋을 따로 고른다(코스프레 · 자유 설계 빼고, 색은 색이 박힌 옷도 빼고, 한 갈래는 몫의 반까지). 색 컷은 옷 색 · shade · 무늬를 지운다. 90번은 늘 색(colorFixed 면 없음), --lower 로 색이 박히면 지운다. 검사 · 줄 출력에 두 깃발.
- lib/prompt-casual-bestiary.js — 장면 칸 · 기록 keep · repair 뒤에 wcol · wdet 를 살린다. WORLD COLOURS 줄(고른 안 1안 colours · 2안 coloursOf, GPT 설계는 참고 그림 색 구성만 — worldPalette) · WORLD DETAIL 줄, 디테일 컷의 내려놓는 줄에 「무늬 하나만」 한 마디. 깃발 없는 옛 장면은 그대로.
- lib/casual-text.js — short.worldColours · worldColoursImage · worldDetail · leaveMotif 글.
- lib/prompt-casual-bestiary.js(colourOnly) — 세계컷 색 글에서 옷 · 빛 낱말(armour · undersuit · cloth · leather · sensor lights · magic light …)을 덜어 색만 — 일상옷에 갑옷 · 빛이 따라오지 않게.
- tools/casual-index.cjs — 「더 보기」 표지 칸에 세계컷 색 · 세계컷 디테일.
- tests/casual-plan.cjs — 묶음마다 넷 · 셋 · 받는 컷 · 90번 규칙 · 지시문 줄 · 1안 / 2안 / GPT 글 · 옛 장면 · plan.json 깃발 검사.
- IMAGE_RULES.md — 4. 일상컷에 세계컷 색 · 디테일 규칙.

## 2026-12-11 · gpt · 불가사리 판타지 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90 자동 등록 요청. 이미지 main 30ef810f2e06c6b15ba348309720a7585321ff30, 기록 main acd9c387f9d1f7b05e8e9d4dc3bd6ffd479b9179. WebP 13장 규격·참고 해시·일상 묶음 검사 통과. 정사각형 6·7·9·90번은 전체 화면 유지 후 1024×1024 축소. 계획과 실제 의상·자세·배경·소품 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree, 장면·코스프레 메타데이터 4071건과 전승 11컷 비교. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 해태 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 0cbebf9bc57d9de155aa4e8dd6cccc2782e4df58, 기록 main 48f9a2cf07b75354262710033ef2a5671a874ff0. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 1·2·7·90번은 원본 전체를 유지해 1024×1024로 축소. 코스프레 5번을 포함한 실제 의상·자세·장면 차이는 generation.actual_notes에 명시. 공용 Git·별도 sparse worktree와 장면 메타데이터 4032건 사용. 명령줄 인증 부재로 연결된 GitHub에서 main을 force=false로 갱신. 완성 이미지 재생성·삭제 없음.

## 2026-12-11 · gpt · 기린 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 07ca07bd60f35b017f0b6597afc5ee7319cf5ebe, 기록 main b9e633559eec4f212c0df7c62a2e68d565ab06ec. WebP 13장 크기·참고 해시 및 11장 묶음 검사 통과. 정사각형 6·7번은 화면비 보존 후 1024×1024 축소. 실제 자세·의상 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree와 공방 장면 메타데이터 4,020건 사용, 전승 11컷 및 사용 기록 4,008컷과 중복 비교. 완성 이미지 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 유키온나 판타지 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 558a6eff13e6c65eac1970e7d9397f752e5be31e, 기록 main 81495e29b9d55f3f77e50396cd7970ff4cea4bb4. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·3·7·8번은 전체 화면 보존 후 1024×1024 축소. 실제 자세·손·소품·의상·구도 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree와 공방 장면·코스프레 메타데이터 3984건 사용, 전승 11컷과 중복 비교. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 현무 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 288913499e7993ed4106bcb002abeceed64de8f2, 기록 main 86e73d0728128dfe15a52646ac4c84cf23348a00. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 3·4·8·90번은 전체 원본을 보존해 1024×1024로 축소. 계획과 실제 구도·의상·소품·세계 배경 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree와 장면·코스프레 메타데이터 3984건 사용. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 주작 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main e0c604a034357518a8d1051938c29003db7434cb, 기록 main 9d6b1dc1751c19aa0da2229fd060f3624f585a7b. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 6·7번 정사각형은 전체 화면을 유지해 1024×1024로 축소. 실제 자세·의상·소품 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree와 장면 메타데이터 3960건 사용. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 가고일 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 9c1211516cff868832691549ad586c1f8d999bcd, 기록 main 13b787f5793031b19f63c0a37655ba7fadd09d38. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 3·4·9번 정사각형은 원본 전체를 1024×1024로 축소. 실제 구도·손·사건·의상 차이는 generation.actual_notes에 기록. 완성 이미지 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 장면·코스프레 메타데이터 3948건 비교. 최신 main 위에 강제 갱신 없이 반영.

## 2026-12-11 · gpt · 발키리 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main f2df027c2da45703d9bea2c232ec2ad33a3c6f71, 기록 main 1429b19c1344b6e9f25363d5fabca4a597b0cef0. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 6·9번 정사각형은 원본 전체를 보존해 1024×1024로 축소. 계획과 실제 구도·손·소품·배경 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree와 장면·코스프레 메타데이터 3924건 사용. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 페리 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90을 자동 등록기에 전달. 이미지 main 9b5531dd51431e3f0c82af22605e132f5960d6f0, 기록 main b4862f83ce1c08b3094125b5dfec5fded5ffe575. 완성본 재생성·삭제 없음. 정사각형 4·6·8·90번은 전체 화면을 유지해 1024×1024로 축소. 계획과 실제 구도·의상·소품 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree와 장면 메타데이터 3492건 사용, 강제 갱신 없이 main 반영.

## 2026-12-11 · gpt · 뱀파이어 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main deef65691c9b3c48772603df5c0dbb8e50871e1f, 기록 main fb6eae8c6706732e4ce19502d40185fbf55494b6. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 원본 전체를 유지해 등록 크기로 축소. 실제 구도·손·의상·계획 시간 차이는 generation.actual_notes에 기록. 완성 이미지 재생성·삭제 없음. 공용 Git·별도 sparse worktree와 장면·코스프레 메타데이터 3915건 사용. 연결된 GitHub 경로로 최신 main에 강제 갱신 없이 반영.

## 2026-12-11 · gpt · 뱀파이어 전승 선택 2번 및 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 2번(ours1)과 일상컷 1~11·90의 이미지·기록 main 커밋을 자동 등록기에 전달. 완성 이미지는 재생성하지 않고 원본 유지, 규격 차이는 전체 리사이즈만 적용.

## 2026-12-11 · gpt · 페리 전승 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 4ecae1293f89cf851660d4dc96969dfa799d634c, 기록 main a1f634d31283ab2c85fcc6317481c2de5349c4b5. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·8·9번은 원본 전체를 유지해 1024×1024로 축소. 계획의 구도·손·소품·의상·시대 충돌은 generation.actual_notes에 보존. 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree를 사용하고 장면·코스프레 메타데이터 3843건 비교. 연결된 GitHub 경로에서 최신 main에 강제 갱신 없이 반영.

## 2026-12-11 · gpt · 발키리 전승 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main f31991db5f255d63c222a26fd075553cd0a0531f, 기록 main 7534a6fd8d21ccaf8778f4ff8583959f2eabd01f. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 2·7·8·90번 정사각형은 원본 전체를 유지해 1024×1024로 축소. 구도·의상·손·소품 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree와 장면·코스프레 메타데이터 3843건 사용. 완성본 재생성·삭제·강제 push 없음.

## 2026-12-11 · gpt · 가고일 전승 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 4df558fa7b48d60bf8bf3f362b07d78962468f09, 기록 main 8e771f0343237588c0e9c675a61b77212aea1ae7. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 9·90번은 원본 전체를 유지해 1024×1024로 축소. 구도·손·소품·의상 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree 사용, 장면·코스프레 메타데이터 3792건 비교. 완성본 재생성·삭제·강제 갱신 없음.

## 2026-12-11 · gpt · 주작 전승 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 3d9fb9708298e9e7e643e22979a983bc9cda22ea, 기록 main dc8d78bf2b2e5fcaf90fc045070259710a5515bc. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 4·90번은 원본 전체를 유지해 1024×1024로 축소. 실제 구도·손·소품·의상 차이와 계획의 시대 충돌은 generation.actual_notes에 기록. 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree와 장면·코스프레 기록 3795건 사용. 연결된 GitHub 경로로 최신 main에 강제 갱신 없이 반영.

## 2026-12-11 · gpt · 현무 전승 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 65f775865fe8890072609c16b9738344da378ed2, 기록 main 7a700c2804acdc62d9490a801eeffac9cd7f9c79. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 4·7번은 원본 전체를 유지해 1024×1024로 축소했으며 구도·손·소품·의상 차이는 generation.actual_notes에 기록. 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree를 사용하고 장면·코스프레 메타데이터 3768건을 비교.

## 2026-12-11 · claude · 요정 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 0c1e1b5(webp)과 첫째 c91be2f(기록)의 요정 판타지 2.5 API 세계 그림(우리 2안 3번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 유키온나 전승 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main ec7b8f7636ce94fe1d238082db46c738685b2046, 기록 main 9a266ce38b3f13906aaa4bf6752bd68a16513394. WebP 13장 규격·참고 해시·묶음 검사 통과. 1·7·90번 정사각형은 자르지 않고 1024×1024로 축소. 3번은 최초 두 차단 후 보통 단계에서 처음 완성, 그 외 완성본 재생성·삭제 없음. 실제 구도·손·소품·의상 및 코스프레 표지 차이는 generation.actual_notes에 기록. 공용 Git·별도 sparse worktree 사용, 공방 기록 3720건의 장면·코스프레 메타데이터 비교. 연결된 GitHub 경로에서 최신 main에 강제 갱신 없이 반영.

## 2026-12-11 · gpt · 기린 전승 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 8af79272823ad3dcb618387672359457904351bc, 기록 main d5077e5c20832cd45af5aebecc2bb95274cc309b. WebP 13장 규격·참고 해시·일상컷 묶음 검사 통과. 정사각형 3·7·90번은 자르지 않고 규격 크기로 축소. 구도·의상·소품 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree와 기록 메타데이터 3708건 사용. 완성본 재생성·삭제·강제 push 없음.

## 2026-12-11 · claude · 루살카 솔라펑크 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 eb57774(webp)과 첫째 ed3bc11(기록)의 루살카 솔라펑크 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 해태 전승 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main e23bb8e959840296371080751d42d176924e6ffd, 기록 main 6c73963497fe058bd6279aa7a7cc68fcf850ccb1. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·7·8번은 자르지 않고 1024로 축소. 자세·구도·의상·소품의 실제 차이는 generation.actual_notes에 남기고 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 기록 3711건에서 장면·코스프레 메타데이터만 비교. 연결된 GitHub 경로로 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 루살카 메카 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 55dd16d(webp)과 첫째 d38289a(기록)의 루살카 메카 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · claude · 루살카 사이버펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 2026397(webp)과 첫째 9e42a65(기록)의 루살카 사이버펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 불가사리 전승 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 13c27c7f73f3c4dd09521c9dfcf8d4c2ac8fdd04, 기록 main 67dfd974fe3885fd2d6c56443f1262531ebae26e. WebP 13장 규격·참고 해시·묶음 검사 통과. 4·8·9번 정사각형은 원본 전체를 유지해 1024×1024로 축소. 실제 구도·손·소품·의상 차이는 generation.actual_notes에 남겼고 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 공방 장면·코스프레 메타데이터 3675건을 비교. 연결된 GitHub 경로로 최신 main에 강제 갱신 없이 fast-forward 반영.

## 2026-12-11 · gpt · 구미호 솔라펑크 6번과 일상컷 등록
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90의 자동 도감·설명 색인 등록 요청. 새 WebP 13장과 생성 기록 13장을 두 그림 저장소 main에 반영했으며, 생성된 이미지를 재생성하지 않았다.

## 2026-12-11 · gpt · 유니콘 솔라펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main bea005ac74fcca981c8abe31f00c17d4c5cc3219, 기록 main bb6714f0fd79073e40cad17c1e4452c555864bb1. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 1·2·4·9번은 자르지 않고 1024×1024로 축소. 구도·손·소품·의상 및 5번 안경의 작은 글리프 차이는 generation.actual_notes에 기록. 완성본 재생성·노출 하향·삭제 없음. 공용 Git·별도 sparse worktree 사용, 공방 기록 메타데이터 3627건과 다른 세계 장면 55개 비교. 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 루살카 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 653609f(webp)과 첫째 b0bdec4(기록)의 루살카 스팀펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 메두사 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main f37d4e91c2b884be93e4bcb29e1b69553c768b01, 기록 main 5c231dd6fb0ce2945c3b45ac2a123570e884c402. WebP 13장 규격·일상컷 참고 해시·묶음 검사 통과. 정사각형 3·4·6·7번은 자르지 않고 1024×1024로 축소. 실제 구도·손·소품·의상·코스프레 차이는 generation.actual_notes에 보존했으며 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 메두사 다른 다섯 세계 55개 장면과 공방 기록 3615건의 메타데이터 비교. 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 루살카 판타지 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 16a6f1a(webp)과 첫째 f7a775d(기록)의 루살카 판타지 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 세이렌 솔라펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main c6729a9329b55b802b0561adc169adeb86e56f11, 기록 main 6ec692552d779d115265b1d61a3152045e455cb9. WebP 13장 크기·일상컷 참고 해시·묶음 검사 통과. 3·4·7·90번 정사각형은 자르지 않고 1024로 축소. 구도·의상·소품 차이는 generation.actual_notes에 남겼으며 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree를 재사용하고 다른 세계 55개 장면과 공방 장면·코스프레 메타데이터 3600개를 비교. 일반 Git push 인증 부재로 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 훌드라 솔라펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 18dec54(webp)과 첫째 2e14892(기록)의 훌드라 솔라펑크 2.5 API 세계 그림(GPT 설계 6번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 청룡 솔라펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main e799bf1dd358cc92fa4de4cbe1dc5e3cd0fab4ec, 기록 main 0d7575d5e00be3d99d54573a34d1124d5f3dc59d. WebP 13장 크기·일상컷 참고 해시·묶음 검사 통과. 정사각형 1·2·8번은 자르지 않고 규격 크기로 축소. 실제 자세·구도·의상·소품 차이는 generation.actual_notes에 보존했으며 재생성·노출 하향·삭제 없음. 공용 Git·별도 sparse worktree 재사용, 다른 세계 60개 장면과 공방 기록 3567개를 메타데이터만 추출해 비교. 연결된 GitHub 경로로 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · gpt · 피닉스 솔라펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 설계 선택 5번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main d36c4250f963ab8749fda5874af82ce38d3581ac, 기록 main d5b7db120275aee8ce789dd3ba1c30187055ed09. WebP 13장 규격·참고 이미지 해시와 일상컷 묶음 검사 통과. 정사각형 4·7·9번은 원본을 자르지 않고 1024×1024로 축소. 구도·손·소품·의상 차이는 generation.actual_notes에 보존. 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 기존 장면 3,348개와 피닉스 다른 다섯 세계 55개 장면 비교. 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 훌드라 메카 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 7daba82(webp)과 첫째 1e102ea(기록)의 훌드라 메카 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 스핑크스 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 설계 2안 선택 6번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main e500f9a658ed49896aa8ba1ce73aca6f945654c1, 기록 main a398cc604517b4a612aee14ecfa7904555b80996. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 3·4·8·9·90번은 자르지 않고 규격 크기로 축소. 실제 손·소품·구도·코스프레 차이는 generation.actual_notes에 보존했으며 완성본 재생성·삭제 없음. 공용 Git·별도 sparse worktree 사용, 기존 기록 3528건에서 장면·코스프레 메타데이터만 추출해 공방 장면 3324개와 스핑크스 다른 세계 55개 장면 비교. Git push 인증 부재로 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 훌드라 사이버펑크 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 9e930da(webp)과 첫째 b6935ac(기록)의 훌드라 사이버펑크 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 텐구 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 설계 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 6c1a318765d11f76eeecd0e996bf58378152e5aa, 기록 main 2677f00f4d539474cf132ddcd4b769da77d5dc9e. WebP 13장 크기·일상컷 참고 해시·묶음 검사 통과. 정사각형 2·4·6·90번은 원본을 자르지 않고 축소. 구도·소품 차이는 생성 기록에 보존했으며 재생성·삭제 없음. 공용 Git·별도 sparse worktree와 기존 장면 메타데이터를 재사용. Git push 인증 부재로 연결된 GitHub 경로에서 main을 일반 fast-forward 반영.

## 2026-12-11 · gpt · 웬디고 솔라펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 9f8f2a98b37d3c1cfaa30ebc4450f66125d55fbf, 기록 main 95c26b9ab0d432ee6affb3a1d11d012f964f97ee. WebP 13장 크기와 참고 해시·일상컷 묶음 검사 통과. 정사각형 2·4·7·9번은 자르지 않고 1024로 축소. 5번 최초 차단 후 같은 지시문 재시도로 완성; 노출 하향·완성본 재생성·삭제 없음. 코스프레·구도·손·소품 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree 사용, 다른 세계 55개 장면과 공방 장면 3300개·대기 계획 12개 비교. 연결된 GitHub 경로로 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 훌드라 스팀펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 db024ee(webp)과 첫째 ffdcc4c(기록)의 훌드라 스팀펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.
## 2026-12-11 · claude · 새 신수 열 설계 — 해태 · 기린 · 현무 · 주작 · 불가사리 · 유키온나 · 발키리 · 페리 · 가고일 · 뱀파이어
- data/bestiary-design.json — 사용자 「동아시아나 유럽, 북미 위주로 … 10개 해줘」. 여섯 세계 1안 · 2안(다른 사람 · 역할 · 손 · 장면 · 빛) 설계. 새 칸 규칙(각진 얼굴 없음 · 과장 표정 없음 · 두 손 · 2안 무대 따로)을 지켰고 나이는 ages 가 고친 것 0. 옛 스무 신수는 한 글자도 안 바뀜. 그림은 없다.
- data/bestiary-casual.json — 열 신수 땅 · 숨기 · 전승의 땅 8곳씩 · 인물 사건 11~12개씩, 고향 옷(heritage) · 전승 장소 목록(creatures)에 새 열쇠.
- data/casual-own.json — 90번 열 신수 × 여섯 세계(세계마다 다른 직업 · 자세). 장소에서 안 되던 자세 16칸 · 직업 도구 대신 트리 소품을 들던 7칸을 되는 자세 · sig_* 로 고치고 장면 글을 맞췄다.
- lib/look-bestiary.js — 전승 실루엣 work_apron(앞치마 작업복) — 전승 꼴이 스물 칸에 꽉 차서 하나 더.
- tools/look-spread.py — 새 열쇠의 전승 1안 · 2안 실루엣, 긴 머리(유키온나 · 페리). 1안 얼굴을 채울 때 다른 신수 2안 얼굴도 보고, 두 칸만 바꿔선 겹침이 남으면 더 바꾼다(2안도 같게 — 넘친 칸 수 합으로) — 검사기와 같은 선. 옛 칸은 그대로.
- tools/bestiary-design.py — 몸 쏠림 알림 선을 신수 수 ÷ 몸 수 올림으로(서른 신수에 몸 열하나라 셋 겹침은 피할 수 없다).
- tests/prompt-pack.cjs — 어두운 피부 입술 목록 검사를 스핑크스로(아난시는 태닝한 한국인 얼굴이 돼 이미 깨져 있었다).
- index.html — DESIGN_V 5 · look-bestiary.js?v=4.
- README.md — 신수 서른.

## 2026-12-11 · gpt · 서큐버스 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main cf6847ef3af27f7ed98b65f065ff34682e452a80, 기록 main 30f171e4aef9c4160dd53ff4dcb0e1520526c361. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 4·8번은 자르지 않고 규격 크기로 축소. 실제 구도·의상·손·소품 차이는 generation.actual_notes에 보존했으며 완성본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 기존 장면·코스프레 메타데이터 3492건과 다른 세계 55개 장면 비교. Git push 인증 부재로 연결된 GitHub 경로에서 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 훌드라 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 29f9a26(webp)과 첫째 f5a33da(기록)의 훌드라 판타지 2.5 API 세계 그림(우리 2안 3번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 진 솔라펑크 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 설계 선택 5번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main baaf553094af19f04222177a7900cfeca43ad6f0, 기록 main e72b90c97d71d49d0588b56115eab7006640cd50. WebP 13장 크기와 참고 해시, 일상컷 묶음 검사 통과. 정사각형 1·3·8번은 자르지 않고 1024×1024로 축소. 5번 세계컷의 팬츠가 긴 치마처럼 표현된 결과와 일상컷 구도·소품·코스프레 차이는 generation.actual_notes에 보존. 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에는 기존 장면·코스프레 메타데이터 3,327건만 추출. 일반 Git push 인증 부재로 연결된 GitHub 경로에서 main을 일반 fast-forward 반영.

## 2026-12-11 · claude · 아세나 솔라펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 d371cda(webp)과 첫째 c67871f(기록)의 아세나 솔라펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 야크시니 솔라펑크 1번 세계컷과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 1번(우리 1안) 세계컷과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 19790f2ab38b5f1a314fc12780d27f1d1770c860, 기록 main f8e589a1e91853901c66942be3727c7598f86752. WebP 13장 크기와 일상컷 참고 해시·묶음 검사 통과. 정사각형 6·7번은 자르지 않고 1024×1024로 축소. 생성 이미지 재생성·삭제 없이 실제 의상·구도 차이를 기록. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에 장면·코스프레 정보만 추출. 연결된 GitHub 경로로 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · gpt · 나가 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 선택 2번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 566460aa3adb9f8d1f130a76d4ec76d4b4eea87d, 기록 main 695e60a8d7087f16d99f25be6623b66e0585a99f. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 2·6·8·90번 정사각형은 자르지 않고 1024로 축소. 2번은 같은 지시문 재시도로 완료했으며 노출 단계 하향·완료본 재생성·삭제 없음. 설계와 생성 결과의 차이는 generation.actual_notes에 보존. 공용 Git·별도 sparse worktree를 재사용하고 다른 세계 55개 장면, 공방 장면 3276개와 대기 계획 12개를 비교. 연결된 GitHub 경로로 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 아세나 메카 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 53bf2c5(webp)과 첫째 8b2c692(기록)의 아세나 메카 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 아세나 솔라펑크 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main fae283149cf8c1eb4851854b78e38886e70c0fd8, 기록 main 72c9d13978fa64fa75b23646431044ec97f32043. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 3·4·7·90번은 원본을 자르지 않고 1024×1024로 축소. 5번 코스프레 재단 등 계획과 생성 결과의 차이는 generation.actual_notes에 남겼으며 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 다른 신수는 장면·코스프레 메타데이터만 추출해 비교. 일반 Git push 인증 부재로 연결된 GitHub 경로의 일반 fast-forward로 최신 main에 반영.

## 2026-12-11 · claude · 아세나 사이버펑크 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 5433181(webp)과 첫째 cd88d32(기록)의 아세나 사이버펑크 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 훌드라 솔라펑크 6번 세계컷과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 0dc7fb2와 첫째 기록 fb0ff5c의 세계컷과 일상컷 1~11·90을 자동 등록하도록 요청. 생성 원본을 보존하며 정사각형 1·4번은 1024×1024로 축소.

## 2026-12-11 · gpt · 루살카 솔라펑크 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 선택 4번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 0445a39d6668694dabf104c847f31831f86afc9c, 기록 main 28d43916b01c5da16692bf42a1a4b5a5cfdbeb4b. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·3·8·9·90번은 자르지 않고 1024×1024로 축소. 5번은 줄리아 코스프레 계획과 달리 노란 상의·반바지 및 붉은 재킷으로 생성된 차이를 generation.actual_notes에 보존. 구도·다른 소품 차이도 기록, 완성된 이미지의 임의 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout을 사용하고 중복 비교에는 다른 캐릭터의 장면·코스프레 정보만 추출. Git push 인증 부재로 연결된 GitHub 경로에서 main을 일반 fast-forward 갱신.

## 2026-12-11 · claude · 아세나 스팀펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 4c09076(webp)과 첫째 7af2286(기록)의 아세나 스팀펑크 2.5 API 세계 그림(GPT 설계 6번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 발람 솔라펑크 세계컷 2번과 일상컷 등록
- .github/workflows/register-images.yml — 선택한 세계컷 1장과 일상컷 12장의 자동 등록 요청. 이미지와 기록은 각 그림 저장소 main에 추가했으며 기존 그림은 보존했다.

## 2026-12-11 · gpt · 요정 솔라펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 87220c7c2ca5ddce5bc46d34a1eed577bea2c0a4, 기록 main 7f093c7cdb2504e2f2846d00c1c794f8275d6183. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 4·7·8번은 자르지 않고 1024×1024로 축소, 생성 결과의 의상·구도·손 차이는 generation.actual_notes에 보존. 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 기존 장면·코스프레 정보와 요정 다른 다섯 세계 55개 장면을 비교. Git push 인증 부재로 연결된 GitHub 경로를 통해 최신 main에 일반 fast-forward 반영.

## 2026-12-11 · claude · 아세나 판타지 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 05017ac(webp)과 첫째 28e4f65(기록)의 아세나 판타지 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-11 · gpt · 아난시 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main b740186b15b34c4939a252bcaa52ff064c180e8d, 기록 main ce4874db30d870b253470ac720fb6a3b1b13d95f. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 1·3·6·9·90번은 원본 보존 후 1024×1024로 축소. 생성 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout, 중복 검사는 필요한 장면·코스프레 정보만 추출. Git push 인증 부재로 연결된 GitHub 경로의 일반 fast-forward로 main에 반영.

## 2026-12-11 · gpt · 백호 솔라펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main d59e5606d8293830a8c1268888b2ede03d7a3a33, 기록 main 68aa6a3c76e412c4206b23c41350d63164ee99f5. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 1·2·8·9·90번은 자르지 않고 1024×1024로 축소, 구도·의상·동작 차이는 generation.actual_notes에 보존. 생성 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에는 장면·코스프레 메타데이터 3288개만 추출. 연결된 GitHub 경로로 main에 일반 fast-forward 반영.


## 2026-12-11 · gpt · 백호 메카 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main e535dd94612b01232325f83c4f122a304eea569c, 기록 main 65818b021dffdc6bc003c39f940671b8c7413f37. WebP 13장 크기·참고 해시·일상 묶음 검사 통과. 정사각형 1·7·8번은 자르지 않고 1024×1024로 축소. 5번 코스프레 재단·색상 등 생성 결과와 계획의 차이는 generation.actual_notes에 기록하고 원본 재생성·삭제 없이 보존. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교는 장면·코스프레 메타데이터만 읽음. 연결된 GitHub 경로로 main에 일반 fast-forward 반영.

## 2026-12-11 · gpt · 아난시 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main f02c2ba4eec3ba0b278eb874cb74e03377d057f1, 기록 main 36b128396a4ae15eafca15cfbe3df3aa61fcabf5. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 4번은 자르지 않고 1024×1024로 축소. 11번 서비스 연결 중단 뒤 같은 지시문으로 완료, 완료된 원본의 임의 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 다른 신수 이미지는 받지 않고 장면·코스프레 메타데이터 3243개만 읽어 중복 조사. 연결된 GitHub 경로로 최신 main 위에 일반 fast-forward 반영.


## 2026-12-11 · gpt · 발람 메카 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 4번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main e078667ef2a53e6f4d250da485da1aac7560801b, 기록 main 2f36de01804ac8dc24c216885cc4fbf0542472a5. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·8·9번은 자르지 않고 1024×1024로 축소하고 의상·구도·소품 차이는 generation.actual_notes에 보존. 생성 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 다른 신수는 장면·코스프레 정보 3228개만 추출해 중복 조사, 발람 다른 네 세계 44개 장면과 비교. 연결된 GitHub 경로로 최신 main 위에 일반 fast-forward 반영.


## 2026-12-11 · gpt · 요정 메카 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main f0281c6245cc8410cf9bceb83b44ac65445461d8, 기록 main 926ebeda028ccdb41f96b20f885f4f993141bfc5. WebP 13장 크기·참고 해시·일상 묶음 검사 통과. 4·6·8·90번은 자르지 않고 정사각형 1024로 축소, 자세·의상 차이는 generation.actual_notes에 기록. 원본 재생성·삭제 없이 보존. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에는 장면 메타데이터만 재사용.

## 2026-12-11 · gpt · 루살카 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 선택 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main cfa3ab534c39fd59e2995ec3bd0738e77522e015b, 기록 main 65e2fdf10576c56e5ef334b4d4e4973278e2a2eb. 생성본 재생성·삭제 없이 보존, 정사각형 4·6·7번은 자르지 않고 1024×1024로 축소. 의상·구도·소품 차이는 generation.actual_notes에 기록. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에는 장면 메타데이터만 추출. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 연결된 GitHub 경로로 최신 main 위에 일반 fast-forward 반영.


## 2026-12-11 · gpt · 훌드라 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 6d0e447d7c6cc3881a6d9bdd7b2e4f0e5df3c6db, 기록 main 40ea0caabee36e1aaa609a73a91fd2df302478a5. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 2·7·8·90번은 자르지 않고 규격으로 축소, 계획과 다른 자세·소품·코스프레 재단은 generation.actual_notes에 보존. 생성 원본 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout을 재사용하고 장면 정보만 추출해 중복 조사. 연결된 GitHub 경로로 main에 일반 fast-forward 반영.


## 2026-12-11 · gpt · 아세나 메카 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 선택 3번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 8fd7fac69f7b887f2f0b4b98c1212bf934ec9279, 기록 main 65141d44e8029cfe8b4929353b73652eb67e7e37. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 3·6·7번은 자르지 않고 1024×1024로 축소했으며 자세·의상·사건 차이는 generation.actual_notes에 기록. 생성 원본 재생성·삭제 없이 보존. 공용 Git·별도 worktree·sparse-checkout을 사용하고 다른 신수는 중복 확인용 장면·코스프레 정보만 추출. 연결된 GitHub 경로로 최신 main 위에 강제 갱신 없이 반영.


## 2026-12-11 · gpt · 나가 메카 r2 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90을 자동 도감·설명 색인에 등록하도록 요청. 이미지 main ca8a6e5e817dc50b74c813371f4a07a689b3f63b, 기록 main d88afa6a4cba9ca42fd28c6697db39a5dd3ea8f3. 원본 재생성·삭제 없이 보존, 2·4·6·8·90번은 정사각형을 자르지 않고 1024×1024로 축소. 의상·자세·소품·화장 차이는 generation.actual_notes에 명시. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 비교에는 장면 메타데이터 3132개만 추출.

## 2026-12-11 · gpt · 진 메카 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main d328edc85f21e111b291510078d3faa9365e5da0, 기록 main 89b9f0f1cf1c36ef1362dc622b505fd6186b3e54. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 3·7번 정사각형은 자르지 않고 1024×1024로 축소, 자세·소품·의상 차이는 generation.actual_notes에 기록. 생성 원본 재생성·삭제 없이 보존, 공용 Git·별도 worktree·sparse-checkout 사용, 다른 신수는 장면 정보만 추출해 중복 조사. 연결된 GitHub 경로로 최신 main 위에 일반 fast-forward 반영.


## 2026-12-10 · claude · 나가 솔라펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 05a84cb(webp)과 첫째 7b58e47(기록)의 나가 솔라펑크 2.5 API 세계 그림(GPT 설계 6번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 나가 메카 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 99c11fc(webp)과 첫째 8d8c019(기록)의 나가 메카 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 나가 사이버펑크 일상컷 12장 기록 다시 등록 요청
- .github/workflows/register-images.yml — 앞 요청에서 빠진 나가 사이버펑크 일상컷 1-11,90 기록(첫째 저장소 17521a2, webp 는 둘째 380f0b8)의 등록 요청 줄.

## 2026-12-10 · claude · 나가 사이버펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 380f0b8(webp)과 첫째 a50b5ef(기록)의 나가 사이버펑크 2.5 API 세계 그림(우리 2안 3번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 나가 스팀펑크 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 ce33a81(webp)과 첫째 0a48314(기록)의 나가 스팀펑크 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 나가 판타지 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 38b2dd4(webp)과 첫째 98173db(기록)의 나가 판타지 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 야크시니 솔라펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 5f098e4(webp)과 첫째 83a6541(기록)의 야크시니 솔라펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 야크시니 메카 선택 1 및 일상컷 등록
- .github/workflows/register-images.yml — 세계컷 1장과 일상컷 12장의 도감·설명 색인 자동 등록을 요청한다. 생성 원본 보존, 재생성 없음.

## 2026-12-10 · claude · 야크시니 메카 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 203df2e(webp)과 첫째 ae1e2a5(기록)의 야크시니 메카 2.5 API 세계 그림(우리 2안 3번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 서큐버스 메카 r2 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90을 자동 등록하고 도감·설명 색인에 반영하도록 요청. 이미지 main 26a8fc310d33ce13e6e753f5f048842f5637dcfd, 기록 main d682fca23e81fe342ba40782b3bafcd186fdccb6. 원본은 재생성·삭제 없이 보존했고 정사각형 2·7·90번은 자르지 않고 계획 규격 1024×1024로 축소했다.

## 2026-12-10 · claude · 야크시니 사이버펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 5cfa3a6(webp)과 첫째 bfbe85d(기록)의 야크시니 사이버펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 웬디고 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번 및 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main bc2db85d67137f2250c23f9fea4351f3fb4dc671, 기록 main fc16d2493f13668fdc4f5407724ed588f9159016. 생성본 재생성·삭제 없이 보존. 2·6번은 자르지 않고 1024×1024로 축소했으며 일부 자세·의상·소품 차이는 생성 기록에 남겼다. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 공용 Git·별도 worktree·sparse-checkout을 사용했고 중복 비교에는 장면 정보만 추출했다. 연결된 GitHub 경로로 최신 main 위에 강제 갱신 없이 반영.

## 2026-12-10 · gpt · 텐구 메카 r2 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번과 일상컷 1~11·90의 도감·설명 색인 자동 등록 요청. 이미지 main 39ff6d415bfda6b5eb99f39cd8193690355f6612, 기록 main 6625654e878bc80589fcfb38bb812cbfe077743f. 모든 생성 원본을 재생성·삭제 없이 보존했으며 정사각형 4·7번은 자르지 않고 1024×1024로 축소하고 계획과 다른 자세·의상·소품은 생성 기록에 남겼다. 연결된 GitHub 경로로 main에 일반 fast-forward 반영.

## 2026-12-10 · claude · 야크시니 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 9d277ad(webp)과 첫째 7861d13(기록)의 야크시니 스팀펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 스핑크스 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 선택 5번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 0c198e61288575db899df58d89cc03c7b4e60a47, 기록 main eb5bfd1073b6a95221fb1f5de17c87ab2ba8bff4. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 8·90번은 자르지 않고 1024×1024로 축소, 생성 원본 재생성·삭제 없이 보존. 자세·의상·소품·장면 차이는 생성 기록에 명시. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 조사는 장면 정보만 추출.

## 2026-12-10 · claude · 야크시니 판타지 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 4796089(webp)과 첫째 0cf347b(기록)의 야크시니 판타지 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 세이렌 메카 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 선택 5와 일상컷 1~11·90의 이미지·기록 main 반영 후 도감·설명 색인 자동 등록 요청. 이미지 main eae3d470e7a2554fc0787cca97a48ac48a00ec93, 기록 main 1d8df020f3de623df37ec5b5614fd5d5a7833fb6. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 생성 원본 재생성·삭제 없이 보존, 4·6·7·8·90번은 자르지 않고 정사각형 축소. 소품·의상·자세·구도 등 계획과 생성 결과의 차이는 generation.actual_notes에 기록. 공용 Git·개별 worktree·sparse-checkout을 사용했고 다른 신수는 장면 정보만 추출해 중복을 조사했다. 연결된 GitHub 경로로 최신 main 위에 강제 갱신 없이 반영.

## 2026-12-10 · gpt · 피닉스 메카 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 선택 6번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 10858835e36cb5d2b930283017c5bfc98f3ca246, 기록 main 8841e3fdbf2106fd3a549ad9ffd546575d74bfe4. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 정사각형 4·6·9·90번은 자르지 않고 축소했고 자세·소품·구도 등 생성 결과의 차이는 기록에 남겼다. 원본 보존, 재생성·삭제 없음. 공용 Git·별도 worktree·sparse-checkout 사용, 중복 조사는 장면 정보만 추출했다.

## 2026-12-10 · claude · 지니 솔라펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 b1d83cf(webp)과 첫째 956e143(기록)의 지니 솔라펑크 2.5 API 세계 그림(GPT 설계 6번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 청룡 메카 r2 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번 및 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main b018fbb9065def35e7b39c53855824188ca52f79, 기록 main 609083941583ab50d5ede15449794af91e48df09. 생성본을 재생성·노출 조정·삭제 없이 보존. 정사각형 3·4·6·7·90번은 자르지 않고 1024×1024로 축소했으며 계획과 다른 자세·의상·소품을 각 생성 기록에 남겼다. 연결된 GitHub 경로로 일반 fast-forward 반영.

## 2026-12-10 · gpt · 메두사 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 선택 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 534577296da7cdfc978e094d851dd16efcac96d0, 기록 main d9a4ad05e6d055e398ccf289531904211884cde1. 생성본 재생성·삭제 없이 보존했고 2·8번은 자르지 않고 1024×1024로 축소했다. 일부 자세·의상·소품 차이와 5번에 남은 세계컷 머리 장식을 생성 기록에 명시했다. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 공용 Git·개별 worktree·sparse-checkout과 장면 정보 추출을 사용했고 연결된 GitHub 경로로 최신 main 위에 강제 갱신 없이 반영했다.

## 2026-12-10 · claude · 지니 메카 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 27709f4(webp)과 첫째 fc1a478(기록)의 지니 메카 2.5 API 세계 그림(우리 1안 2번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 유니콘 메카 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 8679db9f41348fc3a99723a7c63bd17816c4a1d9, 기록 main 3032681175fe9b493d7926414ad43427200580a9. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 원본 보존, 재생성·삭제 없음. 정사각형 1·2·8번은 자르지 않고 축소했고 자세·코스프레·소품 등 생성 결과의 차이는 기록에 남겼다. 공용 Git·별도 worktree·sparse-checkout을 사용하고 다른 캐릭터의 중복 조사에는 장면 정보만 추출했다.

## 2026-12-10 · gpt · 구미호 메카 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감 자동 등록 요청. 생성본 재생성·삭제 없이 보존, 4·6·8·90번은 자르지 않고 1024×1024로 축소. 자세·의상·소품 차이는 생성 기록에 명시. WebP 13장과 참고 해시·일상컷 묶음 검사 통과.

## 2026-12-10 · gpt · 메두사 사이버펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main ba05beea5acd9cf04af020219f772dc3be14ea18, 기록 main 9948f63ef8691611bd254ddc97c03be8e7cd4100. 생성 원본 재생성·삭제 없이 보존. 7·9번 정사각형은 자르지 않고 1024×1024로 축소했고 자세·소품·시선 차이는 생성 기록에 남겼다. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과.

## 2026-12-10 · claude · 지니 사이버펑크 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 e8aa4f0(webp)과 첫째 bf8f1b3(기록)의 지니 사이버펑크 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 지니 스팀펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 ec2883b(webp)과 첫째 195cfa0(기록)의 지니 스팀펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 구미호 사이버펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 26d6b4a0b3d2ce5760c1ebda5026efddbe2c4bc7, 기록 main 4ef63be2c0f76c1766ce85d459cb43fc11c53ca1. 생성본 재생성·노출 조정·삭제 없이 보존. 4·7·9번은 자르지 않고 1024×1024로 축소했으며 일부 구도·의상·소품·시간대 차이는 생성 기록에 남겼다. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 공용 Git·개별 worktree·sparse-checkout을 사용하고 장면 정보만 추출해 중복을 조사했다. 연결된 GitHub 경로로 최신 main 위에 강제 갱신 없이 반영.

## 2026-12-10 · claude · 지니 판타지 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 9288f49(webp)과 첫째 71c3f70(기록)의 지니 판타지 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 유니콘 사이버펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 2번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 0dcdbaa6e6db838d903f9cf3a19d77388725b4d8, 기록 main af2847ffa4d7e30a9ac509349ab6458e380fc7f2. 생성본을 재생성·삭제 없이 보존했고 정사각형 7·9·90번은 자르지 않고 1024×1024로 축소했다. 일부 구도·의상·소품 차이는 생성 기록에 남겼다. WebP 13장·참고 해시·일상컷 묶음 검사 통과.

## 2026-12-10 · gpt · 세이렌 사이버펑크 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 4번과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감 자동 등록 요청. 생성 원본 보존, 재생성 없음.

## 2026-12-10 · claude · 서큐버스 솔라펑크 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 607d36e(webp)과 첫째 4076d6b(기록)의 서큐버스 솔라펑크 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 청룡 사이버펑크 6번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택 6(gpt2)과 일상컷 1~11·90 자동 등록 실행. 5번은 생성 실패 두 번 뒤 보통 단계로 완성, 생성된 원본은 유지.

## 2026-12-10 · claude · 서큐버스 메카 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 8697a8b(webp)과 첫째 b8b5f75(기록)의 서큐버스 메카 2.5 API 세계 그림(GPT 설계 6번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 진 사이버펑크 선택 1번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 1번과 일상컷 1~11·90 등록 및 색인 갱신을 요청한다. 기존 생성 이미지는 보존했다.

## 2026-12-10 · gpt · 피닉스 사이버펑크 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 4번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 72ea40a2a6e57af15e44e26c51781f1244676349, 기록 main 78ec94945b01ab2f048443fe2759397103df7811. 생성본 재생성·노출 조정·삭제 없이 보존. 4·6·8번은 자르지 않고 1024×1024로 축소했으며 구도·의상·시간대·소품 차이는 생성 기록에 남겼다. WebP 13장 크기·참고 해시·일상컷 묶음 검사 통과. 공용 Git·개별 worktree·sparse-checkout 사용, 사용 횟수 비교는 이미지·전체 기록 대신 장면 정보만 추출. 연결된 GitHub 경로에서 최신 main 위에 강제 갱신 없이 반영.

## 2026-12-10 · gpt · 야크시니 사이버펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 9a6e6a4ecfbae74dbe6ffe19b078bfc789f5afbc, 기록 main 8947435f0dabe2292a8c6f02e58bd2dcfe08153c. 생성본을 재생성·노출 조정·삭제 없이 보존했고, 1·3·6번은 자르지 않고 1024×1024로 축소했다. 계획과 다른 일부 자세·구도·소품은 생성 기록에 남겼다. 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · claude · 서큐버스 사이버펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 5a5a963(webp)과 첫째 b8aef70(기록)의 서큐버스 사이버펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 스핑크스 사이버펑크 r2 등록
- .github/workflows/register-images.yml — 세계컷 2번과 일상컷 1~11·90의 이미지·기록 main 반영 후 도감 자동 등록 요청. 생성 원본 보존, 재생성 없음.

## 2026-12-10 · claude · 서큐버스 스팀펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 5df1d8a(webp)과 첫째 5ebc342(기록)의 서큐버스 스팀펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 텐구 사이버펑크 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 0d767f4a3eaad6682ee30231f7df3911d3829a3e, 기록 main c9b9a1a8e8f8e44dbac64866a45e9de496fc7988. 생성본 재생성·노출 조정·삭제 없이 보존. 2·4·8번만 자르지 않고 1024×1024로 축소했고 일부 구도·의상·시간대·소품 차이는 생성 기록에 남겼다. WebP 13장·참고 해시·일상컷 묶음 검사 통과, 연결된 GitHub 경로로 강제 갱신 없는 main 반영.

## 2026-12-10 · claude · 서큐버스 판타지 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 505f560(webp)과 첫째 8c422a5(기록)의 서큐버스 판타지 2.5 API 세계 그림(우리 2안 4번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 웬디고 사이버펑크 r2 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 선택 1번과 일상컷 1~11·90의 이미지 main 2b787acfe47ec8b71b94332f5050497f6731b0f5, 기록 main b872740c6e282f9a51eb8a52e70c0e46b44bc548를 도감·설명 색인 등록기에 전달. 생성본 재생성·노출 조정 없이 보존했고 6·9번은 자르지 않고 1024×1024로 축소. 구도·동작·의상 차이는 생성 기록에 명시.

## 2026-12-10 · gpt · 서큐버스 사이버펑크 r2 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 498384c5cbd61a2d591a1a66101bc9f6052a0128, 기록 main bd0829a48462ffa03351336a352216a03a34a580. 생성본 재생성·노출 조정·삭제 없이 보존. 2·4·7번은 자르지 않고 1024×1024로 축소했으며 일부 머리·자세·소품 차이는 생성 기록에 남겼다.

## 2026-12-10 · claude · 웬디고 솔라펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 ddc80e0(webp)과 첫째 6f7c4c3(기록)의 웬디고 솔라펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 웬디고 메카 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 f120061(webp)과 첫째 a98faee(기록)의 웬디고 메카 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 웬디고 사이버펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 6ace1ae(webp)과 첫째 87b7827(기록)의 웬디고 사이버펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 웬디고 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 7d7bd5e(webp)과 첫째 0e8fc95(기록)의 웬디고 스팀펑크 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 나가 사이버펑크 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 gpt2 6번과 일상컷 1-11·90의 이미지·기록 main 커밋을 등록기에 전달. WebP 13장 및 생성 기록·일상컷 묶음 검사 통과, 생성 원본 보존.

## 2026-12-10 · claude · 웬디고 판타지 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 19640bc(webp)과 첫째 b7b987f(기록)의 웬디고 판타지 2.5 API 세계 그림(우리 1안 1번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · gpt · 아세나 사이버펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 24e9980a686e29125a2c5ca123bfbfe36d951d99, 기록 main 409529d709b75ccf5065fe941e929b6e0d8f0fdd. 원본을 재생성·노출 조정 없이 보존하고 4·8번만 자르지 않고 정사각형 1024×1024로 축소했다. 3번 자세·8번 여분 신발·11번 별도 늑대 등 생성 차이를 기록에 남겼다.

## 2026-12-10 · claude · 텐구 솔라펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 487c9b4(webp)과 첫째 aa0b32c(기록)의 텐구 솔라펑크 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 텐구 메카 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 d6f155f(webp)과 첫째 0e880d7(기록)의 텐구 메카 2.5 API 세계 그림(GPT 설계 5번)과 일상컷 1-11,90 등록 요청 줄.

## 2026-12-10 · claude · 새 신수 칸에도 얼굴 · 표정 · 손 · 2안 장면 규칙
- tools/bestiary-design.py — `new_cell_errors`: 지금 판 · 2.5 판에 그림 없는 신수 · 세계는 각진 · 긴 얼굴형(FACE_HARD) 없음 · 손 글 두 손 · 2안 역할 · 손 · 장면 · 빛 넷 다 · 그림 없는 신수 기본 표정은 과장 없이(EXAGGERATED) — 오류로(사용자 「신수공방에도 추가 하는 신수가 있으면 조정한 내용 반영 같이 할 수 있게 해줘」)
- tools/look-spread.py — 새 칸 얼굴형 후보에서 soft_square · diamond · long 을 뺀다(검사기와 같은 FACE_HARD)
- tests/design.cjs — 새 신수 다섯 가지(각진 얼굴 · 2안 긴 얼굴 · 한 손 · 2안 장면 없음 · 과장된 표정)가 걸리는지
- AGENTS.md — 1-1 에 새 신수 · 새 칸 규칙 한 줄

## 2026-12-10 · claude · 1안 · 2안 역할 · 두 손 · 2안 장면 · 빛 112칸
사용자 「역할을 다양하게 주는건 gpt 쪽 설계가 좋아보이고, 자세는 고정으로 두고, 손마다 하는 일 추가도 괜찮아보여. 빛이랑 장면을 다르게 주는건 1.2안 다르게」 · 「자세를 고정으로 두라는건 내내 서있는자세에서 손동작만 추가하는거야」.
- data/bestiary-design.json — 고른 그림(2판 · 2.5 API)이 없는 안만: 1안 역할을 일 · 자리로(「옛이야기 속 그대로」 대신), 손 글에 두 손이 하는 일, 2안 역할 · 두 손 · 장면 · 빛(alt.role · held · scene · light, 장면이 바뀐 곳은 alt.aura). 2안만 고른 칸은 지금 글을 alt 로 옮겨 두고 1안 역할 · 손 · 장면 · 빛을 새로. 두 안 모두 고른 8칸은 그대로. 서기 자세 글은 안 건드렸다

## 2026-12-10 · gpt · 훌드라 사이버펑크 r2 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main ae7b8bc00159db84a406dad9e456f3c879e314ea, 기록 main 9dbd00829e0476c1a95417748ab64c0b040e43d7. 생성본을 재생성·노출 조정·삭제 없이 보존했다. 6·7번은 자르지 않고 1024×1024로 축소했고 일부 구도·의상·소품 차이는 생성 기록에 남겼다. 명령줄 push 인증 실패 후 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · claude · 우리 설계 얼굴 · 표정 부드럽게, 2안 장면 칸 길
사용자 「얼굴이 제일 크던데 난. 우리쪽 설계에 각진 얼굴이나 과장된 표정등이 나오던데」 · 「역할을 다양하게」 · 「자세는 고정 … 손동작만 추가」 · 「빛이랑 장면을 다르게 주는건 1.2안 다르게」. GPT 설계가 뽑힌 45장을 우리 두 안과 대 본 뒤.
- data/bestiary-design.json — 각진 얼굴형(soft_square · diamond · long) 67곳을 oval · heart · round · petite · v_line 으로(고른 그림이 있는 안 — 2판 · 2.5 API — 25곳은 그대로, 일상컷이 그 얼굴을 따른다). 신수 표정 17을 다문 입 부드러운 미소로(한쪽 입꼬리 · 한쪽 눈썹 · 깜빡임 없는 눈 · 벌린 입 뺌)
- lib/prompt-bestiary.js — stageOf: 2안은 alt.role · held · scene · light · aura 가 있으면 그것. 서기 자세 글은 그대로
- tools/prompt-pack.cjs — GPT 주문의 우리 두 안 장면 · 역할을 안마다, 대조(oursFill)도 2안 장면 칸으로
- lib/dex.js — 2안 역할 표시, GPT 설계 그림엔 우리 역할을 안 붙인다
- tools/bestiary-design.py — 2안 장면 칸 넷(역할 · 손 · 장면 · 빛)을 함께 · 1안과 다르게, 두 손 알림. 옛 규칙 「고른 2안은 alt.person 을 비운다」 뺌(지금 판 2안 그림은 2안 사람으로 그렸다 — 오류 17 이 거짓이었다)

## 2026-12-10 · gpt · 루살카 사이버펑크 r2 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 3dfa19de99e1831e3fa70401e4169989a8769ce3, 기록 main 26b37437bf4f08b0cf6b69974dd9824fa3ee273c. 생성본 재생성·노출 조정·삭제 없이 보존. 90번은 1254×1254 원본을 자르지 않고 1024×1024로 축소했으며, 계획과 다른 자세·소품·구도는 생성 기록에 남겼다. 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · claude · 텐구 사이버펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 7ecd81f(webp)과 첫째 983861d(기록)의 텐구 사이버펑크 2.5 API 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-10 · gpt · 요정(시) 사이버펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 68f376473c3e9087ab2b540f806098071cd04f38, 기록 main 5396f18205f13943d427c8848054987800f3eff9. 원본을 재생성·노출 조정·삭제 없이 보존했고 4번은 자르지 않고 1024×1024로 축소했다. 일부 생성된 구도·의상·계절·손·소품의 계획과 다른 점은 생성 기록에 남겼다. 명령줄 push 인증 실패 후 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · gpt · 발람 사이버펑크 r2 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 main 87dc44482cd1423bfa61cb0236cc72588f1aa800, 기록 main 516b9b7f2aa8cf9b59b88d188f818c4f1aead03b. 생성본을 재생성·노출 조정·삭제 없이 보존했다. 6·7·8·90번은 자르지 않고 1024×1024로 축소했고, 계획과 다르게 표현된 일부 의상·자세·소품은 생성 기록에 남겼다.

## 2026-12-10 · claude · 텐구 스팀펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 102bfc4(webp)과 첫째 c422193(기록)의 텐구 스팀펑크 2.5 API 세계컷(GPT 설계 5번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-10 · gpt · 아난시 사이버펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 2217d6442b494a6a53c01f1729481fd653737ad3, 기록 main 0f0ef2c659ad22cee66a5bda025e2a5e40854a61. 생성본을 재생성·노출 조정·삭제 없이 보존했다. 1·4·6번은 자르지 않고 1024×1024로 축소했으며, 1·2·5·9번의 계획과 다른 자세·소품은 생성 기록에 남겼다. 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · claude · 텐구 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 fe7027b(webp)과 첫째 13b2aca(기록)의 텐구 판타지 2.5 API 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-10 · gpt · 백호 사이버펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main f77b6958aea65e5e744dedf768e792f25716dd52, 기록 main d9b944609dc7560c57351ce2c0cbb4f6b3b54eb0. 생성본 재생성·노출 조정·삭제 없이 보존. 1·2·90번은 원래 정사각형 구도를 자르지 않고 1024×1024로 축소. 계획과 다른 자세·의상·소품은 생성 기록에 남겼다.

## 2026-12-10 · claude · 스핑크스 솔라펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 c8707f6(webp)과 첫째 ffa0ae4(기록)의 스핑크스 솔라펑크 2.5 API 세계컷(GPT 설계 5번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-10 · gpt · 백호 스팀펑크 r2 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main d26de3683674afbc8e7f399e368134e220ff06e0. 생성본을 재생성·노출 조정·삭제 없이 보존했고 3·7번은 자르지 않고 1024×1024로 축소했다. 계획과 다른 자세·소품은 생성 기록에 남겼다.

## 2026-12-10 · gpt · 아난시 스팀펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 커밋 52ecb8ade526e24144c93a2464ddc95699078ef2. 생성본을 재생성·노출 조정·삭제 없이 보존했다. 3·4·9·90번은 구도를 자르지 않고 1024×1024로 축소했고, 자유 설계 10번은 생성된 가로 구도를 보존했다. 계획과 다른 일부 의상·자세·소품은 생성 기록에 남겼다. 명령줄 push 인증 실패 후 연결된 GitHub 경로로 일반 fast-forward 반영했다.

## 2026-12-10 · gpt · 발람 스팀펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 40b55f6dd259bef7139789fb11c641f153d7b127. 원본 재생성·노출 조정·기존 작업 삭제 없이 보존. 1·4·7·90번은 같은 화면비로 1024×1024 축소했으며 생성된 자세·의상·소품 차이를 기록했다.

## 2026-12-10 · gpt · 요정(시) 스팀펑크 r2 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 main 커밋 5406833ffb9779ebf55796a8db5f6a84d99fffa2. 생성본을 재생성·노출 조정·삭제 없이 보존했고 1·6·8번은 구도 변경 없이 1024×1024로 축소했다. 생성된 자세·소품 차이는 기록에 남겼다.


## 2026-12-10 · gpt · 루살카 스팀펑크 r2 세계컷 3번과 일상컷 12장 등록 확인
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90 도감·색인 등록 확인. 자동 등록 1446d1c에서 세계컷 1장과 일상컷 12장·설명 색인을 확인했다. 이미지 main 커밋 fce86b4f9839bb2501106fdf1758776273e105dd. 생성 원본 보존, 재생성·노출 조정·기존 작업 삭제 없음. 1·8·9번은 자르지 않고 1024×1024로 정규화했다. 계획과 다른 의상·자세·소품은 생성 기록에 남겼다.

## 2026-12-10 · gpt · 야크시니 스팀펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·색인 등록 요청. 이미지 main 커밋 0e9c009b4bc827384b3c5639a29a7cefad57e1ac. 생성본을 재생성·노출 조정·삭제 없이 보존했고 1·9·90번은 구도 변경 없이 1024×1024로 정규화했다. 의상·동작 차이는 생성 기록에 보존했다.

## 2026-12-10 · gpt · 스핑크스 스팀펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·색인 등록 요청. 이미지 커밋 4018a3ff637b950861476cbb26f3797018b0f8a8. 생성본을 재생성·노출 조정 없이 보존했다. 4·8·90번은 1024×1024로 정규화했으며 의상·자세·배경 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 스핑크스 메카 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 둘째 그림 저장소 6927213(webp)과 첫째 0afdb05(기록)의 스핑크스 메카 2.5 API 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 그림 저장소 둘 — 새 그림은 bestiary-atelier-img-2
사용자 「신수공방 이미지 저장소 2번으로 바꿔줘.」 — 첫 저장소 img/ 가 약 830 MB(Pages 1 GB 한도)라 닫고 새 webp 는 둘째 저장소로. 기록(records/)은 첫 저장소 한 곳 그대로. 도시 공방 꼴(BASES · where).
- lib/img.js · lib/dex.js — BASES 둘, img.json where(1 = 둘째)로 주소를 고른다
- tools/register-images.py — --img2(둘째) 같이 읽고 where 를 적는다. 두 저장소 같은 이름 · 닫힌 첫째에 새 이름이면 멈춘다. 둘째를 못 받았는데 where 에 둘째 그림이 있으면 쓰지 않는다
- .github/workflows/register-images.yml — 둘째 저장소 받기(못 받으면 첫째만)
- tools/prompt-pack.cjs · tools/api-draw.cjs — stage · stage-casual 이 webp 는 둘째, 기록은 첫째에. 참고 그림은 둘째 → 첫째 차례로 찾는다
- tools/casual-plan.cjs — 참고 그림 sha 를 둘째에서도 찾는다(BESTIARY_IMG_REPO2)
- tests/prompt-pack.cjs — 둘째에 webp · where · 같은 이름 · 닫힌 저장소 · 둘째 없음 검사
- AGENTS.md · IMAGE_RULES.md · docs/GPT_WORLD.md — 두 저장소 받기 · 커밋 둘 · 참고 그림 자리

## 2026-12-09 · claude · 스핑크스 사이버펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 3f73101 의 스핑크스 사이버펑크 2.5 API 세계컷(GPT 설계 6번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 스핑크스 스팀펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 4b424da 의 스핑크스 스팀펑크 2.5 API 세계컷(GPT 설계 6번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 스핑크스 판타지 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 9726efb 의 스핑크스 판타지 세계컷(우리 1안 1번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 피닉스 솔라펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 a8624dc 의 피닉스 솔라펑크 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 피닉스 메카 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 e2b8776 의 피닉스 메카 세계컷(GPT 설계 6번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 피닉스 사이버펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 a12a9f2 의 피닉스 사이버펑크 세계컷(우리 1안 1번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 피닉스 스팀펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 03df8a0 의 피닉스 스팀펑크 세계컷(6번, gpt2)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 훌드라 스팀펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·색인 등록 요청. 이미지 main ab99738b6e0032173e2988b985a4545b12cb390a. 생성본을 재생성·노출 조정·삭제 없이 보존. 2·4·8·90번은 구도 변경 없이 1024×1024로 정규화했고 의상·자세·장면 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 피닉스 판타지 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 1edf084 의 phoenix fantasy bestiary_api25 세계컷(우리 2안 4번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 아세나 스팀펑크 r2 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 커밋 b7d03658532708e16e1965166e3941057ab49411의 GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 생성본 13장과 기록을 확인하고 일상컷 묶음 검사를 통과했다. 기존 생성본을 재생성·노출 조정·삭제 없이 보존한다.


## 2026-12-09 · claude · 청룡 솔라펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 849f538 의 qinglong solarpunk bestiary_api25 세계컷(GPT 설계 6번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 나가 스팀펑크 r2 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90의 자동 도감·색인 등록을 요청했다. 이미지 main 커밋 1f740b9f4aefd201ced521ff8fccf241200a9eb5. 생성본 재생성·노출 조정·기존 이미지 삭제 없이 보존했다. 정사각형 1·3·6·90번은 1024×1024로 정규화했고 계획과 다른 자세·구도는 생성 기록에 남겼다.

## 2026-12-09 · claude · 청룡 메카 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 c97b248 의 qinglong mecha bestiary_api25 세계컷(우리 2안 4번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 청룡 사이버펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 517b236 의 qinglong cyberpunk bestiary_api25 세계컷(우리 1안 1번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 청룡 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 ef59000 의 qinglong steampunk bestiary_api25 세계컷(우리 1안 1번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 진 스팀펑크 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main d018c2e727e927a93ef49c4201267271c0b85716의 우리 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 선택한 세계컷은 생성 당시 설계와 프롬프트를 보존. 11번은 여분 팔만 국소 수정하고 원본 보존. 6·8·90번은 1024×1024로 동일 비율 정규화. 계획과 다른 일부 자세·소품은 생성 기록에 적음.

## 2026-12-09 · claude · 일상컷 계획기 겹침 고치기 — 숫자 든 화풍 기록 세기 · 다른 세계 컷 늘 읽기 · 안 그린 다른 신수 계획 세기
- tools/casual-plan.cjs — 쓴 횟수(sceneUsage)가 파일 이름 [a-z_] 만 받아 bestiary_cine_gloss_r2 · bestiary_api25 기록을 하나도 안 셌다 → [a-z0-9_]. 다른 세계 컷은 --records 를 줘도 그림 저장소 · --out 계획 폴더에서 같이 읽는다(otherWorldCuts — 구미호 판타지 r2 가 전승 r2 의 턱 괴기 · 기대 눕기를 다시 골랐다). 아직 안 그린 다른 신수 계획(pack/ · --out 두 칸 위, --pending)을 쓴 횟수에 더한다(pendingPlans — 몰아 짠 2.5 판 걸어가는 뒷모습 17명 · 보석 바디체인 16명). 그림 저장소가 없으면 멈춘다(전엔 빈 기록으로 짰다). plan.json 에 read(다른 세계 컷 · 센 기록 · 안 그린 계획 수)
- docs/GPT_WORLD.md — 계획 전 그림 저장소 pull · 첫 계획엔 --records 를 안 준다 · plan.json read 를 본다
- IMAGE_RULES.md — 계획기가 읽는 것(쓴 횟수 · 다른 세계 컷 · 안 그린 계획 · --pending) 한 단락

## 2026-12-09 · claude · 청룡 판타지 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 6c728e5 의 qinglong fantasy bestiary_api25 세계컷(우리 1안 2번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 서큐버스 스팀펑크 r2 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 4번과 일상컷 1~11·90의 자동 도감·색인 등록을 요청했다. 이미지 커밋 ba8a2f096c8f60a84f4db217e98d81e24d5b1398. 일상 3번의 추가 팔만 수정하고 원본을 보존했다. 1·2·9·90번은 내용 변경 없이 1024×1024로 크기를 맞췄다. 노출을 이유로 생성본을 재생성하지 않았다.

## 2026-12-09 · claude · 세이렌 솔라펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 8b38c36 의 siren solarpunk bestiary_api25 세계컷(GPT 설계 5번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 피닉스 스팀펑크 r2 세계컷 1번과 일상컷 12장 등록
- .github/workflows/register-images.yml — 우리 1안 세계컷 1번과 일상컷 1~11·90 도감·설명 색인 자동 등록 실행. 이미지 main 커밋 9761211f795f21b54b6345ccdacdfcda38540bbe. 기존 생성본 26개 파일 해시 확인 후 Actions에서 일반 push 완료. 도감 자동 등록 9455c46에서 세계컷 1장·일상컷 12장 반영과 설명 색인 갱신 확인. 재생성·노출 조정·기존 이미지 삭제 없음. 정사각형 6·8·9번은 화면비를 유지해 1024×1024로 정규화했고 의상·자세·구도 차이는 생성 기록에 보존.

## 2026-12-09 · claude · 운동 사건 「초크 구름」 둘로 — 헬스 · 체조
- data/casual-tree-v2.json — sp_lift_chalk 의 옷 조건이 act_lift · act_gymn 둘 다(공용 모듈은 옷 하나가 다 가져야 연다)라 아무 데서도 안 열렸다 → act_lift · 헬스장만, 체조 쪽은 새 줄 sp_gym_chalk(act_gymn · 체조장)

## 2026-12-09 · claude · 일상컷 운동복 · 운동 장소 · 운동 동작 · 운동 중 상황 · 양머리 · 귀여운 포즈(도시 공방과 같이)
- data/casual-tree.json — 도시 공방 표 그대로(운동복 11 · 운동 장소 6)
- data/casual-tree-v2.json — 장소 특징 7 · 운동 자세 12 · 손 2 · 운동 추천 14 · 운동 중 상황 18 · 귀여운 추천 10(입술 내밀기 눈 뜨고 · 감고 · 볼 콕 · 한 손 하트 · 양손 하트 · 머리 위 하트 · 꽃받침 · 고양이 손) · 표정 pout · pout_kiss · 머리 연출 양머리(찜질방 · 사우나) · outfit_features.venue
- lib/casual-text.js — 머리 연출 sheep_towel · 표정 pout · pout_kiss 글
- tools/casual-index.cjs — 표정 한글 pout · pout_kiss
- tools/casual-plan.cjs — 운동 컷(세계 묶음마다 SPORT_RATE 0.5 로 보통 칸 하나 — 운동 자세가 열리는 곳 · 운동복 먼저, 운동 장비 옷은 그 운동 자세가 열리는 곳에서만, 운동 컷엔 운동 중 상황 먼저) · 입술 내밀기 표정은 그 추천에서만

## 2026-12-09 · gpt · 웬디고 스팀펑크 r2 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 커밋 c58ab93cfffb11d0a6c94b933ca91df6b3169b88 의 세계컷과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 재생성·노출 조정 없이 보존했고 정사각형 7·9·90번은 1024×1024로 정규화했다. 일부 자세·의상·구도 차이는 생성 기록에 남겼다.


## 2026-12-09 · claude · 세이렌 메카 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 f3cfa52 의 siren mecha bestiary_api25 세계컷(우리 1안 2번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 텐구 스팀펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 커밋 48d2b273d7494528f5959fcf8c08bb8f877871c7. 10번의 추가 팔만 수정하고 최초 원본은 보존했다. 노출 조정·노출검열 재생성 없이 진행. 7·9번은 잘라내지 않고 1024×1024로 축소했으며 자세·장면 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 세이렌 사이버펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 db4b042 의 siren cyberpunk bestiary_api25 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 청룡 스팀펑크 r2 선택 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·설명 색인 등록 요청. 이미지 커밋 f025d62dc8b71b4ad5ce8f2cd7f3d36a93b78972. 차단·재생성·노출 조정 없이 보존. 정사각형 2·4·7·9는 1024×1024로 정규화하고 구도·자세·의상 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 세이렌 스팀펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 63e38fc 의 siren steampunk bestiary_api25 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · claude · 즐겨찾기 removeMany · restore — 공방 모음의 골라서 빼기

- lib/favorites.js — 화풍공방 shared 원본에서 맞춤(sync.cjs). 여러 칸을 한 번에 빼고(한 번 읽고 한 번 쓴다 · 사건 한 번) 되돌리는 removeMany · restore 를 더했다. 허브 favorites.html 「골라서 빼기」 가 쓴다 — 공방 도감 동작은 그대로
## 2026-12-09 · gpt · 세이렌 스팀펑크 r2 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷 6번과 일상컷 1~11·90 자동 도감·색인 등록 요청. 이미지 커밋 14346fd23316fd4013f97a0a31608b5cac7796f9. 재생성·노출 조정 없이 생성본 보존. 정사각형 3·4·8·90번은 1024×1024로 정규화했으며 일부 의상·자세·배경 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 세이렌 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 9bd150f 의 siren fantasy bestiary_api25 세계컷(우리 2안 3번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 메두사 스팀펑크 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 도감·설명 색인 자동 등록 요청. 이미지 커밋 3484f6a43db423ecd4878ba8820f1437bd1fb63e. 생성본 모두 보존했고 재생성·노출 조정 없이 등록했다. 정사각형 2·6·9·90번은 1024×1024로 맞췄고 자세·구도·장식 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 메두사 솔라펑크 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 f3acb3b 의 medusa solarpunk bestiary_api25 세계컷(GPT 설계 6번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 유니콘 스팀펑크 r2 선택 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90의 자동 도감·색인 등록 요청. 이미지 커밋 d95256f03fd7b8033b08c56c248f5796c3a04efe. 차단·재생성·노출 조정 없이 생성본 보존. 정사각형 4·7·8·90번은 1024×1024로 정규화하고 일부 구도·의상·소품 차이는 기록에 남겼다.

## 2026-12-09 · claude · 메두사 메카 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소 93926d8 의 medusa mecha bestiary_api25 세계컷(우리 1안 2번)과 일상컷 1-11·90 등록 요청 줄.

## 2026-12-09 · gpt · 구미호 스팀펑크 r2 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 1번(ours1)과 일상컷 1~11·90 자동 도감·색인 등록 요청. 이미지 커밋 3826fe8bdff3ba8c79c8965848148e9b6173611c. 차단·재생성·노출 조정 없이 생성본 보존. 정사각형 3·4·7·8·90은 1024×1024로 정규화. 의상·구도 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 메두사 사이버펑크 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 325ee75 의 GPT 1안 세계컷(수족관 라운지, 흑발 올림머리 치파오 · 진홍 빛 방패)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 원펀맨 후부키, 10 아침 출근길 지하철 꽃 자판기, 11 새벽 네온 공원 꽃놀이 뒤 우주 생도 역할극(어깨끈 흘러내림).

## 2026-12-09 · claude · 메두사 스팀펑크 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 e5f29ac 의 우리 2안 세계컷(놋쇠 광학 공방, 흑발 울프컷 버슬 드레스)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 월드 오브 워크래프트 칼리아 메네실, 10 자정 넘은 마부 찻집 노점, 11 새벽 첫눈 장터 운하 스케이트 퍼레이드 역할극(장난감 병정 고수, 미끄러져 재킷 흘러내림).

## 2026-12-09 · claude · 메두사 판타지 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 d9a29d9 의 GPT 2안 세계컷(얼어붙은 피오르, 은백 땋은 머리 발키리 · 강철 거울 방패)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 스파이 패밀리 요르, 10 아침 출근길 북쪽 항구 나루터(따뜻한 사과주), 11 한낮 절벽 오두막 란제리풍(코르셋 끈 끊어짐).

## 2026-12-09 · gpt · 구미호 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 4번과 일상컷 1~11·90 자동 도감·색인 등록. 이미지 커밋 3450a942af51810f5683f052d704ff8d04ecd86f. 차단·재생성·노출 조정 없이 생성본 보존. 정사각형 3·6·7·90번은 1024×1024로 정규화. 일부 자세·프레이밍·의상·소품 차이는 생성 기록에 남겼다.

## 2026-12-09 · gpt · 유니콘 판타지 r2 선택 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 2번(ours1)과 일상컷 1~11·90 자동 도감 등록 및 설명 색인 갱신 요청. 이미지 커밋 2337565b8edb46076557300db4cad058c37c0e8f.

## 2026-12-09 · gpt · 메두사 판타지 r2 선택 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 1번(ours1)과 일상컷 1~11·90 자동 도감 등록 및 설명 색인 갱신 요청. 이미지 커밋 17ee758e5d71fa90e46298b385a195697677b521.

## 2026-12-09 · gpt · 세이렌 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 1안 세계컷 2번과 일상컷 1~11·90 자동 도감·색인 등록. 이미지 커밋 524e07e355d6d3870a090ca3c0bd3b2dedaad183. 차단·재생성·노출 조정 없이 생성본 보존. 정사각형 3·4·8번은 1024×1024로 정규화. 일부 자세·프레이밍·의상·소품 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 유니콘 솔라펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 2c3441b 의 우리 1안 세계컷(녹색 도시, 진주 금발 긴 포니테일 랩 드레스)과 일상컷 1~11·90 자동 등록 요청. 8번 한 번 막혀 다시 뽑음. 5 코스프레 스트리트 파이터 2 블랑카, 10 자정 넘은 운하 공원 밤 꽃놀이(빛나는 꽃잎 쏟아짐), 11 새벽 발코니 온실 란제리풍(역광 실루엣).

## 2026-12-09 · gpt · 청룡 판타지 r2 선택 1번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 1장·일상컷 1~11·90의 도감 자동 등록 실행 요청. 기존 이미지와 기록은 보존.

## 2026-12-09 · claude · 유니콘 메카 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 8bb0db2 의 우리 2안 세계컷(정비 격납고, 연분홍 긴 머리 아이돌 유닛)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 나루토 쿠시나, 10 아침 출근길 콜로니 환승 홀 커피 키오스크, 11 해 질 녘 돔 석호 여름밤 노점 축제 수영복(등불 드론 바람).

## 2026-12-09 · gpt · 피닉스 판타지 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷 5번과 일상컷 1~11·90 자동 도감·색인 등록. 이미지 커밋 145a728480cc1e3227782a7d84620a0b288b2e42. 차단·재생성·노출 조정 없이 생성본 보존. 정사각형 2·9는 같은 화면비로 1024×1024 정규화. 일부 자세·소품·의상 차이는 생성 기록에 남김.


## 2026-12-09 · claude · 유니콘 사이버펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 1e5c6b7 의 우리 1안 세계컷(네온 거리, 백금 히메컷 테크 랩코트)과 일상컷 1~11·90 자동 등록 요청. 1번 한 번 막혀 다시 뽑음. 5 코스프레 랑그릿사 2 레온, 10 아침 출근길 유리 다리(호버보드 배터리 방전), 11 새벽 빈 레이스 그리드 레이스퀸(청소 드론 바람).

## 2026-12-09 · gpt · 스핑크스 판타지 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 3번과 일상컷 1~11·90을 자동 도감·색인에 등록한다. 차단·재시도·노출 조정 없이 생성본 보존. 정사각형 4·9번은 1024×1024로 정규화. 일부 자세·프레이밍·의상 차이는 생성 기록에 남겼다.

## 2026-12-09 · claude · 유니콘 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 04cec17 의 우리 1안 세계컷(비행선 부두 마구간, 크림 금발 땋은 머리 장교 제복)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 죠죠 디오, 10 아침 출근길 교차로 순찰(기계말 증기 터짐), 11 자정 넘은 비행선 객실 란제리풍(가운 흘러내림).

## 2026-12-09 · gpt · 텐구 판타지 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷 4번과 일상컷 1~11·90 자동 도감·색인 등록. 이미지 커밋 92375c4e6b878e643b65c67b31ebe7e3e7796127. 차단·재생성·노출 조정 없이 원본 보존. 정사각형 4·7·90은 같은 화면비로 1024×1024 정규화. 일부 자세·소품·의상 차이는 생성 기록에 남김.

## 2026-12-09 · claude · 유니콘 판타지 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 05b4204 의 우리 1안 세계컷(흰 대리석 성채, 은백 올림머리 무녀)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 오버워치 정커퀸, 10 자정 넘은 왕실 마구간(놀란 페가수스 망아지 붙잡기), 11 해 질 녘 폭포 온천 수영복(어깨끈 흘러내림).

## 2026-12-09 · gpt · 웬디고 판타지 2번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택 세계컷과 일상컷 1~11·90을 자동 도감·일상컷 색인에 등록한다. 이미지 커밋 2c9bc61e62163e085857d73d7e00acc0ef6a6f49. 5번은 추가 팔 오류만 수정하고 원본을 보존했다.

## 2026-12-09 · gpt · 서큐버스 판타지 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main d3637f302701137462bf4e16dcf34b19a24717d8의 우리 1안 세계컷 2번과 일상컷 1~11·90 도감·썸네일 자동 등록 요청. 8번은 원래 계획 차단 후 한 번 계획 변경하여 적게 단계에서 생성. 생성본 보존, 정사각형 2·4·8·90은 1024×1024로 정규화. 일부 의상·자세·소품 차이는 생성 기록에 남김.

## 2026-12-09 · claude · 구미호 솔라펑크 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 c0af29b 의 우리 2안 세계컷(녹색 도시 정원, 재빛 금발 픽시컷 점프슈트)과 일상컷 1~11·90 자동 등록 요청. 3번 한 번 막혀 다시 뽑음. 5 코스프레 진격의 거인 리바이, 10 한낮 추수날 옥상 과수원(드론이 사과를 쏟음), 11 자정 넘은 트램 승강장 역할극(졸린 승무원 차림).

## 2026-12-09 · claude · 가슴 재단 메카 줄 다듬기 — 가슴 창은 창 자리만 바꾼다

- 왜 — 사용자 「응 메카 줄 다듬어줘」. 「…no cleavage line framed by the chest plates」 · 「open by design only at the top cut short…」 처럼 어색하게 이어졌다.
- lib/look-bestiary.js — CHEST 에 window(명사구: 언더붑 「an underbust opening, the lower curve of her bust showing below the plate edge, no cleavage line」 · 사이드붑 「side openings from the underarm, the side curve of her bust showing, no cleavage line」). chestCut 이 「… window with (natural) cleavage (framed by the chest plates)」 를 만나면 창 자리만 window 글로 바꿔 앞 「open by design at」 · 뒤 「, and at …」 를 살린다. 그 밖엔 꼬리 「framed by …」 · 「and …」 를 쉼표로 잇는다.
- tests/prompt-bestiary.cjs — 바꾼 줄에 en 이나 window 글.

## 2026-12-09 · claude · 구미호 메카 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 3c99726 의 GPT 1안 세계컷(궤도 정거장 발진 갑판, 꿀빛 금발 양갈래 기사 프레임 · 여우구슬 창)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 스트리트 파이터 2 류, 10 해 질 녘 식민 돔 호숫가 잉어 먹이, 11 해 질 녘 석호 바비큐 불꽃(사롱 흘러내림).

## 2026-12-09 · gpt · 진 판타지 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 406bc4304c17580a65514a2295d5f5933670ee73의 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 차단·재생성·노출 조정 없이 원본 보존. 정사각형 2·7·90번은 같은 화면비로 1024×1024 정규화. 일부 사건 우선 자세·코스프레 의상·군중 표현 차이는 생성 기록에 남김.

## 2026-12-09 · claude · 세계컷 가슴 재단 — 언더붑 · 사이드붑

- 왜 — 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 범위 「모든 공방」. 세계컷 노출이 모두 깊은 목선 + 가슴골 한 가지였다.
- lib/look-bestiary.js — `CHEST`(cleavage · underboob · sideboob) · `chestCut`(노출 글에서 「(natural) cleavage」 가 든 첫 마디를 바꾸고 꼬리는 살림).
- lib/prompt-bestiary.js — Exposure 줄이 안의 `chest` 를 거친다, 낱말 표에 없는 chest 는 빈 칸으로 잡는다.
- data/bestiary-design.json — `look.chest` · `alt.chest` 224 안(언더붑 45 · 사이드붑 44 · 가슴골 135, 아난시 전승 2안은 낱말 한도 1050 을 넘어 가슴골). 고른 그림이 있는 16 안은 비워 둠.
- tools/look-spread.py — `--chest`(빈 안만, 세계마다 다섯에 하나씩 · 1안 · 2안 같은 재단 아니게 · 바꿀 cleavage 가 없는 노출은 가슴골).
- tools/bestiary-design.py — chest 값 · 바꿀 cleavage 있음 · 1안 · 2안 같은 재단 검사. (전부터 걸려 있던 2안 사람 오류 9 개는 그대로.)
- tools/prompt-pack.cjs — GPT 설계 틀은 가슴 재단을 빼고 만들고, 주문 · 검사가 실루엣 노출 글 그대로 또는 언더붑 · 사이드붑으로 바꾼 글을 받는다.
- tests/prompt-bestiary.cjs — 노출 줄이 가슴 재단을 거친 글인지, 바꾼 줄에 가슴골이 안 남았는지.
- AGENTS.md — 1-1 에 가슴 재단 한 줄.


## 2026-12-09 · claude · 일상컷 옷에 언더붑 · 사이드붑 아홉 벌

- 왜 — 사용자 「세계컷, 일상컷 공통 의상중에 언더붑이나 사이드붑의상도 있음 좋겠는데」 → 범위 「모든 공방」. 신수 · 도시 · 삼국 · 원소 · 포켓몬 다섯 공방에 같은 옷을 넣었다.
- data/casual-tree.json — 수영복 언더붑 컷 비키니(cutout) · 사이드붑 트라이앵글 비키니(bikini), 클럽 · 파티 언더붑 컷아웃 크롭 + 새틴 미니 · 사이드 오픈 홀터 미니, 화보 쿠튀르 사이드 오픈 칼럼 가운 · 언더붑 조형 뷔스티에 + 롱스커트, 스트리트 언더붑 크롭 티 + 카고, 운동복 사이드 트임 머슬 탱크, 홈웨어 깊은 암홀 박스 탱크. 모두 start_median(쓴 옷 가운데 값에서 시작 — 한꺼번에 쏠리지 않게).
- data/casual-tree-v2.json — outfit_features: 두 비키니는 cleavage(가슴 사이 소품 동작) 빼기, 홀터 미니는 strap 더하기.

## 2026-12-09 · claude · 구미호 사이버펑크 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 19354fc 의 우리 2안 세계컷(네온 골목, 흑발 울프컷 레이서 슈트)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 프리렌 위벨, 10 아침 출근길 옥상 딸기 농장, 11 한낮 드론 배송대(드론이 망사 숄을 채감).

## 2026-12-09 · gpt · 야크시니 판타지 4번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택 세계컷과 일상컷 12장의 도감·썸네일 자동 등록을 실행한다. 이미지 커밋 b48efb7bb900d95df610ae81d011ef62361b6eb4.

## 2026-12-09 · claude · 구미호 스팀펑크 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 커밋 15369b0 의 우리 1안 세계컷(기관차 정비창, 구리빛 단발 크리놀린)과 일상컷 1~11·90 자동 등록 요청. 5 코스프레 오버워치 자리야, 10 해 질 녘 추수 달 축제 풍등, 11 한낮 자동인형 극장 무대 역할극(리본 풀림).

## 2026-12-09 · gpt · 나가 판타지 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 36bf3ea96bae57b60ae7a5c9cbe1d6a7d51700d7의 GPT 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 재생성·재시도·노출 하향 없이 원본 보존. 정사각형 1·2·8번은 같은 화면비로 1024×1024 정규화. 일부 사건 우선 자세·구도·소품과 5번 코스프레 재단 차이는 생성 기록에 남김.

## 2026-12-09 · gpt · 훌드라 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 9d188468391916fe0308829ed2b4556044b8714e의 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 5번은 첫 차단 후 같은 지시문 재시도에서 성공, 노출 하향 없음. 원본 보존, 정사각형 4·7·8·90은 1024×1024 정규화. 일부 자세·구도·장신구 차이는 생성 기록에 남김.

## 2026-12-09 · claude · 구미호 판타지 세계컷 2번과 일상컷 12장 등록 요청
- 세계 그림: 우리 1안 둘째 장(시트 2번) — 성채 마당, 꿀빛 금발 전투 마법사.
- GPT 설계 두 안(은발 무녀 · 흑발 마녀 드레스)은 고르지 않았다.
- 일상컷 1–11 · 90 올림(5 코스프레 Re:Zero 렘, 10 새벽 운하 다리 등불지기 · 여우불 사건, 11 아침 나루터 수영복 · 바람). 그림 커밋 30b24c9.
## 2026-12-09 · gpt · 아세나 판타지 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main fac6ceeedb08da40463e645326ce741f65633b42의 우리 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 차단·재생성·노출 조정 없이 생성본 보존, 4·90번은 정사각형 규격 정규화. 일부 자세·소품·코스프레 표현 차이는 각 생성 기록에 보존.

## 2026-12-09 · gpt · 루살카 판타지 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 29f655d4706ea0981c12d508aa37654811d33bdc의 GPT 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 원본 보존, 재생성·노출 하향 없음. 3번 현대식 소품·5번 칼집 소품과 일부 자세·구도·조명 차이는 생성 기록에 남김. 정사각형 4·7·90번은 동일 화면비로 1024×1024 정규화.

## 2026-12-09 · gpt · 요정(시) 판타지 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 그림 저장소의 r2 우리 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 생성물 보존, 재시도·노출 하향 없음. 정사각형 업로드 크기 정규화 및 4번 숫자 표식·일부 자세 차이는 생성 기록에 남김.

## 2026-12-09 · gpt · 발람 판타지 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main f83d2567692078fa928e8d008bbaac14ae83c9e9의 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 재생성·노출 하향 없이 원본 보존. 5번 코스프레 권총 소품·7번 날개 장식과 일부 자세·구도 차이는 생성 기록에 남김. 정사각형 1·3·8번은 같은 화면비로 1024×1024 정규화.

## 2026-12-09 · claude · 아난시 전승 2.5 API(bestiary_api25) — 새 설계로 세계컷 · 일상컷 13장 바꿔 올림

- 왜 — 사용자 「아난시 전승 설계가 바뀌어서 다시 만들어줘」 → 「1」. 옛 13장(같은 이름)을 그림 저장소에서 지우고 새 1안 1번과 일상컷 12장을 올렸다
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(자정 넘은 빨래방 — 거미 다리가 빨래를 개고 책 읽음) · 11(벚꽃 축제 끝 새벽 강변 — 은실로 꽃잎 모으다 돌풍)

## 2026-12-09 · claude · 아난시 전승 한국인 얼굴 줄을 피부 줄로 옮겨 2안 · GPT 설계에도
- data/bestiary-design.json — 사용자 「2안이랑 gpt도 같은 줄 넣어줘」. GPT 주문 틀은 mark 를 빼고 skin 만 남기므로, 1안 mark 에 넣었던 한국인 얼굴 말을 lore.person.skin 앞(「soft, fine Korean features and sun-kissed golden-tan skin with a warm glow」)으로 옮겼다 — 2안(skin 물려받음) · GPT 틀에 같이 들어간다. 1안 mark 는 원래대로

## 2026-12-09 · claude · 아난시 전승 1안 얼굴에 「한국인 얼굴」 한 줄
- data/bestiary-design.json — 사용자 「1안은 바뀐띠가 안나네」. 얼굴을 태닝한 한국인으로 바꾼 뒤에도 전승 1안(아샨티 장터 · 켄테)은 서아프리카 얼굴로 끌려서, lore.person.mark 를 「a soft Korean face with smooth, fine features, gently lifted cheekbones and long dark lashes」로. 2.5 API 로 두 장 다시 뽑아 보니 한국인 쪽으로 옮겨 감

## 2026-12-09 · claude · 아난시 전승 r2 일상컷 5 · 7 다시 그림

- 왜 — 사용자 「응 5번 다시 그려줘」 → 「5번 + 다른 한 칸도 다시」. 옛 5번은 베 짜기 시합 사건에 묻혀 코스프레가 안 보였다. 계획을 `--slots 5,7 --seed 4242` 로 다시 짜 5번은 사건 없는 코스프레(스타크래프트 데하카 · 아이돌 무대 컷 · 흙벽 집 부엌), 7번은 인물 사건(아샨티 장터 · 켄테 드레스 · 꺼낸 이야기에 사람들이 몰려든다)을 맡았다. 옛 5 · 7 그림과 기록을 지우고 새것을 올렸다(2.6 API, 막힘 없음). 그림 커밋 8427a56.
- .github/workflows/register-images.yml — 등록 요청 한 줄.

## 2026-12-09 · claude · 아난시 전승 r2 — 새 설계(태닝한 한국인) 세계컷 1안 2번과 일상컷 12장으로 교체

- 왜 — 사용자 「2번으로 일상컷 작업해서 기존 2.6전승 이미지 교체해줘」. 그림 저장소에서 옛 r2 전승 그림 13장 · 기록 13개를 지우고 새 세계컷(우리 1안 2번) · 일상컷 1~11 · 90 을 올렸다(2.6 API). 일상컷 5번(마키마 코스프레 · 삼각 브라렛)은 과감에서 두 번 막혀 보통으로 낮췄다. 자유 칸 10(옥상 이야기 바 · 녹슨 주황 새틴 홀터) · 11(분수 광장 아이스크림 수레 역할극 · 땀 · 느슨해진 홀터 끈)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄

## 2026-12-09 · claude · 아난시 얼굴을 태닝한 한국인으로
- data/bestiary-design.json — 사용자 「태닝한 예쁜 한국인 느낌으로 바꿔서 만들어줘」(캐러멜 피부는 배경 · 의상에 끌려 여전히 진하게 나왔다). people Korean, 여섯 세계 피부를 황금빛 태닝 · 꿀빛 태닝으로, 머리 결을 웨이브 컬 → 윤기 있는 느슨한 웨이브, hair_note · hair_care 의 coils 를 strands 로. 얼굴 다섯 칸 · 배경 · 의상은 그대로

## 2026-12-09 · claude · 백호 전승 2.5 API(bestiary_api25) — 세계컷 GPT 1과 일상컷 12장

- 왜 — 사용자 「백호 전승 작업해줘」 → 「5」(일상컷은 묻지 않고 바로). 5번(GPT 설계 1 — 눈 덮인 겨울 사냥 능선 · 우는살)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(아침 출근길 교통경찰 — 손을 들자 서풍이 버스를 세우고 은행잎이 휘몰아침) · 11(초저녁 서킷 그리드 걸 — 엔진 바람에 우산 · 치마가 날림)

## 2026-12-09 · gpt · 백호 판타지 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main dd69db68cecfff06a764aba3f90de86c3dd793a7의 GPT 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 원본 보존, 재생성·노출 하향 없음. 일부 자세·의상·소품 차이와 정사각형 업로드 크기 정규화는 생성 기록에 남김.

## 2026-12-09 · claude · 아난시 얼굴 계통을 흑인에서 밝은 캐러멜 피부로
- data/bestiary-design.json — 사용자 「아프리카쪽 흑인은 내 눈에는 예쁘게 안보이네」 → 「밝은 캐러멜 피부(혼혈 느낌)」. people(West African)을 빼 화풍 얼굴 줄을 「A refined adult woman's face」로, 여섯 세계 피부를 deep brown → 캐러멜 · 꿀 캐러멜 · 황금 캐러멜로. 전승 배경 · 의상 · 얼굴 다섯 칸 · 머리는 그대로. 이미 올린 전승 그림(r2 2안 · api25 1안과 일상컷)은 옛 피부 그대로 둔다(사용자 「하긴 했는데 마음에는 안들어」)

## 2026-12-09 · claude · 아난시 전승 2.5 API(bestiary_api25) — 세계컷 1안 2번과 일상컷 12장

- 왜 — 사용자 「아난시 전승 작업해줘」 → 「2」(일상컷은 묻지 않고 바로). 2번(우리 1안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(수확제 아침 아크라 출근길 — 엉킨 깃발이 거미줄 현수막으로 짜임) · 11(한낮 공원 거리 마술 — 새장 속 은실 거미줄, 돌풍에 연미복이 열림)

## 2026-12-09 · claude · 발람 전승 2.5 API(bestiary_api25) — 세계컷 GPT 2와 일상컷 12장

- 왜 — 사용자 「발람 전승 작업해줘」 → 「6」(일상컷은 묻지 않고 바로). 6번(GPT 설계 2 — 정글 폭포 웅덩이 · 카카오 열매)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(한낮 유카탄 옥상 담장 낮잠 — 날아온 모자를 한 손으로 잡음) · 11(새벽 유적지 가이드 — 문 열자 소나기, 탐험가 역할 의상)

## 2026-12-09 · claude · 요정(시) 전승 2.5 API(bestiary_api25) — 세계컷 2안 1번과 일상컷 12장

- 왜 — 사용자 「요정(시) 전승 작업해줘」 → 「3」(일상컷은 묻지 않고 바로). 3번(우리 2안 첫째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(자정 넘은 더블린 펍 — 손님의 헛맹세가 금실로 손목에 묶임) · 11(아침 출근길 승강장 — 들어오는 열차 바람에 트렌치코트가 열림)

## 2026-12-09 · claude · 루살카 전승 2.5 API(bestiary_api25) — 세계컷 2안 2번과 일상컷 12장

- 왜 — 사용자 「루살카 전승 작업해줘」 → 「4」(일상컷은 묻지 않고 바로). 4번(우리 2안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(밤 수족관 터널 야간 관리 — 물고기가 다 따라옴) · 11(가을 수확 장터 점술가 부스 — 강바람에 수정 구슬이 물안개로, 첫 설계 해적 선상 물싸움은 막혀 바꿈)

## 2026-12-09 · gpt · 백호 전승 r2 — 세계컷 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 387277568f499ec49cd779a3ce091a9574f57fab의 GPT 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 생성물은 보존하고 구도·소품 차이는 생성 기록에 남김.

## 2026-12-09 · claude · 훌드라 전승 2.5 API(bestiary_api25) — 세계컷 2안 1번과 일상컷 12장

- 왜 — 사용자 「훌드라 전승 작업해줘」 → 「3」(일상컷은 묻지 않고 바로). 3번(우리 2안 첫째). 일상컷 2(크리스털 브라렛)는 네 번 막혀 2번만 다시 짰다(--slots 2 — 베란다 · 보디 체인 테디)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(한낮 항구 광장 버스킹 — 하르당에르 피들에 행인이 끌려옴) · 11(하지 축제 새벽 — 혼자 메이폴을 돌자 들꽃이 핌, 젖소 아가씨 역할 의상)

## 2026-12-09 · gpt · 발람 전승 세계컷과 일상컷 등록 요청
- .github/workflows/register-images.yml — 선택 6번(gpt2) 세계컷과 일상컷 1~11·90의 자동 도감 등록 실행. 그림 저장소 커밋 5ea808d682e0800f4ee2f5cf881230467ae3c228.

## 2026-12-09 · claude · 아난시 1 · 2안 얼굴을 예쁜 흑인 얼굴로 다시
- data/bestiary-design.json — 사용자 「아난시는 설계 1,2안 다 바꿔야겠어 … 흑인이라도 예쁜 흑인이였음 좋겠는데」. 표정을 곁눈 반웃음 → 따뜻하고 장난스러운 웃음, 머리 결을 촘촘한 곱슬 → 윤기 있는 웨이브 컬로. 여섯 세계 1 · 2안 얼굴(둥근 얼굴 · 동그란 · 짧은 코 · 작은 입술 · 옅은 눈썹 → 달걀 · 하트 · 마름모 · 브이라인, 가는 · 곧은 코, 보통 · 넓은 입), 베이지 입술 → 캐러멜 · 모브 · 피치 · 로즈, 주근깨 → 광대 윤기, 분홍 · 귤빛 · 연두 · 사프란 금발 머리 → 흑발 · 구리 · 에스프레소 · 진주빛 · 라벤더 · 꿀 캐러멜. 다른 신수와 얼굴 셋 넘게 겹치지 않게 골랐다
- tools/look-spread.py — 아난시 고정 입술 small_bow → soft_medium

## 2026-12-09 · claude · 아세나 전승 2.5 API(bestiary_api25) — 세계컷 GPT 2와 일상컷 12장

- 왜 — 사용자 「아세나 전승 작업해줘」 → 「6」(일상컷은 묻지 않고 바로). 6번(GPT 설계 2 — 천막 잔치 건배). 일상컷 2(크리스털 브라렛)는 네 번 막혀 2번만 다시 짰다(--slots 2 — 노천 온천 · 보디 체인 테디)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(초저녁 산길 자전거 배달 — 골짜기 늑대 울음에 귀가 돌아감) · 11(첫눈 얼음물 축제 한밤 — 온탕에서 나오자 첫눈)

## 2026-12-09 · claude · 나가 전승 2.5 API(bestiary_api25) — 막혔던 일상컷 2 다시 짜서 그림

- 왜 — 사용자 「2번 다른 장면으로 다시 짜서 그려줘」. 2번만 다시 짰다(--slots 2) — 옷이 크리스털 브라렛 → 보디 체인 테디, 새벽 → 저녁 밤. 사건(보트 경주 뱃머리)은 그대로
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 11번 기록의 피할 옷(gnot)을 새 2번 옷으로 맞췄다(묶음 검사)

## 2026-12-09 · claude · 나가 전승 2.5 API(bestiary_api25) — 세계컷 2안 1번과 일상컷 11장

- 왜 — 사용자 「나가 전승 작업해줘」 → 「3」(일상컷은 묻지 않고 바로). 3번(우리 2안 첫째). 일상컷 2(속옷풍 · 새벽 보트 경주)는 네 번 막혀 빠졌다
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(톤레삽 수상가옥 카페 — 호숫물이 떠올라 찻잔을 헹굼) · 11(설날 물축제 출근길 — 물줄기가 비켜 가다 양동이에 흠뻑)

## 2026-12-09 · claude · 야크시니 전승 2.5 API(bestiary_api25) — 세계컷 1안 2번과 일상컷 12장

- 왜 — 사용자 「야크시니 전승 작업해줘」 → 「2」(일상컷은 묻지 않고 바로). 2번(우리 1안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(초저녁 광장 — 수목관리사로 죽은 나무에 손 대자 꽃이 터짐) · 11(밤 리조트 라군 풀 — 젖은 머리 짜는데 떨어진 꽃이 빛남)

## 2026-12-09 · claude · 진 전승 2.5 API(bestiary_api25) — 세계컷 2안 2번과 일상컷 12장

- 왜 — 사용자 「진 작업해줘.」 → 「4」(일상컷은 묻지 않고 바로). 4번(우리 2안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(출근길 열기구 축제 — 꺼진 버너에 손가락으로 불 붙임) · 11(새벽 부두 끝 — 발 담근 바닷물이 김 오름)

## 2026-12-09 · claude · 서큐버스 전승 2.5 API(bestiary_api25) — 세계컷 1안 1번과 일상컷 12장

- 왜 — 사용자 「서큐버스 전승 작업해줘.」 → 「1」(일상컷은 묻지 않고 바로). 1번(우리 1안 첫째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(새해 첫 해돋이 언덕 — 밤의 존재가 하품하며 햇빛에 눈 가림) · 11(저녁 침대칸 기차 — 향수 뿌리며 꿈 나들이 채비)

## 2026-12-09 · claude · 웬디고 전승 2.5 API(bestiary_api25) — 세계컷 1안 2번과 일상컷 12장

- 왜 — 사용자 「웬디고 전승 만들어줘」 → 「2」(일상컷은 묻지 않고 바로). 2번(우리 1안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(한여름 아이스크림 가게 — 고장 난 냉동고를 손으로 얼림) · 11(새벽 통나무 오두막 — 성에 낀 창에 고사리 무늬)

## 2026-12-09 · gpt · 텐구 전승 r2 — 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 18edb124b4d885862d83950f08984076e8870e67의 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 화풍과 이미지는 보존.

## 2026-12-09 · claude · 텐구 전승 2.5 API(bestiary_api25) — 세계컷 2안 1번과 일상컷 12장

- 왜 — 사용자 「텐구 전승 만들어줘」 → 「3」(일상컷은 묻지 않고 바로). 3번(우리 2안 첫째)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(저녁 단풍 축제 — 날갯짓에 단풍 회오리) · 11(한낮 산속 온천 여관 툇마루 — 날개 말리며 부채질)

## 2026-12-09 · gpt · 스핑크스 전승 r2 — 세계컷 5번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main b5dd9451758fb208c8b9ec7bc7732c26851710f5의 GPT 설계 1 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 화풍·이미지는 보존.

## 2026-12-08 · gpt · 아난시 판타지 태닝 버전과 일상컷 등록 요청
- .github/workflows/register-images.yml — 사용자가 선택한 한국인 얼굴·브론즈 태닝 피부 시험 그림과 일상컷 1~11·90 자동 등록 요청. 이미지 커밋 571e1232237b991cabe7ce73f7c6fb7b779343a4. 원래 설계표는 보존하고 사용자 지정 변형과 생성 차이는 이미지 기록에 명시.

## 2026-12-08 · gpt · 아난시 전승 세계컷 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 선택 4번(우리 2안)과 일상컷 1~11·90의 도감 자동 등록 실행. 그림 저장소 커밋 4d49911edf0b5f18472892cdb90ae1b6576211d4. 자유 설계는 책방 앞 돌풍과 저녁 그림자극 연습 장면.

## 2026-12-08 · gpt · 요정 전승 r2 — 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — GPT 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 2번은 bold 두 차례 차단 후 moderate 성공. 일부 자세·의상 차이는 기록하고 생성 원본을 보존.

## 2026-12-08 · gpt · 루살카 전승 일상 2번 새 설계 추가
- .github/workflows/register-images.yml — 사용자 요청으로 아이보리 새틴 슬립·세이지 로브를 입고 눈 내리는 거실에서 차 마시는 2번을 추가, 일상컷 12장 자동 등록 요청. 기존 이미지 보존. 사용자 지정 자세로 3/4 정면은 기본 분배 상한을 1회 초과하며 생성 기록에 명시.

## 2026-12-08 · gpt · 루살카 전승 r2 — 세계컷 6번과 일상컷 11장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 5f00fb5fdb04e367caee6616ac32215240a5b0f0의 GPT 2안 세계컷과 일상컷 1·3~11·90 자동 등록 요청. 2번은 생성 차단으로 비웠고, 완성된 그림은 재생성 없이 보존. 일부 자세·소품 차이는 생성 기록에 남겼다.


## 2026-12-08 · gpt · 훌드라 전승 5번과 일상컷 등록
- `.github/workflows/register-images.yml` — GPT 설계 5번 세계컷과 일상컷 1~11·90 자동 등록 요청(이미지 fbf69b0f9a90628c1b6761fbcbad4d1726129c7d).
- 일상컷 3번은 생성 거절 후 규칙대로 low 단계에서 생성, 7번은 같은 지시문 재시도에서 생성. 기존 생성물은 유지.

## 2026-12-08 · gpt · 야크시니 전승 일상 2번 추가
- .github/workflows/register-images.yml — 미생성 2번을 불투명 새틴 홈웨어·꽃밭에서 차 마시는 휴식 장면으로 낮춰 추가 등록 요청. 기존 11장 보존, 총 12장.

## 2026-12-08 · gpt · 아세나 전승 r2 — 세계컷 1번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 세계컷 ours1 1번과 일상컷 1~11·90 자동 등록 요청. 이미지 main 28f6bcb3bfe07f940cb97b0e34db329879c862ce, 기존 그림 보존. 생성 차단·재생성·노출 변경 없음. 일부 자세·소품·문신 위치 차이는 원본을 유지하고 기록했다.

## 2026-12-08 · gpt · 나가 전승 세계컷 5번과 일상컷 자동 등록 요청
- .github/workflows/register-images.yml — GPT 1안 세계컷과 일상컷 12장을 전체 그림 저장소에서 자동 등록하도록 실행 요청.

## 2026-12-08 · gpt · 야크시니 전승 r2 등록 요청
- .github/workflows/register-images.yml — 세계컷 4번(ours2)과 일상컷 1·3~11·90 총 11장 자동 등록 요청. 일상 2번은 생성 차단으로 비워 두고 기존 이미지는 보존.

## 2026-12-08 · gpt · 진 전승 r2 — 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 이미지 보존, 재생성 및 노출 변경 없음.


## 2026-12-08 · gpt · 서큐버스 전승 r2 — 4번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 04fd7b12c6655309c67467bfbb74c0cc6bedcf46의 우리 2안 세계컷과 일상컷 1~11·90 자동 등록 요청. 생성 실패·노출 변경 없이 완료했으며 일부 자세·의상·소품 차이는 기록하고 원본 그대로 보존했다.

## 2026-12-08 · gpt · 웬디고 전승 r2 — 6번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main bcb4d3c885f4a1d89b40162131aeebd683bd6786의 GPT 설계 2 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 그림은 보존했으며 생성 실패·노출 변경은 없고 일부 자세·소품 차이는 원본 그대로 유지했다.

## 2026-12-08 · gpt · 피닉스 전승 r2 세계컷 1번과 일상컷 12장

- 그림 저장소 — 세계컷 ours1 1번과 일상컷 1~11 · 90, WebP 품질 90 및 생성 기록을 추가했다. 기존 그림은 보존했다.
- .github/workflows/register-images.yml — 이미지 커밋 f772d2c3a2da9bbd72fe8064922089ee6a304fac의 도감·일상컷 색인 자동 등록을 요청했다.
- 검사 — 일상컷 계획·기록 검사 통과, 생성 실패·수위 변경 없음. 일부 컷의 자세·소품 차이는 원본 그대로 보존했다.

## 2026-12-08 · claude · 스핑크스 전승 2.5 API(bestiary_api25) — 세계컷 GPT 설계 6번과 일상컷 12장

- 왜 — 사용자 「스핑크스 전승 만들어줘」 → 「6」(일상컷은 묻지 않고 바로). 6번(gpt2 — 신전 도서관, 흰 주름 랩 · 갈대 펜)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(한낮 정원 미로 — 수수께끼 지기가 막다른 길) · 11(저녁 나일 호텔 발코니 — 신문 퍼즐 · 어깨끈 내려옴)

## 2026-12-08 · gpt · 메두사 전승 r2 — 세계컷 2번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 824fdd58448c728f04f720afc7528e060c387e50의 우리 1안 세계컷과 일상컷 1~11·90 자동 등록 요청. 기존 화풍·이미지는 보존.

## 2026-12-08 · claude · 피닉스 전승 2.5 API(bestiary_api25) — 세계컷 2안 1번과 일상컷 12장

- 왜 — 사용자 「피닉스 작업해줘」 → 「3 으로 하고 일상컷도 만들어줘. 그리고 일상컷은 앞으로 물어보지말고 작업 바로해줘」. 세계 6장 가운데 3번(우리 2안 첫째). 일상컷 4 · 9 는 연결 끊김, 90 은 한 번 막혔다가 다시 받음
- .github/workflows/register-images.yml — 그림 저장소 cbf1a6f 등록 요청 한 줄. 자유 칸 10(새벽 유리 공방 — 꺼진 가마 대신 날개 불꽃으로 유리를 달굼) · 11(저녁 해변 — 젖은 날개에서 김이 피어오름)
- AGENTS.md — 세계 그림을 고르면 일상컷은 묻지 않고 바로 그린다는 사용자 말을 2.5 API 판 줄에 적음

## 2026-12-08 · claude · 메두사 전승 2.5 API(bestiary_api25) — 세계컷 1안 1번과 일상컷 12장

- 왜 — 사용자 「메두사 전승 만들어줘」 → 「1 로하고 일상컷도 만들어줘」. 세계 6장 가운데 1번(우리 1안 첫째). 일상컷 3 은 한 번 막혔다가 다시 받음
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(항구 에스프레소 바 — 뱀 머리카락이 라테 아트를 들여다봄) · 11(출근길 야외 수영장 — 머리 짜며 뱀들이 물 털기)

## 2026-12-08 · gpt · 세이렌 전승 r2 — 세계컷 2번과 일상컷 12장 등록 요청

- .github/workflows/register-images.yml — 이미지 main 커밋 9cf96f4의 세계컷·일상컷 1~11·90을 자동 등록하도록 실행 요청. 이전 화풍과 기존 이미지는 보존.

## 2026-12-08 · gpt · 청룡 전승 r2 — 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 커밋 0565ad333b3d649370e4e1767c6711e46519ba15의 세계컷(우리 2안)·일상컷 1~11·90을 자동 등록하도록 실행 요청. 기존 화풍과 이미지는 보존.

## 2026-12-08 · claude · 청룡 전승 2.5 API(bestiary_api25) — 일상컷 12장

- 왜 — 사용자 「응 일상컷도 만들어줘」(세계컷 5번 다음)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄. 자유 칸 10(출근길 건널목 여우비 — 그녀 둘레만 비가 비킴) · 11(단오 용선 경주 강변 — 물보라에 젖음)

## 2026-12-08 · claude · 청룡 전승 2.5 API(bestiary_api25) — 세계컷 GPT 설계 5번

- 왜 — 사용자 「청룡 전승 만들어줘」 → 「5」. 세계 6장(우리 1안 · 2안 · GPT 설계 둘) 가운데 5번(gpt1 — 봄비 내리는 호수 돌다리, 하늘색 겹옷 · 종이우산)
- .github/workflows/register-images.yml — 그림 저장소 등록 요청 한 줄

## 2026-12-08 · gpt · 유니콘 전승 r2 — 세계컷 3번과 일상컷 12장 등록 요청
- .github/workflows/register-images.yml — 이미지 main 커밋 f8d7df650b010b15403ba6bc6b58e7241ca7d1f5의 세계컷(우리 2안)·일상컷 1~11·90을 자동 등록하도록 실행 요청. 기존 화풍과 이미지는 보존.

## 2026-12-08 · claude · 세이렌 전승 2.5 API(bestiary_api25) — 일상컷 12장

- 왜 — 사용자 「응 일상컷도 만들어줘」(세계컷 6번 다음)
- .github/workflows/register-images.yml — 그림 저장소 db1f5a2 등록 요청 한 줄. 자유 칸 10(항구 노래방 — 노래에 홀린 뱃사람들) · 11(출근길 여객선 부두 — 선장 차림이 파도에 젖음)

## 2026-12-08 · claude · 세이렌 전승 2.5 API(bestiary_api25) — 세계컷 GPT 설계 6번

- 왜 — 사용자 「세이렌 전승 만들어줘」 → 「6」. 세계 6장(우리 1안 · 2안 · GPT 설계 둘) 가운데 6번(gpt2 — 달밤의 무너진 포세이돈 신전, 보라 주름 키톤)
- .github/workflows/register-images.yml — 그림 저장소 185d575 등록 요청 한 줄

## 2026-12-08 · claude · 90번 컷 41칸이 직업 도구를 들게
- data/casual-own.json — use(sig_*)가 빠져 트리 기본 소품(전화 · 컵 · 카메라 · 낚싯대 · 수건)을 들던 41칸에 그 물건 동작을 적음(전승 세계에 스마트폰이 들던 루살카 · 세이렌 전승 포함). 두 물건이 섞인 소품 글 다섯은 손에 드는 것만 남김(메두사 메카 · 세이렌 전승 · 나가 솔라 · 발람 판타지, 스핑크스 솔라 · 야크시니 스팀은 두 손 글로)
- tests/casual-plan.cjs — 90번 120칸이 모두 sig_* 동작인지 봄(직업 도구와 뜻이 같은 스핑크스 스팀 · 서큐버스 메카만 예외)

## 2026-12-08 · claude · 새 신수 90번 컷 겹침 18장면 다시 짜기
- data/casual-own.json — 새 신수 열 종 60장면 가운데 직업 · 장소 · 자세가 겹친 18칸을 전승 상징으로 바꿈(루살카 사이버 수상 택시 → 젖은 머리 스타일리스트 · 요정 판타지 계약 중개인 → 한여름 밤 요정 과일 장수 · 요정 스팀 환영 마술사 → 역 시계탑 은종 조율사 · 진 · 요정 메카 격납고 정비 → 반중력 화물판 운전사 · 동면 선실 관리사 · 야크시니 사이버 → 사원 축제 무용수 · 나가 메카 → 결정 감정사 · 훌드라 사이버 DJ → 의체 꼬리 개조사 · 아센 · 백호 교관 → 봄 축제 대장장이 · 발진 유도 신호수 · 경호 실장 · 근위 기체 파일럿 · 곡물 계량사 등). 바꾼 칸은 직업 도구를 그 물건 동작(sig_*)으로 들게 함 — 빠지면 트리 기본 소품(전화 · 컵 · 카메라)이 대신 들렸다

## 2026-12-08 · claude · 유니콘 전승 2.5 API(bestiary_api25) — 세계컷 1안 2번과 일상컷 12장

- 왜 — 사용자 「유니콘 전승 2.5 api 로 만들어줘」 → 「2로 일상컷도 작업해줘」. 세계 6장(우리 1안 · 2안 · GPT 설계 둘) 가운데 2번(우리 1안 둘째)
- .github/workflows/register-images.yml — 그림 저장소 29d1076 등록 요청 한 줄. 자유 칸 10(광장 카페 · 기마경찰 말이 고개 숙임) · 11(자정 넘은 회전목마 · 링마스터)

## 2026-12-08 · gpt · 구미호 전승 r2 — 세계컷 5번과 일상컷 12장 등록 요청

- .github/workflows/register-images.yml — 이미지 main 커밋 3f7d4c5의 세계컷·일상컷 1~11·90을 자동 등록하도록 실행 요청. 이전 화풍은 보존.

## 2026-12-08 · claude · 도감 화풍 고르개 — 숫자 든 열쇠(bestiary_api25)를 고르면 「지금 판」 으로 되돌아가던 것

- 왜 — 사용자 「목록에서 안보여. 화풍키 바꿔도」. 설정 정리(clean)가 화풍 열쇠를 /^[a-z_]+$/ 로만 받아 bestiary_api25 · bestiary_cine_gloss_r2 가 빈 값(지금 판)이 됐다
- lib/dex.js — 열쇠 꼴을 /^[a-z][a-z0-9_]*$/ 로. ?v=10
- tests/screen.cjs — 2.5 API 판 그림을 등록부에 두고 ?st=bestiary_api25 로 열어 고르개 값 · 목록 카드 그림을 본다(고치기 전엔 실패)

## 2026-12-08 · claude · 구미호 전승 2.5 API 판 — 세계컷 · 일상컷 12장, 일상컷 길도 그 열쇠로

- 왜 — 사용자 「전승 5 올려줘. 일상컷도 2.5로 이어서 만들어서 같은 키로 올려줘」
- 그림 저장소 — gumiho_lore_bestiary_api25_f.webp(GPT 설계 1 — 고려 궁녀로 꾸민 여우) · 일상컷 1~11 · 90번, 기록 bestiary_api25. 계획 검사 통과(11 장 묶음)
- lib/prompt-casual-bestiary.js — node 에서 BESTIARY_STYLE 가 있으면 그 화풍으로 짠다(세계 그림 · 파일 · 기록 이름). 화풍 열쇠가 아니면 멈춘다. 화면은 그대로(지금 판)
- tools/prompt-pack.cjs — stage-casual --style(또는 BESTIARY_STYLE). 2.5 모델 그림은 지금 판 열쇠로 안 올린다
- tools/api-draw.cjs — casual 명령: 계획 기록 지시문 그대로 images/edits(참고 그림 768 로 줄여), 자유 칸은 --free N=<채운 지시문>, -casualN_generation.json 을 stage-casual --generation 에 준다
- IMAGE_RULES.md 2절 — 2.5 API 일상컷 차례 한 줄

## 2026-12-08 · claude · 2.5 API 판 화풍 열쇠 bestiary_api25

- 왜 — 사용자 「신수공방에 구미호 전승을 2.5 api로 만들어 줄 수 있어?」 → 「구미호는 올릴려면 새로 키 만들고 올려야 될거 같아」. 2.5 모델 그림을 지금 판(2.6) 열쇠와 섞지 않는다
- lib/prompt-bestiary.js — API_KEY = bestiary_api25, STYLES 에 지금 판 다음으로. 지시문 글은 지금 판 그대로. ?v=11
- tools/register-images.py — STYLES 에 bestiary_api25(등록이 그 이름을 받는다)
- tools/api-draw.cjs — stage --style: 기본 모델이 아닌 그림은 열쇠를 꼭 주고, 지금 판 열쇠로는 안 올린다. 기록 style 도 그 열쇠
- lib/words.js — 화풍 이름 「시네 광택 · 2.5 API」. ?v=7
- AGENTS.md 3절 · IMAGE_RULES.md 2절 — 2.5 API 판 한 줄
## 2026-12-08 · claude · 2안 · GPT 설계를 다른 사람으로, 화풍 판 올림(bestiary_cine_gloss_r2)
- data/bestiary-design.json — 120칸 모두 2안 사람(alt.person — 얼굴 다섯 칸 · 몸 · 눈색 · 머리색 · 입술색, 일부 표)과 2안 화장(alt.makeup). 판을 올려 잠금이 풀린 19칸에 2안 색 구성(colours_alt). 구미호 판타지 1안 색 글에 vermilion cords 한 마디(2안 덧색 갈래가 없어서)
- lib/prompt-bestiary.js — STYLE_KEY bestiary_cine_gloss_r2(글 그대로), personOf · makeupOf · faceLine · hairOf 가 안을 받는다(2안 = alt.person 을 1안 위에)
- tools/bestiary-design.py — 2안 사람 검사(얼굴 셋 이상 · 몸 · 눈색 · 머리 주색 갈래 · 화장이 1안과 다르게, 다른 신수 얼굴 · 머리색 짝 겹침, 어두운 피부 입술, 화장 입술 ↔ lip), 「고른 그림」 은 지금 판만
- tools/look-spread.py — alt.person 얼굴 · 몸 빈 칸 채우기, 고른 그림은 지금 판만
- tools/prompt-pack.cjs — GPT 주문에 얼굴 다섯 칸 · 눈색 · 입술색 · 머리색 · 화장 · 표정 칸을 열고 검사(우리 두 안 · 다른 GPT 와 얼굴 셋 이상 · 색 갈래 다르게), 표 글에 쉼표가 든 칸(머리 모양 등)이 잘리던 것 고침, 올릴 때 기록에 얼굴 · 색 · 화장 · 표정
- lib/prompt-casual-bestiary.js · tools/casual-plan.cjs · tools/register-images.py — 일상컷 화장 · 머리 갈래가 고른 안(1안 · 2안 · GPT)을 따른다. 등록부에 GPT 설계의 makeup · hair
- lib/dex.js · lib/words.js · index.html — 도감 기본 보기는 지금 판만(옛 판은 화풍 고르개), 「시네 광택 · 2판」
- tests/prompt-bestiary.cjs · prompt-pack.cjs · casual-plan.cjs · screen.cjs, AGENTS.md · IMAGE_RULES.md · docs/GPT_WORLD.md — 새 판 열쇠와 2안 · GPT 다른 사람

## 2026-12-08 · gpt · 서큐버스 솔라펑크 5번과 일상컷 12장 등록
- 그림 저장소 img/ · records/succubus/solarpunk* — 선택한 5번(gpt1)과 같은 인물의 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 원본은 재생성·삭제 없이 보존하고 6·8번 등록용 사본만 비례 축소했다. 참고 이미지 해시·자유 설계·코스프레와 계획 대비 구도·의상·소품 차이를 기록했다.
- .github/workflows/register-images.yml — 이미지 커밋 3d539f4e02cf6d540e34339b34e8ca66b1f4f7db의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 서큐버스 메카 세계컷 4번과 일상컷 12장 등록
- 그림 저장소 img/ · records/succubus/mecha* — 선택한 4번(ours2)과 참고 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 원본 재생성·삭제 없이 보존하고 정사각형 다섯 장은 등록용 사본만 비례 축소했다. 참고 이미지 해시·자유 설계·코스프레와 계획 대비 구도·동작·의상 차이를 기록했다.
- .github/workflows/register-images.yml — 이미지 커밋 cbab6da8c91945b2008dca1c33d680729dfe0402의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 서큐버스 사이버펑크 세계컷 6번과 일상컷 12장 등록
- 그림 저장소 img/ · records/succubus/cyberpunk* — 선택한 GPT 2안 6번과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 기준 이미지 해시·자유 설계·코스프레 및 계획 대비 구도·동작 차이를 기록했다. 모든 생성 원본을 보존하고 정사각형 두 장은 등록 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 e43fab74001e1933f57562234c412b5487004320의 도감·일상컷 설명 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. Git CLI 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 서큐버스 스팀펑크 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/succubus/steampunk* — 선택한 1번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 자유 설계·코스프레·참고 이미지 해시와 계획 대비 구도·의상·소품 차이를 기록했다. 생성 원본을 재생성·삭제 없이 보존하고 정사각형 4·9·90번은 등록용 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 fc28b1b0c4c9ae302912321c37e429208c9acee7의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 서큐버스 판타지 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/succubus/fantasy* — 선택한 1번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 참고 이미지 해시·자유 설계·코스프레와 계획 대비 의상·동작·구도 차이를 기록했다. 원본 재생성·삭제 없이 보존하고 정사각형 2·90번은 등록용 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 9ef364db6844712a281c9b234becfb44a937d155의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 웬디고 솔라펑크 세계컷 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/wendigo/solarpunk* — 선택한 우리 1안 1번과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성 원본을 재생성·삭제 없이 보존하고 정사각형 네 장은 등록용 사본만 비례 축소했다. 자유 설계·코스프레·참고 이미지 해시와 계획 대비 구도·의상·소품 차이를 기록했다.
- .github/workflows/register-images.yml — 이미지 커밋 9e7632628bd6cba929b860c232a4c16b8f4eb949의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 웬디고 메카 4번과 일상컷 12장 등록
- 그림 저장소 img/ · records/wendigo/mecha* — 선택한 4번(ours2)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 정사각형 1·4번은 내용 변경 없이 등록 규격으로 비례 축소했다.
- .github/workflows/register-images.yml — 자동 등록을 실행해 세계컷·일상컷과 설명 색인을 갱신한다.

## 2026-12-08 · gpt · 웬디고 사이버펑크 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/wendigo/cyberpunk* — 선택한 2번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 원본 재생성·삭제 없이 보존하고 자유 설계·코스프레·참고 이미지 해시와 계획 대비 동작·구도 차이를 기록했다. 정사각형 4·6·7·8번은 등록용 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 그림 커밋 4d0e74413cf097abe76d02e24f39631738d967f0의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 웬디고 스팀펑크 세계컷 3번과 일상컷 12장 등록
- 그림 저장소 img/ · records/wendigo/steampunk* — 선택한 우리 2안 3번과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 기준 이미지 해시·자유 설계·코스프레 및 계획 대비 구도·소품·배경 차이를 기록했고 원본은 재생성하지 않고 보존했다. 정사각형 네 장은 등록용 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 2a6eedafacbabff3ddf6f4a395744b0a3a4a393c의 도감·일상컷 설명 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. Git CLI 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · claude · 새 신수 열(진 · 야크시니 · 나가 · 아세나 · 훌드라 · 루살카 · 요정 · 발람 · 아난시 · 백호) 설계 — 그림 없이
- data/bestiary-design.json — 신수 스물. 여섯 세계 설계(전승 몸 특징 · 다섯 세계 세 표지 · 색 · 2안 색 · 화장 · 피부 표시 · 기운), 나이는 스물의 몫에 맞춰(ages 다시 돌려도 0). 얼굴 · 몸 · 실루엣 · 머리 · 앞머리는 look-spread 가 빈 칸만 채웠다 — 기존 열 신수 지시문 120장은 한 글자도 안 바뀌었다
- data/bestiary-design.json — 전승 실루엣이 세 번 넘쳐(two_piece · draped · long_wrap 넷씩) 옷 글을 바꿨다: 아난시 1안 가슴 위 묶은 켄테 천 + 등 트인 조끼(high_waist), 요정 1안 레너 위 무거운 망토(cape_gown), 발람 2안 발목까지 긴 하이필(column)
- tools/look-spread.py — PINS · LONG · LORE_V1 · LORE_V2 에 새 신수. 전승 얼굴도 다른 신수와 세 칸 넘게 같지 않게 · 홑꺼풀은 동쪽만, 어두운 피부엔 soft_full · heart 입술 없음(검사기와 같은 말), 치파오는 중국 · 기모노 갑옷은 일본 신수만(NATION_SIL)
- data/bestiary-casual.json · data/casual-own.json — 새 신수 전승의 땅 여덟 곳 · 인물 사건 열 · 90번 여섯 세계, 고향 옷(heritage) 진 gulf · turkey, 야크시니 south_asia, 아세나 turkey, 루살카 eastern_europe, 발람 mexico, 아난시 west_africa, 백호 korea
- data/bestiary-casual.json · lib/prompt-casual-bestiary.js — 전승 세계 장소를 지역(regions) 대신 신수(creatures)로 적는다. 지역으로 거르면 마야 발람에 북쪽 호숫가, 아칸 아난시에 나일강, 튀르크 아세나에 대나무 숲이 붙었다. 기존 신수가 받는 장소는 그대로
- tests/casual-tables.cjs — 전승 장소 creatures 는 설계표 열쇠 / tests/screen.cjs — 머리 진행 수를 신수 × 세계로 셈(60 고정이었다)
- tools/bestiary-design.py · lib/words.js · index.html — 지역에 중동(mideast) 더하고 south 는 「남아시아 · 동남아」(진 · 야크시니 · 나가), words.js?v=5
- README.md — 신수 스물

## 2026-12-08 · gpt · 웬디고 판타지 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/wendigo/fantasy* — 선택한 2번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성본은 재생성·삭제 없이 보존하고 정사각형 2·7·9·90번은 등록용 사본만 비례 축소했다. 자유 설계·코스프레·참고 이미지 해시와 계획 대비 구도 차이를 기록했다.
- .github/workflows/register-images.yml — 이미지 커밋 7a4dc36dd42b2e844d3439a63261ee819d9f3947의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 텐구 솔라펑크 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/tengu/solarpunk* — 사용자가 고른 1번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성본 재생성·삭제 없이 보존하고 자유 설계·코스프레·손 배치 및 구도 차이를 기록했다. 정사각형 다섯 장은 등록용 사본만 1024×1024로 비례 축소했다.
- .github/workflows/register-images.yml — 도감과 일상컷 색인의 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.

## 2026-12-08 · gpt · 텐구 메카 세계컷 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/tengu/mecha* — 선택한 2번(ours1)과 기준 이미지를 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성 원본을 보존하고 정사각형 4·7번은 자르지 않고 비례 축소했다. 구도·의상·4번 손부채 등 계획과 다른 부분은 generation.review_notes에 남겼다.
- .github/workflows/register-images.yml — 도감과 일상컷 색인의 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.

## 2026-12-08 · gpt · 텐구 사이버펑크 3번과 일상컷 12장 등록
- 그림 저장소 img/ · records/tengu/cyberpunk* — 선택한 3번(ours2)과 일상컷 1~11·90을 추가했다. 생성 원본·참고 이미지 해시·자유 설계·코스프레 기록을 보존하고 정사각형 한 장은 구도를 유지해 등록 크기로 축소했다. 계획과 다른 행동·구도는 생성 기록에 남겼으며 재생성하지 않았다.
- .github/workflows/register-images.yml — 이미지 커밋 e8546f833cca6e424d24285db25fd6059c1bc3f5의 도감·일상컷 색인 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. 터미널 Git 인증이 없어 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.

## 2026-12-08 · gpt · 텐구 스팀펑크 세계컷 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/tengu/steampunk* — 선택한 우리 1안 2번과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 기준 이미지 해시, 자유 설계·코스프레와 계획 대비 생성 차이를 기록했다. 생성본은 보존하고 정사각형 두 장은 등록용 사본만 비례 축소했다.
- .github/workflows/register-images.yml — 도감과 일상컷 설명 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-08 · gpt · 텐구 판타지 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/tengu/fantasy* — 선택한 2번(ours1)과 일상컷 1~11·90을 추가했다. 생성 결과를 보존하고 규격 축소와 계획 대비 구도·소품 차이를 기록했다.
- .github/workflows/register-images.yml — 원격 그림 저장소를 읽는 자동 도감 등록을 요청했다. data/img.json은 워크플로가 작성한다.

## 2026-12-08 · gpt · 스핑크스 솔라펑크 6번과 일상컷 12장 등록
- 그림 저장소 img/ · records/sphinx/solarpunk* — 선택한 6번(gpt2)과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성 원본은 재생성하지 않고 보존했고 정사각형 네 장만 비례 축소했으며, 계획과 달라진 구도·행동은 generation.review_notes에 남겼다.
- .github/workflows/register-images.yml — 이미지 커밋 ba57a804b50e0d5ff2899035c259b2f546e30961의 도감·일상컷 설명 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다. Git CLI 인증이 없는 환경이라 연결된 GitHub 기능으로 main을 강제 갱신 없이 전진시켰다.


## 2026-12-07 · gpt · 스핑크스 사이버펑크 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/sphinx/cyberpunk* — 선택한 1번(ours1)과 같은 인물을 참고한 일상컷 1~11·90을 추가했다. 원본 재생성 없이 보존했으며, 정사각형 세 장은 비례 축소하고 계획과 달라진 의상·자세·소품은 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 도감과 일상컷 색인의 자동 등록을 요청한다. data/img.json은 직접 편집하지 않는다.

## 2026-12-07 · gpt · 스핑크스 스팀펑크 세계컷 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/sphinx/ — 사용자가 선택한 우리 1안 1번과 일상컷 1~11·90을 추가했다. 기준 이미지 해시·자유 설계·코스프레 기록과 생성 결과의 차이를 보존했다. 정사각형 다섯 장은 등록용 사본만 비례 축소했고 생성본 재생성·삭제는 하지 않았다.
- .github/workflows/register-images.yml — 도감 및 일상컷 설명 색인 자동 갱신을 요청한다. data/img.json은 직접 수정하지 않는다.
## 2026-12-07 · gpt · 스핑크스 메카 세계컷 4번과 일상컷 12장 등록
- 그림 저장소 img/ · records/sphinx/mecha* — 선택한 4번(ours2)과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성 원본·참고 이미지 해시·자유 설계·코스프레 기록과 계획 대비 의상·자세 차이를 보존했으며 정사각형 두 장은 구도를 자르지 않고 등록 크기로 축소했다.
- .github/workflows/register-images.yml — 도감과 일상컷 설명 색인의 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 스핑크스 판타지 세계컷 1번과 일상컷 12장 등록
- 그림 저장소 img/ · records/sphinx/fantasy* — 선택한 우리 1안 1번과 같은 인물을 참고한 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 생성 원본과 자유 설계·코스프레 기록을 보존했으며 정사각형 원본은 등록 크기로만 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 1ec8fe5의 도감·일상컷 설명 자동 등록을 요청한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · claude · 웬디고 세계마다 머리색 넓히기
- data/bestiary-design.json — 웬디고 person.hair 가 다섯 세계 모두 잿빛 갈색 · 은빛 재 · 흰색 언저리라(사용자 「흩어지게 하지 않았나?」 → 「웬디고만 바꿔줘」), 그림 없는 다섯 세계를 갈래가 확실히 다른 색으로: 판타지 deep midnight-violet → silver · 스팀펑크 deep burgundy → near-black · 사이버펑크 pale ice-blue → black · 메카 jet-black → ice-blue · 솔라펑크 strawberry-blonde → warm copper. 전승(그린 그림)은 ash-brown → frost-white 그대로. 색은 그 세계 옷 색(colours)에서, 한 세계 안 다른 신수 머리와 갈래가 겹치지 않게. 피닉스는 솔라펑크 하나만 남아 그대로(사용자 「피닉스는 거의 다 끝나가서」)

## 2026-12-07 · gpt · 피닉스 솔라펑크 세계컷 4번과 일상컷 12장 등록
- 그림 저장소 img/ · records/phoenix/ — 선택한 4번(ours2)과 같은 인물을 참고한 일상컷 1~11·90번을 WebP 품질 90으로 추가했다. 원본 재생성 없이 보존하고, 계획과 달라진 의상·구도·좌우 손 배치는 review_notes에 남겼다. 4번 정사각형은 구도를 자르지 않고 1024×1024로 축소했다.
- .github/workflows/register-images.yml — 기존 push 등록 작업으로 도감과 일상컷 색인 자동 갱신을 요청한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 피닉스 메카 세계컷 5번과 일상컷 12장 등록
- 그림 저장소 img/ · records/phoenix/ — 사용자가 선택한 5번(gpt1)과 일상컷 1~11·90을 추가했다. 기준 이미지 해시·자유 설계·코스프레·생성과 계획의 차이를 기록했다. 생성본은 재생성하거나 삭제하지 않았고 정사각형 다섯 장만 등록 크기로 비례 축소했다.
- .github/workflows/register-images.yml — 등록 워크플로로 도감과 일상컷 색인 갱신을 요청했다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · claude · 일상컷 계획기 — 세계가 쌓인 신수의 넷째 · 다섯째 세계 묶음이 막히던 것(셋째 판)
- 왜 — 사용자: `casual-plan.cjs <신수> --world all --fresh --seed N` 스무 조합 중 다섯(구미호 2 · 메두사 1 · 2 · 청룡 2 · 세이렌 2)이 「규칙을 다 지키는 묶음을 못 찾았다」 로 멈춤. 4f1c92f 전(cd9a87a)에서도 같아 원래 있던 문제
- 원인 — 그림 저장소에 세계 여섯(청룡 다섯) 묶음이 다 쌓인 신수의 넷째 · 다섯째 세계(구미호 메카 · 메두사 사이버펑크 / 메카 · 청룡 메카 · 세이렌 메카). 버리는 이유를 세면 첫 판은 신수 장소 칸(첫 칸)이 「다른 세계가 쓴 구도」 로 400 번 다 막히고(넷째 세계부터는 거의 늘 둘째 판으로 감), 둘째 판은 뒤 보통 칸 · 숨기 칸(6 ~ 8번째)이 막힘 — 칸이 못 짜진 까닭의 거의 전부가 「고른 장소에 남은 자세 추천이 없음」(쓴 구도 + 프레이밍 두 장 · 몸 방향 세 장 · 하는 일 갈래 두 장 한도를 앞 칸이 먼저 채움). 막힌 순간에 세어 보면 맞는 장소 × 옷 갈래가 0 인 때와 수백인데 무작위 장소 60 번이 못 맞힌 때가 섞임. 칸을 다 채워도 인물 사건이 안 얹힘 — 그 세계에서 쓸 구미호 사건 일곱을 앞 세계 · 옛 묶음이 다 썼고, 쓴 사건은 「넓힌 마지막 프레이밍에서만」 받는 eventize 가 넓히기에서 한도에 걸림(셋째 판만 돌리면 200 번 모두 끝 검사 「인물 사건 컷이 없다」). 표가 모자란 것은 아님(세계마다 신수 장소 40 · 일반 장소 200 넘게 · 숨기 장소 60 남짓 · 인물 사건 후보 5 ~ 10), 시도 수만 늘려도 안 됨(무작위 차례 채우기가 막다른 길)
- tools/casual-plan.cjs — plan 셋째 판(fill — 첫 판 · 둘째 판이 다 버렸을 때만, 200 번): 같은 규칙(prune · check · 끝 검사)으로 ① 막히는 칸 먼저(인물 사건 칸 → 숨기 → 신수 장소 → 코스프레 → 노출 갈래 → 보통) ② 장소는 그 칸에 쓸 자세 추천이 남은 곳에서만(openFor — slot 의 추천 거르기와 같은 조건, pickPlace · slot 에 placeOk) — 인물 사건 칸(숨기가 아닌 신수 장소 칸)은 그 신수 사건이 걸린 장소 가운데 사건이 받는 거리 · 옷 갈래 추천이 남은 곳(놀이터 · 동물 돌봄 빼고), 상황 노출은 다른 컷이 받을 수 있으면 그 칸에 안 줌 ③ 한 칸이 막히면 고른 칸 하나를 비우고 막힌 칸부터 다시(묶음마다 40 번). eventize seenAnyFrame(셋째 판만) — 새것 걸음은 그대로 먼저 다 보고, 쓴 것 걸음은 쓴 인물 사건을 그 컷 프레이밍부터 받음. 칸 하나 짜기는 fillSlot 으로 묶었고 첫 판 · 둘째 판은 칸 차례 · 난수 흐름이 옛 그대로. startPhase(검사용). 규칙은 하나도 안 빼고 안 느슨하게
- 스무 조합(`--world all --fresh --seed 1 · 2`) 모두 짜짐 — 셋째 판으로 간 세계는 열(구미호 2 메카 · 솔라펑크, 메두사 1 사이버펑크 · 메카 · 솔라펑크, 메두사 2 메카 · 솔라펑크, 청룡 2 메카, 세이렌 2 메카 · 솔라펑크) 모두 셋째 판 첫 시도. 계획 폴더마다 세계 기록을 모아 `--check`(그릴 때 채우는 자유 설계 글 · 코스프레 칸만 흉내) — 68 세계 모두 통과
- 옛 판에서 짜지던 조합은 묶음이 같음 — 구미호 1 계획 폴더가 옛 계획기와 글자 하나 안 다름(182 초 · 183 초), 메두사 1 앞 세 세계도 같음. 시간: 혼자 돌려 메두사 1 이 옛 계획기는 221 초에 멈춤 → 327 초에 다 짬(셋째 판으로 가는 세계마다 첫 · 둘째 판 800 번을 먼저 버리는 70 ~ 80 초 + 셋째 판 몇 초). 셋 같이 돌린 스무 조합은 4 ~ 345 초
- 기존 기록 767 장(그림 저장소 records)을 지금 조립기로 다시 지은 지시문이 바꾸기 전과 같음(앞뒤 sha256 대조, 조립기 · record 는 안 건드림)
- tests/casual-plan-fill.json — 구미호 2 메카가 받던 다른 세계 · 묶음 컷 110 장(장면 칸만). 옛 계획기는 이 위에서 첫 · 둘째 판 800 번을 다 버림(80 초)
- tests/casual-plan.cjs — 그 자료로 셋째 판만(startPhase 2) 짜서 묶음 규칙 · 인물 사건 하나(구미호 사건) · 숨기 하나 · 상황 하나 · 쓴 구도 안 씀. 검사 117 초 → 148 초

## 2026-12-07 · gpt · 피닉스 사이버펑크 세계컷 2번 · 일상컷 도감 등록
- 그림 저장소 img/ · records/phoenix/cyberpunk* — 선택한 우리 1안 2번과 일상컷 1~11·90을 원본 재생성 없이 WebP 품질 90으로 등록했다. 정사각형 생성본은 원본을 보존하고 등록 크기로만 축소했다.
- .github/workflows/register-images.yml — 이미지 커밋 3c99942의 세계컷·일상컷 도감 및 설명 색인 자동 등록을 요청한다. data/img.json은 자동 작업으로 갱신한다.

## 2026-12-07 · gpt · 피닉스 스팀펑크 세계컷 2번과 일상컷 12장 등록
- 그림 저장소 img/ · records/phoenix/ — 사용자가 선택한 세계컷 2번(ours1)과 같은 인물을 참고한 일상컷 1~11·90번을 추가했다. 자유 설계 두 장과 플래시 코스프레의 실제 지시문·선택 기록·참고 이미지 해시를 보존했다. 생성된 원본은 재생성하거나 삭제하지 않았다.
- .github/workflows/register-images.yml — 기존 push 등록 절차로 도감과 일상컷 색인 갱신을 요청했다. data/img.json은 직접 수정하지 않는다.


## 2026-12-07 · gpt · 피닉스 판타지 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/phoenix/ — 선택한 4번(ours2)과 일상컷 1~11·90을 WebP 품질 90으로 추가했다. 참고 이미지 해시·원본 해시·자유 설계·코스프레 기록을 보존하고 크기와 묶음 검사를 통과했다.
- 생성 기록 — 완성본 재생성 없이 전부 보존했다. 2·3번 정사각형은 비율을 유지해 1024×1024로 축소했고, 계획과 달라진 의상·구도·활동은 review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 요청으로 도감과 일상컷 색인의 자동 갱신을 실행한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 청룡 솔라펑크 세계컷 1번 · 일상컷 도감 등록
- .github/workflows/register-images.yml — 확정 세계컷과 일상컷 1~11·90의 등록·색인 자동 작업을 실행한다. 생성 당시 긴 겉옷형 설계와 선택 원본을 보존했다.

## 2026-12-07 · gpt · 청룡 메카 일상컷 90번 팔 오류 수정과 등록
- 그림 저장소 img/ · records/qinglong/mecha-casual90.bestiary_cine_gloss-ui.json — 사용자 요청에 따라 보류 원본의 여분 팔과 난간 위 손만 제거하는 이미지 편집을 했다. 귀에 댄 팔·얼굴·의상·배경을 유지하고 수정 지시문·원본 해시를 기록했다. 기존 파일 삭제 없이 새 90번을 추가해 일상컷 1~11·90번을 완성했다.
- .github/workflows/register-images.yml — 기존 push 트리거로 도감과 일상컷 색인을 갱신한다. data/img.json은 직접 수정하지 않는다.


## 2026-12-07 · claude · 일상컷 여러 색 조합 — 투톤 · 톤온톤 · 포인트 · 컬러 블록 묶음
- 왜 — 사용자 「일상컷에 단색 의상이 많은데 이걸 여러 색상을 조합하는 것도 검토해줘」 → 「응 진행해줘」. 공통 명세(2026-12-07 여러 색 조합) 1 · 4절 + 5절(2판 — 2 · 3절보다 앞섬)
- lib/casual-text.js — colors 끝에 새 묶음 넷(twotone 8 · tonal 6 · pop 7 · block 5 shade — 칸 key · ko · en · hue · hues, 묶음마다 `multi: true` · `line`), 무늬(pattern)에 `multi: true`(line · shade 없음 — colorLine · 묶음 en 그대로). weight 칸은 2판에서 안 써서 두지 않음. 기존 묶음 글은 한 글자도 안 바꿈. 이 파일은 손으로 고치는 원본(만드는 도구 없음)
- lib/prompt-casual-bestiary.js — Outfit 줄 색 글: 묶음 `line` 이 있으면 그 글, 없으면 colorLine. {color} 는 옛 묶음 · 무늬 = 묶음 en(그대로), shade 표가 있는 새 묶음 = shade en(묶음 en 을 넣으면 「in two clearly contrasting colours, two clearly contrasting colours such as …」 로 말이 겹쳐서 — 명세 5-2). 계획에 `shade` 가 없으면 hash(신수|세계|번호) 로 하나(머리 갈래 · 그 세계 금지 낱말 피함, 다 피하면 안 피함). 머리 갈래는 `worlds.<세계>.person.hair.main` 글을 색 갈래 표(huesOf — bestiary-design.py HUES + blonde · gold · silver …)로 읽음. 장면 칸에 `shade`, 기록에 남김
- tools/casual-plan.cjs — colorize(명세 5-1): 한 묶음 안 multi · 단색 반반(적은 쪽 먼저, 같으면 난수), 그 쪽 안에선 옛 규칙 「이미 쓴 묶음 뒤로」. shadeize: 그 세계 · 장소 금지 낱말 shade 거름(스팀펑크 · 솔라펑크 block_mustard 의 rust) → 묶음 안 같은 shade 없음 → 머리 갈래 hues 피함 → 앞 기록에서 덜 쓴 것 → 난수. check 에 「shade 는 그 묶음 것」. 새 묶음 en · line 은 세계 금지 낱말에 안 걸림
- tools/casual-index.cjs — 색 한글에 shade 한글까지(「투톤 대비 · 네이비 · 화이트」). 지금 색인은 그대로(built 말고 같음)
- 비율(그림 안 씀 · 파일 안 남김) — plan() 을 카드마다 세계 차례로(앞서 짠 묶음을 others 에 쌓아) 두 바퀴: 묶음 43 · 옷 색 컷 310 중 multi 49.4%, 짜는 순서별 45.5~50.0%(묶음별 40~57%). colorize 만 340 묶음: 50.1%, 순서별 49.6~50.6%. 1판 weight 2 는 지금 기록 위 첫 묶음에서 62%(새 묶음 넷이 「안 쓴 것」 이라 늘 먼저) → 반반 규칙으로 바꿈
- 기존 기록 767 장을 지금 조립기로 다시 지은 지시문이 바꾸기 전과 글자 하나 안 다름(앞뒤 대조). 새 묶음 넷 × shade 26 의 Outfit 줄을 뽑아 말 겹침 없음 확인
- tests/casual-plan.cjs — 묶음 16 · multi 다섯 · shade 수 · hues 갈래, 반반 · 쓴 multi 묶음 뒤로, (a) 새 묶음 line + shade en · 묶음 en 없음 · line 앞말 한 번 · shade 없으면 hash 로 늘 같은 글 · 옛 묶음 colorLine, (b) 머리 갈래 shade 피함(다 피하면 안 피함) · 금지 낱말 shade 거름 · 같은 shade 없음 · 검사, (c) colorFixed 옷엔 계획기 · 조립기 모두 색 없음
- 화면 — index.html 이 읽는 js 는 안 바뀜(생성기 색 고르기 없음) → ?v= 그대로

## 2026-12-07 · claude · 2안 색 — 덧색이 2안 안에서 묻히지 않게
- data/bestiary-design.json — 2안 colours_alt 17곳: 덧색이 2안 주색 · 둘째 색 · 금속과 같은 갈래였던 것(진홍 갑주에 짙은 빨강 센서, 흰 비단에 진주 흰 덧색 등)과 1안과 거의 같던 웬디고 메카(숯검정 갑주로 뒤집음) · 스핑크스 메카(1안 호박색 센서 그대로) 고침. 그림 있는 2안 · 1안은 안 건드림
- tools/bestiary-design.py — check 에 2안 덧색 ∩ 2안 주색 · 둘째 색 · 금속 = 없음 규칙, 1안 덧색에 「accents」 마디와 끝 with 마디를 함께 넣음
- tests/design.cjs — 망가뜨린 표 셋 더(2안 둘째 색 · 금속과 같은 덧색, 1안 끝 with 빛과 같은 덧색)

## 2026-12-07 · claude · 세계별 실루엣 표 늘리기 · 고른 그림 없는 안 다시 나누기

- 왜 — 사용자 「신수쪽은 설계를 따로하는데 그 기준값을 두고 분배하는거 아니야? 그 기준값이 부족하지않아?」. 실루엣이 세계마다 10~12 갈래뿐인데 신수 10 × 두 안 = 20 칸이라 모든 꼴이 두 번씩 쓰였다
- lib/look-bestiary.js — SIL 에 새 꼴 64: 전승 10(20) · 판타지 11(23) · 스팀펑크 11(22) · 사이버펑크 11(22) · 메카 10(20) · 솔라펑크 11(22). 겉모양(재단 · 길이 · 부피 · 겹 · 갑옷 덮는 자리)이 다른 것만, 태그는 신수 결 낱말 그대로, 노출 글은 옛 꼴과 같은 꼴. index.html `?v=3`
- tools/look-spread.py — `--respread [--dry]`: 실루엣만 다시 나눈다. 고른 그림이 있는 안(ours1 · ours2) 36 칸은 그대로, 전승은 옷 글에 맞춘 꼴(LORE_V1 · LORE_V2 — 청룡 1안 high_waist · 텐구 1안 pleated_divided · 유니콘 2안 sideless_surcoat · 봉황 2안 pleated_wrap, 옷 글은 그대로), 나머지는 홀로 쓰는 값은 두고 덜 쓴 것 · 결이 맞는 것으로(맞바꿔 결 합을 키움). 다시 돌리면 0
- data/bestiary-design.json — 46 칸의 실루엣이 바뀜(지시문은 Silhouette · Exposure 줄만). 세계마다 최다 2 → 스팀펑크 · 솔라펑크 1, 판타지 · 사이버펑크 · 메카는 고른 그림 둘이 같은 꼴이라 2(battle_mage · racer · aerial), 전승은 옷 글이 정한 꼴이라 2 그대로
- AGENTS.md — 실루엣 표 · 다시 나누기 규칙

## 2026-12-07 · claude · 세계컷 2안 색 구성을 1안과 다르게(같은 계열 안에서)

- 왜 — 사용자 「세계컷 설계 1,2 안의 색상 구성을 다르게 해줘. 삼국공방처럼」 → 「같은 계열 안에서 바꾸기」. 1 · 2안이 같은 `colours` 글을 써서 실루엣만 다르고 색이 같았다
- data/bestiary-design.json — 41 세계에 `worlds.<세계>.colours_alt` {main · rest · metal · accent · why}: 1안 색 계열 안에서 주색 · 금속 · 덧색을 모두 바꿨다(예 봉황 메카 진홍 · 금 갑주 → 흰 갑주 · 진홍 판 · 옅은 금 · 짙은 빨강 센서 빛). 우리 2안이 고른 그림인 19 세계(구미호 다섯 · 유니콘 셋 · 메두사 여섯 · 세이렌 둘 · 청룡 둘 · 스핑크스 전승)는 비워 두어 2안 그대로
- lib/prompt-bestiary.js — `coloursOf(W, 안)` 한 곳에서 2안 색 줄을 짓는다. 1안 지시문 60장은 글자 하나 안 바뀜(앞뒤 대조), 2안은 Colours 줄만 바뀜. index.html `?v=9`
- tools/bestiary-design.py — check 가 2안 색 구성을 본다: 주색 · 덧색 갈래가 1안과 겹치지 않음 · 금속 낱말이 다름 · 모든 색 · 금속 갈래가 1안 글 안 · 빈 칸은 고른 2안 그림이 있는 세계만
- tests/prompt-bestiary.cjs · tests/design.cjs — 1안 색 글 그대로 · 2안 색 줄 꼴, 망가뜨린 표 여섯 가지(빈 칸 · 같은 주색 · 같은 금속 · 같은 덧색 · 계열 밖 색 · 계열 밖 금속)
- AGENTS.md · IMAGE_RULES.md — 2안 색 구성 규칙

## 2026-12-07 · claude · 세계 의상 변형 · 일상컷 의상 꾸밈 되돌림

- lib/prompt-bestiary.js · lib/dex.js · tools/prompt-pack.cjs · index.html · IMAGE_RULES.md — 세계 화면 의상 변형 고르기 칸 빼기, data/casual-tree-v2.json · lib/casual-tree-v2.js · lib/prompt-casual-bestiary.js — 옛 꾸밈으로
- 왜 — 사용자 「일상컷, 세계컷 다 되돌리고」. 시험 그림(공방 화풍 · 2.6)에서 마감 문구가 그림에 안 드러나고, 새 꾸밈이 옛 꾸밈(outfit_style — 소재 · 입은 모양 · 핏 · 겹쳐 입기 · 장신구 · 무늬)을 밀어내 새 계획에 안 쓰였다. 위 두 gpt 칸은 기록으로 남긴다. 코스튬 재단 연결(같은 날 06:00)은 그대로

## 2026-12-07 · gpt · 세계 의상 구성과 마감 선택

- 프롬프트 조립기와 화면 — 세계 의상 변형을 선택하고 원문과 결과를 저장. 기존 설계·노출·인물·옛 기록 유지.
- `tools/prompt-pack.cjs`, `IMAGE_RULES.md` — 새 세계 작업 묶음의 자동 변형, 동일 엔진과 기록 재현. GPT 자유 설계에는 기준 의상 변형을 상속하지 않음.
- `lib/dex.js` — 세계 설계의 변형 고르개와 기기 저장. stage는 저장된 변형까지 재현해 대조.

## 2026-12-07 · gpt · 기본 의상을 유지하는 꾸밈과 저장 호환
- 의상별 보호 정보와 21개 마감·솔기·테두리·기존 부품 꾸밈을 연결했다. 새 계획은 최대 두 개(정체성 의상은 하나), 같은 축·부위 중복과 형태 변경을 제외한다.
- 새 ostyle 스냅샷에 의상 설명·특징·꾸밈 문구를 저장한다. 옛 기록은 유지하고 의상 변경 시 이전 꾸밈을 지운다.
- 기존 의상 목록·코스튬 후보는 보존했다. 공통 원본·동기화·검사 계약은 style-atelier/docs/OUTFIT_VARIATIONS.md.

## 2026-12-07 · gpt · 청룡 사이버펑크 세계컷 2번과 일상컷 12장 추가
- 그림 저장소 img/ · records/qinglong/ — 사용자가 고른 우리 1안 2번과 일상컷 1~11·90을 추가했다. 선택 세계컷을 참고했고 자유 설계·코스프레·원본 해시와 정사각형 크기 정규화를 기록했다. 기존 그림 삭제나 재생성 없이 WebP 품질 90으로 등록했다.
- .github/workflows/register-images.yml — 청룡 사이버펑크 등록 요청으로 도감과 일상컷 색인의 자동 갱신을 실행한다.
## 2026-12-07 · gpt · 청룡 메카 세계컷 2번과 일상컷 11장 추가
- 그림 저장소 img/ · records/qinglong/ — 선택한 2번(ours1)과 bestiary_cine_gloss 일상컷 1~11번을 추가했다. 90번은 팔이 세 개로 보이는 오류로 원본을 보존하고 사용자 선택 전까지 등록을 보류했다. 기존 이미지와 다른 작업을 보존했다.
- 생성 기록 — 1번은 이미지 미반환 bold 두 번·moderate 한 번 뒤 low 단계에서 생성했다. 완성된 이미지는 재생성하지 않았다. 1·4·8·9번은 원본을 보존하고 같은 비율로 1024×1024로 축소했다. 자유 설계 두 장과 코스프레 기록, 11장 묶음 검사와 참고 이미지 해시 검사를 통과했으며 계획과 달라진 구도·의상·소품은 review_notes에 남겼다.
- .github/workflows/register-images.yml — 기존 push 트리거로 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.


## 2026-12-07 · gpt · 청룡 스팀펑크 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/qinglong/ — 선택한 4번(ours2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 작업과 생성 원본을 보존하고 재생성하지 않았다.
- 생성 기록 — 13장 WebP 규격·12장 참고 이미지 및 원본 해시·자유 설계 두 장·콜롬비나 코스프레·일상컷 묶음 검사를 확인했다. 정사각형 1·7·9번은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 계획과 다른 구도·손 배치·동작·시계 숫자 및 5번의 부족한 원작 의상 표지는 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 코스튬 재단과 실제 의상 후보 연결
- data/game-cosplay.json · data/anime-cosplay.json · data/casual-tree.json · data/casual-tree-v2.json — 활성 재단 21개·실제 의상 후보 65개와 특징 동기화. 일반 의상은 그대로, 이전 수영복 세 재단은 기존 기록에 유지.
- lib/cosplay-outfits.js · lib/casual-tree-v2.js · tools/casual-plan.cjs — 실제 의상 먼저 선택해 자세·상황 검사, 씨앗과 사용 이력에 따른 후보 선택, 스냅샷 저장과 옛 기록 호환. 세계별 표현에 맞는 후보만 선택.
- lib/prompt-casual-bestiary.js · tools/casual-index.cjs — 선택한 의상 모양을 프롬프트에 사용하고 원작 색·무늬·상징 소품을 유지. 기록에 의상 후보 표시.
- tests/casual-plan.cjs · tests/casual-tables.cjs — 여섯 세계 계획과 일상컷 표 검사 통과.

## 2026-12-07 · gpt · 메두사 솔라펑크 보류 일상컷 5번 등록
- 그림 저장소 img/ · records/medusa/ — 사용자 「5번 그냥 올려줘」에 따라 큰 뱀 머리장식이 남은 기존 코난 코스프레 5번을 그대로 등록했다. 원본 픽셀과 해시를 확인했고 수정·재생성하지 않았다. 기록에 이전 보류 사유와 사용자 승인을 함께 보존했다.
- .github/workflows/register-images.yml — 기존 push 트리거로 도감과 일상컷 색인을 자동 갱신한다. 기존 11장과 다른 작업은 보존한다.


## 2026-12-07 · gpt · 메두사 판타지 일상컷 2번 보류 해제와 등록
- 그림 저장소 img/ · records/medusa/fantasy-casual2.bestiary_cine_gloss-ui.json — 사용자 「2번 올려줘」 요청에 따라 보류했던 생성본을 그대로 WebP 품질 90으로 등록했다. 뱀처럼 보이는 머리·현대 가열대 표현의 검토 기록을 유지했고 재생성·기존 파일 삭제 없이 추가했다.
- .github/workflows/register-images.yml — 2번 추가 등록 요청 주석으로 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 메두사 스팀펑크 일상컷 5번 보류 해제
- 그림 저장소 img/medusa_steampunk_bestiary_cine_gloss_f_casual5.webp · records/medusa/steampunk-casual5.bestiary_cine_gloss-ui.json — 사용자 「5번 올려줘」에 따라 보류한 생성 원본을 그대로 등록했다. 큰 머리장식 차이와 사용자 승인을 기록했고 재생성·기존 파일 삭제는 하지 않았다.
- .github/workflows/register-images.yml — 추가 등록 요청 주석으로 도감·일상컷 색인 자동 등록을 실행한다.

## 2026-12-07 · gpt · 게임·애니 전체 코스튬의 캐릭터별 제한 해제
- data/game-cosplay.json · data/anime-cosplay.json — 남아 있던 게임 1명·애니 20명의 modest 지정을 제거하고 게임공방 원본과 동기화. 현재 규칙과 과거 이력을 구분.
- AGENTS.md — 모든 코스튬에 일반 규칙을 적용하는 현재 정책과 재단 분류 필드의 차이를 명시.
- tests/cosplay-catalog.cjs — 전체 목록에 제한 지정이 없고 원본과 사본이 일치하는지 검사.

## 2026-12-07 · gpt · 청룡 판타지 세계컷 2번과 일상컷 12장 추가
- 그림 저장소 img/ · records/qinglong/ — 선택한 2번(ours1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존했으며 생성된 이미지는 재생성하지 않았다.
- 생성 기록 — 13장 파일명·규격과 12장 참고 이미지 해시, 자유 설계 두 장·긴토키 코스프레·일상컷 묶음 검사 통과. 6·7·90번은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 3번 최초 요청은 이미지 없이 거절되어 같은 지시문으로 한 번 더 요청했다. 계획 대비 구도·자세·의상·소품 차이는 generation.review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 세이렌 솔라펑크 세계컷 2번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택한 2번(ours1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존했으며 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·WebP 규격·자유 설계 두 장·마리아 코스프레·일상컷 묶음 검사를 확인했다. 정사각형 2·7·8·90번은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 계획과 다른 구도·손 배치·의상·소품은 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · gpt · 세이렌 메카 6번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택한 6번(gpt2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존하고 생성된 이미지는 재생성하지 않았다.
- 생성 기록 — 13장 WebP 규격·12장 참고 이미지 해시·자유 설계 두 장·일상컷 묶음 검사 통과. 정사각형 2·3·90번은 원본 1254×1254를 보존하고 1024×1024로 비율 유지 축소했다. 5번 알바티니 코스프레의 원작 의상 재현 차이와 다른 컷의 구도·장비·표정 차이를 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 한글 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · claude · 도감에 다른 공방 도감 기능 옮기기(뒤로 가기 · 새 그림 · 목록형 · 거르기 · 크게 보기)
- lib/dex.js — 뒤로 가기: 목록 → 신수만 한 칸 쌓고 세계 탭 · 넘기기는 갈아 끼운다. 크게 보기도 한 칸 쌓아 뒤로 가기가 그것만 닫는다. 뒤로 단추는 목록에서 왔으면 브라우저 뒤로, 목록 스크롤은 돌아오면 그 자리.
- lib/dex.js — 새 그림(img.json added 가 오늘 · 어제이고 크게 보기로 안 연 것, bestiary_seen_v1): 카드 · 세계 탭 · 칸에 「새」, 새 그림만 거르기, 최근 등록 띠(7일, 신수 · 세계 묶음 24), 다 봤음.
- lib/dex.js — 목록형(세계 여섯 칸 + 일상컷 펼치기) · 작은 카드 · 화풍(새 화풍 먼저 · 화풍마다 · 모든 판) · 보기(세계 + 일상 · 세계 그림만 · 일상컷만) · 찾기 · 지역 · 세계 · 그림(전체 보기 · 있는 것 · 없는 것 · 새 그림만) — 목록 주소 + bestiary_dex_v1 에 기억. 머리 · 카드에 세계 그림 x/60 · 일상컷 수.
- lib/dex.js — 크게 보기: 꽉 채우기(기억) · 확대 2.5배(끌어 옮기기 · 두 번 눌러 켜고 끔 · Esc 는 확대부터), 끝에서 다음 세계 → 다음 신수로 넘어간다.
- lib/fresh.js(원소 공방 사본) · lib/workspace-theme.js(밤 · 낮 바탕) · lib/patch.js 를 붙였다 — 새 판 띠, 바탕 바꾸기 단추, 목록 아래 「바뀐 것 보기」.
- lib/words.js · lib/bestiary.css · index.html(?v= 올림) · tests/screen.cjs — 새 말 · 모양 · 검사.

## 2026-12-07 · gpt · 세이렌 판타지 세계컷 2번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택한 2번(ours1)과 일상컷 1~11·90번을 추가했다. 기존 이미지를 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·WebP 규격·자유 설계·북두 코스프레·묶음 검사 통과. 정사각형 1·2·8·9번은 원본을 보존하고 1024×1024로 축소했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.
## 2026-12-07 · gpt · 세이렌 사이버펑크 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택 4번(ours2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 이미지와 다른 작업을 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·자유 설계 둘·베라모드 겨울 코스프레·규격과 묶음 검사를 확인했다. 정사각형 2·6·90번 원본을 보존하고 비율 유지로 1024×1024로 축소했다. 계획 대비 자세·의상·장신구·구도 차이와 5번 시계 숫자는 review_notes에 남겼다.
- .github/workflows/register-images.yml — 기존 push 트리거로 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 등록기가 쓴 작업용 사본을 복원한 뒤 커밋한다.


## 2026-12-07 · gpt · 세이렌 스팀펑크 5번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택한 5번(gpt1) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했으며 생성 후 재생성은 하지 않았다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 두 장·여왕 탈란지 트레이닝 코스프레·일상컷 묶음 검사를 확인했다. 정사각형 4·7·90번은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 사건에 따른 자세·구도·소품 차이를 review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행하여 도감과 일상컷 한글 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 세이렌 전승 세계컷 5번과 일상컷 12장 추가
- 그림 저장소 img/ · records/siren/ — 선택한 5번(gpt1) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 이미지와 다른 작업을 보존했다.
- 생성 기록 — 참고 이미지 해시·자유 설계 두 장·미아 그레이메인 코스프레·일상컷 묶음과 규격 검사 통과. 정사각형 3·4번은 원본 1254×1254를 보존하고 1024×1024로 비율 유지 축소했다. 자세·의상·소품 차이는 generation.review_notes에 남겼다. 코스프레는 첫 거절 후 동일 지시문 두 번째 시도에서 생성됐으며 생성된 이미지는 재생성하지 않았다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.


## 2026-12-07 · gpt · 텐구 전승 일상컷 11번 손과 주전자 오류 수정
- 그림 저장소 img/ · records/tengu/ — 사용자 요청으로 보류했던 11번을 수정 재생성해 추가했다. 오른손의 주전자 손잡이 접촉과 왼손의 가운 잡기를 확인했고 탁자 위 큰 부채를 작은 귀걸이 표지로 바꿨다. 기존 원본은 보존했다.
- 생성 기록 — 실제 수정 지시문·편집 참고 이미지 해시·수정본 해시와 사용자 승인 내용을 남겼다. 세계컷 참조 해시·1024×1536 규격·일상컷 묶음 검사를 확인했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 도감과 일상컷 색인 자동 갱신을 실행한다.

## 2026-12-07 · gpt · 피닉스 전승 최신 1안과 일상컷 12장 추가
- 그림 저장소 img/ · records/phoenix/ — 최신 설계 시트에서 선택한 1번(ours1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 이미지와 다른 작업을 보존했고 생성 뒤 재생성하지 않았다.
- 생성 기록 — 자유 설계 두 장·티치엘 쥬스피앙 라텍스 코스프레·묶음 검사·13장 WebP 규격·12장 참고 이미지 해시를 확인했다. 정사각형 3·6·9·90번은 1254×1254 원본을 보존하고 1024×1024로 비율 유지 축소했다. 구도·의상·표정·코스프레 표현 차이는 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 스핑크스 전승 새 설계 3번과 일상컷 12장 추가
- 그림 저장소 img/ · records/sphinx/ — 새 설계 시트에서 선택한 3번(ours2) 세계컷과 일상컷 1~11·90번을 추가했다. 기존 작업과 이미지는 보존했고 생성 뒤 임의 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 둘·에밀리아 예복 코스프레 계획 기록·일상컷 묶음 검사를 확인했다. 정사각형 3·7번은 원본을 보존하고 비율 유지로 1024×1024로 축소했다. 계획과 다른 자세·구도·의상·장신구는 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. data/img.json은 직접 수정하지 않는다.

## 2026-12-07 · claude · 어두운 피부 — 도톰한 입술 · 붉은 입술 말 막기
- 사용자 「어두운톤 계열 피부일때는 도톰한입술과 붉은 립스틱 느낌은 안하는게 좋을거 같아. 이거는 다른 곳도 마찬가지야」 — 공방 공통 규칙: 어두운 피부(bronze · deep_brown / pkm deep · bronze / 신수는 피부 글)엔 도톰한 입술 · 붉은 립 없음
- tools/bestiary-design.py — 피부 글이 deep-brown · dark-brown · bronze · ebony · umber … 이면 입술 soft_full · heart, 입술 색 · 화장의 입술 말에 red · crimson · coral · berry · wine · plum … 을 막는다(옛 피닉스 설계를 넣으면 일곱 건이 걸린다 — 지금 표는 0)
- AGENTS.md 4절 — 규칙 한 줄

## 2026-12-07 · gpt · 서큐버스 전승 1번과 일상컷 등록 요청
- .github/workflows/register-images.yml — 세계컷 ours1과 일상컷 1~11·90 등록 및 한글 색인 생성을 실행하도록 등록 요청 기록. 그림은 별도 저장소에 보관하며 도감 데이터는 자동 등록이 작성한다.

## 2026-12-07 · claude · 피닉스 · 스핑크스 다섯 세계도 전승 손질에 맞춤
- 사용자 「다른 세계도 맞춰줘」
- data/bestiary-design.json 피닉스 판타지 · 스팀펑크 · 사이버펑크 · 메카 · 솔라펑크 — skin 진한 갈색 → 세계마다 결이 다른 골든베이지 태닝(얼굴 · 몸 한 톤, 판타지는 샴페인 윤기 · 사이버펑크는 차가운 샴페인 광), lip 코랄 · 웜핑크 → 옅은 로즈베이지 갈래, lips soft_full → soft_medium(판타지 · 스팀펑크 · 사이버펑크), makeup 금빛 눈두덩 · 진한 날개 라인 → 얇은 라인 · 옅은 광(메카는 그대로), 사이버펑크 light 「피부에 따뜻한 빛」 → 금 장식에
- data/bestiary-design.json 스핑크스 — 둥근 얼굴 셋 바꿈(스팀펑크 long · 사이버펑크 diamond · 메카 oval), build 다섯 세계 모두 「작고 단정한 머리」, mark 의 콜 → 속눈썹 · 주근깨(콜은 makeup 한 곳만), makeup 굵은 콜 날개 · 금 라이너 날개 → 가는 콜 · 은은한 눈두덩(판타지 · 스팀펑크 · 사이버펑크)
- 검사: bestiary-design check 통과, 다섯 세계 1안 지시문 Face · Makeup 줄 확인

## 2026-12-07 · claude · 피닉스 · 스핑크스 전승 설계 손질(얼굴 · 화장 · 피부 · 체형 균형)
- 사용자 전승 세계컷 1–6 을 보고 「피닉스는 입술 옅은 로즈베이지 · 윤곽 부드럽게, 이 안 보이는 작은 미소, 금빛 줄이고 얇은 아이라인 … 밝은 피부를 햇볕에 태운 골든베이지 · 어깨 · 쇄골 · 허벅지 샴페인빛 윤기 · 얼굴도 같은 톤」, 「스핑크스는 얼굴은 크게 나오고 화장도 진한데 체형은 작아」
- data/bestiary-design.json 피닉스 — expression 「a small, closed-lip smile, her teeth hidden」(모든 세계), 전승 person.lips soft_full → soft_medium · lip pale rose-beige · skin 골든베이지 태닝(얼굴 · 몸 한 톤 · 샴페인 윤기), makeup 얇은 아이라인 · 옅은 눈두덩 · 부드러운 입술 윤곽, light 「피부에 불빛」 → 피부는 골든베이지 그대로
- data/bestiary-design.json 스핑크스 전승 — body petite_curvy → tall_curvy, face_shape round → oval, build 에 작고 단정한 머리, mark 콜 → long dark lashes, makeup 가는 콜 · 은은한 브론즈, traits 의 「관자놀이까지 굵은 콜」 뺌, hair_care 턱선 일자 앞머리 → 쇄골 아래 가는 앞 가닥
- 검사: bestiary-design check 통과, 전승 1 · 2안 지시문을 뽑아 새 글 확인. 그린 그림은 그대로(다시 그리기는 사용자가 정한다)

## 2026-12-07 · gpt · 웬디고 전승 세계컷 6번과 일상컷 12장 추가
- 그림 저장소 img/ · records/wendigo/ — 선택 6번(gpt2) 세계컷과 일상컷 1~11·90번을 추가했다. 기존 그림과 다른 작업은 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 두 장·멀린 코스프레·일상컷 묶음 검사를 확인했다. 정사각형 두 장은 원본을 보존하고 비율 유지로 1024×1024로 축소했다. 계획 대비 구도·체형·의상·동작 차이를 generation.review_notes에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행하여 도감과 일상컷 색인을 자동 갱신한다.


## 2026-12-07 · claude · 일상 나무 모듈 사본 맞춤(사건 자세)
- lib/casual-tree-v2.js — 네 공방과 같은 사본으로(eventPose · eventRepose 추가 — 사건 행동에 맞게 계획 자세를 다시 잡는 길). 신수 계획기는 아직 부르지 않는다.



## 2026-12-07 · gpt · 텐구 전승 세계컷 6번과 일상컷 11장 추가
- 그림 저장소 img/ · records/tengu/ — 선택한 6번(gpt2) 세계컷과 일상컷 1~10·90번을 추가했다. 11번은 주전자를 잡는 손이 보이지 않아 원본·지시문·기록을 보존하고 등록을 보류했다. 기존 작업을 보존했고 생성 후 재생성은 하지 않았다.
- 생성 기록 — 기준 이미지 해시·규격·자유 설계 두 장·라마트라 코스프레·일상컷 묶음을 확인했다. 정사각형 2·8·90번은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 계획과 다른 자세·구도·장신구 표현은 review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 청룡 전승 세계컷 5번과 일상컷 12장 추가
- 그림 저장소 img/ · records/qinglong/ — 선택한 5번(gpt1) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했다.
- 생성 기록 — 참고 그림 해시·규격·자유 설계 두 장·베요네타 코스프레·일상컷 묶음 검사 통과. 3·4·9번은 1254×1254 원본을 보존하고 1024×1024로 비율 유지 축소했다. 3번은 최초 차단 후 동일 지시문 재시도로 성공했다. 생성된 컷은 재생성하지 않았으며 자세·구도·소품의 차이는 generation.review에 기록했다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 메두사 솔라펑크 세계컷 3번과 일상컷 11장 추가
- 그림 저장소 img/ · records/medusa/ — 선택 3번(ours2) 세계컷과 일상컷 1~4·6~11·90번을 추가했다. 코스프레 5번은 원래 큰 뱀 머리장식이 남아 원본·지시문·기록을 보존하고 등록을 보류했다. 생성 후 임의 재생성은 하지 않았다.
- 생성 기록 — 일상컷 묶음 검사·참고 이미지 해시·규격·자유 설계 둘·코난 코스프레 계획 기록을 확인했다. 정사각형 네 장은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 자세·구도·사건과 계획의 차이는 review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. 기존 화풍과 다른 작업은 보존한다.

## 2026-12-07 · gpt · 메두사 메카 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/medusa/ — 선택한 4번(ours2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 이미지와 다른 작업은 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·자유 설계 두 장·장거한 예복 코스프레·규격·묶음 검사를 확인했다. 정사각형 2·4·7번은 1254×1254 원본을 보존하고 1024×1024로 비율 유지 축소했다. 자세·의상·구도 차이와 90번의 뱀 접촉 지시문 상충은 generation.review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 메두사 사이버펑크 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/medusa/ — 선택한 4번(ours2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 두 장·케리건 겨울 코스프레·일상컷 묶음을 검사했다. 정사각형 2·3번은 1254×1254 원본을 보존하고 비율 유지로 1024×1024로 축소했다. 계획과 다른 자세·프레이밍·의상·사건 표현은 generation.review에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 data/img.json · data/casual-index.json을 자동 갱신한다.

## 2026-12-07 · gpt · 메두사 스팀펑크 세계컷 4번과 일상컷 11장 추가
- 그림 저장소 img/ · records/medusa/ — bestiary_cine_gloss 세계컷 4번(ours2)과 일상컷 1~4·6~11·90번을 추가했다. 5번은 코스프레에서 제외해야 할 원래 큰 뱀 머리장식이 남아 원본·지시문·기록을 보존하고 등록을 보류했다. 생성 후 임의 재생성은 없었다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 두 장·루크레치아 크레센트 코스프레 기록·일상컷 묶음 검사를 확인했다. 정사각형 다섯 장은 원본을 보존하고 1024×1024로 비율 유지 축소했다. 자세·구도 차이는 review_notes에 남겼다.
- .github/workflows/register-images.yml — 등록 확인 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다. 기존 그림과 다른 작업은 보존한다.

## 2026-12-07 · gpt · 메두사 판타지 세계컷 6번과 일상컷 11장 추가
- 그림 저장소 img/ · records/medusa/ — 선택한 6번(gpt2) 세계컷과 일상컷 1·3~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했다. 2번은 뱀처럼 보이는 머리·현대 가열대 표현 때문에 사용자 결정 전 등록을 보류했고 원본은 보존했다.
- 생성 기록 — 자유 설계·코스프레 계획 검사, 이미지 규격·참고 이미지 해시 확인. 3·9번은 1254×1254 원본을 보존하고 1024×1024로 비율 유지 축소했다. 자세·구도·소품·코스프레 충실도 차이를 review_notes에 기록했고 생성 후 재생성은 하지 않았다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 메두사 전승 세계컷 1번과 일상컷 12장 추가
- 그림 저장소 img/ · records/medusa/ — 선택 1번(ours1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존했고 생성 후 재생성하지 않았다.
- 생성 기록 — 참고 이미지 해시·자유 설계 두 장·모나 겨울 코스프레·규격과 일상컷 묶음을 검사했다. 정사각형 2·4·6·90번은 1254×1254 원본을 보존하고 1024×1024로 비율 유지 축소했다. 계획과 다른 자세·의상·소품·구도는 각 generation.review에 남겼다.
- .github/workflows/register-images.yml — 등록 확인 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 등록한다.

## 2026-12-07 · gpt · 유니콘 솔라펑크 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — 선택 4번(ours2) 세계컷과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존했고 임의 재생성은 하지 않았다.
- 생성 기록 — 자유 설계 두 장·키스기 히토미 코스프레·기준 이미지 해시·규격·일상컷 묶음 검사를 확인했다. 정사각형 3·9번은 1254×1254 원본을 보존하고 1024×1024로 축소했다. 계획과 다른 자세·소품·표정은 각 generation.review에 남겼다.
- .github/workflows/register-images.yml — 등록 요청 주석으로 기존 push 트리거를 실행해 data/img.json · data/casual-index.json을 자동 갱신한다.

## 2026-12-07 · gpt · 유니콘 메카 세계컷 3번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — 선택한 3번(ours2)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 그림과 다른 작업은 보존했고 생성 후 재생성은 없었다.
- 생성 기록 — 참고 이미지 해시·규격·자유 설계 두 장·힘멜 코스프레와 묶음 검사를 통과했다. 정사각형 세 장은 비율 유지 축소했고 사건 우선 자세·코스프레 재단 차이는 generation.review에 남겼다.
- .github/workflows/register-images.yml — 등록 확인 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 유니콘 사이버펑크 세계컷 6번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — bestiary_cine_gloss 세계컷 6번(gpt2)과 일상컷 1~11·90을 추가했다. 기존 이미지와 다른 작업을 보존했고 생성된 이미지는 재생성하지 않았다.
- 생성 기록 — 참고 그림 해시·자유 설계·코스프레·규격·일상컷 묶음을 검사했다. 정사각형 2·6·8·90번은 원본 1254×1254를 보존하고 1024×1024로 비율 유지 축소했다. 3번은 명상 대신 사슴에게 손을 내미는 모습으로 생성되어 기록에 남겼다.
- .github/workflows/register-images.yml — 기존 push 트리거로 도감과 일상컷 색인을 자동 등록하도록 이번 작업의 등록 확인 주석을 추가했다.

## 2026-12-07 · gpt · 유니콘 스팀펑크 세계컷 1번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — bestiary_cine_gloss 세계컷 1번(ours1)과 일상컷 1~11·90번을 추가했다. 기존 그림과 다른 작업을 보존했고 생성 후 재생성은 없었다.
- 생성 기록 — 자유 설계 두 장·중운 성인 여성 코스프레·참고 이미지 해시·규격·일상컷 묶음 검사 통과. 90번은 1254×1254 원본을 화면비 유지로 1024×1024로 축소했다.
- .github/workflows/register-images.yml — 등록 확인 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 유니콘 판타지 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — bestiary_cine_gloss 세계컷 4번(ours2)과 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했고 생성 후 재생성은 없었다.
- 생성 기록 — 자유 설계 두 장·타마요 코스프레·참고 그림 해시와 규격을 검사했다. 정사각형 세 장은 비율을 유지해 1024×1024로 축소했다. 계획 대비 자세·의상·조명·프레이밍 차이는 각 기록 generation.review에 남겼다.
- .github/workflows/register-images.yml — 이번 등록 확인용 주석으로 기존 push 트리거를 실행해 data/img.json · data/casual-index.json을 자동 갱신한다.

## 2026-12-07 · gpt · 구미호 솔라펑크 세계컷 1번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — 사용자 첨부로 고른 1번(ours1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 작업은 보존했고 생성 후 재생성은 없었다. 정사각형 3장은 화면비 유지 축소로 규격을 맞췄다.
- 생성 기록 — 자유 설계 두 장·요루이치 코스프레·참고 이미지 해시·규격과 묶음 검사를 확인했다. 4·5번의 서 있는 자세, 7번 뜨개질 등 계획과 다른 사건 우선 표현은 review_notes로 남겼다.
- .github/workflows/register-images.yml — 등록 확인 주석으로 기존 push 트리거를 실행해 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 구미호 메카 세계컷 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — 선택한 새 화풍 세계컷 4번(ours2)과 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업은 보존했으며 생성 후 재생성하지 않았다.
- 생성 기록 — 기준 이미지 해시·자유 설계 두 장·슬라임 코스프레·규격과 묶음 검사 통과. 정사각형 5장은 화면비를 유지해 1024×1024로 축소했다. 일부 컷의 긴 묶음머리와 장갑처럼 보이는 옷 디테일은 검토 메모에 남겼다.
- .github/workflows/register-images.yml — 이번 등록 확인 주석을 추가해 기존 push 트리거로 도감과 일상컷 색인을 자동 갱신한다.

## 2026-12-07 · gpt · 구미호 사이버펑크 새 화풍 4번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — 선택 4번(ours2) 세계컷과 일상컷 1~11·90번을 추가했다. 원본·지시문을 보존했고 임의 재생성은 하지 않았다. 정사각형 4·7번은 원본을 남기고 규격에 맞게 축소했다.
- data/img.json · data/casual-index.json — 기존 자동 등록 워크플로가 세계컷과 일상컷 12장·설명 색인을 등록했고 Pages 배포 성공을 확인했다. 등록 데이터는 직접 편집하지 않았다.

## 2026-12-07 · gpt · 구미호 스팀펑크 새 화풍 5번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — 사용자 선택 세계컷 5번(gpt1)과 bestiary_cine_gloss 일상컷 1~11·90번을 추가했다. 기존 화풍과 다른 작업을 보존했다. 자유 설계 두 장·키라라 의상 코스프레·참고 이미지 해시·규격을 검사했고 생성 후 재생성은 없었다. 정사각형 네 장은 원본 내용을 유지해 1024×1024로 축소했다.
- .github/workflows/register-images.yml — 이번 등록 확인용 주석을 추가해 기존 push 트리거로 등록 워크플로를 실행한다. 워크플로가 data/img.json · data/casual-index.json을 갱신한다. 세계컷 선택 시트와 일상컷 보고 시트 두 장, 작업 체크포인트를 제공한다.


## 2026-12-07 · gpt · 구미호 판타지 세계컷 3번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — bestiary_cine_gloss 세계컷 3번(ours2)과 일상컷 1~11·90번을 추가했다. 이전 화풍과 다른 작업을 보존했다. 생성 후 재생성은 없었다.
- 생성 기록 — 자유 설계 두 장·벤처 코스프레·참고 이미지 해시·규격·일상컷 묶음 검사를 통과했다. 3·90번은 생성된 1254×1254 이미지를 화면비 유지로 1024×1024로 축소했다.
- .github/workflows/register-images.yml — 등록 확인용 주석만 추가해 기존 push 트리거로 도감 자동 등록과 일상컷 색인을 갱신한다.

## 2026-12-07 · gpt · 유니콘 전승 세계컷 5번과 일상컷 12장 추가
- 그림 저장소 img/ · records/unicorn/ — bestiary_cine_gloss 세계컷 5번(gpt1)과 일상컷 1~11·90번을 추가했다. 기존 화풍·기존 작업은 보존했고 생성 후 재생성은 없었다. 정사각형 3장은 화면비를 유지해 1024×1024로 축소했다.
- 생성 기록 — 자유 설계 두 장·시카마루(성인) 코스프레·참고 이미지 해시·규격·일상컷 묶음 검사 통과. 9번 숨기 컷의 모자 아래 작은 뿔 끝은 검토 메모에 남겼다.
- .github/workflows/register-images.yml — 이번 등록 확인용 주석만 추가해 기존 push 트리거로 도감 자동 등록과 일상컷 색인을 갱신한다.

## 2026-12-06 · gpt · 구미호 판타지 새 화풍 작업 취소
- 그림 저장소 img/gumiho_fantasy_bestiary_cine_gloss_f.webp · records/gumiho/fantasy.bestiary_cine_gloss-ui.json — 사용자 중지·삭제 요청으로 이번 작업의 세계컷과 생성 기록을 삭제했다. 세계 시안 6장·생성된 일상컷 8장·시트·체크포인트와 계획 예약을 정리하고 작업 잠금을 해제했다. 기존 화풍 이미지와 다른 작업은 보존했다.

## 2026-12-06 · claude · 메두사 · 서큐버스 세계마다 머리색 넓히기
- data/bestiary-design.json — 메두사(청동 갈색) · 서큐버스(와인 빨강) person.hair 를 세계마다 확실히 다른 색으로(사용자 「응 그 둘도 넓혀줘」). 전승은 그대로, 그 세계 옷 색에서 — 메두사 앤티크 금 · 짙은 숲초록 · 애시드 초록 · 건메탈 회색 · 연한 세이지, 서큐버스 장밋빛 분홍 · 까마귀 검정 · 전기 보라 · 로즈골드 · 연한 자두

## 2026-12-06 · claude · 검은 머리 신수 넷 세계마다 머리색 넓히기
- data/bestiary-design.json — 구미호 · 텐구 · 스핑크스 · 청룡 person.hair 겉색을 검정 · 푸른검정 언저리에서 세계마다 확실히 다른 색으로(사용자 「검정은 저렇게해도 푸른검정 정도빼면 다 검은색이라」). 전승은 검정 그대로, 검정은 많아야 한 세계 더(텐구 사이버펑크). 색은 그 세계 옷 색(colours)과 어울리게, 한 세계 안 다른 신수와 겹치지 않게

## 2026-12-06 · claude · 머리 손질 글에서 머리색 말 빼기
- data/bestiary-design.json — 사이버펑크 일곱(구미호 · 세이렌 · 피닉스 · 스핑크스 · 텐구 · 웬디고 · 서큐버스) hair_care 의 색 말(silver forelock · violet tips · gold streak …)을 뺐다 — 머리색은 이제 세계마다 person.hair 가 정해서, 손질 글의 색이 겉 · 안쪽 색과 어긋났다

## 2026-12-06 · claude · 신수 그 사람을 세계마다 조금씩 다르게(공통은 여섯 칸)
- data/bestiary-design.json — 공통은 look.age · hair_feature(「{main} … {accent}」 머리 특징 틀) · personality · expression · people · avoid_face 만(사용자 「나이랑 머리특징(안쪽에 색처럼), 성격, 기본표정,얼굴계통, 얼굴금지 값만 남기고, 나머지 설계는 세계별로 조금씩 다르게」). 얼굴 다섯 칸 · 몸 · 눈색 · 입술 · 피부 · 표 · 체격 · 머리색(겉 · 안쪽)은 worlds.<세계>.person — 전승은 옛 값, 다섯 세계는 얼굴 두 칸(돌아가며) · 몸이 전승과 다르고 안쪽 색도 세계마다(「머리특징 안쪽색도 다르게」)
- lib/prompt-bestiary.js — personOf · hairOf, 얼굴 · 몸 · 머리 줄을 그 세계 person 에서
- lib/dex.js · lib/bestiary.css · index.html — 얼굴 칸을 세계 탭 안으로(그 세계의 얼굴 · 몸), ?v 올림
- tools/look-spread.py — 세계마다 그 사람 나누기(전승 바탕 · 두 칸 바꿈 · 한 세계 안 셋 넘게 닮지 않게 · 홑꺼풀은 동쪽만)
- tools/bestiary-design.py · tests/design.cjs — person 칸 · 세계 안 닮음 · 머리색 겹침 · 전승과 똑같은 세계 · 옛 꼴 칸 검사
- tools/prompt-pack.cjs · tests/prompt-bestiary.cjs — hair_feature · 그 세계 얼굴 · 머리색
- AGENTS.md · IMAGE_RULES.md · docs/GPT_WORLD.md — 같은 사람 규칙을 새 꼴로

## 2026-12-06 · gpt · 구미호 전승 일상컷 5번 해부학 오류 수정
- 그림 저장소 img/ · records/gumiho/lore-casual5.bestiary_cine_gloss-ui.json — 사용자 요청으로 다리·구두 세 개를 두 개로 바로잡고 어깨·가슴·골반의 비틀림을 수정했다. 수정 지시문과 이전 PNG 해시를 기록했고 이전 이미지는 Git 이력에 보존했다.
- 보고용 일상컷 시트 A · 체크포인트 — 5번 수정본으로 갱신했다. 다른 일상컷과 등록 파일명은 유지했다.

## 2026-12-06 · gpt · 구미호 전승 새 화풍 3번과 일상컷 12장 추가
- 그림 저장소 img/ · records/gumiho/ — bestiary_cine_gloss 세계컷 3번(ours2)과 일상컷 1~11·90번을 추가했다. 기존 bestiary_paint_gloss 파일과 다른 작업은 보존했다.
- 도감 등록 — 그림 등록 워크플로로 data/img.json · data/casual-index.json을 갱신한다. 자유 설계 두 장·엘리스 코스프레·참고 이미지 해시와 규격을 검사했고 생성 후 재생성은 없었다.

## 2026-12-06 · claude · 아홉 신수 세계마다 머리 손질 · 낱말 한도 1050 확정
- data/bestiary-design.json — 아홉 신수 × 여섯 세계 hair_care(사용자 「머리 손질 칸도 넣어줘. 빼먹었네」). 머리 장식 표지(head)가 있는 이마 · 정수리는 비우고 옆머리 · 목덜미 · 끝 쪽으로, 전승은 hair_note 와 겹치지 않게
- tests/prompt-bestiary.cjs · tools/prompt-pack.cjs — 한도 1050 그대로(사용자 「지시문 한도는 올려줘」), 가장 긴 것 992

## 2026-12-06 · claude · 아홉 신수 세계마다 화장 · 피부 표시 · 기운
- data/bestiary-design.json — 유니콘 · 메두사 · 세이렌 · 청룡 · 피닉스 · 스핑크스 · 텐구 · 웬디고 · 서큐버스 × 여섯 세계 makeup · skin_mark · aura(사용자 「이물공방쪽 나머지 아홉 이물들도 화장,피부표시, 기운칸도 넣어줘」). 화장은 연한 입술 · 눈가 푸른 기 없음, 피부 표시는 피부 위 선 · 문신, 기운은 그 세계판(전승 — 별빛 · 안개 · 모래, 판타지 — 룬 빛, 스팀펑크 — 김 · 불티, 사이버펑크 — 홀로 빛, 메카 — 에너지 · 열기, 솔라펑크 — 꽃가루 · 빛 알갱이)
- tests/prompt-bestiary.cjs · tools/prompt-pack.cjs — 낱말 한도 950 → 1050(가장 긴 우리 글 피닉스 전승 983)
- IMAGE_RULES.md — 「세계마다 조금 다른 그 사람」 줄을 열 신수로

## 2026-12-06 · claude · 나이 열쇠 look.age — 삼국 · 원소 · 도시와 같은 저장, 구미호 · 서큐버스 열아홉
- data/bestiary-design.json — 글 age 칸을 없애고 look.age 열쇠로(사용자 「공방마다 나이저장방식도 통일해줘. 삼국,원소,도시 쪽에 맞추면 돼」). 구미호 · 서큐버스 nineteen(age_note — 「신수쪽 구미호,서큐버스는 우선 19세 성인으로」), 나머지는 ages 로 — 유니콘 · 청룡 동안, 메두사 · 세이렌 · 텐구 20대 초반, 스핑크스 · 웬디고 20대 중반, 피닉스 20대 후반
- lib/look-bestiary.js — AGE 표(core v15 FACE_DESIGN.age 글, early_20s 만 삼국 · 도시처럼 「early twenties — an adult face」)
- lib/prompt-bestiary.js — Age 줄이 AGE[look.age], 빠진 칸 검사에 look.age
- tools/bestiary-design.py — 새 명령 ages(몫 20 · 20 · 25 · 20 · 15%, age_note 는 그대로, 지금 나이 차례 · 해시, 다시 돌리면 0), check 가 look.age 열쇠 · adult 글을 본다
- tests/design.cjs · tests/prompt-pack.cjs — 나이 열쇠 꼴로. AGENTS.md 나이 줄. index.html ?v

## 2026-12-06 · claude · 밤 컷의 빛 — 세계 분위기는 그대로, 실제 빛은 시간대 · 날씨
- data/bestiary-casual.json — 솔라펑크 guard 에서 「sunlit」 을 빼고 「clean, green and hopeful」 + 빛은 시간대 · 날씨를 따른다, 밤에만 붙는 night_en, times 의 night(저녁 밤 · 한밤), 한여름 · 맑고 찬 날 en_night, 장소 글 시간 표 place_times — GPT 세션 보고(12/6 청룡 · 세이렌 솔라펑크 밤 컷에 해 낱말) · 사용자 「밝고 희망적인 세계 분위기는 유지하면서 실제 햇빛과 조명은 선택된 시간대·날씨를 따르도록」
- lib/prompt-casual-bestiary.js — worldLine 이 시간대를 받아 밤이면 night_en, 계절 · 날씨 밤 글, touchOk 가 꾸밈 not_times 를 본다
- tools/casual-plan.cjs — placeRules 가 장소 글(세계별 글 포함)의 시간 낱말로 시간대를 좁힌다(sunny 해변 · 비둘기 광장 · 숲 카페 → 낮만, 길드 홀 → 한낮, 해 질 녘 만 → 퇴근길)
- data/world-props.json — 솔라 챙 모자 not_times(밤)
- tests/casual-plan.cjs — 밤 솔라펑크 지시문에 해 낱말 없음 · 밝은 분위기 낱말 있음 · 낮 글 장소는 밤 시간대 없음
- IMAGE_RULES.md — 「밤 컷의 빛」 줄. 이미 올린 그림 · 기록은 그대로

## 2026-12-06 · claude · 기본 화풍 bestiary_cine_gloss — 시네마 반실사 판타지 키 아트 + 피부 광택
- lib/prompt-bestiary.js — 새 화풍 열쇠 · 글(사용자가 붙인 구미호 전승 글의 STYLE · Avoid 끝), 얼굴 줄에 신수 people, STYLES(새 것부터 · 옛 bestiary_paint_gloss) — 사용자 「4 5 6에 화풍도 붙인 내용 바탕으로 바꿔줘. 키값 새로 등록해서 기본 화풍으로 바꿔주고」
- data/bestiary-design.json — 신수마다 people(Korean · Greek …)
- lib/prompt-casual-bestiary.js — 일상컷 Style 줄을 새 화풍(얼굴 · 「글만으로」 줄 없이)
- lib/dex.js · index.html — 도감은 세계마다 새 화풍 그림, 없으면 옛 화풍 그림 · ?v= 올림
- tools/register-images.py — 두 화풍 열쇠 모두 등록
- tests/prompt-bestiary.cjs · prompt-pack.cjs · casual-plan.cjs — 새 열쇠 · 화풍 글, 낱말 한도 950(사용자 글이 930)
- AGENTS.md · IMAGE_RULES.md · docs/GPT_WORLD.md — 기본 화풍 · 파일 이름

## 2026-12-06 · claude · 세계마다 조금 다른 그 사람 — 화장 · 머리 손질 · 피부 표시 · 기운(구미호 시험)
- data/bestiary-design.json — 구미호 여섯 세계에 makeup · hair_care · skin_mark · aura — 사용자 「4 5 6 넣은 지시문 구미호로 각 세계별로 부탁해」 · 「각 세계별로 케릭터 설계도 조금씩 바꾸는게 좋을거 같아. 일상컷때는 거의 다 비슷해져서」
- lib/prompt-bestiary.js — Makeup · Skin marks · Power 줄(칸이 있을 때만), 머리 손질은 Body and hair 끝
- lib/prompt-casual-bestiary.js · lib/casual-text.js — 그 세계 화장 · 피부 표시가 일상컷에 따라간다(코스프레 컷은 피부 표시만)
- tools/bestiary-design.py — 네 칸을 골라 쓰는 칸으로
- IMAGE_RULES.md — 규칙 한 줄

## 2026-12-06 · gpt · 청룡 솔라펑크 6번과 일상컷 12장 등록
- data/img.json — 선택 6번(gpt2) 세계컷과 일상컷 1~11·90번을 등록 검사 후 추가하고 다른 신수·세계의 등록을 보존했다.
- data/casual-index.json — 자유 설계·시드 하이윈드 코스프레를 포함한 일상컷 12장의 설명을 추가하고 기존 색인을 보존했다.

## 2026-12-06 · gpt · 청룡 메카 6번과 일상컷 등록
- data/img.json · data/casual-index.json — 심해 프레임형 GPT 2안 세계컷과 일상컷 12장(1~11 · 90)을 등록하고 생성 기록의 장면 설명을 연결했다. 다른 신수와 세계의 등록은 보존했다.

## 2026-12-06 · gpt · 청룡 사이버펑크 3번과 일상컷 12장 등록
- data/img.json — 선택 3번(ours2) 세계컷과 1~11·90번 일상컷을 등록 검사 후 추가하고 기존 등록 보존.
- data/casual-index.json — 청룡 사이버펑크 일상컷의 한글 설명·자유 설계·코코미 코스프레 정보를 추가하고 기존 색인 보존.

## 2026-12-06 · gpt · 청룡 스팀펑크 3번과 일상컷 12장 등록
- data/img.json — 선택 3번(ours2)과 1~11·90번 일상컷을 등록 검사 후 추가하고 기존 등록 보존.
- data/casual-index.json — 일상컷 12장의 설명과 자유 설계·마르실 코스프레 정보를 추가하고 기존 색인 보존.

## 2026-12-06 · gpt · 청룡 판타지 1번과 일상컷 12장 등록
- data/img.json — 선택 1번(ours1) 세계컷과 1~11·90번 일상컷을 검사 후 추가하고 기존 등록 보존.
- data/casual-index.json — 청룡 판타지 일상컷의 한글 설명·자유 설계·겨울 코스프레 정보를 추가하고 기존 색인 보존.

## 2026-12-06 · gpt · 세이렌 솔라펑크 6번과 일상컷 12장 등록
- data/img.json — 선택 6번(gpt2) 세계컷과 1~11·90번 일상컷을 검사 후 추가. sparse 작업 범위 밖의 기존 등록은 보존.
- data/casual-index.json — 자유 설계·링크 코스프레 정보를 포함한 일상컷 12장의 설명을 추가하고 기존 색인을 보존.

## 2026-12-06 · gpt · 청룡 전승 5번과 일상컷 12장 등록
- data/img.json — 선택 5번(gpt1) 세계컷과 1~11·90번 일상컷을 등록 검사 후 추가하고 다른 신수·세계의 기존 등록을 보존.
- data/casual-index.json — 청룡 전승 일상컷의 한글 설명·자유 설계·코스프레 정보를 추가하고 기존 색인 보존.

## 2026-12-05 · claude · 일상컷 세계 결 — 같은 옷도 세계마다 다르게
- data/world-props.json — clothes 를 세계 결 표로: 바탕 · 옷 갈래 묶음 여덟의 세계판 · 꾸밈(세계마다 아홉 ~ 열하나) · 무늬 · 데니어 천 — 사용자 「같은 수영복이나 일상복이라도 차이가 나게」 → 「응 다 해줘」
- lib/prompt-casual-bestiary.js · lib/casual-text.js — WORLD STYLE 줄(자유 설계 컷엔 required), 데니어 줄 nylon → 그 세계 천, 계획 wtouch(없으면 장면에서 고정 고르기)
- tools/casual-plan.cjs — stylize: 컷마다 꾸밈 둘(종류 다르게 · 앞서 쓴 것 덜 · 머리 칸이면 머리 · 가까운 구도면 신발 빼고)
- tools/casual-index.cjs — 「더 보기」 옷 꾸밈(os)에 세계 결 한글(WORLD STYLE 줄이 든 기록만)
- tests/casual-plan.cjs — 세계 결 표 · 지시문 검사
- IMAGE_RULES.md · docs/GPT_WORLD.md — 세계 결 규칙 · 자유 칸은 WORLD STYLE 을 따른다

## 2026-12-05 · gpt · 세이렌 메카 4번과 일상컷 12장 등록
- data/img.json — 선택 4번(ours2) 세계컷과 1~11·90번 일상컷을 등록 검사 후 추가. sparse 작업 범위 밖의 기존 등록은 보존.
- data/casual-index.json — 세이렌 메카 일상컷 12장의 설명과 자유 설계·코스프레 정보를 추가하고 기존 색인을 보존.

## 2026-12-05 · gpt · 이물공방 코스튬 목록 동기화
- data/anime-cosplay.json — 게임공방의 현재 원본과 동기화.
- tests/casual-plan.cjs — 유니콘 솔라펑크 프리렌 코스튬의 의상·노출 축·프롬프트와 묶음 검사. 90번 단계 검사에서 실제 그림 기록 대신 임시 기록 폴더를 사용.

## 2026-12-05 · claude · GPT 세션 일상컷 — 다 그리면 고르지 않고 전부 올리기
- docs/GPT_WORLD.md — 5 일상컷: 멈춰 고르기 → 그린 것 전부 stage-casual · 커밋, 시트는 올린 뒤 보고용(뺄 컷은 그때 지운다) — 사용자 「gpt 세션에서 일상컷은 이미지 생성 완료 후 자동으로 다 올리게 바꿔줘」
- IMAGE_RULES.md — 「올리기 전에 사람이 본다」 는 세계 그림만

## 2026-12-05 · claude · 공방 모음 전체 그림 찾기에 신수 공방
- lib/img.js — 그림 주소(공방 모음 gallery-data.js 가 읽는다, 썸네일 없음 → 원본 주소) — 사용자 「응 그것도 넣어줘」
- lib/dex.js — 크게 보기 주소 이름 p → pic(다른 공방 · 전체 그림 찾기와 같게, 옛 p 도 읽는다)
- index.html · tests/screen.cjs — ?v= 올림 · pic 주소

## 2026-12-05 · claude · 도감 — 일상컷 칸 · 크게 보기 · 넘기기 · 밀기 · 즐겨찾기 · 한글 설명
- lib/dex.js — 세계 탭에 일상컷 칸, 크게 보기(세계 그림 → 일상컷 · ‹ › · 화살표 · 밀기 · Esc · 주소 p · 즐겨찾기 · 설명) — 사용자 「크게보기랑 옆으로 넘기기버튼, 옆으로 슬라이드 넘기기, 즐겨찾기, 생성시 쓴 한글 설명」 → 「응 옮겨서 만들어줘」
- lib/bestiary.css · lib/words.js · index.html — 칸 · 크게 보기 꼴 · 낱말 · ?v= 올림
- lib/favorites.js — style-atelier shared 사본(공방 모음 내 즐겨찾기에 모인다)
- lib/cnote.js — 공방 모음 cnote.js 사본(설명 두 줄 · 더 보기)
- tools/casual-index.cjs · data/casual-index.json — 일상컷 기록 → 한글 설명 색인(도시 색인 꼴)
- .github/workflows/register-images.yml — 등록 뒤 색인도 쓰고 같이 되커밋
- tests/screen.cjs — 크게 보기 넘기기 · 밀기 · 즐겨찾기 · 설명 · 주소
- AGENTS.md — 화면 · 색인 줄

## 2026-12-05 · gpt · 그림 자동 등록 재실행 충돌 수정
- .github/workflows/register-images.yml — 재실행해도 최신 main에서 등록하도록 명시하고, 등록 전에 최신 변경을 받는다. 워크플로 파일 변경 시 자동 실행해 일상컷 등록을 완료한다.

## 2026-12-05 · gpt · 구미호 스팀펑크 일상컷 12장 등록
- data/img.json — 승인된 스팀펑크 1~11·90번을 등록 스크립트로 검증·등록, 최신 그림 저장소의 전승 일상컷 목록도 보존

## 2026-12-05 · gpt · 구미호 솔라펑크 2번 등록
- data/img.json — 최신 그림 저장소에 등록 스크립트를 실행한 결과, 기존 다섯 세계를 보존하고 솔라펑크 ours1을 추가

## 2026-12-05 · claude · 일상컷 계획기 — 장면 그대로 지시문만 다시(--rebuild)
- tools/casual-plan.cjs — --rebuild all|칸들 --plan <폴더>: 짠 장면은 두고 지시문 · 기록을 지금 조립기로(꼬리 장비 줄 고친 뒤 아직 안 그린 칸)
- docs/GPT_WORLD.md — 5 에 --rebuild 줄

## 2026-12-05 · claude · 일상컷 — 꼬리 · 날개 꼴 장비를 이름으로 벗기고 몸은 사람
- lib/casual-text.js — headwearWorn(입는 장비를 그 글로 짚어 벗김) · human · humanTrail · avoidBody(사용자 「일상컷 꼬리장식 숨기기가 잘 안먹나봐」 · 「메카쪽은 생겼다가 없어졌다가 하네」)
- lib/prompt-casual-bestiary.js — 전승 밖 세계: 장비 벗기 줄에 그 세계 worn 글 · 사람 몸 줄(90번은 뒤로 끌리는 것 줄 빼고) · Avoid 에 동물 귀 · 꼬리
- tests/casual-plan.cjs — 사람 몸 · 장비 벗기 줄

## 2026-12-05 · claude · 일상컷 — 막히면 노출 낮춰 가며(다른 공방 꼴)
- tools/casual-plan.cjs — --lower <칸>=moderate|low --plan <폴더>: 그 칸 노출 줄(90번은 의상 줄)만 낮춰 지시문 · 기록을 다시 쓴다, 기록 lowered(사용자 「일상컷 다른공방처럼 수위 낮춰가며 그리게 바꿔줘」)
- tests/casual-plan.cjs — 낮추기: 노출 줄 하나만 바뀜 · 90번 단계 글 · 올리기 막음
- docs/GPT_WORLD.md — 5 막힐 때: 다시 → 노출 낮추기 → 칸 계획 바꾸기(한 번) → 비우고 알림
- IMAGE_RULES.md — 4 같은 차례

## 2026-12-05 · gpt · 구미호 메카 2번 등록
- data/img.json — 선택 2번 세계컷을 등록 스크립트로 검증·등록, 오래된 워크플로 재실행의 기준 커밋 충돌을 최신 main 기준으로 해소

## 2026-12-05 · claude · GPT 세션 — 세계 그림 고르면 일상컷까지 이어서
- docs/GPT_WORLD.md — 4 뒤 묻지 않고 5(일상컷 열두 장 → 시트 → 고른 것만 올리기), data/img.json 은 5 끝에 되돌린다(사용자 「응 이어서 그리게 바꿔줘」)
- IMAGE_RULES.md — 4 그리기 줄: GPT 세션은 이어서, API 는 여전히 말했을 때만 · 표 빈 신수 줄 고침

## 2026-12-05 · claude · GPT 세션 — 세계 그림 올린 뒤 바로 일상컷 계획
- docs/GPT_WORLD.md — data/img.json 을 되돌리기 전에 일상컷 계획을 짜게(되돌리면 등록 전이라 계획이 막힌다)

## 2026-12-05 · gpt · 구미호 사이버펑크 2번 등록
- data/img.json — 최신 그림 저장소에 등록 스크립트를 실행한 결과, 기존 세 세계를 보존하고 사이버펑크 ours1을 추가

## 2026-12-05 · gpt · 구미호 스팀펑크 3번 등록
- data/img.json — 원격 그림 저장소의 구미호 세 세계를 등록 스크립트로 검증·등록, 재실행 워크플로의 오래된 기준 커밋 충돌을 최신 main 기준으로 해소

## 2026-12-05 · claude · 일상컷 표 — 아홉 신수 채움(열 신수 모두)
- data/bestiary-casual.json — 구미호 밖 아홉 신수의 전승 땅 장소 여덟 · 인물 사건 열 · 숨김 글 · 표식(사용자 「응 채워줘」)
- data/casual-own.json — 아홉 신수의 90번 컷(세계 여섯마다 일 · 장소 · 옷 세 단계)
- tests/casual-tables.cjs — 열 신수 모두 채워져야 한다
- tests/casual-plan.cjs — 빈 표 검사를 유니콘 실행 대신 가짜 빈 표로 본다

## 2026-12-05 · claude · 일상컷 계획기 — 시간대 사건 · 표지 글 끊김 · 전승의 땅은 전승 세계만
- tools/casual-plan.cjs — times 가 붙은 사건이 후보에서 늘 빠지던 것(공용 eventOk 가 시간대 '' 를 떨어뜨림). 장소가 받는 시간대와 겹치면 후보로, 시간대는 eventAmbience 가 맞춘다
- lib/prompt-casual-bestiary.js — 표지 글을 쉼표에서 바로 잘라 「a crown of tall」 처럼 끊기던 것: 「 — 」 · 「;」 에서 자르고 스물넷 낱말이 넘을 때만 쉼표에서. 전승의 땅(ll_) 장소는 전승 세계에서만(사이버펑크 컷에 「of ancient China」)
- tests/casual-tables.cjs · tests/casual-plan.cjs — 채운 신수 모두 검사(CASUAL_ALL=1 은 열 신수), 표지 글 비교는 앞 다섯 낱말

## 2026-12-05 · claude · 일상컷 장소 — 때를 말하는 장소는 그때만
- data/bestiary-casual.json — 「해 질 녘 성벽」 이 「한밤」 으로 짜이던 것. 해 질 녘 · 새벽 · 아침 · 밤을 말하는 장소 아홉에 times
- tests/casual-tables.cjs — 때를 말하는 장소는 times 가 있어야 한다

## 2026-12-05 · claude · 일상컷 계획 — 도시 공방 일상컷 틀을 옮김(구미호 채움, 아홉 신수는 틀만)
- tools/casual-plan.cjs — 사용자 2026-12-05 결정(열한 장 + 90번 · 장소 묶음 · 사람 사이에 숨기 · 인물 사건 · 표지). city-atelier 계획기를 옮겨 신수 장소 필수 · 숨기 한 장 · 표지 장신구 자리(charm) · 입는 장비 디테일 반(worn) · 무기 손질 한 장까지를 더했다. 등록된 세계 그림이 있는 세계만, 표가 빈 신수는 빠진 것을 적고 멈춘다. 기록에 ref · ref_sha256
- lib/prompt-casual-bestiary.js — 일상컷 지시문 조립(참고 그림 줄 · 화풍 · World 줄 · 표지 줄 · 금지 낱말), 신수 장소 · 인물 사건을 공용 트리에 붙인다
- lib/casual-text.js — 도시 공방 일상컷 글을 신수 꼴로 옮김 + SIGN(머리 장식 · 장신구 · 장비 디테일 · 손질 · 90번 · 코스프레)
- lib/casual-tree.js · lib/casual-tree-v2.js — 화풍공방 shared 사본(manifest 에 신수 공방을 더했다)
- data/bestiary-casual.json — 장소 묶음(도시괴담 16 · 꿈 12 · 세계 목록 12~13 × 6) · 숨기 · 금지 낱말 · 신수 칸. 구미호는 땅 · 표지 · 숨기 · 전승의 땅 8 · 인물 사건 10
- data/casual-own.json — 구미호 90번 여섯 세계(주막 주모 · 환술 무대 마술사 · 오르골 장인 · 홀로그램 타로 점술가 · 시뮬레이터 교관 · 씨앗 도서관 사서)
- data/casual-tree.json · data/casual-tree-v2.json · data/world-props.json — 도시 공방 표를 옮김(도시 사건은 걷고 무기 손질 own_weapon · weapon_polish · weapon_tune 을 더함)
- data/game-cosplay.json · data/anime-cosplay.json — game-atelier 원본 사본
- lib/prompt-bestiary.js · index.html — 화풍 글(STYLE_HEAD · STYLE_HAND · AVOID_TAIL)을 내보내 일상컷이 같은 글을 쓴다, ?v=5
- tools/register-images.py — 일상컷 파일(_f_casualN.webp, 2:3 · 1:1 · 3:2)을 byForm.<세계>.casual 로 적는다, 세계 그림 없는 일상컷은 실패
- tools/prompt-pack.cjs — stage-casual(계획 기록 → webp + 기록 + 등록, 참고 그림 sha 확인)
- tests/casual-plan.cjs · tests/casual-tables.cjs · tests/prompt-pack.cjs — 여섯 세계 묶음 규칙 · 표지 · 전승 몸 특징 · 90번 · 빈 신수 멈춤 · 표 모양 · stage-casual
- IMAGE_RULES.md(4) · AGENTS.md(자리 · 검사) · docs/GPT_WORLD.md(5) — 일상컷 차례

## 2026-12-04 · claude · GPT 세션이 그린다 — 세계마다 여섯 장 보고 고르기
- tools/prompt-pack.cjs — 사용자 「이미지는 gpt쪽에서 만들거야. 다른 공방처럼 몇가지 시안 보고 내가 고르는걸로」. 도시 공방 묶음을 줄였다: 세계마다 우리 1안 · 2안 지시문 · 기록 바탕 · GPT 설계 주문(틀의 [칸] 만 채운다). check 는 틀 밖 글 · 목록 밖 실루엣 · 머리 · 우리 안과 같은 옷 · 장면을 막고, stage 는 고른 한 장을 webp + 기록(design ours1 · ours2 · gpt1 · gpt2)으로 올린다(덮지 않는다)
- tools/api-draw.cjs — brief · check 를 빼고 GPT 설계 검사는 prompt-pack 하나로. 기록 design 도 ours1 · ours2 · gpt1 · gpt2
- tools/register-images.py — 기록의 고른 안(design)을 data/img.json 에 같이 적는다
- .github/workflows/register-images.yml — 그림 저장소를 한 시간마다 읽어 data/img.json 되커밋(GPT 세션은 그림 저장소만 올린다)
- docs/GPT_WORLD.md · IMAGE_RULES.md · AGENTS.md(자리 · 규칙 7) · .gitignore — GPT 세션 차례(묶음 → 설계 둘 → 검사 → 여섯 장 → 시트 → 고른 것만 올리기), 번호 1 · 2 우리 1안 · 3 · 4 우리 2안 · 5 · 6 GPT
- tests/prompt-pack.cjs — 열 신수 × 여섯 세계 × 두 안이 틀에 맞는지, 채움 검사 맞음 · 틀림, 가짜 그림으로 stage

## 2026-12-04 · claude · 외형 · 실루엣 고르게 — 세계마다 1안 · 2안
- lib/look-bestiary.js — 사용자 「실루엣이랑 외형 고르게 먼저 만들어줘」. 얼굴 다섯 칸(얼굴형 8 · 눈 11 · 눈썹 7 · 코 6 · 입술 7) · 몸 11(곡선 갈래, 실사 말 없음) · 머리 모양 16 · 앞머리 6 · 세계별 실루엣(전승 10 · 판타지 12 · 스팀펑크 11 · 사이버펑크 11 · 메카 10 · 솔라펑크 11, 다섯 세계는 노출 포함). 판타지는 열 명 모두 「거대 어깨판 전투 예복」, 메카는 「얇은 밀착 장갑」, 사이버펑크는 모두 크롭톱이던 것
- tools/look-spread.py — 빈 칸만 고르게 나눈다(가장 적게 쓰인 것 · 신수 결 mood 태그 · 1안 ≠ 2안). 얼굴형 · 눈썹 · 코 · 입술 최다 2, 눈 · 몸 열 명 모두 다르게, 세계마다 실루엣 최다 2
- data/bestiary-design.json — 신수 face 문장 → look(얼굴 다섯 칸 · 몸) + eye_color · lip · skin · mark. hair 는 머리색만(모양은 세계마다). 다섯 세계 costume 은 꼴 없는 세부로 다시 쓰고 exposure 칸은 지움(실루엣이 정한다). 전승 2안 옷 · 노출 열 벌 새로. 서큐버스 눈 emerald → deep violet, 피부 warm olive → warm, creamy(메두사와 겹침)
- lib/prompt-bestiary.js — build(D, 신수, 세계, 안). Face 줄은 낱말 조립, Body 줄은 BODY + 끝말, COSTUME 칸에 Silhouette 줄 · 다섯 세계는 Details 줄. FIGURE 상수는 BODY 로. ?v=4
- tools/bestiary-design.py · tests — 낱말 열쇠 · 얼굴 닮음(다섯 칸 중 셋 넘게 같으면) · 1안=2안 실루엣 · 실루엣 네 번 이상 · 다섯 세계 exposure 칸을 막는다. 조립기 검사는 120장(두 안)
- lib/dex.js · lib/words.js · lib/bestiary.css · index.html — 1안 · 2안 단추, 실루엣 · 머리 줄, 얼굴 · 몸 한 줄. ?v=
- tools/api-draw.cjs — --variant 2(우리 2안), Details 줄도 옷 줄로 본다
- AGENTS.md(규칙 1-1) · IMAGE_RULES.md — 외형 · 실루엣 규칙

## 2026-12-04 · claude · 허락 없이 그리지 않는다
- AGENTS.md · IMAGE_RULES.md — 구미호 여섯 세계 24장을 묻지 않고 그렸다(사용자 「이미지 허락없이 왜 계속 만들어? api 크레딧 계속 나가잖아」). 그리기는 사용자가 신수 · 세계 · 장 수를 말했을 때만

## 2026-12-04 · claude · 그림 만들기 차례 — 세계마다 우리 설계 둘 · GPT 설계 둘
- tools/api-draw.cjs — 사용자 「기존 도시공방 같이 각 세계별로 이미지 만들고 설계문 2개 gpt 설계 2개해서 내가 보고 고르는식으로 하자」. 삼국 공방 같은 도구를 줄여 옮김(world · brief · check · free · sheet · stage · usage). GPT 설계 글이 화풍 · 얼굴 · 몸 · 표지 뼈대 · 구도 · 금지를 그대로 두고 옷 · 장면을 새로 지었는지 본다
- tools/register-images.py · data/img.json — 그림 저장소 img/ 의 파일 이름을 읽어 등록(이름 꼴 · 크기 틀리면 안 쓴다)
- lib/dex.js · lib/bestiary.css · index.html — 등록된 그림을 카드(전승)와 세계 틀에, 그림 있는 세계 점은 진하게. ?v=2
- tests/screen.cjs — 그림 하나를 흉내 내 카드 · 틀 · 빈 틀을 본다
- IMAGE_RULES.md · AGENTS.md — 넉 장 차례 · 번호(1 · 2 우리, 3 · 4 GPT) · 이름 · 올리기. 그림 저장소 bestiary-atelier-img(비공개) 세움

## 2026-12-04 · claude · 화풍은 지금 그대로 — 몸 줄에 매끈한 배 · 가는 팔
- lib/prompt-bestiary.js — 글로시 림 · 삼국지 · 포켓몬 화풍으로 옮겨 그려 견준 뒤 사용자 「지금으로 가고 설계를 맞추는게 맞겠다」. 화풍 bestiary_paint_gloss 는 그대로 두고, 몸 줄(FIGURE) 끝에 「with a soft, smooth stomach and slender, softly rounded arms」 — 텐구 우람한 어깨 · 팔, 스핑크스 복근이 남던 것. ?v=3

## 2026-12-04 · claude · 실사 막기 — 화풍 첫 줄 · 얼굴 문구 부드럽게 · 연한 입술
- lib/prompt-bestiary.js — 사용자 「너무 실사로 가면 안될거 같은데」 → 시험 A · B 그림 → 「B인데 피닉스같이 너무 진한색 입술도 피하는게 좋을거 같아」. 첫 줄을 「그린 애니 그림 — 사진 · 반실사 3D 아님, 큰 눈 · 단순한 코 · 깔끔한 선, 붓 칠은 옷 · 머리 · 배경에」로, Avoid 끝에 실사 · 반실사 · 모공 · 주름 · 진한 립스틱. ?v=2
- data/bestiary-design.json — 골격 말이 세던 다섯(메두사 · 피닉스 · 스핑크스 · 텐구 · 웬디고) 얼굴을 부드럽게(각진 턱 · 깎인 광대 · 높은 콧대 · 꺼진 볼 뺌), 진한 입술 다섯(메두사 · 세이렌 · 피닉스 · 서큐버스 · 웬디고)을 연하게, 피닉스 · 텐구 체격 말의 근육 뺌. index.html 설계표 ?v=3
- tools/bestiary-design.py · tests/design.cjs — 얼굴 · 체격에 실사로 끄는 말, 진한 입술 색을 오류로(망가뜨린 표 둘 더)

## 2026-12-04 · claude · 신수 여덟 설계 — 메두사 · 세이렌 · 청룡 · 피닉스 · 스핑크스 · 텐구 · 웬디고 · 서큐버스
- data/bestiary-design.json — 사용자 「10명」 · 「응 이대로 가보자」. 여덟 신수 × 여섯 세계(전승은 몸 특징, 다섯 세계는 세 표지 — 메두사 거울 방패 · 세이렌 소라 하프 · 청룡 여의주 · 피닉스 불꽃 깃털 · 스핑크스 수수께끼 석판(무늬만, 글자 없음) · 텐구 깃털 부채 · 웬디고 뼈 창 · 서큐버스 꿈의 모래시계). 눈 색 노랑은 스핑크스 하나. 웬디고 전승 옷은 북방 겨울 개척기 옷(의례 복식 흉내 없음), 끔찍한 것 없음
- index.html — 설계표 ?v=2
- docs/superpowers/plans/2026-12-04-bestiary-atelier.md — Task 2 됨, Task 3(전승 시험 그림 8장) 진행

## 2026-12-04 · claude · 신수 공방 뼈대 — 설계표 · 조립기 · 검사기 · 도감 첫 화면
- data/bestiary-design.json — 새로. 세계 사전 여섯(전승 · 판타지 · 스팀펑크 · 사이버펑크 · 메카 · 솔라펑크)과 구미호 · 유니콘(시험 그림 지시문에서 옮김 — 다섯 세계는 세 표지 head · worn · weapon, 구미호 사이버펑크는 빛 채찍 + 머리 장식에 입는 것 한 줄을 더함)
- lib/prompt-bestiary.js — 새로. 신수 × 세계 → 다섯 칸 지시문. 화풍 bestiary_paint_gloss(사용자 「이거 바꾼걸로 가자」 — 처음 구미호 화풍 + 포켓몬 얼굴 문구(눈꺼풀 뺌) · 피부 광택 · 몸매 볼륨)
- tools/bestiary-design.py — 새로. 필수 칸 · 전승 몸 특징 / 다섯 세계 세 표지 · 얼굴 · 머리 겹침 · 금지 낱말 · 근거 주소
- index.html · lib/dex.js · lib/bestiary.css · lib/words.js — 새로. 도감(신수 카드 → 여섯 세계 탭 · 세 표지 · 지시문 복사, 주소 ?c= &w=)
- tests/prompt-bestiary.cjs · tests/design.cjs · tests/screen.cjs · tests/patch.cjs · lib/patch.js — 새로(patch 는 도시 공방 것)
- AGENTS.md · CLAUDE.md · README.md · IMAGE_RULES.md · docs/superpowers/specs · plans — 새로. 설계(정한 것 · 설계표 꼴 · 지키는 것) · 계획(Task 1~7)
