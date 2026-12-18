import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";
import { handle } from "../src/servidor.ts";

test("three dictionaries with identical keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 30);
});
test("page has selector, localStorage and English default", () => {
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                        "ara1749-lang", '|| "en"', "127.0.0.1:17490"])
    assert.ok(PAGE.includes(marker), marker);
});
test("health, demo and plan routes", () => {
  assert.equal(handle("GET", "/api/health", "")[2],
    '{"ok":true,"agente":"ara1749","porta":17490}');
  assert.ok(handle("GET", "/api/demo", "")[2].includes("wind_kmh"));
  const [code, , payload] = handle("POST", "/api/plan", '{"distance_km":5,"wind_kmh":25}');
  assert.equal(code, 200);
  assert.ok(payload.includes("no_go"));
  assert.equal(handle("POST", "/api/plan", "not json")[0], 400);
  assert.equal(handle("GET", "/nope", "")[0], 404);
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(f, "utf8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
    assert.ok(text.includes("assets/demo.gif"), f);
  }
});
