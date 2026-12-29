const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

function sendPage(res, file) {
  fs.readFile(path.join(__dirname, "views", file), "utf8", (err, html) => {
    if (err) return res.status(500).send("Could not read the page");
    res.type("html").send(html);
  });
}

app.get("/", (req, res) => sendPage(res, "index.html"));
app.get("/about", (req, res) => sendPage(res, "about.html"));
app.get("/contact", (req, res) => sendPage(res, "contact.html"));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
