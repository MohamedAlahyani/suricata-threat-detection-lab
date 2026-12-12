import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { basename, dirname, extname, resolve, sep } from "node:path";

const root = resolve("out");
const mediaTypes = {
  ".html": "text/html; charset=utf-8",
  ".svg": "image/svg+xml",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    let path = resolve(root, "." + pathname);
    if (path !== root && !path.startsWith(root + sep)) {
      response.writeHead(404).end();
      return;
    }
    const file = basename(path);
    const metadata = await stat(path).catch(() => null);
    if (metadata?.isDirectory()) path = resolve(path, "index.html");
    if (!metadata && /^__next\.[\w.$-]+\.txt$/.test(file)) {
      const segments = file.slice("__next.".length, -".txt".length).split(".");
      const leaf = segments.pop();
      if (segments.length && segments.every(Boolean) && leaf) {
        path = resolve(dirname(path), "__next." + segments[0], ...segments.slice(1), leaf + ".txt");
      }
    }
    if (!(await stat(path)).isFile()) throw new Error("Missing file");
    const contentType = url.searchParams.has("_rsc") && path.endsWith(".txt")
      ? "text/x-component"
      : mediaTypes[extname(path)] ?? "application/octet-stream";
    response.writeHead(200, { "Content-Type": contentType });
    createReadStream(path).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": mediaTypes[".html"] });
    const errorPage = createReadStream(resolve(root, "404.html"));
    errorPage.once("error", () => response.end("Page unavailable"));
    errorPage.pipe(response);
  }
}).listen(4173, "127.0.0.1");
