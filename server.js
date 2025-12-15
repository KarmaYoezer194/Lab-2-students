const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Fix for handling URL-encoded data

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Teya", email: "Teya@gmail.com", phone: "1234455", gpa: 3.8 },
  { id: 2, name: "Robert",email: "Robert@gmail.com",phone: "1234455",
    gpa: 3.9,
  },
  { id: 3, name: "Aung", email: "Aung@gmail.com", phone: "1234455", gpa: 4 },
  { id: 4, name: "Ken", email: "Ken@gmail.com", phone: "1234455", gpa: 4 },
  { id: 5, name: "Vive", email: "Vive@gmail.com", phone: "1234455", gpa: 3.76 },
  { id: 6, name: "Pang", email: "Pang@gmail.com", phone: "1234455", gpa: 3.97 },
  { id: 7, name: "Gus", email: "Gus@gmail.com", phone: "1234455", gpa: 3.88 },
  {
    id: 8,
    name: "Karma",
    email: "Karma@gmail.com",
    phone: "1234455",
    gpa: 3.8,
  },
  {
    id: 9,
    name: "Sonam",
    email: "Sonam@gmail.com",
    phone: "1234455",
    gpa: 3.2,
  },
];

app.get("/", (req, res) => {
  res.send("Welcome To My page!!!");
});

app.get("/api/students", (req, res) => {
  res.send(students);
});

app.get("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const students = student_data.find((p) => p.id === studentId);

  if (students) {
    res.json(students);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});


app.post("/api/students", (req, res) => {
  const newStudent = req.body;
  newStudent.id = students.length ? students[students.length - 1].id + 1 : 1;
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((p) => p.id === studentId);

  if (studentIndex !== -1) {
    students[studentIndex] = { id: studentId, ...req.body };
    res.json(students[studentIndex]);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});

app.delete("/api/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((p) => p.id === studentId);
  if (studentIndex !== -1) {
    const deletedStudent = students.splice(studentIndex, 1);
    res.json(deletedStudent[0]);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT} at http://localhost:${PORT}/ `);
});
