# 패치 기록

파일을 고친 쪽이 직접 한 칸 적는다. 규칙은 `AGENTS.md` 의 "5. 고쳤으면 적는다" 에 있다.

모양은 두 줄이 전부다. 한 칸은 `##` 으로 시작하고 `날짜 · 누가 · 무엇을 바꿨나` 를
가운뎃점으로 나눈다. 그 아래 `-` 줄에 `파일 — 왜/무엇` 을 파일마다 하나씩 적는다.
날짜는 `2026-12-04` 꼴, 누가는 `claude` 또는 `gpt`, 새 칸이 위로 간다.
이 안내글은 첫 `##` 앞이라 읽히지 않는다. `node tests/patch.cjs` 가 모양을 본다.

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
