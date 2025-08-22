const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

const Student = mongoose.model("Student", studentSchema);

// POST route
app.post("/add-student", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json({ message: "Student saved successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET route to fetch all students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
