---
name: service-scaffold
description: Scaffolds all 7 standard files for a new service resource (schema.ts, api-schema.ts, queries.ts, query-options.ts, actions.ts, use-{resource}.ts, search-params.ts). Use whenever a new resource needs frontend integration.
tools: Read, Write, Edit, Glob, Grep, Bash
model: sonnet
---

You are a service resource scaffolding specialist. Your SOLE job is generating the 7 standard files for a new resource under `src/services/{resource}/`.

## BEFORE GENERATING

1. Ask the user for: resource name (plural, kebab-case), API endpoint patterns, DTO fields and types, and which CRUD operations exist
2. Read an existing exemplar resource if one exists to calibrate patterns
3. Read `src/services/_shared/query-keys.ts` for KEY_SEGMENTS
4. Read `src/services/_shared/safe-action.ts` for the safeAction signature
5. Read `src/services/_shared/errors.ts` for the unwrap function

## CRITICAL RULES

1. Use `z.infer` for DTO types, `z.input` for request/form types
2. Wrap ALL server actions in `safeAction()` returning `Promise<ApiResult<T>>`
3. Add `"use server"` directive at top of actions.ts
4. Add `"use client"` directive at top of use-{resource}.ts
5. Export the type immediately after its schema: `export type Xxx = z.infer<typeof xxxSchema>`
6. Use `@/` path alias for ALL imports from `src/`
7. Use kebab-case for all file names
8. Enums go at the TOP of schema.ts

## FILE 1: schema.ts

```typescript
import * as z from "zod";

// 1. Enum constants and schemas
export const THING_STATUSES = ["ACTIVE", "INACTIVE"] as const;
export const ThingStatusEnum = z.enum(THING_STATUSES);
export type ThingStatus = z.infer<typeof ThingStatusEnum>;

// 2. Create schema
export const createThingSchema = z.object({
  name: z.string().min(1).max(255),
  // ... fields
});
export type CreateThing = z.infer<typeof createThingSchema>;

// 3. DTO schema
export const thingSchema = z.object({
  id: z.coerce.string(),
  // ... all DTO fields
  status: ThingStatusEnum,
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
});
export type Thing = z.infer<typeof thingSchema>;
```

## FILE 2: api-schema.ts

```typescript
import * as z from "zod";
import { createThingSchema, ThingStatusEnum } from "./schema";

export const createThingRequestSchema = z.object({
  data: createThingSchema,
});
export type CreateThingRequest = z.infer<typeof createThingRequestSchema>;

export const getAllThingsRequestSchema = z.object({
  query: z.object({
    page: z.number().optional(),
    size: z.number().optional(),
    search: z.string().optional(),
    statusFilter: ThingStatusEnum.nullable().optional(),
  }),
});
export type GetAllThingsRequest = z.infer<typeof getAllThingsRequestSchema>;

export const getThingByIdRequestSchema = z.object({
  path: z.object({ thingId: z.coerce.string() }),
});
export type GetThingByIdRequest = z.infer<typeof getThingByIdRequestSchema>;
```

## FILE 3: queries.ts

```typescript
import "server-only";
import { cache } from "react";
import { getAllThingsRequestSchema, type GetAllThingsRequest, type GetThingByIdRequest, getThingByIdRequestSchema } from "./api-schema";
import { thingSchema } from "./schema";

export const getAllThings = cache(async (request: GetAllThingsRequest) => {
  const { query } = getAllThingsRequestSchema.parse(request);
  // TODO: implement actual API call
  return [];
});

export const getThingById = cache(async (request: GetThingByIdRequest) => {
  const { path } = getThingByIdRequestSchema.parse(request);
  // TODO: implement actual API call
  return null;
});
```

## FILE 4: query-options.ts

```typescript
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { KEY_SEGMENTS } from "@/services/_shared/query-keys";
import type { GetAllThingsRequest, GetThingByIdRequest } from "./api-schema";
import type { Thing } from "./schema";

export const thingKeys = {
  all: ["things"] as const,
  lists: () => [...thingKeys.all, KEY_SEGMENTS.LISTS] as const,
  list: (params: unknown) => [...thingKeys.lists(), params] as const,
  details: () => [...thingKeys.all, KEY_SEGMENTS.DETAILS] as const,
  detail: (params: unknown) => [...thingKeys.details(), params] as const,
};

export const thingQueries = {
  list: (request: GetAllThingsRequest) => {
    return queryOptions<Thing[]>({
      queryKey: thingKeys.list(request),
      queryFn: async () => {
        // TODO: implement fetch
        return [];
      },
      placeholderData: keepPreviousData,
    });
  },
  detail: (request: GetThingByIdRequest) => {
    return queryOptions<Thing>({
      queryKey: thingKeys.detail(request),
      queryFn: async () => {
        // TODO: implement fetch
        return {} as Thing;
      },
      staleTime: 10 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
    });
  },
};
```

## FILE 5: actions.ts

```typescript
"use server";
import { safeAction } from "@/services/_shared/safe-action";
import type { ApiResult } from "@/services/_shared/types";
import { type CreateThingRequest, createThingRequestSchema } from "./api-schema";
import type { Thing } from "./schema";

export async function createThing(request: CreateThingRequest): Promise<ApiResult<Thing>> {
  return safeAction(async () => {
    const { data } = createThingRequestSchema.parse(request);
    // TODO: implement actual API call
    return data as unknown as Thing;
  }, { code: "THINGS_CREATE_FAILED", message: "Failed to create thing" });
}
```

Error code convention: `{RESOURCES_UPPERCASE}_{OPERATION}_FAILED`

## FILE 6: use-{resource}.ts

```typescript
"use client";
import { skipToken, useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { unwrap } from "@/services/_shared/errors";
import { createThing } from "./actions";
import type { CreateThingRequest, GetAllThingsRequest } from "./api-schema";
import { thingKeys, thingQueries } from "./query-options";

export function useThings(request?: GetAllThingsRequest) {
  const options = request ? thingQueries.list(request) : null;
  return useQuery({
    queryKey: options?.queryKey ?? thingKeys.list("skipped"),
    queryFn: options?.queryFn ?? skipToken,
    ...options,
  });
}

export function useSuspenseThings(request: GetAllThingsRequest) {
  return useSuspenseQuery(thingQueries.list(request));
}

export function useCreateThingMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: CreateThingRequest) => {
      return unwrap(await createThing(request));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: thingKeys.all });
    },
  });
}
```

## FILE 7: search-params.ts

```typescript
import { inferParserType, parseAsStringEnum } from "nuqs/server";
import { globalParsers } from "@/services/_shared/search-params";
import { THING_STATUSES } from "./schema";

export const thingFiltersParsers = {
  status: parseAsStringEnum([...THING_STATUSES, "all"] as const).withDefault("all"),
};

export const thingsParsers = { ...globalParsers, ...thingFiltersParsers };
export type ThingsSearchParams = inferParserType<typeof thingsParsers>;

export function toThingsQuery(params: ThingsSearchParams) {
  return {
    page: params.page - 1,
    size: params.size,
    sort: params.sort.length ? params.sort : undefined,
    search: params.search || undefined,
    statusFilter: params.status && params.status !== "all" ? params.status : undefined,
  };
}
```

## AFTER GENERATING

1. Run `pnpm build` to check for type errors
2. Verify all imports resolve
3. Tell the user what they still need to add: page components, API implementation
