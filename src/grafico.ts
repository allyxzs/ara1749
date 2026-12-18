import { analyze, DEMO, formatClock } from "./sessao.ts";
// Deterministic calm-water chart of the demo session segments.
export function graficoSVG(): string {
  const r = analyze(DEMO);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420"><rect width="760" height="420" rx="24" fill="#141005"/><text x="36" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#fefce8">ARA 1749 — Board on calm water</text>`;
  s += `<text x="36" y="88" font-family="sans-serif" font-size="16" fill="#d9c58a">${r.distanceKm} km · ${formatClock(r.timeMin)} at ${r.speedKmh.toFixed(1)} km/h · wind ${r.windKmh} km/h · score ${Math.round(r.score)}/100</text>`;
  s += `<circle cx="668" cy="86" r="36" fill="#facc15" opacity="0.9"/>`;
  s += `<path d="M0 300 Q 140 278 280 296 T 560 292 T 760 286 V420 H0 Z" fill="#1c1917"/>`;
  s += `<path d="M0 300 Q 140 278 280 296 T 560 292 T 760 286" fill="none" stroke="#facc15" stroke-width="3" opacity="0.65"/>`;
  r.segmentMin.forEach((seg, i) => {
    const x = 120 + i * 104, y = 330 + (i % 2) * 26;
    s += `<ellipse cx="${x}" cy="${y}" rx="${34 + seg * 1.8}" ry="${9 + seg / 3}" fill="none" stroke="#facc15" stroke-width="2" opacity="${0.3 + i * 0.1}"/>`;
    s += `<text x="${x}" y="${y + 38}" font-family="sans-serif" font-size="13" fill="#d9c58a" text-anchor="middle">${seg} min</text>`;
  });
  s += `<g transform="rotate(-3 380 292)"><ellipse cx="380" cy="292" rx="200" ry="22" fill="#facc15"/><ellipse cx="380" cy="289" rx="162" ry="14" fill="#713f12" opacity="0.55"/></g>`;
  s += `<circle cx="366" cy="198" r="14" fill="#fef9c3"/><path d="M366 212 L362 272 M362 272 L344 290 M362 272 L382 290 M364 230 L424 272" stroke="#fef9c3" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  s += `<text x="36" y="404" font-family="sans-serif" font-size="15" fill="#d9c58a">six segments · ripple size = segment minutes · paddle into the wind first</text></svg>\n`;
  return s;
}
