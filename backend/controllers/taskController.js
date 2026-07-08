const { randomUUID } = require('crypto');
const { readTasks, writeTasks } = require('../utils/fileStore');

// GET /api/tasks
// Returns all tasks, sorted by creation date (newest first).
function getAllTasks(req, res) {
  const tasks = readTasks();
  const sorted = [...tasks].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(sorted);
}

// POST /api/tasks
// Creates a new task. Title is required; description and dueDate are optional.
function createTask(req, res) {
  const { title, description, dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const tasks = readTasks();

  const newTask = {
    id: randomUUID(),
    title: title.trim(),
    description: description ? description.trim() : '',
    dueDate: dueDate || null,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
}

// PUT /api/tasks/:id
// Updates a task's title, description, dueDate and/or completed status.
function updateTask(req, res) {
  const { id } = req.params;
  const { title, description, dueDate, completed } = req.body;

  const tasks = readTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (title !== undefined) {
    if (!title.trim()) {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    task.description = description.trim();
  }

  if (dueDate !== undefined) {
    task.dueDate = dueDate || null;
  }

  if (completed !== undefined) {
    task.completed = Boolean(completed);
  }

  writeTasks(tasks);
  res.json(task);
}

// PATCH /api/tasks/:id/toggle
// Flips the completed status of a task.
function toggleTask(req, res) {
  const { id } = req.params;

  const tasks = readTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  writeTasks(tasks);
  res.json(task);
}

// DELETE /api/tasks/:id
function deleteTask(req, res) {
  const { id } = req.params;

  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [removed] = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json(removed);
}

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};
