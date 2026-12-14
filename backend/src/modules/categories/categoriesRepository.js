import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import dynamoDB from "#infra/database/dynamoDBClient.js";

const categoriesRepository = {
  getCategories: async () => {
    const command = new ScanCommand({
      TableName: "categorias",
    });

    const { Items } = await dynamoDB.send(command);

    return Items || [];
  },
};

export default categoriesRepository;
