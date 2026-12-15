import { GetCommand } from "@aws-sdk/lib-dynamodb";
import dynamoDB from "#infra/database/dynamoDBClient.js";
import { config } from "#infra/env.js";

const userRepository = {
  getUserById: async (userId) => {
    const { Item } = await dynamoDB.send(
      new GetCommand({
        TableName: config.DYNAMODB_TABLES.USERS,
        Key: { userId },
      }),
    );

    return Item ?? null;
  },
};

export default userRepository;
