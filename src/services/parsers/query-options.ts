import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { queryTimes } from "@/services/_shared/query-times";
import { clientApi } from "@/lib/api/client-fetcher";
import {
  brandSchema,
  categorySchema,
  columnSchema,
  parserSourceSchema,
} from "./schema";
import type { ParserSource } from "./schema";

export const parserKeys = {
  all: ["parsers"] as const,
  sources: () => [...parserKeys.all, "sources"] as const,
  brands: (source: ParserSource) =>
    [...parserKeys.all, "brands", source] as const,
  categories: (source: ParserSource) =>
    [...parserKeys.all, "categories", source] as const,
  columns: (source: ParserSource) =>
    [...parserKeys.all, "columns", source] as const,
};

export const parserSourcesOptions = () =>
  queryOptions({
    queryKey: parserKeys.sources(),
    queryFn: () =>
      clientApi.get("/parsers", { schema: z.array(parserSourceSchema) }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });

export const brandsOptions = (source: ParserSource) =>
  queryOptions({
    queryKey: parserKeys.brands(source),
    queryFn: () =>
      clientApi.get(`/parsers/${source}/brands`, {
        schema: z.array(brandSchema),
      }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });

export const categoriesOptions = (source: ParserSource) =>
  queryOptions({
    queryKey: parserKeys.categories(source),
    queryFn: () =>
      clientApi.get(`/parsers/${source}/categories`, {
        schema: z.array(categorySchema),
      }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });

export const columnsOptions = (source: ParserSource) =>
  queryOptions({
    queryKey: parserKeys.columns(source),
    queryFn: () =>
      clientApi.get(`/parsers/${source}/columns`, {
        schema: z.array(columnSchema),
      }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });
