export default function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <p>
        Всего задач: <strong>{total}</strong> • 
        Выполнено: <strong>{completed}</strong> • 
        Осталось: <strong>{pending}</strong>
      </p>
    </div>
  );
}