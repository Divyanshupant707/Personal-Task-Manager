const fs = require('fs');
const path = require('path');

// Allow overriding the data file location (used by tests so they don't
// touch the real data file).
const DATA_FILE = process.env.TASKS_FILE || path.join(__dirname, '..', 'data', 'tasks.json');

// Read all tasks from the JSON file.
// Returns an empty array if the file doesn't exist yet or is empty/corrupt.
function readTasks() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    if (!raw.trim()) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read tasks file, starting with empty list:', err.message);
    return [];
  }
}

// Persist the full list of tasks back to the JSON file.
function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

module.exports = { readTasks, writeTasks };
