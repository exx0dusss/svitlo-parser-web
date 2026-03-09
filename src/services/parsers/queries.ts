import "server-only";
import { cache } from "react";
import { api } from "@/lib/api/client";
import { brandSchema, categorySchema, columnSchema, parserSourceSchema } from "./schema";
import type { ParserSource } from "./schema";
import { z } from "zod";

export const getParserSources = cache(async () => {
  return api.get("/parsers", { schema: z.array(parserSourceSchema) });
});

export const getBrands = cache(async (source: ParserSource) => {
  return api.get(`/parsers/${source}/brands`, { schema: z.array(brandSchema) });
});

export const getCategories = cache(async (source: ParserSource) => {
  return api.get(`/parsers/${source}/categories`, { schema: z.array(categorySchema) });
});

export const getColumns = cache(async (source: ParserSource) => {
  return api.get(`/parsers/${source}/columns`, { schema: z.array(columnSchema) });
});
