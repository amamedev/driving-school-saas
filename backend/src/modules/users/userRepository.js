import { GetCommand, ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import dynamoDB from "#infra/database/dynamoDBClient.js";
import { config } from "#infra/env.js";
import {
  CognitoIdentityProviderClient,
  AdminCreateUserCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const cognito = new CognitoIdentityProviderClient({
  region: config.AWS_REGION,
});

const userRepository = {
  // Obtener usuario por ID
  getUserById: async (userId) => {
    const { Item } = await dynamoDB.send(
      new GetCommand({
        TableName: config.DYNAMODB_TABLES.USERS,
        Key: { userId },
      }),
    );

    return Item ?? null;
  },

  // Obtener todos los usuarios
  getUsers: async () => {
    const { Items } = await dynamoDB.send(
      new ScanCommand({
        TableName: config.DYNAMODB_TABLES.USERS,
      }),
    );

    return Items ?? [];
  },

  // Crear usuario
  createUser: async ({ name, email }) => {
    // Crear usuario en Cognito
    const response = await cognito.send(
      new AdminCreateUserCommand({
        UserPoolId: config.COGNITO_USER_POOL_ID,
        Username: email,
        UserAttributes: [
          { Name: "email", Value: email },
          { Name: "name", Value: name },
        ],
        DesiredDeliveryMediums: ["EMAIL"],
      }),
    );

    const userId = response.User.Attributes.find(
      (attribute) => attribute.Name === "sub",
    )?.Value;

    if (!userId) {
      throw new Error("Cognito no ha devuelto el identificador del usuario");
    }

    // Crear perfil en DynamoDB
    const profile = {
      userId,
      name,
      email,
      role: "user",
    };

    await dynamoDB.send(
      new PutCommand({
        TableName: config.DYNAMODB_TABLES.USERS,
        Item: profile,
        ConditionExpression: "attribute_not_exists(userId)",
      }),
    );

    return profile;
  },
};

export default userRepository;
