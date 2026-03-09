# CLAUDE.md -- svitlo-parser web

## Project Overview

Next.js 15+ / React 19+ application with React Compiler, TanStack-driven data layer, Zod schema validation, and domain-oriented collocated structure. Package manager: **pnpm**.

## Commands

```bash
pnpm dev              # Start dev server
pnpm build            # Production build
pnpm lint             # ESLint
```

## Directory Structure

```
src/
  app/              # Next.js App Router (pages, layouts, route handlers)
  components/       # Shared React components (ui, layout, domain groups)
  hooks/            # Shared custom React hooks
  lib/              # Core libraries (utils, etc.)
  providers/        # Root React context providers
  services/         # API integrations (per-resource)
  styles/           # Global CSS (TailwindCSS v4)
  types/            # Global TypeScript declarations
```

## Key Architectural Decisions

### 1. Services Layer (`src/services/`)

Organized as `services/{resource}`. Every resource folder follows **this convention**:

| File | Purpose |
|---|---|
| `schema.ts` | DTO schemas (Zod). Enums at top, then create/update schemas, then DTO schema. Types exported immediately after their schema. |
| `api-schema.ts` | Request object schemas (`z.object({ path, query, data })`). Types use `z.input` (not `z.infer`). |
| `queries.ts` | Server-only async functions. Wrapped in React `cache()` for request deduplication. |
| `query-options.ts` | TanStack Query key factories and query option factories. |
| `actions.ts` | Server Actions (`"use server"`). Always wrapped in `safeAction()`, return `ApiResult<T>`. |
| `use-{resource}.ts` | Client hooks composing query options and server actions. |
| `search-params.ts` | URL state parsers using nuqs. |

### 2. Zod Schema Conventions

- Use `z.infer` for DTO types (post-transform data)
- Use `z.input` for request schemas and form value types (pre-transform data)
- Always validate with Zod at API boundaries

### 3. TanStack Query

- Default `staleTime`: 60s, `gcTime`: 5min
- `refetchOnWindowFocus: false`, `refetchOnReconnect: true`
- No retry on 4xx (except 401), max 2 retries with exponential backoff
- Query keys: `[domain, resource, "list"|"detail", params]`
- Server prefetches data in layouts → hydrates via `<HydrationBoundary>`
- **Suspense hooks are the primary approach** for data fetching in client components. Prefer `useSuspenseQuery` over `useQuery` — wrap the consuming component in a `<Suspense>` boundary with a skeleton fallback.

Query key factory pattern:

```typescript
export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (params) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id) => [...productKeys.details(), id] as const,
};
```

### 4. Server Actions and Error Handling

Server actions always use `safeAction` wrapper and return `Result<T, ApiErrorPayload>`:

```typescript
export async function getProducts(request: GetProductsRequest): Promise<ApiResult<Product[]>> {
  return safeAction(async () => {
    const { query } = getProductsRequestSchema.parse(request);
    return await api.get(`/products`, { query, schema: productListSchema });
  });
}
```

Client mutation hooks use `unwrap(await action(request))` to convert Result to value-or-throw.

### 5. Page Collocation (`_components/`)

Each page has a collocated `_components/` directory (Next.js private folder, not routable):

- `columns.tsx` -- TanStack Table column definitions
- `*-header.tsx` -- Page header with title
- `*-toolbar.tsx` -- Toolbar with search, filters, actions
- `*-table.tsx` -- Table component composing data-table with columns
- `*-page-loader.tsx` -- Suspense boundary with skeleton
- `modals/` -- Page-specific dialogs, sheets, alerts

### 6. Components Architecture

Components use **domain-driven grouping**, not feature-based:

- `ui/` -- Primitives (shadcn/ui). Atomic, stateless, no business logic.
- `layout/` -- Header, Sidebar, Footer, global layout.
- `{group}/` -- Domain composites wrapping primitives with business logic.

### 7. Forms (TanStack Form)

Forms use `@tanstack/react-form` via custom `useAppForm` hook:

```typescript
const form = useAppForm({
  defaultValues: { ... } as FormValues,
  validators: { onChange: formSchema },
  onSubmit: async ({ value }) => { await mutation.mutateAsync({ data: value }); },
});

<form.AppField name="fieldName">
  {(field) => <field.Input />}
</form.AppField>
```

### 8. URL State (nuqs)

Type-safe URL search params via nuqs. Each resource defines parsers in `search-params.ts`:

```typescript
export const productsParsers = { ...globalParsers, ...productFiltersParsers };
export type ProductsSearchParams = inferParserType<typeof productsParsers>;
```

Global parsers provide `page`, `size`, `sort`, `search`. Resources extend with domain-specific filters.

### 9. State Management

- **Server state**: TanStack Query (sole caching layer)
- **URL state**: nuqs (search, pagination, filters, sort)
- **Client global state**: Zustand (cross-component state not fitting URL/server state)

## Naming Conventions

- **All files/folders**: kebab-case (`product-list.tsx`, `query-options.ts`)
- **Schema files**: `schema.ts` (DTOs), `api-schema.ts` (requests)
- **Hook files**: `use-{resource}.ts`
- **Action files**: `actions.ts`
- **Query files**: `queries.ts` (server), `query-options.ts` (client factories)
- **Search params**: `search-params.ts`
- **Column definitions**: `columns.tsx`
- **Private folders**: `_components/`, `_providers/`, `_utils/`
- **Types**: no "Schema" suffix. Exported immediately after their schema definition.

## Styling

- **TailwindCSS v4** (CSS-based config, no `tailwind.config.js`)
- **`cn()` utility** (`lib/utils/cn.ts`): combines `clsx` + `tailwind-merge`
- **CVA** (class-variance-authority) for component style variants

## Important Rules

1. **Never use Next.js fetch cache** -- TanStack Query is the sole caching layer. Never use `next: { revalidate }`, `next: { tags }`, `revalidateTag()`, `revalidatePath()`, or `unstable_cache()`. React `cache()` from `"react"` is acceptable in `queries.ts` for request deduplication only.
2. **Always use `safeAction`** for server actions -- returns `ApiResult<T>`, never throw raw errors.
3. **Always use `z.input`** for form types and request schema types (pre-transform data).
4. **Always use `z.infer`** for DTO types (post-transform data).
5. **Always validate with Zod** at API boundaries.
6. **Never expose server env vars** to client code.
7. **Follow the service resource convention** -- every new resource gets all standard files.
8. **Prefer editing existing files** over creating new ones.
9. **Use `@/` path alias** for all imports from `src/`.
