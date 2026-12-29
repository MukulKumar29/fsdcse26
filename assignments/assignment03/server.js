const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET" && path === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello! Welcome to my Node.js server.");
  } else if (req.method === "GET" && path === "/about") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Powered-By": "Node.js",
      "X-Assignment": "3",
    });
    res.end(`<!DOCTYPE html>
<html>
<head><title>About</title></head>
<body>
  <h1>About This Server</h1>
  <p>It is built with the Node.js http module.</p>
</body>
</html>`);
  } else if (req.method === "GET" && path === "/info") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      server: {
        nodeVersion: process.version,
        platform: process.platform,
        port: Number(PORT),
        uptimeSeconds: Math.floor(process.uptime()),
      },
      request: {
        method: req.method,
        url: req.url,
        httpVersion: req.httpVersion,
        userAgent: req.headers["user-agent"],
      },
    }, null, 2));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: `404 Not Found: ${req.method} ${path}` }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
