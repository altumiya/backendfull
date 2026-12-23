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