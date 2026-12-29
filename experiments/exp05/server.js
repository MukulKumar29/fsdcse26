const http = require("http");

const PORT = 3000;
let items = [{ id: 1, name: "Pen" }];
let nextId = 2;

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        resolve(null);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const match = req.url.match(/^\/items(?:\/(\d+))?$/);
  if (!match) return send(res, 404, { error: "Route not found" });

  const id = match[1] && Number(match[1]);

  if (req.method === "GET" && !id) return send(res, 200, items);

  if (req.method === "POST" && !id) {
    const body = await readBody(req);
    if (!body?.name) return send(res, 400, { error: "name is required" });
    const item = { id: nextId++, name: body.name };
    items.push(item);
    return send(res, 201, item);
  }

  const item = items.find((i) => i.id === id);

  if (req.method === "PUT" && id) {
    const body = await readBody(req);
    if (!item) return send(res, 404, { error: "Item not found" });
    if (!body?.name) return send(res, 400, { error: "name is required" });
    item.name = body.name;
    return send(res, 200, item);
  }

  if (req.method === "DELETE" && id) {
    if (!item) return send(res, 404, { error: "Item not found" });
    items = items.filter((i) => i.id !== id);
    return send(res, 200, { message: "Item deleted" });
  }

  send(res, 405, { error: "Method not allowed" });
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/items`));
