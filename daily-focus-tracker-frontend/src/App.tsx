import { useState } from "react";
import type { FormEvent } from "react";

import "./App.css";
import { useTasks } from "./hooks/useTasks";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";

function App() {
  const [newTitle, setNewTitle] = useState("");
  const {
    tasks,
    initialLoading,
    loading,
    error,
    addTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    await addTask(trimmed);
    setNewTitle("");
  };

  const handleToggleTask = (id: string) => {
    void toggleTask(id);
  };

  const handleDeleteTask = (id: string) => {
    void deleteTask(id);
  };

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="app-root">
      <div className="card">
        <h1 className="title">Daily Focus Tracker</h1>
        <p className="subtitle">
          Decide what you’ll focus on today and mark it done.
        </p>

        <TaskInput
          value={newTitle}
          onChange={setNewTitle}
          onSubmit={handleSubmit}
          disabled={loading}
        />

        {initialLoading ? (
          <p className="info-text">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        <div className="summary">
          <span>
            {completedCount} of {tasks.length} tasks completed
          </span>
        </div>

        {error && <p className="error-text">{error}</p>}
      </div>
    </div>
  );
}

export default App;
