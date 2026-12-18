import { createServer } from "node:http";
import { analyze, DEMO, reportJSON } from "./sessao.ts";
import { PAGE } from "./pagina.ts";

export function handle(method: string, path: string, body: string): [number, string, string] {
  if (method === "GET" && path === "/") return [200, "text/html; charset=utf-8", PAGE];
  if (method === "GET" && path === "/api/health")
    return [200, "application/json", '{"ok":true,"agente":"ara1749","porta":17490}'];
  if (method === "GET" && path === "/api/demo")
    return [200, "application/json", JSON.stringify(reportJSON(analyze(DEMO)))];
  if (method === "POST" && path === "/api/plan") {
    try {
      const input = JSON.parse(body || "{}");
      return [200, "application/json", JSON.stringify(reportJSON(analyze(input)))];
    } catch { return [400, "application/json", '{"error":"invalid JSON"}']; }
  }
  return [404, "application/json", '{"error":"not found"}'];
}

export function serve(): void {
  createServer((req, res) => {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", () => {
      const [code, type, payload] = handle(req.method || "GET", (req.url || "/").split("?")[0], body);
      res.writeHead(code, { "Content-Type": type });
      res.end(payload);
    });
  }).listen(17490, "127.0.0.1", () =>
    console.log("ARA 1749 Stand-Up Paddle Planner at http://127.0.0.1:17490"));
}
