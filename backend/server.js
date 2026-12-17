const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const publicRoot = path.resolve(__dirname, "..", "frontend");
const port = Number(process.env.PORT) || 3000;
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function respond(res, status, message) {
  res.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "text/plain; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(message);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    respond(res, 405, "Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (error) {
    respond(res, 400, "Invalid URL");
    return;
  }

  const requestedPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  let filePath = path.resolve(publicRoot, requestedPath);
  const relativePath = path.relative(publicRoot, filePath);
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    respond(res, 403, "Forbidden");
    return;
  }

  try {
    let fileInfo = await fs.promises.stat(filePath);
    if (fileInfo.isDirectory()) {
      filePath = path.join(filePath, "index.html");
      fileInfo = await fs.promises.stat(filePath);
    }

    if (!fileInfo.isFile()) {
      respond(res, 404, "Not found");
      return;
    }

    res.writeHead(200, {
      "Cache-Control": filePath.endsWith(".html") ? "no-cache" : "public, max-age=3600",
      "Content-Length": fileInfo.size,
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Content-Type-Options": "nosniff",
    });

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on("error", (error) => {
      console.error("Failed to stream static file:", error);
      if (!res.headersSent) {
        respond(res, 500, "Internal server error");
      } else {
        res.destroy(error);
      }
    });
    stream.pipe(res);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      respond(res, 404, "Not found");
      return;
    }
    console.error("Failed to serve static file:", error);
    respond(res, 500, "Internal server error");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Labsim static server listening on port ${port}`);
});
