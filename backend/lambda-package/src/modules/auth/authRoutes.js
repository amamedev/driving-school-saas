import Router from "express";
import authController from "./authController.js";
import validateLogin from "./middlewares/validateLogin.js";
import authMiddleware from "#middlewares/authMiddleware.js";
import { loginSchema } from "#schemas/loginSchema.js";
import { completeNewPasswordSchema } from "#schemas/completeNewPasswordSchema.js";
import validateBody from "#modules/tasks/middlewares/validateBody.js";

// Creación del router de autenticación
const authRouter = Router();

// Rutas de autenticación
authRouter.get("/me", authMiddleware, authController.getMe);
authRouter.post("/login", validateLogin(loginSchema), authController.login);
authRouter.post(
  "/change-password",
  validateBody(completeNewPasswordSchema),
  authController.completeNewPassword,
);

export default authRouter;
