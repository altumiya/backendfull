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

// 6. INSERT DATA INTO MONGODB

// insertOne() = Insert one document.

// app.get("/add-user", async (req, res) => {
//    await usersCollection.insertOne({
//       name: "Altaf",
//       email: "altaf@gmail.com",
//       age: 30
//    });
//
//    res.send("User saved successfully");
// });

// MongoDB automatically creates an _id for every document.

// Example document:
// {
//    _id: ObjectId("..."),
//    name: "Altaf",
//    email: "altaf@gmail.com",
//    age: 30
// }


// 7. INSERT MULTIPLE DOCUMENTS

// insertMany() = Insert multiple documents.

// await usersCollection.insertMany([
//    { name: "Ali", age: 25 },
//    { name: "Ahmed", age: 28 },
//    { name: "Sara", age: 24 }
// ]);


// 8. FETCH DATA FROM MONGODB

// find() = Get multiple documents.

// const users = await usersCollection.find().toArray();

// find() returns a cursor.
// toArray() converts cursor results into an array.

// findOne() = Get only one matching document.

// const user = await usersCollection.findOne({
//    name: "Altaf"
// });

// Find using email:
// const user = await usersCollection.findOne({
//    email: "altaf@gmail.com"
// });

// Find users older than 25:
// const users = await usersCollection.find({
//    age: { $gt: 25 }
// }).toArray();

// Common MongoDB query operators:
// $gt  = Greater than
// $lt  = Less than
// $gte = Greater than or equal
// $lte = Less than or equal
// $ne  = Not equal
// $in  = Matches any value in an array
// $and = Both conditions must match
// $or  = Either condition can match


// 9. DISPLAY MONGODB DATA ON EJS UI

// Route: Get users from database and send them to EJS.

// app.get("/users", async (req, res) => {
//    try {
//       const users = await usersCollection.find().toArray();
//
//       // Send database data to EJS template
//       res.render("users", { users: users });
//
//    } catch (error) {
//       res.status(500).send("Unable to fetch users");
//    }
// });

// Create file: views/users.ejs

// EJS TEMPLATE:
//
// <!DOCTYPE html>
// <html>
// <head>
//    <title>Users</title>
// </head>
// <body>
//
//    <h1>All Users</h1>
//
//    <% users.forEach((user) => { %>
//
//       <div>
//          <h3><%= user.name %></h3>
//          <p><%= user.email %></p>
//          <p><%= user.age %></p>
//
//          <a href="/edit/<%= user._id %>">Edit</a>
//
//          <form action="/delete/<%= user._id %>" method="POST">
//             <button type="submit">Delete</button>
//          </form>
//       </div>
//
//    <% }) %>
//
// </body>
// </html>

// IMPORTANT EJS TAGS:
// <%= value %> = Display escaped value.
// <% code %>   = Execute JavaScript (loops/conditions).
// <%- value %> = Display unescaped HTML (use carefully).
// <%- include("header") %> = Include another EJS file.

// res.render() = Render an EJS template.
// res.send()   = Send text or HTML response.
// res.json()   = Send JSON response.


// 10. CREATE ADD USER FORM

// Route to display form:

// app.get("/add", (req, res) => {
//    res.render("add");
// });

// Create views/add.ejs

// <!DOCTYPE html>
// <html>
// <body>
//
//    <h2>Add User</h2>
//
//    <form action="/add-user" method="POST">
//
//       <input type="text" name="name" placeholder="Name">
//
//       <input type="email" name="email" placeholder="Email">
//
//       <input type="number" name="age" placeholder="Age">
//
//       <button type="submit">Save User</button>
//
//    </form>
//
// </body>
// </html>

// 11. SAVE FORM DATA INTO MONGODB

// POST request handles submitted form data.

// app.post("/add-user", async (req, res) => {
//    try {
//       const { name, email, age } = req.body;
//
//       // Basic validation
//       if (!name || !email || !age) {
//          return res.status(400).send("All fields are required");
//       }
//
//       // Convert age from string to number
//       const userAge = Number(age);
//
//       if (!Number.isInteger(userAge) || userAge < 1) {
//          return res.status(400).send("Invalid age");
//       }
//
//       // Insert into MongoDB
//       await usersCollection.insertOne({
//          name: name.trim(),
//          email: email.trim().toLowerCase(),
//          age: userAge
//       });
//
//       res.redirect("/users");
//
//    } catch (error) {
//       res.status(500).send("Unable to save user");
//    }
// });

// req.body = Contains submitted form data.
// req.params = Contains URL parameters.
// req.query = Contains URL query parameters.
// res.redirect() = Redirect browser to another route.


// 12. WHAT IS OBJECTID?

// MongoDB automatically generates a unique _id for documents.

// Example:
// {
//    _id: ObjectId("65a123456789123456789abc"),
//    name: "Altaf"
// }

// ObjectId is MongoDB's unique document identifier.

// Import it:
// const { ObjectId } = require("mongodb");

// Find document by ObjectId:

// const user = await usersCollection.findOne({
//    _id: new ObjectId("65a123456789123456789abc")
// });

// IMPORTANT:
// URL parameters arrive as strings.
// MongoDB _id is stored as ObjectId.
// Therefore, convert the string into ObjectId.

// Validate before converting:

// const id = req.params.id;

// if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//    return res.status(400).send("Invalid ID");
// }

// const objectId = new ObjectId(id);


// 13. WHAT ARE DYNAMIC ROUTES AND PARAMS?

// Dynamic route:
// /users/123
// /users/456

// Express route:

// app.get("/users/:id", async (req, res) => {
//    const id = req.params.id;
//
//    const user = await usersCollection.findOne({
//       _id: new ObjectId(id)
//    });
//
//    res.json(user);
// });

// :id = Dynamic route parameter.
// req.params.id = Gets the ID from URL.

// Example:
// /users/123
// req.params.id = "123"


// 14. UPDATE DATA USING UPDATEONE()

// updateOne() = Update the first matching document.

// Syntax:

// collection.updateOne(
//    { condition },
//    { $set: { field: value } }
// );

// Example:

// await usersCollection.updateOne(
//    { name: "Altaf" },
//    { $set: { age: 31 } }
// );

// $set = Add or change field values.
// $unset = Remove a field.
// $inc = Increase or decrease a number.

// Increase age by 1:

// await usersCollection.updateOne(
//    { name: "Altaf" },
//    { $inc: { age: 1 } }
// );

// Remove a field:

// await usersCollection.updateOne(
//    { name: "Altaf" },
//    { $unset: { age: "" } }
// );


// 15. DISPLAY EDIT FORM WITH EXISTING DATA

// app.get("/edit/:id", async (req, res) => {
//    try {
//       const id = req.params.id;
//
//       if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//          return res.status(400).send("Invalid ID");
//       }
//
//       const user = await usersCollection.findOne({
//          _id: new ObjectId(id)
//       });
//
//       if (!user) {
//          return res.status(404).send("User not found");
//       }
//
//       // Send existing user data to EJS
//       res.render("edit", { user });
//
//    } catch (error) {
//       res.status(500).send("Unable to load user");
//    }
// });

// views/edit.ejs

// <h2>Edit User</h2>
//
// <form action="/update/<%= user._id %>" method="POST">
//
//    <input
//       type="text"
//       name="name"
//       value="<%= user.name %>"
//    >
//
//    <input
//       type="email"
//       name="email"
//       value="<%= user.email %>"
//    >
//
//    <input
//       type="number"
//       name="age"
//       value="<%= user.age %>"
//    >
//
//    <button type="submit">Update</button>
//
// </form>

// 16. UPDATE FORM DATA

// app.post("/update/:id", async (req, res) => {
//    try {
//       const id = req.params.id;
//
//       if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//          return res.status(400).send("Invalid ID");
//       }
//
//       const { name, email, age } = req.body;
//
//       if (!name || !email || !age) {
//          return res.status(400).send("All fields required");
//       }
//
//       const userAge = Number(age);
//
//       if (!Number.isInteger(userAge) || userAge < 1) {
//          return res.status(400).send("Invalid age");
//       }
//
//       const result = await usersCollection.updateOne(
//          { _id: new ObjectId(id) },
//          {
//             $set: {
//                name: name.trim(),
//                email: email.trim().toLowerCase(),
//                age: userAge
//             }
//          }
//       );
//
//       if (result.matchedCount === 0) {
//          return res.status(404).send("User not found");
//       }
//
//       res.redirect("/users");
//
//    } catch (error) {
//       res.status(500).send("Update failed");
//    }
// });


// 17. DELETE DATA USING DELETEONE()

// deleteOne() = Delete the first matching document.

// await usersCollection.deleteOne({
//    name: "Altaf"
// });

// Delete using ObjectId:

// app.post("/delete/:id", async (req, res) => {
//    try {
//       const id = req.params.id;
//
//       if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//          return res.status(400).send("Invalid ID");
//       }
//
//       const result = await usersCollection.deleteOne({
//          _id: new ObjectId(id)
//       });
//
//       if (result.deletedCount === 0) {
//          return res.status(404).send("User not found");
//       }
//
//       res.redirect("/users");
//
//    } catch (error) {
//       res.status(500).send("Delete failed");
//    }
// });

// IMPORTANT:
// HTML forms support GET and POST by default.
// For actual PUT/PATCH/DELETE requests, use fetch() or an HTTP method override package.


// 18. IMPORTANT MONGODB METHODS

// INSERT:
// insertOne()   = Insert one document.
// insertMany()  = Insert multiple documents.

// READ:
// find()        = Find multiple documents.
// findOne()     = Find one document.
// countDocuments() = Count matching documents.
// distinct()    = Get unique values of a field.

// UPDATE:
// updateOne()   = Update one matching document.
// updateMany()  = Update multiple matching documents.
// replaceOne()  = Replace an entire document.

// DELETE:
// deleteOne()   = Delete one matching document.
// deleteMany()  = Delete multiple matching documents.

// OTHER:
// find().sort()  = Sort documents.
// find().limit() = Limit results.
// aggregate()    = Perform advanced data operations.


// 19. SEARCH DATA FROM DATABASE

// Example URL:
// /search?name=Altaf

// app.get("/search", async (req, res) => {
//    const name = req.query.name;
//
//    const users = await usersCollection.find({
//       name: { $regex: name || "", $options: "i" }
//    }).toArray();
//
//    res.render("users", { users });
// });

// req.query.name = Gets name from URL query string.
// $regex = Search using a pattern.
// $options: "i" = Case-insensitive search.

// Example:
// /search?name=alt
// Can find Altaf, Altamash, etc.


// 20. SORTING AND PAGINATION

// Sort ascending:
// const users = await usersCollection.find()
//    .sort({ age: 1 })
//    .toArray();

// Sort descending:
// const users = await usersCollection.find()
//    .sort({ age: -1 })
//    .toArray();

// Limit results:
// const users = await usersCollection.find()
//    .limit(5)
//    .toArray();

// Skip results:
// const users = await usersCollection.find()
//    .skip(5)
//    .limit(5)
//    .toArray();

// Pagination formula:
// const page = 1;
// const limit = 5;
// const skip = (page - 1) * limit;

// const users = await usersCollection.find()
//    .skip(skip)
//    .limit(limit)
//    .toArray();

// page = Current page.
// limit = Number of documents per page.
// skip = Number of documents to skip.
