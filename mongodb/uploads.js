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

// 13. SAVE UPLOAD INFORMATION IN MONGODB

// const Media = require("../models/mediaModel");

// app.post("/upload", upload.single("image"), async (req, res) => {

//    try {

//       if (!req.file) {
//          return res.status(400).send("File required");
//       }

//       const media = await Media.create({
//          originalName: req.file.originalname,
//          filename: req.file.filename,
//          path: req.file.path,
//          mimeType: req.file.mimetype,
//          size: req.file.size
//       });

//       res.status(201).json(media);

//    } catch (error) {
//       res.status(500).json({ message: error.message });
//    }

// });

// 14. FETCH UPLOADED FILES

// const media = await Media.find();

// Fetch one file:
// const media = await Media.findById(req.params.id);

// Fetch user's files:
// const media = await Media.find({
//    owner: req.user._id
// });

// Find only images:
// const media = await Media.find({
//    mimeType: { $regex: "^image/" }
// });

// Sort newest first:
// const media = await Media.find().sort({ createdAt: -1 });

// 15. DISPLAY UPLOADED IMAGES

// Make local uploads accessible:

// app.use("/uploads", express.static("uploads"));

// In EJS:

// <% media.forEach(file => { %>
//
//    <img src="/uploads/<%= file.filename %>" width="200">
//
// <% }) %>

// In React:

// <img src={`http://localhost:8000/uploads/${file.filename}`} />

// IMPORTANT:
// Public static serving is suitable only for public files.
// Keep private documents outside publicly served directories.
// Use authenticated download routes for private files.

// 16. MULTIPLE FILE UPLOADS

// Route:

// app.post("/gallery", upload.array("images", 5), async (req, res) => {

//    try {

//       const files = req.files || [];

//       const media = await Media.insertMany(
//          files.map(file => ({
//             originalName: file.originalname,
//             filename: file.filename,
//             path: file.path,
//             mimeType: file.mimetype,
//             size: file.size
//          }))
//       );

//       res.json(media);

//    } catch (error) {
//       res.status(500).json({ message: error.message });
//    }

// });

// insertMany() saves multiple documents in MongoDB.

// 17. MULTIPLE FILE FIELDS

// const uploadFields = upload.fields([
//    { name: "profile", maxCount: 1 },
//    { name: "gallery", maxCount: 5 }
// ]);

// app.post("/profile", uploadFields, (req, res) => {

//    const profile = req.files.profile;
//    const gallery = req.files.gallery;

//    res.json({
//       profile,
//       gallery
//    });

// });

// Useful for profile pictures and product galleries.

// 18. UPDATE UPLOADED FILE

// Typical update process:

// 1. Find existing media document.
// 2. Upload replacement file.
// 3. Update MongoDB metadata.
// 4. Delete old physical file.
// 5. Return updated response.

// IMPORTANT:
// Upload the new file successfully before deleting old one.
// Handle failures so you don't lose both files.

// For cloud storage, delete the old cloud asset using its storage-specific identifier.

// 19. DELETE UPLOADED FILE

// const fs = require("fs/promises");

// app.delete("/media/:id", async (req, res) => {

//    try {

//       const media = await Media.findById(req.params.id);

//       if (!media) {
//          return res.status(404).send("File not found");
//       }

//       // Delete physical local file.
//       if (media.storage === "local") {
//          await fs.unlink(media.path);
//       }

//       // Then delete database metadata.
//       await Media.findByIdAndDelete(media._id);

//       res.json({ message: "File deleted" });

//    } catch (error) {
//       res.status(500).json({ message: error.message });
//    }

// });

// IMPORTANT:
// In real applications, check ownership before deletion.
// Handle missing files and storage failures properly.
// For S3/Cloudinary, use their delete APIs.

// 20. FETCH AND DOWNLOAD FILES

// Local file download:

// const media = await Media.findById(req.params.id);

// if (!media) {
//    return res.status(404).send("Not found");
// }

// res.download(media.path, media.originalName);

// res.download() = Sends file as a download.

// For private files:
// Authenticate user and check permission first.
// Never allow users to supply arbitrary filesystem paths.

// 21. FILE UPLOAD USING REACT

// const formData = new FormData();

// formData.append("image", selectedFile);

// fetch("http://localhost:8000/upload", {
//    method: "POST",
//    body: formData
// });

// IMPORTANT:
// Do NOT manually set Content-Type for FormData.
// Browser automatically adds multipart boundary.

// selectedFile comes from:
// <input type="file" onChange={handleChange} />

// 22. UPLOAD PROGRESS USING AXIOS

// axios.post("/upload", formData, {

//    onUploadProgress: (event) => {

//       const progress = Math.round(
//          (event.loaded * 100) / event.total
//       );

//       console.log(progress + "% uploaded");

//    }

// });

// Useful for showing upload progress bars. Large file uploads may take time.

// 23. CLOUDINARY

// Cloudinary = Cloud-based media storage and management.

// Why use Cloudinary?
// 1. Store images and videos online.
// 2. Resize and compress images.
// 3. Convert image formats.
// 4. Generate optimized URLs.
// 5. Deliver media through CDN.

// Install:
// npm install cloudinary multer-storage-cloudinary

// .env:
// CLOUDINARY_CLOUD_NAME=your_cloud_name
// CLOUDINARY_API_KEY=your_api_key
// CLOUDINARY_API_SECRET=your_secret

// 24. CONNECT CLOUDINARY

// const cloudinary = require("cloudinary").v2;

// cloudinary.config({
//    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//    api_key: process.env.CLOUDINARY_API_KEY,
//    api_secret: process.env.CLOUDINARY_API_SECRET
// });

// Credentials stay on backend. Never expose API secret in React.

// 25. MULTER + CLOUDINARY STORAGE

// const { CloudinaryStorage } = require("multer-storage-cloudinary");

// const storage = new CloudinaryStorage({
//    cloudinary: cloudinary,
//    params: {
//       folder: "my-uploads",
//       allowed_formats: ["jpg", "png", "webp"]
//    }
// });

// const upload = multer({ storage });

// Upload route:
// app.post("/upload", upload.single("image"), (req, res) => {
//
//    res.json({
//       url: req.file.path,
//       publicId: req.file.filename
//    });
//
// });

// Save the Cloudinary URL and public ID in MongoDB.

// 26. DELETE FROM CLOUDINARY

// const result = await cloudinary.uploader.destroy(publicId);

// publicId = Cloudinary asset identifier.
// destroy() = Deletes stored asset.

// Save publicId in MongoDB.
// Needed later to update or delete media.

// For videos, use the appropriate resource type:
// cloudinary.uploader.destroy(publicId, {
//    resource_type: "video"
// });
