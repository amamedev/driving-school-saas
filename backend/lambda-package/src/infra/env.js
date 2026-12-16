import dotenv from "dotenv";

dotenv.config();

export const config = {
  PORT: process.env.PORT || 5000,

  AWS_REGION: process.env.AWS_REGION || "us-east-1",

  DYNAMODB_TABLES: {
    USERS: process.env.DYNAMODB_USERS_TABLE || "usuarios",
    TASKS: process.env.DYNAMODB_TASKS_TABLE || "tareas",
    CATEGORIES: process.env.DYNAMODB_CATEGORIES_TABLE || "categorias",
  },

  COGNITO_USER_POOL_ID: process.env.COGNITO_USER_POOL_ID,
  COGNITO_CLIENT_ID: process.env.COGNITO_CLIENT_ID,
};
