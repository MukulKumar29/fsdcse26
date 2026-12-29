const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let books = [
  { id: 1, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", category: "Biography", year: 1999 },
  { id: 2, title: "Let Us C", author: "Yashavant Kanetkar", category: "Programming", year: 1990 },
];
let nextId = 3;

function read(body = {}) {
  const title = String(body.title || "").trim();
  const author = String(body.author || "").trim();
  const category = String(body.category || "").trim();
  const year = Number(body.year);
  if (!title || !author || !category || !Number.isInteger(year) || year < 1) return null;
  return { title, author, category, year };
}

const invalid = { error: "Enter a title, author, category and a valid year" };

app.get("/books", (req, res) => res.json(books));

app.post("/books", (req, res) => {
  const data = read(req.body);
  if (!data) return res.status(400).json(invalid);
  const book = { id: nextId++, ...data };
  books.push(book);
  res.status(201).json(book);
});

app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  const data = read(req.body);
  if (!data) return res.status(400).json(invalid);
  Object.assign(book, data);
  res.json(book);
});

app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  books.splice(index, 1);
  res.json({ message: "Book deleted" });
});

app.listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
