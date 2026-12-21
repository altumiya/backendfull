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