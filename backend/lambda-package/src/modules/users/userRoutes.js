import { Router } from "express";
import authMiddleware from "#middlewares/authMiddleware.js";
import userController from "./userController.js";
import { createUserSchema } from "#schemas/createUserSchema.js";
import validateBody from "#modules/tasks/middlewares/validateBody.js";

const usersRouter = Router();

usersRouter.use(authMiddleware);

usersRouter.get("/", userController.getUsers);
usersRouter.post(
  "/signup",
  validateBody(createUserSchema),
  userController.signup,
);

export default usersRouter;
