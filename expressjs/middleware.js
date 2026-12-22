
// 1. WHAT IS MIDDLEWARE?

// Middleware is a function that runs between a request coming from the browser and a response from the server.

// Middleware has access to:
// 1. req  = Request object.
// 2. res  = Response object.
// 3. next = Function to move to the next middleware.

// BASIC SYNTAX:

// app.use((req, res, next) => {
//     // Perform some operation.
//     next();
// });

// REQUEST FLOW:
//
// Browser Request
//       |
//       v
// Middleware 1
//       |
//       v
// Middleware 2
//       |
//       v
// Route Handler
//       |
//       v
// Browser Response

// 2. WHY DO WE USE MIDDLEWARE?

// Middleware helps us:

// 1. Read form data and JSON data.
// 2. Check user authentication.
// 3. Check user permissions.
// 4. Validate incoming data.
// 5. Log requests.
// 6. Handle errors.
// 7. Serve CSS, images and other files.
// 8. Apply security rules.
// 9. Modify req and res objects.

// Example:
// Before accessing an admin page, middleware checks whether the user is logged in.

// 3. HOW DOES MIDDLEWARE WORK?

// Every middleware receives three arguments:

// req  = Incoming request.
// res  = Outgoing response.
// next = Moves execution to the next middleware.

// THREE IMPORTANT ACTIONS:

// A. next()
// Moves to the next middleware.

// B. res.send()
// Sends a response and ends the request.

// C. next(error)
// Skips normal middleware and moves to error handling.

// IMPORTANT:
// If middleware neither sends a response nor calls next(), the request will remain pending.

// 4. TYPES OF EXPRESS MIDDLEWARE

// Express middleware is commonly divided into five types:

// 1. Application-level middleware.
// 2. Router-level middleware.
// 3. Error-handling middleware.
// 4. Built-in middleware.
// 5. Third-party middleware.

// 5. APPLICATION-LEVEL / GLOBAL MIDDLEWARE

// Global middleware runs for every incoming request when registered using app.use() without a path.

// Example:

// app.use((req, res, next) => {
//
//     console.log("Request received");
//
//     next();
// });

// Every request passes through this middleware.

// Example:
// /
// /about
// /contact
// /products

// All will execute the middleware.

// WHY USE IT?

// Request logging.
// Common validation.
// Security checks.
// Request tracking.

// 6. CREATE YOUR OWN GLOBAL MIDDLEWARE

// Create a reusable middleware function.

// FUNCTION:

// const logger = (req, res, next) => {
//
//     console.log("URL:", req.url);
//     console.log("Method:", req.method);
//
//     next();
// };

// APPLY IT:

// app.use(logger);

// Now every request executes logger.

// IMPORTANT:
// Define and register middleware before the routes where you want it to execute.

// 7. GLOBAL MIDDLEWARE WITH A SPECIFIC PATH

// Global does not always mean every URL.

// We can restrict middleware to a path.

// Example:

// app.use("/admin", (req, res, next) => {
//
//     console.log("Admin area accessed");
//
//     next();
// });

// This runs for requests starting with /admin.

// Examples:
// /admin
// /admin/users
// /admin/settings

// It does not run for:
// /about
// /products

// 8. MODIFY REQUEST OBJECT USING MIDDLEWARE

// Middleware can add our own properties to req.

// Example:

// app.use((req, res, next) => {
//
//     req.requestTime = Date.now();
//
//     next();
// });

// Access it inside a route:

// app.get("/", (req, res) => {
//
//     res.send(`Request time: ${req.requestTime}`);
//
// });

// WHY?

// We can pass information from middleware to later middleware and route handlers.

// 9. ROUTE-LEVEL MIDDLEWARE

// Route middleware runs only on a particular route.

// Unlike global middleware, it does not affect every request.

// Example:

// const checkLogin = (req, res, next) => {
//
//     const isLoggedIn = true;
//
//     if (isLoggedIn) {
//         next();
//     } else {
//         res.status(401).send("Please login first");
//     }
//
// };

// Apply to one route:

// app.get("/dashboard", checkLogin, (req, res) => {
//
//     res.send("Welcome to Dashboard");
//
// });

// FLOW:
//
// Request /dashboard
//        |
//        v
// checkLogin
//        |
//        v
// Is user logged in?
//        |
//    Yes | No
//        |  |
//        v  v
// Dashboard  401 Error

// Other routes are unaffected.

// 10. MULTIPLE ROUTE MIDDLEWARE FUNCTIONS

// We can apply multiple middleware functions to a single route.

// Example:

// const checkLogin = (req, res, next) => {
//
//     console.log("Checking login");
//     next();
//
// };

// const checkRole = (req, res, next) => {
//
//     console.log("Checking role");
//     next();
//
// };

// app.get(
//     "/admin",
//     checkLogin,
//     checkRole,
//     (req, res) => {
//         res.send("Admin Dashboard");
//     }
// );

// Execution order:
// checkLogin -> checkRole -> Route handler.

// 11. ROUTER-LEVEL MIDDLEWARE

// Router-level middleware works with express.Router().

// It is useful for separating routes into different files.

// Example:

// const express = require("express");
// const app = express();

// Create a router.
 
// const adminRouter = express.Router();

// Middleware for admin router:

// adminRouter.use((req, res, next) => {
//
//     console.log("Admin router middleware");
//
//     next();
// });

// Admin routes:

// adminRouter.get("/", (req, res) => {
//
//     res.send("Admin Home");
//
// });

// adminRouter.get("/users", (req, res) => {
//
//     res.send("Admin Users");
//
// });

// Connect router with main application:

// app.use("/admin", adminRouter);

// URLs:
//
// /admin
// /admin/users

// Both routes pass through adminRouter middleware.

// WHY USE express.Router()?

// 1. Keeps code organized.
// 2. Separates different modules.
// 3. Makes large projects easier to manage.
// 4. Allows middleware for specific route groups.

// 12. DIFFERENCE BETWEEN GLOBAL AND ROUTE MIDDLEWARE

// GLOBAL:

// app.use(logger);

// Runs for all requests after its registration.

// ROUTE-LEVEL:

// app.get("/dashboard", checkLogin, handler);

// Runs only for that route.

// ROUTER-LEVEL:

// adminRouter.use(checkLogin);

// Runs for routes handled by that router.

// 13. BUILT-IN EXPRESS MIDDLEWARE

// Built-in middleware comes with Express.

// No separate installation is required.

// IMPORTANT BUILT-IN MIDDLEWARE:

// A. express.json()
// Reads incoming JSON request data.

// app.use(express.json());

// Example frontend request:
// fetch("/api/user", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ name: "Altaf" })
// });

// Access data using:
// req.body

// B. express.urlencoded()

// Reads URL-encoded HTML form data.

// app.use(express.urlencoded({ extended: true }));

// Access form data:
// req.body.name

// C. express.static()

// Serves static files like CSS, images and JavaScript.

// app.use(express.static("public"));

// D. express.raw()

// Reads request body as a Buffer.

// app.use(express.raw({ type: "application/octet-stream" }));

// E. express.text()

// Reads request body as plain text.

// app.use(express.text());

// NOTE:
// Use only the body parsers your application needs.

// 14. THIRD-PARTY / EXTERNAL MIDDLEWARE

// Third-party middleware is created by external developers.

// We install it using npm.

// IMPORTANT EXAMPLES:

// A. MORGAN
// Used for HTTP request logging.

// Install:
// npm install morgan

// Import:
// const morgan = require("morgan");

// Apply:
// app.use(morgan("dev"));

// It logs information such as:
// HTTP method, URL, status code and response time.

// B. CORS
// Controls which browser origins can access your API.

// Install:
// npm install cors

// Import:
// const cors = require("cors");

// Apply:
// app.use(cors({
//     origin: "http://localhost:5173"
// }));

// Useful when React runs on port 5173
// and Express runs on port 8000.

// NOTE:
// CORS is not authentication or API security.

// C. HELMET
// Adds security-related HTTP headers.

// Install:
// npm install helmet

// Import:
// const helmet = require("helmet");

// Apply:
// app.use(helmet());

// D. MULTER
// Handles multipart/form-data file uploads.

// Install:
// npm install multer

// Import:
// const multer = require("multer");

// Used for uploading images, documents, etc.

// 15. WHAT IS req.socket?

// req.socket gives access to the underlying Node.js network socket connected to the request.

// Example:

// app.get("/", (req, res) => {
//
//     console.log(req.socket.remoteAddress);
//
//     res.send("Check terminal for socket information");
//
// });

// remoteAddress:
// Gives the IP address of the direct network connection.

// IMPORTANT:
// If your application uses a reverse proxy, this may show the proxy IP rather than the actual client.

// For Express client IP information, use:

// req.ip

// When behind a trusted proxy, configure:

// app.set("trust proxy", 1);

// Only use the correct proxy configuration for your actual hosting environment.

// req.socket is a Node.js feature, not a type of Express middleware.

// 16. USEFUL REQUEST OBJECT PROPERTIES

// req.method
// Returns GET, POST, PUT, DELETE, etc.

// req.url
// Returns the requested URL.

// req.originalUrl
// Returns the original URL, including the query string.

// req.params
// Contains dynamic route parameters.

// Example:
// /users/:id
// req.params.id

// req.query
// Contains query-string values.

// Example:
// /products?category=shoes
// req.query.category

// req.body
// Contains submitted request data.

// req.headers
// Contains HTTP request headers.

// req.ip
// Gives the client's IP as determined by Express.

// req.socket
// Gives access to the underlying network socket.

// 17. CUSTOM AUTHENTICATION MIDDLEWARE

// A common use of middleware is authentication.

// Example:

// const checkAuth = (req, res, next) => {
//
//     const token = req.headers.authorization;
//
//     if (!token) {
//         return res.status(401).json({
//             message: "Authentication required"
//         });
//     }
//
//     // In a real application, verify the JWT here.
//     next();
//
// };

// Apply:

// app.get("/profile", checkAuth, (req, res) => {
//
//     res.json({
//         message: "Welcome to your profile"
//     });
//
// });

// IMPORTANT:
// Checking whether a token exists is not enough.
// Real applications must verify the token's signature, expiry and relevant claims.

// 18. ERROR-HANDLING MIDDLEWARE

// Error-handling middleware handles application errors.

// It has FOUR arguments instead of THREE.

// Normal middleware:
//
// (req, res, next)

// Error middleware:
//
// (err, req, res, next)

// Example:

// app.use((err, req, res, next) => {
//
//     console.error(err);
//
//     res.status(500).send("Something went wrong");
//
// });

// WHY USE IT?

// 1. Centralized error handling.
// 2. Avoid repeating error responses.
// 3. Easier debugging.
// 4. Consistent API responses.

// 19. PASS ERRORS USING next(error)

// We can manually pass errors to error middleware.

// Example:

// app.get("/test", (req, res, next) => {
//
//     const error = new Error("Something went wrong");
//
//     next(error);
//
// });

// Express skips normal middleware and moves to error-handling middleware.

// 20. HANDLE SYNCHRONOUS ERRORS

// Synchronous errors are errors in normal code.

// Express automatically catches errors thrown inside route handlers and middleware.

// Example:

// app.get("/error", (req, res) => {
//
//     throw new Error("Test error");
//
// });

// Express sends the error to error handling.

// 21. HANDLE ASYNCHRONOUS ERRORS

// Asynchronous operations include:
// Database queries.
// API requests.
// File operations.

// EXPRESS 5:
// Rejected promises and thrown errors from async route handlers are automatically forwarded
// to error-handling middleware.

// EXPRESS 4:
// You must explicitly pass async errors to next(error).

// SAFE APPROACH THAT WORKS WITH BOTH:

// app.get("/users", async (req, res, next) => {
//
//     try {
//
//         // Example database operation.
//         const users = await getUsers();
//
//         res.json(users);
//
//     } catch (error) {
//
//         next(error);
//
//     }
//
// });

// This passes errors to error-handling middleware.

// 22. CREATE A GLOBAL ERROR-HANDLING FUNCTION

// Create one reusable error handler.

// function errorHandler(err, req, res, next) {
//
//     console.error(err.stack);
//
//     if (res.headersSent) {
//         return next(err);
//     }
//
//     const statusCode = err.status || 500;
//
//     res.status(statusCode).json({
//
//         success: false,
//
//         message:
//             process.env.NODE_ENV === "production"
//                 ? "Something went wrong"
//                 : err.message
//
//     });
//
// }

// Apply it at the END of your application:

// app.use(errorHandler);

// IMPORTANT:
// Error-handling middleware must have four arguments.

// Do not expose sensitive error details in production.

// 23. DIFFERENCE BETWEEN 404 AND 500

// 404 = NOT FOUND.

// Requested URL or resource does not exist.

// 500 = INTERNAL SERVER ERROR.

// Something unexpected went wrong on the server.

// Example 404:

// app.use((req, res, next) => {
//
//     const error = new Error("Page not found");
//
//     error.status = 404;
//
//     next(error);
//
// });

// This sends the error to the error handler.

// 24. CORRECT MIDDLEWARE ORDER

// Order is VERY IMPORTANT in Express.

// Recommended structure:

// 1. Import packages.

// 2. Create Express application.

// 3. Security and logging middleware.

// app.use(helmet());
// app.use(morgan("dev"));

// 4. Body parsing middleware.

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// 5. Static middleware.

// app.use(express.static("public"));

// 6. Custom global middleware.

// app.use(logger);

// 7. Application routes.

// app.use("/api/users", userRouter);
// app.use("/api/products", productRouter);

// 8. 404 handler.

// app.use(notFoundHandler);

// 9. Error-handling middleware.

// app.use(errorHandler);

// 10. Start server.

// app.listen(8000);

// 25. IMPORTANT INTERVIEW REVISION

// Q: What is middleware?
// A: A function that executes during the request-response cycle.

// Q: What are its arguments?
// A: req, res and next.

// Q: What does next() do?
// A: Passes control to the next middleware.

// Q: What does next(error) do?
// A: Passes an error to error-handling middleware.

// Q: What is global middleware?
// A: Middleware registered using app.use() without a specific path.

// Q: What is route-level middleware?
// A: Middleware applied to a particular route.

// Q: What is router-level middleware?
// A: Middleware applied to an Express Router.

// Q: What is built-in middleware?
// A: Middleware provided by Express itself.

// Q: What is third-party middleware?
// A: Middleware installed through external packages.

// Q: What is error-handling middleware?
// A: Middleware that receives errors using (err, req, res, next).

// Q: Why is middleware order important?
// A: Express executes middleware in registration order.

// Q: What happens if we forget next()?
// A: The request may remain pending.

// Q: What is req.socket?
// A: It provides access to the underlying Node.js network socket associated with the request.

// FINAL SUMMARY

// MIDDLEWARE = Function between request and response.

// app.use() = Register application middleware.

// express.Router() = Create separate route groups.

// express.json() = Read JSON request data.

// express.urlencoded() = Read HTML form data.

// express.static() = Serve static files.

// morgan = Request logging.

// cors = Cross-origin browser access control.

// helmet = Security-related HTTP headers.

// multer = File uploads.

// next() = Continue execution.

// next(error) = Forward error.

// errorHandler = Centralized error handling.

// 404 = Resource not found.

// 500 = Internal server error.

// Express 5 automatically forwards rejected promises from asynchronous route handlers
//  and middleware to error handling. Express 4 requires explicit error forwarding, such as try/catch with next(error)