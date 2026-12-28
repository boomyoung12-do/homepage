# AGENTS.md — (주)부명 홈페이지 작업 규칙

## 프로젝트
- 운영 사이트: https://boomyoung.com (Cloudflare Pages 프로젝트 `homepage`)
- 저장소: GitHub `boomyoung12-do/homepage`, `main`에 푸시하면 자동 배포(30~60초)
- 정적 멀티 페이지 HTML/바닐라 JS + Pages Functions, D1·R2·Workers AI

## 꼭 지킬 것
- 사용자와는 한국어로만 대화한다. 사용자 호칭은 Y♥ANA.
- 작업은 맥북에서만 한다(2026-12-16부터). 운영본은 이 폴더(`~/boomyoung/homepage`) 하나다. 예전 시안(siteF, bmtest6 등)에는 배포하지 않는다.
- 메일은 카페24에 있으므로 카페24 호스팅은 해지하지 않는다.
- 비밀번호·키는 사용자가 직접 입력한다. 문서에 실제 값을 적지 않는다.
- 어드민이 저장한 D1 문서가 `content/*.json`보다 우선한다. 제품을 대량으로 넣을 때는 D1에 직접 쓰지 말고 `content/seed-*.json` + `functions/_lib/seed.js` 방식을 쓴다(RUNBOOK.md).
- 새 페이지 경로를 만들면 `_routes.json`과 `functions/_lib/seo.js`도 함께 고친다.
- `data/`는 원본 자료(대용량, git 제외)다. 커밋하지 않는다.

## 푸시
git 자격 증명 관리자 토큰이 만료돼 있으면 gh 인증으로 푸시한다:
`git -c credential.helper= -c "credential.helper=!gh auth git-credential" push`
gh 기본 계정이 `yoana78`이 아니면(`gh auth status`) 403이 난다. 이때는 앞에 `GH_TOKEN=$(gh auth token --user yoana78)`를 붙인다.

## 문서
README, PRD, ARCHITECTURE, DESIGN, SCHEMA, API, ENV, RUNBOOK, SECURITY, TESTING, DECISIONS, TODO, HANDOFF, CHANGELOG.
푸시 전에 `node --test`를 돌린다(TESTING.md). 새 `.md` 문서를 만들면 `_routes.json` include에도 넣어야 사이트에 공개되지 않는다.
작업을 마치면 TODO.md, CHANGELOG.md, HANDOFF.md를 갱신한다.
