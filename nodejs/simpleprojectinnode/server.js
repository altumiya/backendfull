const http = require("http"); // Creates the web server and handles requests/responses
const fs = require("fs"); // File System: reads HTML, CSS, and JS files from your disk
const path = require("path"); // Safely builds file paths across Windows (\) and Mac/Linux (/)

const PORT = 3000;

// MIME types tell the browser how to interpret each file as Browsers don't guess file types reliably—Node must explicitly tell the browser
// whether the incoming bytes are HTML, CSS, JS, or JSON.
const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
};

// Helper function to read and send a file
// Reusable function so we don't repeat fs.readFile() for every single route.
function serveFile(res, filePath, statusCode = 200) {
    // Extract the file extension (e.g., ".css" from "style.css")
  const ext = path.extname(filePath);
  // Look up the matching Content-Type, falling back to plain text if unknown
  const contentType = MIME_TYPES[ext] || "text/plain";

  // Read the file asynchronously (non-blocking) so Node can handle other users meanwhile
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
// This callback runs EVERY time the browser makes a request (page load, CSS, JS, or fetch).
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`); // Log every request in the terminal
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = requestUrl.pathname;

  // 1. Handle POST request from the Contact form
  if (req.method === "POST" && pathname === "/api/contact") {
    let body = "";

   // In raw Node.js, request bodies arrive as a Stream of small binary chunks, not all at once.
    // The "data" event fires each time a new chunk arrives.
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
    return; // Important: stop here so Node doesn't fall through to the GET routes below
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
