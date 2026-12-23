// NODE.JS + EXPRESS + MONGODB FILE & MULTIMEDIA UPLOADS

// 1. WHAT IS FILE UPLOAD?

// Allows users to upload files from frontend to backend.
// Examples: Images, videos, audio, PDFs, documents.

// Common multimedia types:
// Images = JPG, JPEG, PNG, WEBP, SVG.
// Videos = MP4, MOV, AVI.
// Audio  = MP3, WAV, AAC.
// Docs   = PDF, DOCX, XLSX.

// Upload flow:
// Frontend → Express → Multer → Storage → MongoDB metadata.

// IMPORTANT:
// MongoDB generally stores file information, not the actual file.
// Actual file is stored in local disk or cloud storage.

// 2. TYPES OF FILE STORAGE

// 1. Local Storage:
// Files stored inside server's uploads folder. Good for learning and local development.

// 2. Cloud Storage:
// Files stored on cloud platforms.
// Examples: Cloudinary, AWS S3.

// 3. MongoDB GridFS:
// Stores large files inside MongoDB using chunks.

// 4. Memory Storage:
// Temporarily stores uploaded files in server RAM. Useful when uploading directly to cloud.

// RECOMMENDATION:
// Learn local storage first, then Cloudinary and AWS S3.

// 3. INSTALL REQUIRED PACKAGES

// npm init -y

// Main packages:
// npm install express mongoose dotenv multer

// Optional packages:
// npm install sharp
// npm install cloudinary
// npm install multer-storage-cloudinary
// npm install @aws-sdk/client-s3 @aws-sdk/lib-storage
// npm install file-type
// npm install helmet express-rate-limit

// For audio/video processing:
// Install FFmpeg separately on your system.

// Development:
// npm install -D nodemon

// 4. PROJECT STRUCTURE

// project/
// |
// |-- server.js
// |-- .env
// |
// |-- config/
// |    |-- db.js
// |    |-- cloudinary.js
// |
// |-- models/
// |    |-- mediaModel.js
// |
// |-- controllers/
// |    |-- mediaController.js
// |
// |-- routes/
// |    |-- mediaRoutes.js
// |
// |-- uploads/
// |
// |-- views/
// |    |-- upload.ejs
// |    |-- gallery.ejs
// |
// |-- public/
//      |-- style.css

// 5. WHAT IS MULTER?

// Multer is Express middleware for handling file uploads. It handles multipart/form-data requests.

// Why use Multer?
// 1. Receive files from frontend.
// 2. Handle single and multiple uploads.
// 3. Store files on disk or in memory.
// 4. Validate file size and basic file type.
// 5. Access uploaded file information.

// IMPORTANT:
// HTML file uploads use multipart/form-data.
// Express.json() alone cannot process file uploads.

// 6. CONFIGURE MULTER LOCAL STORAGE

// const multer = require("multer");
// const path = require("path");
// const crypto = require("crypto");

// // Create uploads folder before starting server.

// const storage = multer.diskStorage({

//    // Where files will be saved.
//    destination: "uploads/",

//    // Generate unique filename.
//    filename: (req, file, cb) => {
//       const extension = path.extname(file.originalname);
//       cb(null, crypto.randomUUID() + extension);
//    }
// });

// const upload = multer({
//    storage: storage
// });

// File is stored inside uploads folder.
// req.file contains uploaded file information.

// IMPORTANT:
// Never use original filenames directly as storage paths.

// 7. MULTER FILE VALIDATION

// const allowedTypes = [
//    "image/jpeg",
//    "image/png",
//    "image/webp"
// ];

// const upload = multer({
//    storage: storage,

//    // Maximum file size = 5 MB.
//    limits: {
//       fileSize: 5 * 1024 * 1024
//    },

//    // Basic MIME type check.
//    fileFilter: (req, file, cb) => {
//       if (allowedTypes.includes(file.mimetype)) {
//          cb(null, true);
//       } else {
//          cb(new Error("Invalid file type"));
//       }
//    }
// });

// MIME type is provided by the client.
// It can be spoofed, so it is NOT sufficient alone.
// Verify actual file content using file signatures.
// Example package: file-type.

// Never trust file extensions or MIME types alone.

// 8. MULTER STORAGE TYPES

// DISK STORAGE:
// Stores files physically on server.

// const storage = multer.diskStorage({
//    destination: "uploads/",
//    filename: (req, file, cb) => {
//       cb(null, crypto.randomUUID() + path.extname(file.originalname));
//    }
// });

// MEMORY STORAGE:
// Stores file temporarily in RAM.

// const upload = multer({
//    storage: multer.memoryStorage()
// });

// Access file buffer:
// req.file.buffer

// Useful for uploading directly to Cloudinary or S3.

// IMPORTANT:
// Limit file size and concurrent uploads with memory storage. Large files can consume excessive server memory.

// 9. DIFFERENT MULTER METHODS

// upload.single("image")
// Upload one file.

// upload.array("images", 5)
// Upload maximum 5 files from one field.

// upload.fields([
//    { name: "profile", maxCount: 1 },
//    { name: "gallery", maxCount: 5 }
// ])
// Upload multiple files from different fields.

// upload.none()
// Accept only text fields.

// req.file = Information about one uploaded file.
// req.files = Information about multiple uploaded files.

// 10. CREATE FILE UPLOAD FORM USING EJS

// <form action="/upload" method="POST"
//       enctype="multipart/form-data">

//    <input type="text" name="title">

//    <input type="file" name="image" accept="image/*">

//    <button type="submit">Upload</button>

// </form>

// IMPORTANT:
// enctype="multipart/form-data" is compulsory.
// name="image" must match upload.single("image").

// For multiple images:

// <input type="file" name="images" multiple>

// 11. CREATE UPLOAD API

// app.post("/upload", upload.single("image"), (req, res) => {

//    if (!req.file) {
//       return res.status(400).send("Image required");
//    }

//    res.json({
//       message: "Uploaded successfully",
//       file: req.file
//    });

// });

// req.file provides:
// originalname = Original filename.
// filename     = Saved filename.
// path         = Storage path.
// mimetype     = File MIME type.
// size         = File size in bytes.

// 12. MONGOOSE MODEL FOR FILE METADATA

// const mongoose = require("mongoose");

// const mediaSchema = new mongoose.Schema({

//    title: String,

//    originalName: String,

//    filename: String,

//    path: String,

//    url: String,

//    mimeType: String,

//    size: Number,

//    storage: {
//       type: String,
//       enum: ["local", "cloudinary", "s3"],
//       default: "local"
//    },

//    owner: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User"
//    }

// }, { timestamps: true });

// const Media = mongoose.model("Media", mediaSchema);

// module.exports = Media;

// Store file metadata in MongoDB.
// Store the actual binary file in local/cloud storage.
