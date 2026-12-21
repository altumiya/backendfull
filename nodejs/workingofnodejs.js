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

// 7. WHAT ARE NODE.JS APIs?

// Node.js provides APIs to perform operations beyond basic JavaScript.

// Examples:

// setTimeout() = Schedule a callback after a delay.
// setInterval() = Schedule repeated callbacks.
// fs          = File system operations.
// http        = Create HTTP servers.
// crypto      = Cryptographic operations.

// These APIs help Node.js handle timers, files, network requests and other operations.

// 8. WHAT IS LIBUV?

// Libuv is a library used by Node.js.

// It helps Node.js handle asynchronous operations.

// It provides:
// 1. Event Loop.
// 2. Thread Pool.
// 3. Asynchronous I/O support.

// Some operations use the operating system's asynchronous capabilities.
// Some operations, such as many filesystem tasks, use Libuv's thread pool.

// IMPORTANT:
// JavaScript usually executes on one main thread in a standard Node.js application.
// Libuv helps handle certain operations outside that JavaScript execution thread.

// 9. WHAT IS THE EVENT LOOP?

// Event Loop coordinates asynchronous operations.

// Its job is to check whether callbacks are ready to execute and schedule them when JavaScript can run them.

// SIMPLE FLOW:

// 1. JavaScript code executes in the Call Stack.
// 2. An asynchronous operation is started.
// 3. Node.js or the operating system handles the operation.
// 4. When ready, its callback becomes eligible.
// 5. Event Loop processes callbacks when the JavaScript thread is available.

// IMPORTANT:
// Event Loop helps Node.js handle multiple requests efficiently without creating one JavaScript thread
// for every request.

// 10. WHAT IS THE CALLBACK QUEUE?

// A queue stores callbacks waiting to execute.

// In Node.js, callbacks are handled through different event-loop phases and queues.

// For example:
// - Timer callbacks.
// - I/O callbacks.
// - setImmediate callbacks.

// When the call stack is available, the Event Loop processes eligible callbacks.

// 11. WHAT IS THE MICROTASK QUEUE?

// Microtasks are higher-priority scheduled callbacks processed between event-loop tasks/phases.

// Common examples:
// 1. Promise.then()
// 2. Promise.catch()
// 3. Promise.finally()

// Node.js also has process.nextTick().

// process.nextTick() callbacks are processed before Promise microtasks in normal Node.js execution.

// Example:

console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");

// OUTPUT:
// Start
// End
// Promise
// Timer

// WHY?
// Synchronous code executes first.
// Promise callback runs as a microtask.
// Timer callback runs in the timer phase.

// 12. UNDERSTANDING THE COMPLETE FLOW

// Example:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 1000);

console.log("C");

// FLOW:

// A → Executes in Call Stack.
// setTimeout → Schedules timer.
// C → Executes in Call Stack.
// Timer becomes ready after its delay.
// Event Loop processes timer callback.
// B → Executes.

// OUTPUT:
// A
// C
// B

// 13. SYNCHRONOUS VS ASYNCHRONOUS FILE READING

// Node.js provides both synchronous and asynchronous File System methods.

// SYNCHRONOUS:

const fs = require("fs");

// Reads file and blocks JavaScript execution until reading finishes.

// const data = fs.readFileSync("data.txt", "utf8");

// console.log(data);

// ASYNCHRONOUS:

// Reads file without blocking the main JavaScript thread while the file operation is in progress.

// fs.readFile("data.txt", "utf8", (err, data) => {

//     if (err) {
//         console.log(err);
//         return;
//     }

//     console.log(data);

// });

// 14. WHAT ARE CALLBACKS?

// Callback = A function passed into another function to be executed later.

// Example:

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function message() {
    console.log("Welcome!");
}

greet("Altaf", message);

// OUTPUT:
// Hello Altaf
// Welcome!

// Callbacks are commonly used in asynchronous operations.

// 15. WHAT ARE PROMISES?

// Promise represents the eventual result of an asynchronous operation.

// Three states:

// 1. Pending   = Operation is still running.
// 2. Fulfilled = Operation completed successfully.
// 3. Rejected  = Operation failed.

// Example:

const myPromise = new Promise((resolve, reject) => {

    resolve("Data received successfully");

});

// Handle Promise:

myPromise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});

// 16. WHAT IS ASYNC/AWAIT?

// async = Declares an asynchronous function.

// await = Waits for a Promise to settle inside an async function.

// It makes asynchronous code easier to read.

// Example:

async function getData() {

    try {

        const data = await fs.promises.readFile(
            "data.txt",
            "utf8"
        );

        console.log(data);

    } catch (error) {

        console.log(error.message);

    }

}

// getData();

// IMPORTANT:
// await pauses that async function until the Promise settles.
// It does not block the entire Node.js event loop.

// 17. USE CASE IN A MERN APPLICATION

// Imagine a user requests their profile.

// STEP 1:
// React sends a GET request.

// STEP 2:
// Node.js receives the request.

// STEP 3:
// Backend queries MongoDB.

// STEP 4:
// Database operation runs asynchronously.

// STEP 5:
// Node.js can continue handling other work while waiting for the database result.

// STEP 6:
// Database returns the result.

// STEP 7:
// Backend sends JSON response to React.

// This is why asynchronous programming is important in backend development.

// 18. IMPORTANT INTERVIEW POINTS

// Synchronous = Executes sequentially and can block.

// Asynchronous = Allows other work while waiting.

// Call Stack = Tracks currently executing functions.

// Node.js APIs = Provide timers, file, network operations etc.

// Libuv = Supports event loop and asynchronous operations.

// Event Loop = Coordinates callback execution.

// Callback Queue = Holds callbacks ready for execution in the relevant event-loop phase.

// Microtask Queue = Handles Promise callbacks.

// process.nextTick() = Node.js next-tick callbacks.

// Callback = Function passed to another function.

// Promise = Represents future success or failure.

// async/await = Cleaner syntax for working with Promises.

// Blocking = Prevents other JavaScript execution while an operation is running.

// Non-blocking = Allows other work to continue while waiting for an operation.


// FINAL UNDERSTANDING

// V8 = Executes JavaScript.

// Call Stack = Executes functions.

// Node.js APIs + Libuv = Help handle asynchronous work.

// Event Loop = Coordinates callback execution.

// Callback queues + Microtasks = Hold scheduled callbacks.

// Together, these allow Node.js to handle many concurrent I/O operations efficiently.
