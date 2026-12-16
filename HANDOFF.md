# HANDOFF

## 현재 상태 (2026-12-16)
- 2026-12-16부터 작업 환경을 맥북으로 옮김: 저장소는 `~/boomyoung/homepage`, wrangler는 전역 설치(`wrangler pages dev .`로 로컬 실행).
- 윈도우 PC의 `data/`(git 제외 원본 자료)는 아직 맥북으로 옮기지 않았다.
- 운영 사이트 boomyoung.com 정상 운영. 카탈로그·스토어 제품 916개(기존 565 + 신규 351).
- 신규 제품은 `content/seed-add1.json` 묶음으로 들어가 있고, `functions/_lib/seed.js`가 읽을 때 합친다(`seedBatches`).
- 신규 제품 이미지: `assets/products/xl/<바코드>.webp`, 상세 `assets/products/xl/d/<바코드>[_N].webp`.

## 다음 작업자가 알아야 할 것
- 원본 압축은 `data/`(git 제외)에 있다. 처리 절차는 RUNBOOK.md.
- 이미지 없는 174개는 보류. 목록: `data/신규상품_이미지없음_보류목록.xlsx`.
- 같은 엑셀에 같은 바코드가 두 번 나오는 행이 5개 있다(벨버드패드 80p, 매일한우 4종). 모두 기존 제품이라 이번 추가와 무관.
- 상세 조각에 같은 번호의 JPG·GIF가 함께 있는 제품 4개(8809565903069 등)는 번호순·JPG 먼저로 이어 붙였다. GIF 애니메이션은 첫 장면만 들어간다.
- 푸시는 AGENTS.md의 gh 인증 방식으로.
