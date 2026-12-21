// 1. WHAT IS NODE.JS?

// Node.js is a JavaScript runtime environment.
// Runtime means an environment that executes JavaScript.

// Normally, JavaScript runs inside a web browser.
// Node.js allows JavaScript to run outside the browser.

// Node.js is NOT a programming language.
// Node.js is NOT a framework.
// Node.js is NOT a database.

// It is an environment to execute JavaScript.
// It uses Google's V8 JavaScript engine.

// 2. WHY DO WE NEED NODE.JS?

// JavaScript inside the browser mainly handles frontend tasks.

// Examples:
// - Button clicks
// - Form validation
// - DOM manipulation
// - Updating UI
// - API requests

// But a complete application also needs a backend.

// Examples:
// - User registration
// - Login authentication
// - Database operations
// - Saving user information
// - Sending emails
// - Processing payments

// Node.js allows us to write this backend using JavaScript.
// Without Node.js, we would need another technology (such as Python, Java or PHP) for our backend.

// 3. WHY OUTSIDE THE BROWSER?

// A browser is designed mainly to display websites and run frontend JavaScript.

// Browsers have restrictions for security reasons.

// For example, browser JavaScript cannot freely access your computer's files or create an HTTP server.

// Node.js runs directly on the operating system.

// Therefore, Node.js can:
// - Create web servers.
// - Read and write files.
// - Connect to databases.
// - Access environment variables.
// - Handle backend requests.
// - Run scripts and background tasks.

// IMPORTANT:
// Node.js does not replace the browser. Both have different responsibilities.

// 4. BROWSER JAVASCRIPT VS NODE.JS

// BROWSER:
// document.querySelector(".title");
// window.alert("Hello");

// These APIs are provided by the browser.

// NODE.JS:
console.log("Hello from Node.js");

// Node.js provides APIs such as:
// - fs       : File system operations.
// - http     : Create HTTP servers.
// - path     : Work with file paths.
// - process  : Access process information.

// document and window are not normally available in a Node.js backend environment.

// 5. HOW NODE.JS WORKS IN MERN STACK

// MERN = MongoDB + Express + React + Node.js

// REACT:
// Displays the frontend to the user.

// NODE.JS:
// Runs the backend JavaScript.

// EXPRESS:
// Makes building backend APIs easier.

// MONGODB:
// Stores application data.

// Example: User submits a registration form.

// STEP 1: User enters details in React.

// STEP 2: React sends an API request to Express.

// STEP 3: Express runs on Node.js.

// STEP 4: Node.js backend validates the information.

// STEP 5: Backend communicates with MongoDB.

// STEP 6: MongoDB saves the information.

// STEP 7: Backend sends a response.

// STEP 8: React displays the result.

// FLOW:
// React → Express/Node.js → MongoDB
// React ← Express/Node.js ← MongoDB

// 6. HOW TO INSTALL NODE.JS (WINDOWS)

// STEP 1:
// Visit https://nodejs.org/

// STEP 2:
// Download the LTS version.

// STEP 3:
// Open the downloaded Windows installer (.msi).

// STEP 4:
// Follow the installation instructions.

// STEP 5:
// Restart VS Code or open a new terminal.

// STEP 6:
// Open PowerShell or VS Code terminal.

// Check Node.js installation:

// node -v

// Check npm installation:

// npm -v

// If both commands show version numbers, Node.js and npm are installed successfully.

// 7. WHAT IS NPM?

// NPM = Node Package Manager.
// It comes with Node.js.
// NPM helps us install and manage packages.
// Packages are ready-made tools written by developers.

// Examples:

// express  : Backend framework.
// mongoose : MongoDB connection and data modelling.
// cors     : Controls cross-origin browser requests.
// dotenv   : Loads environment variables.
// bcrypt   : Password hashing.

// Example:

// npm install express

// This installs Express into your project.

// 8. HOW TO RUN YOUR FIRST NODE.JS FILE

// STEP 1: Create a folder named node-practice.

// STEP 2: Open that folder in VS Code.

// STEP 3: Create a file named app.js.

// STEP 4: Write the following code:

console.log("My first Node.js application");

// STEP 5: Open the terminal.

// STEP 6: Run:

// node app.js

// OUTPUT:
// My first Node.js application

// IMPORTANT:
// The JavaScript file runs directly through Node.js.
// You do not need to open a browser.

// 9. CREATE YOUR FIRST NODE.JS BACKEND

// STEP 1: Create a folder named backend.

// STEP 2: Open the terminal inside that folder.

// STEP 3: Initialize your project:

// npm init -y

// This creates package.json.

// package.json stores project information and lists project dependencies.

// STEP 4: Install Express and CORS:

// npm install express cors

// STEP 5: Create a file named server.js.

// STEP 6: Write the following code:

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Create a GET API endpoint.
app.get("/api/message", (req, res) => {
    res.json({
        message: "Hello from Node.js backend!"
    });
});

// Start the backend server.
app.listen(5000, () => {
    console.log("Server running on port 5000");
});

// STEP 7: Run your backend:

// node server.js

// OUTPUT:
// Server running on port 5000

// STEP 8: Open this URL in your browser:

// http://localhost:5000/api/message

// You will receive a JSON response.

// 10. HOW REACT CONNECTS WITH NODE.JS

// Your React application can request data from your Node.js backend using fetch or Axios.

// Example using fetch:

fetch("http://localhost:5000/api/message")
    .then(res => res.json())
    .then(data => console.log(data));

// React sends a request to the backend.
// Node.js backend processes the request.
// Backend sends JSON data.
// React receives and uses that data.

// 11. IMPORTANT NODE.JS CONCEPTS

// 1. Runtime:
//    Environment that executes JavaScript.

// 2. NPM:
//    Package manager used to install dependencies.

// 3. Express:
//    Framework used to build backend applications.

// 4. API:
//    Communication point between frontend and backend.

// 5. Server:
//    A program that receives and responds to requests.

// 6. Request:
//    Information sent from the client to the server.

// 7. Response:
//    Information returned from the server to the client.

// 8. Middleware:
//    Function that executes during the request-response cycle.

// 9. Environment Variables:
//    Store configuration and sensitive information.

// 10. PORT:
//     Number through which a server accepts connections.

// 12. REMEMBER THESE POINTS

// JavaScript is the programming language.

// Node.js executes JavaScript outside the browser.

// Express helps us build backend APIs.

// React handles the frontend.

// MongoDB stores application data.

// NPM installs and manages packages.

// Node.js connects the frontend and database through backend application logic.

// Node.js is an essential part of MERN development.
