import authRepository from "./authRepository.js";
import { HttpError } from "#errors/httpErrorHandler.js";

const authService = {
  login: async (user) => {
    const login = await authRepository.login(user);

    if (!login) {
      throw new HttpError(500, "Hubo un error al intentar iniciar sesión");
    }

    // Cognito exige cambiar la contraseña temporal
    if (login.challengeName === "NEW_PASSWORD_REQUIRED") {
      return {
        requiresNewPassword: true,
        challengeName: login.challengeName,
        session: login.session,
        username: login.username,
      };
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

  completeNewPassword: async (data) => {
    const login = await authRepository.completeNewPassword(data);

    if (!login) {
      throw new HttpError(500, "No se pudo completar el cambio de contraseña");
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
