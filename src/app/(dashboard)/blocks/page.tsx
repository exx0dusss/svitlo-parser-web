import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/get-query-client";
import { blockListOptions } from "@/services/blocks/query-options";
import { BlocksHeader } from "./_components/blocks-header";
import { BlocksGrid } from "./_components/blocks-grid";
import { BlocksPageLoader } from "./_components/blocks-page-loader";
import { AppHeader } from "@/components/layout/app-header";

export const dynamic = "force-dynamic";

export default async function BlocksPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(blockListOptions()).catch(() => {});

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AppHeader>
        <h1 className="text-sm font-medium">Blocks</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <BlocksHeader />
        <Suspense fallback={<BlocksPageLoader />}>
          <BlocksGrid />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}
