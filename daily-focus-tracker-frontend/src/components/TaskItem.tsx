import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const createdDate = new Date(task.createdAt);

  const timeLabel = createdDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const isSameDay =
    createdDate.toDateString() === new Date().toDateString();

  const createdLabel = isSameDay
    ? `Added at ${timeLabel}`
    : `Added on ${createdDate.toLocaleDateString()} ${timeLabel}`;

  return (
    <li className="task-item">
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
        />
        <div className="task-text">
          <span
            className={task.completed ? "task-title completed" : "task-title"}
          >
            {task.title}
          </span>
          <div className="task-meta">
            <small className="task-meta-text">{createdLabel}</small>
          </div>
        </div>
      </label>
      <button className="delete-button" onClick={onDelete}>
        ✕
      </button>
    </li>
  );
}
