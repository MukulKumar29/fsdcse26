const express = require("express");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentDB";

// The model uses the "students" collection
const Student = mongoose.model("Student", new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true },
}));

const app = express();
app.use(express.json());

app.post("/students", async (req, res) => {
  const student = await Student.create(req.body || {});
  res.status(201).json(student);
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: req.body || {} },
    { returnDocument: "after", runValidators: true }
  );
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json({ message: "Student deleted" });
});

// Invalid data or an invalid ID ends up here
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

mongoose.connect(MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`)))
  .catch((err) => console.error("MongoDB connection failed:", err.message));
