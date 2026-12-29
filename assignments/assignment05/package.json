const express = require("express");
const mongoose = require("mongoose");
const c = require("../controllers/studentController");

const router = express.Router();

router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid student ID" });
  next();
});

router.route("/").post(c.createStudent).get(c.getStudents);
router.route("/:id").get(c.getStudent).put(c.updateStudent).delete(c.deleteStudent);

module.exports = router;
