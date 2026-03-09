import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/get-query-client";
import { blockDetailOptions } from "@/services/blocks/query-options";
import { BlockEditorWrapper } from "./_components/block-editor-wrapper";
import { AppHeader } from "@/components/layout/app-header";
import { Skeleton } from "@/components/ui/skeleton";

export default async function EditBlockPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(blockDetailOptions(id)).catch(() => {});

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AppHeader>
        <h1 className="text-sm font-medium">Edit Block</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
          <BlockEditorWrapper id={id} />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}
