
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