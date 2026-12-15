import authRepository from "./authRepository.js";
import { HttpError } from "#errors/httpErrorHandler.js";

const authService = {
  login: async (user) => {
    const login = await authRepository.login(user);

    if (!login) {
      throw new HttpError(500, "Hubo un error al intentar iniciar sesión");
    }

    return {
      message: `Bienvenido ${login.user.email}`,
      token: login.accessToken,
      user: {
        id: login.user.id,
        email: login.user.email,
        role: login.profile.role,
        name: login.profile.name,
      },
    };
  },
};

export default authService;
