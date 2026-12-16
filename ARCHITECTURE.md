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
1. 페이지를 렌더링할 때 `_middleware.js`(`_lib/seo.js` `renderPage`)가 그 페이지 문서와 브랜드 문서를 읽어 `<script id="page-docs">`에 실어 보낸다. 페이지 JS의 `loadContent`(`js/common.js`)는 이것을 먼저 쓰고, 없을 때만 `/api/<name>-content`를 부른다(예비 JSON 파일로 넘어가지 않는다).
2. 함수는 D1 `content` 문서를 읽고, 없으면 `content/<name>.json`을 쓴다.
3. 카탈로그·브랜드 문서는 읽을 때 `_lib/seed.js`의 `applySeed`가 엑셀 시드(`content/seed-xl.json`, `content/seed-add*.json`)를 합친다(저장하지 않음).
4. 어드민 저장 때 합친 결과와 `seedVersion`·`seedBatches`가 D1에 저장된다.

## 저장소
- D1 `boomyung-homepage-db`: 콘텐츠 문서, 문의, 관리자 비밀번호 해시, 감사 로그 (테이블 정의는 `_middleware.js` `ensureSchema` 한 곳)
- R2 `boomyung-homepage-media`: 어드민 업로드 이미지·영상
- 정적 이미지: `assets/products/xl/<바코드>.webp`(대표), `assets/products/xl/d/<바코드>[_N].webp|jpg`(상세)
