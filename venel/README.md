# 루씨엘 브넬헤어 홈페이지 (venel)

루씨엘 브넬헤어(LUCIEL VENEL HAIR) 공식 브랜딩 홈페이지. 빌드 도구 없이 정적 파일로 동작합니다.

> **2026-12-21 1차 전면 개편**: 아이드블랑 홈페이지에서 복제했던 모델·룩북·매장 사진과 레이아웃을 전부 걷어내고,
> 루씨엘 브넬헤어 13개 지점의 **네이버 플레이스 업체 사진**으로 독자 디자인을 만들었습니다.
> **2026-12-22 에디토리얼 개편**: 블랙&화이트 버전이 "촌스럽다 · 어 샤넬인가?" 라는 피드백을 받아
> **퓨어 화이트·쿨 오프화이트 중심의 Quiet Luxury 에디토리얼**로 전면 재설계했습니다.
> 아웃라인 텍스트(`-webkit-text-stroke`)·리본 마퀴·`01 / 03` 슬라이더 바·카드 테두리/그림자·어두운 매장 카드는 전부 제거하고,
> 딥 블랙(`#0A0A0A`) 섹션은 **브랜드 스테이트먼트(`#facts`)와 푸터** 두 곳만 포인트로 남겼습니다.
> `index.html` 은 과거 `work/venel-build/build.py`(아이드블랑 복제 빌드)로 다시 만들지 마세요 — `venel/` 이 단독 원본입니다.
> **2026-12-22 2차 추가 수정**: (1) 모든 사진의 `VENEL HAIR` 워터마크를 LaMa(inpainting)로 제거해 새 자산으로 교체(히어로·룩북 10컷·매장 2곳·OG 커버),
> (2) 홈페이지 전체(메인·서브·개인정보처리방침) 외곽에 `#000000` 아웃터 블랙 프레임(`--frame:12px`, 모바일 5px)을 고정 오버레이로 적용.
> **2026-12-22 3차 (다른 AI 교차 비평 반영)**: (1) 데스크톱 히어로를 **좌우 스플릿**(왼쪽 화이트 텍스트 영역 + 오른쪽 세로 화보 전체 노출)으로 바꿔 세로 사진 크롭·얼굴 위 글자 겹침 제거(모바일은 풀블리드 유지 + 하단 바에 밑줄 안 가리게 높이 보정),
> (2) THE SPACE 12컷 → **6컷**, GUEST NOTES 12개 → **이모지 없는 3개 인용** + 네이버 전체 리뷰 링크, STORE는 기본 **6곳 + `매장 더 보기`**,
> (3) FACTS **3개**(22,629 리뷰 · 13 Salons · 2018 Since — `0원 기장 추가` 제거), 스테이트먼트 블랙 패널을 좌우 화이트 여백 안으로 들여 프레임 유지,
> (4) 안쪽 1px 헤어라인 제거(블랙 프레임 한 겹만), 헤더 우측 `Careers·Franchise` 정리(`Venel·Store·예약`), `예약` 베이스라인 정렬, 작은 글씨·회색 대비 상향(`--mute:#666666`, `.quiet` 13px 등), 맞춤법 `머리결→머릿결`.
> **2026-12-22 4차 (요청 반영)**: (1) **VENEL 제품 사진 흑백 필터 제거** — `.p-thumb img` 의 `filter:grayscale(1)` 와 호버 시 컬러로 바뀌던 규칙을 지워 9종 모두 원래 컬러(주황 배경)로 항상 표시,
> (2) **SIGNATURE LOOKS 12컷을 브넬 헤어 공식 룩북 이미지로 전면 교체** — Google Drive `AI 모델/브넬 헤어`(30차 45컷 · 31차 44컷 · 32차 49컷) 중 12컷을 골라 `VENEL HAIR` 워터마크를 LaMa로 제거하고 `assets/looks/look-01~12.webp`(900×1200)로 저장,
> (3) **매장명 텍스트 제거** — 룩 캡션·alt·섹션 문구에서 지점명을 모두 빼고 시술명(`젤리펌`·`프렌치펌`·`박스 보브`·`허쉬컷`·`클라비컷`·`시크릿투톤` 등, Drive 파일명 기준)과 분류(`Wave`·`Cut`·`Color`)만 표기. 히어로 캡션(`Signature Long Wave — LUCIEL VENEL`)·어바웃 캡션(`Signature Wave` / `LUCIEL VENEL`)에서도 지점명 제거. 탭 카운트 Cut 5 / Wave 6 / Color 4, 시술 스왑 이미지도 새 룩(`Cut` look-04 · `Perm` look-01 · `Color` look-03 · `Clinic` look-02)으로 교체.
>
> **2026-12-22 5차 (요청 반영 · 100+컷 확장)**: SIGNATURE LOOKS를 12컷 → **138컷 전체**로 확장 —
> Google Drive `AI 모델/브넬 헤어` 이미지 138장(30차 45 · 31차 44 · 32차 49) 전부에 대해 `VENEL HAIR` 워터마크를 정규화 하이패스 템플릿 매칭으로 자동 감지(138장 감지 검수 완료) 후 LaMa inpainting으로 제거하고 `assets/looks/look-01~138.webp`(900×1200, WebP q82 · 총 9.8MB)로 저장.
> UI는 **초기 12컷(데스크톱 4×3 / 모바일 2×6) + `스타일 더 보기`(+24컷씩) + `전체 보기`** 페이징, 필터 탭(`All 138` / `Cut 53` / `Wave 39` / `Color 48`)은 필터별로 초기 12컷부터 다시 페이징하고, 라이트박스(`1 / N`)는 현재 필터·표시 중인 컷 기준으로 동작.
> 모든 룩 이미지 `loading="lazy" decoding="async"`, 캡션은 시술명(Drive 파일명 기준) + 분류만 표기(매장명 0건). 기존 1~12번 컷·캡션·순서는 유지하고 13번 이후만 새로 채움(카테고리 교차 배치). 작업 스크립트 `tmp/venel-drive/scripts/`(`detect_wm.py` · `lama_batch.py` · `build_looks.py` · `patch_site.py`) · 카탈로그 `tmp/venel-drive/looks_catalog.json`.
>
> **2026-12-22 6차 (요청 반영)**: (1) **아웃터 블랙 프레임 두께 확대** — 데스크톱 `--frame:22px` / 모바일(≤768px) `10px` (기존 12px / 5px). `venel.css`·`sub.css`·`privacy/index.html` 인라인 스타일 3곳 모두 일괄 변경하고, 헤더(`top/left/right`)·`.mnav`(inset)·`.mbar`(left/right/bottom)·`body` 패딩·히어로 높이·`scroll-padding-top`·sticky 위치가 새 두께에 자동 정렬됨을 Playwright로 확인. 두꺼워진 프레임에서도 모바일 전체화면 메뉴 버튼이 375×812 화면 안에 들어오도록 `.mnav` 하단 패딩(28→20px)·메뉴 링크 패딩(18→16px)·`.mnav-sub` 마진(24→20px)·`.mnav-foot` 패딩(30→24px)을 소폭 조정,
> (2) **히어로 ↔ SIGNATURE WAVE(01 ABOUT) 인물 사진 서로 교체** — 히어로 `assets/hero/hero-01.webp` ← 기존 `about.webp`(베이지 배경 스튜디오 화보, 원본 1000×1000을 1400×1400 Lanczos 업스케일+약한 언샤프), `assets/brand/about.webp` ← 기존 `hero-01.webp`(회색 벽·블랙 오프숄더 화보, 1200×1585). HTML `width/height` 속성과 `hero`↔`about` 캡션·alt 문구는 그대로 유지.


## 구성

- `index.html` — 메인
  화이트 고정 헤더(중앙 `LUCIEL VENEL` 워드마크 · 좌 `About·Looks·Space·Service` / 우 `Venel·Store·예약`) → **HERO**(데스크톱 좌우 스플릿: 왼쪽 화이트 타이틀·링크 + 오른쪽 안산중앙점 세로 화보 1컷 / 모바일 풀블리드)
  → **01 ABOUT**(화이트, 4:5 화보 1컷 + 3개 원칙 헤어라인 리스트)
  → **02 SIGNATURE LOOKS**(#F8F8F8, 3:4 그리드 4열 · **138컷** — 초기 12컷 + `스타일 더 보기`(24컷씩) + `전체 보기` · All/Cut/Wave/Color 필터 · 라이트박스)
  → **03 THE SPACE**(화이트, 4:3 그리드 3열 6컷 · 캡션은 사진 아래)
  → **THE NAME + FACTS**(딥 블랙 스테이트먼트, Cormorant 숫자 22,629 / 13 / 2018 카운트업 · 좌우 화이트 여백 안 패널)
  → **04 SERVICE**(화이트, 시술 5종 헤어라인 리스트 · 이미지 스왑)
  → **05 VENEL PRODUCT**(#F8F8F8, 제품 9종 무테두리 그리드 · 원래 컬러 그대로 표시)
  → **06 GUEST NOTES**(화이트, 이모지 없는 손님 리뷰 3개 인용 그리드 + 네이버 전체 리뷰 링크)
  → **07 STORE**(화이트, 13곳 헤어라인 리스트 · 기본 6곳 + `매장 더 보기` · 시·도/시·군·구/검색 필터 · 내 위치 거리순 · 언더라인 링크 액션)
  → **08 CONTACT**(#F8F8F8, 보더 없는 언더라인 폼 · 비공개 문의)
  → **09 VISIT**(화이트 타이포그래피 클로징) → **딥 블랙 푸터** + 모바일 하단 바(전화·문의하기·매장 찾기)
- `careers/index.html` — 디자이너 채용·교육 (`/careers/`)
- `franchise/index.html` — 가맹·제휴 문의 (`/franchise/`)
- `privacy/index.html` — 개인정보처리방침 (`/privacy/`, ㈜베르보 · 책임자 엄대현) — 자체 화이트 인라인 스타일
- `store/{slug}/index.html` — 지점 페이지 13개 (`HairSalon` · `BreadcrumbList` JSON-LD, 지점별 실제 사진)
- `stores.json` — 매장 13곳 (좌표·전화·영업시간·예약 URL·방문자 리뷰 수) · `sitemap.xml` 17 URL · `robots.txt`

## 자산 (`assets/`)

| 경로 | 내용 |
| --- | --- |
| `hero/hero-01.webp` | 히어로 1컷 — **베이지 스튜디오 화보**(1400×1400 · 6차에서 기존 `about.webp` 1000×1000을 1.4× Lanczos 업스케일해 교체) |
| `looks/look-01~138.webp` | 시그니처 룩 **138컷** — **브넬 헤어 공식 룩북(Google Drive `AI 모델/브넬 헤어`)** 900×1200 WebP q82(총 9.8MB), `VENEL HAIR` 워터마크 LaMa 제거(138장 전수) |
| `salon/salon-01~12.webp` | 매장 공간 12컷 (경북대북문·서부정류장·주성·성안·대실역·분평·동성로점) |
| `brand/` | `about.webp`(**회색 벽·블랙 오프숄더 화보** 1200×1585 · 6차에서 기존 `hero-01.webp`와 교체) · `careers-hero.webp`(경북대북문점) · `franchise-hero.webp`(대실역점) |
| `store-photos/{slug}.webp` | 지점 페이지 대표 사진 12곳 (방배카페거리점은 공식 엠블럼 유지) — `ansan-jungang`·`cheongdae` 워터마크 제거 |
| `og/og-cover.jpg` | OG 이미지 1200×630 (워터마크 제거된 새 히어로 컷에서 크롭) |
| `products/*.webp` | VENEL 제품 9종 (브넬 공식몰, 원래 컬러 그대로 표시 — CSS 흑백 필터 없음) |
| `logo/` | 공식 로고 PNG (컬러·화이트, 엠블럼·워드마크·락업) · 파비콘(블랙+화이트) |
| `fonts/` | `jost-var.woff2`(Jost 가변 100~900 — 영문 디스플레이 `LV Sans`) · `display-en.woff2`(Cormorant Garamond Light — 숫자 포인트 `LV Display`) |
| `css/venel.css` | 메인 전용 (화이트 에디토리얼) · `css/sub.css` | 서브페이지 공통 (같은 화이트 톤) |
| `js/venel.js` | 메인 스크립트(슬라이더·리뷰 마퀴 제거) · `js/site.js` | 서브페이지 공통 |

### 사진 출처 (2026-12-21 수집 · 2026-12-22 교체 4컷)
- **전부 루씨엘 브넬헤어 각 지점이 네이버 플레이스에 직접 올린 '업체 사진'** (13개 지점 중 방배카페거리점 제외 12곳에서 수집, 총 156장). 방문자 리뷰 사진·타사 사진은 쓰지 않았습니다.
- 2026-12-22 교체 컷: 히어로 ← 안산중앙점 `2023030505/13.jpg`, look-01 ← 대실역점 `1111736332/10.jpg`, about ← 가경점 `2020624076/05.png`, salon-10 ← 동성로점 `1958768403/04.jpg` (변환 스크립트 `tmp/venel-research/editorial_assets.py` · `editorial_assets_meta.json`). **6차에서 히어로(안산중앙점 화보)와 about(가경점 화보)을 서로 맞바꿈** — 히어로가 가경점 베이지 화보, about 이 안산중앙점 회색 벽 화보(원본 백업 `work/venel-build/thickframe_backup/`).
- 수집 원본·매니페스트: `tmp/venel-research/real_photos/biz/{naverPlaceId}/{idx}.jpg` · `biz_manifest.json` · `photos_gql/`(응답 원문)
- 초기 변환 스크립트: `tmp/venel-research/build_assets.py` (최대 폭 900~2200px, WebP q80~84)
- 일부 사진에 보이는 `VENEL HAIR` 워터마크는 브랜드 자체 워터마크입니다. → 2026-12-22 사용자 지시로 **전부 제거**(LaMa `lama_fp32.onnx` inpainting, 작업 스크립트 `tmp/venel-wm-check/` · 원본 백업 `tmp/venel-wm-check/backup_assets/`). 워터마크가 없는 `look-09`·`look-11`·`about`·`careers-hero`·`franchise-hero`·`salon-*`·나머지 `store-photos`·`products`는 원본 유지.
- **룩북 138컷 출처 (2026-12-22 4차 → 5차 확장)**: Google Drive 폴더 `1sXcvjhj8SiL5HZMq-5XvcfABgr-QwPxo` → `AI 모델/브넬 헤어` → `30차_260923`(45장)·`31차_261030/이미지`(44장)·`32차_261127/이미지`(49장) = **138장 전체 사용**(지각 해시 전수 비교로 중복 0건, 화질 불량 0건, 매장명·타 브랜드 사인 0건 확인). 원본 900×1200 PNG, `VENEL HAIR` 워터마크 자동 감지(`tmp/venel-drive/wm_locs_all.json` · 138장 검수 시트) 후 LaMa inpainting → WebP q82. 작업 스크립트 `tmp/venel-drive/scripts/` · 원본 `tmp/venel-drive/orig/` · 인페인팅 결과 `tmp/venel-drive/inpainted_all/` · 이전 12컷 백업 `tmp/venel-drive/backup_looks_v12/`. 매장명은 이미지 안에도, 캡션·alt에도 없음.

## 디자인 토큰 (`assets/css/venel.css` · `sub.css`) — White Editorial

- 화이트/오프화이트: `--paper:#FFFFFF; --off:#F8F8F8`
- 잉크: `--ink:#0A0A0A; --ink-2:#333333`
- 그레이/헤어라인: `--mute:#666666; --mute-2:#8F8F8F; --line:#EAEAEA; --line-2:#D8D8D8`
- 딥 블랙 포인트: `--dark:#0A0A0A` (브랜드 스테이트먼트 `#facts` · 푸터만) · `--line-dark:rgba(255,255,255,.16)`
- 포인트 컬러 없음(무채색 모노크롬). 강조는 흑↔백·헤어라인·여백으로만.
- 섹션 리듬: hero(사진) → about(#FFF) → collection(#F8F8F8) → salon(#FFF) → **facts(#0A0A0A)** → service(#FFF) → product(#F8F8F8) → voice(#FFF) → store(#FFF) → contact(#F8F8F8) → visit(#FFF) → **footer(#0A0A0A)**.
- 타이포: 영문 디스플레이 `LV Sans`(Jost 가변, 300~500) + 한글 `Pretendard Variable`(300~500 위주) + 숫자 포인트만 `LV Display`(Cormorant Garamond Light).
  - 아웃라인 텍스트 없음(`-webkit-text-stroke` 0) · `.sec-title em` 도 솔리드.
  - 키커·내비·캡션은 대문자 트래킹 `0.2em~0.34em`, 본문 16px/1.8, 한국어 제목은 Pretendard 300.
- 헤더: 화이트 고정 78px(모바일 64px), `grid: 1fr auto 1fr` 로 `LUCIEL VENEL`(15px, 자간 .36em) 중앙 배치, 좌 `About·Looks·Space·Service` / 우 `Venel·Store·예약` (Careers·Franchise는 푸터·모바일 메뉴에만). 1024px 이하 햄버거 → 화이트 전체화면 메뉴.
- 히어로: 데스크톱은 좌우 스플릿(`1.04fr / .96fr`, 높이 `calc(100svh - 78px - 프레임×2)`) — 왼쪽 화이트에 키커·`LUCIEL VENEL`·태그라인·언더라인 링크 2개, 오른쪽은 세로 화보(6차부터 베이지 스튜디오 화보 1400×1400) `object-fit:cover` 노출 + 아래쪽 캡션 비네팅. 768px 이하는 풀블리드 1컷(높이에서 하단 바 54px 제외, 링크가 바에 가리지 않음 — 하단 어두운 그라데이션 스크림으로 흰 글씨 대비 확보).
- 사진: 테두리·그림자·라운딩 없음. 룩북 3:4(4열), 스페이스 4:3(3열), 어바웃 4:5, 서비스 4:5, 제품 1:1(원래 컬러, 필터 없음).
- 리스트: 매장 카드·시술 항목·리뷰 인용·채용 카드 모두 **상단 1px 헤어라인**만 사용, 버튼은 텍스트 언더라인 링크(`예약 →` · `전화` · `플레이스` · `자세히 →`) 중심.
- 폼: 인풋은 하단 1px 언더라인만, 문의 유형은 언더라인 텍스트 토글, 동의 박스는 상단 헤어라인.
- 파비콘·터치 아이콘: 블랙 배경 + 화이트 LV 엠블럼 유지.
- **아웃터 블랙 프레임**: `--frame:22px`(≤768px `10px`) — 6차에서 12px / 5px 에서 확대. `body::after`(fixed, inset 0, `border:var(--frame) solid #000`) 한 겹만 사용(안쪽 1px 헤어라인은 사진 위에서 지저분해 3차에서 제거). `body` 패딩·`.site-head`(top/left/right)·`.mnav`(inset)·`.mbar`(left/right/bottom)·`.hero` 높이·`scroll-padding-top`·sticky 위치가 프레임 안쪽에 맞춰져 있고, `privacy/index.html` 인라인 스타일도 동일 적용. 모바일 메뉴는 두꺼워진 프레임(10px) 안에서도 375×812 화면에 전부 들어오도록 간격을 소폭 줄임.

## 배포

- 라이브: **https://luciel-venel.pages.dev/** (Cloudflare Pages `luciel-venel`, Direct Upload)
- 원본 저장소: GitHub `djaeogus321-del/salon-playbook` 의 `venel/`
- 배포 zip: `work/venel-build/venel-pages.zip` (venel 폴더를 그대로 압축) → Cloudflare Pages `luciel-venel` 새 배포에 업로드
- 검증: `work/venel-build/verify_local_final.py` · `verify_live_final.py` (3차 최종안) → `local_check_final.json` / `live_check_final.json` · 스크린샷 `work/venel-shots-final/` · `work/venel-shots-final-live/`(48장). 이전 단계: `verify_local_framed.py` · `verify_local_editorial.py` · `verify_100looks.py`(5차) · **`verify_thickframe.py`(6차 — 프레임 두께·오프셋·히어로/웨이브 교체·138컷 유지, `local_check_thickframe.json` / `live_check_thickframe.json` · `work/venel-shots-thickframe/`)**

## 데이터 출처와 확인 시점 (2026-12-21)

| 항목 | 출처 |
| --- | --- |
| 매장 13곳 (주소·좌표·전화·영업시간·예약 URL·방문자 리뷰 수) | 네이버 플레이스 모바일 매장/리뷰 페이지 2026-12-21 확인 |
| 방배카페거리점 | 네이버 플레이스 미등록 — 소상공인 상가정보(2026-11)·Google 지도(전화 02-6053-6766, 좌표 37.496428, 126.985275) 기준. 영업시간 미확인 |
| 신불당점(천안) | 2026-08 폐업 신고 후 같은 자리가 '아이드블랑 신불당점'으로 전환 → 영업 목록에서 제외하고 STORE 하단 안내 |
| 안산중앙점 | 공식 13개 리스트에 없는 2026-04 개업 지점(네이버 리뷰 914·평점 4.9) — NEW로 포함 |
| 방문자 리뷰 3개 (GUEST NOTES) | 네이버 플레이스 방문자 리뷰 원문 중 이모지 없는 문장 3개(경북대북문점·분평점·대실역점), 문장 수정 없음 |
| 브랜드 문구 | Notion `(주)토리 (new)` "브넬 브랜드 기획" (브랜드 스토리·로고 방향) |
| 제품 9종 | 브넬 공식몰 venel.co.kr |
| 시술 기준가 | 각 지점 네이버 플레이스 메뉴(디자인컷 15,000 / 일반펌 44,000 / 루트 염색 33,000 / 케라틴 클리닉 22,000 / 딥스켈프케어 33,000), 기장 추가 없음 |
| 룩북 138컷 | Google Drive `AI 모델/브넬 헤어` 공식 이미지 전체 (2026-12-22 수집 · `tmp/venel-drive/` · `manifest.json` · `wm_locs_all.json` · `looks_catalog.json`) |
| 매장·히어로·어바웃 사진 | 각 지점 네이버 플레이스 업체 사진 (2026-12-21 수집) |
| 문의 폼 | Google Form "루씨엘 브넬헤어 홈페이지 문의" (`1qnSQkwsn8Uoty30yNkqrVFzRkyyfMeHytLjTUNuLwbs`) — 아이드블랑 양식과 별도 |

## 문의 폼 구조

- 응답 URL: `https://docs.google.com/forms/d/e/1FAIpQLScjsAsagxX863TqaGUqlSBETYsDrA2DpX34Cqu2KHKcDTyiYw/formResponse`
- 문항 entry: brand `entry.1330691450` · type `entry.1300499584` · store `entry.1037204907` · date `entry.62992010` · name `entry.1179094890` · contact `entry.2084486863` · title `entry.431880324` · body `entry.1998447507` · agree `entry.1815613508`
- 접수된 응답은 Google Forms 응답함(`djaeogus321@gmail.com`)에 모입니다. Apps Script 메일 알림은 아직 연결하지 않았습니다.
