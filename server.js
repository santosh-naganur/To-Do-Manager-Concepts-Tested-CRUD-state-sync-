const express = require('express');
const app = express();
app.use(express.json());

let tasks = [];
let id = 1;

// Create task
app.post('/tasks', (req, res) => {
    const task = {
        id: id++,
        title: req.body.title,
        description: req.body.description,
        completed: false
    };
    tasks.push(task);
    res.json(task);
});

// List tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Mark complete
app.post('/tasks/:taskId/complete', (req, res) => {
    const task = tasks.find(t => t.id == req.params.taskId);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }
    task.completed = true;
    res.json(task);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
