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