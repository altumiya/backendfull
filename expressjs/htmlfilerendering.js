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

// 12. WHAT IS express.static()?

// Websites contain static files such as:

// HTML
// CSS
// Images
// JavaScript
// Fonts

// Express needs to serve these files to the browser.

// express.static() provides this functionality.

// Example folder:

// public/
// |
// |-- css/
// |   |-- style.css
// |
// |-- images/
//     |-- safari.jpg

// Register static middleware:

// This exposes the contents of public folder.

app.use(express.static(PUBLIC_DIR));

// NOTE:
// In your actual server.js, register this middleware
// BEFORE your routes and before the 404 middleware.

// Now the browser can access:

// CSS:
// http://localhost:8000/css/style.css

// Image:
// http://localhost:8000/images/safari.jpg

// IMPORTANT:

// Do not include /public in the browser URL.

// Express treats public as the root folder.

// 13. HOW TO APPLY CSS IN EXPRESS

// Create:

// public/css/style.css

// Add this CSS:

/*
body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    padding: 30px;
}

h1 {
    color: darkgreen;
}

form {
    background: white;
    padding: 20px;
    width: 300px;
}

input {
    display: block;
    width: 90%;
    padding: 10px;
    margin: 10px 0;
}

button {
    background: darkgreen;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
}
*/

// Link the CSS file inside index.html:

// <link rel="stylesheet" href="/css/style.css">

// HOW DOES IT WORK?

// 1. Browser requests index.html.
// 2. HTML contains the CSS link.
// 3. Browser requests /css/style.css.
// 4. Express static middleware finds the CSS file.
// 5. CSS is delivered to the browser.
// 6. Browser applies the styling.

// 14. HOW TO ADD IMAGES IN EXPRESS

// Create:

// public/images/safari.jpg

// Put your image inside this folder.

// Add the following HTML:

/*
<img
    src="/images/safari.jpg"
    alt="Safari landscape"
    width="400"
>
*/

// HOW DOES IT WORK?

// 1. Browser reads the image URL.
// 2. Browser requests /images/safari.jpg.
// 3. Express static middleware searches public/images.
// 4. Express sends the image.
// 5. Browser displays it.

// IMPORTANT:

// Correct:
// src="/images/safari.jpg"

// Incorrect:
// src="/public/images/safari.jpg"

// Because public is already the static root folder.

// 15. COMPLETE SERVER.JS FILE ORDER

// Your actual server.js should follow this order:

// 1. Import dependencies.
// 2. Create Express application.
// 3. Define absolute paths.
// 4. Register middleware.
// 5. Register static middleware.
// 6. Create GET routes.
// 7. Create POST routes.
// 8. Register 404 middleware.
// 9. Start the server.

// Example:

// const express = require("express");
// const path = require("path");

// const app = express();
// const PORT = 8000;

// const ROOT_DIR = path.resolve(__dirname);
// const VIEWS_DIR = path.join(ROOT_DIR, "views");
// const PUBLIC_DIR = path.join(ROOT_DIR, "public");

// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(PUBLIC_DIR));

// app.get("/", (req, res) => {
//     res.sendFile(path.join(VIEWS_DIR, "index.html"));
// });

// app.post("/submit", (req, res) => {
//     console.log(req.body);
//     res.send("Form submitted!");
// });

// app.use((req, res) => {
//     res.status(404).sendFile(
//         path.join(VIEWS_DIR, "404.html")
//     );
// });

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

// 16. RUN YOUR EXPRESS SERVER

// Open terminal inside your project folder.

// Run:

// node server.js

// You should see:

// Server running on port 8000

// Open your browser:

// http://localhost:8000

// Test your form.

// Submit the form.

// Check the terminal for submitted data.

// Test your 404 page:

// http://localhost:8000/anything

// 17. IMPORTANT EXPRESS METHODS

// app.get()
// Handles GET requests.

// app.post()
// Handles POST requests.

// app.put()
// Handles PUT requests.

// app.delete()
// Handles DELETE requests.

// app.use()
// Registers middleware.

// res.send()
// Sends text or HTML.

// res.sendFile()
// Sends an existing file.

// res.json()
// Sends JSON data.

// res.status()
// Sets the HTTP status code.

// express.urlencoded()
// Reads HTML form data.

// express.json()
// Reads incoming JSON request bodies.

// express.static()
// Serves CSS, images, JavaScript and other static files.

// req.body
// Contains submitted request body data.

// req.params
// Contains URL parameters.

// req.query
// Contains query-string values.

// 18. QUICK INTERVIEW REVISION

// Q: What is Express.js?
// A: Express is a Node.js framework used to create servers, APIs and web applications.

// Q: What is routing?
// A: Routing decides how the server responds to a particular URL and HTTP method.

// Q: Difference between GET and POST?
// A: GET requests information.
//    POST submits information to the server.

// Q: What is middleware?
// A: Middleware is a function that executes during the request-response cycle.

// Q: Why use express.urlencoded()?
// A: To read URL-encoded HTML form data and make it available through req.body.

// Q: What is res.sendFile()?
// A: It sends an existing file from the server to the browser.

// Q: Why use path.join()?
// A: To create reliable file paths by joining directory and file names.

// Q: What is __dirname?
// A: It gives the absolute directory path of the current JavaScript file in CommonJS.

// Q: What is express.static()?
// A: It allows Express to serve static files such as CSS, images and JavaScript.

// Q: What is a 404 error?
// A: It means the requested resource was not found.

// Q: Why put 404 middleware at the end?
// A: Express checks routes in order.
//    The 404 handler should execute only when no valid route matches.

// Q: Can Express render HTML?
// A: Yes. We can use res.send() for HTML strings and res.sendFile() for existing HTML files.
