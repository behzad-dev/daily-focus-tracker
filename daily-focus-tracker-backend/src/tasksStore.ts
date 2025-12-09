import { Task } from "./types";

let tasks: Task[] = [];

export function getAllTasks(): Task[] {
  return tasks;
}

export function addTask(title: string): Task {
  const newTask: Task = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
}

export function toggleTask(id: string): Task | null {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.completed = !task.completed;
  return task;
}
export function deleteTask(id: string): boolean {
  const prevLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length !== prevLength;
}
