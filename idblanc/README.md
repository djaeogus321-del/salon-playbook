# 아이드블랑 홈페이지 (idblanc)

손님용 브랜드 소개 + 매장 찾기 페이지. 빌드 도구 없이 정적 파일 3종으로 동작합니다.

- `index.html` — 페이지 본체 (CSS·JS 인라인)
- `stores.json` — 매장 목록 (매장 찾기 섹션이 fetch로 읽음)
- `assets/` — 매장 사진, 모델컷, 제품 이미지

## 데이터 출처와 갱신

| 항목 | 출처 | 확인 시점 |
| --- | --- | --- |
| 매장 60곳 (도로명 주소·전화·영업시간·예약 URL) | 네이버 플레이스 매장 홈/예약 페이지 | 2026-12-16 |
| 제품 9종 (이름·용량·판매가·이미지) | 브넬 공식몰(venel.co.kr) | 2026-12-16 |
| 후기 4건 | 네이버 플레이스 방문자 리뷰 | 2026-12-16 |
| 모델컷 14장 | 구글 드라이브 `아이드블랑 / 32차_261127 / 이미지` | 2026-11 촬영 |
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

## 디자인 규칙 (2026-12-16 준오스타일 전면 개편)

대현 님 지시: `그냥 기존꺼 기획 엎어버리고 준오스타일로 바꿔줄수있어?` (참고: `https://www.junohair.com/junohair#juno`).

- 기존 기획서 문구·구성은 전부 폐기: `하얀 바탕 위에, 머리를 그립니다` · `블랑, 하얀 바탕이라는 뜻입니다` · `동네 미용실` · `아이드블랑이 지키는 세 가지` · 텍스트 나열식 시술/후기/제품 목록 → 모두 제거.
- 구조: 다크 유틸리티 바(36px) → 화이트 스티키 헤더(워드마크 + 영문 대문자 내비 `ABOUT · SALON · COLLECTION · SERVICE · VENEL · STORE` + 로즈 `매장 찾기`) → **풀블리드 히어로 슬라이더 4장**(자동 6.5초, 좌우 화살표·하단 인디케이터·`01 / 04`) → 팩트 스트립(60 / 2011 / 05 / VENEL) → **ABOUT**(필소피 + 엠블럼 + 3원칙) → **풀블리드 스테이트먼트 밴드**(`BLANC`) → **SALON** 비대칭 7컷 모자이크(보정된 매장 사진) → **COLLECTION** 14컷 룩북(ALL·CUT·WAVE·COLOR·MEN 필터) → **SERVICE** 다크 섹션(5개 시술, 행에 마우스/포커스하면 우측 이미지 스왑) → **VENEL** 제품 3×3 카탈로그 → **VOICE** 리뷰 슬라이더(다크) → **STORE** 매장 찾기(`stores.json` 60곳, 시·도/시·군·구/검색, 12곳씩 더 보기) → **VISIT** CTA → 다크 푸터(`㈜베르보`).
- 컬러: Paper `#FFFFFF` / Stone `#F6F4F1` / Ink `#111111` / Muted `#6F6A64` / Line `#E4E0DA` / Rose `#BE8592`(포인트, 버튼) / Rose deep `#A26876`. 밴드 리듬: 화이트 → 스톤 → 다크(사진) → 화이트 → 스톤 → 다크(#0F0F0F) → 화이트 → 다크(사진) → 화이트 → 다크(사진) → 블랙.
- 서체: 영문 대제목 `IDB Display`(Cormorant Garamond, 300–500, 대문자 자간 넓게) + 한글 제목·본문 `Pretendard Variable`(한글 대제목은 굵은 고딕 700 — 준오헤어식). `Noto Serif KR` 서브셋은 파일만 유지(새 카피 글자 미포함 가능). 외부 폰트 CDN은 Google Fonts가 이 환경에서 로드되지 않아 Pretendard는 jsdelivr로 불러온다.
- 유지 요소: 공식 로고 2종(`emblem.png`·`wordmark.png`), 핑크 포인트 버튼 `#BE8592`, 겨울 눈 `#snow`, 푸터 `㈜베르보`, `stores.json` 60곳.
- 겨울 시즌: `#snow` 캔버스 — `position:fixed`·`pointer-events:none`·z-index 60(헤더·모바일 메뉴 아래), 어두운 섹션(`.hero,.statement,.service,.voice,.visit,.site-foot`)에서는 흰 눈, 밝은 섹션에서는 낮은 투명도의 더스티 로즈 톤. 파티클 22~72개, `prefers-reduced-motion: reduce`면 정지. 상단 유틸리티 바(`>1000px`만)와 히어로 상단에 `Winter · Holiday Season` 문구.
- 푸터 상호: `㈜베르보` (BERVO Co.,Ltd.) — 대표 이영주 · 사업자등록번호 `140-81-55476` · 경기도 안산시 단원구 한양대학로 204 (고잔동) · 대표전화 `1577-9111` · 통신판매업신고 `2022-경기안산-1074`.
- 확인되지 않은 숫자, 만들어낸 후기·주소 금지 (운영시간·가격은 기준일 표기)
- 매장 사진 보정 규칙(2026-12-16): 원본(매장사진.zip)은 그대로 두고 `work/idblanc-store-grading/grade.py`로만 재생성한다(생성형 AI 재합성 금지 — 매장 구조·로고 글자 보존). 목표 톤: 웜 뉴트럴 스톤(중립 화이트 a≈+0.5, b≈+3), 하이라이트 소프트 롤오프(p99≈93~96), 암부 살짝 리프트, 채도 완화·소프트 리밋, CLAHE는 평탄한 영역을 건드리지 않게 마스크, 출력 해상도는 HTML의 width/height와 동일.
