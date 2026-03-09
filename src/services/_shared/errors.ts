import { type Result, isErr } from "@/lib/utils/result";

export interface ApiErrorPayload {
  message: string;
  code?: string;
  fieldErrors?: Record<string, string[]>;
  status?: number;
  [key: string]: unknown;
}

export class BaseApiError extends Error {
  public status: number;
  public code: string;
  public fieldErrors?: Record<string, string[]>;
  public rawData?: unknown;

  constructor(
    message: string,
    status: number,
    code: string = "INTERNAL_ERROR",
    fieldErrors?: Record<string, string[]>,
    rawData?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
    this.rawData = rawData;
    Object.setPrototypeOf(this, BaseApiError.prototype);
  }
}

export class ClientApiError extends BaseApiError {
  constructor(
    message: string,
    status: number,
    code?: string,
    fieldErrors?: Record<string, string[]>,
  ) {
    super(message, status, code, fieldErrors);
    this.name = "ClientApiError";
    Object.setPrototypeOf(this, ClientApiError.prototype);
  }
}

export class ServerApiError extends BaseApiError {
  constructor(
    message: string,
    status: number,
    code?: string,
    fieldErrors?: Record<string, string[]>,
    raw?: unknown,
  ) {
    super(message, status, code, fieldErrors, raw);
    this.name = "ServerApiError";
    Object.setPrototypeOf(this, ServerApiError.prototype);
  }
}

export const isClientApiError = (error: unknown): error is ClientApiError => {
  return error instanceof ClientApiError;
};

export const isServerApiError = (error: unknown): error is ServerApiError => {
  return error instanceof ServerApiError;
};

export function isApiError(error: unknown): error is BaseApiError {
  return (
    error instanceof BaseApiError ||
    (error instanceof Error && error.name.includes("ApiError"))
  );
}

export function toApiErrorPayload(error: unknown): ApiErrorPayload {
  if (isApiError(error)) {
    return {
      message: error.message,
      code: error.code,
      fieldErrors: error.fieldErrors,
      status: error.status,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      code: "UNKNOWN_ERROR",
      status: 500,
    };
  }

  return {
    message: "An unexpected error occurred",
    code: "UNEXPECTED_FAILURE",
    status: 500,
  };
}

export function unwrap<T>(result: Result<T, ApiErrorPayload>): T {
  if (isErr(result)) {
    throw new ServerApiError(
      result.error.message,
      result.error.status ?? 500,
      result.error.code,
      result.error.fieldErrors,
    );
  }
  return result.value;
}
