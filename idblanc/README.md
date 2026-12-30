# 아이드블랑 홈페이지 (idblanc)

손님용 브랜드 소개 + 매장 찾기 페이지. 빌드 도구 없이 정적 파일 3종으로 동작합니다.

- `index.html` — 손님용 메인 페이지 본체 (CSS·JS 인라인)
- `careers/index.html` — 디자이너 채용·교육 (`/careers/`, STEP 2)
- `franchise/index.html` — 가맹 소개·문의 (`/franchise/`, STEP 2)
- `store/{slug}/index.html` — 지점별 페이지 61개 (STEP 2, `work/idblanc-step2/build.py`로 생성 · 2026-12-30 3곳 추가 `work/idblanc-60ho-tools/build60.py`)
- `privacy/index.html` — 개인정보처리방침 (`/privacy/`)
- `stores.json` — 매장 목록 + 각 매장 `slug` (매장 찾기 섹션·지점 페이지가 사용)
- `sitemap.xml` — 65 URL (메인·careers·franchise·privacy·지점 61)
- `assets/css/sub.css` · `assets/js/site.js` — 분리 페이지 공통 스타일·스크립트
- `assets/` — 매장 사진, 모델컷, 제품 이미지

## 데이터 출처와 갱신

| 항목 | 출처 | 확인 시점 |
| --- | --- | --- |
| 매장 58곳 (도로명 주소·전화·영업시간·예약 URL) | 네이버 플레이스 매장 홈/예약 페이지 | 2026-12-16 |
| 매장 3곳 추가 — 남악점·호매실점·전주에코시티점 (도로명 주소·전화·영업시간·예약 URL·좌표·리뷰) | 네이버 플레이스 매장 홈/리뷰/예약 페이지 | 2026-12-30 |
| 매장 58곳 공식 순번 목록 | 대현 님 제공 공식 지점 리스트 이미지(`attachments/2026-12-16/297058-f087486002fa4afeb963774476659e98.jpg`)의 `아이드블랑` 1~58번 — 같은 문서의 `루씨엘 브넬헤어` 1~13번은 제외. 1호점 연도 2020 | 2026-12-16 |
| 제품 9종 (이름·용량·판매가·이미지) | 브넬 공식몰(venel.co.kr) | 2026-12-16 |
| 후기 4건 | 네이버 플레이스 방문자 리뷰 | 2026-12-16 |
| 데미 2027년 1월 스튜디오 교육일정 (서울·부산·대전) | 데미코리아 공식 인스타그램 `@demi_korea` — 1월 교육 스케줄 게시물(`/p/Dgq-QdioL_f/`, 2026-12-08) · 세미나 게시물(`/p/Dgq6CTwILI7/`, 2026-12-07). 세부 시간·교육장 주소·전화는 데미코리아 홈페이지 `demikorea.com/education/edu_plan*.php`·`company/location*.php` | 2026-12-16 |
| 컬렉션 모델컷 9장 (`assets/collection/look-01~09.webp`) | 2026-12-16 카톡 수신 `attachments/2026-12-16/KakaoTalk_Photo_2026-12-16-15-34-1*.jpg` 9장 → sRGB 변환·960px webp | 2026-12-16 |
| 구 모델컷 14장 (`assets/models/mc-*.webp`, 페이지 미사용) | 구글 드라이브 `아이드블랑 / 32차_261127 / 이미지` | 2026-11 촬영 · 2026-12-16 컬렉션에서 제외 |
| 매장 실사진 9장 (`assets/store/`) | 네이버 메일 `djaeogus123@naver.com` — 조민지 `[아이드블랑] 매장사진 보내드립니다.`(2026-12-16 13:15, 대용량 첨부 `매장사진.zip` 328.8MB) | 촬영 2025-11~2026-11 |
| 로고 2종 (`assets/logo/`) | 2026-12-16 카톡 수신 이미지 2장 → 흰 배경 제거한 투명 PNG | 2026-12-16 |
| 서체 (`assets/fonts/`) | Noto Serif KR 가변(200–400, 한글 305자 서브셋 96KB) + Cormorant Garamond(300–500, 영문 16KB) | 2026-12-16 |
| 매장 사진 톤·화질 보정 (2026-12-16) | 원본 `매장사진.zip` → ICC(P3) sRGB 변환 → OpenCV/Pillow 결정적 색보정. 작업 폴더 `work/idblanc-store-grading/` (`grade.py`, 원본 `orig/`, 백업 `orig-webp/`, 보정본 `graded/`) | 2026-12-16 |

### 매장 사진 출처 (zip 내 폴더 → 사용 파일)

| 파일 | 매장 | 원본 폴더 |
| --- | --- | --- |
| `hero-01.webp` | 증산점 | `아이드블랑 증산점/…13-47-10_010.jpeg` |
| `band-01.webp` | 하단점 | `하단점_26.07.10/…13-27-38 008.jpeg` |
| `salon-01.webp` | 신불당점 | `신불당점_26.09.01/…13-29-01 002.jpeg` |
| `salon-02.webp` | 증산점 | `아이드블랑 증산점/…13-47-09_009.jpeg` |
| `salon-03.webp` | 대구 동성로점 | `11호점~20호점/16호 대구 동성로점/…140637660_04.jpg` |
| `salon-04.webp` | 울산 송정점 | `24호 울산 송정점/…17-10-33_003.jpeg` |
| `salon-05.webp` | 신월성점 | `신월성점_26.02.19/…13-15-04 003.jpeg` |
| `salon-06.webp` | 하단점 | `하단점_26.07.10/…13-27-38 007.jpeg` |
| `facade-night.webp` | 도담점 | `도담점_26.05.20/…13-27-13 002.png` |

### 매장 목록 갱신

1. 네이버 지도에서 `아이드블랑` 검색 → 매장 목록(플레이스 ID) 확인
2. 각 매장의 `https://m.place.naver.com/hairshop/{ID}/home` 에서
   이름 · roadAddress · phoneInfo.phone · businessHours · 예약 버튼(`/hairshop/{ID}/booking`) 추출
3. `stores.json`의 `stores` 배열에 아래 형태로 반영

```json
{
  "id": "1364462511",
  "name": "아이드블랑 고잔점",
  "sido": "경기", "sigungu": "안산시 단원구",
  "address": "경기 안산시 단원구 광덕동로 91 시티프라자 2층 203호",
  "phone": "0507-1468-6911",
  "hours": "매일 10:00–20:00",
  "placeUrl": "https://map.naver.com/p/entry/place/1364462511",
  "bookingUrl": "https://m.place.naver.com/hairshop/1364462511/booking",
  "review": { "score": 4.88, "count": 2197 },
  "verified": true,
  "checkedAt": "2026-12-16"
}
```

`bookingUrl`이 `null`이면 카드에서 예약 버튼이 자동으로 숨겨집니다.
`verified`가 `false`인 항목은 화면에 노출하지 않는 것을 원칙으로 합니다.

## 고객 문의 게시판 (비공개 접수, 2026-12-16)

- 동작: `index.html`의 `#contact` 섹션(`Contact — 08`, 헤더 내비 `Contact` · VISIT · 푸터에서 진입)에서 누구나 로그인 없이 작성 → `fetch(..., {mode:"no-cors"})`로 Google Form `formResponse`에 직접 POST(실패 시 숨은 iframe 폴백). 응답은 Google에만 저장되고 홈페이지에는 **어떤 문의 목록도 표시하지 않는다**.
- Google Form: `아이드블랑 고객 문의·불편 접수 (비공개)` — ID `1QIcqmMIY3OyxCh868aDecrc_t6iXexMniI7O6HgKwrY` (`djaeogus321@gmail.com`)
  - 공개 응답 주소: `https://docs.google.com/forms/d/e/1FAIpQLSdpZK75EdXsfPQq5AocsjenJKCdRLXCY2FVYwY4mgmbdTa0kg/viewform`
  - `formResponse` 주소: `.../d/e/1FAIpQLSdpZK75EdXsfPQq5AocsjenJKCdRLXCY2FVYwY4mgmbdTa0kg/formResponse`
  - 설정: 이메일 주소 수집 **안 함**, 응답 횟수 1회 제한 **꺼짐**(로그인 불필요) — 응답자가 구글 로그인 없이 제출 가능.
  - 문항(모두 필수, 방문일만 선택): 문의 유형(택1) · 방문 지점(61개+`본사/기타` 드롭다운) · 방문일(선택) · 작성자 성함 · 연락처(휴대폰/이메일) · 문의 제목 · 문의·불편 내용 · 개인정보 수집·이용 동의.
- 필드 매핑 (`index.html` 스크립트의 `ENTRY`):

  | 항목 | entry |
  | --- | --- |
  | 문의 유형 | `entry.367261054` |
  | 방문 지점 | `entry.1163396911` |
  | 방문일 | `entry.1009884650_year` / `_month` / `_day` |
  | 작성자 성함 | `entry.2125106773` |
  | 연락처 | `entry.1226498945` |
  | 문의 제목 | `entry.734597059` |
  | 문의·불편 내용 | `entry.2093722740` |
  | 개인정보 동의 | `entry.1676488104` (값: `개인정보 수집·이용에 동의합니다`) |

- 관리자 확인: 같은 폼에 연결된 Google Sheet(대현 님 `djaeogus321@gmail.com` 계정 전용, 비공개 — 링크는 핸드오프 보고 참고). 시트에 자동 저장되고, 폼 편집 화면의 `응답` 탭에서도 볼 수 있다.
- 방문 지점 목록은 `stores.json`을 그대로 읽어 채우므로 매장 목록 갱신 시 드롭다운도 자동 반영된다(폼 문항의 선택지는 별도라 지점이 늘면 Google Form 선택지도 함께 추가할 것).

## STEP 1 — 버건디 컬러 · 개인정보처리방침 · 문의 알림 (2026-12-17)

### 1. 포인트 컬러: 버건디 `#7A1F2E` (hover `#5E1622`)

더스티 로즈 포인트(`#BE8592` / `#A26876`)를 버건디로 교체했다. `--rose:#7A1F2E`, `--rose-deep:#5E1622`. 흰 글자 대비는 `#7A1F2E` 위 `#FFFFFF` = **10.2:1** (AA 4.5:1 이상 충족).

- 적용 범위: 버튼(`.btn--rose`, `.s-card .acts a.is-primary`, `.ct-type input:checked`), 모바일 하단 바(`.mbar a.primary`), 섹션 라벨 라인(`.kicker::before`), 룩북 인디케이터(`#heroBars .is-active`), 폼 버튼·포커스 링, 상단 스크롤 진행 선(`#scrollProgress`), CTA 샤이머 바탕, 스포트라이트 광택, 겨울 눈(밝은 섹션 톤), 파비콘(버건디 바탕 + 흰 IB).
- 어두운 섹션(SERVICE·VOICE·VISIT·푸터·STATEMENT) 위 글자·선은 `--rose-soft:#C4788A`(밝은 버건디)를 쓴다. `#7A1F2E`는 검정 위에서 대비 1.9:1로 읽히지 않기 때문이다. 포커스 링도 어두운 섹션에서만 `--rose-soft`로 바뀐다.
- 오류 표시용 색(`#C6554E`, `#B0453F`, `#8E3A34`)은 의미색이라 그대로 둔다.

### 2. 개인정보처리방침 `/privacy/`

- 푸터 맨 앞에 굵게 **`개인정보처리방침`** 링크(`.foot-legal`, 700 굵기·흰색)를 두고 `privacy/`로 연결.
- `#contact` 동의란에 **`안내 보기 — 개인정보처리방침`** 링크와 접이식 안내 안에 **`개인정보처리방침 전문 보기 →`** 링크 추가. 접이식 안내의 보유기간 문구도 방침과 같게 `회신 완료 후 1년`으로 맞춤.
- 방침 12개 조항: 총칙 / 수집 항목·방법 / 수집·이용 목적 / 보유·이용기간(회신 완료 후 1년) / 제3자 제공(없음) / 처리 위탁·국외 이전(Google LLC — Forms·Sheets, 미국) / 파기 절차·방법 / 정보주체 권리(열람·정정·삭제·처리정지) / 쿠키·자동 수집 / 안전성 확보 조치 / 개인정보 보호책임자(엄대현 1577-9111) / 방침의 변경. 운영사 ㈜베르보 · 대표 이영주 · 경기도 안산시 단원구 한양대학로 204.
- `sitemap.xml`에 `https://iedeblanc.pages.dev/privacy/` 추가(priority 0.3).

### 3. 문의 폼 — 알림·중복 제출 방지·스피너

- **메일 알림(Apps Script)**: 프로젝트 `아이드블랑 문의 알림 (홈페이지)` (`djaeogus321@gmail.com` 계정, 스크립트 ID `1yKdoHtmeIbMV8WlGc5OLDzKDF7I2CKTiFF0xfLW0oPVmzJROLvFcx3Iv` — https://script.google.com/home/projects/1yKdoHtmeIbMV8WlGc5OLDzKDF7I2CKTiFF0xfLW0oPVmzJROLvFcx3Iv/edit). `onFormSubmit` 트리거를 폼(`1QIcqmMIY3OyxCh868aDecrc_t6iXexMniI7O6HgKwrY`)에 설치해, 새 문의가 접수되면 `djaeogus321@gmail.com`으로 제목 `[아이드블랑] 새 문의 — <제목> / <지점>` 메일을 즉시 보낸다(유형·지점·방문일·성함·연락처·제목·내용 + 시트 링크). 소스: `work/idblanc-step1/gas_notify.gs`. 함수 `installTrigger`를 실행하면 트리거가 (재)설치되고, `testMail`로 시험 발송할 수 있다. 시트 알림 규칙(`도구 → 알림 설정 → 수정 알림`)은 중복 메일을 피하려고 넣지 않았다 — 필요하면 `사용자가 설문지를 제출한 경우 / 이메일 - 수시로`로 다시 켜면 된다.
- **폼 UI**: 제출 중에는 버튼이 `disabled` + `is-loading`(회전 스피너 + `접수 중…`) + `aria-busy`가 되고, `BUSY` 플래그로 중복 제출을 막는다. 성공 시 `#contactDone`(체크 드로잉 애니메이션), 실패 시 `#ctFormErr` 안내와 버튼 포커스 복귀.

## STEP 2 — 분리 페이지 · 58개 지점 · 메뉴 개편 (2026-12-17)

빌드: `work/idblanc-step2/build.py` — STEP 2 이전 원본 `work/idblanc-step2/index_prestep2.html`을 먼저 복사한 뒤 패치하므로 **몇 번을 돌려도 같은 결과**가 나온다. 생성물: `careers/`, `franchise/`, `store/*/index.html` × 58, `stores.json`의 `slug`, `sitemap.xml`, `assets/css/sub.css`, `assets/js/site.js`.

### 1. 사이트 구조

| 경로 | 내용 |
| --- | --- |
| `/` | 손님용. Education 섹션 제거, 섹션 번호 재정렬(Service 04 → Store 07 → Contact 08 → Visit 09) |
| `/careers/` | 기존 Education 섹션 이동. 성장 지원 3카드 + 숫자(전국 디자이너 427명·2026 입사 137명·연간 교육 118회) + 제휴 교육 기관 5곳 + `월별 일정은 입사 후 안내` + 채용 문의 `1577-9111 (엄대현 팀장)` |
| `/franchise/` | 가맹 수치(196억 9천·58곳·469,837명) + 가맹 지원 항목 벤토 5종 + `1577-9111` + 가맹 문의 폼 |
| `/store/{slug}/` | 지점별 58개. H1 `아이드블랑 ○○점 — {동네} 미용실`, 주소·영업시간·전화·리뷰, 네이버 예약/플레이스/전화 버튼, 매칭 사진이 있는 6개 지점만 사진(나머지는 엠블럼 패널) |
| `/privacy/` | STEP 1 그대로 |

### 2. 상단 메뉴 · 전체화면 햄버거 · 하단 바 · 푸터

- 데스크톱 상단: `About · Collection · Service · Venel · Store` + 우측 작은 링크 `Careers · Franchise` (디자이너 섹션은 이번 범위에서 제외라 `Designers` 없음).
- 모바일 햄버거(`#mnav`): 전체 화면(잉크 `#0C0B0A`) 오버레이. 항목이 위에서 아래로 `--i` 인덱스 순서대로 내려온다(`transition-delay:calc(70ms + var(--i)*55ms)`), 하단 보조 링크(디자이너 채용·가맹·고객문의)와 전화 CTA는 조금 늦게(160ms/340ms) 따라온다. `prefers-reduced-motion:reduce`면 지연·모션 없이 최종 상태.
- 모바일 하단 고정 바: `전화(tel:15779111)` · `문의하기(#contact)` · `매장 찾기(#store)` 3버튼, 가운데가 아니라 마지막 `매장 찾기`가 버건디 `#7A1F2E`.
- 푸터 맨 앞: **개인정보처리방침**(700) · 디자이너 채용 · 가맹·제휴 문의. 인스타·블로그·카카오 채널은 계정이 없어 넣지 않았다.
- 매장 카드: `예약하기 · 전화 · 플레이스` 오른쪽에 `자세히 →` → `store/{slug}/`.

### 3. 가맹 문의 폼 (Google Forms 연동)

- 기존 고객 문의 폼(`1QIcqmMIY3OyxCh868aDecrc_t6iXexMniI7O6HgKwrY`)을 그대로 쓴다. 같은 Google Sheet·Apps Script 메일 알림이 함께 동작한다.
- 폼의 `문의 유형`에 **`가맹`** 선택지를 추가했다(2026-12-17, 폼 편집 화면에서 추가). 이전 선택지 4개(매장 불편사항·시술·서비스 문의·예약·매장 이용·제휴·기타)는 그대로.
- `/franchise/` 폼은 `성함 · 연락처 · 문의 내용 · 개인정보 동의`만 받고, 숨은 값으로 `문의 유형=가맹`, `방문 지점=본사/기타`, `문의 제목=[가맹] {성함}` 을 함께 보낸다(제목 문항은 폼에서 필수라 자동 생성).
- 제출: `fetch(formResponse, {mode:"no-cors"})` → 실패 시 숨은 iframe 폴백. 제출 중 스피너 + 중복 제출 차단, 완료 화면(체크) 표시.
- 검증(2026-12-17): ① 서버에서 실제 POST 1건 → 응답 `문의 유형=가맹 / 방문 지점=본사/기타` 저장 확인, 알림 메일 `[아이드블랑] 새 문의 — [가맹] ... / 본사/기타` 수신 확인(검증 메일·시트 행은 정리). ② 페이지 제출은 네트워크를 가로채 payload를 확인(`entry.367261054=가맹`, `entry.1163396911=본사/기타`, `entry.734597059=[가맹] 이름`).

### 4. 지점 slug

58개 지점의 slug는 `work/idblanc-step2/build.py`의 `SLUGS` 표에 있다(예: 고잔점 `gojan`, 의정부역2호점 `uijeongbu-2`, 김해삼계점 `gimhae-samgye`). `stores.json`의 각 항목에 `slug` 필드로 들어가고, 메인 `자세히` 링크·지점 페이지 URL·sitemap이 모두 이 값을 쓴다. 지점을 추가하면 `SLUGS`와 `stores.json`을 함께 갱신하고 `build.py`를 다시 돌린다.

### 5. 구조화 데이터

- 지점 페이지: `HairSalon`(name·url·image·telephone·address·openingHoursSpecification·aggregateRating(평점 있는 21곳)·sameAs(플레이스)·potentialAction(예약)) + `BreadcrumbList`.
- `/careers/`, `/franchise/`: `WebPage`(+ 소속 사이트·연락처).
- 영업시간 문자열(`매일 10:00–20:00`, `평일 …·주말 …`, `월–토 …·일 휴무`)은 `build.py`의 `parse_hours()`가 `OpeningHoursSpecification`으로 변환한다. 휴무일은 스펙에서 빼고 표시 문자열만 남긴다.

## 디자인 규칙 (2026-12-16 준오스타일 전면 개편)

대현 님 지시: `그냥 기존꺼 기획 엎어버리고 준오스타일로 바꿔줄수있어?` (참고: `https://www.junohair.com/junohair#juno`).

- 기존 기획서 문구·구성은 전부 폐기: `하얀 바탕 위에, 머리를 그립니다` · `블랑, 하얀 바탕이라는 뜻입니다` · `동네 미용실` · `아이드블랑이 지키는 세 가지` · 텍스트 나열식 시술/후기/제품 목록 → 모두 제거.
- 구조: 다크 유틸리티 바(36px) → 화이트 스티키 헤더(워드마크 + 영문 대문자 내비 `ABOUT · SALON · COLLECTION · EDUCATION · SERVICE · VENEL · STORE · CONTACT` + 로즈 `매장 찾기`) → **에디토리얼 스플릿 히어로 슬라이더 9장**(신규 모델컷 9장, 좌측 카피·우측 포트레이트 / 모바일 풀블리드, 자동 6초, 좌우 화살표·인디케이터·`01 / 09`) → 팩트 스트립(58 / 2020 / 05 / VENEL) → **01 ABOUT**(필소피 + 엠블럼 + 3원칙) → **풀블리드 스테이트먼트 밴드**(`BLANC`) → **02 SALON** 비대칭 7컷 모자이크(보정된 매장 사진) → **03 COLLECTION** 9컷 3×3 룩북(신규 모델컷만, ALL·CUT·WAVE·COLOR 필터, 모바일은 첫 컷 전체폭 + 2열) → **04 EDUCATION & SUPPORT** `GROW TOGETHER`(무료 교육 지원 스토리 + 3칸 카드 + 그 아래 `MONTHLY SUPPORT SCHEDULE · 2027.01` 데미(DEMI) 1월 스튜디오 교육일정: 서울·부산·대전 3열, 지역 필터 전체/서울/부산/대전, 서울 1/26 컨설팅 세미나 카드, 데미 공식 인스타그램·홈페이지 바로가기) → **05 SERVICE** 다크 섹션(5개 시술, 행에 마우스/포커스하면 우측 이미지 스왑) → **06 VENEL** 제품 3×3 카탈로그 → **07 VOICE** 리뷰 슬라이더(다크) → **08 STORE** 매장 찾기(`stores.json` 58곳, 시·도/시·군·구/검색, 12곳씩 더 보기) → **09 CONTACT** 비공개 고객문의(`#contact`) → **10 VISIT** CTA → 다크 푸터(`㈜베르보`).
- 컬러: Paper `#FFFFFF` / Stone `#F6F4F1` / Ink `#111111` / Muted `#6F6A64` / Line `#E4E0DA` / Rose `#BE8592`(포인트, 버튼) / Rose deep `#A26876`. → **2026-12-17 STEP 1에서 포인트 컬러를 버건디 `#7A1F2E`(hover `#5E1622`)로 교체**(위 STEP 1 항목). 밴드 리듬: 화이트(팩트) → 스톤(ABOUT) → 다크 사진(STATEMENT) → 화이트(SALON) → 스톤(COLLECTION) → 화이트(EDUCATION) → 다크 `#0F0F0F`(SERVICE) → 화이트(VENEL) → 다크 사진(VOICE) → 화이트(STORE) → 스톤(CONTACT) → 다크 사진(VISIT) → 블랙(푸터).
- **EDUCATION & SUPPORT (04, 2026-12-16 개편)**: COLLECTION 바로 아래(페이지 중간) 배치. 키커 `EDUCATION & SUPPORT — 04` · 영문 타이틀 `GROW TOGETHER` · 국문 헤드라인 “아이드블랑과 함께하면, 배움은 본사가 지원합니다.” · 리드 카피 → 무료 지원 포인트 3칸 카드(01 분기별(쿼터) 시즌 트렌드 교육 · 02 데미(DEMI) 공식 아카데미 무료 지원 · 03 서울·부산·대전 전국 연계 & 세미나) → 소제목 `MONTHLY SUPPORT SCHEDULE · 2027.01` / `실제로 무료 지원 중인 데미(DEMI) 1월 교육 일정` 아래에 기존 데미 1월 일정표(전체/서울/부산/대전 필터, 3열, 1/26 매출 성장 세미나 카드, `@demi_korea`·데미코리아 교육일정 링크 유지). 섹션 번호·내비·모바일 메뉴·푸터 Explore 순서도 `01 ABOUT → 02 SALON → 03 COLLECTION → 04 EDUCATION → 05 SERVICE → 06 VENEL → 07 VOICE → 08 STORE → 09 CONTACT → 10 VISIT`로 정렬.
- 서체: 영문 대제목 `IDB Display`(Cormorant Garamond, 300–500, 대문자 자간 넓게) + 한글 제목·본문 `Pretendard Variable`(한글 대제목은 굵은 고딕 700 — 준오헤어식). `Noto Serif KR` 서브셋은 파일만 유지(새 카피 글자 미포함 가능). 외부 폰트 CDN은 Google Fonts가 이 환경에서 로드되지 않아 Pretendard는 jsdelivr로 불러온다.
- 유지 요소: 공식 로고 2종(`emblem.png`·`wordmark.png`), 포인트 버튼(2026-12-17부터 버건디 `#7A1F2E`), 겨울 눈 `#snow`, 푸터 `㈜베르보`, `stores.json` 58곳.
- 겨울 시즌: `#snow` 캔버스 — `position:fixed`·`pointer-events:none`·z-index 60(헤더·모바일 메뉴 아래), 어두운 섹션(`.hero,.statement,.service,.voice,.visit,.site-foot`)에서는 흰 눈, 밝은 섹션에서는 낮은 투명도의 더스티 로즈 톤. 파티클 22~72개, `prefers-reduced-motion: reduce`면 정지. 상단 유틸리티 바(`>1000px`만)와 히어로 상단에 `Winter · Holiday Season` 문구.
- 푸터 상호: `㈜베르보` (BERVO Co.,Ltd.) — 대표 이영주 · 사업자등록번호 `140-81-55476` · 경기도 안산시 단원구 한양대학로 204 (고잔동) · 대표전화 `1577-9111` · 통신판매업신고 `2022-경기안산-1074`.
- 확인되지 않은 숫자, 만들어낸 후기·주소 금지 (운영시간·가격은 기준일 표기)
- 매장 사진 보정 규칙(2026-12-16): 원본(매장사진.zip)은 그대로 두고 `work/idblanc-store-grading/grade.py`로만 재생성한다(생성형 AI 재합성 금지 — 매장 구조·로고 글자 보존). 목표 톤: 웜 뉴트럴 스톤(중립 화이트 a≈+0.5, b≈+3), 하이라이트 소프트 롤오프(p99≈93~96), 암부 살짝 리프트, 채도 완화·소프트 리밋, CLAHE는 평탄한 영역을 건드리지 않게 마스크, 출력 해상도는 HTML의 width/height와 동일.

## 히어로 C안(3컷 윈터 룩북 통배너) + 워터마크 제거 (2026-12-16)

- **히어로 `#hero` 교체**: 기존 에디토리얼 스플릿 슬라이더(9장, 좌 카피·우 포트레이트) → 풀와이드 **3컷 윈터 룩북 통배너**. `look-01 · look-05 · look-08` 3열(`grid-template-columns: repeat(3,1fr)`, `object-fit:cover`, `object-position:50% 16%`, `filter:brightness(.88)`) + 다크 스크림 → 중앙 `2026 WINTER`(데스크톱 `2026 WINTER LOOKBOOK`, 900px 이하에서 LOOKBOOK 숨김) + `IE DE BLANC · 58 SALONS`, 하단 중앙 준오헤어식 슬라이드 바 3개. 3세트 × 3컷 = 9컷 순환(6초 자동, 바 클릭·좌우 스와이프).
- **상단 유틸리티 바(`.util`) 제거**: 다크 36px 바(Hair Design Laboratory / Winter · Holiday Season / 가맹 문의 / VENEL 공식몰 링크) 삭제 → 화이트 스티키 헤더가 최상단. 링크는 푸터·문의 섹션에 그대로 있음.
- **모바일(390×844)**: `.hero` 높이 `calc(100svh - 194px)`(≈650px) → 3컷 세로 스트립. 하단 고정 바(`전화 문의` / `매장 찾기`) 위로 다음 `ABOUT — 01` 섹션 kicker가 보이도록 `#about` 모바일 상단 패딩 26px.
- **팩트 스트립 이동·개편**: 히어로 바로 아래 4칸(58/2020/05/VENEL) → **`01 ABOUT` 아래 `#facts`**로 이동. 2026년 실제 연간 실적 6개(연간 총 매출 **196억 9천** · 연간 방문 고객 **469,837명** · 고객 리뷰 **60,328개** · 디자이너 입사 **137명** · AI 실무 자료 배포 **554개** · 연간 교육 횟수 **118회**) 3×2 그리드 + 각주 `2026년 아이드블랑 × 루씨엘브넬 통합 연간 실적 기준`, 그 아래 `.facts-base`로 `58 SALONS / 2020 SINCE / 05 SERVICE LINES / VENEL PROFESSIONAL PRODUCT` 유지.
- **04 EDUCATION 리드문**: `2026년 한 해 동안 데미·브넬·피디하이·S3아카데미·달밤 등 다양한 과정을 연 118회 진행했습니다.` 문장 추가.
- **워터마크 제거**(`work/idblanc-wm/`, 원본 백업 `work/idblanc-wm/orig-backup/`): `look-04` = `VENEL HAIR`, `look-05`·`look-06`·`look-07`·`look-09` = `IE DE BLANC`(+작은 캡션·언더라인). `look-01`·`look-02`·`look-03`·`look-08`과 `assets/store/` 9장은 워터마크 없음. 제거 방법: 워터마크 영역 마스크 → LaMa(big-lama.pt) crop 인페인팅 → 960px WebP(q86) 재저장. (구 `assets/models/mc-*.webp` 14장은 페이지 미사용이며 워터마크가 남아 있음 — 패키지에 포함되나 화면에 노출되지 않음)

## 모션 레이어 + 브랜드 로고 모션 (2026-12-16 밤 이식, 라이브)

검증 사본 `idblanc-preview/` v2의 모션 7종을 라이브 `idblanc/`에 그대로 이식하고, 브랜드 로고 모션을 추가했다. PREVIEW 전용 요소(배지·noindex·미리보기 안내·전송 차단 가드)는 모두 뺐으며, 라이브 메타(`naver-site-verification`·`canonical`/`og:url` `https://iedeblanc.pages.dev/`)와 `#contact` 실제 접수(Google Forms `formResponse` POST)는 그대로 동작한다.

- `index.html`의 `<style id="motion-enhance">` 블록과 문서 끝의 모션 스크립트 한 블록으로만 얹는다(기존 스타일·스크립트 본문은 그대로).
- ① 실적 숫자 카운트업 — `#factsGrid [data-countup]` (`196억 9천` · `469,837명` · `60,328개` · `137명` · `554개` · `118회`), 뷰포트 진입 시 1.5초 easeOutQuart.
- ③ 섹션 제목 블러 페이드 — `#about .kicker/.h-kr` 등 섹션 헤더에 `.blurtext` / `.bt-i` 줄 단위 등장.
- ④ CTA 샤이머(`.btn--rose::after`, `.mbar a.primary::after` 3초 주기) + VOICE 후기 마퀴(`#vMarquee`/`#vTrack`, 4장 복제 8장, 42초·모바일 34초, 터치/호버 일시정지, `.v-hint`).
- ⑤ 제품·시술 카드 스포트라이트 광택 `.glare` — `.p-thumb` · `.svc-frame`, hover 환경에서 `.svc-item`도.
- ⑥ 상단 스크롤 진행 선 `#scrollProgress` — fixed 2px `#BE8592`, `scaleX` 0→1.
- ⑦ 룩북 라이트박스 `#lightbox` — COLLECTION 9컷(`#lookGrid .look`) + SALON 7컷(`.salon-mosaic .sm-item`), 좌우 버튼·스와이프·키보드(←/→/ESC)·배경 탭 닫기, 컬렉션 필터를 따라감.
- ⑧ 반투명 블러 헤더 — 스크롤 24px 초과 시 `.site-head.is-frosted` (`rgba(255,255,255,.82)` + `backdrop-filter: blur(12px) saturate(1.08)`).
- ⑨ 브랜드 로고 모션(신규):
  - 헤더 워드마크 `.brandlink img` — 첫 진입 0.7초 페이드-인(`brandIn`). `.brandlink::after` — 워드마크 PNG를 `mask-image`로 잘라낸 오버레이가 5초마다 대각선 실버/로즈 광택을 스침(`wordSheen`, 112deg 그라데이션, `background-position` 0%→100%).
  - `01 ABOUT` 엠블럼 `.about-emblem img` — `.is-in` 진입 시 `scale(.9)`·`blur(9px)` → `none`/`0` 1.15초 등장, 이어서 5초 주기 미세 부유(`emblemFloat`, `translateY(-3px)`).
- 사진 커튼 등장(`clip-path`)은 없음 — SALON·COLLECTION 사진은 처음부터 그대로 보인다(`.js .salon-mosaic .sm-item.reveal, .js #lookGrid .look.reveal{opacity:1;transform:none;transition:none}`).
- `prefers-reduced-motion: reduce`면 모든 모션 정지·최종 상태.
- 이식 스크립트: `work/idblanc-live-upgrade/patch_live.py` (preview v2 → 라이브 변환 + 로고 모션 CSS), 검증: `work/idblanc-live-upgrade/check_live_local.py`.

## 2차 수정 (2026-12-17 낮, 라이브)

빌드: `work/idblanc-2nd/build.py` (원본 `work/idblanc-2nd/index_prestep2r.html` = STEP 2 배포본, 여러 번 실행해도 동일 결과) · 검증: `work/idblanc-2nd/check_local.py` · 스타일 `assets/css/refine.css` · 모션 `assets/js/motion.js` · 라이브러리 `assets/vendor/{gsap,ScrollTrigger,lenis}.min.js`.

- **히어로**: 룩북 타이틀 아래 버튼 2개 — `[가까운 매장 찾기]`(위치 정렬 실행 + `#store`) · `[예약하기]`(`#store`). 샤이머는 `[예약하기]`에만(`.hero-btn--shimmer`). 카피 `전국 58개 살롱, 같은 기준의 상담.`을 글자 단위 Split Text로 등장(2026-12-17 수정. About 제목 `머리보다 먼저, 사람을 봅니다.`는 그대로 유지).
- **인트로**(1.5초 이내, 스크롤 고정 없음): 흰 커튼 위에 버건디 선이 가로로 그려지고(0.8초) 위·아래가 `scaleY`로 열리며(0.55초) 룩북 사진이 드러난다. 모션은 CSS 키프레임만 사용(라이브러리 실패에도 동작).
- **실적**: `469,837명 연간 방문 고객` · `60,328개 고객 리뷰` · `58 Salons` · `2020 Since` 4개만. 매출·디자이너 입사·AI 자료·교육 횟수·`루씨엘브넬` 문구는 전 페이지에서 삭제.
- **컬렉션 라이트박스**: 하단 `[이 스타일 상담 예약하기]` → 닫고 `#store`.
- **Service**: 시술별 `기준가 15,000/44,000/33,000/22,000/35,000원~`(기장 추가 없음) + 두피 케어에 `전 매장 AI 두피 진단기로 두피 상태를 먼저 확인합니다`.
- **리뷰**: 지점 중복 없이 12개(네이버 플레이스 방문자 리뷰 원문, 2026-12-17 확인) + `네이버 리뷰 60,000+` 요약. 마퀴 복제 카드 `aria-hidden="true"`.
- **매장 찾기**: 58개 지점에 네이버 플레이스 지도 좌표(위·경도) 추가 → `[내 위치로 찾기]` 거리순 정렬 + `m/km` 표시, 권한 거부·미지원 안내 문구. 시·군·구는 선택한 시·도 기준으로 동적 갱신.
- **핑크 제거**: `--rose-soft`를 버건디 `#7A1F2E`로 통일(어두운 섹션의 선·글자는 흰색 계열, 인디케이터는 버건디+흰 테두리). 폼 오류·광택·로고 시인의 분홍 계열도 버건디로 교체.
- **연락처**: `010-5629-2000` → 대표번호 `1577-9111` (index·careers·privacy·README 전수, 0건 잔존).
- **모션**: Lenis + GSAP ScrollTrigger. About 제목 Split Text·철학 문단 Scroll Reveal·컬렉션 hover 버건디 번짐·매장 갤러리 가로 패럴랙스(xPercent scrub)·PC 룩북 마우스 패럴랙스(최대 8px)·필름 그레인(opacity .04). `prefers-reduced-motion: reduce`면 전부 정지하고 완성 화면만 표시. 마그네틱 버튼·`pin`·이미지 시퀀스는 사용하지 않는다.
- 미포함(사용자 확정): `Our Designers`, `Before/After`, SNS·카톡 상담 버튼.

## 61호점 업데이트 (2026-12-30)

빌드: `work/idblanc-60ho-tools/build60.py` — `stores.json`에 3곳을 추가하고 지점 페이지 61개·`sitemap.xml`·본문 개수 문구를 갱신한다.

- 지점 수: **58 → 61** (기존 58곳은 그대로, `남악점`·`호매실점`·`전주에코시티점` 3곳 추가). 2026-12-16 공식 리스트(58번)에는 없던 3곳으로, 당시 대조 과정에서 제외됐던 호매실점·남악점이 다시 들어오고 전주에코시티점(2026-12-15 인허가)이 새로 들어왔다.
- 추가 지점 (네이버 플레이스 2026-12-30 확인)

  | 지점 | slug | 네이버 place ID | 주소 | 전화 | 영업시간 | 리뷰 |
  | --- | --- | --- | --- | --- | --- | --- |
  | 아이드블랑 남악점 | `namak` | 2032731971 | 전남광주통합특별시 무안군 삼향읍 대죽서로15번길 30 5층 501호 | 0507-1334-6766 | 매일 10:00–19:00 | 162개 (평점 미표시) |
  | 아이드블랑 호매실점 | `homaesil` | 2062716983 | 경기 수원시 권선구 금곡로102번길 49-24 4층 402, 403호 | 0507-1381-7950 | 월–금 10:00–20:00 · 토–일 10:00–19:00 | 4.97 · 347개 |
  | 아이드블랑 전주에코시티점 | `jeonju-ecocity` | 3223560402 | 전북 전주시 덕진구 세병2길 10 2층 226, 227호 | 0507-1318-6766 | 월–금 10:00–20:00 · 토–일 10:00–19:00 | 아직 리뷰 없음(0) |

  - `sido`/`sigungu`는 시·도 필터용으로 `전남`/`무안군`, `경기`/`수원시`, `전북`/`전주시`. 주소는 네이버 플레이스 도로명주소를 그대로 쓴다(남악점은 행정구역 개편 명칭 `전남광주통합특별시`).
  - 세 지점 모두 네이버 예약(`https://m.place.naver.com/hairshop/{ID}/booking`)이 열려 있다.
- 지점 페이지 61개 재생성: '전체 61개 매장 보기' 링크, 푸터 '전국 61개 살롱', 매장별 `checkedAt` 기준 안내 날짜(기존 2026-12-16 · 신규 2026-12-30).
  - 같은 시·군·구 → 같은 시·도에 다른 매장이 없으면 새로 좌표상 가까운 4곳을 `인근 지역의 다른 아이드블랑`으로 노출한다(남악점·전주에코시티점, 그리고 원래 목록이 비어 있던 무실점·도담점도 채워짐).
  - 호매실점이 수원시에 들어가면서 수원 3곳(망포·북수원한일타운·수원터미널)의 Nearby에 호매실점이 추가되고, 경기 매장들의 '경기' Nearby 최대 6곳 목록이 한 칸씩 갱신됐다.
- 본문 개수 문구 `58` → `61`: `index.html`(meta·히어로·ABOUT·실적 `61 Salons`·VOICE·STORE `storeTotal`·푸터·주석), `careers/index.html` 푸터, `franchise/index.html`(title·description·JSON-LD·kicker `Franchise · 61 Salons`·전국 61곳·`Salons 61`·전국 매장 `61곳`·푸터).
- `sitemap.xml` 65 URL — `/store/namak/`, `/store/homaesil/`, `/store/jeonju-ecocity/` 추가, 변경 페이지 `lastmod` 2026-12-30(privacy는 2026-12-17 유지).
- 2026 연간 실적 수치(196억 9천·469,837명·60,328개 리뷰·디자이너 427명)는 2026년 연간 기준 그대로 두었다.
