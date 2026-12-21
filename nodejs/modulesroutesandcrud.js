// NODE.JS - COMPLETE USER MANAGEMENT APPLICATION

// 1. IMPORT CORE MODULES

const http = require("http");
const fs = require("fs/promises");
const path = require("path");
const readline = require("readline/promises");
const { stdin, stdout } = require("process");
const { randomUUID } = require("crypto");

// http     = Creates HTTP server.
// fs       = Reads and writes files.
// path     = Handles file paths.
// readline = Takes terminal input.
// crypto   = Generates unique IDs.

// 2. FILE CONFIGURATION

// __dirname = Current directory of this JavaScript file.

// Store user information in users.json.

const filePath = path.join(__dirname, "users.json");

// Create users.json automatically if it doesn't exist.

async function initializeFile() {

    try {
        await fs.access(filePath);
    } catch {
        await fs.writeFile(filePath, "[]");
    }
}

// 3. FILE HANDLING FUNCTIONS

// READ USERS:
// Reads data from users.json.

async function readUsers() {

    const data = await fs.readFile(filePath, "utf8");

    // Convert JSON string into JavaScript array.

    return JSON.parse(data);
}

// WRITE USERS:
// Saves updated data into users.json.

async function writeUsers(users) {

    // Convert JavaScript array into JSON string.

    const data = JSON.stringify(users, null, 2);

    await fs.writeFile(filePath, data);
}

// IMPORTANT:
// readFile()  = Reads file.
// writeFile() = Creates or overwrites file.
// JSON.parse() = JSON to JavaScript.
// JSON.stringify() = JavaScript to JSON.

// 4. CRUD OPERATIONS (APPLICATION LOGIC)

// CREATE USER:

async function createUser(data) {

    const users = await readUsers();

    const { name, email } = data;

    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim()) {
        throw new Error("Valid name and email are required");
    }

    const user = {
        id: randomUUID(),
        name: name.trim(),
        email: email.trim()
    };

    users.push(user);

    await writeUsers(users);

    return user;
}

// READ ALL USERS:

async function getUsers() {

    return await readUsers();
}

// READ SINGLE USER:

async function getUserById(id) {

    const users = await readUsers();

    return users.find(user => user.id === id) || null;
}

// UPDATE USER:

async function updateUser(id, data) {

    const users = await readUsers();

    const user = users.find(user => user.id === id);

    if (!user) {
        return null;
    }

    if (data.name !== undefined) {
        if (typeof data.name !== "string" || !data.name.trim()) {
            throw new Error("Invalid name");
        }
        user.name = data.name.trim();
    }

    if (data.email !== undefined) {
        if (typeof data.email !== "string" || !data.email.trim()) {
            throw new Error("Invalid email");
        }
        user.email = data.email.trim();
    }

    await writeUsers(users);

    return user;
}

// DELETE USER:

async function deleteUser(id) {

    const users = await readUsers();

    const updatedUsers = users.filter(user => user.id !== id);

    // Check whether user existed.

    if (users.length === updatedUsers.length) {
        return false;
    }

    await writeUsers(updatedUsers);

    return true;
}

// 5. REQUEST BODY HANDLING

// Native Node.js does not provide req.body automatically.
// We manually collect incoming request chunks.

async function getRequestBody(req) {

    const chunks = [];
    let totalBytes = 0;

    for await (const chunk of req) {

        totalBytes += chunk.length;

        // Limit incoming data to 1 MB.

        if (totalBytes > 1000000) {
            throw Object.assign(
                new Error("Request too large"),
                { statusCode: 413 }
            );
        }

        chunks.push(chunk);
    }

    // Combine chunks using Buffer.

    const buffer = Buffer.concat(chunks);

    // Convert Buffer into readable string.

    const body = buffer.toString("utf8");

    try {
        return JSON.parse(body || "{}");
    } catch {
        throw Object.assign(
            new Error("Invalid JSON"),
            { statusCode: 400 }
        );
    }
}

// 6. RESPONSE FUNCTION

// Reusable function to send JSON responses.

function sendResponse(res, statusCode, data) {

    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

// 7. ROUTES AND SERVER

// Routes decide which operation should execute.

// Create HTTP server.

const server = http.createServer(async (req, res) => {

    try {

        const url = new URL(req.url, "http://localhost");

        const pathname = url.pathname;

        // GET ALL USERS

        // URL: GET /users

        if (pathname === "/users" && req.method === "GET") {

            const users = await getUsers();

            return sendResponse(res, 200, users);
        }

        // CREATE USER

        // URL: POST /users

        if (pathname === "/users" && req.method === "POST") {

            const data = await getRequestBody(req);

            const user = await createUser(data);

            return sendResponse(res, 201, {
                message: "User created successfully",
                user
            });
        }

        // SINGLE USER ROUTES

        // Example: /users/USER_ID

        const match = pathname.match(/^\/users\/([^/]+)$/);

        if (match) {

            const id = decodeURIComponent(match[1]);

            // GET SINGLE USER

            if (req.method === "GET") {

                const user = await getUserById(id);

                if (!user) {
                    return sendResponse(res, 404, {
                        message: "User not found"
                    });
                }

                return sendResponse(res, 200, user);
            }

            // UPDATE USER

            if (req.method === "PATCH") {

                const data = await getRequestBody(req);

                const user = await updateUser(id, data);

                if (!user) {
                    return sendResponse(res, 404, {
                        message: "User not found"
                    });
                }

                return sendResponse(res, 200, {
                    message: "User updated successfully",
                    user
                });
            }

            // DELETE USER

            if (req.method === "DELETE") {

                const deleted = await deleteUser(id);

                if (!deleted) {
                    return sendResponse(res, 404, {
                        message: "User not found"
                    });
                }

                return sendResponse(res, 200, {
                    message: "User deleted successfully"
                });
            }
        }

        // UNKNOWN ROUTE

        return sendResponse(res, 404, {
            message: "Route not found"
        });

    } catch (error) {

        console.log("Error:", error.message);

        const status = error.statusCode ||
            (error instanceof SyntaxError ? 400 : 500);

        if (!res.headersSent) {
            sendResponse(res, status, {
                message: error.message || "Internal server error"
            });
        }
    }

});

// 8. TERMINAL INPUT USING READLINE

// We can perform the same CRUD operations
// without Thunder Client.

// Create terminal input interface.

async function runCLI() {

    const rl = readline.createInterface({
        input: stdin,
        output: stdout
    });

    try {

        while (true) {

            console.log("\n===== USER MANAGEMENT =====");
            console.log("1. Create User");
            console.log("2. View All Users");
            console.log("3. Update User");
            console.log("4. Delete User");
            console.log("5. Exit");

            const choice = await rl.question("Enter choice: ");

            try {

                // CREATE USER

                if (choice === "1") {

                    const name = await rl.question("Enter name: ");
                    const email = await rl.question("Enter email: ");

                    const user = await createUser({ name, email });

                    console.log("Created:", user);
                }

                // READ USERS

                else if (choice === "2") {

                    const users = await getUsers();

                    console.log(users);
                }

                // UPDATE USER

                else if (choice === "3") {

                    const id = await rl.question("Enter user ID: ");

                    const name = await rl.question("Enter new name: ");

                    const user = await updateUser(id, { name });

                    console.log(user || "User not found");
                }

                // DELETE USER

                else if (choice === "4") {

                    const id = await rl.question("Enter user ID: ");

                    const deleted = await deleteUser(id);

                    console.log(deleted ? "Deleted successfully" : "User not found");
                }

                // EXIT

                else if (choice === "5") {

                    console.log("Application closed");

                    break;
                }

                else {

                    console.log("Invalid choice");
                }

            } catch (error) {

                console.log("Error:", error.message);
            }
        }

    } finally {

        rl.close();
    }
}

// 9. APPLICATION ENTRY POINT

// process.argv[2] decides which mode to run.

// server mode = Start HTTP server.
// cli mode = Start terminal application.

async function main() {

    await initializeFile();

    const mode = process.argv[2] || "server";

    if (mode === "cli") {

        await runCLI();

    } else {

        server.listen(5000, () => {
            console.log("Server running at http://localhost:5000");
        });
    }
}

main().catch(console.error);

// 10. HOW TO RUN

// STEP 1: Create a folder named node-project.

// STEP 2: Create app.js and paste this entire code.

// STEP 3: Open terminal.

// No external packages or Express installation required.

// START HTTP SERVER:
// node app.js server

// START TERMINAL CRUD:
// node app.js cli

// 11. TEST USING THUNDER CLIENT

// CREATE USER:
// Method: POST
// URL: http://localhost:5000/users
//
// Body → JSON:
// {
//     "name": "Altaf",
//     "email": "altaf@gmail.com"
// }
//
// Expected: 201 Created.

// READ ALL USERS:
// Method: GET
// URL: http://localhost:5000/users
//
// Expected: 200 OK.

// READ SINGLE USER:
// Method: GET
// URL: http://localhost:5000/users/USER_ID
//
// Replace USER_ID with the ID returned during creation.

// UPDATE USER:
// Method: PATCH
// URL: http://localhost:5000/users/USER_ID
//
// Body → JSON:
// {
//     "name": "Altaf Hussain"
// }
//
// Expected: 200 OK.

// DELETE USER:
// Method: DELETE
// URL: http://localhost:5000/users/USER_ID
//
// Expected: 200 OK.

// 12. IMPORTANT CONCEPTS

// MODULES:
// require() = Import modules.
// module.exports = Export functions.
// __dirname = Current directory.

// FILE SYSTEM:
// readFile() = Read data.
// writeFile() = Create or overwrite data.
// JSON.parse() = JSON to JavaScript.
// JSON.stringify() = JavaScript to JSON.

// FUNCTIONS:
// createUser() = Add user.
// getUsers() = Get all users.
// getUserById() = Get one user.
// updateUser() = Modify user.
// deleteUser() = Remove user.

// ROUTES:
// GET = Read.
// POST = Create.
// PATCH = Update.
// DELETE = Delete.

// REQUEST:
// req.url = Requested URL.
// req.method = HTTP method.
// req.on("data") = Receives chunks.
// req.on("end") = Request body completed.

// RESPONSE:
// res.writeHead() = Sets status and headers.
// res.end() = Sends and ends response.

// TERMINAL:
// readline = Takes user input.
// process.argv = Reads command-line arguments.

// 13. COMPLETE APPLICATION FLOW

// THUNDER CLIENT:

// Client
//   ↓
// HTTP Server
//   ↓
// Routes
//   ↓
// Controller Functions
//   ↓
// File System Functions
//   ↓
// users.json
//   ↓
// JSON Response

// TERMINAL:

// CLI
//   ↓
// User Input
//   ↓
// Controller Functions
//   ↓
// File System Functions
//   ↓
// users.json
