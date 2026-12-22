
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