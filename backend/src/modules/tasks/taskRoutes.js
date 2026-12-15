import Router from "express";
import taskController from "./taskController.js";
import validateBody from "#modules/tasks/middlewares/validateBody.js";
import authMiddleware from "#middlewares/authMiddleware.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "#schemas/createTaskSchema.js";
import { deleteTasksSchema } from "#schemas/deleteTasksSchema.js";

const tasksRouter = Router();

// Middleware de autenticación para todas las rutas de tareas
tasksRouter.use(authMiddleware);

// Rutas
tasksRouter.get("/", taskController.getTasks);
tasksRouter.get("/:id", taskController.getTaskByID);
tasksRouter.post("/", validateBody(createTaskSchema), taskController.postTask);
tasksRouter.post(
  "/delete",
  validateBody(deleteTasksSchema),
  taskController.deleteTasks,
);
tasksRouter.patch(
  "/:id",
  validateBody(updateTaskSchema),
  taskController.patchTask,
);
tasksRouter.delete("/", taskController.deleteTasks);
tasksRouter.delete("/:id", taskController.deleteTaskByID);

export default tasksRouter;
