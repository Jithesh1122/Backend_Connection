const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Prepare internship report",
    category: "Documentation",
    status: "pending"
  },
  {
    id: 2,
    title: "Fix login API response",
    category: "Backend",
    status: "done"
  }
];

let nextId = 3;

app.get("/api/tasks", (_req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title, category } = req.body;

  if (!title || !category) {
    return res.status(400).json({ message: "title and category are required" });
  }

  const task = {
    id: nextId++,
    title: String(title).trim(),
    category: String(category).trim(),
    status: "pending"
  };

  if (!task.title || !task.category) {
    return res.status(400).json({ message: "title and category cannot be empty" });
  }

  tasks.push(task);
  return res.status(201).json({ message: "Task added successfully", task });
});

app.patch("/api/tasks/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = task.status === "pending" ? "done" : "pending";
  return res.json({ message: "Task status updated", task });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const initialLength = tasks.length;
  tasks = tasks.filter((item) => item.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
