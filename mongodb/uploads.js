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

// 27. CLOUDINARY IMAGE TRANSFORMATIONS

// Cloudinary can transform images through URLs.

// Examples:
// Resize image.
// Crop image.
// Compress image.
// Convert to WEBP/AVIF where supported.
// Generate thumbnails.

// Example transformation URL:
// https://res.cloudinary.com/NAME/image/upload/
// w_500,h_500,c_fill/sample.jpg

// Useful for responsive product images.
// Transformations can often be done without uploading a separate resized copy.

// 28. IMAGE PROCESSING USING SHARP

// Sharp = Node.js image processing library.

// Install:
// npm install sharp

// const sharp = require("sharp");

// Resize image:

// await sharp(req.file.path)
//    .resize(500, 500, { fit: "cover" })
//    .jpeg({ quality: 80 })
//    .toFile("uploads/processed-image.jpg");

// Useful operations:
// resize()     = Change dimensions.
// jpeg()       = Convert to JPEG.
// png()        = Convert to PNG.
// webp()       = Convert to WEBP.
// metadata()   = Read image metadata.
// toFile()     = Save processed image.
// toBuffer()   = Return processed image as buffer.

// IMPORTANT:
// Process images after validating them.
// Use temporary files or buffers carefully.
// Delete temporary originals when no longer needed.

// 29. AWS S3 STORAGE

// AWS S3 = Cloud object storage.

// Used for:
// Images, videos, PDFs, backups and documents.

// Install:
// npm install @aws-sdk/client-s3 @aws-sdk/lib-storage

// .env:
// AWS_REGION=ap-south-1
// AWS_ACCESS_KEY_ID=your_key
// AWS_SECRET_ACCESS_KEY=your_secret
// S3_BUCKET=your_bucket

// Prefer IAM roles or temporary credentials in production. Avoid hardcoding permanent credentials.

// 30. UPLOAD FILE TO AWS S3

// const { S3Client, DeleteObjectCommand } =
//    require("@aws-sdk/client-s3");

// const { Upload } = require("@aws-sdk/lib-storage");

// const s3 = new S3Client({
//    region: process.env.AWS_REGION
// });

// Upload file:

// const uploadToS3 = async (file) => {
//
//    const upload = new Upload({
//       client: s3,
//       params: {
//          Bucket: process.env.S3_BUCKET,
//          Key: `uploads/${crypto.randomUUID()}`,
//          Body: fs.createReadStream(file.path),
//          ContentType: file.mimetype
//       }
//    });
//
//    return await upload.done();
// };

// Save returned object Key in MongoDB.

// S3 Key = Unique object path.
// Bucket = Storage container.
// Body = File content.
// ContentType = File MIME type.

// 31. DELETE FILE FROM S3

// await s3.send(new DeleteObjectCommand({
//    Bucket: process.env.S3_BUCKET,
//    Key: media.storageKey
// }));

// Delete metadata from MongoDB after successful deletion. Check ownership and access permissions first.

// 32. WHAT IS CDN?

// CDN = Content Delivery Network.

// Delivers images, videos and other files from
// servers geographically closer to users.

// Benefits:
// 1. Faster media delivery.
// 2. Reduced load on backend.
// 3. Better website performance.
// 4. Improved user experience.

// Examples:
// Cloudinary CDN.
// CloudFront.
// Cloudflare.

// 33. WHAT ARE SIGNED URLS?

// Signed URL = Temporary URL with controlled access.

// Useful for:
// Private images.
// Documents.
// Videos.
// AWS S3 downloads.

// S3 pre-signed URL:
// Allows temporary upload or download access.

// Benefits:
// Frontend can upload directly to S3.
// Large files need not pass through Express.
// Access can expire after a specified period.

// IMPORTANT:
// Keep signing credentials on backend.
// Validate user's permission before generating URL.

// 34. WHAT IS GRIDFS?

// GridFS = MongoDB mechanism for storing large files.

// Normally MongoDB BSON documents have a 16 MB limit.
// GridFS stores files as separate chunks.

// Two collections:
// fs.files = File metadata.
// fs.chunks = Actual file chunks.

// Useful when files must be stored in MongoDB.

// Install:
// npm install mongodb mongoose

// GridFS is not the same as storing file paths.
// It stores actual file content in MongoDB.

// For most typical web media applications, cloud object storage is often simpler.

// 35. GRIDFS BASIC CONCEPT

// const { GridFSBucket } = require("mongodb");

// const bucket = new GridFSBucket(mongoose.connection.db, {
//    bucketName: "uploads"
// });

// Upload stream:

// const uploadStream = bucket.openUploadStream("sample.pdf");

// fs.createReadStream("sample.pdf").pipe(uploadStream);

// On finish, uploadStream.id contains the GridFS file ID.

// Download stream:

// bucket.openDownloadStream(fileId).pipe(res);

// Delete:

// await bucket.delete(fileId);

// Use MongoDB ObjectId for the file ID.

// 36. AUDIO AND VIDEO UPLOADS

// Multer can receive audio and video files.
// Cloudinary and S3 can store them.

// Common audio formats:
// MP3, WAV, AAC, OGG.

// Common video formats:
// MP4, MOV, WEBM.

// Typical flow:
// Upload → Validate → Store → Save metadata → Play.

// HTML audio:
// <audio controls src="/uploads/song.mp3"></audio>

// HTML video:
// <video controls width="500">
//    <source src="/uploads/video.mp4" type="video/mp4">
// </video>

// Browser support depends on media format and codec.

// 37. WHAT IS FFMPEG?

// FFmpeg = Tool for audio and video processing.

// Install FFmpeg separately.

// Common uses:
// 1. Compress video.
// 2. Convert video formats.
// 3. Extract audio.
// 4. Generate video thumbnails.
// 5. Change resolution.
// 6. Convert audio formats.

// Example command:
// ffmpeg -i input.mp4 -vf scale=640:-1 output.mp4

// Extract audio:
// ffmpeg -i video.mp4 -vn audio.mp3

// Generate thumbnail:
// ffmpeg -i video.mp4 -ss 00:00:05 -frames:v 1 thumb.jpg

// Node.js can run FFmpeg using child_process
// or packages that wrap FFmpeg.

// Never pass untrusted user input directly into shell commands.

// 38. WHAT IS VIDEO STREAMING?

// Streaming = Play media without downloading the entire file first.

// HTTP Range Requests:
// Browser requests a specific part of a file.

// Server responds with partial content.
// Status code: 206 Partial Content.

// Useful for:
// Video seeking.
// Large audio files.
// Media playback.

// res.sendFile() may serve files, but proper
// range handling is needed for reliable seeking.

// Cloud storage/CDNs can also handle range requests.

// 39. WHAT IS CHUNKED UPLOAD?

// Large files are divided into smaller pieces (chunks).

// Example:
// 100 MB file → 10 chunks of 10 MB.

// Each chunk uploads separately.

// Benefits:
// 1. Better handling of large files.
// 2. Retry failed chunks.
// 3. Can resume interrupted uploads.
// 4. Useful for large videos.

// Server/cloud combines the chunks after completion.

// 40. WHAT IS RESUMABLE UPLOAD?

// Upload continues from where it stopped.

// Example:
// Upload 70% → Internet disconnects.
// Reconnect → Continue remaining 30%.

// Common approaches:
// tus resumable upload protocol.
// AWS S3 multipart upload.
// Cloudinary large-file upload.

// Requires:
// Upload ID.
// Chunk number.
// File metadata.
// Progress tracking.
// Retry handling.
// Final file assembly.

// For production, use established upload protocols rather than building resumable upload from scratch.

// 41. FILE UPLOAD SECURITY

// 1. Validate actual file content, not only extension.
// 2. Restrict allowed file types.
// 3. Set maximum file size.
// 4. Limit number of uploaded files.
// 5. Generate unique filenames.
// 6. Authenticate users before uploads.
// 7. Check user permissions.
// 8. Prevent malicious file uploads.
// 9. Scan files for malware when appropriate.
// 10. Avoid exposing private documents publicly.
// 11. Prevent path traversal.
// 12. Use rate limiting.
// 13. Keep cloud credentials private.
// 14. Use HTTPS.
// 15. Avoid unlimited memory uploads.

// Never trust req.file data blindly.
// Client-side validation is not enough.

// 42. FILE UPLOAD ERROR HANDLING

// Common errors:
// File too large.
// Unexpected field.
// Unsupported file type.
// Missing file.
// Storage failure.
// Database failure.
// Network interruption.

// Example Multer error middleware:

// app.use((err, req, res, next) => {
//
//    if (err instanceof multer.MulterError) {
//       return res.status(400).json({
//          message: err.message
//       });
//    }
//
//    if (err) {
//       return res.status(400).json({
//          message: "Upload failed"
//       });
//    }
//
//    next();
//
// });

// Place error middleware after routes.
// Also handle errors from storage and database operations.

// 43. UPLOAD AND DATABASE FAILURE

// IMPORTANT:
// Uploading a file and saving MongoDB metadata are
// two separate operations.

// Example problem:
// File uploaded successfully.
// MongoDB save fails.
// Now an unused file remains in storage.

// Solution:
// 1. Upload file.
// 2. Save metadata.
// 3. If database save fails, delete uploaded file.
// 4. Log cleanup failures.
// 5. Use retry/cleanup jobs where appropriate.

// For cloud storage, delete the uploaded cloud asset if saving the metadata fails.

// 44. CLEANUP UNUSED FILES

// Sometimes files remain after failed uploads or deletions.

// Cleanup means finding and deleting unused files.

// Common strategies:
// 1. Delete temporary files after processing.
// 2. Delete old replacement files.
// 3. Remove abandoned multipart uploads.
// 4. Find storage objects without database records.
// 5. Schedule cleanup jobs.

// Keep cleanup logs and avoid deleting valid user files.

// 45. LOCAL STORAGE VS CLOUDINARY VS AWS S3

// LOCAL STORAGE:
// Stored on your server.
// Easy to learn.
// Suitable for development.
// Not ideal for multiple production servers.

// CLOUDINARY:
// Specialized media platform.
// Image/video transformations.
// CDN delivery.
// Convenient for media-heavy websites.

// AWS S3:
// General cloud object storage.
// Suitable for documents and large files.
// Works with CloudFront CDN.
// More storage configuration required.

// GRIDFS:
// Stores file contents inside MongoDB.
// Useful when MongoDB-based file storage is required.

// 46. COMPLETE UPLOAD API STRUCTURE

// POST   /api/media/upload
// Upload one file.

// POST   /api/media/multiple
// Upload multiple files.

// GET    /api/media
// Fetch all media.

// GET    /api/media/:id
// Fetch one media record.

// DELETE /api/media/:id
// Delete media.

// PUT    /api/media/:id
// Replace uploaded file.

// GET    /api/media/:id/download
// Download private file after authorization.

// 47. IMPORTANT PACKAGES

// multer:
// Receive file uploads.

// mongoose:
// Save file metadata in MongoDB.

// sharp:
// Resize and compress images.

// cloudinary:
// Upload and manage cloud media.

// multer-storage-cloudinary:
// Connect Multer with Cloudinary.

// @aws-sdk/client-s3:
// Connect Node.js with AWS S3.

// @aws-sdk/lib-storage:
// Manage S3 uploads, including multipart uploads.

// file-type:
// Detect actual file type using file signatures.

// express-rate-limit:
// Limit repeated requests.

// FFmpeg:
// Audio/video conversion and processing.

// 48. WHAT TO LEARN FOR MERN DEVELOPMENT

// BEGINNER:
// 1. File uploads using Multer.
// 2. Single and multiple file uploads.
// 3. Local storage.
// 4. Save metadata in MongoDB.
// 5. Fetch and display images.
// 6. Update and delete files.

// INTERMEDIATE:
// 7. File validation.
// 8. React FormData.
// 9. Upload progress.
// 10. Cloudinary integration.
// 11. Image processing using Sharp.
// 12. Authentication and file permissions.

// ADVANCED:
// 13. AWS S3.
// 14. Signed URLs.
// 15. GridFS.
// 16. FFmpeg.
// 17. Video streaming.
// 18. Chunked and resumable uploads.
// 19. Malware scanning.
// 20. Production storage management.
