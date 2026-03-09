import "server-only";
import { z } from "zod";
import { env } from "@/env";
import { ServerApiError } from "@/services/_shared/errors";
import { buildQueryString } from "@/lib/utils/query";

const BASE_URL = env.PARSER_API_URL;

async function request<T>(
  method: string,
  path: string,
  options?: {
    query?: Record<string, string | number | boolean | (string | number)[] | undefined | null>;
    data?: unknown;
    schema?: z.ZodType<T>;
  },
): Promise<T> {
  const url = `${BASE_URL}${path}${buildQueryString(options?.query)}`;

  const res = await fetch(url, {
    method,
    headers: options?.data ? { "Content-Type": "application/json" } : undefined,
    body: options?.data ? JSON.stringify(options.data) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ServerApiError(
      body?.detail ?? res.statusText,
      res.status,
      body?.code ?? "API_ERROR",
    );
  }

  const json = await res.json();
  if (options?.schema) {
    return options.schema.parse(json);
  }
  return json as T;
}

export const api = {
  get: <T>(path: string, options?: { query?: Record<string, string | number | boolean | (string | number)[] | undefined | null>; schema?: z.ZodType<T> }) =>
    request<T>("GET", path, options),
  post: <T>(path: string, options?: { data?: unknown; schema?: z.ZodType<T> }) =>
    request<T>("POST", path, options),
  put: <T>(path: string, options?: { data?: unknown; schema?: z.ZodType<T> }) =>
    request<T>("PUT", path, options),
  delete: <T>(path: string, options?: { schema?: z.ZodType<T> }) =>
    request<T>("DELETE", path, options),
};
