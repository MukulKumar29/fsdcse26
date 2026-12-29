const Student = require("../models/Student");

const notFound = (res) => res.status(404).json({ error: "Student not found" });

exports.createStudent = async (req, res) => {
  const student = await Student.create(req.body || {});
  res.status(201).json(student);
};

exports.getStudents = async (req, res) => {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const minAge = Number(req.query.minAge);
    if (Number.isNaN(minAge)) return res.status(400).json({ error: "minAge must be a number" });
    filter.age = { $gte: minAge };
  }
  res.json(await Student.find(filter));
};

exports.getStudent = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return notFound(res);
  res.json(student);
};

exports.updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: req.body || {} },
    { returnDocument: "after", runValidators: true }
  );
  if (!student) return notFound(res);
  res.json(student);
};

exports.deleteStudent = async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return notFound(res);
  res.json({ message: "Student deleted", student });
};
