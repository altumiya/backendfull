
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