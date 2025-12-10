import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="task-item">
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
        />
        <span
          className={task.completed ? "task-title completed" : "task-title"}
        >
          {task.title}
        </span>
      </label>
      <button className="delete-button" onClick={onDelete}>
        ✕
      </button>
    </li>
  );
}
