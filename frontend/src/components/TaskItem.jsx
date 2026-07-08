import { useState } from 'react';

// Returns true if the given date string is before today (and not empty).
function isOverdue(dueDate) {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  return due < today;
}

function formatDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [dueDate, setDueDate] = useState(task.dueDate || '');
  const [error, setError] = useState('');

  const overdue = !task.completed && isOverdue(task.dueDate);

  function startEditing() {
    setTitle(task.title);
    setDescription(task.description || '');
    setDueDate(task.dueDate || '');
    setError('');
    setIsEditing(true);
  }

  async function handleSave() {
    if (!title.trim()) {
      setError('Title cannot be empty');
      return;
    }

    try {
      await onUpdate(task.id, {
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
      });
      setIsEditing(false);
    } catch (err) {
      setError(err.message || 'Could not save changes');
    }
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This cannot be undone.`
    );
    if (confirmed) {
      onDelete(task.id);
    }
  }

  if (isEditing) {
    return (
      <li className="task-item task-item--editing">
        <div className="task-item__edit-fields">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Edit title"
            autoFocus
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Description (optional)"
            aria-label="Edit description"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Edit due date"
          />
        </div>
        {error && <p className="task-form__error">{error}</p>}
        <div className="task-item__actions">
          <button className="btn btn--primary" onClick={handleSave}>
            Save
          </button>
          <button className="btn" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`task-item ${task.completed ? 'task-item--done' : ''} ${overdue ? 'task-item--overdue' : ''}`}>
      <input
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="task-item__content">
        <p className="task-item__title">{task.title}</p>
        {task.description && (
          <p className="task-item__description">{task.description}</p>
        )}
        {task.dueDate && (
          <p className="task-item__due">
            {overdue ? 'Overdue: ' : 'Due: '}
            {formatDate(task.dueDate)}
          </p>
        )}
      </div>
      <div className="task-item__actions">
        <button className="btn" onClick={startEditing}>
          Edit
        </button>
        <button className="btn btn--danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}
