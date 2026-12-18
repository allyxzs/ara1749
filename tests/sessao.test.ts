import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO, formatClock } from "../src/sessao.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo totals", () => {
  const r = analyze(DEMO);
  assert.equal(formatClock(r.timeMin), "1:49");
  assert.equal(r.speedKmh.toFixed(1), "4.4");
  assert.equal(Math.round(r.score), 80);
  assert.equal(r.verdict, "go");
});
test("longer board glides faster", () => {
  assert.ok(analyze({ ...DEMO, board_ft: 12.5 }).speedKmh > analyze({ ...DEMO, board_ft: 9 }).speedKmh);
});
test("wind slows and can veto", () => {
  assert.ok(analyze({ ...DEMO, wind_kmh: 18 }).speedKmh < analyze(DEMO).speedKmh);
  assert.equal(analyze({ ...DEMO, wind_kmh: 25 }).verdict, "no_go");
  assert.equal(analyze({ ...DEMO, wind_kmh: 15 }).verdict, "caution");
});
test("ebb tide hurts score and speed", () => {
  const ebb = analyze({ ...DEMO, tide: "ebb" });
  assert.ok(ebb.score < analyze(DEMO).score);
  assert.ok(ebb.speedKmh < analyze(DEMO).speedKmh);
});
test("kcal scale with weight", () => {
  assert.ok(analyze({ ...DEMO, weight_kg: 95 }).kcal > analyze({ ...DEMO, weight_kg: 55 }).kcal);
  assert.equal(Math.round(analyze(DEMO).kcal), 786);
});
test("segments sum to session time", () => {
  const r = analyze(DEMO);
  const sum = r.segmentMin.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - r.timeMin) <= 3);
  assert.equal(r.segmentMin.length, 6);
});
test("clamps and bad tide", () => {
  const r = analyze({ distance_km: 999, wind_kmh: -3, tide: "tsunami", board_ft: 99, weight_kg: 999 });
  assert.equal(r.distanceKm, 120);
  assert.equal(r.tide, "slack");
  assert.equal(r.boardFt, 14);
});
test("grafico deterministic", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("ARA 1749"));
});
