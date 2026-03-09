import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { KEY_SEGMENTS } from "@/services/_shared/query-keys";
import { clientApi } from "@/lib/api/client-fetcher";
import { jobSchema } from "./schema";
import type { JobStatus } from "./schema";

export const jobKeys = {
  all: ["jobs"] as const,
  lists: () => [...jobKeys.all, KEY_SEGMENTS.LISTS] as const,
  list: (params?: { status?: JobStatus }) =>
    [...jobKeys.lists(), params] as const,
  details: () => [...jobKeys.all, KEY_SEGMENTS.DETAILS] as const,
  detail: (id: string) => [...jobKeys.details(), id] as const,
};

export const jobListOptions = (params?: { status?: JobStatus }) =>
  queryOptions({
    queryKey: jobKeys.list(params),
    queryFn: () =>
      clientApi.get("/jobs", {
        query: params?.status ? { status: params.status } : undefined,
        schema: z.array(jobSchema),
      }),
  });

export const jobDetailOptions = (id: string) =>
  queryOptions({
    queryKey: jobKeys.detail(id),
    queryFn: () => clientApi.get(`/jobs/${id}`, { schema: jobSchema }),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === "pending" || status === "running") return 3000;
      return false;
    },
  });
