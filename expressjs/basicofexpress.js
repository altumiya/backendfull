// 1. WHAT IS EXPRESS.JS?

// Express.js is a framework built on top of Node.js. It makes building backend applications easier.
// It helps us create servers, APIs and routes.

// WHY USE EXPRESS?
// 1. Simplifies HTTP server creation.
// 2. Makes routing easier.
// 3. Handles GET, POST, PUT, DELETE requests.
// 4. Supports middleware.
// 5. Makes REST API development easier.

// Node.js = Runtime environment.
// Express.js = Framework that runs inside Node.js.

// 2. EXPRESS.JS SETUP

// Step 1: Create a project folder.
// mkdir express-project
// cd express-project

// Step 2: Initialize Node project.
// npm init -y

// Creates package.json containing project details.

// Step 3: Install Express.
// npm install express

// Step 4: Install Nodemon.
// npm install --save-dev nodemon

// Step 5: Create server.js.

// 3. BASIC EXPRESS SERVER

import express from "express";

const app = express();
const PORT = 8000;

// Middleware: Allows Express to read JSON data.
app.use(express.json());

// Default route.
app.get("/", (req, res) => {
    res.send("Welcome to Express JS");
});

// Start server.
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// 4. HOW EXPRESS WORKS

// 1. Client sends an HTTP request.
// 2. Node.js receives the request.
// 3. Express checks registered middleware.
// 4. Express matches the requested route.
// 5. Route handler executes.
// 6. Server sends response to client.

// req = Request received from client.
// res = Response sent from server.

// 5. WHAT IS NODEMON?

// Nodemon automatically restarts the server whenever we make changes to our files.

// Without Nodemon:
// Every change requires manually restarting.

// With Nodemon:
// Server restarts automatically.

// Add scripts inside package.json:

// "scripts": {
//     "start": "node server.js",
//     "dev": "nodemon server.js"
// }

// Run:
// npm run dev

// 6. MODULE TYPES IN NODE.JS

// Node.js supports two module systems:

// 1. CommonJS
// 2. ES Modules (ESM)

// COMMONJS:
// Uses require() and module.exports.

// const express = require("express");

// module.exports = myFunction;

// Import:
// const myFunction = require("./file");

// ES MODULES:
// Uses import and export.

// import express from "express";

// export default myFunction;

// Import:
// import myFunction from "./file.js";

// 7. ES IMPORT AND EXPORT

// File: user.js

export const username = "Altaf";

export function getUser() {
    return username;
}

// File: server.js

import { username, getUser } from "./user.js";

// Named exports use curly braces.
// Import names must match exported names.

// DEFAULT EXPORT:

// File: product.js

const product = "Laptop";

export default product;

// File: server.js

import product from "./product.js";

// Default exports do not require curly braces.

// 8. NODE.JS ES MODULE ISSUE

// Problem:
// Node.js traditionally uses CommonJS.
// Using import/export may produce an error.

// Solution:
// Open package.json.

// Add:

// "type": "module"

// Example package.json:

// {
//   "name": "express-project",
//   "version": "1.0.0",
//   "type": "module",
//   "scripts": {
//       "start": "node server.js",
//       "dev": "nodemon server.js"
//   }
// }

// Now Node.js understands import/export syntax.

// IMPORTANT:
// After enabling ES Modules, use import/export consistently instead of require/module.exports.

// 9. IMPORTING FILES IN ES MODULES

// In CommonJS:
// require("./routes/user");

// In ES Modules:
// import userRoutes from "./routes/user.js";

// IMPORTANT:
// Always include the file extension (.js) when importing local files in Node ES Modules.

// 10. EXPRESS ROUTING

// Routing means deciding what happens when a particular URL receives a request.

// GET: Fetch data.
// POST: Create data.
// PUT: Update complete data.
// PATCH: Update partial data.
// DELETE: Delete data.

app.get("/users", (req, res) => {
    res.send("All users");
});

app.post("/users", (req, res) => {
    res.send("User created");
});

app.put("/users/:id", (req, res) => {
    res.send("User updated");
});

app.delete("/users/:id", (req, res) => {
    res.send("User deleted");
});