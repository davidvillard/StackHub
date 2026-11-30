// Captura una imagen 1200x900 WebP de cada recurso que aún no la tenga.
// Usa Chrome/Edge en modo headless (ya instalado en el sistema) + sharp.
//
//   npm run capture-images                 -> solo recursos sin imagen
//   npm run capture-images -- --force      -> recaptura todos
//   npm run capture-images -- lucide gsap  -> recaptura esos ids
//
// Ruta del navegador: variable CHROME_PATH o rutas por defecto de Chrome/Edge.

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import resources from "../data/resources.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "images", "resources");
const WIDTH = 1200;
const HEIGHT = 900;
const CONCURRENCY = 4;

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
if (!browser) {
  console.error("No se encontró Chrome/Edge. Define CHROME_PATH.");
  process.exit(1);
}

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyIds = args.filter((a) => !a.startsWith("--"));

const all = Object.values(resources).flat();
const todo = all.filter((r) => {
  if (onlyIds.length) return onlyIds.includes(r.id);
  return force || !fs.existsSync(path.join(OUT_DIR, `${r.id}.webp`));
});

fs.mkdirSync(OUT_DIR, { recursive: true });
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "stackhub-shots-"));

// A near-empty PNG means the page hadn't painted yet (blank screen).
const MIN_BYTES = 20_000;

function screenshot(url, file, waitFlag) {
  fs.rmSync(file, { force: true });
  return new Promise((resolve, reject) => {
    const proc = spawn(browser, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--mute-audio",
      "--no-first-run",
      `--user-data-dir=${path.join(tmpDir, path.basename(file))}-profile`,
      `--window-size=${WIDTH * 1.2},${HEIGHT * 1.2}`,
      waitFlag,
      `--screenshot=${file}`,
      url,
    ]);
    const timer = setTimeout(() => proc.kill(), 45_000);
    proc.on("error", reject);
    proc.on("exit", () => {
      clearTimeout(timer);
      fs.existsSync(file) && fs.statSync(file).size > MIN_BYTES ? resolve() : reject(new Error("sin captura"));
    });
  });
}

async function capture(resource) {
  const raw = path.join(tmpDir, `${resource.id}.png`);
  // Virtual time settles most pages; sites that never go idle need a wall-clock timeout instead.
  await screenshot(resource.url, raw, "--virtual-time-budget=8000").catch(() =>
    screenshot(resource.url, raw, "--timeout=20000")
  );
  await sharp(raw)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "top" })
    .webp({ quality: 72 })
    .toFile(path.join(OUT_DIR, `${resource.id}.webp`));
}

const escapeXml = (s) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Branded card used when a site can't be captured (anti-bot walls, blank renders).
async function placeholder(resource, file) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <rect width="100%" height="100%" fill="#16161a"/>
    <rect x="80" y="${HEIGHT / 2 - 150}" width="14" height="110" fill="#ffea00"/>
    <text x="120" y="${HEIGHT / 2 - 60}" font-family="Arial, Helvetica, sans-serif" font-size="96" font-weight="700" fill="#ededef">${escapeXml(resource.title)}</text>
    <text x="120" y="${HEIGHT / 2 + 10}" font-family="Consolas, monospace" font-size="36" fill="#8b8b94">${escapeXml(new URL(resource.url).hostname.replace(/^www\./, ""))}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(file);
}

// --placeholder <ids>: write the branded card directly (for sites that only show anti-bot walls).
if (args.includes("--placeholder")) {
  for (const r of todo) await placeholder(r, path.join(OUT_DIR, `${r.id}.webp`));
  console.log(`Placeholder generado para: ${todo.map((r) => r.id).join(", ")}`);
  process.exit(0);
}

console.log(`Capturando ${todo.length} recursos con ${path.basename(browser)}…`);
const failed = [];
let next = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < todo.length) {
      const r = todo[next++];
      try {
        await capture(r);
        console.log(`✓ ${r.id}`);
      } catch (err) {
        failed.push(r.id);
        await placeholder(r, path.join(OUT_DIR, `${r.id}.webp`));
        console.warn(`✗ ${r.id}: ${err.message} (placeholder generado)`);
      }
    }
  })
);

fs.rmSync(tmpDir, { recursive: true, force: true });
if (failed.length) {
  console.error(`Sin captura (${failed.length}), revisa o sustituye a mano: ${failed.join(", ")}`);
  process.exit(1);
}
