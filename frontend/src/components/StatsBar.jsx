export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;

  return (
    <div className="stats-bar">
      <span>
        <strong>{active}</strong> active
      </span>
      <span className="stats-bar__divider">·</span>
      <span>
        <strong>{completed}</strong> completed
      </span>
      <span className="stats-bar__divider">·</span>
      <span>
        <strong>{total}</strong> total
      </span>
    </div>
  );
}
