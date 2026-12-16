import { HttpError } from "#errors/httpErrorHandler.js";
import userRepository from "./userRepository.js";

const userService = {
  getUsers: async (currentUser) => {
    // Lógica para obtener usuarios
    if (currentUser.role !== "admin") {
      throw new HttpError(403, "Usuario no autorizado");
    }
    return userRepository.getUsers();
  },

  signup: async (userData, currentUser) => {
    // Lógica para crear usuario
    if (currentUser.role !== "admin") {
      throw new HttpError(403, "Usuario no autorizado");
    }

    const { name, email, role = "user" } = userData;

    if (!name || !email) {
      throw new HttpError(400, "Nombre y email son obligatorios");
    }

    if (!["user", "admin"].includes(role)) {
      throw new HttpError(400, "Rol de usuario no válido");
    }

    return userRepository.createUser({ name, email, role });
  },
};

export default userService;
