"use client";

import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { unwrap } from "@/services/_shared/errors";
import { jobDetailOptions, jobKeys, jobListOptions } from "./query-options";
import { createJob, deleteJob } from "./actions";
import type { JobStatus } from "./schema";
import type { CreateJobRequest } from "./api-schema";

export function useJobs(params?: { status?: JobStatus }) {
  return useSuspenseQuery(jobListOptions(params));
}

export function useJob(id: string) {
  return useSuspenseQuery(jobDetailOptions(id));
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: CreateJobRequest) => unwrap(await createJob(request)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => unwrap(await deleteJob(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
  });
}
