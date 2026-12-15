import {
  PutCommand,
  GetCommand,
  ScanCommand,
  QueryCommand,
  UpdateCommand,
  DeleteCommand,
  BatchWriteCommand,
} from "@aws-sdk/lib-dynamodb";

import dynamoDB from "#infra/database/dynamoDBClient.js";
import { config } from "#infra/env.js";
import { HttpError } from "#errors/httpErrorHandler.js";

const TABLE_NAME = config.DYNAMODB_TABLES.TASKS;

const taskRepository = {
  // Crear tarea
  addTask: async (newTask) => {
    const task = {
      ...newTask,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };

    if (task.assigned_to === null) {
      delete task.assigned_to;
    }

    await dynamoDB.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: task,
      }),
    );

    return task;
  },

  // Obtener todas las tareas
  getTasks: async () => {
    const { Items = [] } = await dynamoDB.send(
      new ScanCommand({
        TableName: TABLE_NAME,
      }),
    );

    return Items;
  },

  // Obtener tareas asignadas a un usuario
  getTasksByUser: async (userId) => {
    const { Items = [] } = await dynamoDB.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: "assigned_to-index",
        KeyConditionExpression: "assigned_to = :userId",
        ExpressionAttributeValues: {
          ":userId": userId,
        },
      }),
    );

    return Items;
  },

  // Obtener tarea por ID
  getTaskByID: async (id) => {
    const { Item } = await dynamoDB.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { id },
      }),
    );

    return Item ?? null;
  },

  // Actualizar tarea
  patchTask: async (id, changes) => {
    const fields = Object.keys(changes).filter(
      (field) => changes[field] !== undefined,
    );

    if (fields.length === 0) {
      throw new HttpError(400, "No hay campos para actualizar");
    }

    const updateExpression = fields
      .map((field) => `#${field} = :${field}`)
      .join(", ");

    const expressionAttributeNames = Object.fromEntries(
      fields.map((field) => [`#${field}`, field]),
    );

    const expressionAttributeValues = Object.fromEntries(
      fields.map((field) => [`:${field}`, changes[field]]),
    );

    const { Attributes } = await dynamoDB.send(
      new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: `SET ${updateExpression}`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ConditionExpression: "attribute_exists(id)",
        ReturnValues: "ALL_NEW",
      }),
    );

    return Attributes;
  },

  // Eliminar varias tareas
  deleteTasks: async (ids) => {
    const deletedTasks = [];

    for (let i = 0; i < ids.length; i += 25) {
      const batch = ids.slice(i, i + 25);

      const response = await dynamoDB.send(
        new BatchWriteCommand({
          RequestItems: {
            [TABLE_NAME]: batch.map((id) => ({
              DeleteRequest: {
                Key: { id },
              },
            })),
          },
        }),
      );

      if (response.UnprocessedItems?.[TABLE_NAME]?.length) {
        throw new HttpError(500, "No se pudieron eliminar todas las tareas");
      }

      deletedTasks.push(...batch);
    }

    return deletedTasks;
  },

  // Eliminar tarea por ID
  deleteTaskByID: async (id) => {
    const { Attributes } = await dynamoDB.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id },
        ConditionExpression: "attribute_exists(id)",
        ReturnValues: "ALL_OLD",
      }),
    );

    return Attributes ?? null;
  },
};

export default taskRepository;
