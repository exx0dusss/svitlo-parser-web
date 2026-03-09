import { z } from "zod";

export const blockTypeEnum = z.enum(["discount", "shipping", "additional_info", "custom"]);
export type BlockType = z.infer<typeof blockTypeEnum>;

export const blockSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: blockTypeEnum,
  content: z.string(),
  is_default: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Block = z.infer<typeof blockSchema>;

export const createBlockDataSchema = z.object({
  name: z.string().min(1),
  type: blockTypeEnum,
  content: z.string(),
  is_default: z.boolean().optional(),
});
export type CreateBlockData = z.input<typeof createBlockDataSchema>;

export const updateBlockDataSchema = z.object({
  name: z.string().min(1).optional(),
  type: blockTypeEnum.optional(),
  content: z.string().optional(),
  is_default: z.boolean().optional(),
});
export type UpdateBlockData = z.input<typeof updateBlockDataSchema>;
