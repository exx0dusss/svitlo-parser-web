import { z } from "zod";

export const jobStatusEnum = z.enum(["pending", "running", "completed", "failed"]);
export type JobStatus = z.infer<typeof jobStatusEnum>;

export const jobProgressSchema = z.object({
  progress_current: z.number(),
  progress_total: z.number(),
  progress_message: z.string().nullable(),
  status: jobStatusEnum,
});
export type JobProgress = z.infer<typeof jobProgressSchema>;

export const createJobDataSchema = z.object({
  parser_source: z.string(),
  brand_id: z.string(),
  brand_name: z.string(),
  categories: z.array(z.string()),
  columns: z.array(z.string()),
  blocks: z.record(z.string(), z.string()).optional(),
});
export type CreateJobData = z.input<typeof createJobDataSchema>;

export const jobSchema = z.object({
  id: z.string(),
  parser_source: z.string(),
  brand_id: z.string(),
  brand_name: z.string(),
  categories: z.array(z.string()).nullable(),
  columns: z.array(z.string()),
  blocks: z.record(z.string(), z.string()).nullable(),
  status: jobStatusEnum,
  progress_current: z.number(),
  progress_total: z.number(),
  progress_message: z.string().nullable(),
  result_file: z.string().nullable(),
  error: z.string().nullable(),
  created_at: z.string(),
  started_at: z.string().nullable(),
  completed_at: z.string().nullable(),
});
export type Job = z.infer<typeof jobSchema>;
