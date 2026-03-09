import { z } from "zod";

export const parserSourceEnum = z.enum(["lampa"]);
export type ParserSource = z.infer<typeof parserSourceEnum>;

export const parserSourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
});
export type ParserSourceDto = z.infer<typeof parserSourceSchema>;

export const brandSchema = z.object({
  id: z.string(),
  name: z.string(),
  total_products: z.number(),
});
export type Brand = z.infer<typeof brandSchema>;

export const categorySchema = z.object({
  slug: z.string(),
  code: z.string(),
  name: z.string(),
});
export type Category = z.infer<typeof categorySchema>;

export const columnGroupEnum = z.enum(["required", "optional", "dimensions", "lamp", "custom"]);
export type ColumnGroup = z.infer<typeof columnGroupEnum>;

export const columnSchema = z.object({
  key: z.string(),
  label: z.string(),
  group: columnGroupEnum,
  required: z.boolean(),
});
export type Column = z.infer<typeof columnSchema>;
