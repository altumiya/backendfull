const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// MIME types tell the browser how to interpret each file
const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
};

// Helper function to read and send a file
function serveFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || "text/plain";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("500 - Internal Server Error");
      return;
    }
    res.writeHead(statusCode, { "Content-Type": contentType });
    res.end(data);
  });
}

// Create the HTTP server
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`); // Log every request in the terminal

  // 1. Handle POST request from the Contact form
  if (req.method === "POST" && req.url === "/api/contact") {
    let body = "";

    // Node reads incoming data in chunks (streams)
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    // Triggered once all chunks are received
    req.on("end", () => {
      try {
        const inquiry = JSON.parse(body);
        console.log("New Safari Inquiry Received:", inquiry);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: true,
            message: `Thanks, ${inquiry.name}! Your inquiry for ${inquiry.park} has been received.`,
          })
        );
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, message: "Invalid JSON data." }));
      }
    });
    return;
  }

  // 2. Serve static files from /public (CSS & JS)
  if (req.url.startsWith("/public/")) {
    const safePath = path.normalize(req.url).replace(/^(\.\.[\/\\])+/, "");
    const filePath = path.join(__dirname, safePath);
    serveFile(res, filePath);
    return;
  }

  // 3. Page routing (GET requests)
  const routes = {
    "/": "index.html",
    "/safaris": "safaris.html",
    "/about": "about.html",
    "/contact": "contact.html",
  };

  const pageFile = routes[req.url];

  if (pageFile) {
    serveFile(res, path.join(__dirname, "views", pageFile));
  } else {
    serveFile(res, path.join(__dirname, "views", "404.html"), 404);
  }
});

server.listen(PORT, () => {
  console.log(`Safari server running at http://localhost:${PORT}`);
});