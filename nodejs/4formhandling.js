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

        // 6. RECEIVE DATA USING CHUNKS

        // req is a Readable Stream.
        // Incoming data can arrive in multiple chunks.
        // Each chunk is a Buffer.

        let chunks = [];
        let totalBytes = 0;
        let tooLarge = false;

        req.on("data", (chunk) => {

            // chunk = Piece of incoming data.
            // chunk.length = Size of that piece in bytes.

            totalBytes += chunk.length;

            // Limit request body to 1 MB.

            if (totalBytes > 1000000) {
                tooLarge = true;
                chunks = [];
                return;
            }

            chunks.push(chunk);
        });

        // 7. HANDLE COMPLETE REQUEST DATA

        // end event runs when all request data is received.

        req.on("end", () => {

            if (tooLarge) {
                res.writeHead(413, {
                    "Content-Type": "text/plain"
                });

                return res.end("Request too large");
            }

            // Buffer.concat combines all received chunks.

            const buffer = Buffer.concat(chunks);

            // toString converts Buffer into readable text.

            const formData = buffer.toString("utf8");

            console.log("Raw form data:", formData);

            // 8. EXTRACT FORM DATA

            // URLSearchParams extracts submitted form values.

            const params = new URLSearchParams(formData);

            const name = params.get("name");
            const email = params.get("email");

            // trim() removes unnecessary spaces.

            if (!name?.trim() || !email?.trim()) {

                res.writeHead(400, {
                    "Content-Type": "text/plain"
                });

                return res.end("Name and email required");
            }

            // Create JavaScript object from submitted data.

            const user = {
                name: name.trim(),
                email: email.trim()
            };

            console.log("Submitted user:", user);

            // 9. SAVE DATA USING METHOD 1: appendFile()

            // appendFile:
            // Creates file if it doesn't exist.
            // Adds new data without deleting old data.

            // JSON.stringify converts object into JSON string.

            const record = JSON.stringify(user) + "\n";

            fs.appendFile("submissions.txt", record, (err) => {

                if (err) {
                    res.writeHead(500, {
                        "Content-Type": "text/plain"
                    });

                    return res.end("Unable to save data");
                }

                // 201 = Resource successfully created.

                res.writeHead(201, {
                    "Content-Type": "text/html; charset=utf-8"
                });

                // Send response and finish request.

                res.end("<h2>Form submitted successfully!</h2>");
            });

            // 10. ALTERNATIVE METHOD 2: WRITE STREAM

            // createWriteStream() writes data into a file.
            // flags: "a" means append instead of overwrite.

            // USE THIS INSTEAD OF appendFile(), NOT TOGETHER.

            /*
            const writeStream = fs.createWriteStream(
                "submissions.txt",
                { flags: "a" }
            );

            writeStream.on("error", (err) => {
                console.log("File error:", err);
            });

            writeStream.on("finish", () => {
                res.writeHead(201, {
                    "Content-Type": "text/plain"
                });

                res.end("Data saved successfully");
            });

            writeStream.end(record);
            */

        });

        return;
    }

    // 11. HANDLE UNKNOWN URL

    // 404 = Requested resource not found.

    res.writeHead(404, {
        "Content-Type": "text/plain"
    });

    res.end("Page not found");

});

// 12. START SERVER

// listen() starts the server on port 5000.

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});

// 13. TEST YOUR APPLICATION

// STEP 1:
// Run in VS Code terminal:
// node server.js

// STEP 2:
// Open browser:
// http://localhost:5000

// STEP 3:
// Enter name and email.

// STEP 4:
// Click Submit.

// STEP 5:
// Check submissions.txt.

// Example saved data:
// {"name":"Altaf","email":"altaf@gmail.com"}

// 14. COMPLETE REQUEST-RESPONSE FLOW

// 1. Browser sends GET request.
// 2. Node.js receives request.
// 3. fs.readFile() loads HTML.
// 4. Server sends HTML to browser.
// 5. User fills and submits the form.
// 6. Browser sends POST request.
// 7. Node.js receives request data.
// 8. req.on("data") receives chunks.
// 9. Buffer.concat() combines chunks.
// 10. toString() converts Buffer into text.
// 11. URLSearchParams extracts form values.
// 12. JavaScript object is created.
// 13. fs.appendFile() saves submitted data.
// 14. Server sends 201 response.
// 15. Browser displays success message.

// 15. IMPORTANT CONCEPTS

// GET = Retrieve information.
// POST = Submit information.

// fs.readFile() = Read HTML file.
// fs.writeFileSync() = Create/write HTML file.
// fs.appendFile() = Create or append file data.
// fs.createWriteStream() = Write using a stream.

// req = Incoming client request.
// res = Server response.

// req.on("data") = Receives data chunks.
// req.on("end") = All request data received.

// Buffer = Handles binary data.
// Buffer.concat() = Combines chunks.
// toString() = Converts Buffer into text.

// URLSearchParams = Extracts form values.

// res.writeHead() = Sets status and headers.
// res.end() = Sends response and finishes it.

// 200 = OK.
// 201 = Created.
// 400 = Bad Request.
// 404 = Not Found.
// 413 = Content Too Large.
// 415 = Unsupported Media Type.
// 500 = Internal Server Error.