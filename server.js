// server14.js
const express = require("express");
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://jhansirambha:J05%407@collegetalenthub.47hm9a4.mongodb.net/student");

const Student = mongoose.model("Student", new mongoose.Schema({ name: String, age: Number }));

const app = express();

app.get("/students", async (req, res) => {
  const { page = 1, limit = 5, name } = req.query;
  const filter = name ? { name: new RegExp(name, "i") } : {};
  const students = await Student.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json(students);
});

app.listen(3000, () => console.log("Pagination API running..."));
