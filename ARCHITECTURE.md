# ARCHITECTURE

## 구성
- 정적 HTML(`*.html`) + `js/*.js`(바닐라) + `css/` — 빌드 단계 없음
- Cloudflare Pages Functions(`functions/`)
  - `_middleware.js`: D1 테이블 자동 생성, 호스트 정리(www·pages.dev → boomyoung.com), SEO 렌더링(`_lib/seo.js`)
  - `api/*-content.js`: 페이지별 콘텐츠 문서 GET/PUT (`_lib/content-api.js`)
  - `api/contact.js`, `login.js`, `upload.js`, `asset/`, `video/`, `translate.js`(Workers AI) 등
  - `sitemap.xml.js`, `robots.txt.js`
- `_routes.json`: 함수를 타는 경로 제한

## 콘텐츠 흐름
1. 페이지 JS가 `/api/<name>-content`를 부른다.
2. 함수는 D1 `content` 문서를 읽고, 없으면 `content/<name>.json`을 쓴다.
3. 카탈로그·브랜드 문서는 읽을 때 `_lib/seed.js`의 `applySeed`가 엑셀 시드(`content/seed-xl.json`, `content/seed-add*.json`)를 합친다(저장하지 않음).
4. 어드민 저장 때 합친 결과와 `seedVersion`·`seedBatches`가 D1에 저장된다.

## 저장소
- D1 `boomyung-homepage-db`: 콘텐츠 문서, 문의, 관리자 세션, 감사 로그
- R2 `boomyung-homepage-media`: 어드민 업로드 이미지·영상
- 정적 이미지: `assets/products/xl/<바코드>.webp`(대표), `assets/products/xl/d/<바코드>[_N].webp|jpg`(상세)
