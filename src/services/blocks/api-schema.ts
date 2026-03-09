import { z } from "zod";
import { createBlockDataSchema, updateBlockDataSchema } from "./schema";

export const createBlockRequestSchema = z.object({
  data: createBlockDataSchema,
});
export type CreateBlockRequest = z.input<typeof createBlockRequestSchema>;

export const updateBlockRequestSchema = z.object({
  path: z.object({ id: z.string() }),
  data: updateBlockDataSchema,
});
export type UpdateBlockRequest = z.input<typeof updateBlockRequestSchema>;

export const deleteBlockRequestSchema = z.object({
  path: z.object({ id: z.string() }),
});
export type DeleteBlockRequest = z.input<typeof deleteBlockRequestSchema>;
