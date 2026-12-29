const EventEmitter = require("events");

// A fake button that behaves like a DOM element
class Button extends EventEmitter {
  addEventListener(type, handler) {
    this.on(type, handler);
  }
  removeEventListener(type, handler) {
    this.off(type, handler);
  }
  dispatchEvent(type) {
    this.emit(type, { type, target: "button" });
  }
}

const button = new Button();
const onClick = (event) => console.log(`${event.type} event on ${event.target}`);

button.addEventListener("click", onClick);
button.addEventListener("mouseover", (event) => console.log(`${event.type} event on ${event.target}`));
button.once("focus", () => console.log("focus handled only once"));

button.dispatchEvent("click");
button.dispatchEvent("mouseover");
button.dispatchEvent("focus");
button.dispatchEvent("focus"); // no output

button.removeEventListener("click", onClick);
button.dispatchEvent("click"); // no output
console.log("Done");
