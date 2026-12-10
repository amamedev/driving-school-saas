import Router from "express";
import taskController from "./taskController.js";
import validateBody from "#modules/tasks/middlewares/validateBody.js";
import validateQuery from "#modules/tasks/middlewares/validateQuery.js";
import authMiddleware from "#middlewares/authMiddleware.js";
import { createTaskSchema } from "#schemas/createTaskSchema.js";
import { querySchema } from "#schemas/querySchema.js";
import { deleteTasksSchema } from "#schemas/deleteTasksSchema.js";

const tasksRouter = Router();

// Middleware de autenticación para todas las rutas de tareas
tasksRouter.use(authMiddleware);

// Rutas
tasksRouter.get("/", validateQuery(querySchema), taskController.getTasks);
tasksRouter.get("/:id", taskController.getTaskByID);
tasksRouter.post("/", validateBody(createTaskSchema), taskController.postTask);
tasksRouter.post(
  "/delete",
  validateBody(deleteTasksSchema),
  taskController.deleteTasks,
);
tasksRouter.patch(
  "/:id",
  validateBody(createTaskSchema),
  taskController.patchTask,
);
tasksRouter.delete("/", taskController.deleteTasks);
tasksRouter.delete("/:id", taskController.deleteTaskByID);

export default tasksRouter;
