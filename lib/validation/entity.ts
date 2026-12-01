import { z } from "zod";

export const entitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(100, "The name is too long (100 characters max)."),
  description: z
    .string()
    .trim()
    .max(2000, "The description is too long (2000 characters max)."),
});