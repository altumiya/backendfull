// 1. WHAT IS A TEMPLATE ENGINE?

// A template engine generates dynamic HTML using data from Node.js.

// Normal HTML:
// <h1>Welcome</h1>

// Dynamic HTML:
// <h1>Welcome, Altaf</h1>

// The name can change depending on the user.

// WHY USE TEMPLATE ENGINES?
// 1. Display dynamic data.
// 2. Show database records.
// 3. Display arrays using loops.
// 4. Apply conditions.
// 5. Reuse common HTML components.
// 6. Generate pages from server-side data.

// 2. POPULAR TEMPLATE ENGINES

// 1. EJS (Embedded JavaScript Templates)
//    Uses HTML + JavaScript.
//    Easy for beginners.
//    Popular with Express applications.

// 2. PUG
//    Uses indentation instead of HTML tags.
//    Less HTML writing.

// 3. HANDLEBARS (hbs)
//    Uses {{variable}} syntax.
//    Uses helpers for conditions and loops.

// 4. NUNJUCKS
//    Uses {% %} and {{ }} syntax.
//    Provides template inheritance and reusable layouts.

// 5. MUSTACHE
//    Uses {{variable}} syntax.
//    Logic-less template engine.

// RECOMMENDATION:
// Start with EJS because it uses familiar JavaScript syntax.

// 3. WHAT IS EJS?

// EJS = Embedded JavaScript Templates.

// It allows us to write JavaScript inside HTML.

// Express sends data to EJS.
// EJS combines the HTML and data.
// EJS generates normal HTML.
// Browser receives the final HTML.

// IMPORTANT:
// EJS runs on the SERVER, not inside the browser.

// 4. INSTALL EJS

// Step 1: Create an Express project.

// npm init -y

// Step 2: Install Express.

// npm install express

// Step 3: Install EJS.

// npm install ejs

// Step 4: Create server.js.

// 5. PROJECT FOLDER STRUCTURE

// project/
// |
// |-- server.js
// |
// |-- views/
// |   |
// |   |-- home.ejs
// |   |-- contact.ejs
// |   |-- thankyou.ejs
// |   |-- products.ejs
// |   |
// |   |-- partials/
// |       |-- header.ejs
// |       |-- footer.ejs
// |
// |-- public/
//     |
//     |-- css/
//     |   |-- style.css
//     |
//     |-- images/

// views = Stores EJS templates.
// public = Stores CSS, images and browser JavaScript.
// partials = Stores reusable EJS components.

// 6. CONNECT EJS WITH EXPRESS

// server.js

const express = require("express");
const path = require("path");

const app = express();

const PORT = 8000;

// Tell Express to use EJS.
app.set("view engine", "ejs");

// Set the location of EJS files.
app.set("views", path.join(__dirname, "views"));

// Read HTML form data.
app.use(express.urlencoded({ extended: true }));

// Read JSON data.
app.use(express.json());

// Serve CSS, images and frontend JavaScript.
app.use(express.static(path.join(__dirname, "public")));

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// IMPORTANT:
// app.set("view engine", "ejs") tells Express which template engine to use.

// app.set("views", ...) tells Express where EJS files are stored.

// By default, Express looks inside the views folder.