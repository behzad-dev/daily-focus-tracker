import { Router, Request, Response } from "express";
import { addTask, deleteTask, getAllTasks, toggleTask } from "../tasksStore";
const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.json(getAllTasks());
});

router.post("/", (req: Request, res: Response) => {
  const { title } = req.body;
  if (typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({ error: "title is required" });
  }
  const task = addTask(title);
  return res.status(201).json(task);
});

router.patch("/:id/toggle", (req: Request, res: Response) => {
  const { id } = req.params;
  const task = toggleTask(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  return res.json(task);
});
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = deleteTask(id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(204).send();
});

export default router;
