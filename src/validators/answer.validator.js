import { z } from "zod";

export const createAnswerSchema = z.object({
  content: z
    .string()
    .trim()
    .min(20, "Answer must contain at least 20 characters."),
});
export const updateAnswerSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(20, "Answer must contain at least 20 characters.")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });
