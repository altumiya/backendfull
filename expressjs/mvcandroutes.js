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

// 7. DIFFERENCE BETWEEN PARAMS, QUERY AND BODY

// 1. req.params
// Used to get dynamic values from the URL.

// URL:
// /products/10

// Code:
// req.params.id

// Output:
// 10


// 2. req.query
// Used to get query string values.

// URL:
// /products/search?q=laptop

// Code:
// req.query.q

// Output:
// laptop


// 3. req.body
// Used to get data sent in the request body.

// Example POST body:

// {
//     "name": "Keyboard",
//     "price": 1500
// }

// Code:
// req.body.name
// req.body.price

// IMPORTANT:
// Use express.json() middleware to read JSON request bodies.


// 8. MODEL - productModel.js

// MODEL RESPONSIBILITY:
// Read and write product data.

// File: models/productModel.js

// const fs = require('fs').promises;
// const path = require('path');

// // Get absolute path of JSON file.
// const filePath = path.join(__dirname, '../data/products.json');


// // READ ALL PRODUCTS
// async function getAllProducts() {

//     const data = await fs.readFile(filePath, 'utf8');

//     return JSON.parse(data);

// }


// // FIND ONE PRODUCT BY ID
// async function getProductById(id) {

//     const products = await getAllProducts();

//     return products.find(product => product.id === id);

// }


// // ADD A NEW PRODUCT
// async function createProduct(productData) {

//     const products = await getAllProducts();

//     const newProduct = {
//         id: Date.now().toString(),
//         ...productData
//     };

//     products.push(newProduct);

//     await fs.writeFile(
//         filePath,
//         JSON.stringify(products, null, 2)
//     );

//     return newProduct;

// }


// // UPDATE AN EXISTING PRODUCT
// async function updateProduct(id, updateData) {

//     const products = await getAllProducts();

//     const index = products.findIndex(
//         product => product.id === id
//     );

//     // Product not found.
//     if (index === -1) {
//         return null;
//     }

//     // Update existing product.
//     products[index] = {
//         ...products[index],
//         ...updateData,
//         id: products[index].id
//     };

//     await fs.writeFile(
//         filePath,
//         JSON.stringify(products, null, 2)
//     );

//     return products[index];

// }


// // DELETE A PRODUCT
// async function deleteProduct(id) {

//     const products = await getAllProducts();

//     const filteredProducts = products.filter(
//         product => product.id !== id
//     );

//     // Check whether a product was removed.
//     if (filteredProducts.length === products.length) {
//         return false;
//     }

//     await fs.writeFile(
//         filePath,
//         JSON.stringify(filteredProducts, null, 2)
//     );

//     return true;

// }


// // SEARCH PRODUCTS
// async function searchProducts(searchText) {

//     const products = await getAllProducts();

//     return products.filter(product => {

//         return (
//             product.name.toLowerCase().includes(searchText) ||
//             product.category.toLowerCase().includes(searchText)
//         );

//     });

// }


// // EXPORT MODEL FUNCTIONS.
// module.exports = {
//     getAllProducts,
//     getProductById,
//     createProduct,
//     updateProduct,
//     deleteProduct,
//     searchProducts
// };


// 9. CONTROLLER - productController.js

// CONTROLLER RESPONSIBILITY:
// 1. Receive request.
// 2. Read params, query or body.
// 3. Validate input.
// 4. Call Model functions.
// 5. Send response.

// File: controllers/productController.js

// const Product = require('../models/productModel');


// // GET ALL PRODUCTS
// exports.getAllProducts = async (req, res, next) => {

//     try {

//         const products = await Product.getAllProducts();

//         res.status(200).json({
//             success: true,
//             data: products
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// // GET SINGLE PRODUCT
// exports.getProductById = async (req, res, next) => {

//     try {

//         // Get dynamic ID from URL.
//         const id = req.params.id;

//         const product = await Product.getProductById(id);

//         if (!product) {

//             return res.status(404).json({
//                 message: "Product not found"
//             });

//         }

//         res.status(200).json({
//             success: true,
//             data: product
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// // CREATE PRODUCT
// exports.createProduct = async (req, res, next) => {

//     try {

//         // Get data from request body.
//         const { name, price, category } = req.body;

//         // Basic validation.
//         if (!name || price === undefined || !category) {

//             return res.status(400).json({
//                 message: "Please provide all product details"
//             });

//         }

//         const numericPrice = Number(price);

//         if (!Number.isFinite(numericPrice) || numericPrice < 0) {

//             return res.status(400).json({
//                 message: "Please provide a valid price"
//             });

//         }

//         const newProduct = await Product.createProduct({
//             name,
//             price: numericPrice,
//             category
//         });

//         res.status(201).json({
//             success: true,
//             message: "Product created successfully",
//             data: newProduct
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// // UPDATE PRODUCT
// exports.updateProduct = async (req, res, next) => {

//     try {

//         // Get ID from dynamic route.
//         const id = req.params.id;

//         // Get updated data from body.
//         const { name, price, category } = req.body;

//         // Only allow these fields to be updated.
//         const updateData = {};

//         if (name !== undefined) {
//             updateData.name = name;
//         }

//         if (price !== undefined) {

//             const numericPrice = Number(price);

//             if (!Number.isFinite(numericPrice) || numericPrice < 0) {

//                 return res.status(400).json({
//                     message: "Invalid price"
//                 });

//             }

//             updateData.price = numericPrice;

//         }

//         if (category !== undefined) {
//             updateData.category = category;
//         }

//         if (Object.keys(updateData).length === 0) {

//             return res.status(400).json({
//                 message: "Provide at least one field to update"
//             });

//         }

//         const updatedProduct = await Product.updateProduct(
//             id,
//             updateData
//         );

//         if (!updatedProduct) {

//             return res.status(404).json({
//                 message: "Product not found"
//             });

//         }

//         res.status(200).json({
//             success: true,
//             message: "Product updated successfully",
//             data: updatedProduct
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// // DELETE PRODUCT
// exports.deleteProduct = async (req, res, next) => {

//     try {

//         const id = req.params.id;

//         const deleted = await Product.deleteProduct(id);

//         if (!deleted) {

//             return res.status(404).json({
//                 message: "Product not found"
//             });

//         }

//         res.status(200).json({
//             success: true,
//             message: "Product deleted successfully"
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// // SEARCH PRODUCTS
// exports.searchProducts = async (req, res, next) => {

//     try {

//         // Get search keyword from query string.
//         const searchText = (req.query.q || '').trim().toLowerCase();

//         if (!searchText) {

//             return res.status(400).json({
//                 message: "Please provide a search keyword"
//             });

//         }

//         const products = await Product.searchProducts(searchText);

//         res.status(200).json({
//             success: true,
//             count: products.length,
//             data: products
//         });

//     } catch (error) {

//         next(error);

//     }

// };


// 10. ROUTES - productRoutes.js

// ROUTES RESPONSIBILITY:
// Connect API URLs with controller functions.

// File: routes/productRoutes.js

// const express = require('express');
// const router = express.Router();

// Import controller.
// const productController = require('../controllers/productController');


// // GET ALL PRODUCTS
// router.get('/', productController.getAllProducts);


// // IMPORTANT:
// // Keep /search BEFORE /:id.
// // Otherwise, Express may treat "search" as an ID.

// // SEARCH PRODUCTS
// router.get('/search', productController.searchProducts);


// // GET SINGLE PRODUCT USING DYNAMIC ID
// router.get('/:id', productController.getProductById);


// // CREATE PRODUCT
// router.post('/', productController.createProduct);


// // UPDATE PRODUCT
// // PUT = Update/replace resource.
// // PATCH = Partially update resource.

// router.put('/:id', productController.updateProduct);

// router.patch('/:id', productController.updateProduct);


// // DELETE PRODUCT
// router.delete('/:id', productController.deleteProduct);


// // EXPORT ROUTER
// module.exports = router;


// 11. SERVER - server.js

// SERVER RESPONSIBILITY:
// 1. Create Express application.
// 2. Apply middleware.
// 3. Connect routes.
// 4. Start server.

// File: server.js

// const express = require('express');

// const app = express();

// const PORT = 3000;


// // IMPORT PRODUCT ROUTES
// const productRoutes = require('./routes/productRoutes');


// // BUILT-IN MIDDLEWARE
// // Read incoming JSON request data.
// app.use(express.json());

// // Read form data.
// app.use(express.urlencoded({ extended: true }));


// // TEST ROUTE
// app.get('/', (req, res) => {

//     res.send("MVC Test Application is working!");

// });


// // LINK ROUTES WITH SERVER
// // All product routes start with /api/products.

// app.use('/api/products', productRoutes);


// // 404 HANDLER
// // Runs when no matching route is found.

// app.use((req, res) => {

//     res.status(404).json({
//         message: "API route not found"
//     });

// });


// // GLOBAL ERROR HANDLER
// // Express recognises this middleware by its four parameters.

// app.use((error, req, res, next) => {

//     console.error(error);

//     res.status(500).json({
//         success: false,
//         message: "Internal Server Error"
//     });

// });


// // START SERVER
// app.listen(PORT, () => {

//     console.log(`Server running at http://localhost:${PORT}`);

// });


// 12. HOW ROUTES ARE LINKED

// In server.js:

// app.use('/api/products', productRoutes);

// This connects the main URL with productRoutes.js.

// Suppose productRoutes.js contains:

// router.get('/', getAllProducts);

// Final URL becomes:

// GET http://localhost:3000/api/products


// Suppose productRoutes.js contains:

// router.get('/:id', getProductById);

// Final URL becomes:

// GET http://localhost:3000/api/products/1


// Suppose productRoutes.js contains:

// router.get('/search', searchProducts);

// Final URL becomes:

// GET http://localhost:3000/api/products/search?q=laptop


// 13. TEST YOUR MVC APPLICATION

// Start server:

// node server.js

// OR install nodemon:

// npm install --save-dev nodemon

// Run:

// npx nodemon server.js


// TEST 1: CHECK SERVER

// GET http://localhost:3000/

// Expected:
// MVC Test Application is working!


// TEST 2: GET ALL PRODUCTS

// GET http://localhost:3000/api/products

// Expected:
// Returns all products from products.json.


// TEST 3: GET SINGLE PRODUCT

// GET http://localhost:3000/api/products/1

// Expected:
// Returns product having ID 1.


// TEST 4: CREATE PRODUCT

// POST http://localhost:3000/api/products

// Select Body > raw > JSON in Postman.

// Send:

// {
//     "name": "Mouse",
//     "price": 800,
//     "category": "Electronics"
// }

// Expected:
// New product is added to products.json.


// TEST 5: UPDATE PRODUCT

// PUT http://localhost:3000/api/products/1

// Body:

// {
//     "name": "Gaming Laptop",
//     "price": 65000,
//     "category": "Electronics"
// }

// Expected:
// Product with ID 1 is updated.


// TEST 6: PARTIAL UPDATE

// PATCH http://localhost:3000/api/products/1

// Body:

// {
//     "price": 70000
// }

// Expected:
// Only the price changes.
// Other product details remain unchanged.


// TEST 7: DELETE PRODUCT

// DELETE http://localhost:3000/api/products/1

// Expected:
// Product with ID 1 is removed from JSON file.


// 14. WHAT IS A SEARCH API?

// A search API allows users to find specific records.

// Example:

// GET /api/products/search?q=mobile

// Here:
// search = Search route.
// q = Query parameter.
// mobile = Search keyword.

// In Express:

// req.query.q

// The controller receives the keyword.
// The Model searches product names and categories.

// Other examples:

// /api/products/search?q=laptop
// /api/products/search?q=electronics
// /api/products/search?q=furniture

// We used JavaScript includes() for basic searching.

// In MongoDB, searching can be performed using:
// find()
// $regex
// text indexes


// 15. MULTIPLE DYNAMIC PARAMETERS

// You can have more than one dynamic parameter.

// Example:

// router.get(
//     '/users/:userId/orders/:orderId',
//     (req, res) => {

//         const userId = req.params.userId;
//         const orderId = req.params.orderId;

//         res.json({
//             userId,
//             orderId
//         });

//     }
// );

// URL:

// GET /users/10/orders/500

// req.params.userId = 10
// req.params.orderId = 500


// 16. STATUS CODES IMPORTANT FOR API DEVELOPMENT

// 200 = OK / Successful request.
// 201 = Resource created successfully.
// 204 = Successful request with no response body.
// 400 = Bad request / Invalid input.
// 401 = User not authenticated.
// 403 = Access forbidden.
// 404 = Resource or route not found.
// 500 = Internal server error.

// Example:

// res.status(200).json({ message: "Success" });

// res.status(201).json({ message: "Created" });

// res.status(404).json({ message: "Not found" });


// 17. IMPORTANT THINGS TO REMEMBER

// 1. MVC separates application responsibilities.

// 2. Model handles data and database operations.

// 3. View handles the user interface.

// 4. Controller handles request processing and business logic.

// 5. Routes connect URLs with controllers.

// 6. Dynamic routes use :parameter.

// 7. req.params reads dynamic URL values.

// 8. req.query reads query string values.

// 9. req.body reads submitted request data.

// 10. express.json() parses incoming JSON.

// 11. express.Router() creates separate route files.

// 12. app.use() connects middleware and routers.

// 13. GET reads data.

// 14. POST creates data.

// 15. PUT updates/replaces data.

// 16. PATCH partially updates data.

// 17. DELETE removes data.

// 18. Postman helps test APIs.

// 19. JSON files are useful for practice, not ideal for production database operations.

// 20. Always validate incoming data.

// 21. Use try/catch and centralised error handling.

// 22. Keep specific routes such as /search before dynamic routes such as /:id.


// 18. HOW THIS PROJECT WORKS IN A REAL MERN APPLICATION

// FRONTEND (React)
//       |
//       | Axios / Fetch API
//       v
// BACKEND (Node.js + Express)
//       |
//       v
// ROUTES
//       |
//       v
// CONTROLLERS
//       |
//       v
// MODELS (Mongoose)
//       |
//       v
// MONGODB DATABASE
//       |
//       v
// JSON RESPONSE
//       |
//       v
// REACT FRONTEND
//
// IMPORTANT:
// In this practice project, we used a JSON file instead of MongoDB.

// In a real MERN project, the Model generally uses Mongoose to communicate with MongoDB.

// The MVC structure remains the same. Only the data-handling implementation changes.
