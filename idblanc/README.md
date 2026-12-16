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

## 디자인 규칙 (기획서)

- 컬러: Blanc `#FFFFFF` / Beige `#F6EBDD` / Sand `#ECD3B5` / Ink `#000000` / Mist `#6E6259` / Line `#E4D6C6` / Burgundy `#8B1220`(유일한 포인트)
- 서체: Wanted Sans (jsDelivr CDN) → Pretendard 대체
- 원형 프레임은 히어로 · 두피 진단 두 곳만
- 검정 배경 · 그라데이션 · 그림자 · 3D 줌 · 섹션 애니메이션 · 영문 대문자 라벨 · 버튼 화살표 금지
- 확인되지 않은 숫자, 만들어낸 후기·주소 금지
