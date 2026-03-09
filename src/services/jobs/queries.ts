import "server-only";
import { cache } from "react";
import { z } from "zod";
import { api } from "@/lib/api/client";
import { jobSchema } from "./schema";
import type { JobStatus } from "./schema";

export const getJob = cache(async (id: string) => {
  return api.get(`/jobs/${id}`, { schema: jobSchema });
});

export const listJobs = cache(async (params?: { status?: JobStatus }) => {
  return api.get("/jobs", {
    query: params?.status ? { status: params.status } : undefined,
    schema: z.array(jobSchema),
  });
});
