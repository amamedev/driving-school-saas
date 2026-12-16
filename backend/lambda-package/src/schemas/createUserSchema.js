import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es obligatorio")
    .max(30, "El nombre debe tener menos de 30 caracteres")
    .trim(),
  email: z
    .email("El email debe ser válido")
    .min(1, "El email es obligatorio")
    .max(30, "El email debe tener menos de 30 caracteres")
    .trim(),
});
