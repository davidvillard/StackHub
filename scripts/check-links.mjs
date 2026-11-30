// Comprueba que la URL de cada recurso responde. Sale con código 1 si alguna falla.
//   npm run check-links
//
// Muchos sitios bloquean bots (403/429) o Cloudflare; eso se informa como aviso, no como fallo.

import resources from "../data/resources.js";

const CONCURRENCY = 8;
const TIMEOUT_MS = 15_000;
const SOFT_STATUSES = new Set([401, 403, 405, 429, 503]);
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; StackHubLinkChecker/1.0)",
  Accept: "text/html,application/xhtml+xml,*/*",
};

async function check(url) {
  // Some servers reject HEAD; fall back to GET.
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, { method, redirect: "follow", headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.ok) return { ok: true };
      if (method === "GET") return { ok: false, soft: SOFT_STATUSES.has(res.status), reason: `HTTP ${res.status}` };
    } catch (err) {
      if (method === "GET") return { ok: false, reason: err.cause?.code || err.name };
    }
  }
}

const all = Object.entries(resources).flatMap(([category, items]) => items.map((r) => ({ ...r, category })));
const broken = [];
const warnings = [];
let next = 0;

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < all.length) {
      const r = all[next++];
      const result = await check(r.url);
      if (result.ok) continue;
      const line = `${r.category}/${r.id} ${r.url} → ${result.reason}`;
      (result.soft ? warnings : broken).push(line);
    }
  })
);

console.log(`Revisados ${all.length} enlaces.`);
if (warnings.length) console.log(`\n⚠️  Posible bloqueo anti-bot (${warnings.length}):\n${warnings.join("\n")}`);
if (broken.length) {
  console.log(`\n❌ Rotos (${broken.length}):\n${broken.join("\n")}`);
  process.exit(1);
}
console.log("✅ Ningún enlace roto.");
