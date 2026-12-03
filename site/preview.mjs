/**
 * Serves site/dist at /, /people-atlas/, and /buffett-atlas/.
 * Relative links resolve under whichever prefix you open.
 *
 *   node site/build.mjs && node site/preview.mjs
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");
const port = Number(process.env.PORT || 4173);
const prefixes = ["/people-atlas", "/buffett-atlas"];

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

function stripPrefix(urlPath) {
  for (const prefix of prefixes) {
    if (urlPath === prefix || urlPath.startsWith(`${prefix}/`)) {
      return urlPath.slice(prefix.length) || "/";
    }
  }
  return urlPath;
}

function resolveFile(urlPath) {
  const clean = stripPrefix(decodeURIComponent(urlPath.split("?")[0]));
  const rel = clean.replace(/^\/+/, "");
  const abs = path.normalize(path.join(root, rel));
  if (!abs.startsWith(root)) return null;
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
    const index = path.join(abs, "index.html");
    return fs.existsSync(index) ? index : null;
  }
  if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return abs;
  if (!path.extname(abs)) {
    const index = path.join(abs, "index.html");
    if (fs.existsSync(index)) return index;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const file = resolveFile(req.url || "/");
  if (!file) {
    const missing = path.join(root, "404.html");
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(fs.existsSync(missing) ? fs.readFileSync(missing) : "Not found");
    return;
  }
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`People Atlas preview`);
  console.log(`  http://127.0.0.1:${port}/`);
  console.log(`  http://127.0.0.1:${port}/people-atlas/`);
  console.log(`  http://127.0.0.1:${port}/buffett-atlas/`);
  console.log(`  http://127.0.0.1:${port}/people-atlas/warren-buffett/`);
  console.log(`  http://127.0.0.1:${port}/people-atlas/charles-munger/`);
});
