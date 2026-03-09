"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { brandsOptions, categoriesOptions, columnsOptions, parserSourcesOptions } from "./query-options";
import type { ParserSource } from "./schema";

export function useParserSources() {
  return useSuspenseQuery(parserSourcesOptions());
}

export function useBrands(source: ParserSource) {
  return useSuspenseQuery(brandsOptions(source));
}

export function useCategories(source: ParserSource) {
  return useSuspenseQuery(categoriesOptions(source));
}

export function useColumns(source: ParserSource) {
  return useSuspenseQuery(columnsOptions(source));
}
