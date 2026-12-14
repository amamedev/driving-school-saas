import dotenv from "dotenv";

dotenv.config();

export const config = {
  PORT: process.env.PORT || 5000,

  AWS_REGION: process.env.AWS_REGION || "us-east-1",

  DYNAMODB_TABLES: {
    USERS: process.env.DYNAMODB_USERS_TABLE || "Usuarios",
    TASKS: process.env.DYNAMODB_TASKS_TABLE || "tareas",
    CATEGORIES: process.env.DYNAMODB_CATEGORIES_TABLE || "categorias",
  },
};
