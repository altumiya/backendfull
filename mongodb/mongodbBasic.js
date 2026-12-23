// 1. WHAT IS A DATABASE?

// Database = A place where application data is stored.

// Example:
// Instagram stores users, posts, comments and messages.
// Amazon stores products, customers and orders.

// Without a database, application data may disappear when the application restarts.

// 2. TYPES OF DATABASES

// 1. Relational Database (SQL)
//    - Stores data in tables (rows and columns).
//    - Uses predefined schemas.
//    - Relationships are created using foreign keys.
//    - Examples: MySQL, PostgreSQL, Oracle, SQL Server.

// 2. Non-Relational Database (NoSQL)
//    - Stores data in different formats.
//    - Flexible data structure.
//    - Examples: MongoDB, Redis, Cassandra.

// TYPES OF NOSQL DATABASES:

// 1. Document Database
//    Stores data as JSON-like documents.
//    Example: MongoDB.

// 2. Key-Value Database
//    Stores data as key-value pairs.
//    Example: Redis.

// 3. Column-Family Database
//    Stores data in column families.
//    Example: Cassandra.

// 4. Graph Database
//    Stores data as nodes and relationships.
//    Example: Neo4j.

// 3. WHAT IS MONGODB?

// MongoDB is a NoSQL, document-oriented database.

// It stores data in BSON format.
// BSON = Binary JSON.

// Example document:

// {
//     name: "Altaf",
//     age: 30,
//     city: "Mumbai"
// }

// Unlike SQL, MongoDB does not require a fixed table structure for every document.

// IMPORTANT TERMINOLOGY:

// SQL                  MONGODB
// --------------------------------
// Database             Database
// Table                Collection
// Row                  Document
// Column               Field
// Primary Key          _id

// DATABASE
//    |
//    |---- Collection (Users)
//    |         |
//    |         |---- Document 1
//    |         |---- Document 2
//    |
//    |---- Collection (Products)
//              |
//              |---- Document 1

// 4. WHY USE MONGODB?

// 1. Flexible schema.
// 2. Stores JSON-like documents.
// 3. Easy integration with JavaScript and Node.js.
// 4. Supports large applications.
// 5. Supports indexing and fast queries.
// 6. Supports embedded documents and arrays.
// 7. Supports horizontal scaling.

// WHY MONGODB IN MERN?

// M = MongoDB (Database)
// E = Express.js (Backend Framework)
// R = React.js (Frontend)
// N = Node.js (JavaScript Runtime)

// React sends request.
// Express handles request.
// Node.js executes backend logic.
// MongoDB stores and retrieves data.

// 5. INSTALL MONGODB

// OPTION 1: LOCAL INSTALLATION

// Step 1:
// Visit MongoDB Community Server download page.

// https://www.mongodb.com/try/download/community

// Step 2:
// Select Windows.

// Step 3:
// Download MSI installer.

// Step 4:
// Run installer.

// Step 5:
// Choose Complete Installation.

// Step 6:
// Select Install MongoDB as a Service.

// Step 7:
// Complete installation.

// MongoDB Server runs as a background service.

// IMPORTANT:
// MongoDB Server = Actual database engine.
// MongoDB Shell = Terminal to execute database commands.
// MongoDB Compass = GUI to view and manage databases.

// 6. INSTALL MONGOSH

// MongoDB Shell allows us to execute commands.

// Download:
// https://www.mongodb.com/try/download/shell

// Check installation in terminal:

// mongosh --version

// If installed successfully, version will appear.

// Connect to local MongoDB:

// mongosh

// Default local connection:

// mongodb://localhost:27017

// 27017 = Default MongoDB port.

// Check connection:

// db.runCommand({ ping: 1 })

// If successful, MongoDB is running.

// 7. MONGODB COMPASS

// MongoDB Compass = Graphical User Interface (GUI).
// It allows us to manage MongoDB without writing every command manually.

// Download:
// https://www.mongodb.com/try/download/compass

// STEPS:

// 1. Install MongoDB Compass.
// 2. Open Compass.
// 3. Enter connection string.

// mongodb://localhost:27017

// 4. Click Connect.

// You can now see:

// - Databases
// - Collections
// - Documents
// - Indexes
// - Aggregations

// You can also insert, edit and delete documents.

// IMPORTANT:

// MongoDB Shell = Command-based database management.
// Compass = Visual database management.

// Both connect to the same MongoDB server.

// 8. BASIC MONGODB COMMANDS

// Execute these commands inside mongosh.

// SHOW ALL DATABASES:

// show dbs

// CHECK CURRENT DATABASE:

// db

// CREATE / SWITCH DATABASE:

// use mydatabase

// IMPORTANT:
// MongoDB creates the database physically only when data is inserted or a collection is created.

// SHOW COLLECTIONS:

// show collections

// CREATE COLLECTION:

// db.createCollection("users")

// DROP COLLECTION:

// db.users.drop()

// DROP CURRENT DATABASE:

// db.dropDatabase()

// WARNING:
// dropDatabase() deletes the current database.

// 9. INSERT DATA INTO COLLECTION

// CREATE DATABASE:

// use mydatabase

// CREATE COLLECTION:

// db.createCollection("users")

// INSERT ONE DOCUMENT:

// db.users.insertOne({
//     name: "Altaf",
//     age: 30,
//     city: "Mumbai"
// })

// INSERT MULTIPLE DOCUMENTS:

// db.users.insertMany([
//     {
//         name: "Rahul",
//         age: 25,
//         city: "Delhi"
//     },
//     {
//         name: "Aman",
//         age: 27,
//         city: "Pune"
//     },
//     {
//         name: "Sara",
//         age: 24,
//         city: "Mumbai"
//     }
// ])

// MongoDB automatically generates _id.

// _id = Unique identifier for each document.

// 10. READ / FETCH DATA

// FETCH ALL DOCUMENTS:

// db.users.find()

// FETCH IN PRETTY FORMAT:

// db.users.find().pretty()

// FIND ONE DOCUMENT:

// db.users.findOne()

// FIND BY NAME:

// db.users.find({ name: "Altaf" })

// FIND BY AGE:

// db.users.find({ age: 25 })

// FIND BY CITY:

// db.users.find({ city: "Mumbai" })

// GREATER THAN:

// db.users.find({ age: { $gt: 25 } })

// LESS THAN:

// db.users.find({ age: { $lt: 30 } })

// GREATER THAN OR EQUAL:

// db.users.find({ age: { $gte: 25 } })

// LESS THAN OR EQUAL:

// db.users.find({ age: { $lte: 25 } })

// NOT EQUAL:

// db.users.find({ age: { $ne: 25 } })

// MULTIPLE CONDITIONS (AND):

// db.users.find({
//     age: 25,
//     city: "Delhi"
// })

// OR CONDITION:

// db.users.find({
//     $or: [
//         { city: "Mumbai" },
//         { age: 25 }
//     ]
// })