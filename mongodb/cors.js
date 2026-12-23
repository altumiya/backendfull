// 1. WHAT IS CORS?

// CORS = Cross-Origin Resource Sharing.
// A browser security mechanism that controls cross-origin requests.

// Origin = Protocol + Domain + Port.

// Example:
// Frontend: http://localhost:5173 (React)
// Backend:  http://localhost:8000 (Express)

// Different ports = Different origins.
// Browser may block frontend from accessing backend.

// 2. WHY DOES CORS ISSUE OCCUR?

// Browser follows Same-Origin Policy for security.
// Cross-origin requests need permission from the server.

// Example:
// React fetches data from Express.
// Server does not allow React's origin.
// Browser reports a CORS error.

// IMPORTANT:
// CORS is enforced by browsers, not Postman.
// Postman requests may work even when browser requests fail.

// 3. HOW TO FIX CORS IN EXPRESS?

// Step 1: Install CORS package.
// npm install cors

// Step 2: Import it in server.js.
// const cors = require("cors");

// Step 3: Enable CORS.
// app.use(cors());

// Allows requests from all origins (development only).

// 4. ALLOW A SPECIFIC FRONTEND ORIGIN

// Recommended approach:

// app.use(cors({
//    origin: "http://localhost:5173"
// }));

// Only this frontend origin is allowed.

// 5. ALLOW MULTIPLE ORIGINS

// const allowedOrigins = [
//    "http://localhost:5173",
//    "http://localhost:3000"
// ];

// app.use(cors({
//    origin: allowedOrigins
// }));

// 6. CORS WITH COOKIES / JWT

// Backend:
// app.use(cors({
//    origin: "http://localhost:5173",
//    credentials: true
// }));

// Frontend fetch:
// fetch("http://localhost:8000/api/users", {
//    credentials: "include"
// });

// Axios:
// axios.get(url, { withCredentials: true });

// IMPORTANT:
// Cannot use origin: "*" with credentials: true.
// Use a specific allowed origin.

// 7. COMMON CORS ISSUES

// 1. Missing Access-Control-Allow-Origin header.
//    Fix: Configure cors() on backend.

// 2. Wrong frontend origin.
//    Fix: Check protocol, domain and port.

// 3. Preflight OPTIONS request fails.
//    Fix: Ensure OPTIONS requests are handled.

// 4. Credentials not allowed.
//    Fix: Enable credentials on both sides.

// 5. Using "*" with credentials.
//    Fix: Specify exact frontend origin.

// 6. CORS middleware placed after routes.
//    Fix: Place app.use(cors()) before API routes.

// 8. IMPORTANT POINTS

// CORS = Browser security mechanism.
// cors() = Express middleware.
// Origin = Protocol + Domain + Port.
// OPTIONS = Preflight HTTP request.
// credentials = Allows cookies/auth credentials.
// Postman = Not restricted by browser CORS policy.

// CORS does NOT replace authentication or authorization.
