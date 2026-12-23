// 1. WHAT IS MONGODB ATLAS?

// MongoDB Atlas = Cloud-based, fully managed MongoDB database.
// It allows us to store data online instead of only locally.

// Local MongoDB:
// Database runs on our own computer.

// MongoDB Atlas:
// Database runs on cloud servers.

// WHY USE ATLAS?
// 1. Access database from anywhere with permission.
// 2. No need to manage database server hardware.
// 3. Easy backend integration.
// 4. Automatic backups and monitoring (plan dependent).
// 5. Scaling and security features.
// 6. Useful for deploying MERN applications.

// 2. MONGODB VS MONGODB ATLAS

// MongoDB = Database technology.
// MongoDB Atlas = Cloud platform for hosting MongoDB.

// MongoDB Compass = GUI application to view/manage databases.
// MongoDB Shell (mongosh) = Command-line database interaction.

// 3. UNDERSTAND ATLAS TERMINOLOGY

// ORGANIZATION:
// Top-level workspace for managing projects.

// PROJECT:
// Groups database deployments and their configurations.

// CLUSTER / DEPLOYMENT:
// Cloud-hosted MongoDB database environment.

// DATABASE:
// Contains collections.

// COLLECTION:
// Contains multiple documents.

// DOCUMENT:
// Individual record stored in BSON format.

// Example structure:

// Organization
//    |
//    |-- Project
//          |
//          |-- Cluster
//                |
//                |-- Database: myDatabase
//                      |
//                      |-- Collection: users
//                      |-- Collection: products
//                            |
//                            |-- Documents

// 4. CREATE MONGODB ATLAS ACCOUNT

// Step 1: Visit MongoDB Atlas website.
// Step 2: Create a free account / sign in.
// Step 3: Create an Organization if required.
// Step 4: Create a Project.
// Step 5: Create a database deployment.
// Step 6: Select cloud provider and region.
// Step 7: Select an available free/shared tier if suitable.
// Step 8: Create deployment.


// 5. CREATE DATABASE USER

// Go to Database Access / Database Users.

// Create a database username.
// Create a strong password.
// Assign appropriate database permissions.

// Example:
// Username: myUser
// Password: strongPassword

// IMPORTANT:
// Atlas account login and database user are different.
// Database user is used by Node.js to connect to Atlas.

// Give application users only the permissions they need.
// Prefer readWrite access to the required database.

// 6. CONFIGURE NETWORK ACCESS

// Go to Network Access / IP Access List.

// Add your current IP address. Atlas allows connections from permitted IP addresses.

// During development: Add your current public IP.

// Production:
// Add the backend server's outbound IP address or configure appropriate private networking.

// IMPORTANT:
// 0.0.0.0/0 allows access attempts from all IP addresses.
// Avoid it in production unless absolutely necessary and protected by appropriate security controls.

// 7. GET CONNECTION STRING

// Go to:
// Database → Clusters / Deployments → Connect.

// Select:
// Drivers → Node.js.

// Copy the connection string.

// Example:

// mongodb+srv://myUser:<password>@cluster0.xxxxx.mongodb.net/myDatabase

// Replace:
// myUser = Database username.
// <password> = Database password.
// cluster0... = Your actual cluster address.
// myDatabase = Your database name.

// mongodb+srv:// = MongoDB DNS-based connection string.

// IMPORTANT:
// If password contains special characters like @, # or /,
// URL-encode those characters in the connection string.

// Never share your connection string publicly.

// 8. CONNECT ATLAS WITH NODE.JS

// Install packages:

// npm init -y
// npm install express mongoose dotenv
// npm install -D nodemon

// Project structure:

// project/
//    server.js
//    .env
//    config/
//       db.js
//    models/
//       userModel.js

// 9. CREATE .ENV FILE

// MONGO_URI=mongodb+srv://myUser:password@cluster0.xxxxx.mongodb.net/myDatabase
// PORT=8000

// .env stores sensitive configuration.
// Add .env to .gitignore.
// Never upload credentials to GitHub.

// 10. CONNECT USING MONGOOSE

// File: config/db.js

// const mongoose = require("mongoose");

// const connectDB = async () => {
//    try {
//       await mongoose.connect(process.env.MONGO_URI);
//
//       console.log("Atlas connected successfully");
//
//    } catch (error) {
//       console.error("Atlas connection failed:", error.message);
//       process.exit(1);
//    }
// };

// module.exports = connectDB;

// mongoose.connect() establishes database connection.

// 11. CONNECT DATABASE WITH EXPRESS SERVER

// File: server.js

// require("dotenv").config();

// const express = require("express");
// const connectDB = require("./config/db");

// const app = express();

// app.use(express.json());

// // Start server only after successful DB connection.
// const startServer = async () => {
//    try {
//       await connectDB();
//
//       app.listen(process.env.PORT || 8000, () => {
//          console.log("Server running");
//       });
//
//    } catch (error) {
//       console.error(error);
//       process.exit(1);
//    }
// };
//
// startServer();

// 12. CREATE MODEL AND COLLECTION

// File: models/userModel.js

// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//    name: {
//       type: String,
//       required: true
//    },
//
//    email: {
//       type: String,
//       required: true
//    },
//
//    age: Number
//
// }, { timestamps: true });
//
// const User = mongoose.model("User", userSchema);
//
// module.exports = User;

// Mongoose creates the collection when needed.
// Model name User generally maps to users collection.
// Database name comes from the connection string.

// 13. TEST ATLAS CONNECTION

// Add a test route in server.js:

// app.get("/test-db", async (req, res) => {
//    try {
//       const User = require("./models/userModel");
//
//       const users = await User.find();
//
//       res.json({
//          message: "Database working",
//          totalUsers: users.length,
//          data: users
//       });
//
//    } catch (error) {
//       res.status(500).json({
//          message: "Database error"
//       });
//    }
// });

// Run server:
// node server.js

// Open:
// http://localhost:8000/test-db

// If connected, you should receive JSON response.

// An empty array means the query succeeded
// but no users exist yet.

// 14. TEST INSERT DATA INTO ATLAS

// Add another route:

// app.post("/test-insert", async (req, res) => {
//    try {
//       const User = require("./models/userModel");
//
//       const user = await User.create({
//          name: "Altaf",
//          email: "altaf@example.com",
//          age: 30
//       });
//
//       res.status(201).json({
//          message: "Data saved in Atlas",
//          data: user
//       });
//
//    } catch (error) {
//       res.status(500).json({
//          message: error.message
//       });
//    }
// });

// Test using Postman:
// POST http://localhost:8000/test-insert

// Body → none required for this fixed test.

// 15. CHECK DATA IN ATLAS

// Open MongoDB Atlas.

// Go to:
// Database → Browse Collections / Data Explorer.

// Select:
// Cluster → myDatabase → users.

// You should see the inserted document.

// Example:
// {
//    _id: ObjectId("..."),
//    name: "Altaf",
//    email: "altaf@example.com",
//    age: 30
// }

// IMPORTANT:
// Database and collection may be created automatically when the first document is inserted.
