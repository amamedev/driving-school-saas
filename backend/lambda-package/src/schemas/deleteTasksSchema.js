import { z } from "zod";

export const deleteTasksSchema = z.array(z.string().uuid()).min(1);
