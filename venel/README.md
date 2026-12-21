# 루씨엘 브넬헤어 홈페이지 (venel)

루씨엘 브넬헤어(LUCIEL VENEL HAIR) 공식 브랜딩 홈페이지. 빌드 도구 없이 정적 파일로 동작합니다.

> **2026-12-21 전면 개편**: 아이드블랑 홈페이지에서 복제했던 모델·룩북·매장 사진과 레이아웃을 전부 걷어내고,
> 루씨엘 브넬헤어 13개 지점의 **네이버 플레이스 업체 사진**으로 독자 디자인을 만들었습니다.
> 이어서 **2026-12-21 CHANEL 하우스 모노크롬(퓨어 블랙 & 화이트)**으로 색·모서리·타이포를 재정비했습니다 —
> 골드·샴페인 브론즈·웜 베이지 톤은 전부 제거하고 `#000000 / #0E0E0E / #141414` 와 `#FFFFFF / #F6F6F6`,
> 그레이 스케일 헤어라인만 씁니다. `index.html` 은 이제 `work/venel-build/build.py`(과거 아이드블랑 복제 빌드)로
> 다시 만들지 마세요 — `venel/` 이 단독 원본입니다.

## 구성

- `index.html` — 메인
  HERO(비대칭 스플릿 3컷 슬라이더) → 샴페인 리본 → 01 ABOUT → 02 SIGNATURE LOOKS(12컷 마소너리·필터·라이트박스)
  → 03 THE SPACE(실제 매장 12컷 풀블리드 모자이크) → THE NAME + FACTS(야간 외관 배경 밴드·22,629 리뷰 카운트업)
  → 04 SERVICE(시술 5종·이미지 스왑) → 05 VENEL PRODUCT(제품 9종) → 06 GUEST NOTES(방문자 리뷰 마퀴)
  → 07 STORE(13곳 · 시·도/시·군·구/검색 필터 · 내 위치 거리순) → 08 CONTACT(비공개 문의 폼)
  → 09 VISIT → 푸터 + 모바일 하단 바(전화·문의하기·매장 찾기)
- `careers/index.html` — 디자이너 채용·교육 (`/careers/`)
- `franchise/index.html` — 가맹·제휴 문의 (`/franchise/`)
- `privacy/index.html` — 개인정보처리방침 (`/privacy/`, ㈜베르보 · 책임자 엄대현)
- `store/{slug}/index.html` — 지점 페이지 13개 (`HairSalon` · `BreadcrumbList` JSON-LD, 지점별 실제 사진)
- `stores.json` — 매장 13곳 (좌표·전화·영업시간·예약 URL·방문자 리뷰 수) · `sitemap.xml` 17 URL · `robots.txt`

## 자산 (`assets/`)

| 경로 | 내용 |
| --- | --- |
| `hero/hero-01~03.webp` | 히어로 3컷 (성안점 실크 웨이브 · 안산중앙점 소프트 레이어 · 성안점 와인 웨이브) |
| `looks/look-01~12.webp` | 시그니처 룩 12컷 (각 지점 업체 사진) |
| `salon/salon-01~12.webp` | 매장 공간 12컷 (경북대북문·서부정류장·주성·성안·대실역·분평·동성로점) |
| `brand/` | `about.webp`(서부정류장점) · `statement.webp`(대실역점 야간 외관) · `visit.webp`(가경점 외관) · `careers-hero.webp`(경북대북문점) · `franchise-hero.webp`(대실역점) |
| `store-photos/{slug}.webp` | 지점 페이지 대표 사진 12곳 (방배카페거리점은 공식 엠블럼 유지) |
| `og/og-cover.jpg` | OG 이미지 1200×630 |
| `products/*.webp` | VENEL 제품 9종 (브넬 공식몰, 기존 유지) |
| `logo/` | 공식 로고 PNG (컬러·화이트, 엠블럼·워드마크·락업) |
| `fonts/` | `display-en.woff2`(Cormorant Garamond Light) · `serif-kr-n.woff2`(Noto Serif KR 서브셋 — 메인 한글 세리프 제목 전용) · `serif-kr.woff2`(구 서브셋) |
| `css/venel.css` | 메인 전용 (노아르 테마) · `css/sub.css` | 서브페이지 공통 (같은 다크 테마로 오버라이드) |
| `js/venel.js` | 메인 스크립트 · `js/site.js` | 서브페이지 공통 |

### 사진 출처 (2026-12-21)
- **전부 루씨엘 브넬헤어 각 지점이 네이버 플레이스에 직접 올린 '업체 사진'** (13개 지점 중 방배카페거리점 제외 12곳에서 수집). 방문자 리뷰 사진·타사 사진은 쓰지 않았습니다.
- 수집 원본·매니페스트: `tmp/venel-research/real_photos/biz/{naverPlaceId}/{idx}.jpg` · `biz_manifest.json` · `photos_gql/`(응답 원문)
- 변환 스크립트: `tmp/venel-research/build_assets.py` (최대 폭 900~2200px, WebP q80~82)
- 일부 사진에 보이는 `VENEL HAIR` 워터마크는 브랜드 자체 워터마크입니다.

## 디자인 토큰 (`assets/css/venel.css` · `sub.css`) — CHANEL 모노크롬

- 블랙: `--black:#000000; --charcoal:#0E0E0E; --coal:#141414; --card:#0E0E0E`
- 화이트: `--white:#FFFFFF; --white-2:#F6F6F6; --white-3:#EDEDED`
- 그레이/헤어라인: `--gray:#767676; --gray-2:#BDBDBD; --line:#262626; --line-strong:#3D3D3D; --ink-line:#E2E2E2`
- 포인트 컬러 없음(무채색 모노크롬). 강조는 흑↔백 반전과 1px 헤어라인, 아웃라인 텍스트로만 합니다.
- 라이트(페이퍼) 인터루드 섹션: `.sec--paper{background:#FFFFFF;--ink:#000000}` · `.sec--charcoal` · `.sec--black`
- 버튼: `.btn--solid`(밝은 배경=솔리드 블랙 / 어두운 배경=솔리드 화이트, 호버 시 반전) · `.btn--ghost`(1px 아웃라인, 호버 반전) · `.btn--ink`
- 직각(0px border-radius): 버튼·카드·배지·칩·인풋·모바일 바·라이트박스 화살표까지 모두 직각
- 타이포: 영문 디스플레이 `LV Display`(Cormorant Garamond) · 한글 세리프 제목 `LV Serif KR`(Noto Serif KR) · 본문/UI `Pretendard Variable`(jsDelivr CDN)
  - 키커·내비·버튼·탭·캡션·배지 등 UI 라벨은 산세리프 대문자 트래킹 `0.16em~0.24em`, `font-weight:500/600`
  - 히어로 `LUCIEL`(실선 화이트) / `VENEL`(화이트 1px 아웃라인 스트로크), 섹션 제목 `em` 도 아웃라인 스트로크
- 리본 마퀴: 솔리드 화이트 밴드 + 블랙 대문자 / 스크롤 진행선: 1px 모노크롬(`mix-blend-mode:difference`)
- 파비콘·터치 아이콘(`assets/logo/favicon.png` · `apple-touch-icon.png` · `icon-512.png`): 블랙 배경 + 화이트 LV 엠블럼
- 서브페이지 `sub.css` 끝의 모노크롬 오버라이드 블록, `/privacy/` 자체 `<style>` 도 같은 팔레트

## 배포

- 라이브: **https://luciel-venel.pages.dev/** (Cloudflare Pages `luciel-venel`, Direct Upload)
- 원본 저장소: GitHub `djaeogus321-del/salon-playbook` 의 `venel/`
- 배포 zip: `work/venel-build/venel-pages.zip` (venel 폴더를 그대로 압축) → Cloudflare Pages `luciel-venel` 새 배포에 업로드
- 검증: `work/venel-build/verify_local.py`(로컬) · `verify_live_new.py`(라이브) · 결과 `local_check.json` / `live_check_new.json` · 스크린샷 `work/venel-shots-new/`
- CHANEL 모노크롬 검증: `work/venel-build/verify_local_chanel.py`(로컬) · `verify_live_chanel.py`(라이브) · 결과 `local_check_chanel.json` / `live_check_chanel.json` · 스크린샷 `work/venel-shots-chanel/`

## 데이터 출처와 확인 시점 (2026-12-21)

| 항목 | 출처 |
| --- | --- |
| 매장 13곳 (주소·좌표·전화·영업시간·예약 URL·방문자 리뷰 수) | 네이버 플레이스 모바일 매장/리뷰 페이지 2026-12-21 확인 |
| 방배카페거리점 | 네이버 플레이스 미등록 — 소상공인 상가정보(2026-11)·Google 지도(전화 02-6053-6766, 좌표 37.496428, 126.985275) 기준. 영업시간 미확인 |
| 신불당점(천안) | 2026-08 폐업 신고 후 같은 자리가 '아이드블랑 신불당점'으로 전환 → 영업 목록에서 제외하고 STORE 하단 안내 |
| 안산중앙점 | 공식 13개 리스트에 없는 2026-04 개업 지점(네이버 리뷰 914·평점 4.9) — NEW로 포함 |
| 방문자 리뷰 12개 (GUEST NOTES) | 네이버 플레이스 방문자 리뷰 원문, 지점 중복 없음 |
| 브랜드 문구 | Notion `(주)토리 (new)` "브넬 브랜드 기획" (브랜드 스토리·로고 방향) |
| 제품 9종 | 브넬 공식몰 venel.co.kr |
| 시술 기준가 | 각 지점 네이버 플레이스 메뉴(디자인컷 15,000 / 일반펌 44,000 / 루트 염색 33,000 / 케라틴 클리닉 22,000 / 딥스켈프케어 33,000), 기장 추가 없음 |
| 룩북·매장 사진 | 각 지점 네이버 플레이스 업체 사진 (2026-12-21 수집) |
| 문의 폼 | Google Form "루씨엘 브넬헤어 홈페이지 문의" (`1qnSQkwsn8Uoty30yNkqrVFzRkyyfMeHytLjTUNuLwbs`) — 아이드블랑 양식과 별도 |

## 문의 폼 구조

- 응답 URL: `https://docs.google.com/forms/d/e/1FAIpQLScjsAsagxX863TqaGUqlSBETYsDrA2DpX34Cqu2KHKcDTyiYw/formResponse`
- 문항 entry: brand `entry.1330691450` · type `entry.1300499584` · store `entry.1037204907` · date `entry.62992010` · name `entry.1179094890` · contact `entry.2084486863` · title `entry.431880324` · body `entry.1998447507` · agree `entry.1815613508`
- 접수된 응답은 Google Forms 응답함(`djaeogus321@gmail.com`)에 모입니다. Apps Script 메일 알림은 아직 연결하지 않았습니다.
