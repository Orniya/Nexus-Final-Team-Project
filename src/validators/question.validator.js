import { z } from "zod";

export const createQuestionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must contain at least 5 characters.")
    .max(200, "Title cannot exceed 200 characters."),

  content: z
    .string()
    .trim()
    .min(20, "Question content must contain at least 20 characters."),
});


export const updateQuestionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must contain at least 5 characters.")
    .max(200, "Title cannot exceed 200 characters.")
    .optional(),

  content: z
    .string()
    .trim()
    .min(20, "Question content must contain at least 20 characters.")
    .optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field must be provided.",
});

export const questionQuerySchema = z.object({
  search: z.string().trim().optional(),

  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(50).default(10),

  sort: z.enum(["newest", "popular", "unanswered"]).default("newest"),
});