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