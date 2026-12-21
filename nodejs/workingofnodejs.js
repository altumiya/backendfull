// 1. WHAT IS SYNCHRONOUS PROGRAMMING?
// Synchronous = Executes code one line at a time.

// Each operation must finish before the next operation starts. It follows a sequential execution.

// Example:

console.log("First");

console.log("Second");

console.log("Third");

// OUTPUT:
// First
// Second
// Third

// IMPORTANT: If one operation takes a long time, the next operation must wait.

// This is called BLOCKING.

// 2. WHAT IS ASYNCHRONOUS PROGRAMMING?

// Asynchronous = Allows time-consuming operations to complete without blocking other JavaScript execution.

// Example:

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");

// OUTPUT:
// First
// Third
// Second

// WHY?
// setTimeout schedules a callback for later.
// JavaScript continues executing other code.
// The callback runs when it is eligible and the event loop can process it.

// IMPORTANT:
// Asynchronous does not mean JavaScript executes multiple lines of your code simultaneously.

// 3. WHY DO WE NEED ASYNCHRONOUS PROGRAMMING?

// Backend applications perform many time-consuming tasks.

// Examples:
// 1. Reading files.
// 2. Writing files.
// 3. Database queries.
// 4. API requests.
// 5. Network communication.
// 6. Timers.
// 7. Uploading and downloading files.

// Imagine a user requests data from MongoDB.

// The database operation may take some time.

// We don't want the Node.js application to stop handling other requests while waiting.
// Asynchronous programming helps with this.

// 4. SYNCHRONOUS VS ASYNCHRONOUS

// SYNCHRONOUS:
// Executes sequentially.
// Waits for the current operation to finish.
// Can block JavaScript execution.

// ASYNCHRONOUS:
// Schedules operations for completion later.
// Allows other JavaScript code to execute.
// Commonly used for I/O operations.

// USE SYNCHRONOUS:
// Small scripts, startup tasks and simple file operations where blocking is acceptable.

// USE ASYNCHRONOUS:
// Servers, database operations, file handling, APIs and network requests.

// 5. HOW NODE.JS WORKS
// Node.js uses Google's V8 JavaScript engine.

// V8 executes JavaScript code.

// Node.js also uses:
// 1. Call Stack.
// 2. Node.js APIs.
// 3. Libuv.
// 4. Event Loop.
// 5. Callback queues.

// These work together to handle asynchronous operations.

// 6. WHAT IS THE CALL STACK?

// Call Stack keeps track of functions being executed.

// JavaScript uses it to manage function execution.

// It follows LIFO:
// Last In, First Out.

// Example:

function first() {
    console.log("First function");
}

function second() {
    first();
    console.log("Second function");
}

second();

// EXECUTION FLOW:

// 1. second() enters the call stack.
// 2. first() enters the call stack.
// 3. first() executes and leaves the stack.
// 4. second() continues and leaves the stack.