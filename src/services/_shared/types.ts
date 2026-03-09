import { type Result } from "@/lib/utils/result";
import { type ApiErrorPayload } from "@/services/_shared/errors";

export type ApiResult<T> = Result<T, ApiErrorPayload>;
