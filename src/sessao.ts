// SUP core: board length sets glide speed, wind and tide adjust it, and a
// conditions score gives a go / caution / no-go call. Local, zero deps.

export interface Input {
  distance_km: number;
  wind_kmh: number;
  tide: string; // slack | flood | ebb
  board_ft: number;
  weight_kg: number;
}

export interface Report {
  distanceKm: number;
  windKmh: number;
  tide: string;
  boardFt: number;
  speedKmh: number;
  timeMin: number;
  paceMinKm: number;
  breaks: number;
  waterL: number;
  kcal: number;
  score: number;
  verdict: string;
  returnAdvice: string;
  segmentMin: number[];
}

const clamp = (v: number, lo: number, hi: number): number =>
  Number.isNaN(v) ? lo : Math.max(lo, Math.min(hi, v));

export function formatClock(minutes: number): string {
  const m = Math.round(Math.max(0, minutes));
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}

export function analyze(raw: Partial<Input>): Report {
  const distanceKm = clamp(raw.distance_km ?? 8, 0.5, 120);
  const windKmh = clamp(raw.wind_kmh ?? 9, 0, 80);
  const tide = ["slack", "flood", "ebb"].includes(raw.tide ?? "") ? (raw.tide as string) : "slack";
  const boardFt = clamp(raw.board_ft ?? 10.5, 8, 14);
  const weightKg = clamp(raw.weight_kg ?? 72, 35, 160);
  const tideAdj = tide === "flood" ? 0.3 : tide === "ebb" ? -0.3 : 0;
  const speedKmh = Math.max(1.8, 4.2 + (boardFt - 9) * 0.35 - 0.07 * windKmh + tideAdj);
  const timeH = distanceKm / speedKmh;
  const score = clamp(100 - windKmh * 2.2 - (tide === "ebb" ? 10 : 0), 0, 100);
  const verdict = windKmh > 20 || score < 45 ? "no_go" : windKmh > 12 || score < 70 ? "caution" : "go";
  const returnAdvice = verdict === "no_go" ? "ret_stay" : verdict === "caution" ? "ret_hard" : "ret_easy";
  const factors = [1.0, 0.95, 1.05, 1.1, 1.0, 0.95];
  const sum = factors.reduce((a, b) => a + b, 0);
  return {
    distanceKm, windKmh, tide, boardFt, speedKmh,
    timeMin: timeH * 60, paceMinKm: 60 / speedKmh,
    breaks: Math.floor(timeH / 1.5),
    waterL: 0.5 * timeH, kcal: 6 * weightKg * timeH,
    score, verdict, returnAdvice,
    segmentMin: factors.map(f => Math.round(timeH * 60 * f / sum)),
  };
}

export const DEMO: Input = { distance_km: 8, wind_kmh: 9, tide: "flood", board_ft: 10.5, weight_kg: 72 };

export function reportJSON(r: Report): object {
  return {
    metrics: [
      { k: "time", v: formatClock(r.timeMin) },
      { k: "speed", v: r.speedKmh.toFixed(1) },
      { k: "score", v: String(Math.round(r.score)) },
      { k: "pace", v: r.paceMinKm.toFixed(1) },
    ],
    rows: [
      { k: "breaks", v: String(r.breaks) },
      { k: "water", v: `${r.waterL.toFixed(1)} L` },
      { k: "kcal", v: String(Math.round(r.kcal)) },
      { k: "verdict", v: `@verdict_${r.verdict}` },
      { k: "return", v: `@${r.returnAdvice}` },
    ],
    hero: { values: r.segmentMin },
    wind_kmh: r.windKmh,
    tide: r.tide,
  };
}
