import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { config } from "#infra/env.js";

const client = new DynamoDBClient({
  region: config.AWS_REGION,
});

const dynamoDB = DynamoDBDocumentClient.from(client);

export default dynamoDB;
