const fs = require("fs/promises");
const path = require("path");

const file = path.join(__dirname, "sample.txt");

async function main() {
  try {
    // Create
    await fs.writeFile(file, "Hello from Node.js\n");
    console.log("1. File created");

    // Read
    console.log("2. File content:");
    console.log(await fs.readFile(file, "utf8"));

    // Update
    await fs.appendFile(file, "This line was added later\n");
    console.log("3. File updated:");
    console.log(await fs.readFile(file, "utf8"));

    // Delete
    await fs.unlink(file);
    console.log("4. File deleted");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
