const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", (name) => console.log(`Hello, ${name}! Welcome.`));
emitter.on("exit", () => console.log("Goodbye! Exiting the program."));

emitter.emit("greet", "Student");
emitter.emit("exit");
