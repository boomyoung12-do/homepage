# API (Pages Functions)

| 경로 | 메서드 | 설명 |
|---|---|---|
| `/api/<name>-content` | GET / PUT | 콘텐츠 문서 조회 / 저장(어드민 로그인 필요). 저장 때 IndexNow 알림 |
| `/api/content` | GET | 공통 콘텐츠 |
| `/api/contact` | POST / GET | 문의 접수 / 목록(어드민) |
| `/api/login`, `/api/logout`, `/api/change-password` | POST | 어드민 인증 (로그인 실패 10회/15분/IP → 429, 비밀번호 변경 시 새 쿠키 발급) |
| `/api/upload`, `/api/video-upload` | POST | R2 업로드(어드민) |
| `/api/asset/<id>`, `/api/video/<id>` | GET | R2 파일 제공(영상은 Range 지원) |
| `/api/assets-cleanup` | POST | 쓰지 않는 R2 파일 정리 |
| `/api/translate` | POST | Workers AI 한→영 번역(어드민) |
| `/api/audit-log` | GET | 어드민 작업 기록 |
| `/sitemap.xml`, `/robots.txt` | GET/HEAD | 검색엔진용 |
