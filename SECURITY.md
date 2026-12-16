# SECURITY

- 어드민 비밀번호는 Pages 비밀값 `ADMIN_PASSWORD`와 D1(변경 후)에만 있다. 문서·코드에 적지 않는다.
- 어드민 API(PUT·업로드·번역·문의 목록)는 로그인 세션을 확인한다(`functions/_lib/auth.js`).
- 세션 쿠키 서명 키는 `ADMIN_PASSWORD` + D1의 현재 비밀번호 해시다. 어드민에서 비밀번호를 바꾸면 그전 쿠키는 모두 무효가 된다(바꾼 사람에게는 새 쿠키를 준다).
- 로그인은 같은 IP에서 15분 안에 10번 틀리면 429로 막는다. 새 비밀번호는 10자 이상.
- 문의는 300건을 넘으면 읽은 것만 오래된 순으로 지운다. 읽지 않은 문의는 지우지 않는다.
- GitHub 자동 배포에서는 `.assetsignore`가 적용되지 않는다. 공개하면 안 되는 파일은 `_middleware.js`에서 404로 막고 `_routes.json` include에 경로를 넣는다(*.md, 점으로 시작하는 파일, `wrangler.toml`).
- 어드민 작업은 감사 로그(`/api/audit-log`)에 남는다.
- boomyoung.com 외 호스트는 noindex + robots 전체 차단, www·pages.dev는 301 이동.
- `data/`(원본 자료)와 `.dev.vars`는 git에 올리지 않는다.
- 외부에서 받은 압축·엑셀은 작업 폴더 밖(임시 폴더)에 풀어서 처리한다.
