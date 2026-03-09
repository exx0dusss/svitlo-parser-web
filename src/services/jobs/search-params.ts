import { parseAsStringLiteral } from "nuqs/server";
import { globalParsers } from "@/services/_shared/search-params";
import type { inferParserType } from "nuqs/server";

const jobStatuses = ["pending", "running", "completed", "failed"] as const;

export const jobFiltersParsers = {
  status: parseAsStringLiteral(jobStatuses),
};

export const jobsParsers = {
  ...globalParsers,
  ...jobFiltersParsers,
};

export type JobsSearchParams = inferParserType<typeof jobsParsers>;
