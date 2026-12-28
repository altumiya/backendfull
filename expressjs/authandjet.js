// 1. UNDERSTANDING AUTHENTICATION AND AUTHORIZATION

// Authentication = WHO ARE YOU?
// Authorization  = WHAT ARE YOU ALLOWED TO DO?

// Example:
// A user logs into an application using email and password. Authentication confirms that the user is genuine.

// The user tries to access the admin dashboard. Authorization checks whether the user has admin permissions.

// THREE IMPORTANT CONCEPTS:

// 1. Identification:
//    User tells the application who they are.
//    Example: email or username.

// 2. Authentication:
//    Application verifies the user's identity.
//    Example: checking the password.

// 3. Authorization:
//    Application checks the user's permissions.
//    Example: admin can delete users, normal user cannot.


// AUTHENTICATION FLOW:
// Register -> Store User -> Login -> Verify Password
//           -> Generate Token -> Access Protected Routes
// AUTHORIZATION FLOW:
// Request -> Authenticate User -> Check Permissions
//         -> Allow or Reject Request.

// 2. IMPORTANT TERMS

// Password:
// Original password provided by the user.

// Hash:
// One-way conversion of a password into a fixed-format value.

// Salt:
// Random value added during password hashing to make hashes unique.

// bcrypt:
// Password hashing algorithm designed to make password guessing expensive.

// JWT:
// JSON Web Token. A signed token used to carry verified claims.

// Access Token:
// Short-lived token used to access protected APIs.

// Refresh Token:
// Longer-lived credential used to obtain new access tokens.

// Cookie:
// Small data stored by the browser and sent with matching requests.

// Session:
// Mechanism used to maintain a user's authenticated state.

// Middleware:
// Function that runs between the incoming request and the controller.

// Role:
// User category, such as user, admin, manager.

// Permission:
// Specific action a user is allowed to perform.

// 3. ENCRYPTION VS HASHING VS ENCODING

// ENCRYPTION:
// Converts readable information into unreadable information using an encryption key.

// It can be decrypted using the appropriate key.

// Example:
// Original data -> Encryption -> Encrypted data
// Encrypted data -> Decryption -> Original data

// Used for:
// Sensitive information that must later be recovered.

// HASHING:
// Converts information into a hash.
// It is designed to be one-way. You cannot normally reverse a password hash to obtain the password.

// Example:
// "hello123" -> bcrypt -> "$2b$12$...."

// Used for:
// Password storage and verification.

// ENCODING:
// Changes the representation of data.

// It is NOT encryption or security.
// Example: Base64 encoding can be reversed without a secret key.


// IMPORTANT:
// Never store user passwords as plain text.
// Never use ordinary MD5 or SHA-256 directly for password storage. Use password-specific algorithms such as Argon2id or bcrypt.

// 4. WHAT IS BCRYPT?

// bcrypt is a password hashing algorithm or password-hashing library.

// Why use it?
// Passwords must remain protected even if someone accesses the database.

// Example:
//
// Without bcrypt:
// {
//     email: "user@gmail.com",
//     password: "hello123"
// }
//
// Anyone accessing the database can read the password.


// With bcrypt:
// {
//     email: "user@gmail.com",
//     passwordHash: "$2b$12$......."
// }
//
// The actual password is not stored.

// bcrypt FEATURES:
//
// 1. One-way password hashing.
// 2. Automatically generates a random salt.
// 3. Same password can produce different hashes.
// 4. Supports configurable computational cost.
// 5. Provides password comparison.
// 6. Makes large-scale password guessing more expensive.

// 5. WHAT IS SALT?

// Salt = Random data added during password hashing.

// Example:
// Password: hello123
// Salt:     randomSaltA
// Hash = bcrypt(password + salt)

// Another user:
// Password: hello123
// Salt:     randomSaltB
// Hash = bcrypt(password + different salt)
// Both users have the same password but different hashes.

// IMPORTANT:
// bcrypt automatically generates and stores the salt information inside the resulting hash.
// You do not need to manually save a separate salt field.

// 6. INSTALL REQUIRED PACKAGES

// npm install express mongoose bcrypt jsonwebtoken
// npm install dotenv cookie-parser cors helmet express-rate-limit

// Optional:
// npm install argon2
// npm install zod

// bcrypt:
// Password hashing.

// jsonwebtoken:
// Creating and verifying JWTs.

// mongoose:
// MongoDB object modeling.

// cookie-parser:
// Reading cookies from incoming requests.

// dotenv:

// helmet:
// Adds security-related HTTP headers.

// express-rate-limit:
// Limits repeated requests.

// cors:
// Controls cross-origin browser requests.

// zod:
// Validates request data.

// 7. BCRYPT IMPLEMENTATION

// Import bcrypt:

import bcrypt from "bcrypt";

// HASH A PASSWORD:

const password = "hello123";

// 12 = example cost factor.
// Higher cost = more computational work.
// Higher cost also means slower password verification.
// Benchmark the cost on your production hardware.

const hashedPassword = await bcrypt.hash(password, 12);

console.log(hashedPassword);

// COMPARE PASSWORD:

const enteredPassword = "hello123";

const isPasswordCorrect = await bcrypt.compare(
    enteredPassword,
    hashedPassword
);

console.log(isPasswordCorrect);

// Output: true

// Wrong password:

// const result = await bcrypt.compare("wrong123", hashedPassword);

// Output: false.


// IMPORTANT BCRYPT METHODS:

// bcrypt.hash(password, 12)
// Creates a password hash.

// bcrypt.compare(password, hashedPassword)
// Checks whether the password matches.

// bcrypt.genSalt(12)
// Generates a salt manually.

// bcrypt.hashSync()
// Synchronous version. Avoid for server request handling because it blocks the Node.js event loop.


// IMPORTANT:
// bcrypt has a 72-byte password input limit. This is a byte limit, not necessarily 72 characters.

// For new applications, Argon2id is generally preferred.
// bcrypt remains useful for existing applications and compatible systems. Never silently truncate passwords.

// 8. WHAT IS JWT?

// JWT = JSON WEB TOKEN.
// JWT is a compact token containing information called claims.
// It is commonly used to authenticate API requests.

// Example:
// User logs in successfully.
// Server creates a JWT.
// Client receives the JWT.
// Client sends it with future protected API requests.
// Server verifies the JWT.
// Server decides whether the request is authenticated.

// JWT EXAMPLE:
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
// eyJzdWIiOiIxMjMiLCJleHAiOjE4MDAwMDAwMDB9
// signature

// A STANDARD SIGNED JWT HAS THREE PARTS:
// 1. HEADER
// 2. PAYLOAD
// 3. SIGNATURE

// 9. JWT HEADER

// Header contains token information.
// Example:
// {
//     "alg": "HS256",
//     "typ": "JWT"
// }
// alg = Algorithm used for signing.
// typ = Token type.

// 10. JWT PAYLOAD

// Payload contains claims (information about the token/user).
// Example:
// {
//     "sub": "USER_ID_123",
//     "role": "admin",
//     "iat": 1800000000,
//     "exp": 1800000600
// }
// Common JWT claims:
// sub = Subject, usually the user ID.
// iss = Issuer, who created the token.
// aud = Audience, intended recipient.
// iat = Issued at.
// exp = Expiration time.
// nbf = Not valid before.
// jti = Unique token ID.

// You can also include custom claims:
// {
//     "role": "admin",
//     "permissions": ["read", "write"]
// }
// IMPORTANT:
// JWT payload is normally Base64URL encoded, NOT encrypted.
// Anyone possessing the token can generally decode and read its payload.
// Never store:
// - Passwords.
// - Password hashes.
// - OTPs.
// - Secret keys.
// - Bank details.
// - Sensitive personal information.

// 11. JWT SIGNATURE

// Signature protects the token's integrity.
// It proves that the token was signed using the expected signing key.
// Simplified concept:
// Signature = Sign(
//     encodedHeader + "." + encodedPayload,
//     SECRET_KEY
// )
// If someone changes the payload:

// role: "user"
// To:
// role: "admin"

// The original signature will no longer match.

// Verification fails.
// IMPORTANT:
// Signature does not hide the payload.
// Signature does not prevent token theft.
// Signature does not automatically provide authorization.

// 12. JWT VS BCRYPT

// bcrypt:
// Used to hash and verify passwords.
// JWT:
// Used to carry signed claims between client and server.
// bcrypt:
// Password -> Hash -> Store in database.
// JWT:
// User authentication -> Create token -> Send to client.

// 13. JWT SECRET KEY

// Server needs a secret/private key to sign tokens.
// Example .env:
// JWT_ACCESS_SECRET=YOUR_RANDOM_SECRET
// JWT_REFRESH_SECRET=ANOTHER_RANDOM_SECRET

// Generate a strong random secret:
// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

// IMPORTANT:
// 1. Never expose JWT secrets to React/frontend.
// 2. Never upload .env to GitHub.
// 3. Use strong randomly generated keys.
// 4. Use different keys for different token purposes.
// 5. Rotate compromised keys.
// 6. Never hardcode secrets in source code.

// Add .env to .gitignore.

// 14. JWT INSTALLATION AND IMPORT

// npm install jsonwebtoken

import jwt from "jsonwebtoken";

// 15. GENERATING A JWT

// jwt.sign() creates and signs a token.

// General structure:
// jwt.sign(payload, secret, options)

const token = jwt.sign(
    {
        role: "user",
        tokenUse: "access"
    },

    process.env.JWT_ACCESS_SECRET,

    {
        algorithm: "HS256",
        expiresIn: "10m",
        issuer: "my-api",
        audience: "my-web-app",
        subject: "USER_ID_123"
    }
);

// Output:
// A long JWT string.

// subject (sub) identifies the user.

// expiresIn determines token lifetime.
// 10m = 10 minutes.
// 1h  = 1 hour.
// 1d  = 1 day.
// JWT expiration is represented using NumericDate timestamps.

// 16. VERIFYING A JWT

// jwt.verify() checks:
// 1. Signature.
// 2. Expiration.
// 3. Not-before time, if present.
// 4. Issuer, if configured.
// 5. Audience, if configured.
// 6. Allowed signing algorithm.

const decoded = jwt.verify(
    token,

    process.env.JWT_ACCESS_SECRET,

    {
        algorithms: ["HS256"],
        issuer: "my-api",
        audience: "my-web-app"
    }
);

console.log(decoded);

// IMPORTANT:

// jwt.decode(token)
// Only decodes the token.
// It does NOT verify authenticity.

// jwt.verify(token, secret)
// Verifies the token's signature and validity.

// Never authenticate users using jwt.decode() alone.

// 17. JWT SIGNING ALGORITHMS

// HS256:
// Uses one shared secret for signing and verification.

// Server signs -> Same secret verifies.
// Good for many single-backend applications.

// RS256:
// Uses private and public keys.

// Private key signs the token.
// Public key verifies the token.

// Useful when multiple services need to verify tokens without having access to the private signing key.

// IMPORTANT:
// Explicitly allow expected algorithms during verification.
// Do not blindly trust the algorithm specified by an incoming token.
// Do not accept unsigned tokens.

// 18. ACCESS TOKEN VS REFRESH TOKEN

// These are two different credentials.

// ACCESS TOKEN:
// Used to access protected APIs.
// Normally short-lived.
// Example: 10 minutes.
// REFRESH TOKEN:
// Used to obtain a new access token.
// Normally longer-lived.
// Example: 7 days.
// Actual expiry should be determined by security requirements.

// WHY USE TWO TOKENS?
// Suppose access token expires after 10 minutes.
// User is still using the application.
// Without refresh tokens: User must log in again.

// With refresh tokens:
// Client sends refresh token to refresh endpoint. Server validates it.
// Server issues a new access token.
// User can continue without entering the password again.

// IMPORTANT:
// Access token = Access protected resources.
// Refresh token = Obtain a new access token.
// Never use a refresh token as an access token.

// 19. COMPLETE ACCESS + REFRESH TOKEN FLOW

// STEP 1:
// User enters email and password.
// STEP 2:
// Server finds the user in MongoDB.
// STEP 3:
// Server compares entered password with bcrypt hash.
// STEP 4:
// If password is incorrect: Return 401 Unauthorized.
// STEP 5:
// If password is correct: Generate short-lived access token.
// STEP 6:
// Generate a long-lived refresh token.
// STEP 7:
// Store a HASH of the refresh token in the database.
// STEP 8:
// Send access token in the login response.
// STEP 9:
// Send refresh token using a secure HttpOnly cookie.
// STEP 10:
// Client uses access token for protected APIs.
// STEP 11:
// Access token expires.
// STEP 12:
// Client calls refresh API.
// Browser automatically sends refresh cookie.
// STEP 13:
// Server validates and rotates refresh token.
// STEP 14:
// Server issues a new access token and refresh token.
// STEP 15:
// Client continues using the application.

// 20. PROJECT STRUCTURE

// server/
// |
// |-- config/
// |     |-- db.js
// |
// |-- models/
// |     |-- UserModel.js
// |     |-- SessionModel.js
// |
// |-- controllers/
// |     |-- authController.js
// |
// |-- middleware/
// |     |-- authMiddleware.js
// |     |-- errorMiddleware.js
// |
// |-- routes/
// |     |-- authRoutes.js
// |
// |-- utils/
// |     |-- tokenUtils.js
// |
// |-- server.js
// |
// |-- .env

// 21. USER MODEL IN MONGODB

// models/UserModel.js

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(

    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            required: true,
            select: false
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },

        isActive: {
            type: Boolean,
            default: true
        },

        isEmailVerified: {
            type: Boolean,
            default: false
        },

        tokenVersion: {
            type: Number,
            default: 0
        }
    },

    {
        timestamps: true
    }

);

const User = mongoose.model("User", userSchema);

export default User;

// EXPLANATION:
// passwordHash:
// Stores bcrypt hash, not original password.

// select: false:
// Prevents Mongoose from returning the password hash by default.

// unique: true:
// Creates a unique database index.

// IMPORTANT:
// Unique is a database constraint, not a replacement for validation.

// role:
// Determines the user's access category.

// isActive:
// Allows the application to disable accounts.

// isEmailVerified:
// Tracks email verification.

// tokenVersion:
// Can help invalidate previously issued access tokens.

// timestamps:
// Automatically creates createdAt and updatedAt.

// 22. REFRESH SESSION MODEL

// models/SessionModel.js

const sessionSchema = new mongoose.Schema(

    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        refreshTokenHash: {
            type: String,
            required: true
        },

        familyId: {
            type: String,
            required: true
        },

        expiresAt: {
            type: Date,
            required: true
        },

        revokedAt: {
            type: Date,
            default: null
        }

    },

    {
        timestamps: true
    }

);

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Session = mongoose.model("Session", sessionSchema);

export default Session;

// EXPLANATION:

// Each login creates a refresh-token session.

// refreshTokenHash:
// Store only a hash of the actual refresh token.

// familyId:
// Groups rotated refresh tokens belonging to one login session.

// expiresAt:
// Determines when the refresh session becomes invalid.

// revokedAt:
// Identifies whether the session was revoked.

// TTL INDEX:
// MongoDB can automatically delete expired records.

// IMPORTANT:
// TTL deletion is not immediate.
// Always explicitly check expiresAt during authentication.

// 23. TOKEN UTILITY FUNCTIONS

// utils/tokenUtils.js

import jwt from "jsonwebtoken";
import crypto from "crypto";

// CREATE ACCESS TOKEN:

export const createAccessToken = (user) => {

    return jwt.sign(

        {
            role: user.role,
            tokenUse: "access",
            ver: user.tokenVersion
        },

        process.env.JWT_ACCESS_SECRET,

        {
            algorithm: "HS256",
            expiresIn: "10m",
            issuer: "my-api",
            audience: "my-web-app",
            subject: user._id.toString()
        }

    );

};

// CREATE REFRESH TOKEN:

// Refresh tokens can be opaque random values. They do not need to be JWTs.

// Random 64-byte token:

export const createRefreshToken = () => {

    return crypto.randomBytes(64).toString("hex");

};

// HASH REFRESH TOKEN:

// A refresh token has high random entropy.
// SHA-256 is suitable for hashing such random tokens.
// Unlike human passwords, they do not need a slow password hash.

export const hashRefreshToken = (token) => {

    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

};

// 24. WHAT IS USER REGISTRATION?

// Registration = Creating a new user account.

// FLOW:
// User submits name, email and password.

// Server:
// 1. Receives request.
// 2. Validates input.
// 3. Normalizes email.
// 4. Checks whether email already exists.
// 5. Hashes password using bcrypt.
// 6. Creates user in MongoDB.
// 7. Sends success response.

// IMPORTANT:
// Never store the original password.

// 25. REGISTER CONTROLLER

// controllers/authController.js

import bcrypt from "bcrypt";
import User from "../models/UserModel.js";

export const register = async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        // 1. CHECK REQUIRED FIELDS.

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }


        // 2. NORMALIZE EMAIL.

        const normalizedEmail = email.trim().toLowerCase();


        // 3. CHECK EXISTING USER.

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {

            return res.status(409).json({
                message: "Email already registered"
            });

        }


        // 4. HASH PASSWORD.

        const passwordHash = await bcrypt.hash(password, 12);


        // 5. CREATE USER.

        const user = await User.create({

            name,

            email: normalizedEmail,

            passwordHash

            // Never accept role directly from public registration input.

        });


        // 6. SEND RESPONSE.

        return res.status(201).json({

            message: "Registration successful",

            user: {

                id: user._id,
                name: user.name,
                email: user.email

            }

        });

    }

    catch (error) {

        // MongoDB duplicate-key error can still happen
        // when two registration requests arrive together.

        if (error.code === 11000) {

            return res.status(409).json({
                message: "Email already registered"
            });

        }

        next(error);

    }

};


// IMPORTANT:
// Never return passwordHash to the frontend.
// Validate email format and password requirements.
// Limit password length appropriately.
// Use a validation library such as Zod.
// Consider email verification before enabling sensitive actions.

// 26. WHAT IS LOGIN?
// Login = Verifying an existing user.

// FLOW:
// User enters email + password.

// Server:
// 1. Finds user by email.
// 2. Retrieves stored password hash.
// 3. Compares password using bcrypt.compare().
// 4. Checks account status.
// 5. Creates access token.
// 6. Creates refresh token.
// 7. Stores refresh token HASH.
// 8. Returns access token.
// 9. Sets refresh token in HttpOnly cookie.

// 27. COOKIE OPTIONS

// Cookie is a small piece of data stored by a browser.

// Important cookie options:

// httpOnly:
// JavaScript cannot read the cookie using document.cookie.

// secure:
// Browser sends cookie only over HTTPS.

// sameSite:
// Controls when cookies are sent with cross-site requests.

// path:
// Controls which URL paths receive the cookie.

// maxAge:
// Cookie lifetime in milliseconds.

// Example:

const cookieOptions = {

    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite: "lax",

    path: "/api/auth",

    maxAge: 7 * 24 * 60 * 60 * 1000

};


// IMPORTANT:

// For genuinely cross-site frontend/backend deployments, SameSite may need to be "none" with Secure enabled.
// Cross-site cookie authentication also needs CSRF protection. Configure CORS with an explicit trusted frontend origin.
// HttpOnly prevents JavaScript from reading the cookie.
// It does not prevent injected JavaScript from making authenticated requests on the user's behalf.

// 28. LOGIN CONTROLLER

// controllers/authController.js

import crypto from "crypto";
import bcrypt from "bcrypt";

import User from "../models/UserModel.js";
import Session from "../models/SessionModel.js";

import {
    createAccessToken,
    createRefreshToken,
    hashRefreshToken
} from "../utils/tokenUtils.js";

export const login = async (req, res, next) => {

    try {

        const { email, password } = req.body;


        // 1. VALIDATE INPUT.

        if (!email || !password) {

            return res.status(400).json({
                message: "Email and password are required"
            });

        }


        // 2. FIND USER.

        const user = await User.findOne({

            email: email.trim().toLowerCase()

        }).select("+passwordHash");


        // 3. CHECK PASSWORD.

        if (!user) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }


        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.passwordHash
        );


        if (!isPasswordCorrect) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }


        // 4. CHECK ACCOUNT STATUS.

        if (!user.isActive) {

            return res.status(403).json({
                message: "Account is disabled"
            });

        }


        // 5. CREATE ACCESS TOKEN.

        const accessToken = createAccessToken(user);


        // 6. CREATE REFRESH TOKEN.

        const refreshToken = createRefreshToken();


        // 7. SAVE REFRESH TOKEN HASH.

        await Session.create({

            userId: user._id,

            refreshTokenHash: hashRefreshToken(refreshToken),

            familyId: crypto.randomUUID(),

            expiresAt: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000
            )

        });


        // 8. SET REFRESH TOKEN COOKIE.

        res.cookie(
            "refreshToken",
            refreshToken,
            cookieOptions
        );


        // 9. SEND RESPONSE.

        return res.status(200).json({

            message: "Login successful",

            accessToken,

            user: {

                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }

        });

    }

    catch (error) {

        next(error);

    }

};


// IMPORTANT:
// Actual login implementations should also use rate limiting.
// Consider account-level throttling and monitoring suspicious attempts. Avoid exposing whether an email account exists.

// 29. WHAT IS AUTHENTICATION MIDDLEWARE?

// Middleware runs before the controller.

// Example:
// Client -> Request -> Authentication Middleware -> Controller

// Middleware checks whether a request contains a valid access token.

// If valid:
// Attach authenticated user information to req.

// If invalid:
// Reject the request.

// 30. AUTHENTICATION MIDDLEWARE

// middleware/authMiddleware.js

import jwt from "jsonwebtoken";
import User from "../models/UserModel.js";

// COMMON ASYNC ERROR HANDLER:
// Useful with Express 4.
// Express 5 also forwards rejected route-handler promises automatically.

const asyncHandler = (fn) => {

    return (req, res, next) => {

        Promise.resolve(fn(req, res, next)).catch(next);

    };

};

export const requireAuth = asyncHandler(async (req, res, next) => {


    // 1. GET AUTHORIZATION HEADER.

    const authHeader = req.headers.authorization;


    // Expected:
    // Authorization: Bearer ACCESS_TOKEN

    if (!authHeader || !authHeader.startsWith("Bearer ")) {

        return res.status(401).json({
            message: "Authentication required"
        });

    }


    // 2. EXTRACT TOKEN.

    const accessToken = authHeader.split(" ")[1];


    // 3. VERIFY TOKEN.

    const decoded = jwt.verify(

        accessToken,

        process.env.JWT_ACCESS_SECRET,

        {

            algorithms: ["HS256"],

            issuer: "my-api",

            audience: "my-web-app"

        }

    );


    // 4. CHECK TOKEN PURPOSE.

    if (decoded.tokenUse !== "access") {

        return res.status(401).json({
            message: "Invalid token type"
        });

    }


    // 5. FIND CURRENT USER.

    const user = await User.findById(decoded.sub).select(
        "_id name email role isActive tokenVersion"
    );


    if (!user || !user.isActive) {

        return res.status(401).json({
            message: "User not found or inactive"
        });

    }


    // 6. CHECK TOKEN VERSION.

    if (decoded.ver !== user.tokenVersion) {

        return res.status(401).json({
            message: "Token is no longer valid"
        });

    }


    // 7. ATTACH USER TO REQUEST.

    req.user = user;


    // 8. CONTINUE TO NEXT MIDDLEWARE/CONTROLLER.

    next();

});

// IMPORTANT:
// jwt.verify() rejects expired, malformed or incorrectly signed tokens.
// Never trust user details supplied in req.body. Use the verified identity from req.user.
// This implementation checks the database on every authenticated request.
// That supports account disabling, role changes and token-version invalidation, at the cost of a database lookup.

// 31. HOW req.user WORKS

// When authentication middleware succeeds:
// req.user = {
//     _id: "USER_ID",
//     name: "Altaf",
//     email: "user@gmail.com",
//     role: "user"
// }

// Any controller after the middleware can access:
// req.user._id
// req.user.name
// req.user.email
// req.user.role

// Example:

export const getProfile = async (req, res) => {

    return res.json({

        message: "Profile fetched",

        user: req.user

    });

};

// IMPORTANT:
// req.user is server-side request information.
// It is not automatically available in the frontend.
// The frontend receives the information through the response.

// 32. WHAT ARE PROTECTED ROUTES?

// Protected route = Route that requires authentication.

// Public routes:
// POST /api/auth/register
// POST /api/auth/login

// Protected routes:
// GET  /api/user/profile
// PUT  /api/user/profile
// GET  /api/bookings

// Only authenticated users can access protected routes.

// 33. AUTHENTICATION ROUTES

// routes/authRoutes.js

import express from "express";

import {
    register,
    login,
    refreshAccessToken,
    logout
} from "../controllers/authController.js";

import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTES:

router.post("/register", register);

router.post("/login", login);

router.post("/refresh", refreshAccessToken);

// PROTECTED ROUTES:

router.post("/logout", requireAuth, logout);

export default router;

// 34. PROTECTING A ROUTE

// Example user routes:

import express from "express";

import { requireAuth } from "../middleware/authMiddleware.js";

import { getProfile } from "../controllers/userController.js";

const router = express.Router();

// Middleware executes before controller.

router.get("/profile", requireAuth, getProfile);

// FLOW:

// Client calls /profile.

// requireAuth runs.

// Token is extracted.

// Token is verified.

// User is loaded.

// req.user is created.

// getProfile executes.

// Without valid authentication, controller is not reached.

// 35. WHAT IS AUTHORIZATION?

// Authentication:
// Confirms identity.

// Authorization:
// Confirms permissions.

// Example:

// User A is authenticated.
// User A tries accessing /admin/dashboard.

// Server verifies role.

// If role = admin:
// Allow.

// If role = user:
// Reject.

// 36. ROLE-BASED ACCESS CONTROL (RBAC)

// RBAC = Role-Based Access Control.
// Users have roles.

// Example:

// user:
// Can view own profile and manage own bookings.

// admin:
// Can manage users, bookings and application settings.

// manager:
// Can manage assigned resources.
// Permissions are decided using roles.

// 37. AUTHORIZE MIDDLEWARE

// middleware/authMiddleware.js

export const authorize = (...allowedRoles) => {

    return (req, res, next) => {


        // Authentication middleware must run first.

        if (!req.user) {

            return res.status(401).json({
                message: "Authentication required"
            });

        }


        // CHECK ROLE.

        if (!allowedRoles.includes(req.user.role)) {

            return res.status(403).json({
                message: "Access denied"
            });

        }


        // USER HAS PERMISSION.

        next();

    };

};

// EXAMPLE:

// authorize("admin")
// Only admin can access.
// authorize("admin", "manager")
// Admin or manager can access.

// 38. APPLY ROLE-BASED AUTHORIZATION

router.delete(

    "/users/:id",

    requireAuth,

    authorize("admin"),

    deleteUser

);

// FLOW:

// 1. requireAuth checks identity.
// 2. authorize checks role.
// 3. deleteUser performs operation.

// Normal user -> 403 Forbidden.
// Admin -> Controller executes.

// 39. AUTHENTICATION VS AUTHORIZATION STATUS CODES

// 200 OK:
// Request successful.

// 201 Created:
// Resource successfully created.

// 400 Bad Request:
// Invalid request data.

// 401 Unauthorized:
// Authentication missing or invalid.

// 403 Forbidden:
// Authenticated user lacks permission.

// 404 Not Found:
// Resource does not exist or its existence is intentionally hidden.

// 409 Conflict:
// Duplicate resource or conflicting operation.

// 429 Too Many Requests:
// Rate limit exceeded.

// 500 Internal Server Error:
// Unexpected server-side error.


// IMPORTANT:
// 401 = You are not successfully authenticated.
// 403 = You are authenticated but cannot perform this action.

// 40. RESOURCE-BASED AUTHORIZATION

// RBAC alone is not always enough.
// Example:
// User A has role "user".
// User B has role "user".

// Both can access their own bookings.
// But User A must not access User B's booking.
// This requires ownership checking.

// Example:

export const getBooking = async (req, res) => {

    const booking = await Booking.findById(req.params.id);


    if (!booking) {

        return res.status(404).json({
            message: "Booking not found"
        });

    }


    const isOwner = booking.user.toString() ===
                    req.user._id.toString();


    const isAdmin = req.user.role === "admin";


    if (!isOwner && !isAdmin) {

        return res.status(403).json({
            message: "You cannot access this booking"
        });

    }


    return res.json({ booking });

};

// IMPORTANT:
// Never trust userId sent by the frontend to decide ownership.
// Get the authenticated user ID from req.user. Check ownership on the server.

// 41. WHAT IS REFRESH TOKEN ROTATION?

// Refresh token rotation = Replacing the old refresh token with a new refresh token whenever it is used.

// Example:
// Login:
// Refresh Token A.

// First refresh:
// Token A is revoked.
// Token B is issued.

// Second refresh:
// Token B is revoked.
// Token C is issued.

// Token A and B cannot be reused.

// WHY ROTATION?

// If someone steals an old refresh token and tries to reuse it, the server can detect suspicious reuse.
// It can revoke the entire token family.

// 42. REFRESH TOKEN CONTROLLER

// Refresh endpoint:
// POST /api/auth/refresh

// cookie-parser must be installed.

// This example demonstrates rotation.
// For production, use a MongoDB transaction for consuming the old token and creating its replacement as one atomic operation.

import jwt from "jsonwebtoken";
import User from "../models/UserModel.js";
import Session from "../models/SessionModel.js";

import {
    createAccessToken,
    createRefreshToken,
    hashRefreshToken
} from "../utils/tokenUtils.js";

export const refreshAccessToken = async (req, res, next) => {

    try {


        // 1. GET REFRESH TOKEN FROM COOKIE.

        const rawRefreshToken = req.cookies.refreshToken;


        if (!rawRefreshToken) {

            return res.status(401).json({
                message: "Refresh token missing"
            });

        }


        // 2. HASH TOKEN.

        const refreshTokenHash = hashRefreshToken(rawRefreshToken);


        // 3. FIND STORED SESSION.

        const session = await Session.findOne({
            refreshTokenHash
        });


        if (!session) {

            return res.status(401).json({
                message: "Invalid refresh token"
            });

        }


        // 4. DETECT REUSE OF REVOKED TOKEN.

        if (session.revokedAt) {

            // Someone may be reusing a previously consumed token.
            // Revoke all active sessions in this token family.

            await Session.updateMany(

                {
                    familyId: session.familyId,
                    revokedAt: null
                },

                {
                    $set: {
                        revokedAt: new Date()
                    }
                }

            );

            return res.status(401).json({
                message: "Refresh token reuse detected"
            });

        }


        // 5. CHECK EXPIRATION.

        if (session.expiresAt <= new Date()) {

            return res.status(401).json({
                message: "Refresh token expired"
            });

        }


        // 6. ATOMICALLY CONSUME OLD TOKEN.

        const consumedSession = await Session.findOneAndUpdate(

            {
                _id: session._id,
                revokedAt: null
            },

            {
                $set: {
                    revokedAt: new Date()
                }

            },

            {
                new: true
            }

        );


        if (!consumedSession) {

            return res.status(401).json({
                message: "Refresh token already used"
            });

        }


        // 7. FIND CURRENT USER.

        const user = await User.findById(session.userId);


        if (!user || !user.isActive) {

            return res.status(401).json({
                message: "Account unavailable"
            });

        }


        // 8. GENERATE NEW TOKENS.

        const newAccessToken = createAccessToken(user);

        const newRefreshToken = createRefreshToken();


        // 9. SAVE NEW SESSION WITH SAME FAMILY ID.

        await Session.create({

            userId: user._id,

            refreshTokenHash: hashRefreshToken(newRefreshToken),

            familyId: session.familyId,

            expiresAt: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000
            )

        });


        // 10. UPDATE COOKIE.

        res.cookie(
            "refreshToken",
            newRefreshToken,
            cookieOptions
        );


        // 11. RETURN NEW ACCESS TOKEN.

        return res.json({

            accessToken: newAccessToken,

            message: "Access token refreshed"

        });

    }

    catch (error) {

        next(error);

    }

};

// IMPORTANT:
// The code demonstrates the flow, not a complete transactional implementation.

// In production:
// - Atomically revoke the old token and create the new session.
// - Handle concurrent refresh requests.
// - Serialize refresh calls on the frontend.
// - Preserve token-family history to detect reuse.
// - Consider revoking all sessions when reuse is detected.

// A database transaction is particularly useful here.

// 43. WHAT IS LOGOUT?

// Logout = Ending an authenticated session.

// IMPORTANT:
// Removing a JWT from frontend memory does not revoke it.
// A valid access JWT may remain usable until expiration.

// To log out properly:
// 1. Revoke refresh session in database.
// 2. Clear refresh token cookie.
// 3. Remove access token from frontend memory.
// 4. Optionally revoke all sessions.

// 44. LOGOUT CONTROLLER

export const logout = async (req, res, next) => {

    try {


        // 1. GET REFRESH TOKEN.

        const rawRefreshToken = req.cookies.refreshToken;


        // 2. REVOKE REFRESH SESSION.

        if (rawRefreshToken) {

            await Session.updateOne(

                {
                    refreshTokenHash: hashRefreshToken(rawRefreshToken),

                    userId: req.user._id,

                    revokedAt: null

                },

                {
                    $set: {
                        revokedAt: new Date()
                    }
                }

            );

        }


        // 3. CLEAR COOKIE.

        res.clearCookie("refreshToken", {

            httpOnly: true,

            secure: process.env.NODE_ENV === "production",

            sameSite: "lax",

            path: "/api/auth"

        });


        // 4. SEND RESPONSE.

        return res.json({

            message: "Logout successful"

        });

    }

    catch (error) {

        next(error);

    }

};

// IMPORTANT:

// Access token still exists until it expires.

// With the tokenVersion check in requireAuth, you can invalidate all existing access tokens by incrementing:

// await User.updateOne(
//     { _id: req.user._id },
//     { $inc: { tokenVersion: 1 } }
// );

// This invalidates all tokens carrying the previous version.
// Alternatively, use a token denylist or session lookup.

// 45. WHAT IS TOKEN REVOCATION?

// Revocation = Making a previously issued token unusable before its natural expiry.

// JWT is normally self-contained.

// Verifying its signature does not tell you whether the user has logged out or an administrator has disabled the account.

// Common methods:
// 1. Short-lived access tokens.
// 2. Refresh-session revocation.
// 3. tokenVersion stored in database.
// 4. Token denylist using jti.
// 5. Server-side session records.

// Trade-off:
// Pure stateless JWT verification is fast, but immediate revocation requires some server-side state.

// 46. WHAT IS JTI?

// jti = JWT ID.

// Unique identifier for a token.

// Example:
// {
//     "sub": "USER_ID",
//     "jti": "UNIQUE_RANDOM_ID"
// }

// Why use it?
// The server can record revoked token IDs in a denylist.

// During verification:
// Check whether jti exists in the denylist.

// If found:
// Reject token.

// Otherwise:
// Continue.

// IMPORTANT:

// Denylist records must remain available until the associated JWT would naturally expire.

// 47. WHAT IS TOKEN VERSIONING?

// tokenVersion is a number stored in the user database.

// Example:

// Database:
// {
//     _id: "USER_ID",
//     tokenVersion: 2
// }

// Token:
// {
//     sub: "USER_ID",
//     ver: 2
// }

// Server compares:
// decoded.ver === user.tokenVersion

// If equal:
// Token version is valid.

// If different:
// Reject token.

// Increment tokenVersion to invalidate previously issued tokens.

// Useful after:
// - Password change.
// - Password reset.
// - Account compromise.
// - Logout from all devices.
// - Administrative security action.

// 48. PASSWORD CHANGE FLOW

// User wants to change password.

// FLOW:
// 1. Authenticate user.
// 2. Receive current password and new password.
// 3. Load existing password hash.
// 4. Compare current password using bcrypt.
// 5. Validate new password.
// 6. Hash new password.
// 7. Update passwordHash.
// 8. Increment tokenVersion.
// 9. Revoke existing refresh sessions.
// 10. Require login again if desired.

// EXAMPLE:

export const changePassword = async (req, res, next) => {

    try {

        const { currentPassword, newPassword } = req.body;


        const user = await User.findById(
            req.user._id
        ).select("+passwordHash");


        const isCorrect = await bcrypt.compare(
            currentPassword,
            user.passwordHash
        );


        if (!isCorrect) {

            return res.status(400).json({
                message: "Current password is incorrect"
            });

        }


        const newHash = await bcrypt.hash(newPassword, 12);


        await User.updateOne(

            { _id: user._id },

            {

                $set: {
                    passwordHash: newHash
                },

                $inc: {
                    tokenVersion: 1
                }

            }

        );


        // Revoke all refresh sessions.

        await Session.updateMany(

            {
                userId: user._id,
                revokedAt: null
            },

            {
                $set: {
                    revokedAt: new Date()
                }
            }

        );


        return res.json({

            message: "Password changed successfully"

        });

    }

    catch (error) {

        next(error);

    }

};

// 49. FORGOT PASSWORD FLOW

// User forgets password.
// They should not need to know their old password.

// FLOW:
// 1. User submits registered email.
// 2. Server generates a random reset token.
// 3. Server hashes the reset token.
// 4. Server stores its hash in database.
// 5. Server gives raw token through a secure email link.
// 6. User opens reset page.
// 7. Frontend sends reset token + new password.
// 8. Server hashes received token.
// 9. Server finds matching, unexpired reset record.
// 10. Server updates password hash.
// 11. Server marks reset token as used.
// 12. Server revokes existing sessions.
// 13. User logs in using the new password.

// 50. GENERATING PASSWORD RESET TOKEN

import crypto from "crypto";

const resetToken = crypto.randomBytes(32).toString("hex");

const resetTokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");


// Store resetTokenHash in the database.

// Send resetToken to the user's verified email.

// Example link:

// https://example.com/reset-password?token=RAW_RESET_TOKEN

// Use HTTPS.
// Never log the raw reset token.
// Make it single-use and short-lived.
// Rate-limit reset requests.

// IMPORTANT: The database stores the hash, not the raw reset token.

// 51. EMAIL VERIFICATION

// Purpose:
// Confirm that the email address belongs to the user.

// FLOW:
// 1. User registers.
// 2. Server generates random verification token.
// 3. Server stores its hash and expiration.
// 4. Server sends verification link.
// 5. User opens the link.
// 6. Server verifies token.
// 7. Server marks isEmailVerified = true.
// 8. Token is consumed.

// Email verification and password reset should use separate tokens with separate purposes and validation logic.

// 52. WHAT IS MFA / 2FA?

// MFA = Multi-Factor Authentication.

// 2FA = Two-Factor Authentication.

// Password-only login:

// Something you know.

// MFA adds another factor:
// Something you have.
// Something you are.

// Examples:
// Password + authenticator app code.
// Password + security key.
// Password + biometric verification.

// Common MFA methods:
// 1. TOTP authenticator applications.
// 2. WebAuthn / passkeys.
// 3. Hardware security keys.
// 4. Email codes.
// 5. SMS codes.

// Stronger phishing-resistant options such as passkeys are preferable where supported.
// After password verification, server asks for second factor.
// Only after successful verification should full authentication be established.

// 53. WHAT ARE COOKIES?

// Cookies are small pieces of data stored in the browser.
// Server can create cookies.
// Browser automatically sends matching cookies with requests.
// Example:

// Server:
// res.cookie("refreshToken", token, options);

// Browser stores cookie.

// Browser later sends:

// Cookie: refreshToken=TOKEN_VALUE

// Server reads:

// req.cookies.refreshToken

// Requires:

// npm install cookie-parser

// app.use(cookieParser());

// 54. COOKIE TYPES / OPTIONS

// httpOnly:
// Prevents JavaScript from reading cookie.

// secure:
// Requires HTTPS.

// sameSite:
// Helps control cross-site cookie sending.

// strict:
// More restrictive cross-site behavior.

// lax:
// Allows certain top-level navigation requests.

// none:
// Allows cross-site cookie use, but requires secure: true.

// maxAge:
// Controls lifetime.
//
// expires:
// Defines absolute expiry.

// path:
// Controls applicable URL paths.

// domain:
// Controls which domain receives the cookie.

// IMPORTANT:
// Avoid setting a broad domain unless necessary.

// 55. WHAT IS SESSION AUTHENTICATION?

// Session = Server-maintained authentication state.
// FLOW:

// 1. User logs in.
// 2. Server verifies password.
// 3. Server creates a session record.
// 4. Server sends session ID in a cookie.
// 5. Browser stores cookie.
// 6. Browser sends cookie with future requests.
// 7. Server finds session ID in session store.
// 8. Server identifies authenticated user.

// Example:
// Browser cookie:
// sessionId = RANDOM_SESSION_ID
// Server-side session:
// {
//     sessionId: "RANDOM_SESSION_ID",
//     userId: "USER_ID",
//     expiresAt: "..."
// }

// 56. JWT VS SESSION

// SESSION AUTHENTICATION:
// Server stores authentication state.

// Browser stores session ID.

// Server checks session store.

// Benefits:
// Easy session invalidation.
// Easy logout.
// Straightforward server-side control.

// Drawbacks:
// Needs session storage.
// Requires shared session store for multiple server instances.

// JWT AUTHENTICATION:

// Server signs a token containing claims.

// Client holds token.

// Server verifies signature.

// Benefits:
// Useful across APIs and distributed systems.
// Claims can be verified without a session lookup.

// Drawbacks:
// Revocation is more complicated.
// Stolen tokens remain usable until expiry unless additional checks exist.
// Token handling and key management require care.


// IMPORTANT:
// JWT is not automatically better than sessions.
// For traditional web applications, server-side sessions are often simpler and safer.
// Use JWT when its architecture provides a real benefit.

// 57. EXPRESS-SESSION

// Install:

// npm install express-session

// Example:

// import session from "express-session";

// app.use(session({
//
//     name: "appSession",
//
//     secret: process.env.SESSION_SECRET,
//
//     resave: false,
//
//     saveUninitialized: false,
//
//     cookie: {
//
//         httpOnly: true,
//
//         secure: process.env.NODE_ENV === "production",
//
//         sameSite: "lax",
//
//         maxAge: 1000 * 60 * 60
//
//     }
//
// }));

// IMPORTANT:
// Express MemoryStore is not intended for production.
// Use a suitable persistent session store, such as Redis or a compatible database-backed store.

// 58. JWT STORED IN COOKIE VS LOCAL STORAGE

// OPTION 1: LOCAL STORAGE

// localStorage.setItem("token", accessToken);

// Retrieve:

// const token = localStorage.getItem("token");

// Advantage:
// Easy to use.

// Disadvantage:
// JavaScript can read it.
// XSS can potentially steal it.

// Do not assume localStorage is safe for sensitive credentials.


// OPTION 2: SESSION STORAGE
// sessionStorage.setItem("token", accessToken);
// Similar to localStorage but scoped to the browser tab session.
// Still accessible to JavaScript.
// Still vulnerable to token theft through XSS.

// OPTION 3: HTTPONLY COOKIE

// res.cookie("token", token, {
//
//     httpOnly: true,
//     secure: true,
//     sameSite: "lax"
//
// });

// JavaScript cannot read the cookie.
// Browser automatically sends it on matching requests.

// Advantage:
// Better protection against direct token theft through JavaScript.

// Disadvantage:
// Browser automatically sends cookies,
// so CSRF protection is important.


// RECOMMENDED BROWSER PATTERN:

// Keep short-lived access token in memory.
// Keep refresh token in Secure, HttpOnly cookie.
// Refresh access token through a dedicated endpoint.

// Another valid architecture uses HttpOnly cookies for authentication throughout, with appropriate CSRF protection.

// 59. WHAT IS CSRF?

// CSRF = Cross-Site Request Forgery.

// An attacker tricks a logged-in browser into sending an unwanted request to another website.

// Example:
// User is logged into your application.
// User visits a malicious website.
// Malicious website attempts to trigger a money-transfer request.
// Browser may automatically send authentication cookies.

// Protection:
// 1. SameSite cookie policy.
// 2. CSRF tokens.
// 3. Origin/Referer validation where appropriate.
// 4. Do not use GET requests for state-changing actions.
// 5. Configure CORS correctly.

// IMPORTANT:
// CORS is NOT a replacement for CSRF protection.

// 60. WHAT IS XSS?

// XSS = Cross-Site Scripting.
// Attacker injects malicious JavaScript into your application.

// Example:
// An application displays untrusted user content as HTML.
// Malicious script executes in another user's browser.

// Possible consequences:

// - Stealing tokens stored in localStorage.
// - Making authenticated requests.
// - Reading sensitive page content.

// Protection:
// 1. Escape untrusted output.
// 2. Avoid unsafe innerHTML usage.
// 3. Sanitize HTML when HTML is necessary.
// 4. Use Content Security Policy.
// 5. Keep dependencies updated.
// 6. Prefer HttpOnly cookies for sensitive tokens.

// IMPORTANT:
// HttpOnly prevents JavaScript from reading a cookie.
// It does not stop XSS from performing actions using the browser.

// 61. WHAT IS CORS?

// CORS = Cross-Origin Resource Sharing.

// Browser security mechanism controlling cross-origin access.
//
// Example:

// Frontend:
// http://localhost:5173
// Backend:
// http://localhost:4000

// Different origins.
// Backend needs suitable CORS configuration.

// 62. CORS CONFIGURATION

import cors from "cors";

app.use(cors({

    origin: "http://localhost:5173",

    credentials: true

}));

// For browser requests involving cookies:

// Axios:
// axios.post(
//     "http://localhost:4000/api/auth/refresh",
//     {},
//     {
//         withCredentials: true
//     }
// );

// Fetch:
//
// fetch(url, {
//     credentials: "include"
// });

// IMPORTANT:
// Never combine credentials: true with Access-Control-Allow-Origin: *.
// Use explicit trusted origins.
// CORS does not authenticate users.
// CORS does not prevent non-browser clients from calling your API.

// 63. COOKIE-PARSER SETUP

import cookieParser from "cookie-parser";

app.use(cookieParser());

// Reading cookie:
// const refreshToken = req.cookies.refreshToken;

// Setting cookie:
// res.cookie("refreshToken", token, cookieOptions);

// Clearing cookie:
// res.clearCookie("refreshToken", {
//
//     httpOnly: true,
//     secure: true,
//     sameSite: "lax",
//     path: "/api/auth"
//
// });

// IMPORTANT:
// Cookie clearing should use matching path/domain attributes.
// cookie-parser only parses cookies; it does not make them secure.

// 64. AUTHENTICATION IN FRONTEND (REACT)

// After successful login:
// const response = await axios.post(
//
//     "http://localhost:4000/api/auth/login",
//
//     {
//         email,
//         password
//     },
//
//     {
//         withCredentials: true
//     }
//
// );
//
// Access token:
// const accessToken = response.data.accessToken;
// Keep access token in application memory.
// Send it with protected requests:
// axios.get(
//
//     "http://localhost:4000/api/user/profile",
//
//     {
//
//         headers: {
//
//             Authorization: `Bearer ${accessToken}`
//
//         },
//
//         withCredentials: true
//
//     }
//
// );

// 65. AUTOMATIC ACCESS TOKEN REFRESH

// Problem:
// Access token expires.
// API returns 401.

// Solution:
// 1. Frontend calls /api/auth/refresh.
// 2. Browser sends refresh cookie.
// 3. Backend verifies and rotates refresh token.
// 4. Backend returns a new access token.
// 5. Frontend stores it in memory.
// 6. Frontend retries original API request.

// IMPORTANT:
// Use an Axios response interceptor or equivalent logic.
// Prevent multiple simultaneous refresh calls.
// Otherwise several requests may try to rotate the same refresh token.
// If refresh fails:
// Clear frontend authentication state.
// Redirect user to login.

// 66. WHAT IS MIDDLEWARE?
// Middleware is a function with access to:

// req = Request.
// res = Response.
// next = Continue to next middleware.

// Common middleware:
// 1. Authentication middleware.
// 2. Authorization middleware.
// 3. Validation middleware.
// 4. Logging middleware.
// 5. Rate-limit middleware.
// 6. Error-handling middleware.
// 7. Upload middleware.

// GENERAL MIDDLEWARE STRUCTURE:
// const middleware = (req, res, next) => {
//
//     // Perform checks.
//
//     next();
//
// };

// 67. GLOBAL SECURITY MIDDLEWARE

// server.js

import helmet from "helmet";
import rateLimit from "express-rate-limit";

// SECURITY HEADERS:

app.use(helmet());

// BODY SIZE LIMIT:

app.use(express.json({

    limit: "20kb"

}));

// RATE LIMIT:

const limiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 100,

    message: "Too many requests"

});

app.use("/api", limiter);

// AUTH RATE LIMIT:
// Apply stricter limits to login, registration, password reset and OTP endpoints.
// Consider account-level throttling as well.

// 68. AUTHENTICATION VS AUTHORIZATION MIDDLEWARE

// Authentication middleware:
// Checks whether the user is logged in.
// req.user = verified user.
// Authorization middleware:
// Checks whether req.user has the required permissions.

// Example:
//
// router.delete(
//
//     "/products/:id",
//
//     requireAuth,
//
//     authorize("admin"),
//
//     deleteProduct
//
// );

// Authentication first.
// Authorization second.
// Controller last.

// 69. WHAT IS RBAC VS ABAC?

// RBAC:
// Role-Based Access Control.
// Access depends on role.

// Example:
// Admin can manage all users.


// ABAC:
// Attribute-Based Access Control.
// Access depends on multiple attributes.
// Example:
// Manager can access bookings:
// - Belonging to their assigned park.
// - During their assigned shift.
// - Within their department.
// RBAC is simpler.
// ABAC allows more detailed permission decisions.

// 70. WHAT IS API KEY AUTHENTICATION?

// API key identifies an application or client.

// Example:
// A third-party application accesses your API.

// It sends:
// x-api-key: SOME_API_KEY
// Server checks whether the key is valid.

// Common use:
// Server-to-server communication.

// IMPORTANT:
// API keys are not a replacement for user authentication.
// Do not expose secret API keys in frontend JavaScript.
// Store API keys securely and rotate them when necessary.

// 71. WHAT IS OAUTH 2.0?

// OAuth 2.0 = Authorization framework.

// It allows an application to obtain limited access to another service on behalf of a user.

// Example:
// Login using Google.
// OAuth 2.0 primarily deals with delegated authorization.
// OpenID Connect (OIDC) adds an identity layer and is commonly used for user authentication.

// Typical flow:
// 1. User clicks Continue with Google.
// 2. Application redirects user to Google.
// 3. User authenticates and grants permission.
// 4. Google redirects to registered callback URL.
// 5. Backend exchanges authorization code.
// 6. Backend validates the identity response.
// 7. Application creates its own login session.

// For modern browser/mobile login flows, Authorization Code with PKCE is commonly recommended.
// Never trust an arbitrary user-supplied Google profile.
// Verify the identity response, issuer, audience and relevant claims.

// 72. WHAT IS JWT AND OAUTH DIFFERENCE?

// JWT:
// A token format.

// OAuth 2.0:
// An authorization framework.

// OpenID Connect:
// Authentication/identity layer built on OAuth 2.0.
// OAuth access tokens may be JWTs or opaque tokens.
// JWT can be used without OAuth.

// 73. WHAT IS PASSWORD RESET TOKEN VS JWT?

// Password reset token:
// Used only for resetting a password.
// Should be random, short-lived and single-use.

// JWT:
// Can carry signed claims and expiration information.

// IMPORTANT:
// Not every temporary token needs to be a JWT.
// For password reset and email verification,
// random opaque tokens stored as hashes are often simpler.

// 74. COMMON AUTHENTICATION ATTACKS

// 1. BRUTE FORCE:
// Attacker repeatedly tries passwords.

// Protection:
// Rate limiting, strong passwords, MFA, monitoring.

// 2. CREDENTIAL STUFFING:
// Attacker uses leaked username-password combinations.

// Protection:
// MFA, breached-password checks, throttling, monitoring.

// 3. PASSWORD DATABASE LEAK:
// Attacker obtains password hashes.

// Protection:
// Argon2id/bcrypt, unique salt, secure configuration.

// 4. JWT THEFT:
// Attacker obtains a valid token.

// Protection:
// HTTPS, secure token storage, short access-token lifetime, refresh-token rotation and revocation.

// 5. JWT TAMPERING:
// Attacker changes token claims.

// Protection:
// Always use jwt.verify() with fixed allowed algorithms.

// 6. TOKEN REPLAY:
// Attacker reuses a stolen token.

// Protection:
// Short lifetimes, refresh rotation, session revocation, and stronger sender-constrained token mechanisms where appropriate.

// 7. CSRF:
// Attacker tricks a browser into sending unwanted authenticated requests.

// Protection:
// SameSite cookies, CSRF tokens and origin checks.

// 8. XSS:
// Attacker executes injected JavaScript.

// Protection:
// Output escaping, safe rendering, sanitization and CSP.

// 9. SESSION HIJACKING:
// Attacker obtains another user's session credential.

// Protection:
// HTTPS, secure cookies, session rotation and revocation.

// 10. ACCOUNT ENUMERATION:
// Attacker discovers which emails are registered.

// Protection:
// Generic login and password-reset responses.

// 75. IMPORTANT JWT SECURITY RULES

// 1. Never use weak secrets.
// 2. Never expose secrets in frontend code.
// 3. Never put passwords in JWT payload.
// 4. Never trust jwt.decode() for authentication.
// 5. Always use jwt.verify().
// 6. Explicitly allow expected algorithms.
// 7. Validate expiration.
// 8. Validate issuer and audience where applicable.
// 9. Separate access and refresh token purposes.
// 10. Keep access tokens short-lived.
// 11. Implement refresh-token rotation if using refresh tokens.
// 12. Implement logout/revocation strategy.
// 13. Never send tokens in URL query strings.
// 14. Never log raw authentication tokens.
// 15. Protect tokens with HTTPS.
// 16. Plan signing-key rotation.
// 17. Do not trust user roles sent by frontend.
// 18. Do not put sensitive personal data in JWT payload.
// 19. Reject tokens from unexpected issuers or audiences.
// 20. Validate token type and expected claims.

// 76. IMPORTANT PASSWORD SECURITY RULES

// 1. Never store plain-text passwords.
// 2. Use Argon2id for new systems where practical.
// 3. bcrypt is an established alternative.
// 4. Use a unique salt for every password.
// 5. Use asynchronous hashing methods.
// 6. Benchmark work factors.
// 7. Enforce sensible password length limits.
// 8. Never log passwords.
// 9. Use secure password reset tokens.
// 10. Revoke sessions after password reset.
// 11. Encourage MFA.
// 12. Check passwords against known compromised-password lists where appropriate.

// 77. PRODUCTION AUTHENTICATION CHECKLIST

// BACKEND:
// [ ] Password hashing.
// [ ] Email validation.
// [ ] Password validation.
// [ ] Duplicate-email database constraint.
// [ ] Registration API.
// [ ] Login API.
// [ ] JWT access-token generation.
// [ ] JWT verification.
// [ ] Refresh-token management.
// [ ] Refresh-token rotation.
// [ ] Refresh-session storage.
// [ ] Logout and revocation.
// [ ] Authentication middleware.
// [ ] Authorization middleware.
// [ ] Ownership checks.
// [ ] Password change.
// [ ] Forgot password.
// [ ] Email verification.
// [ ] Rate limiting.
// [ ] Centralized error handling.
// [ ] HTTPS.
// [ ] Secure cookie configuration.
// [ ] CSRF protection where required.
// [ ] CORS configuration.
// [ ] Secure environment variables.
// [ ] Security logging and monitoring.
// [ ] MFA for sensitive applications.

// FRONTEND:
// [ ] Registration form.
// [ ] Login form.
// [ ] Access token management.
// [ ] Refresh-token request.
// [ ] Axios/fetch authorization handling.
// [ ] Authentication state.
// [ ] Protected pages.
// [ ] Logout.
// [ ] Handle 401 responses.
// [ ] Prevent repeated refresh requests.
// [ ] Redirect after session expiration.

// 78. COMPLETE AUTHENTICATION FLOW - FINAL REVISION
// REGISTRATION:
//
// User submits name, email, password.
//
//        |
//        v
//
// Express receives request.
//
//        |
//        v
//
// Validate user input.
//
//        |
//        v
//
// Check duplicate email.
//
//        |
//        v
//
// bcrypt.hash(password, 12).
//
//        |
//        v
//
// Save user + passwordHash in MongoDB.
//
//        |
//        v
//
// Send registration response.
//

// LOGIN:
// User submits email + password.
//
//        |
//        v
//
// Find user in MongoDB.
//
//        |
//        v
//
// bcrypt.compare(enteredPassword, passwordHash).
//
//        |
//        v
//
// Password correct?
//
//        |
//        +------ NO ------> Return 401.
//
//        |
//       YES
//        |
//        v
//
// Check whether account is active.
//
//        |
//        v
//
// Generate JWT access token.
//
//        |
//        v
//
// Generate random refresh token.
//
//        |
//        v
//
// Hash refresh token.
//
//        |
//        v
//
// Store refresh-token hash in MongoDB.
//
//        |
//        v
//
// Send access token in response.
//
//        |
//        v
//
// Store refresh token in HttpOnly cookie.

// PROTECTED API:
//
// Client sends API request.
//
//        |
//        v
//
// Authorization: Bearer ACCESS_TOKEN.
//
//        |
//        v
//
// Authentication middleware.
//
//        |
//        v
//
// Extract JWT.
//
//        |
//        v
//
// jwt.verify(token, secret, options).
//
//        |
//        v
//
// Check token type, user and token version.
//
//        |
//        v
//
// Attach verified user to req.user.
//
//        |
//        v
//
// Authorization middleware.
//
//        |
//        v
//
// Check role / permission / ownership.
//
//        |
//        v
//
// Allow or reject request.
//
//        |
//        v
//
// Controller executes if authorized.

// ACCESS TOKEN EXPIRATION:
//
// Access token expires.
//
//        |
//        v
//
// Frontend calls refresh endpoint.
//
//        |
//        v
//
// Browser sends refresh cookie.
//
//        |
//        v
//
// Backend hashes and checks refresh token.
//
//        |
//        v
//
// Check expiration and revocation.
//
//        |
//        v
//
// Rotate refresh token.
//
//        |
//        v
//
// Issue new access token.
//
//        |
//        v
//
// Client continues working.

// LOGOUT:
//
// User clicks logout.
//
//        |
//        v
//
// Backend revokes refresh session.
//
//        |
//        v
//
// Backend clears refresh cookie.
//
//        |
//        v
//
// Frontend removes access token from memory.
//
//        |
//        v
//
// User is logged out.

// 79. MOST IMPORTANT INTERVIEW QUESTIONS

// Q1. What is authentication?
// Verifying the identity of a user.

// Q2. What is authorization?
// Checking what an authenticated user is allowed to access.

// Q3. What is bcrypt?
// A slow password-hashing algorithm used to securely store passwords.

// Q4. Why bcrypt instead of encryption?
// Passwords usually need verification, not recovery.
// Hashing is designed for one-way password verification.

// Q5. What is salt?
// Random data included in password hashing to prevent identical passwords from having identical hashes.

// Q6. What is JWT?
// A compact token format that can carry signed claims.

// Q7. What are the three parts of JWT?
// Header, payload and signature.

// Q8. Is JWT encrypted?
// A normal signed JWT is not encrypted.
// Its payload is Base64URL encoded and readable.

// Q9. What is an access token?
// A short-lived credential used to access protected APIs.

// Q10. What is a refresh token?
// A credential used to obtain a new access token.

// Q11. Why use access and refresh tokens?
// To keep API access tokens short-lived without forcing users to log in repeatedly.

// Q12. What does jwt.sign() do?
// Creates a signed JWT.

// Q13. What does jwt.verify() do?
// Verifies token signature and validity.

// Q14. What does jwt.decode() do?
// Decodes a token without verifying its authenticity.

// Q15. What is middleware?
// A function that runs during request processing, before the final route handler when configured that way.

// Q16. What is protected routing?
// Requiring authentication before allowing a route to execute.

// Q17. What is RBAC?
// Role-Based Access Control.

// Q18. Difference between 401 and 403?
// 401 = Authentication is missing or invalid.
// 403 = User is authenticated but lacks permission.

// Q19. What is token expiration?
// Time after which a token is no longer accepted.

// Q20. What is token revocation?
// Making an issued token invalid before its natural expiry.

// Q21. What is refresh-token rotation?
// Replacing a refresh token every time it is used.

// Q22. What is HttpOnly?
// Cookie option that prevents JavaScript from reading that cookie.

// Q23. What is CSRF?
// An attack that tricks a browser into making an unwanted authenticated request.

// Q24. What is XSS?
// An attack involving injected malicious JavaScript.

// Q25. What is CORS?
// A browser mechanism controlling cross-origin resource access.

// Q26. What is session authentication?
// Server stores session state and the browser holds a session ID.

// Q27. Can JWT be logged out?
// Yes, but immediate invalidation needs revocation, token-version checking or another server-side mechanism.

// Q28. Can we store password in JWT?
// No. Never put passwords or other secrets in JWT payload.

// Q29. Can frontend decide whether a user is admin?
// Frontend can hide or show UI, but the backend must enforce permissions.

// Q30. Is JWT compulsory for authentication?
// No. Traditional server-side sessions are also a valid approach.

// 80. FINAL CONCEPT MAP

// NODE.JS + EXPRESS AUTHENTICATION:
//
// 1. User
//    |
// 2. Registration
//    |
// 3. Input validation
//    |
// 4. bcrypt / Argon2id
//    |
// 5. MongoDB User Model
//    |
// 6. Login
//    |
// 7. Password comparison
//    |
// 8. Access token generation
//    |
// 9. Refresh token generation
//    |
// 10. Refresh session storage
//    |
// 11. Cookie management
//    |
// 12. Authentication middleware
//    |
// 13. JWT verification
//    |
// 14. req.user
//    |
// 15. Authorization middleware
//    |
// 16. Role / Permission / Ownership
//    |
// 17. Protected controller
//    |
// 18. Refresh / Logout / Revocation
//
// RELATED SECURITY:
//
// - HTTPS
// - CORS
// - CSRF
// - XSS
// - Rate limiting
// - Helmet
// - MFA
// - Email verification
// - Password reset
// - Token rotation
// - Session management
// - Secret management
