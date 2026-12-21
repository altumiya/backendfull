// NODE.JS: HTML FORM SUBMISSION USING PURE NODE.JS

// 1. IMPORT CORE MODULES

const http = require("http");
const fs = require("fs");
const path = require("path");

// http = Creates server.
// fs = Reads and writes files.
// path = Handles file paths.

// 2. CREATE HTML FILE AUTOMATICALLY

// Browser needs HTML to display a form.
// fs will create index.html if it doesn't exist.

const htmlPath = path.join(__dirname, "index.html");

const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Node.js Form</title>
</head>
<body>

    <h2>User Registration</h2>

    <form action="/submit" method="POST">

        <input type="text"
               name="name"
               placeholder="Enter name"
               required>

        <input type="email"
               name="email"
               placeholder="Enter email"
               required>

        <button type="submit">Submit</button>

    </form>

</body>
</html>
`;

// Create HTML file only if it doesn't already exist.

if (!fs.existsSync(htmlPath)) {
    fs.writeFileSync(htmlPath, html);
}

// 3. CREATE HTTP SERVER

// createServer() receives client requests.
// req = Incoming request.
// res = Outgoing response.

const server = http.createServer((req, res) => {

    // 4. LOAD HTML FILE

    // When user visits homepage, send HTML form.
    // GET = Request to retrieve a resource.

    if (req.url === "/" && req.method === "GET") {

        // Read HTML file from the file system.

        fs.readFile(htmlPath, "utf8", (err, data) => {

            if (err) {
                res.writeHead(500, {
                    "Content-Type": "text/plain"
                });

                return res.end("Unable to load HTML");
            }

            // 200 = Successful response.
            // Content-Type tells browser HTML is coming.

            res.writeHead(200, {
                "Content-Type": "text/html; charset=utf-8"
            });

            // Send HTML to browser.
            res.end(data);
        });

        return;
    }

    // 5. HANDLE FORM SUBMISSION

    // User submits form.
    // Browser sends POST request to /submit.

    if (req.url === "/submit" && req.method === "POST") {

        // Check submitted content type.

        const contentType = req.headers["content-type"] || "";

        if (!contentType.startsWith(
            "application/x-www-form-urlencoded"
        )) {
            res.writeHead(415, {
                "Content-Type": "text/plain"
            });

            return res.end("Unsupported content type");
        }
