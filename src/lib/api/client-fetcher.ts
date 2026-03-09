import { isServer } from "@tanstack/react-query";
import { z } from "zod";

import { ClientApiError } from "@/services/_shared/errors";
import { buildQueryString } from "@/lib/utils/query";

/**
 * Isomorphic API fetcher used by query-options (runs on both server & client).
 *
 * - Server (SSR / RSC prefetch): fetches FastAPI directly via PARSER_API_URL
 *   env var — no proxy hop needed, absolute URL required by Node fetch.
 * - Client (browser refetch): fetches the Next.js proxy route `/api/parser/…`
 *   which forwards to FastAPI, keeping the env var server-only.
 */
function getBaseUrl(): string {
  if (isServer) {
    // process.env is available at runtime on the server.
    // We read it lazily (not at module scope) so the value is always fresh
    // and we avoid importing env.ts which pulls in "server-only".
    return process.env.PARSER_API_URL ?? "http://localhost:8000";
  }
  return "/api/parser";
}

type QueryParams = Record<
  string,
  string | number | boolean | (string | number)[] | undefined | null
>;

interface RequestOptions<T> {
  query?: QueryParams;
  data?: unknown;
  schema?: z.ZodType<T>;
}

async function request<T>(
  method: string,
  path: string,
  options?: RequestOptions<T>,
): Promise<T> {
  const base = getBaseUrl();
  const url = `${base}${path}${buildQueryString(options?.query)}`;

  const res = await fetch(url, {
    method,
    headers: options?.data ? { "Content-Type": "application/json" } : undefined,
    body: options?.data ? JSON.stringify(options.data) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ClientApiError(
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

export const clientApi = {
  get: <T>(path: string, opts?: Omit<RequestOptions<T>, "data">) =>
    request<T>("GET", path, opts),

  post: <T>(path: string, opts?: Omit<RequestOptions<T>, "query">) =>
    request<T>("POST", path, opts),

  put: <T>(path: string, opts?: Omit<RequestOptions<T>, "query">) =>
    request<T>("PUT", path, opts),

  delete: <T>(path: string, opts?: Pick<RequestOptions<T>, "schema">) =>
    request<T>("DELETE", path, opts),
};
