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
