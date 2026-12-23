// 1. WHAT IS MONGOOSE?

// Mongoose is an ODM (Object Data Modeling) library.
// It connects Node.js applications with MongoDB.

// WHY USE MONGOOSE?
// 1. Easy database operations.
// 2. Define structure using Schema.
// 3. Built-in validation.
// 4. Models to interact with collections.
// 5. Relationships using populate().
// 6. Middleware/hooks and other useful features.

// Native MongoDB:
// insertOne(), find(), updateOne(), deleteOne()

// Mongoose:
// create(), find(), findOne(), findById(),
// findByIdAndUpdate(), findByIdAndDelete()

// IMPORTANT:
// Mongoose works on top of the MongoDB Native Driver.
// It makes database operations easier.


// 2. INSTALL PACKAGES

// npm init -y

// Install required packages:
// npm install express mongoose dotenv ejs

// Optional:
// npm install -D nodemon

// Run server:
// node server.js

// Automatic restart:
// npx nodemon server.js


// 3. PROJECT STRUCTURE

// project/
// |
// |-- server.js
// |-- .env
// |
// |-- config/
// |    |-- db.js
// |
// |-- models/
// |    |-- userModel.js
// |
// |-- controllers/
// |    |-- userController.js
// |
// |-- routes/
// |    |-- userRoutes.js
// |
// |-- views/
// |    |-- users.ejs
// |    |-- add.ejs
// |
// |-- public/
//      |-- style.css

// WHY SEPARATE FILES?
// config     = Database connection.
// models     = Database structure.
// controllers= Business logic.
// routes     = API endpoints.
// views      = EJS frontend.
// server.js  = Main application entry point.


// 4. ENVIRONMENT VARIABLES (.env)

// Store sensitive/configuration information in .env.

// MONGO_URI=mongodb://127.0.0.1:27017/myDatabase
// PORT=8000

// WHY .env?
// Avoid hardcoding database URL and secrets. Never upload .env to GitHub.
// Add .env to .gitignore.

// 5. CONNECT NODE.JS WITH MONGOOSE

// File: config/db.js

// const mongoose = require("mongoose");

// const connectDB = async () => {
//    try {
//       await mongoose.connect(process.env.MONGO_URI);
//
//       console.log("MongoDB connected successfully");
//
//    } catch (error) {
//       console.log("Database connection failed:", error.message);
//       process.exit(1);
//    }
// };
//
// module.exports = connectDB;

// mongoose.connect() = Connects Node.js with MongoDB.
// process.env.MONGO_URI = Database URL.
// process.exit(1) = Stops application after connection failure.

// File: server.js

// require("dotenv").config();

// const express = require("express");
// const connectDB = require("./config/db");
// const path = require("path");

// const app = express();

// // Connect to database
// connectDB();

// // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // EJS setup
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// // Static files
// app.use(express.static("public"));

// // Start server
// app.listen(process.env.PORT || 8000, () => {
//    console.log("Server running");
// });

// BETTER APPROACH:
// Start the server only after MongoDB connects.

// connectDB().then(() => {
//    app.listen(process.env.PORT || 8000, () => {
//       console.log("Server running");
//    });
// });

// Use this approach in your actual application.

// 6. WHAT IS SCHEMA?

// Schema defines the structure of a MongoDB document.

// Example user structure:
// {
//    name: String,
//    email: String,
//    age: Number
// }

// WHY SCHEMA?
// 1. Defines fields.
// 2. Defines data types.
// 3. Provides validation.
// 4. Defines default values.
// 5. Defines relationships.

// File: models/userModel.js

// const mongoose = require("mongoose");

// // Create schema
// const userSchema = new mongoose.Schema({
//    name: {
//       type: String,
//       required: true,
//       trim: true
//    },
//
//    email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true
//    },
//
//    age: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 100
//    },
//
//    city: {
//       type: String,
//       default: "Mumbai"
//    }
//
// }, { timestamps: true });

// timestamps:
// Automatically creates createdAt and updatedAt.

// 7. DATA TYPES IN MONGOOSE

// String  = Text.
// Number  = Numeric value.
// Boolean = true / false.
// Date    = Date and time.
// Array   = Multiple values.
// Object  = Nested object.
// ObjectId= Reference to another document.
// Buffer  = Binary data.

// Example:

// const productSchema = new mongoose.Schema({
//    name: String,
//    price: Number,
//    available: Boolean,
//    tags: [String],
//    createdAt: Date,
//    details: {
//       color: String,
//       size: String
//    }
// });


// 8. SCHEMA VALIDATION

// required = Field is compulsory.
// unique   = Creates a unique index.
// default  = Default value.
// min      = Minimum numeric value.
// max      = Maximum numeric value.
// minlength= Minimum text length.
// maxlength= Maximum text length.
// enum     = Allowed values.
// match    = Validate using regular expression.
// trim     = Remove extra spaces.
// lowercase= Convert text to lowercase.

// Example:

// email: {
//    type: String,
//    required: [true, "Email is required"],
//    unique: true,
//    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// }

// Example enum:

// role: {
//    type: String,
//    enum: ["user", "admin"],
//    default: "user"
// }

// IMPORTANT:
// unique is a MongoDB index, not a Mongoose validator.
// Handle duplicate-key errors (code 11000) separately.

// 9. WHAT IS MODEL?

// Model is created from a Schema. Model is used to perform database operations.

// Schema = Structure of data.
// Model  = Tool to interact with collection.

// Create model:

// const User = mongoose.model("User", userSchema);

// module.exports = User;

// Mongoose generally converts "User" into "users" collection. Model methods interact with that collection.

// Export model:
// module.exports = User;

// Import model in controller:
// const User = require("../models/userModel");

// 10. WHAT ARE CONTROLLERS?

// Controller contains the actual business logic.

// WHY CONTROLLERS?
// Keeps routes clean.
// Avoids writing database logic inside routes.

// Example:
// Route receives request.
// Controller processes request.
// Model communicates with MongoDB.
// Controller sends response.

// File: controllers/userController.js

// const User = require("../models/userModel");

// 11. CREATE / INSERT DATA

// create() = Creates and saves document.

// exports.createUser = async (req, res) => {
//    try {
//       const { name, email, age } = req.body;
//
//       const user = await User.create({
//          name,
//          email,
//          age
//       });
//
//       res.status(201).json({
//          message: "User created",
//          data: user
//       });
//
//    } catch (error) {
//       res.status(400).json({
//          message: error.message
//       });
//    }
// };

// Alternative using new + save():

// const user = new User({
//    name: "Altaf",
//    email: "altaf@gmail.com",
//    age: 30
// });
//
// await user.save();

// create() = Creates and saves in one operation.
// save()   = Saves a document instance.

// 12. FETCH ALL DATA

// find() = Fetch multiple documents.

// exports.getUsers = async (req, res) => {
//    try {
//       const users = await User.find();
//
//       res.status(200).json({
//          total: users.length,
//          data: users
//       });
//
//    } catch (error) {
//       res.status(500).json({
//          message: error.message
//       });
//    }
// };

// Find users older than 25:

// const users = await User.find({
//    age: { $gt: 25 }
// });

// Find users from Mumbai:

// const users = await User.find({
//    city: "Mumbai"
// });

// find() returns an array of matching documents.

// 13. FETCH ONE DOCUMENT

// findOne() = Find first matching document.

// const user = await User.findOne({
//    email: "altaf@gmail.com"
// });

// findById() = Find document using _id.

// const user = await User.findById(req.params.id);

// Difference:
// find()       = Multiple documents.
// findOne()    = First matching document.
// findById()   = One document using its ID.

// If no document is found, result is null.

// 14. UPDATE DATA

// findByIdAndUpdate() = Find and update using ID.

// exports.updateUser = async (req, res) => {
//    try {
//       const user = await User.findByIdAndUpdate(
//          req.params.id,
//          req.body,
//          {
//             new: true,
//             runValidators: true
//          }
//       );
//
//       if (!user) {
//          return res.status(404).json({
//             message: "User not found"
//          });
//       }
//
//       res.json({
//          message: "User updated",
//          data: user
//       });
//
//    } catch (error) {
//       res.status(400).json({
//          message: error.message
//       });
//    }
// };

// new: true = Return updated document.
// runValidators: true = Run schema validators.

// IMPORTANT:
// Update validators are not enabled by default.
// Use runValidators: true.

// 15. DELETE DATA

// findByIdAndDelete() = Delete document using ID.

// exports.deleteUser = async (req, res) => {
//    try {
//       const user = await User.findByIdAndDelete(req.params.id);
//
//       if (!user) {
//          return res.status(404).json({
//             message: "User not found"
//          });
//       }
//
//       res.json({
//          message: "User deleted"
//       });
//
//    } catch (error) {
//       res.status(500).json({
//          message: error.message
//       });
//    }
// };

// 16. OTHER IMPORTANT MONGOOSE METHODS

// CREATE:
// User.create() = Create one or more documents.
// user.save()   = Save document instance.

// READ:
// User.find()       = Find multiple.
// User.findOne()    = Find one matching document.
// User.findById()   = Find by ID.
// User.countDocuments() = Count matching documents.

// UPDATE:
// User.updateOne() = Update first matching document.
// User.updateMany() = Update multiple documents.
// User.findByIdAndUpdate() = Find and update by ID.
// User.findOneAndUpdate() = Find and update one.

// DELETE:
// User.deleteOne() = Delete first matching document.
// User.deleteMany() = Delete multiple documents.
// User.findByIdAndDelete() = Delete by ID.
// User.findOneAndDelete() = Find and delete one.

// 17. WHAT ARE ROUTES?

// Routes define API endpoints. They connect URLs with controller functions.

// File: routes/userRoutes.js

// const express = require("express");
// const router = express.Router();

// const {
//    createUser,
//    getUsers,
//    getUser,
//    updateUser,
//    deleteUser
// } = require("../controllers/userController");

// // CREATE
// router.post("/", createUser);

// // READ ALL
// router.get("/", getUsers);

// // READ ONE
// router.get("/:id", getUser);

// // UPDATE
// router.put("/:id", updateUser);

// // DELETE
// router.delete("/:id", deleteUser);

// module.exports = router;

// router = Creates separate route group.
// router.get() = Handles GET request.
// router.post() = Handles POST request.
// router.put() = Handles PUT request.
// router.delete() = Handles DELETE request.

// 18. GET ONE USER CONTROLLER

// Add this in userController.js:

// exports.getUser = async (req, res) => {
//    try {
//       const user = await User.findById(req.params.id);
//
//       if (!user) {
//          return res.status(404).json({
//             message: "User not found"
//          });
//       }
//
//       res.json(user);
//
//    } catch (error) {
//       res.status(400).json({
//          message: "Invalid ID"
//       });
//    }
// };


// 19. CONNECT ROUTES WITH SERVER

// In server.js:

// const userRoutes = require("./routes/userRoutes");

// app.use("/api/users", userRoutes);

// API ENDPOINTS:

// POST   /api/users       = Create user.
// GET    /api/users       = Get all users.
// GET    /api/users/:id   = Get one user.
// PUT    /api/users/:id   = Update user.
// DELETE /api/users/:id   = Delete user.

// Flow:
// Request → Route → Controller → Model → MongoDB
// MongoDB → Model → Controller → Response

// 20. WHAT IS OBJECTID?

// Every MongoDB document has a unique _id.

// Mongoose automatically manages ObjectId fields.

// Example:
// {
//    _id: ObjectId("65a123456789123456789abc"),
//    name: "Altaf"
// }

// URL:
// /api/users/65a123456789123456789abc

// Access ID:
// req.params.id

// Find document:
// const user = await User.findById(req.params.id);

// Validate ID:

// if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//    return res.status(400).json({
//       message: "Invalid ID"
//    });
// }

// ObjectId is also used to create relationships between different collections.

// 21. WHAT IS POPULATE()?

// populate() = Fetch related document details.

// Example:
// Two collections:
// users
// cities

// User document:
// {
//    name: "Altaf",
//    city: ObjectId("...")
// }

// City document:
// {
//    _id: ObjectId("..."),
//    name: "Mumbai"
// }

// In userSchema:

// city: {
//    type: mongoose.Schema.Types.ObjectId,
//    ref: "City"
// }

// ref = Model name to which the field refers.

// Fetch user with city details:

// const user = await User.find()
//    .populate("city");

// Without populate:
// city contains only ObjectId.

// With populate:
// city contains the referenced document.

// Select specific fields:

// const user = await User.find()
//    .populate("city", "name");

// Only fetch city name.

// 22. CREATE RELATIONSHIP BETWEEN MODELS

// Example: User has multiple posts.

// File: models/postModel.js

// const mongoose = require("mongoose");

// const postSchema = new mongoose.Schema({
//    title: {
//       type: String,
//       required: true
//    },
//
//    content: String,
//
//    author: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//    }
//
// }, { timestamps: true });

// const Post = mongoose.model("Post", postSchema);
//
// module.exports = Post;

// Fetch posts with author details:

// const posts = await Post.find()
//    .populate("author", "name email");

// This fetches related user details.

// IMPORTANT:
// populate() does not physically merge collections. It retrieves referenced documents.

// 23. DISPLAY MONGOOSE DATA USING EJS

// Mongoose + Express + EJS can display database data.

// In controller:

// exports.renderUsers = async (req, res) => {
//    try {
//       const users = await User.find();
//
//       res.render("users", { users });
//
//    } catch (error) {
//       res.status(500).send("Unable to fetch users");
//    }
// };

// In routes:

// router.get("/view", renderUsers);

// In server.js:

// app.set("view engine", "ejs");

// In views/users.ejs:

// <h1>All Users</h1>
//
// <% users.forEach(user => { %>
//
//    <div>
//       <h3><%= user.name %></h3>
//       <p><%= user.email %></p>
//       <p><%= user.age %></p>
//    </div>
//
// <% }) %>

// res.render() = Sends data to EJS template.
// <%= %> = Displays escaped data.
// <% %> = Executes JavaScript code.

// 24. SEARCH DATA

// Use query parameters for search.

// Example:
// /api/users?name=Altaf

// Controller:

// exports.searchUsers = async (req, res) => {
//    try {
//       const { name } = req.query;
//
//       const users = await User.find({
//          name: {
//             $regex: name || "",
//             $options: "i"
//          }
//       });
//
//       res.json(users);
//
//    } catch (error) {
//       res.status(500).json({
//          message: error.message
//       });
//    }
// };

// req.query = Gets query string values.
// $regex = Pattern-based search.
// $options: "i" = Case-insensitive search.

// 25. SORTING AND PAGINATION

// SORT:
// 1 = Ascending.
// -1 = Descending.

// const users = await User.find().sort({ age: 1 });

// LIMIT:
// const users = await User.find().limit(5);

// SKIP:
// const users = await User.find().skip(5);

// PAGINATION:

// const page = Number(req.query.page) || 1;
// const limit = 5;

// const skip = (page - 1) * limit;

// const users = await User.find()
//    .skip(skip)
//    .limit(limit);

// const totalUsers = await User.countDocuments();

// Pagination:
// page 1 = First 5 users.
// page 2 = Next 5 users.
// page 3 = Next 5 users.

// 26. MONGOOSE MIDDLEWARE / HOOKS

// Middleware executes before or after certain Mongoose operations.

// Two common types:

// 1. pre()  = Executes before an operation.
// 2. post() = Executes after an operation.

// Example:

// userSchema.pre("save", function () {
//    console.log("Before saving user");
// });

// userSchema.post("save", function (doc) {
//    console.log("User saved:", doc.name);
// });

// IMPORTANT:
// Define hooks BEFORE creating the model.

// Hooks are useful for:
// Password hashing.
// Logging.
// Automatic data processing.

// Note:
// save hooks do not automatically run for every update method.

// 27. ERROR HANDLING

// Common errors:
// 1. Validation error.
// 2. Duplicate key error.
// 3. Invalid ObjectId.
// 4. Database connection error.
// 5. Document not found.

// Example:

// try {
//    const user = await User.create(req.body);
//    res.status(201).json(user);
//
// } catch (error) {
//
//    if (error.code === 11000) {
//       return res.status(409).json({
//          message: "Email already exists"
//       });
//    }
//
//    if (error.name === "ValidationError") {
//       return res.status(400).json({
//          message: error.message
//       });
//    }
//
//    res.status(500).json({
//       message: "Internal server error"
//    });
// }

// 28. IMPORTANT DIFFERENCE: PUT VS PATCH

// PUT = Update/replace resource.
// PATCH = Update selected fields.

// Example:

// PUT /api/users/123
// {
//    "name": "Altaf",
//    "email": "altaf@gmail.com",
//    "age": 31
// }

// PATCH /api/users/123
// {
//    "age": 31
// }

// With PATCH, only selected fields are updated.
// Use findByIdAndUpdate() with $set-like update behavior for partial updates.

// 29. API TESTING

// You can test APIs using:
// 1. Postman.
// 2. Thunder Client (VS Code).
// 3. Browser (mainly GET requests).
// 4. Frontend using fetch() or Axios.

// Example POST request body:

// {
//    "name": "Altaf",
//    "email": "altaf@gmail.com",
//    "age": 30
// }

// Content-Type: application/json

// express.json() reads JSON request bodies.

// Example frontend fetch:

// fetch("/api/users")
//    .then(response => response.json())
//    .then(data => console.log(data))
//    .catch(error => console.log(error));

// 30. SECURITY AND BEST PRACTICES

// 1. Never expose database credentials.
// 2. Store secrets in .env.
// 3. Validate req.body before database operations.
// 4. Validate ObjectId before using it.
// 5. Never trust frontend validation alone.
// 6. Use authentication and authorization.
// 7. Hash passwords using bcrypt.
// 8. Avoid returning password fields.
// 9. Use pagination for large datasets.
// 10. Handle errors properly.
// 11. Use unique indexes for unique fields.
// 12. Avoid passing unrestricted req.body directly into update operations.
// 13. Use HTTPS in production.
// 14. Keep dependencies updated.

// 31. IMPORTANT MONGOOSE DIFFERENCES

// NATIVE MONGODB          MONGOOSE
// ------------------------------------------------------------
// insertOne()             User.create()
// find()                  User.find()
// findOne()               User.findOne()
// updateOne()             User.updateOne()
// deleteOne()              User.deleteOne()
// ObjectId conversion     Usually automatic with valid IDs
// Manual relationships    Schema ref + populate()
// Manual validation       Schema validation
// Database driver         ODM library

// 32. COMPLETE CRUD FLOW

// CREATE:
// User submits data.
// POST request reaches route.
// Controller validates data.
// Model creates document.
// MongoDB stores document.
// API returns 201 response.

// READ:
// GET request reaches route.
// Controller calls User.find().
// Mongoose fetches documents.
// API returns data.

// UPDATE:
// PUT/PATCH request reaches route.
// Controller gets ID and new data.
// Model updates document.
// API returns updated data.

// DELETE:
// DELETE request reaches route.
// Controller gets ID.
// Model deletes document.
// API returns success response.

// 33. REMEMBER THESE CONCEPTS

// MONGOOSE:
// ODM library for MongoDB.

// SCHEMA:
// Defines document structure and validation.

// MODEL:
// Interface used to interact with collection.

// CONTROLLER:
// Contains application/business logic.

// ROUTES:
// Define API endpoints.

// MIDDLEWARE:
// Executes during request-response cycle.

// POPULATE:
// Fetches related documents.

// OBJECTID:
// Unique MongoDB document identifier.

// CRUD:
// Create, Read, Update, Delete.

// API:
// Allows frontend and backend to communicate.

// EJS:
// Displays dynamic backend data in HTML.

// ENV:
// Stores configuration and sensitive information.

// flow
// USER / FRONTEND
//       |
//       v
// EXPRESS SERVER
//       |
//       v
// ROUTES
//       |
//       v
// CONTROLLERS
//       |
//       v
// MODELS
//       |
//       v
// SCHEMA
//       |
//       v
// MONGODB DATABASE
//       |
//       v
// RESPONSE TO FRONTEND
