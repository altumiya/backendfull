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