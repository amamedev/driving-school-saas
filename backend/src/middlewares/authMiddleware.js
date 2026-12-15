import { CognitoJwtVerifier } from "aws-jwt-verify";
import userRepository from "../modules/users/userRepository.js";
import { config } from "#infra/env.js";

const verifier = CognitoJwtVerifier.create({
  userPoolId: config.COGNITO_USER_POOL_ID,
  tokenUse: "access",
  clientId: config.COGNITO_CLIENT_ID,
});

const authMiddleware = async (req, res, next) => {
  try {
    console.log(req.headers.authorization);
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Acceso no autorizado",
      });
    }

    const token = authHeader.split(" ")[1];

    const payload = await verifier.verify(token);

    const user = await userRepository.getUserById(payload.sub);

    if (!user) {
      return res.status(401).json({
        message: "Perfil de usuario no encontrado",
      });
    }

    req.user = {
      id: payload.sub,
      email: user.email,
      profileID: user.userId,
      role: user.role,
      name: user.name,
    };

    next();
  } catch (error) {
    console.error("Error de autenticación:", error.message);

    return res.status(401).json({
      message: "Acceso no autorizado",
    });
  }
};

export default authMiddleware;
