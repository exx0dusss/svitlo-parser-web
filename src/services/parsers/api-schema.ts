import { z } from "zod";
import { parserSourceEnum } from "./schema";

export const getBrandsRequestSchema = z.object({
  path: z.object({ source: parserSourceEnum }),
});
export type GetBrandsRequest = z.input<typeof getBrandsRequestSchema>;

export const getCategoriesRequestSchema = z.object({
  path: z.object({ source: parserSourceEnum }),
});
export type GetCategoriesRequest = z.input<typeof getCategoriesRequestSchema>;

export const getColumnsRequestSchema = z.object({
  path: z.object({ source: parserSourceEnum }),
});
export type GetColumnsRequest = z.input<typeof getColumnsRequestSchema>;
