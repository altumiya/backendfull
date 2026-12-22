// 1. CREATE AN EXPRESS SERVER

// Import Express.
const express = require("express");

// Import Node.js path module.
const path = require("path");

// Create an Express application.
const app = express();

// Define server port.
const PORT = 8000;

// Start the server.
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

// app is now our Express application.

// app.listen() starts the server.

// Express internally uses Node.js HTTP functionality.

// Browser request:
// http://localhost:8000

// Express receives the request and sends a response.

// 2. HOW EXPRESS ROUTING WORKS

// Routing means deciding what response to send when a user visits a particular URL.

// GET = Request information from the server.
// POST = Send information to the server.
// PUT = Update existing information.
// DELETE = Delete information.

// Example:

app.get("/", (req, res) => {
    res.send("Welcome to my website!");
});

// When the browser visits:
// http://localhost:8000

// Express executes the callback function.

// req = Request received from the browser.
// res = Response sent back to the browser.

// res.send() sends a response.

// 3. DIFFERENT WAYS TO SEND A RESPONSE

// METHOD 1: Send simple text.

app.get("/text", (req, res) => {
    res.send("Hello from Express!");
});

// METHOD 2: Send HTML directly.

app.get("/html", (req, res) => {
    res.send("<h1>Welcome</h1><p>Express HTML page</p>");
});

// METHOD 3: Send JSON.

app.get("/user", (req, res) => {
    res.json({
        name: "Altaf",
        role: "Developer"
    });
});

// METHOD 4: Send a complete HTML file.

// res.sendFile() sends an existing file from your computer to the browser.

// 4. UNDERSTANDING ABSOLUTE PATHS

// What is a path?

// A path tells Node.js where a file or folder is located.

// Relative path:
// ./views/index.html

// Absolute path:
// Complete location of a file on the computer.

// Why use an absolute path?

// 1. Avoid file-location errors.
// 2. Works regardless of terminal location.
// 3. Makes file delivery more reliable.

// __dirname:
// Gives the absolute directory path of the current JS file.

// path.join():
// Joins folder names and file names correctly.

// IMPROVED ABSOLUTE PATH CODE:

// Get the absolute project directory.
const ROOT_DIR = path.resolve(__dirname);

// Get the views folder location.
const VIEWS_DIR = path.join(ROOT_DIR, "views");

// Get the public folder location.
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

// Get the home page location.
const HOME_PAGE = path.join(VIEWS_DIR, "index.html");

// Get the 404 page location.
const NOT_FOUND_PAGE = path.join(VIEWS_DIR, "404.html");

// IMPORTANT:

// Avoid depending on process.cwd() for file locations.

// process.cwd() gives the directory from which Node.js was started.

// __dirname gives the directory containing this JS file.

// In CommonJS, use __dirname.
// In ES Modules, __dirname must be created manually.

// ES MODULE ABSOLUTE PATH EXAMPLE:

// import path from "node:path";
// import { fileURLToPath } from "node:url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// 5. RENDER AN HTML FILE USING EXPRESS

// Create a views folder.
// Inside it, create index.html.

// Example HTML file:

/*
<!DOCTYPE html>
<html>
<head>
    <title>Express Website</title>
</head>

<body>

    <h1>Welcome to my website</h1>

    <p>This HTML is served using Express.</p>

</body>
</html>
*/

// Now send this HTML file using Express.

// res.sendFile() sends the actual file.

app.get("/", (req, res) => {
    res.sendFile(HOME_PAGE);
});

// Visit:
// http://localhost:8000

// Express sends index.html to the browser.

// IMPORTANT:

// sendFile() requires an absolute path or an appropriate root option.

// This is why we use path.join() and __dirname.

// 6. HTML FORM WITH EXPRESS

// A form collects information from the user.

// Example:
// Name
// Email
// Submit button

// Create index.html inside the views folder.

/*
<!DOCTYPE html>
<html>
<head>

    <title>Enquiry Form</title>

    <link rel="stylesheet" href="/css/style.css">

</head>

<body>

    <h1>Contact Us</h1>

    <form action="/submit" method="POST">

        <input
            type="text"
            name="username"
            placeholder="Enter your name"
            required
        >

        <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
        >

        <button type="submit">
            Submit
        </button>

    </form>

</body>
</html>
*/

// IMPORTANT FORM ATTRIBUTES:

// action="/submit"
// Tells the browser where to send the form data.

// method="POST"
// Tells the browser to send data using POST.

// name="username"
// Identifies the input field.

// required
// Makes the browser check that the field is filled.