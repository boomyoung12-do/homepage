# ENV

| 이름 | 종류 | 설명 |
|---|---|---|
| `DB` | D1 바인딩 | `boomyung-homepage-db` |
| `MEDIA` | R2 바인딩 | `boomyung-homepage-media` |
| `AI` | Workers AI 바인딩 | 어드민 자동 번역 |
| `ADMIN_PASSWORD` | 비밀값 | 어드민 초기 로그인 비밀번호. Pages → homepage → Settings → Variables and Secrets 에서 설정 |

로컬 개발은 `.dev.vars`(git 제외)에 비밀값을 둔다. 이름은 `.env.example` 참고.
