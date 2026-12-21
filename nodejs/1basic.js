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

// 1. WHAT IS JAVASCRIPT?

// JavaScript is a programming language.
// It is used to make applications interactive and dynamic.

// JavaScript can run in two environments:
// 1. Browser (Client-side)
// 2. Node.js (Server-side)

// The language is the same, but the environment is different.

// 2. WHAT IS CLIENT-SIDE SCRIPTING?

// Client means the user's device (browser).
// Client-side scripting means executing JavaScript inside the user's browser.

// Example: A user opens a website.

// JavaScript handles:
// - Button clicks.
// - Form validation.
// - Showing and hiding elements.
// - Updating the UI.
// - Displaying data.
// - Sending API requests.

// Example:
// React runs JavaScript in the browser.

// IMPORTANT:
// Client-side code is visible to users through browser tools.

// 3. WHAT IS SERVER-SIDE SCRIPTING?

// Server-side scripting means executing code on a server.
// A server is a computer or program that receives requests and sends responses to clients.

// Server-side code handles:
// - User registration.
// - Login authentication.
// - Password verification.
// - Database operations.
// - Business logic.
// - Payment processing.
// - Sending emails.
// - Data validation.

// Users generally cannot directly see server-side code.

// Example:
// Node.js executes JavaScript on the server.

// 4. CLIENT-SIDE VS SERVER-SIDE

// CLIENT-SIDE:
// Runs inside the browser.
// Handles UI and user interactions.
// Uses browser APIs like document and window.
// Example: React.

// SERVER-SIDE:
// Runs outside the browser.
// Handles backend logic and database operations.
// Uses Node.js APIs like fs, http and process.
// Example: Node.js + Express.

// Both sides communicate through HTTP requests and responses.

// 5. WHAT EXACTLY IS NODE.JS?

// Node.js is a JavaScript runtime environment.
// Runtime means an environment that executes JavaScript.
// Normally, browsers execute JavaScript using their built-in JavaScript engines.

// Node.js uses Google's V8 JavaScript engine.

// V8 executes JavaScript code.

// Node.js also provides additional features and APIs to interact with the operating system and network.

// Node.js allows JavaScript to run outside the browser.

// IMPORTANT:
// Node.js is not a programming language.
// Node.js is not a framework.
// Node.js is not a database.

// 6. WHY DO WE NEED NODE.JS?

// JavaScript in the browser mainly handles frontend tasks. But a complete application also needs a backend.

// We need a backend to:
// - Process user requests.
// - Validate user information.
// - Authenticate users.
// - Communicate with databases.
// - Apply business logic.
// - Protect sensitive operations.

// Node.js allows us to perform these backend tasks using JavaScript instead of learning another language.

// 7. WHAT EXACTLY DO WE DO WITH NODE.JS?

// 1. Create a backend server.
// 2. Receive requests from the frontend.
// 3. Process incoming data.
// 4. Validate user input.
// 5. Execute application logic.
// 6. Communicate with MongoDB.
// 7. Send responses to the frontend.
// 8. Handle errors.
// 9. Manage authentication.
// 10. Perform file operations.

// In simple words: Node.js runs the JavaScript code that powers our backend.

// 8. WHY DO WE NEED AN API?

// API = Application Programming Interface.

// An API allows two software applications to communicate with each other.

// Example:
// React frontend needs user information.
// But user information is stored in MongoDB.
// React should not directly access the database.
// So React sends a request to the backend API.
// Backend processes the request and communicates with MongoDB.
// Backend sends the required data back to React.
// API acts as a communication interface.

// 9. HOW DOES AN API WORK?

// Example: User wants to view their profile.

// STEP 1:
// React sends a GET request.

// STEP 2:
// Request reaches the backend API.

// Example:
// GET /api/user/profile

// STEP 3:
// Express receives the request.

// STEP 4:
// Node.js executes the backend logic.

// STEP 5:
// Backend fetches user information from MongoDB.

// STEP 6:
// Backend sends a JSON response.

// STEP 7:
// React receives the response and displays the profile.

// IMPORTANT:
// An API is not Node.js itself. An API is an interface that allows communication.

// 10. WHAT IS NODE.JS'S ROLE IN MERN?

// MERN = MongoDB + Express + React + Node.js

// MONGODB:
// Stores application data.

// EXPRESS:
// Framework used to create backend APIs and routes.

// REACT:
// Builds the frontend user interface.

// NODE.JS:
// Runtime that executes the backend JavaScript.

// 11. COMPLETE MERN WORKFLOW

// Imagine a user registering on your website.

// STEP 1:
// User enters name, email and password in React.

// STEP 2:
// React sends data to the backend using Axios or fetch.

// STEP 3:
// Express receives the API request.

// STEP 4:
// Node.js executes the backend JavaScript.

// STEP 5:
// Backend validates the submitted information.

// STEP 6:
// Backend hashes the password using bcrypt.

// STEP 7:
// Backend saves the user information in MongoDB.

// STEP 8:
// Backend sends a response in JSON format.

// STEP 9:
// React receives the response.

// STEP 10:
// React displays successful registration.

// COMPLETE FLOW:

// User → React → API → Express/Node.js → MongoDB

// User ← React ← API ← Express/Node.js ← MongoDB

// 12. IMPORTANT POINTS TO REMEMBER

// JavaScript = Programming language.

// Browser = Executes client-side JavaScript.

// Node.js = Executes JavaScript outside the browser.

// V8 = JavaScript engine used by Node.js.

// Client-side = Handles frontend interactions.

// Server-side = Handles backend operations.

// API = Communication interface between applications.

// HTTP = Protocol used for client-server communication.

// Express = Framework for building Node.js backends.

// MongoDB = Database for storing information.

// JSON = Common data format used in API communication.

// NPM = Package manager for installing dependencies.

// 13. INTERVIEW-READY EXPLANATION

// Node.js is a JavaScript runtime environment built on Google's V8 engine.

// It allows us to execute JavaScript outside the browser, mainly for building backend applications.

// We use Node.js to create servers, process requests, implement business logic, handle authentication and communicate with databases.

// In the MERN stack, React handles the frontend, Express and Node.js handle the backend,
// and MongoDB stores the application data.

// APIs allow the frontend and backend to communicate through requests and responses.

// FINAL UNDERSTANDING

// REACT:
// What does the user see and interact with?

// NODE.JS + EXPRESS:
// What happens behind the scenes?

// API:
// How does the frontend communicate with the backend?

// MONGODB:
// Where is the application data stored?

// Together, these technologies help us build complete full-stack web applications.

// 10. IMPORT AND EXPORT (MODULES)

// Modules allow us to divide code into multiple files.
// COMMONJS MODULES:

// helpers.js

// function greetUser() {
//     return "Welcome!";
// }

// module.exports = greetUser;

// app.js

// const greetUser = require("./helpers");

// console.log(greetUser());

// require() imports a CommonJS module.
// module.exports exports code from a file.

// ES MODULES:

// helpers.js

// export function greetUser() {
//     return "Welcome!";
// }

// app.js

// import { greetUser } from "./helpers.js";

// console.log(greetUser());

// Use "type": "module" in package.json to enable ES modules in Node.js.
