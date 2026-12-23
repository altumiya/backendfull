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

// 21. WHAT IS POPULATE IN MONGODB?

// IMPORTANT:
// populate() is a Mongoose method.
// Native MongoDB Driver does NOT have populate().

// In native MongoDB, we can fetch related documents manually.

// Example:
// users collection:
// {
//    _id: ObjectId("..."),
//    name: "Altaf",
//    cityId: ObjectId("...")
// }

// cities collection:
// {
//    _id: ObjectId("..."),
//    city: "Mumbai"
// }

// Fetch user first:

// const user = await usersCollection.findOne({
//    name: "Altaf"
// });

// Fetch related city:

// const citiesCollection = db.collection("cities");

// const city = await citiesCollection.findOne({
//    _id: user.cityId
// });

// Combine manually:

// const result = {
//    ...user,
//    cityDetails: city
// };

// This is similar to the result we get using populate().


// 22. POPULATE EQUIVALENT USING $LOOKUP

// $lookup = Join data from another collection.

// const result = await usersCollection.aggregate([
//    {
//       $lookup: {
//          from: "cities",
//          localField: "cityId",
//          foreignField: "_id",
//          as: "cityDetails"
//       }
//    }
// ]).toArray();

// from = Collection to join.
// localField = Field in current collection.
// foreignField = Matching field in other collection.
// as = Name of the resulting array.

// This is MongoDB's aggregation-based join. It is not the same method as Mongoose populate.


// 23. API USING MONGODB

// API = Application Programming Interface.
// It allows frontend and backend to exchange data.

// API normally sends and receives JSON.

// GET API: Fetch all users.

// app.get("/api/users", async (req, res) => {
//    const users = await usersCollection.find().toArray();
//    res.json(users);
// });

// GET API: Fetch one user.

// app.get("/api/users/:id", async (req, res) => {
//    const id = req.params.id;
//
//    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//       return res.status(400).json({ message: "Invalid ID" });
//    }
//
//    const user = await usersCollection.findOne({
//       _id: new ObjectId(id)
//    });
//
//    if (!user) {
//       return res.status(404).json({ message: "User not found" });
//    }
//
//    res.json(user);
// });

// POST API: Create user.

// app.post("/api/users", async (req, res) => {
//    const { name, email, age } = req.body;
//
//    if (!name || !email || age === undefined) {
//       return res.status(400).json({
//          message: "All fields required"
//       });
//    }
//
//    const userAge = Number(age);
//
//    if (!Number.isInteger(userAge) || userAge < 1) {
//       return res.status(400).json({
//          message: "Invalid age"
//       });
//    }
//
//    const result = await usersCollection.insertOne({
//       name: name.trim(),
//       email: email.trim().toLowerCase(),
//       age: userAge
//    });
//
//    res.status(201).json({
//       message: "User created",
//       insertedId: result.insertedId
//    });
// });

// PUT API: Update user.

// app.put("/api/users/:id", async (req, res) => {
//    const id = req.params.id;
//
//    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//       return res.status(400).json({ message: "Invalid ID" });
//    }
//
//    const { name, email, age } = req.body;
//
//    const result = await usersCollection.updateOne(
//       { _id: new ObjectId(id) },
//       {
//          $set: {
//             name,
//             email,
//             age: Number(age)
//          }
//       }
//    );
//
//    if (!result.matchedCount) {
//       return res.status(404).json({ message: "User not found" });
//    }
//
//    res.json({ message: "User updated" });
// });

// DELETE API: Delete user.

// app.delete("/api/users/:id", async (req, res) => {
//    const id = req.params.id;
//
//    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
//       return res.status(400).json({ message: "Invalid ID" });
//    }
//
//    const result = await usersCollection.deleteOne({
//       _id: new ObjectId(id)
//    });
//
//    if (!result.deletedCount) {
//       return res.status(404).json({ message: "User not found" });
//    }
//
//    res.json({ message: "User deleted" });
// });


// 24. GET, POST, PUT, PATCH AND DELETE

// GET    = Read/fetch data.
// POST   = Create new data.
// PUT    = Replace/update a resource.
// PATCH  = Partially update a resource.
// DELETE = Delete a resource.

// Example:
// GET    /api/users       → Get all users.
// GET    /api/users/:id   → Get one user.
// POST   /api/users       → Create user.
// PUT    /api/users/:id   → Update user.
// PATCH  /api/users/:id   → Update selected fields.
// DELETE /api/users/:id   → Delete user.


// 25. MONGODB VALIDATION

// Validation = Checking data before saving it.

// Common validation checks:
// 1. Name should not be empty.
// 2. Email should be valid.
// 3. Age should be a valid number.
// 4. Required fields must be present.
// 5. Email should not be duplicated.

// Basic JavaScript email check:

// const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// if (!emailPattern.test(email)) {
//    return res.status(400).send("Invalid email");
// }

// Prevent duplicate emails:

// const existingUser = await usersCollection.findOne({
//    email: email.trim().toLowerCase()
// });

// if (existingUser) {
//    return res.status(409).send("Email already exists");
// }

// Also create a unique index in MongoDB:

// await usersCollection.createIndex(
//    { email: 1 },
//    { unique: true }
// );

// A unique index prevents duplicate email values
// even when multiple requests arrive simultaneously.

// MongoDB also supports collection-level JSON Schema validation.
// It can enforce required fields and data types at database level.

// 26. USEFUL MONGODB COMMANDS

// SHOW DATABASES:
// show dbs

// CREATE / SWITCH DATABASE:
// use myDatabase

// SHOW COLLECTIONS:
// show collections

// INSERT DOCUMENT:
// db.users.insertOne({ name: "Altaf", age: 30 })

// INSERT MULTIPLE:
// db.users.insertMany([
//    { name: "Ali", age: 25 },
//    { name: "Sara", age: 24 }
// ])

// FIND ALL:
// db.users.find()

// FIND ONE:
// db.users.findOne({ name: "Altaf" })

// UPDATE:
// db.users.updateOne(
//    { name: "Altaf" },
//    { $set: { age: 31 } }
// )

// DELETE:
// db.users.deleteOne({ name: "Altaf" })

// COUNT:
// db.users.countDocuments()

// DROP COLLECTION:
// db.users.drop()

// DROP DATABASE:
// db.dropDatabase()


// 27. ERROR HANDLING

// Always use try/catch with async database operations.

// try {
//    const users = await usersCollection.find().toArray();
//    res.json(users);
//
// } catch (error) {
//    console.error(error);
//
//    res.status(500).json({
//       message: "Internal server error"
//    });
// }

// Common HTTP status codes:

// 200 = OK / Successful request.
// 201 = Created.
// 400 = Bad request / Invalid data.
// 401 = Unauthorized.
// 403 = Forbidden.
// 404 = Resource not found.
// 409 = Conflict / Duplicate data.
// 500 = Internal server error.


// 28. IMPORTANT CONCEPTS TO REMEMBER

// MongoClient = Connects Node.js to MongoDB.
// client.connect() = Establishes database connection.
// client.db() = Selects database.
// db.collection() = Selects collection.

// insertOne() = Saves one document.
// find() = Fetches multiple documents.
// findOne() = Fetches one document.
// updateOne() = Updates one document.
// deleteOne() = Deletes one document.

// ObjectId = Unique MongoDB document identifier.

// req.body = Form/API request data.
// req.params = Dynamic URL parameters.
// req.query = URL query parameters.

// res.send() = Sends response.
// res.json() = Sends JSON response.
// res.render() = Displays EJS template.
// res.redirect() = Redirects to another route.

// EJS = Displays dynamic data inside HTML.

// Populate:
// No populate() in native MongoDB.
// Use manual queries or $lookup.

// Validation:
// Validate data before inserting or updating.
// Use unique indexes for duplicate prevention.

// API:
// GET = Read.
// POST = Create.
// PUT/PATCH = Update.
// DELETE = Remove.

// COMPLETE FLOW

// 1. User opens /users.
// 2. Express receives GET request.
// 3. Route fetches data using MongoDB find().
// 4. toArray() converts cursor into an array.
// 5. res.render() sends array to EJS.
// 6. EJS loops through users.
// 7. HTML displays database records.

// ADD DATA:
// 1. User submits EJS form.
// 2. Browser sends POST request.
// 3. Express reads req.body.
// 4. Backend validates data.
// 5. insertOne() saves data.
// 6. Browser redirects to /users.

// UPDATE DATA:
// 1. User clicks Edit.
// 2. Backend fetches existing user using ObjectId.
// 3. EJS displays existing values.
// 4. User submits updated form.
// 5. updateOne() updates MongoDB.
// 6. Browser redirects to /users.

// DELETE DATA:
// 1. User clicks Delete.
// 2. Browser sends POST request.
// 3. Backend gets ID from req.params.
// 4. deleteOne() removes matching document.
// 5. Browser redirects to /users.
