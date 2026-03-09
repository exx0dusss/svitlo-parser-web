import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { KEY_SEGMENTS } from "@/services/_shared/query-keys";
import { queryTimes } from "@/services/_shared/query-times";
import { clientApi } from "@/lib/api/client-fetcher";
import { blockSchema } from "./schema";

export const blockKeys = {
  all: ["blocks"] as const,
  lists: () => [...blockKeys.all, KEY_SEGMENTS.LISTS] as const,
  list: () => [...blockKeys.lists()] as const,
  details: () => [...blockKeys.all, KEY_SEGMENTS.DETAILS] as const,
  detail: (id: string) => [...blockKeys.details(), id] as const,
};

export const blockListOptions = () =>
  queryOptions({
    queryKey: blockKeys.list(),
    queryFn: () =>
      clientApi.get("/blocks", { schema: z.array(blockSchema) }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });

export const blockDetailOptions = (id: string) =>
  queryOptions({
    queryKey: blockKeys.detail(id),
    queryFn: () => clientApi.get(`/blocks/${id}`, { schema: blockSchema }),
    staleTime: queryTimes.STALE_TIME_MS,
    gcTime: queryTimes.GC_TIME_MS,
  });
