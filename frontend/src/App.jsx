import { useEffect, useState } from 'react';
import * as api from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import StatsBar from './components/StatsBar';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks from the API on first render
  useEffect(() => {
    api
      .fetchTasks()
      .then(setTasks)
      .catch((err) => setError(err.message || 'Could not load tasks'))
      .finally(() => setLoading(false));
  }, []);

  async function handleAddTask(taskData) {
    const newTask = await api.createTask(taskData);
    setTasks((prev) => [newTask, ...prev]);
  }

  async function handleToggle(id) {
    try {
      const updated = await api.toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message || 'Could not update task');
    }
  }

  async function handleUpdate(id, updates) {
    const updated = await api.updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id) {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message || 'Could not delete task');
    }
  }

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .filter((task) =>
      task.title.toLowerCase().includes(search.trim().toLowerCase())
    );

  return (
    <div className="app">
      <header className="app__header">
        <h1>Task Manager</h1>
        <StatsBar tasks={tasks} />
      </header>

      <TaskForm onAdd={handleAddTask} />

      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
      />

      {error && <p className="app__error">{error}</p>}

      {loading ? (
        <p className="app__loading">Loading tasks…</p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          filter={filter}
          search={search}
        />
      )}
    </div>
  );
}
