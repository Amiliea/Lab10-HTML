export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div>
          <span className={`task-text ${task.completed ? 'completed' : ''}`}>
            {task.text}
          </span>
          {task.dueDate && (
            <span className="task-date">Срок: {task.dueDate}</span>
          )}
        </div>
      </div>
      <button 
        className="delete-btn" 
        onClick={() => onDelete(task.id)}
      >
        Удалить
      </button>
    </div>
  );
}