import { z } from "zod";

export const completeNewPasswordSchema = z.object({
  username: z.email("El email debe ser válido"),
  newPassword: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres"),
  session: z.string().min(1, "La sesión es obligatoria"),
});
