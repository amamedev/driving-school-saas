import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import dynamoDB from "#infra/database/dynamoDBClient.js";
import { config } from "#infra/env.js";

const categoriesRepository = {
  getCategories: async () => {
    const command = new ScanCommand({
      TableName: config.DYNAMODB_TABLES.CATEGORIES,
    });

    const { Items } = await dynamoDB.send(command);

    return Items || [];
  },
};

export default categoriesRepository;
