import { z } from "zod";

export const createTagSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Tag name must contain at least 2 characters.")
    .max(30, "Tag name cannot exceed 30 characters."),
});

export const attachTagsSchema = z.object({
  tagIds: z
    .array(z.number().int().positive())
    .min(1, "At least one tag ID must be provided.")
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate tag IDs are not allowed."
    ),
});