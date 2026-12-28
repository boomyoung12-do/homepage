# SCHEMA

## D1
테이블(`content`, `assets`, `contacts`, `admin_auth`, `admin_audit_log`)은 `functions/_middleware.js`의 `ensureSchema`가 첫 요청 때 만든다. 테이블 정의는 그 한 곳에만 둔다. 콘텐츠는 키별 JSON 문서(`catalog-content`, `brands-content`, `home`, `about-content` 등).

## 카탈로그 문서 (`catalog-content`)
```
{ categories: [{id,label,labelEn}], brands: [{id,label,labelEn}], products: [...],
  seedVersion: "2026-10-xl5", seedBatches: ["2026-12-add1", "2026-12-add2", "2026-12-add3", "2026-12-add4"] }
```
제품:
```
id ("p-<바코드>" 또는 "product-<시각>"), code, nameKo, nameEn, brandId, category, petType(dog|cat|all),
spec, image, detailImages[], features[], featuresEn[], ingredients, ingredientsEn,
nutrition{protein,fat,fiber,ash,calcium,phosphorus,moisture}, shelfLife, shelfLifeEn,
origin, originEn, buyLink, b2bLink, itemNo, price, salePrice, storeBadge
```

## 브랜드 문서 (`brands-content`)
`brands`(자체 브랜드), `importedBrands`(수입·기타 브랜드: id, nameKo, nameEn, tagline, taglineEn, logo, descriptionKo/En, color, type), `seedVersion`, `seedBatches`.

## 시드 파일
- `content/seed-xl.json`: 1·2차 엑셀(제품 524개, fillByCode, enByCode, detailByCode)
- `content/seed-add1.json`: 2026-12 추가분(id, categories, brandChips, importedBrands, products)
- `content/seed-add2.json`: 2026-12-16 추가분(벨버드 30, 하우펫 3)
- `content/seed-add3.json`: 2026-12-28 추가분 171개(부명2팀 엑셀, `image: ""` — 이미지는 어드민에서 넣는다)
- `content/seed-add4.json`: 2026-12-28 다시 올린 베라스 3개(이미지는 기존 파일 사용)
