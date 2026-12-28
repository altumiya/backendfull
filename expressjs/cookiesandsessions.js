
// 1. WHAT ARE COOKIES?

// Cookies are small pieces of data stored in the user's browser.
// A server creates a cookie and sends it to the browser.

// The browser stores the cookie and automatically sends it back to the server with matching future HTTP requests.

// Cookies help websites remember information between requests.

// HTTP is stateless:
// Every request is independent; the server does not automatically
// remember the previous request.

// Cookies help maintain information such as:
// 1. Login information.
// 2. User preferences (theme, language).
// 3. Shopping cart identifiers.
// 4. Tracking and analytics.

// Example:
// A user logs in.
// The server sends a login-related cookie.
// The browser stores it.
// The browser sends it with subsequent requests.
// The server can recognize the user.

// IMPORTANT:
// Cookies are stored on the CLIENT (browser).
// They are not automatically stored in your database.

// Each cookie generally has a limited size (approximately 4 KB).
// Do not store large objects or sensitive information in cookies.


// 2. HOW COOKIES WORK INTERNALLY

// STEP 1: Browser sends a request.

// GET /login
// Browser -> Server

// STEP 2: Server sends a cookie in its response.

// HTTP RESPONSE HEADER:
// Set-Cookie: username=Altaf; Path=/; HttpOnly

// STEP 3: Browser receives and stores the cookie.

// STEP 4: Browser sends the cookie with future matching requests.

// HTTP REQUEST HEADER:
// Cookie: username=Altaf

// STEP 5: Server reads the cookie.

// IMPORTANT DIFFERENCE:

// Set-Cookie:
// Used by the SERVER to create/update a cookie.

// Cookie:
// Used by the BROWSER to send existing cookies to the server.

// One response can contain multiple Set-Cookie headers.

// Browser automatically manages cookie storage and transmission.


// 3. SETTING A COOKIE IN THE BROWSER

// JavaScript provides document.cookie to read and write cookies.

// SET COOKIE:

// document.cookie = "username=Altaf";

// Create another cookie:

// document.cookie = "theme=dark";

// IMPORTANT:
// Setting another cookie does not normally replace all existing cookies. It creates or updates the cookie with the same name,
// domain and path.

// GET ALL JAVASCRIPT-ACCESSIBLE COOKIES:

// console.log(document.cookie);

// Possible output:
// username=Altaf; theme=dark

// GET A PARTICULAR COOKIE:

// const allCookies = document.cookie;

// const usernameCookie = allCookies
//   .split("; ")
//   .find(cookie => cookie.startsWith("username="));

// const username = usernameCookie
//   ? usernameCookie.split("=").slice(1).join("=")
//   : null;

// console.log(username);

// CHECK WHETHER A COOKIE EXISTS:

// if (document.cookie.includes("username=")) {
//     console.log("Cookie exists");
// } else {
//     console.log("Cookie does not exist");
// }

// NOTE:
// The above check is a simple demonstration.
// A proper cookie parser is safer when dealing with complex cookie values.

// DELETE A COOKIE:

// document.cookie = "username=; Max-Age=0; Path=/";

// Deleting a cookie means setting its expiry in the past or setting Max-Age to zero.

// Path and Domain should match the original cookie for reliable deletion.

// IMPORTANT:
// document.cookie cannot read or modify HttpOnly cookies. We will understand HttpOnly below.


// 4. COOKIE OPTIONS / PROPERTIES

// Cookies can have multiple properties.

// 1. Expires:
// Defines the date and time when a cookie expires.

// 2. Max-Age:
// Defines how many seconds a cookie should remain valid.

// Example:
// Max-Age=3600 means the cookie expires after one hour.

// 3. Path:
// Defines which URL paths can receive the cookie.

// Path=/ means all paths on that host.

// Path=/admin means matching admin paths.

// 4. Domain:
// Defines which hosts can receive the cookie.

// If Domain is omitted, the cookie is generally host-only.

// 5. HttpOnly:
// Prevents JavaScript from accessing the cookie through document.cookie.

// The browser can still send it to the server.

// Useful for authentication cookies.

// 6. Secure:
// Sends the cookie only over secure HTTPS connections (with special browser handling for localhost).

// 7. SameSite:
// Controls when cookies are sent with cross-site requests.

// Common values:

// SameSite=Strict:
// Cookie is restricted to same-site requests.

// SameSite=Lax:
// Allows some top-level cross-site navigation.
// Common choice for ordinary login sessions.

// SameSite=None:
// Allows cross-site cookie usage. Requires Secure in modern browsers.

// IMPORTANT:
// SameSite helps reduce CSRF risks but does not replace proper CSRF protection.

// 8. Priority:
// Some browsers support cookie priority hints.

// 9. Partitioned:
// Supports partitioned cookie storage in browsers that implement this feature.

// These advanced options depend on browser support.

// 5. SESSION COOKIE VS PERSISTENT COOKIE

// SESSION COOKIE:

// A cookie without Expires or Max-Age is generally a browser-session cookie.

// It normally disappears when the browser session ends.

// However, browsers may restore sessions after restarting, so do not rely on browser closure as a security mechanism.

// PERSISTENT COOKIE:

// A cookie with Expires or Max-Age is stored until its expiry.

// Example:

// document.cookie = "theme=dark; Max-Age=86400; Path=/";

// 86400 seconds = 24 hours.

// Another example:

// document.cookie = "theme=dark; Max-Age=604800; Path=/";

// 604800 seconds = 7 days.

// Max-Age takes precedence over Expires when both are present.

// IMPORTANT:
// Cookie expiry and server-side session expiry are different.
// We will cover this in the session section.

// 6. ENCODING AND DECODING COOKIE VALUES

// Cookie values should be encoded when they contain special characters.

// ENCODE:

// const value = encodeURIComponent("Altaf Hussain");

// document.cookie = `username=${value}; Path=/`;

// DECODE:

// const decoded = decodeURIComponent(value);

// console.log(decoded);

// Output:
// Altaf Hussain

// Avoid storing complex objects directly in cookies.

// JSON can be serialized, but remember that cookie values are readable by the user unless protected separately.

// Signed cookies are not encrypted.

// 7. COOKIES IN NODE.JS AND EXPRESS.JS

// Express provides methods to create and clear cookies.

// INSTALL:

// npm install express cookie-parser

// cookie-parser reads incoming cookies and makes them available through req.cookies.

// IMPORT:

// import express from "express";
// import cookieParser from "cookie-parser";

// CREATE APPLICATION:

// const app = express();

// MIDDLEWARE:

// app.use(cookieParser());

// IMPORTANT:
// Cookie-parser is useful for reading ordinary cookies.
// express-session can parse its own session cookie.
// cookie-parser is not mandatory for express-session.

// 8. SET COOKIE USING EXPRESS

// res.cookie() creates a cookie in the HTTP response.

// SYNTAX:

// res.cookie(name, value, options);

// EXAMPLE:

// app.get("/set-cookie", (req, res) => {

//     res.cookie("username", "Altaf");

//     res.send("Cookie created");

// });

// Express sends a Set-Cookie response header. The browser receives and stores the cookie.

// SET COOKIE WITH OPTIONS:

// app.get("/set-cookie", (req, res) => {

//     res.cookie("username", "Altaf", {

//         maxAge: 60 * 60 * 1000, // 1 hour (milliseconds)

//         httpOnly: true,

//         secure: false, // Development only over HTTP

//         sameSite: "lax",

//         path: "/"

//     });

//     res.send("Cookie created");

// });

// maxAge in Express is specified in MILLISECONDS.
// In a raw Set-Cookie header, Max-Age is in SECONDS.

// PRODUCTION:
// Use secure: true when serving over HTTPS.
// Configure your proxy correctly when deployed behind one.

// 9. GET / READ COOKIE USING EXPRESS

// cookie-parser reads incoming Cookie headers.

// Access cookies through req.cookies.

// app.get("/get-cookie", (req, res) => {

//     const username = req.cookies.username;

//     console.log(username);

//     res.send(`Username: ${username || "Not found"}`);

// });

// CHECK WHETHER COOKIE EXISTS:

// app.get("/check-cookie", (req, res) => {

//     if (req.cookies.username) {

//         res.send("Cookie exists");

//     } else {

//         res.send("Cookie not found");

//     }

// });

// GET ALL AVAILABLE COOKIES:

// app.get("/all-cookies", (req, res) => {

//     console.log(req.cookies);

//     res.json(req.cookies);

// });

// IMPORTANT:
// req.cookies only contains cookies available to the server in the incoming request.

// It does not automatically mean the cookie is valid, trusted or authenticated.

// 10. UPDATE AND DELETE COOKIES USING EXPRESS

// UPDATE COOKIE:

// Setting a cookie again with the same name, path and domain updates the existing cookie.

// app.get("/update-cookie", (req, res) => {

//     res.cookie("username", "NewAltaf", {
//         maxAge: 60 * 60 * 1000,
//         path: "/"
//     });

//     res.send("Cookie updated");

// });

// DELETE COOKIE:

// res.clearCookie() sends an expired cookie.

// app.get("/delete-cookie", (req, res) => {

//     res.clearCookie("username", {
//         path: "/"
//     });

//     res.send("Cookie deleted");

// });

// IMPORTANT:
// Use the same relevant Path and Domain settings used when creating the original cookie.

// Do not set a new Max-Age or Expires when clearing it.

// 11. CHECK WHETHER THE COOKIE IS ACTUALLY STORED

// METHOD 1: BROWSER DEVTOOLS

// 1. Open your website.
// 2. Press F12.
// 3. Open Application (Chrome).
// 4. Open Storage.
// 5. Select Cookies.
// 6. Select your website/domain.
// 7. Check cookie name, value, expiry and properties.

// METHOD 2: NETWORK TAB

// 1. Open DevTools.
// 2. Open Network.
// 3. Make a request.
// 4. Select the request.
// 5. Check Response Headers for Set-Cookie.
// 6. Check subsequent Request Headers for Cookie.

// METHOD 3: EXPRESS

// app.get("/debug-cookie", (req, res) => {

//     console.log(req.cookies);

//     res.send("Check the server console");

// });

// IMPORTANT:
// HttpOnly cookies will not appear in document.cookie.
// They should still appear in browser DevTools.
// Never log real authentication cookies in production.

// A Set-Cookie response header does not guarantee that the browser accepted or retained the cookie.
// Check DevTools and browser cookie-blocking warnings.

// 12. DISPLAY COOKIE DATA ON THE UI

// CASE 1: NORMAL COOKIE (NOT HttpOnly)

// Browser JavaScript can read it.

// const username = document.cookie;

// document.getElementById("username").innerText = username;

// Better approach: Extract a particular cookie first.

// CASE 2: HttpOnly COOKIE

// JavaScript CANNOT read it using document.cookie.

// This is intentional for security.

// How do we display the logged-in user's name then?

// Ask the server to return safe user information.

// FRONTEND:

// fetch("http://localhost:4000/api/me", {
//     credentials: "include"
// })
// .then(response => response.json())
// .then(data => {

//     document.getElementById("username").innerText =
//         data.user.name;

// });

// BACKEND:

// app.get("/api/me", (req, res) => {

//     res.json({
//         user: {
//             name: "Altaf",
//             email: "altaf@example.com"
//         }
//     });

// });

// In a real application, return the authenticated user's actual information from the session or database.

// NEVER send passwords, session secrets or private tokens just to display the user's name.


// 13. WHAT ARE SESSIONS?

// A session stores information about a user's interaction with a website across multiple HTTP requests.

// Sessions are commonly used for:

// 1. User login.
// 2. Authentication.
// 3. Shopping carts.
// 4. User-specific information.
// 5. Temporary application data.
// 6. Multi-step forms.

// A traditional server-side session works like this:

// CLIENT (BROWSER):
// Stores a SESSION ID in a cookie.

// SERVER:
// Stores the actual SESSION DATA in a session store.

// DATABASE / REDIS / SESSION STORE:
// Can persist session data.

// IMPORTANT:
// A session ID identifies a particular session.
// The actual session data is usually stored on the server.

// Example:

// Browser cookie:
// connect.sid = abc123xyz

// Server-side session data:
// {
//     userId: "101",
//     username: "Altaf",
//     role: "admin"
// }

// The browser sends the session ID.
// The server uses that ID to look up session information.

// The session ID should be unpredictable and protected.

// 14. HOW SESSIONS WORK INTERNALLY

// STEP 1:
// User opens the website.

// STEP 2:
// User sends login credentials to the server.

// STEP 3:
// Server verifies the credentials.

// STEP 4:
// Server creates a session.

// STEP 5:
// Server stores the session data in its session store.

// STEP 6:
// Server sends a session ID cookie to the browser.

// STEP 7:
// Browser stores that cookie.

// STEP 8:
// Browser sends the session ID with future requests.

// STEP 9:
// Express-session identifies the session.

// STEP 10:
// Server loads the corresponding session data.

// STEP 11:
// Server identifies the logged-in user.

// FLOW:

// Browser -> Session ID -> Server
// Server -> Session Store -> Session Data
// Session Data -> Server -> Response -> Browser

// IMPORTANT:
// The browser normally does not receive the actual server-side session object.

// 15. INSTALL AND SET UP EXPRESS SESSION

// INSTALL:

// npm install express express-session

// For a complete example, we will also use cookie-parser to demonstrate ordinary cookies.

// npm install cookie-parser dotenv

// IMPORT:

// import express from "express";
// import session from "express-session";
// import cookieParser from "cookie-parser";
// import dotenv from "dotenv";

// dotenv.config();

// CREATE APP:

// const app = express();

// app.use(express.json());

// app.use(cookieParser());

// SET SESSION SECRET IN .env:

// SESSION_SECRET=use_a_long_random_secret_here

// Session secret is used to sign the session ID cookie.

// It should be:
// 1. Long and unpredictable.
// 2. Kept private.
// 3. Stored in environment variables.
// 4. Never committed to GitHub.

// USE SESSION MIDDLEWARE:

// app.use(session({

//     name: "connect.sid",

//     secret: process.env.SESSION_SECRET,

//     resave: false,

//     saveUninitialized: false,

//     cookie: {

//         maxAge: 30 * 60 * 1000,

//         httpOnly: true,

//         secure: false, // Development only

//         sameSite: "lax",

//         path: "/"

//     }

// }));

// IMPORTANT:
// app.use(session(...)) must run before routes that use req.session.

// The session middleware makes req.session available.

// In production:
// 1. Use HTTPS.
// 2. Set secure: true.
// 3. Configure trust proxy correctly when using a proxy.
// 4. Use a persistent session store.
// 5. Do not use the default MemoryStore.

// 16. WHAT DOES EACH SESSION OPTION MEAN?

// 1. secret:

// Signs the session ID cookie.
// Helps detect tampering with the session ID cookie. It does not encrypt session data.

// 2. name:

// Defines the cookie name. Default is connect.sid.

// 3. resave:

// false:
// Avoids unnecessarily saving sessions that have not changed, when the session store supports the required touch behavior.

// true:
// Forces sessions to be saved again even when unchanged.

// Usually false is preferred with a compatible store.

// 4. saveUninitialized:

// false:
// Does not save a new session that has not been modified.

// true:
// Saves new sessions even when they are empty.

// false is generally preferable for login applications.

// 5. cookie:

// Controls the browser cookie containing the session ID.

// 6. rolling:

// false:
// Does not automatically reset the cookie expiry on every response.

// true:
// Resets the cookie expiry on responses for an active session.

// Example:

// rolling: true

// Combined with a 30-minute maxAge, this can create a sliding browser-cookie expiry.

// 7. store:

// Defines where server-side session data is stored.

// If omitted, express-session uses its default MemoryStore.
// MemoryStore is for development, NOT production.

// 17. HOW TO SET SESSION DATA

// Session data is accessed using req.session.

// SYNTAX:

// req.session.propertyName = value;

// EXAMPLE:

// app.get("/set-session", (req, res) => {

//     req.session.username = "Altaf";

//     req.session.age = 30;

//     req.session.role = "admin";

//     res.send("Session data stored");

// });

// You can also store an object.

// req.session.user = {

//     id: 101,
//     name: "Altaf",
//     role: "admin"

// };

// IMPORTANT:
// Assigning data to req.session modifies the session.

// express-session normally saves modified sessions when the response ends.

// 18. HOW TO GET / READ SESSION DATA

// Use req.session to access stored session data.

// app.get("/get-session", (req, res) => {

//     const username = req.session.username;

//     console.log(username);

//     res.send(`Username: ${username || "Not found"}`);

// });

// GET SESSION OBJECT:

// app.get("/all-session-data", (req, res) => {

//     console.log(req.session);

//     res.json(req.session);

// });

// IMPORTANT:
// Do not expose the entire session object to the frontend. It may contain private internal information.

// CHECK WHETHER SESSION DATA EXISTS:

// app.get("/check-session", (req, res) => {

//     if (req.session.user) {

//         res.send("User session exists");

//     } else {

//         res.send("No active login session");

//     }

// });

// 19. UPDATE SESSION DATA

// Updating means changing an existing session property.

// app.get("/update-session", (req, res) => {

//     req.session.username = "NewAltaf";

//     res.send("Session updated");

// });

// You can also update a nested object.

// req.session.user.role = "admin";

// For nested objects, ensure the session is properly marked as modified if your session-store implementation requires it.

// Safer approach:

// req.session.user = {
//     ...req.session.user,
//     role: "admin"
// };

// 20. DELETE / DESTROY A SESSION

// To log out a user, destroy their server-side session.

// req.session.destroy(callback);

// EXAMPLE:

// app.get("/logout", (req, res) => {

//     req.session.destroy((err) => {

//         if (err) {

//             return res.status(500).send("Logout failed");

//         }

//         res.clearCookie("connect.sid", {
//             path: "/"
//         });

//         res.send("Logged out successfully");

//     });

// });

// WHAT HAPPENS?

// 1. Server destroys the session data.
// 2. The browser's session ID cookie is cleared.
// 3. The old session ID can no longer authenticate the user.

// IMPORTANT:
// Clearing only the browser cookie is not the same as destroying the server-side session.

// For reliable logout, do both.

// 21. HOW TO CHECK WHETHER A SESSION EXISTS

// In an authentication system, check a known property.

// app.get("/dashboard", (req, res) => {

//     if (!req.session.user) {

//         return res.status(401).send("Please login first");

//     }

//     res.send(`Welcome ${req.session.user.name}`);

// });

// 401 = Authentication is required or missing.

// 403 = User is authenticated but not permitted.

// CREATE AUTHENTICATION MIDDLEWARE:

// function isAuthenticated(req, res, next) {

//     if (!req.session.user) {

//         return res.status(401).json({
//             message: "Please login"
//         });

//     }

//     next();

// }

// APPLY TO PROTECTED ROUTE:

// app.get("/profile", isAuthenticated, (req, res) => {

//     res.json({
//         message: "Welcome",
//         user: req.session.user
//     });

// });

// Middleware runs before the route handler.

// next() allows the request to continue.

// A real authorization system should also check the user's permissions or role.

// 22. HOW TO DISPLAY SESSION DATA ON THE UI

// Session data is stored on the server.
// The browser generally only has the session ID cookie.

// To display information, make a request to the backend.

// FRONTEND:

// fetch("http://localhost:4000/profile", {

//     method: "GET",

//     credentials: "include"

// })

// .then(res => res.json())

// .then(data => {

//     document.getElementById("username").innerText =
//         data.user.name;

// });

// BACKEND:

// app.get("/profile", isAuthenticated, (req, res) => {

//     res.json({
//         user: {
//             id: req.session.user.id,
//             name: req.session.user.name
//         }
//     });

// });

// IMPORTANT:
// The server reads the session.
// The frontend receives only the information the server returns.

// You cannot directly read server-side session data using document.cookie.

// 23. SESSION LIFETIME / CHANGE SESSION TIMING

// Sessions can have different expiry times.

// Example durations:

// 1 minute  = 60 * 1000 milliseconds.
// 5 minutes = 5 * 60 * 1000 milliseconds.
// 30 minutes = 30 * 60 * 1000 milliseconds.
// 1 hour = 60 * 60 * 1000 milliseconds.
// 12 hours = 12 * 60 * 60 * 1000 milliseconds.
// 1 day = 24 * 60 * 60 * 1000 milliseconds.
// 7 days = 7 * 24 * 60 * 60 * 1000 milliseconds.

// SET SESSION COOKIE TO 30 MINUTES:

// app.use(session({

//     secret: process.env.SESSION_SECRET,

//     resave: false,

//     saveUninitialized: false,

//     cookie: {

//         maxAge: 30 * 60 * 1000

//     }

// }));

// SET SESSION COOKIE TO 1 DAY:

// cookie: {
//     maxAge: 24 * 60 * 60 * 1000
// }

// SET SESSION COOKIE TO 7 DAYS:

// cookie: {
//     maxAge: 7 * 24 * 60 * 60 * 1000
// }

// IMPORTANT:
// cookie.maxAge is a browser-cookie lifetime.
// It does not, by itself, guarantee that the server-side session store deletes the session at exactly that time.

// Configure the session store's TTL/expiration policy too.

// 24. SESSION COOKIE EXPIRY VS SESSION STORE EXPIRY

// There are two important expiry mechanisms.

// A. BROWSER COOKIE EXPIRY:

// Controls how long the browser keeps the session ID cookie.

// Example:

// cookie: {
//     maxAge: 30 * 60 * 1000
// }

// B. SERVER SESSION STORE EXPIRY:

// Controls how long the actual session data remains in
// MemoryStore, MongoDB, Redis or another session store.

// Example:

// The browser keeps the session ID for 30 minutes.
// The server-side store also expires the session after an appropriate period.

// These settings should be coordinated.

// WHY?

// Situation 1:
// Browser cookie expires, but server session still exists.

// The browser no longer sends the cookie.
// The user normally cannot access that session through ordinary browser requests.

// Situation 2:
// Server session expires, but browser cookie still exists.

// Browser sends the old session ID.
// Server cannot find the session.
// User must authenticate again.

// IMPORTANT:
// Session expiration is not just about deleting a cookie.

// 25. SLIDING SESSION / AUTOMATIC TIME EXTENSION

// Sometimes we want the session to remain active while the user is actively using the website.

// This is called a sliding or rolling expiration.

// Example:

// Session duration = 30 minutes.

// User makes a request.
// Cookie expiry is extended to 30 minutes from that response.

// User continues activity.
// Cookie expiry keeps getting extended.

// User stops activity.
// Cookie eventually expires.

// EXPRESS OPTION:

// rolling: true

// EXAMPLE:

// app.use(session({

//     secret: process.env.SESSION_SECRET,

//     resave: false,

//     saveUninitialized: false,

//     rolling: true,

//     cookie: {

//         maxAge: 30 * 60 * 1000,

//         httpOnly: true,

//         secure: true,

//         sameSite: "lax"

//     }

// }));

// IMPORTANT:
// Rolling refreshes the cookie expiry on responses.
// Configure your session store appropriately too.

// A background browser tab that makes no requests does not automatically extend a session.

// 26. IDLE TIMEOUT VS ABSOLUTE TIMEOUT

// IDLE TIMEOUT:

// The session expires after a period of inactivity.

// Example:
// User does not make a request for 30 minutes. Session is considered expired.

// ABSOLUTE TIMEOUT:

// Session expires after a fixed period from login, even if the user remains active.

// Example:
// User logs in at 9 AM.
// Absolute lifetime = 12 hours.
// Session expires by 9 PM.

// You can implement both.

// EXAMPLE:

// const IDLE_TIMEOUT = 30 * 60 * 1000;

// const ABSOLUTE_TIMEOUT = 12 * 60 * 60 * 1000;

// app.use((req, res, next) => {

//     if (!req.session.user) {

//         return next();

//     }

//     const now = Date.now();

//     const idleExpired =
//         now - req.session.lastSeenAt > IDLE_TIMEOUT;

//     const absoluteExpired =
//         now - req.session.createdAt > ABSOLUTE_TIMEOUT;

//     if (idleExpired || absoluteExpired) {

//         return req.session.destroy((err) => {

//             if (err) {
//                 return res.status(500).end();
//             }

//             res.clearCookie("connect.sid", {
//                 path: "/"
//             });

//             return res.status(401).json({
//                 message: "Session expired. Please log in."
//             });

//         });

//     }

//     req.session.lastSeenAt = now;

//     next();

// });

// IMPORTANT:
// Set both timestamps when creating the authenticated session.

// req.session.createdAt = Date.now();
// req.session.lastSeenAt = Date.now();

// For a production implementation, also coordinate this with rolling cookie expiry and the session store TTL.

// An absolute timeout must not be extended by user activity.

// 27. MANUALLY SAVE A SESSION

// express-session normally saves a modified session when the response ends.

// However, sometimes we need to save it explicitly.

// SYNTAX:

// req.session.save(callback);

// EXAMPLE:

// app.post("/save-session", (req, res) => {

//     req.session.username = "Altaf";

//     req.session.save((err) => {

//         if (err) {

//             return res.status(500).send("Save failed");

//         }

//         res.send("Session saved");

//     });

// });

// Useful when you need to ensure the session is saved before performing another operation or redirect.

// Avoid unnecessary manual saves everywhere.

// 28. REGENERATE SESSION ID

// Session ID should be regenerated after login.

// WHY?

// To reduce the risk of SESSION FIXATION.

// Session fixation:
// An attacker tries to make a victim use a session ID already known to the attacker.

// Regenerating the ID after authentication helps prevent this.

// METHOD:

// req.session.regenerate(callback);

// EXAMPLE:

// app.post("/login", (req, res) => {

//     // 1. Verify username/password first.

//     // 2. Regenerate the session ID.

//     req.session.regenerate((err) => {

//         if (err) {

//             return res.status(500).send("Login failed");

//         }

//         // 3. Store authenticated user information.

//         req.session.user = {

//             id: 101,

//             name: "Altaf",

//             role: "user"

//         };

//         // 4. Save before sending the success response.

//         req.session.save((err) => {

//             if (err) {

//                 return res.status(500).send("Session save failed");

//             }

//             res.json({
//                 message: "Login successful"
//             });

//         });

//     });

// });

// IMPORTANT:
// Never store the user's plain-text password in a session.

// 29. SESSION STORE / WHERE IS SESSION DATA STORED?

// By default, express-session uses MemoryStore.

// MemoryStore:
// Stores sessions in server memory.

// Problems:
// 1. Sessions disappear when server restarts.
// 2. Not suitable for production.
// 3. Does not share sessions between multiple server instances.
// 4. Can cause memory-related problems.

// PRODUCTION SESSION STORES:

// 1. Redis.
// 2. MongoDB.
// 3. SQL-based stores.
// 4. Other compatible session stores.

// EXAMPLE CONCEPT:

// Browser:
// connect.sid = random_session_id

// Redis / MongoDB:
// random_session_id -> {
//     user: {
//         id: 101,
//         name: "Altaf"
//     },
//     cookie: {
//         ...
//     }
// }

// The browser stores the identifier.
// The session store keeps the actual session data.

// IMPORTANT:
// Do not confuse the session store with your application's normal user database.

// User database:
// Stores permanent account information.

// Session store:
// Stores temporary login/session information.

// A session store can be implemented using MongoDB, Redis or another supported storage system.

// 30. MONGODB SESSION STORE CONCEPT

// In a MERN application, you can use MongoDB to persist sessions.

// Install a compatible MongoDB session-store adapter, such as connect-mongo.

// The adapter connects express-session to MongoDB.

// Conceptual setup:

// import MongoStore from "connect-mongo";

// app.use(session({

//     secret: process.env.SESSION_SECRET,

//     resave: false,

//     saveUninitialized: false,

//     store: MongoStore.create({

//         mongoUrl: process.env.MONGO_URL,

//         ttl: 14 * 24 * 60 * 60

//     }),

//     cookie: {

//         maxAge: 14 * 24 * 60 * 60 * 1000,

//         httpOnly: true,

//         secure: process.env.NODE_ENV === "production",

//         sameSite: "lax"

//     }

// }));

// NOTE:
// ttl is expressed in seconds in this example.
// cookie.maxAge is expressed in milliseconds.

// Set and verify the store TTL according to the adapter's current documentation and expiration behavior.

// The session store can automatically clean expired records, depending on its configuration.

// 31. COMPLETE LOGIN AND LOGOUT FLOW USING SESSIONS

// LOGIN ROUTE:

// app.post("/login", async (req, res) => {

//     const { email, password } = req.body;

//     // 1. Find user in MongoDB.
//     // 2. Compare password using bcrypt.
//     // 3. Reject invalid credentials.

//     const user = {
//         id: 101,
//         name: "Altaf",
//         email: email,
//         role: "user"
//     };

//     // Regenerate old session ID after authentication.

//     req.session.regenerate((err) => {

//         if (err) {
//             return res.status(500).json({
//                 message: "Login failed"
//             });
//         }

//         // Store only necessary information.

//         req.session.user = {

//             id: user.id,

//             name: user.name,

//             role: user.role

//         };

//         req.session.createdAt = Date.now();

//         req.session.lastSeenAt = Date.now();

//         req.session.save((err) => {

//             if (err) {
//                 return res.status(500).json({
//                     message: "Session could not be saved"
//                 });
//             }

//             res.json({
//                 message: "Login successful",
//                 user: req.session.user
//             });

//         });

//     });

// });

// CHECK LOGIN:

// app.get("/api/me", (req, res) => {

//     if (!req.session.user) {

//         return res.status(401).json({
//             message: "Not logged in"
//         });

//     }

//     res.json({
//         loggedIn: true,
//         user: req.session.user
//     });

// });

// LOGOUT:

// app.post("/logout", (req, res) => {

//     req.session.destroy((err) => {

//         if (err) {
//             return res.status(500).json({
//                 message: "Logout failed"
//             });
//         }

//         res.clearCookie("connect.sid", {
//             path: "/"
//         });

//         res.json({
//             message: "Logout successful"
//         });

//     });

// });

// CHECK AUTHENTICATION FOR PROTECTED ROUTES:

// app.get("/dashboard", isAuthenticated, (req, res) => {

//     res.json({
//         message: `Welcome ${req.session.user.name}`
//     });

// });

// 32. COOKIE VS SESSION: MAIN DIFFERENCES

// COOKIE:

// 1. Stored in browser.
// 2. Data is sent with matching HTTP requests.
// 3. Can contain small pieces of information.
// 4. Can be read by JavaScript unless HttpOnly.
// 5. Can be persistent or session-based.
// 6. User can inspect and potentially modify unprotected data.
// 7. Not suitable for storing passwords or sensitive data.

// SESSION:

// 1. Session data is generally stored on the server.
// 2. Browser usually stores only the session ID.
// 3. Session data can be larger than cookie data.
// 4. Session data is not directly accessible through document.cookie.
// 5. Session lifetime depends on cookie and store configuration.
// 6. Server can destroy or invalidate sessions.
// 7. Commonly used for authentication.

// IMPORTANT:
// Sessions often USE cookies to maintain their identity.

// Therefore:
// Cookies and sessions are not necessarily alternatives.

// A common authentication system uses BOTH.

// 33. COOKIE VS LOCALSTORAGE VS SESSIONSTORAGE

// COOKIE:

// Stored by the browser.
// Automatically sent with matching HTTP requests.
// Can have HttpOnly, Secure and SameSite protections.
// Has relatively small storage capacity.

// LOCALSTORAGE:

// Stored in the browser.
// Remains after browser restart until cleared.
// Not automatically sent with HTTP requests.
// Accessible through JavaScript.
// Can store larger values than cookies.

// SESSIONSTORAGE:

// Stored in the browser.
// Usually lasts for the lifetime of the tab's page session.
// Not automatically sent with HTTP requests.
// Accessible through JavaScript.

// EXAMPLES:

// localStorage.setItem("theme", "dark");

// localStorage.getItem("theme");

// localStorage.removeItem("theme");

// sessionStorage.setItem("step", "2");

// sessionStorage.getItem("step");

// sessionStorage.clear();

// IMPORTANT SECURITY DIFFERENCE:

// JavaScript-accessible storage can be exposed if an attacker successfully executes malicious JavaScript (XSS).

// HttpOnly cookies prevent JavaScript from directly reading the cookie value.

// HttpOnly does not prevent every consequence of XSS.

// 34. COOKIE SECURITY: IMPORTANT ADVANCED CONCEPTS

// 1. HttpOnly:

// Prevents client-side JavaScript from reading the cookie. Recommended for session ID and authentication cookies.

// 2. Secure:

// Sends the cookie over HTTPS connections.
// Use in production.

// 3. SameSite:

// Helps restrict cross-site cookie sending.
// Lax is a common starting point.

// 4. Strong session secret:

// Use a long, unpredictable secret from environment variables.

// 5. Regenerate session ID:

// Regenerate after successful login and privilege changes.

// 6. Destroy session:

// Destroy the server-side session at logout.

// 7. Expiry:

// Set appropriate idle and absolute timeouts.

// 8. CSRF protection:

// Cookies are automatically attached to matching requests.
// Attackers may try to abuse this behavior through CSRF.

// Use appropriate CSRF tokens and other defenses for sensitive state-changing requests.

// SameSite is useful but is not a complete replacement.

// 9. XSS protection:

// Never insert untrusted user input into HTML unsafely. Validate and escape user-provided content.

// HttpOnly helps protect cookie confidentiality, but XSS can still perform actions as the victim.

// 10. Never store passwords in cookies or sessions.

// 11. Never expose session IDs in API responses.

// 12. Do not trust client-provided role information.

// Always verify permissions on the server.

// 35. SIGNED COOKIE VS ENCRYPTED COOKIE

// SIGNED COOKIE:

// A signature helps detect whether cookie data was modified.

// If someone changes the value, signature verification fails.

// However, the original cookie value is still readable.

// ENCRYPTED COOKIE:

// Encryption protects the confidentiality of cookie contents.

// Data cannot be understood without the correct decryption key.

// IMPORTANT:
// Signing is NOT the same as encryption.

// express-session signs its session ID cookie.

// The actual session data remains in the session store.

// A strong authentication system should generally store only an opaque session identifier in the browser.

// 36. CSRF AND COOKIES

// CSRF = Cross-Site Request Forgery.

// An attacker tries to make a logged-in user's browser send an unwanted request to a website.

// Why are cookies involved?

// Because browsers automatically attach matching cookies to requests.

// Example:

// User logs into bank.com.
// Browser stores the authentication cookie.
// User visits a malicious website.
// The malicious website attempts to trigger a request to bank.com.

// The browser might attach the bank cookie automatically.

// PREVENTION:

// 1. Use SameSite cookie settings.
// 2. Use CSRF tokens where appropriate.
// 3. Validate Origin/Referer for sensitive operations.
// 4. Use proper request and authorization checks.

// CORS alone is not a complete CSRF defense.

// 37. CORS AND COOKIES IN REACT + EXPRESS

// Suppose:

// React frontend:
// http://localhost:5173

// Express backend:
// http://localhost:4000

// These are different origins because their ports differ.

// To send cookies across these origins:

// BACKEND:

// npm install cors

// import cors from "cors";

// app.use(cors({

//     origin: "http://localhost:5173",

//     credentials: true

// }));

// FRONTEND:

// fetch("http://localhost:4000/api/me", {

//     credentials: "include"

// });

// AXIOS:

// axios.get("http://localhost:4000/api/me", {

//     withCredentials: true

// });

// IMPORTANT BACKEND SETTINGS:

// Access-Control-Allow-Origin:
// Must specify the permitted origin.

// Access-Control-Allow-Credentials:
// Must be true.

// Do not use wildcard "*" as the allowed origin with credentialed requests.

// IMPORTANT COOKIE SETTINGS:

// Domain, Path, Secure and SameSite must also allow the browser to send the cookie.

// CORS configuration alone does not override cookie rules.

// Browser JavaScript cannot manually set the Cookie header. The browser manages it automatically.

// 38. WHY COOKIE MAY NOT BE STORED OR SENT

// Common problems:

// 1. Wrong Domain.
// 2. Wrong Path.
// 3. Cookie already expired.
// 4. Secure cookie used over an insecure connection.
// 5. SameSite restrictions.
// 6. Missing credentials: "include" in fetch.
// 7. Missing withCredentials: true in Axios.
// 8. Incorrect CORS configuration.
// 9. Browser privacy settings block the cookie.
// 10. Third-party cookie restrictions.
// 11. Invalid cookie attributes.
// 12. Server did not actually send Set-Cookie.

// DEBUGGING:

// Open DevTools -> Network -> Response Headers.

// Check whether Set-Cookie was sent.

// Open DevTools -> Application -> Cookies.

// Check whether the cookie was stored.

// Open a subsequent request.

// Check whether the Cookie request header was sent.

// Check browser warnings explaining why a cookie was rejected or blocked.

// 39. IMPORTANT EXPRESS-SESSION METHODS

// req.session:
// Access the current session object.

// req.sessionID:
// Get the current session identifier. Do not expose it unnecessarily.

// req.session.save(callback):
// Manually save the session.

// req.session.destroy(callback):
// Destroy the session.

// req.session.regenerate(callback):
// Generate a new session ID and session.

// req.session.reload(callback):
// Reload session data from the session store.

// req.session.touch():
// Update the session's expiration information according to the session-store behavior.

// req.session.cookie:
// Access cookie-related session settings.

// EXAMPLE:

// console.log(req.session.cookie.maxAge);

// Get remaining cookie lifetime:

// console.log(req.session.cookie.maxAge);

// Note:
// maxAge is the configured lifetime, not necessarily a live countdown of remaining time.

// 40. SESSION VS JWT AUTHENTICATION

// SESSION AUTHENTICATION:

// Server creates and stores the session.
// Browser stores the session ID cookie.
// Server looks up session data on future requests.

// Advantages:
// 1. Easy server-side logout and invalidation.
// 2. Server controls session data.
// 3. Useful for traditional web applications.

// Disadvantages:
// 1. Requires session storage.
// 2. Multiple servers need a shared session store.
// 3. Session infrastructure must be maintained.

// JWT AUTHENTICATION:

// Server creates a signed token.
// Client sends the token with future requests.
// Server verifies its signature and claims.

// Advantages:
// 1. Can avoid a centralized session lookup for
//    ordinary token verification.
// 2. Useful for distributed APIs.

// Disadvantages:
// 1. Revocation is more complicated without additional server-side mechanisms.
// 2. Token expiry and rotation need careful handling.
// 3. Token storage and XSS/CSRF risks must be considered.

// IMPORTANT:

// COOKIE = A BROWSER STORAGE / TRANSPORT MECHANISM.

// SESSION = A WAY TO MAINTAIN SERVER-SIDE USER STATE.

// JWT = A TOKEN FORMAT.

// JWT can also be stored inside a cookie.
// A cookie does not automatically mean session authentication.

// A session cookie does not automatically mean JWT authentication.

// 41. COMMON INTERVIEW QUESTIONS

// Q1. What is a cookie?
// A cookie is a small piece of data stored in the browser. It is sent automatically with matching HTTP requests.

// Q2. What is a session?
// A session maintains user-specific state across requests.
// In traditional Express sessions, the server stores the session data and the browser stores its session ID.

// Q3. What is the difference between cookies and sessions?
// Cookies are stored on the client side.
// Session data is generally stored on the server side. A session commonly uses a cookie to identify the session.

// Q4. What is HttpOnly?
// It prevents JavaScript from accessing a cookie through
// document.cookie, helping protect authentication cookies from direct JavaScript theft.

// Q5. What is Secure?
// It restricts cookie transmission to secure HTTPS connections.

// Q6. What is SameSite?
// It controls whether cookies are sent with cross-site requests. It helps reduce CSRF risks.

// Q7. What is cookie-parser?
// It is Express middleware that reads incoming cookies and makes them available through req.cookies.

// Q8. What is express-session?
// It is Express middleware used to create and manage server-side sessions.

// Q9. Where is session data stored?
// In a session store such as MemoryStore, Redis or MongoDB. MemoryStore is not suitable for production.

// Q10. What is session fixation?
// It is an attack where a victim is made to use a session identifier known to an attacker.
// Regenerating the session ID after login helps prevent it.

// Q11. What is rolling session expiry?
// It extends the browser cookie's expiry on responses, allowing active users to maintain their session.

// Q12. What is the difference between maxAge and TTL?
// maxAge controls browser cookie lifetime.
// TTL controls how long data remains in a session store, depending on that store's configuration.

// Q13. Can JavaScript read an HttpOnly cookie?
// No. The browser can still send it to the server.

// Q14. How do you log out using sessions?
// Destroy the server-side session and clear the corresponding session cookie.

// Q15. How do you display session information on React?
// Call an authenticated backend endpoint. The server reads the session and returns safe user data.

// 42. COMPLETE REQUEST FLOW: REMEMBER THIS

// USER REGISTRATION:

// React -> POST /register -> Express -> MongoDB
// User information is validated and stored.

// USER LOGIN:

// React -> POST /login -> Express
// Express verifies credentials.
// Express regenerates the session ID.
// Express stores user details in the session store.
// Express sends the session ID cookie.

// BROWSER:

// Stores the session ID cookie.

// PROTECTED REQUEST:

// React -> GET /dashboard
// Browser automatically sends the session cookie.
// Express reads and validates the session.
// Express accesses the authenticated user.
// Express returns the requested information.

// UI:

// React displays the returned user information.

// LOGOUT:

// React -> POST /logout
// Express destroys the server-side session.
// Express clears the browser cookie.
// User must authenticate again.

// FINAL FLOW:

// LOGIN
//   |
//   v
// SERVER VALIDATES USER
//   |
//   v
// CREATE SESSION
//   |
//   v
// STORE SESSION DATA
//   |
//   v
// SEND SESSION ID COOKIE
//   |
//   v
// BROWSER STORES COOKIE
//   |
//   v
// BROWSER SENDS COOKIE WITH REQUESTS
//   |
//   v
// SERVER IDENTIFIES SESSION
//   |
//   v
// SERVER RETURNS USER DATA
//   |
//   v
// FRONTEND DISPLAYS DATA
//   |
//   v
// LOGOUT -> DESTROY SESSION + CLEAR COOKIE

// 43. FINAL IMPORTANT POINTS TO REMEMBER

// 1. Cookie = Small data stored in the browser.

// 2. Session = Server-side user-specific state.

// 3. Session ID = Identifier connecting the browser to the server-side session.

// 4. Set-Cookie = Server tells browser to create/update cookie.

// 5. Cookie request header = Browser sends stored cookies.

// 6. document.cookie = JavaScript-accessible cookies.

// 7. req.cookies = Cookies parsed by cookie-parser.

// 8. res.cookie() = Set cookie in Express.

// 9. res.clearCookie() = Clear cookie in Express.

// 10. req.session = Access the current Express session.

// 11. req.session.user = Store user information in session.

// 12. req.session.destroy() = Destroy server-side session.

// 13. req.session.regenerate() = Generate a new session ID.

// 14. cookie.maxAge = Browser cookie lifetime.

// 15. Session store TTL = Server-side session expiration.

// 16. rolling: true = Refresh cookie expiry on responses.

// 17. HttpOnly = JavaScript cannot read the cookie.

// 18. Secure = Use HTTPS for cookie transmission.

// 19. SameSite = Controls cross-site cookie sending.

// 20. CORS credentials = Allow credentialed cross-origin requests when correctly configured.

// 21. MemoryStore = Development only, not production.

// 22. Redis/MongoDB = Possible persistent session stores.

// 23. Regenerate the session ID after authentication.

// 24. Destroy the session at logout.

// 25. Never trust client-side information for authorization.

// 26. Never store passwords in cookies or sessions.

// 27. Never expose session IDs in API responses.

// 28. Use HTTPS, appropriate expiry and CSRF protection.

// 29. Cookie, session and JWT are different concepts.

// 30. A session commonly uses a cookie to maintain identity.
