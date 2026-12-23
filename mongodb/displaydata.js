// 1. WHAT WE ARE BUILDING

// Frontend: EJS templates (HTML UI)
// Backend: Node.js + Express.js
// Database: MongoDB
// Package: mongodb (Native Driver)

// Flow:
// Browser → Request → Express Route → MongoDB
// MongoDB → Data → Express → EJS Template → Browser

// IMPORTANT:
// MongoDB Native Driver does NOT have Mongoose methods.
// No .save(), .populate(), or Mongoose schemas.
// We use insertOne(), find(), updateOne(), deleteOne(), etc.


// 2. PROJECT STRUCTURE

// project/
//   server.js
//   views/
//      users.ejs
//      edit.ejs
//      add.ejs
//   public/
//      style.css


// 3. INSTALL PACKAGES

// npm init -y
// npm install express mongodb ejs

// Optional for automatic server restart:
// npm install -D nodemon

// package.json:
// "scripts": {
//    "start": "node server.js",
//    "dev": "nodemon server.js"
// }


// 4. CONNECT NODE.JS WITH MONGODB

// server.js

// const express = require("express");
// const { MongoClient, ObjectId } = require("mongodb");
// const path = require("path");

// const app = express();

 // MongoDB connection URL
// const url = "mongodb://127.0.0.1:27017";

 // Create MongoDB client
// const client = new MongoClient(url);

 // Select database and collection
// let db;
// let usersCollection;

 // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

 // Set EJS as template engine
// app.set("view engine", "ejs");

 // Set views folder
// app.set("views", path.join(__dirname, "views"));

// Serve CSS, images and JS from public folder app.use(express.static("public"));


// 5. START SERVER AFTER DATABASE CONNECTION

// async function connectDB() {
//    try {
//       await client.connect();
//
//       console.log("MongoDB connected");
//
//        Select database
//       db = client.db("myDatabase");
//
//        Select collection
//       usersCollection = db.collection("users");
//
//        Start server only after successful connection
//       app.listen(8000, () => {
//          console.log("Server running on port 8000");
//       });
//
//    } catch (error) {
//       console.log("Database connection error:", error);
//       process.exit(1);
//    }
// }
//
// connectDB();

// Database: myDatabase
// Collection: users