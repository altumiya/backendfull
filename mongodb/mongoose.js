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
