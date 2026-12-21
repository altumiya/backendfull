// 1. WHAT IS A SERVER?

// A server is a computer or program that receives requests from clients and sends responses.

// Client = Browser, React application, mobile app, etc.
// Server = Backend application running on a computer.

// Example:
// User clicks Login in a React application.
// React sends login details to the backend.
// Backend checks the details and sends a response.

// 2. WHY DO WE NEED A SERVER?

// A server handles backend operations such as:

// 1. User registration and login.
// 2. Database operations.
// 3. Authentication and authorization.
// 4. Processing user information.
// 5. Payment processing.
// 6. Sending emails.
// 7. Business logic.

// IMPORTANT:
// Frontend displays information.
// Backend processes information.
// Server handles incoming requests and sends responses.

// 3. HOW NODE.JS CREATES A SERVER

// Node.js provides a built-in HTTP module.

// HTTP = Hypertext Transfer Protocol.

// It allows clients and servers to communicate.

// Import HTTP module:

const http = require("http");

// Create an HTTP server:

const server = http.createServer((req, res) => {

    // req = Incoming request from client.
    // res = Response we send back to client.

    res.write("Hello from Node.js server!");

    // End the response.
    res.end();

});

// Start the server:

server.listen(5000, () => {
    console.log("Server running on port 5000");
});

// Open:
// http://localhost:5000

// 4. WHAT IS REQUEST (req)?

// Request contains information sent by the client.

// Important request properties:

// req.url    = Requested URL.
// req.method = HTTP method (GET, POST, etc.).
// req.headers = Request headers.

// Example:

// console.log(req.url);
// console.log(req.method);
// console.log(req.headers);

// 5. WHAT IS RESPONSE (res)?

// Response is the information sent by the server back to the client.

// Important response methods in Node HTTP:

// res.write()  = Sends response data.
// res.end()    = Finishes the response.
// res.statusCode = Sets HTTP status code.
// res.setHeader() = Sets response headers.

// Example:

// res.statusCode = 200;
// res.setHeader("Content-Type", "text/plain");
// res.end("Request successful");

// IMPORTANT:
// res.end() tells the client that the response is complete.
// Do not call res.end() multiple times for one response.

// 6. HOW DOES A SERVER RESPOND?

// CLIENT sends a request.
// SERVER receives the request.
// SERVER processes the request.
// SERVER prepares the response.
// SERVER sends the response.
// CLIENT receives the response.

// Example:

// Browser → GET /users
// Server  → Processes request
// Server  → Sends users data
// Browser → Displays users data

// 7. HTTP METHODS

// GET    = Retrieve data.
// POST   = Create new data.
// PUT    = Replace existing data.
// PATCH  = Update part of existing data.
// DELETE = Delete data.

// Example API endpoints:

// GET    /users       → Get all users.
// GET    /users/10    → Get one user.
// POST   /users       → Create a user.
// PATCH  /users/10    → Update a user.
// DELETE /users/10    → Delete a user.

// 8. PASSING VARIABLES AND FUNCTIONS

// Variables declared outside the callback can be accessed inside it.

const appName1 = "My Application";

function getMessage(name) {
    return `Welcome ${name} to ${appName1}`;
}

// Example:

// const message = getMessage("Altaf");
// console.log(message);

// Functions help us reuse backend logic.

// In real projects, we separate logic into controllers, services and other modules.

// 9. NODE.JS VS EXPRESS

// Node.js provides the HTTP module to create servers.

// Express is an external framework built for Node.js.

// Express makes backend development easier.

// It provides:
// - Simple routing.
// - Middleware.
// - Request handling.
// - Response handling.
// - Error handling.

// Instead of manually handling everything using HTTP, we commonly use Express for MERN applications.

// 10. WHAT ARE EXTERNAL PACKAGES?

// Packages are ready-made code created by developers.

// We install packages when we need extra functionality.

// Examples:

// express  = Backend framework.
// mongoose = MongoDB interaction.
// cors     = Cross-origin request handling.
// dotenv   = Environment variables.
// bcrypt   = Password hashing.
// nodemon  = Automatically restarts the server.

// 11. WHAT IS NPM?

// NPM = Node Package Manager.

// It comes with Node.js.

// It helps us:
// - Install packages.
// - Remove packages.
// - Update packages.
// - Manage project dependencies.

// 12. HOW TO CREATE A NODE.JS PROJECT

// STEP 1:
// Create a folder named my-backend.

// STEP 2:
// Open it in VS Code.

// STEP 3:
// Open the terminal.

// STEP 4:
// Initialize the project:

// npm init -y

// This creates package.json.

// 13. WHAT IS PACKAGE.JSON?

// package.json stores project information.

// It contains:
// - Project name.
// - Version.
// - Scripts.
// - Dependencies.
// - Development dependencies.

// Example package.json:

// {
//   "name": "my-backend",
//   "version": "1.0.0",
//   "scripts": {
//     "start": "node server.js",
//     "dev": "nodemon server.js"
//   },
//   "dependencies": {
//     "express": "^5.0.0"
//   },
//   "devDependencies": {
//     "nodemon": "^3.0.0"
//   }
// }

// Versions above are illustrative.

// 14. HOW TO INSTALL EXTERNAL PACKAGES

// Install Express:

// npm install express

// Short form:

// npm i express

// This will:
// 1. Download Express.
// 2. Create node_modules folder.
// 3. Add Express to package.json.
// 4. Update package-lock.json.

// Install multiple packages:

// npm install express cors dotenv mongoose

// Remove a package:

// npm uninstall express

// Install packages listed in package.json:

// npm install

// 15. WHAT IS NODE_MODULES?

// node_modules stores installed packages.

// Example:
// express, cors, mongoose and their dependencies.

// It can become a large folder.

// Normally, we do not upload node_modules to GitHub.

// We add it to .gitignore.

// Other developers can recreate it using:

// npm install

// 16. WHAT IS PACKAGE-LOCK.JSON?

// package-lock.json records the exact installed dependency versions and dependency tree.

// It helps maintain consistent installations across different computers.

// Keep package-lock.json in Git.

// 17. WHAT IS NODEMON?

// Nodemon is a development tool.

// Normally, when we change backend code, we need to stop and restart the server manually.

// Nodemon automatically restarts the server whenever it detects file changes.

// It improves development speed.

// 18. INSTALLING NODEMON

// Install Nodemon as a development dependency:

// npm install --save-dev nodemon

// Short form:

// npm i -D nodemon

// WHY DEV DEPENDENCY?

// Nodemon is mainly needed during development, not when running the production application.

// 19. NODE VS NODEMON

// Without Nodemon:

// node server.js

// After changing code, manually restart the server.

// With Nodemon:

// nodemon server.js

// Nodemon automatically restarts the server.
// 20. CREATE YOUR FIRST SERVER USING PURE NODE.JS

// STEP 1: Import built-in HTTP module.
// No npm installation required.

const http = require("http");

// STEP 2: Create a variable accessible inside routes.

const appName = "My MERN Backend";

// STEP 3: Create a reusable function.

function welcomeUser(name) {
    return `Welcome ${name} to ${appName}`;
}

// STEP 4: Create HTTP server.

const server2 = http.createServer((req, res) => {

    // Parse requested URL.
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

    // req = Incoming client request.
    // res = Response sent back to client.

    // 21. GET API - CHECK SERVER

    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        return res.end("Server is working!");
    }

    // 22. GET API - URL PARAMETERS

    // Example URL: /user/Altaf

    if (url.pathname.startsWith("/user/") && req.method === "GET") {

        // Extract name from URL manually.
        // Native Node.js does not provide req.params.

        const name = decodeURIComponent(
            url.pathname.slice("/user/".length)
        );

        const message = welcomeUser(name);

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            success: true,
            message: message
        }));
    }

    // 23. GET API - QUERY PARAMETERS

    // Example URL: /users?age=25

    if (url.pathname === "/users" && req.method === "GET") {

        // Extract query parameter.
        // Equivalent to Express req.query.age.

        const age = url.searchParams.get("age");

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            success: true,
            age: age
        }));
    }

    // 24. POST API - RECEIVE CLIENT DATA

    if (req.url === "/user" && req.method === "POST") {

        // Store incoming data chunks.
        const chunks = [];

        // Receive data from client.
        req.on("data", (chunk) => {
            chunks.push(chunk);
        });

        // Runs after receiving complete request body.
        req.on("end", () => {

            try {

                // Combine chunks and convert Buffer into text.
                const body = Buffer.concat(chunks).toString("utf8");

                // Convert JSON string into JavaScript object.
                const { name, email } = JSON.parse(body);

                // Basic validation.
                if (!name || !email) {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    return res.end(JSON.stringify({
                        success: false,
                        message: "Name and email are required"
                    }));
                }

                // Send successful response.
                res.writeHead(201, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: true,
                    message: "User received successfully",
                    user: { name, email }
                }));

            } catch (error) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Invalid JSON data"
                }));
            }
        });

        return;
    }

    // 25. HANDLE UNKNOWN ROUTES

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        success: false,
        message: "API endpoint not found"
    }));

});

// 26. START SERVER

server.listen(5000, () => {
    console.log("Server running on port 5000");
});

// 27. TEST USING THUNDER CLIENT

// TEST 1: SERVER CHECK

// Method: GET
// URL: http://localhost:5000/

// Expected: 200 OK
// Response: Server is working!

// TEST 2: URL PARAMETERS

// Method: GET
// URL: http://localhost:5000/user/Altaf

// Expected: 200 OK
// Response: Welcome Altaf to My MERN Backend

// TEST 3: QUERY PARAMETERS

// Method: GET
// URL: http://localhost:5000/users?age=25

// Expected: 200 OK
// Response: { "success": true, "age": "25" }

// TEST 4: POST REQUEST

// Method: POST
// URL: http://localhost:5000/user

// Body → JSON:

// {
//     "name": "Altaf",
//     "email": "altaf@gmail.com"
// }

// Expected: 201 Created.

// 28. EXPRESS VS PURE NODE.JS
// EXPRESS:
// app.get()       = Creates GET route.
// app.post()      = Creates POST route.
// req.params      = Accesses URL parameters.
// req.query       = Accesses query parameters.
// req.body        = Accesses request body.
// res.json()      = Sends JSON response.
// express.json()  = Parses JSON request body.

// PURE NODE.JS:
// http.createServer() = Creates server.
// req.url             = Accesses requested URL.
// req.method          = Accesses HTTP method.
// URL                 = Parses URL and query parameters.
// req.on("data")      = Receives request chunks.
// req.on("end")       = Detects completed request body.
// Buffer.concat()     = Combines request chunks.
// JSON.parse()        = Converts JSON into JS object.
// res.writeHead()     = Sets status and headers.
// res.end()           = Sends and finishes response.

// IMPORTANT:
// Node.js does not automatically provide req.params, req.query or req.body like Express.

// We manually extract and process this information.

// 29. HOW TO RUN

// node server.js

// For automatic restart during development:
// npm install --save-dev nodemon
// npx nodemon server.js

// FINAL UNDERSTANDING

// Node.js executes JavaScript.
// HTTP creates the server.
// Server receives client requests.
// We manually handle routing and request data.
// Server processes information.
// Server sends responses to the client.


// creating api in node
// 1. IMPORT HTTP MODULE

// HTTP is a built-in Node.js module. No npm installation required.

const http = require("http");

// Temporary users array (not a database).
const users = [];

// 2. CREATE SERVER

const server1 = http.createServer((req, res) => {

    // req = Incoming client request.
    // res = Response sent back to the client.

    // Set response type to JSON.
    res.setHeader("Content-Type", "application/json");

    // GET API: Check server.
    if (req.url === "/api/message" && req.method === "GET") {

        res.statusCode = 200;

        return res.end(JSON.stringify({
            success: true,
            message: "Node.js API is working!"
        }));
    }

    // POST API: Create a user.
    if (req.url === "/api/users" && req.method === "POST") {

        let body = "";

        // Collect incoming request data.
        req.on("data", chunk => {
            body += chunk;
        });

        // Runs when all request data is received.
        req.on("end", () => {

            try {
                const { name, email } = JSON.parse(body);

                // Basic validation.
                if (!name || !email) {
                    res.statusCode = 400;
                    return res.end(JSON.stringify({
                        message: "Name and email required"
                    }));
                }

                const user = {
                    id: users.length + 1,
                    name,
                    email
                };

                users.push(user);

                res.statusCode = 201;

                res.end(JSON.stringify({
                    success: true,
                    message: "User created",
                    data: user
                }));

            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));
            }
        });

        return;
    }

    // API not found.
    res.statusCode = 404;
    res.end(JSON.stringify({
        message: "API endpoint not found"
    }));
});

// 3. START SERVER

server.listen(5000, () => {
    console.log("Server running on port 5000");
});

// 4. TEST USING THUNDER CLIENT

// TEST 1: GET REQUEST

// Method: GET
// URL: http://localhost:5000/api/message
// Expected status: 200 OK

// TEST 2: POST REQUEST

// Method: POST
// URL: http://localhost:5000/api/users

// Body → JSON:

// {
//     "name": "Altaf",
//     "email": "altaf@gmail.com"
// }

// Expected status: 201 Created.

// TEST 3: VALIDATION

// Send an empty JSON object: {}

// Expected status: 400 Bad Request.

// 5. RUN YOUR SERVER

// Open terminal and execute:

// node server.js

// IMPORTANT CONCEPTS:

// http.createServer() = Creates HTTP server.
// req.url             = Requested API endpoint.
// req.method          = GET, POST, PUT, DELETE, etc.
// req.on("data")      = Receives request data in chunks.
// req.on("end")       = Runs after receiving all data.
// res.statusCode      = Sets response status.
// res.setHeader()     = Sets response headers.
// JSON.parse()        = Converts JSON string into JS object.
// JSON.stringify()    = Converts JS object into JSON string.
// res.end()           = Sends and finishes the response.

// NODE.JS – GET USER INPUT FROM CMD / TERMINAL

// There are TWO common ways to get user input:
// 1. process.argv
// 2. readline

// 1. USING process.argv

// process.argv stores arguments passed while running a file.

// Run in terminal:
// node app.js Altaf 25

// Access the arguments:

const name = process.argv[2];
const age = process.argv[3];

console.log("Name:", name);
console.log("Age:", age);

// OUTPUT:
// Name: Altaf
// Age: 25

// IMPORTANT:
// process.argv[0] = Node.js executable path.
// process.argv[1] = Current JS file path.
// process.argv[2] = First user input.
// process.argv[3] = Second user input.

// All inputs are received as strings.

// Convert string into number:
// const age = Number(process.argv[3]);

// 2. USING READLINE

// readline is a built-in Node.js module. It allows us to ask questions while the program runs.

// Import readline:
const readline = require("readline");

// Create input/output interface:
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask for user input:
rl.question("Enter your name: ", (username) => {

    // Ask another question:
    rl.question("Enter your age: ", (userAge) => {

        console.log("Welcome:", username);
        console.log("Your age:", Number(userAge));

        // Close the input interface:
        rl.close();
    });
});

// 3. IMPORTANT TERMS

// process.argv = Gets command-line arguments.

// readline = Gets interactive user input.

// process.stdin = Reads input from terminal.

// process.stdout = Displays output in terminal.

// rl.question() = Asks the user a question.

// rl.close() = Closes the input interface.

// Number() = Converts string into number.

// 4. DIFFERENCE

// process.argv:
// Input is provided while running the command.

// Example:
// node app.js Altaf 25

// readline:
// Program asks the user for input during execution.

// Example:
// Enter your name: Altaf

// REMEMBER

// process.argv = Command-line arguments.

// readline = Interactive terminal input.

// Both are useful when building Node.js applications.
