# SECURITY

- 어드민 비밀번호는 Pages 비밀값 `ADMIN_PASSWORD`와 D1(변경 후)에만 있다. 문서·코드에 적지 않는다.
- 어드민 API(PUT·업로드·번역·문의 목록)는 로그인 세션을 확인한다(`functions/_lib/auth.js`).
- 어드민 작업은 감사 로그(`/api/audit-log`)에 남는다.
- boomyoung.com 외 호스트는 noindex + robots 전체 차단, www·pages.dev는 301 이동.
- `data/`(원본 자료)와 `.dev.vars`는 git에 올리지 않는다.
- 외부에서 받은 압축·엑셀은 작업 폴더 밖(임시 폴더)에 풀어서 처리한다.
