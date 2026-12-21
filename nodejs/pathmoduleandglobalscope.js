// 1. WHAT IS THE PATH MODULE?

// Path is a built-in Node.js module. It helps us work with file and folder paths.
// No npm installation required.

const path = require("path");

// 2. IMPORTANT PATH METHODS

// 1. path.join()
// Combines multiple path segments.

const fullPath = path.join(__dirname, "data", "users.json");
console.log(fullPath);

// 2. path.resolve()
// Creates an absolute path.

console.log(path.resolve("data/users.json"));

// 3. path.basename()
// Returns the file name.

console.log(path.basename("/home/data/users.json"));
// Output: users.json

// 4. path.dirname()
// Returns the directory path.

console.log(path.dirname("/home/data/users.json"));
// Output: /home/data

// 5. path.extname()
// Returns the file extension.

console.log(path.extname("users.json"));
// Output: .json

// 6. path.parse()
// Returns file path information as an object.

console.log(path.parse("/home/data/users.json"));

// 7. path.isAbsolute()
// Checks whether a path is absolute.

console.log(path.isAbsolute("/home/data"));
// Output: true

// IMPORTANT:
// path.join() = Combines paths.
// path.resolve() = Creates an absolute path.
// path.basename() = Gets file name.
// path.dirname() = Gets directory.
// path.extname() = Gets extension.
// path.parse() = Breaks path into parts.
// path.isAbsolute() = Checks absolute path.

// 3. WHAT ARE GLOBAL OBJECTS?

// Global objects are available throughout Node.js without importing them.

// IMPORTANT NODE.JS GLOBALS:

// 1. global
// 2. globalThis
// 3. console
// 4. process
// 5. Buffer
// 6. setTimeout()
// 7. setInterval()

// 4. global AND globalThis

// global = Node.js global object.

// globalThis = Standard way to access global scope.

global.appName = "My Node Application";

console.log(global.appName);

// Both refer to the same global object in Node.js.

console.log(global === globalThis);

// Avoid creating unnecessary global variables.

// 5. CONSOLE OBJECT

// Used to display messages and debug applications.

console.log("Normal message");
console.error("Error message");
console.warn("Warning message");
console.table([{ name: "Altaf", age: 30 }]);

// 6. PROCESS OBJECT

// Provides information about the running application.

// Common properties and methods:

console.log(process.version);  // Node.js version.
console.log(process.platform); // Operating system.
console.log(process.cwd());    // Current working directory.
console.log(process.argv);     // Command-line arguments.
console.log(process.env);      // Environment variables.

// process.exit() = Stops the application.
// Use carefully.