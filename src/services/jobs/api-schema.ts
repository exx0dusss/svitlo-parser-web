import { z } from "zod";
import { createJobDataSchema, jobStatusEnum } from "./schema";

export const createJobRequestSchema = z.object({
  data: createJobDataSchema,
});
export type CreateJobRequest = z.input<typeof createJobRequestSchema>;

export const getJobRequestSchema = z.object({
  path: z.object({ id: z.string() }),
});
export type GetJobRequest = z.input<typeof getJobRequestSchema>;

export const listJobsRequestSchema = z.object({
  query: z.object({
    status: jobStatusEnum.optional(),
  }).optional(),
});
export type ListJobsRequest = z.input<typeof listJobsRequestSchema>;

export const deleteJobRequestSchema = z.object({
  path: z.object({ id: z.string() }),
});
export type DeleteJobRequest = z.input<typeof deleteJobRequestSchema>;
