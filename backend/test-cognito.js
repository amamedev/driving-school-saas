import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
} from "@aws-sdk/client-cognito-identity-provider";

import { config } from "#infra/env.js";

const client = new CognitoIdentityProviderClient({
  region: config.AWS_REGION,
});

const username = process.env.COGNITO_TEST_EMAIL;
const password = process.env.COGNITO_TEST_PASSWORD;

const loginResponse = await client.send(
  new InitiateAuthCommand({
    AuthFlow: "USER_PASSWORD_AUTH",
    ClientId: config.COGNITO_CLIENT_ID,
    AuthParameters: {
      USERNAME: username,
      PASSWORD: password,
    },
  }),
);

let response = loginResponse;

if (loginResponse.ChallengeName === "NEW_PASSWORD_REQUIRED") {
  response = await client.send(
    new RespondToAuthChallengeCommand({
      ClientId: config.COGNITO_CLIENT_ID,
      ChallengeName: "NEW_PASSWORD_REQUIRED",
      Session: loginResponse.Session,
      ChallengeResponses: {
        USERNAME: username,
        NEW_PASSWORD: password,
      },
    }),
  );
}

if (!response.AuthenticationResult) {
  console.log("Autenticación pendiente:", response.ChallengeName);
  process.exit(1);
}

const accessToken = response.AuthenticationResult.AccessToken;

const meResponse = await fetch("http://localhost:5000/saas-api/v1/auth/me", {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});

const meData = await meResponse.json();

console.log("Respuesta de /auth/me:");
console.log("Status:", meResponse.status);
console.log(meData);
console.log(accessToken);
