import axios from "axios";
import type { Task } from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const client = axios.create({
  baseURL: API_BASE_URL,
});

export async function getTasks(): Promise<Task[]> {
  const response = await client.get<Task[]>("/api/tasks");
  return response.data;
}

export async function createTask(title: string): Promise<Task> {
  const response = await client.post<Task>("/api/tasks", { title });
  return response.data;
}

export async function toggleTask(id: string): Promise<Task> {
  const response = await client.patch<Task>(`/api/tasks/${id}/toggle`);
  return response.data;
}

export async function deleteTaskApi(id: string): Promise<void> {
  await client.delete(`/api/tasks/${id}`);
}
