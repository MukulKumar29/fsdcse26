const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Laptop", category: "electronics", price: 55000, quantity: 10 },
  { id: 2, name: "Headphones", category: "electronics", price: 2000, quantity: 25 },
  { id: 3, name: "Notebook", category: "stationery", price: 60, quantity: 200 },
];
let nextId = 4;

// Returns an error message, or null if the data is valid
function validate(body = {}) {
  const { name, category, price, quantity } = body;
  if (typeof name !== "string" || !name.trim()) return "name is required";
  if (typeof category !== "string" || !category.trim()) return "category is required";
  if (typeof price !== "number" || price < 0) return "price must be a non-negative number";
  if (!Number.isInteger(quantity) || quantity < 0) return "quantity must be a non-negative integer";
  return null;
}

const notFound = (res, id) =>
  res.status(404).json({ error: `Product with ID ${id} not found` });

// Display all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Filter products by category
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const result = products.filter((p) => p.category.toLowerCase() === category);
  if (result.length === 0) {
    return res.status(404).json({ error: `Category '${req.params.category}' not found` });
  }
  res.json(result);
});

// Display a particular product
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return notFound(res, req.params.id);
  res.json(product);
});

// Add a new product
app.post("/products", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const { name, category, price, quantity } = req.body;
  const product = { id: nextId++, name, category, price, quantity };
  products.push(product);
  res.status(201).json(product);
});

// Update an existing product
app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return notFound(res, req.params.id);

  // Fields not sent in the body keep their old values
  const updated = { ...product, ...req.body, id: product.id };
  const error = validate(updated);
  if (error) return res.status(400).json({ error });

  const { name, category, price, quantity } = updated;
  Object.assign(product, { name, category, price, quantity });
  res.json(product);
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return notFound(res, req.params.id);

  const [deleted] = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
