import { z } from "zod";

export const createCommentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(2, "Comment must contain at least 2 characters.")
    .max(1000, "Comment cannot exceed 1000 characters."),
});

export const updateCommentSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(2, "Comment must contain at least 2 characters.")
      .max(1000, "Comment cannot exceed 1000 characters.")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });
