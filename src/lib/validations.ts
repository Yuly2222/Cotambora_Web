import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(100, "El nombre es demasiado largo."),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido.")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres.")
    .max(2000, "El mensaje es demasiado largo."),
  // Autorización de tratamiento de datos (Ley 1581 de 2012).
  consent: z.literal(true, { message: "Debes autorizar el tratamiento de tus datos." }),
  // Campo honeypot: invisible para personas, atractivo para bots. Se acepta
  // con contenido para que el endpoint lo descarte sin delatar la trampa.
  company: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
