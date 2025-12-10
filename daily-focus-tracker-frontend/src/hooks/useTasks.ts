import { useEffect, useState } from "react";
import type { Task } from "../types";
import {
  getTasks,
  createTask,
  toggleTask as apiToggleTask,
  deleteTaskApi,
} from "../api/tasksApi";

interface UseTasksResult {
  tasks: Task[];
  initialLoading: boolean;
  loading: boolean;
  error: string | null;
  addTask: (title: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setInitialLoading(true);
        setError(null);
        const data = await getTasks();
        setTasks(data);
      } catch (e) {
        console.error(e);
        setError("Could not load tasks. Please try again.");
      } finally {
        setInitialLoading(false);
      }
    };

    void load();
  }, []);

  const addTask = async (title: string) => {
    try {
      setLoading(true);
      setError(null);
      const task = await createTask(title);
      setTasks((prev) => [...prev, task]);
    } catch (e) {
      console.error(e);
      setError("Could not add task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (id: string) => {
    try {
      setError(null);
      const updated = await apiToggleTask(id);
      setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
    } catch (e) {
      console.error(e);
      setError("Could not toggle task. Please try again.");
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setError(null);
      await deleteTaskApi(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (e) {
      console.error(e);
      setError("Could not delete task. Please try again.");
    }
  };

  return {
    tasks,
    initialLoading,
    loading,
    error,
    addTask,
    toggleTask,
    deleteTask,
  };
}
