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
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = requestUrl.pathname;

  // 1. Handle POST request from the Contact form
  if (req.method === "POST" && pathname === "/api/contact") {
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

  // 2. Serve CSS and JavaScript from publiccssandscript at /public/.
  if (req.method === "GET" && pathname.startsWith("/public/")) {
    const assetName = path.basename(pathname);
    const filePath = path.join(__dirname, "publiccssandscript", assetName);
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

  const pageFile = routes[pathname];

  if (req.method === "GET" && pageFile) {
    serveFile(res, path.join(__dirname, "viewspages", pageFile));
  } else {
    serveFile(res, path.join(__dirname, "viewspages", "errorpage.html"), 404);
  }
});

server.listen(PORT, () => {
  console.log(`Safari server running at http://localhost:${PORT}`);
});
