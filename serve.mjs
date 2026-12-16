import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("./public/", import.meta.url));
const basePath = process.argv[2] ?? "/";
const port = Number(process.argv[3] ?? 4173);
if (!/^\/(?:[a-zA-Z0-9._-]+\/)?$/.test(basePath)) {
  throw new Error("Use / or a single directory such as /attizi-games/.");
}

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".ttf": "font/ttf",
  ".wav": "audio/wav",
  ".webmanifest": "application/manifest+json",
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    if (url.pathname === "/" && basePath !== "/") {
      response.writeHead(302, { Location: basePath }).end();
      return;
    }
    if (!url.pathname.startsWith(basePath)) {
      response.writeHead(404).end();
      return;
    }

    const path = decodeURIComponent(url.pathname.slice(basePath.length)) || "index.html";
    const file = resolve(publicDir, path);
    const localPath = relative(publicDir, file);
    if (localPath.startsWith("..") || isAbsolute(localPath)) {
      response.writeHead(404).end();
      return;
    }

    const data = await readFile(file);
    response.writeHead(200, {
      "Content-Type": types[extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
    }).end(data);
  } catch {
    response.writeHead(404).end();
  }
});

server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.error(`Attizi could not start because port ${port} is already in use. Pass an available port as the second argument.`);
  process.exitCode = 1;
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Attizi is available at http://127.0.0.1:${server.address().port}${basePath}`);
});
