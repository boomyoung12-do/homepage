# TESTING

## 자동 테스트
```bash
node --test
```
- `tests/seed.test.mjs`: 제품 묶음 합치기(`functions/_lib/seed.js` `applySeed`) — 중복 없음, 다시 적용해도 그대로, 어드민이 지운 제품이 되살아나지 않음, 예전 문서에는 새 묶음만 더함.
- 추가 도구 설치 없이 Node 22.15 이상으로 돈다(JSON import 는 테스트 안에서 `registerHooks`로 처리).
- 상품 묶음(`content/seed-add*.json`)을 추가하면 푸시 전에 반드시 돌린다.

## 로컬 실행
```bash
wrangler pages dev .
```
- `.dev.vars`(git 제외)에 로컬 전용 `ADMIN_PASSWORD`를 넣는다. 운영 비밀번호를 쓰지 않는다.
- 로컬 DB는 `.wrangler/state`에 생기며, 테이블은 첫 요청 때 자동으로 만들어진다. 지우면 초기화된다.
