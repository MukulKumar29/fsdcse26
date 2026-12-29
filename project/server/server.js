const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const mongoose = require("mongoose");

const Expense = mongoose.model("Expense", new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0.01 },
  category: { type: String, required: true, enum: ["Food", "Travel", "Bills", "Shopping", "Study", "Other"] },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
}, { timestamps: true }));

const app = express();
app.use(express.json());

app.get("/api/expenses", async (req, res) => {
  res.json(await Expense.find().sort({ date: -1, createdAt: -1 }));
});

app.post("/api/expenses", async (req, res) => {
  res.status(201).json(await Expense.create(req.body || {}));
});

app.put("/api/expenses/:id", async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, { $set: req.body || {} },
    { returnDocument: "after", runValidators: true });
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  res.json(expense);
});

app.delete("/api/expenses/:id", async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) return res.status(404).json({ error: "Expense not found" });
  res.json({ message: "Expense deleted" });
});

// Serve the built React app
app.use(express.static(path.join(__dirname, "../client/dist")));

app.use((err, req, res, next) => {
  const bad = err.name === "ValidationError" || err.name === "CastError" || err.type === "entity.parse.failed";
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ error: bad ? err.message : "Server error" });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`)))
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
