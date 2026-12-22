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

// 7. UNDERSTANDING MIDDLEWARE

// Middleware is a function that executes between receiving a request and sending a response.

// Express uses middleware for:
// 1. Reading form data.
// 2. Serving static files.
// 3. Authentication.
// 4. Logging.
// 5. Error handling.

// Middleware syntax:

// app.use(middlewareFunction);

// EXPRESS URL-ENCODED MIDDLEWARE:

app.use(express.urlencoded({ extended: true }));

// WHY IS THIS IMPORTANT?

// HTML forms send data to the server.

// Express needs to understand that form data.

// express.urlencoded() reads URL-encoded form data.

// After this middleware, access form data using:

// req.body

// Without it, req.body may be undefined.

// IMPORTANT:
// Register middleware BEFORE the routes that need it.

// 8. HANDLE FORM SUBMISSION USING POST

// When the user submits the form:

// Browser sends POST request to /submit.

// Express receives the request.

// express.urlencoded() reads the form data.

// req.body contains the submitted values.

// Example POST route:

app.post("/submit", (req, res) => {

    // Read submitted form values.
    const username = req.body.username;

    const email = req.body.email;

    // Display data in the terminal.
    console.log("Name:", username);
    console.log("Email:", email);

    // Send response to browser.
    res.send(`
        <h1>Form Submitted Successfully!</h1>
        <p>Welcome, ${escapeHTML(username)}!</p>
        <p>Email: ${escapeHTML(email)}</p>
    `);

});

// IMPORTANT:

// GET request:
// Usually used to request a page or information.

// POST request:
// Usually used to submit information.

// req.body:
// Contains submitted form data.

// res.send():
// Sends the response to the browser.

// 9. BASIC HTML OUTPUT SAFETY

// Never directly trust data submitted by users.

// A user could submit HTML or JavaScript code.

// escapeHTML() converts special characters
// into safe HTML entities.

function escapeHTML(value = "") {

    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}

// This helps prevent user-submitted HTML from being interpreted as executable markup.

// Also validate form data on the server.

// Browser-side required fields alone are not enough.

// 10. CREATE A 404 PAGE

// What is a 404 error?

// HTTP 404 = Page Not Found.

// Example:

// http://localhost:8000/unknown-page

// The requested URL does not exist.

// Why create a custom 404 page?

// 1. Better user experience.
// 2. Shows a clear error message.
// 3. Allows users to return to the homepage.
// 4. Makes the website look professional.

// Create a file:

// views/404.html

/*
<!DOCTYPE html>
<html>
<head>
    <title>404 - Page Not Found</title>
</head>

<body>

    <h1>404 - Page Not Found</h1>

    <p>Sorry, the page you requested does not exist.</p>

    <a href="/">Go Back Home</a>

</body>
</html>
*/

// 11. CREATE A FUNCTION FOR THE 404 PAGE

// Instead of writing the same response repeatedly, create one reusable function.

// This function handles unknown URLs.

function show404Page(req, res) {

    res.status(404).sendFile(
        NOT_FOUND_PAGE,
        (error) => {

            // Fallback if the 404 HTML file is missing.
            if (error) {

                res.status(404).send(
                    "<h1>404 - Page Not Found</h1>"
                );

            }

        }
    );

}

// Register the 404 function as middleware.

app.use(show404Page);

// VERY IMPORTANT:

// Add this AFTER all your valid routes.

// Express checks routes from top to bottom.

// If no route matches, this function executes.

// If you place it before your routes, valid URLs may also show the 404 page.