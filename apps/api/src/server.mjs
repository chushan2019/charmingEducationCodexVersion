import { createServer } from "node:http";

const exampleResponse = {
  name: "Charming Education API Scaffold",
  status: "ok",
  routes: [
    "GET /health",
    "GET /api/meta",
    "POST /api/error-cases",
    "POST /api/diagnosis-sessions",
    "POST /api/diagnosis-sessions/:id/complete"
  ],
  note:
    "This is a lightweight scaffold. Replace it with a production framework after the domain model is confirmed."
};

const server = createServer(async (request, response) => {
  const { method = "GET", url = "/" } = request;

  if (method === "GET" && url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (method === "GET" && url === "/api/meta") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify(exampleResponse, null, 2));
    return;
  }

  if (method === "POST" && url === "/api/error-cases") {
    const chunks = [];
    for await (const chunk of request) {
      chunks.push(chunk);
    }

    const rawBody = Buffer.concat(chunks).toString("utf8") || "{}";
    const payload = JSON.parse(rawBody);

    response.writeHead(201, { "content-type": "application/json" });
    response.end(
      JSON.stringify({
        id: "err_demo_001",
        message: "Error case accepted by scaffold",
        received: payload
      })
    );
    return;
  }

  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ error: "Not found" }));
});

server.listen(3001, () => {
  console.log("API scaffold listening on http://localhost:3001");
});

