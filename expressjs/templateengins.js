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

// 7. HOW TO CHANGE THE VIEWS FOLDER NAME?

// Suppose you want to use "templates" instead of "views".

// Folder structure:
//
// project/
// |
// |-- server.js
// |
// |-- templates/
//     |-- home.ejs

// Change this:

// app.set("views", path.join(__dirname, "views"));

// To this:

// app.set("views", path.join(__dirname, "templates"));

// That's it!

// IMPORTANT:
// The folder name can be anything. The template extension should remain .ejs.

// 8. WHAT IS res.render()?

// res.render() renders an EJS file and sends the generated HTML to the browser.

// Syntax:

// res.render("filename", { data });

// Example:

app.get("/", (req, res) => {

    res.render("home");

});

// Express looks for:
// views/home.ejs

// You don't need to write the .ejs extension when the view engine is configured.

// 9. PASS DATA FROM ROUTE TO EJS

// server.js

app.get("/home", (req, res) => {

    res.render("home", {

        username: "Altaf",
        title: "My Website"

    });

});

// home.ejs

/*
<!DOCTYPE html>
<html>
<head>
    <title><%= title %></title>
</head>

<body>

    <h1>Welcome, <%= username %></h1>

</body>
</html>
*/

// OUTPUT:
// Welcome, Altaf

// The route sends data.
// EJS receives data.
// EJS replaces variables with actual values.

// 10. EJS IMPORTANT SYNTAX

// <%= variable %>
// Displays a value with HTML escaping.

// Example:
// <h1><%= username %></h1>

// <% code %>
// Executes JavaScript without displaying its result.

// Example:
// <% const age = 25; %>

// <%- variable %>
// Outputs unescaped HTML.

// Example:
// <%- htmlContent %>

// IMPORTANT:
// Use <%= %> for normal user-provided data.
// Use <%- %> only for trusted HTML.

// <%- %> can introduce XSS vulnerabilities when used with untrusted user input.

// <%# comment %>
// Adds a comment inside an EJS template.

// 11. CREATE A SIMPLE FORM USING EJS

// Create contact.ejs inside views.

/*
<!DOCTYPE html>
<html>

<head>
    <title>Contact Form</title>

    <link rel="stylesheet" href="/css/style.css">
</head>

<body>

    <h1>Contact Us</h1>

    <% if (error) { %>
        <p style="color:red"><%= error %></p>
    <% } %>

    <form action="/contact" method="POST">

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

// 12. CREATE GET ROUTE TO DISPLAY FORM

// GET = Display the form.

// server.js

app.get("/contact", (req, res) => {

    res.render("contact", {
        error: null
    });

});

// Visit:
// http://localhost:8000/contact

// Express renders contact.ejs.

// 13. CREATE POST ROUTE TO RECEIVE FORM DATA

// POST = Receive submitted form information.

// server.js

app.post("/contact", (req, res) => {

    // Extract submitted values.
    const username = req.body.username;
    const email = req.body.email;

    // Basic server-side validation.
    if (!username || !email) {

        return res.status(400).render("contact", {
            error: "Please enter all required details"
        });

    }

    // Send data to another EJS page.
    res.render("thankyou", {
        username: username,
        email: email
    });

});

// thankyou.ejs

/*
<!DOCTYPE html>
<html>
<body>

    <h1>Thank you, <%= username %>!</h1>

    <p>Your enquiry was submitted successfully.</p>

    <p>Email: <%= email %></p>

</body>
</html>
*/

// FLOW:
//
// Browser
//    |
//    v
// GET /contact
//    |
//    v
// contact.ejs displayed
//    |
//    v
// User submits form
//    |
//    v
// POST /contact
//    |
//    v
// express.urlencoded() reads form data
//    |
//    v
// req.body contains data
//    |
//    v
// res.render("thankyou", data)
//    |
//    v
// thankyou.ejs displayed

// 14. PASS AN OBJECT TO EJS

// server.js

app.get("/user", (req, res) => {

    const user = {
        name: "Altaf",
        age: 30,
        city: "Mumbai"
    };

    res.render("user", {
        user: user
    });

});

// user.ejs

/*
<h1>User Details</h1>

<p>Name: <%= user.name %></p>

<p>Age: <%= user.age %></p>

<p>City: <%= user.city %></p>
*/

// You can directly write:

// res.render("user", { user });

// 15. PASS AN ARRAY TO EJS

// server.js

app.get("/products", (req, res) => {

    const products = [
        {
            name: "Laptop",
            price: 50000
        },
        {
            name: "Mobile",
            price: 20000
        },
        {
            name: "Keyboard",
            price: 1500
        }
    ];

    res.render("products", {
        products
    });

});

// products.ejs

/*
<h1>Products</h1>

<p><%= products[0].name %></p>

<p><%= products[0].price %></p>
*/

// This displays the first product.

// But what if there are 100 products?

// Use a LOOP.

// 16. USE FOR LOOP IN EJS

// products.ejs

/*
<h1>Product List</h1>

<% for (let i = 0; i < products.length; i++) { %>

    <h3><%= products[i].name %></h3>

    <p>Price: ₹<%= products[i].price %></p>

<% } %>
*/

// HOW IT WORKS:

// <% %> executes the JavaScript loop.

// <%= %> displays the product information.

// EJS repeats the HTML for each array item.

// 17. USE forEach() LOOP IN EJS

// Another way to loop through arrays.

// products.ejs

/*
<% products.forEach((product) => { %>

    <h3><%= product.name %></h3>

    <p>₹<%= product.price %></p>

<% }) %>
*/

// forEach() processes every array element.

// product contains the current array object.

// 18. APPLY CONDITIONS IN EJS

// We can use normal JavaScript conditions.

// Example:

// server.js

app.get("/profile", (req, res) => {

    res.render("profile", {
        isLoggedIn: true,
        username: "Altaf"
    });

});

// profile.ejs

/*
<% if (isLoggedIn) { %>

    <h1>Welcome, <%= username %></h1>

<% } else { %>

    <h1>Please Login</h1>

<% } %>
*/

// EJS executes the condition.

// If true, first HTML block appears.
// If false, else block appears.

// 19. CHECK IF AN ARRAY IS EMPTY

// Example:

/*
<% if (products.length > 0) { %>

    <h1>Available Products</h1>

    <% products.forEach((product) => { %>

        <p><%= product.name %></p>

    <% }) %>

<% } else { %>

    <h1>No Products Available</h1>

<% } %>
*/

// Useful for:
// Empty cart.
// No search results.
// No available bookings.
// No products.

// 20. USE ELSE IF IN EJS

// Example:

/*
<% if (role === "admin") { %>

    <h1>Admin Dashboard</h1>

<% } else if (role === "user") { %>

    <h1>User Dashboard</h1>

<% } else { %>

    <h1>Guest Dashboard</h1>

<% } %>
*/

// EJS supports normal JavaScript conditions.

// 21. CREATE REUSABLE PARTIALS

// What are partials?

// Partials are reusable pieces of HTML.

// Examples:
// Header
// Footer
// Navbar
// Sidebar

// WHY USE THEM?

// Instead of writing the same header
// on every page, write it once.

// Folder structure:
//
// views/
// |
// |-- home.ejs
// |
// |-- partials/
//     |-- header.ejs
//     |-- footer.ejs

// partials/header.ejs

/*
<header>
    <h1>My Website</h1>

    <nav>
        <a href="/">Home</a>
        <a href="/contact">Contact</a>
    </nav>
</header>
*/

// partials/footer.ejs

/*
<footer>
    <p>Copyright 2026</p>
</footer>
*/

// Use them inside home.ejs:

/*
<%- include("partials/header") %>

<h1>Welcome to my website</h1>

<%- include("partials/footer") %>
*/

// IMPORTANT:
// Use <%- include() %> because the included HTML should be inserted as HTML, not escaped as text.

// 22. PASS DATA TO PARTIALS

// You can also send data to a partial.

// Example:

/*
<%- include("partials/header", {
    title: "Home Page"
}) %>
*/

// Inside header.ejs:

/*
<title><%= title %></title>
*/

// This allows the same partial to display different data on different pages.

// 23. GLOBAL DATA USING app.locals

// Sometimes we need common data on every EJS page.

// Example:
// Website name.
// Company name.
// Copyright information.

// Use app.locals.

// server.js

app.locals.websiteName = "Jungle Wild Safari";

// Now every rendered EJS template can access:

// <%= websiteName %>

// app.locals = Available across the application.

// 24. REQUEST-SPECIFIC DATA USING res.locals

// res.locals stores data for the current request.

// Example:

// app.use((req, res, next) => {
//
//     res.locals.currentYear = new Date().getFullYear();
//
//     next();
//
// });

// Now every EJS page rendered during this request
// can access:

// <%= currentYear %>

// DIFFERENCE:
//
// app.locals = Application-wide data.
// res.locals = Data available for one request.


// 25. ROUTE PARAMETERS WITH EJS

// Example URL:
// /product/101

// server.js

app.get("/product/:id", (req, res) => {

    const productId = req.params.id;

    res.render("product", {
        id: productId
    });

});

// product.ejs

/*
<h1>Product ID: <%= id %></h1>
*/

// req.params gets dynamic URL parameters.

// 26. QUERY PARAMETERS WITH EJS

// Example URL:
// /search?keyword=tiger

// server.js

app.get("/search", (req, res) => {

    const keyword = req.query.keyword;

    res.render("search", {
        keyword
    });

});

// search.ejs

/*
<h1>Search Results</h1>

<p>You searched for: <%= keyword %></p>
*/

// req.query gets query-string values.

// 27. EJS AND CSS

// Put CSS inside:

// public/css/style.css

// Example:

/*
body {
    font-family: Arial;
    background: #f4f4f4;
    padding: 30px;
}

h1 {
    color: darkgreen;
}

button {
    background: darkgreen;
    color: white;
    padding: 10px;
}
*/

// Link inside EJS:

/*
<link rel="stylesheet" href="/css/style.css">
*/

// This works because we registered:

// app.use(express.static(path.join(__dirname, "public")));

// 28. EJS AND IMAGES

// Store images inside:

// public/images/safari.jpg

// Add inside EJS:

/*
<img
    src="/images/safari.jpg"
    alt="Safari landscape"
    width="400"
>
*/

// Do not include /public in the image URL.

// Correct:
// /images/safari.jpg

// 29. CREATE SEPARATE ROUTE FILES

// Large applications should not have all routes inside server.js.

// Use express.Router().

// Folder structure:
//
// routes/
// |
// |-- productRoutes.js
// |-- userRoutes.js
//
// controllers/
// |
// |-- productController.js

// Example: routes/productRoutes.js

/*
const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {

    res.render("products", {
        products: []
    });

});

router.get("/:id", (req, res) => {

    res.render("product", {
        id: req.params.id
    });

});

module.exports = router;
*/

// Inside server.js:

/*
const productRoutes = require("./routes/productRoutes");

app.use("/products", productRoutes);
*/

// URLs:
//
// GET /products
// GET /products/101

// 30. res.send() VS res.render()

// res.send():

// Sends text, HTML or other supported responses.

// res.send("<h1>Hello</h1>");

// res.render():

// Processes a template and sends generated HTML.

// res.render("home", {
//     username: "Altaf"
// });

// IMPORTANT:
// res.render() uses the configured template engine.

// It is not the same as sending an existing HTML file.


// 31. IMPORTANT SECURITY POINTS

// 1. Use <%= %> for user-submitted text.

// 2. Avoid displaying untrusted content using <%- %>.

// 3. Validate form data on the server.

// 4. Never trust browser-side validation alone.

// 5. Never allow users to choose arbitrary EJS filenames.

// 6. Do not expose passwords or secret information through template variables.

// 7. Use authentication middleware for protected pages.

// 8. Use CSRF protection when appropriate for cookie-based authentication and form submissions.

// 32. COMMON EJS ERRORS

// ERROR 1:
// Failed to lookup view.

// REASON:
// Wrong folder path or missing EJS file.

// SOLUTION:
// Check app.set("views", ...).

// ERROR 2:
// Cannot read properties of undefined.

// REASON:
// Variable was not passed from the route.

// SOLUTION:
// Check res.render() data.

// ERROR 3:
// req.body is undefined.

// REASON:
// Form body middleware is missing or registered too late.

// SOLUTION:
// app.use(express.urlencoded({ extended: true }));

// ERROR 4:
// CSS is not loading.

// REASON:
// Static middleware or CSS path is incorrect.

// SOLUTION:
// Check express.static() and stylesheet URL.

// ERROR 5:
// Unexpected token in EJS.

// REASON:
// Incorrect <% %> syntax or missing closing tag.

// SOLUTION:
// Check all EJS opening and closing tags.

// 33. COMPLETE EJS REQUEST FLOW

// Browser requests a page.
//          |
//          v
// Express receives GET request.
//          |
//          v
// Route executes.
//          |
//          v
// Route passes data using res.render().
//          |
//          v
// EJS receives HTML template + data.
//          |
//          v
// EJS generates final HTML.
//          |
//          v
// Express sends HTML to browser.
//          |
//          v
// Browser displays the page.

// 34. INTERVIEW REVISION

// Q: What is a template engine?

// A: A tool that generates dynamic HTML using data.

// Q: What is EJS?

// A: Embedded JavaScript Templates. It allows JavaScript
//    inside HTML templates.

// Q: How do you install EJS?

// A: npm install ejs

// Q: How do you configure EJS?

// A: app.set("view engine", "ejs");

// Q: How do you change the views folder?

// A: app.set("views", path.join(__dirname, "templates"));

// Q: What is res.render()?

// A: It renders a template and sends generated HTML.

// Q: How do you pass data to EJS?

// A: res.render("home", { username: "Altaf" });

// Q: How do you display a variable?

// A: <%= username %>

// Q: How do you execute JavaScript?

// A: <% JavaScript code %>

// Q: How do you output unescaped HTML?

// A: <%- htmlContent %>

// Q: How do you apply loops?

// A: Use for, forEach() or other JavaScript loops.

// Q: How do you apply conditions?

// A: Use if, else if and else.

// Q: What are partials?

// A: Reusable template components such as header and footer.

// Q: Difference between app.locals and res.locals?

// A: app.locals is application-wide.
//    res.locals is request-specific.

// Q: Difference between sendFile and render?

// A: sendFile sends an existing file.
//    render processes a template using data.

// FINAL SUMMARY

// EJS = Dynamic HTML generation.

// npm install ejs = Install EJS.

// app.set("view engine", "ejs") = Configure EJS.

// app.set("views", ...) = Set template folder.

// res.render() = Render EJS page.

// <%= %> = Display escaped value.

// <% %> = Execute JavaScript.

// <%- %> = Output unescaped HTML.

// if / else = Conditions.

// for / forEach = Loops.

// include() = Reuse partials.

// app.locals = Global template data.

// res.locals = Request-specific template data.

// express.urlencoded() = Read form data.

// express.static() = Serve CSS and images.
