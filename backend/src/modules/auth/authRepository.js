import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import { CognitoJwtVerifier } from "aws-jwt-verify";

import { config } from "#infra/env.js";
import userRepository from "#modules/users/userRepository.js";

const cognito = new CognitoIdentityProviderClient({
  region: config.AWS_REGION,
});

const idTokenVerifier = CognitoJwtVerifier.create({
  userPoolId: config.COGNITO_USER_POOL_ID,
  tokenUse: "id",
  clientId: config.COGNITO_CLIENT_ID,
});

const authRepository = {
  login: async ({ email, password }) => {
    const command = new InitiateAuthCommand({
      AuthFlow: "USER_PASSWORD_AUTH",
      ClientId: config.COGNITO_CLIENT_ID,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    });

    const response = await cognito.send(command);

    if (response.ChallengeName === "NEW_PASSWORD_REQUIRED") {
      return {
        challengeName: response.ChallengeName,
        session: response.Session,
        username: email,
      };
    }

    const { AccessToken, IdToken, RefreshToken } =
      response.AuthenticationResult ?? {};

    if (!AccessToken || !IdToken) {
      throw new Error("Cognito no ha devuelto los tokens de autenticación");
    }

    // Verificamos el ID token y obtenemos la identidad del usuario.
    const payload = await idTokenVerifier.verify(IdToken);

    // Recuperamos su perfil almacenado en DynamoDB.
    const profile = await userRepository.getUserById(payload.sub);

    if (!profile) {
      throw new Error("No se ha encontrado el perfil del usuario");
    }

    return {
      accessToken: AccessToken,
      refreshToken: RefreshToken,
      user: {
        id: payload.sub,
        email: payload.email,
      },
      profile,
    };
  },

  completeNewPassword: async ({ username, newPassword, session }) => {
    const command = new RespondToAuthChallengeCommand({
      ClientId: config.COGNITO_CLIENT_ID,
      ChallengeName: "NEW_PASSWORD_REQUIRED",
      Session: session,
      ChallengeResponses: {
        USERNAME: username,
        NEW_PASSWORD: newPassword,
      },
    });

    const response = await cognito.send(command);

    const { AccessToken, IdToken, RefreshToken } =
      response.AuthenticationResult ?? {};

    if (!AccessToken || !IdToken) {
      throw new Error("No se pudieron obtener los tokens de autenticación");
    }

    // Verificar identidad y recuperar perfil
    const payload = await idTokenVerifier.verify(IdToken);
    const profile = await userRepository.getUserById(payload.sub);

    if (!profile) {
      throw new Error("No se ha encontrado el perfil del usuario");
    }

    return {
      accessToken: AccessToken,
      refreshToken: RefreshToken,
      user: {
        id: payload.sub,
        email: payload.email,
      },
      profile,
    };
  },
};

export default authRepository;
