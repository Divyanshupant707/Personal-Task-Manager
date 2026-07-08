import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onUpdate, onDelete, filter, search }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        {search ? (
          <p>No tasks match "{search}".</p>
        ) : filter === 'completed' ? (
          <p>No completed tasks yet. Finish something!</p>
        ) : filter === 'active' ? (
          <p>Nothing active right now. Nice work.</p>
        ) : (
          <p>No tasks yet. Add your first one above.</p>
        )}
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
