// applySeed(제품 묶음 합치기) 테스트. 실행: node --test tests/
// seed.js 는 JSON 을 import 속성 없이 가져오므로(Pages 빌드 방식), 테스트에서만 JSON 으로 읽게 한다.
import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

registerHooks({
  resolve(spec, ctx, next) {
    const r = next(spec, ctx);
    return r.url.endsWith(".json") ? { ...r, format: "json", importAttributes: { type: "json" } } : r;
  },
});
const { applySeed } = await import("../functions/_lib/seed.js");
const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), "utf8"));
const catalog = read("../content/catalog.json");
const brands = read("../content/brands.json");
const batches = [1, 2, 3, 4].map((n) => read(`../content/seed-add${n}.json`));
const first = batches[0];
const last = batches.at(-1);
const ids = (doc) => doc.products.map((p) => p.id);

test("처음 문서에 모든 묶음이 중복 없이 들어간다", () => {
  const out = applySeed("catalog-content", catalog);
  assert.equal(new Set(ids(out)).size, out.products.length);
  for (const p of batches.flatMap((b) => b.products)) assert.ok(ids(out).includes(p.id), p.id);
});

test("다시 적용해도 그대로다", () => {
  const once = applySeed("catalog-content", catalog);
  assert.deepEqual(applySeed("catalog-content", once), once);
  const b = applySeed("brands-content", brands);
  assert.deepEqual(applySeed("brands-content", b), b);
});

test("어드민이 지운 제품은 되살아나지 않는다", () => {
  const saved = applySeed("catalog-content", catalog);
  const gone = last.products[0].id;
  const edited = { ...saved, products: saved.products.filter((p) => p.id !== gone) };
  assert.ok(!ids(applySeed("catalog-content", edited)).includes(gone));
});

test("예전에 저장된 문서에는 새 묶음만 더한다", () => {
  const saved = applySeed("catalog-content", catalog);
  const gone = first.products[0].id;
  const old = {
    ...saved,
    seedBatches: batches.slice(0, -1).map((b) => b.id),
    products: saved.products.filter((p) => p.id !== gone && !last.products.some((q) => q.id === p.id)),
  };
  const out = applySeed("catalog-content", old);
  assert.ok(!ids(out).includes(gone), "첫 묶음에서 지운 제품이 살아났다");
  assert.equal(out.products.length, old.products.length + last.products.length);
  assert.deepEqual(out.seedBatches, batches.map((b) => b.id));
});
