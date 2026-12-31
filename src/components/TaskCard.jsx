import {
  CalendarDays,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>

        <div className="task-actions">
          <button onClick={() => onEdit(task)} title="Edit task">
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3>{task.title}</h3>

      {task.description && <p>{task.description}</p>}

      <div className="task-card-bottom">
        <span className="task-date">
          <CalendarDays size={14} />
          {task.dueDate || "No due date"}
        </span>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          aria-label="Change task status"
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
    </article>
  );
}