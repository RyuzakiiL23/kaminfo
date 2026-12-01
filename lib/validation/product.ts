import { z } from "zod";

function optionalText(label: string, max: number) {
  return z
    .string()
    .trim()
    .max(max, `${label} is too long (${max} characters max).`)
    .transform((value) => (value === "" ? null : value));
}

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(150, "The name is too long (150 characters max)."),
  description: z
    .string()
    .trim()
    .max(5000, "The description is too long (5000 characters max)."),
  sku: optionalText("The SKU", 50),
  ram: optionalText("RAM", 100),
  cpu: optionalText("CPU", 100),
  storage: optionalText("Storage", 100),
});