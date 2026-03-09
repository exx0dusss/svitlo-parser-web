"use server";

import { api } from "@/lib/api/client";
import { safeAction } from "@/services/_shared/safe-action";
import type { ApiResult } from "@/services/_shared/types";
import { jobSchema } from "./schema";
import type { Job } from "./schema";
import { createJobRequestSchema } from "./api-schema";
import type { CreateJobRequest } from "./api-schema";

export async function createJob(request: CreateJobRequest): Promise<ApiResult<Job>> {
  return safeAction(async () => {
    const { data } = createJobRequestSchema.parse(request);
    return await api.post("/jobs", { data, schema: jobSchema });
  }, { code: "CREATE_JOB_FAILED", message: "Failed to create job" });
}

export async function deleteJob(id: string): Promise<ApiResult<void>> {
  return safeAction(async () => {
    await api.delete(`/jobs/${id}`);
  }, { code: "DELETE_JOB_FAILED", message: "Failed to delete job" });
}
