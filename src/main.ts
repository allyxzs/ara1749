
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO, formatClock, type Report } from "./sessao.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printReport(r: Report): void {
  console.log(`SUP ${r.distanceKm.toFixed(1)} km | board ${r.boardFt.toFixed(1)} ft | wind ${r.windKmh} km/h | tide ${r.tide}`);
  console.log(`speed ${r.speedKmh.toFixed(1)} km/h | time ${formatClock(r.timeMin)} | pace ${r.paceMinKm.toFixed(1)} min/km | breaks ${r.breaks}`);
  console.log(`water ${r.waterL.toFixed(1)} L | est. ${Math.round(r.kcal)} kcal | score ${Math.round(r.score)}/100 | verdict: ${r.verdict}`);
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "--version" || cmd === "version") console.log("ara1749 1.0.0");
else if (cmd === "demo") printReport(analyze(DEMO));
else if (cmd === "plan") {
  if (!arg) { console.error("usage: ara1749 plan <file.json>"); process.exit(1); }
  printReport(analyze(JSON.parse(readFileSync(arg, "utf8"))));
} else if (cmd === "grafico") {
  if (arg) { writeFileSync(arg, graficoSVG()); console.log("wrote", arg); }
  else process.stdout.write(graficoSVG());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1749 <demo|plan <file.json>|grafico [out.svg]|serve|--version>"); process.exit(1); }
