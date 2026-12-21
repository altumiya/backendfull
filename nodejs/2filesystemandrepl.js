// WHAT IS FILE SYSTEM (FS)?
// FS stands for File System.
// It is a built-in Node.js module.

// It allows Node.js to interact with files and folders on your computer.

// We can:
// 1. Create files.
// 2. Read files.
// 3. Update files.
// 4. Delete files.
// 5. Create folders.
// 6. Read folder contents.

// No installation required.

// IMPORT FS MODULE

const fs = require("fs");

// Or use the promise-based version:

const fsPromise = require("fs/promises");

// IMPORTANT FS METHODS

// writeFile()  → Creates a file or replaces its content.
// readFile()   → Reads file content.
// appendFile() → Adds content without deleting old content.
// rename()     → Renames a file.
// unlink()     → Deletes a file.
// mkdir()      → Creates a folder.
// readdir()    → Reads folder contents.
// stat()       → Gets file/folder information.

// PRACTICAL EXAMPLE

// Create a file named app.js.

// Use this code:

const fs = require("fs/promises");

async function main() {

    // 1. CREATE A FILE
    // Creates a file and writes content into it.

    await fs.writeFile("message.txt", "Hello Node.js!");

    // 2. READ A FILE
    // Reads the existing file content.

    const data = await fs.readFile("message.txt", "utf8");

    console.log(data);
    // Output: Hello Node.js!


    // 3. UPDATE A FILE
    // appendFile adds content without removing old content.

    await fs.appendFile("message.txt", "\nLearning File System");

    // 4. READ UPDATED CONTENT

    const updatedData = await fs.readFile("message.txt", "utf8");

    console.log(updatedData);


    // 5. CREATE A FOLDER

    await fs.mkdir("uploads", { recursive: true });

    // 6. READ FOLDER CONTENTS

    const files = await fs.readdir(".");

    console.log(files);

    // 7. RENAME A FILE

    await fs.rename("message.txt", "notes.txt");

    // 8. DELETE A FILE
    // Uncomment this line to delete notes.txt.

    // await fs.unlink("notes.txt");
}

main().catch(console.error);

// HOW TO RUN?

// Open terminal in VS Code.

// Run:
// node app.js

// Check your project folder.
// You will find the created files and folder.

// IMPORTANT:
// readFile, writeFile and other promise-based methods can be used with async/await.

// WHAT IS REPL?

// REPL stands for:

// R → Read
// E → Evaluate
// P → Print
// L → Loop

// It is an interactive environment provided by Node.js.
// It allows us to execute JavaScript directly inside the terminal without creating a JS file.

// It reads our code, executes it, displays the result and waits for the next command.

// HOW TO OPEN REPL?

// STEP 1:
// Open VS Code terminal or PowerShell.

// STEP 2:
// Type:

// node

// You will see a prompt:

// >

// Now you are inside the Node.js REPL.

// REPL PRACTICAL EXAMPLES

// Example 1: Basic calculation

// > 10 + 20
// 30

// Example 2: Variables

// > let age = 25
// undefined

// > age
// 25

// Example 3: Functions

// > function add(a, b) { return a + b; }
// undefined

// > add(10, 20)
// 30

// Example 4: JavaScript objects

// > const user = { name: "John", age: 25 }
// undefined

// > user.name
// 'John'

// Example 5: Using Node.js modules

// > const os = require("os")
// undefined

// > os.platform()
// Returns your operating system.

// HOW TO EXIT REPL?

// Type:

// .exit

// Or press Ctrl + C twice.

// REPL VS JAVASCRIPT FILE

// REPL:

// node

// Executes JavaScript directly in the terminal.

// Useful for quick testing and experimentation.

// JAVASCRIPT FILE:

// Create app.js.

// Write JavaScript code inside it.

// Run:

// node app.js

// Useful for building actual applications.

// REMEMBER

// FS = Work with files and folders.

// REPL = Test JavaScript directly in the terminal.

// Both are features provided by Node.js.