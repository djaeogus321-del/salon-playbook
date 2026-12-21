# 루씨엘 브넬헤어 홈페이지 (venel)

루씨엘 브넬헤어(LUCIEL VENEL HAIR) 공식 브랜딩 홈페이지. 빌드 도구 없이 정적 파일로 동작합니다.
아이드블랑 홈페이지(`../idblanc/`, `https://iedeblanc.pages.dev/`)와 같은 구조·모션을 쓰되, 브랜드·팔레트·데이터를 분리했습니다.

- `index.html` — 메인 (HERO → ABOUT → FACTS → STATEMENT → SALON → COLLECTION → SERVICE → VENEL PRODUCTS → VOICE → STORE 13곳 → CONTACT → VISIT → 푸터)
- `careers/index.html` — 디자이너 채용·교육 (`/careers/`)
- `franchise/index.html` — 가맹·제휴 문의 (`/franchise/`)
- `privacy/index.html` — 개인정보처리방침 (`/privacy/`, ㈜베르보 · 책임자 엄대현)
- `store/{slug}/index.html` — 지점 페이지 13개 (`HairSalon` · `BreadcrumbList` JSON-LD)
- `stores.json` — 매장 13곳 (좌표·전화·영업시간·예약 URL·방문자 리뷰 수)
- `sitemap.xml` — 17 URL · `robots.txt`
- `assets/logo/` — 공식 로고 4종 JPG(2026-12-21 수령) → 투명 PNG 변환본: `emblem.png`(LV 모노그램) · `emblem-circle.png`(원형 LV) · `wordmark.png`(LUCIEL VENEL) · `lockup.png` · `lockup-circle.png` + `-white.png` · `favicon.png`

## 배포

- 라이브: **https://luciel-venel.pages.dev/** (Cloudflare Pages `luciel-venel`, Direct Upload)
- 원본 저장소: GitHub `djaeogus321-del/salon-playbook` 의 `venel/`
- 빌드 스크립트: `work/venel-build/build.py` (아이드블랑 소스 복제 → 브랜드·데이터 치환)

## 디자인 토큰 (바꾸기 쉽게 변수화)

`assets/css/refine.css`·`index.html` 의 `:root` 에서 아래 세 값만 바꾸면 포인트 컬러가 전체 반영됩니다.
`--brand-accent:#7E5F33; --brand-accent-deep:#5E4420; --brand-accent-soft:#D8BE92;`
(아이보리 베이스: `--paper:#FCFAF6; --stone:#F5F0E7; --line:#E5DCCD`)

## 데이터 출처와 확인 시점 (2026-12-21)

| 항목 | 출처 |
| --- | --- |
| 매장 13곳 (주소·좌표·전화·영업시간·예약 URL·방문자 리뷰 수) | 네이버 플레이스 모바일 매장/리뷰 페이지 2026-12-21 확인 |
| 방배카페거리점 | 네이버 플레이스 미등록 — 소상공인 상가정보(2026-11)·Google 지도(전화 02-6053-6766, 좌표 37.496428, 126.985275) 기준. 영업시간 미확인 |
| 신불당점(천안) | 2026-08 폐업 신고 후 같은 자리가 '아이드블랑 신불당점'으로 전환 → 영업 목록에서 제외하고 STORE 하단 안내 |
| 안산중앙점 | 공식 13개 리스트에 없는 2026-04 개업 지점(네이버 리뷰 914·평점 4.9) — NEW로 포함 |
| 방문자 리뷰 12개 (VOICE) | 네이버 플레이스 방문자 리뷰 원문, 지점 중복 없음 |
| 브랜드 문구 | Notion `(주)토리 (new)` "브넬 브랜드 기획" (브랜드 스토리·로고 방향) |
| 제품 9종 | 브넬 공식몰 venel.co.kr (아이드블랑 홈페이지와 동일 자산) |
| 시술 기준가 | 각 지점 네이버 플레이스 메뉴(디자인컷 15,000 / 일반펌 44,000 / 루트 염색 33,000 / 케라틴 클리닉 22,000 / 딥스켈프케어 33,000), 기장 추가 없음 |
| 룩북·살롱 사진 | 본사 공용 자산 (`../idblanc/assets/` 에서 복제) |
| 문의 폼 | Google Form "루씨엘 브넬헤어 홈페이지 문의" (`1qnSQkwsn8Uoty30yNkqrVFzRkyyfMeHytLjTUNuLwbs`) — 아이드블랑 양식과 별도 |

## 문의 폼 구조

- 응답 URL: `https://docs.google.com/forms/d/e/1FAIpQLScjsAsagxX863TqaGUqlSBETYsDrA2DpX34Cqu2KHKcDTyiYw/formResponse`
- 문항 entry: brand `entry.1330691450` · type `entry.1300499584` · store `entry.1037204907` · date `entry.62992010` · name `entry.1179094890` · contact `entry.2084486863` · title `entry.431880324` · body `entry.1998447507` · agree `entry.1815613508`
- 접수된 응답은 Google Forms 응답함(`djaeogus321@gmail.com`)에 모입니다. Apps Script 메일 알림은 아직 연결하지 않았습니다.
