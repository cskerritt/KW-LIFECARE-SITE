import { createServer } from "http";
import { readFileSync, existsSync, statSync } from "fs";
import { join, dirname, extname } from "path";
import { fileURLToPath } from "url";
import { gzipSync } from "zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const DIST = join(__dirname, "dist");

const MIME_TYPES = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

const COMPRESSIBLE = new Set([
  "text/html",
  "application/javascript",
  "text/css",
  "application/json",
  "image/svg+xml",
  "application/xml",
  "text/plain",
]);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const gzipCache = new Map();

const indexHtml = readFileSync(join(DIST, "index.html"));
const indexHtmlGz = gzipSync(indexHtml);

function getGzipped(filePath, content) {
  if (gzipCache.has(filePath)) {
    return gzipCache.get(filePath);
  }
  const gz = gzipSync(content);
  gzipCache.set(filePath, gz);
  return gz;
}

function acceptsGzip(req) {
  const ae = req.headers["accept-encoding"] || "";
  return ae.includes("gzip");
}

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const filePath = join(DIST, url.pathname);

  // Try to serve static file
  if (existsSync(filePath) && statSync(filePath).isFile()) {
    const ext = extname(filePath);
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    const content = readFileSync(filePath);

    // Cache control
    let cacheControl;
    if (url.pathname.startsWith("/assets/")) {
      cacheControl = "public, max-age=31536000, immutable";
    } else if (ext === ".html") {
      cacheControl = "no-cache, no-store, must-revalidate";
    } else {
      cacheControl = "public, max-age=86400";
    }

    const headers = {
      "Content-Type": mime,
      "Cache-Control": cacheControl,
      ...SECURITY_HEADERS,
    };

    // Gzip compressible text-based responses
    if (COMPRESSIBLE.has(mime) && acceptsGzip(req)) {
      const gz = getGzipped(filePath, content);
      headers["Content-Encoding"] = "gzip";
      headers["Vary"] = "Accept-Encoding";
      res.writeHead(200, headers);
      res.end(gz);
      return;
    }

    res.writeHead(200, headers);
    res.end(content);
    return;
  }

  // SPA fallback - serve index.html
  const headers = {
    "Content-Type": "text/html",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    ...SECURITY_HEADERS,
  };

  if (acceptsGzip(req)) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(200, headers);
    res.end(indexHtmlGz);
    return;
  }

  res.writeHead(200, headers);
  res.end(indexHtml);
});

server.listen(PORT, () => {
  console.log(`KWVRS server running on port ${PORT}`);
});
