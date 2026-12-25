// Serves dist/ the way GitHub Pages does: a path with no file gets a 404 and
// 404.html (if there is one). `vite preview` would hide that with a fallback.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..", "dist");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
  ".webm": "video/webm",
};

if (!existsSync(join(root, "index.html"))) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}

const fileFor = (url) => {
  let path;
  try {
    path = decodeURIComponent(new URL(url, "http://x").pathname);
  } catch {
    return null;
  }
  const file = resolve(root, "." + path);
  if (file !== root && !file.startsWith(root + sep)) return null;
  const found = existsSync(file) && statSync(file).isDirectory() ? join(file, "index.html") : file;
  return existsSync(found) ? found : null;
};

createServer((req, res) => {
  const found = fileFor(req.url ?? "/");
  const fallback = join(root, "404.html");
  const file = found ?? (existsSync(fallback) ? fallback : null);
  res.writeHead(found ? 200 : 404, {
    "Content-Type": file ? (types[extname(file)] ?? "application/octet-stream") : "text/plain",
  });
  if (!file || req.method === "HEAD") return res.end(file ? undefined : "Not found");
  createReadStream(file).pipe(res);
}).listen(Number(process.env.PORT), "127.0.0.1");
