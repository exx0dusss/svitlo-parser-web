import { type ApiErrorPayload, toApiErrorPayload } from "@/services/_shared/errors";

import "server-only";
import { ZodError } from "zod";

import { type Result, err, ok } from "@/lib/utils/result";

export async function safeAction<T>(
  actionFn: () => Promise<T>,
  serverError: { code: string; message: string },
): Promise<Result<T, ApiErrorPayload>> {
  try {
    const data = await actionFn();
    return ok(data);
  } catch (error) {
    if (error instanceof ZodError) {
      return err({
        message: "Validation failed",
        code: "VALIDATION_ERROR",
        status: 400,
      });
    }

    const payload = toApiErrorPayload(error);
    const status = payload.status || 500;

    if (status >= 500) {
      console.error(
        `[SafeAction] Critical Failure: ${serverError.message}`,
        error,
      );
    } else {
      console.warn(
        `[SafeAction] Handled Failure: ${serverError.message}`,
        payload.code,
      );
    }

    return err({
      ...payload,
      code: payload.code === "UNKNOWN_ERROR" ? serverError.code : payload.code,
      message: payload.status === 500 ? serverError.message : payload.message,
    });
  }
}
