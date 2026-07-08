import { useState } from 'react';

// Form for creating a new task. Title is required; description and
// due date are optional. Calls onAdd with the new task data and
// resets itself on success.
export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await onAdd({
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate || null,
      });
      // Reset the form after a successful add
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (err) {
      setError(err.message || 'Could not add task');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          type="text"
          className="task-form__title"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Task title"
        />
        <input
          type="date"
          className="task-form__date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
        />
        <button type="submit" className="task-form__submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add task'}
        </button>
      </div>
      <textarea
        className="task-form__description"
        placeholder="Add a description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        aria-label="Task description"
      />
      {error && <p className="task-form__error">{error}</p>}
    </form>
  );
}
