const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let tasks = [
    { id: 1, title: "Learn HTML", completed: false },
    { id: 2, title: "Learn JavaScript", completed: false }
];

let nextId = 3;

// GET - Fetch all tasks
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// POST - Add new task
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT - Update task
app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    if (typeof req.body.title === "string" && req.body.title.trim()) {
        task.title = req.body.title.trim();
    }

    if (typeof req.body.completed === "boolean") {
        task.completed = req.body.completed;
    }

    res.json(task);
});

// DELETE - Delete task
app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const taskExists = tasks.some(t => t.id === id);

    if (!taskExists) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks = tasks.filter(t => t.id !== id);

    res.json({
        message: "Task deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});