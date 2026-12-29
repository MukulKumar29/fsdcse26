const fs = require("fs");

console.log("1. Start (synchronous)");

process.nextTick(() => console.log("3. process.nextTick"));

// Reading this file puts us inside an I/O callback,
// where setImmediate always runs before setTimeout
fs.readFile(__filename, () => {
  console.log("4. File read (I/O callback)");

  setTimeout(() => console.log("7. setTimeout"), 0);
  setImmediate(() => console.log("6. setImmediate"));
  process.nextTick(() => console.log("5. process.nextTick inside I/O"));
});

console.log("2. End (synchronous)");
