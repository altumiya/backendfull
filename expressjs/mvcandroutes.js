// 1. WHAT IS MVC IN EXPRESS.JS?

// MVC = Model + View + Controller.

// M - MODEL
// Handles data and database operations.
// Example: Read, insert, update and delete products.

// V - VIEW
// Handles the user interface.
// Example: HTML, EJS, React pages.

// C - CONTROLLER
// Handles application logic.
// Example: Get products, validate data, call the Model.

// WHY USE MVC?
// 1. Keeps code organised.
// 2. Separates different responsibilities.
// 3. Makes debugging easier.
// 4. Makes large applications easier to maintain.
// 5. Allows multiple developers to work on different parts.

// HOW MVC WORKS:
//
// User sends request
//        |
//        v
//      ROUTE
//        |
//        v
//   CONTROLLER
//        |
//        v
//      MODEL
//        |
//        v
//   JSON FILE / DATABASE
//        |
//        v
//   CONTROLLER
//        |
//        v
//    RESPONSE
//
// NOTE:
// Routes decide WHERE the request goes.
// Controllers decide WHAT should happen.
// Models handle HOW data is managed.
// Views display the result to the user.

// For REST APIs, we often send JSON responses instead of Views.
// React can be used separately as the frontend.

// 2. CREATE AN EXPRESS MVC PROJECT

// Step 1: Create project folder.

// mkdir mvc-test-app
// cd mvc-test-app

// Step 2: Initialise Node.js.

// npm init -y

// Step 3: Install Express.

// npm install express

// Step 4: Open project in VS Code.

// code .


// 3. MVC FOLDER STRUCTURE

// mvc-test-app/
// |
// |-- controllers/
// |     |-- productController.js
// |
// |-- models/
// |     |-- productModel.js
// |
// |-- routes/
// |     |-- productRoutes.js
// |
// |-- data/
// |     |-- products.json
// |
// |-- server.js
// |
// |-- package.json

// PURPOSE:

// controllers/  = Application logic
// models/       = Data handling
// routes/       = API endpoints
// data/         = JSON data file
// server.js     = Starts Express server


// 4. CREATE JSON FILE (products.json)

// File: data/products.json

// JSON = JavaScript Object Notation.
// It stores data in a structured format.
// We are using it like a small database for practice.

// [
//   {
//     "id": "1",
//     "name": "Laptop",
//     "price": 50000,
//     "category": "Electronics"
//   },
//   {
//     "id": "2",
//     "name": "Mobile",
//     "price": 20000,
//     "category": "Electronics"
//   },
//   {
//     "id": "3",
//     "name": "Chair",
//     "price": 3000,
//     "category": "Furniture"
//   }
// ]

// NOTE:
// JSON is useful for learning.
// Real applications generally use MongoDB, MySQL or another database instead of storing application data in JSON files.


// 5. WHAT ARE ROUTES IN EXPRESS?

// Routes define how the server responds to different URLs.

// Example:

// GET     /products       = Get all products
// GET     /products/1     = Get one product
// POST    /products       = Create a product
// PUT     /products/1     = Update a product
// DELETE  /products/1     = Delete a product

// HTTP METHODS:
//
// GET     = Read data
// POST    = Create data
// PUT     = Replace/update a resource
// PATCH   = Partially update a resource
// DELETE  = Remove data


// 6. WHAT ARE DYNAMIC ROUTES?

// Dynamic routes contain values that can change.

// Example:

// /products/1
// /products/2
// /products/3

// Instead of creating a separate route for every product,
// use a dynamic parameter.

// router.get('/products/:id', controllerFunction);

// Here:
// :id = Dynamic route parameter.

// Example URL:
// http://localhost:3000/products/10

// Express reads 10 using:

// req.params.id

// Example:

// router.get('/products/:id', (req, res) => {
//     console.log(req.params.id);
//     res.send("Product ID: " + req.params.id);
// });

// Output:
// Product ID: 10