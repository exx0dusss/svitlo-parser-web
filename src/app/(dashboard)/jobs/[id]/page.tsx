import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/get-query-client";
import { jobDetailOptions } from "@/services/jobs/query-options";
import { JobDetailContent } from "./_components/job-detail-content";
import { JobDetailLoader } from "./_components/job-detail-loader";
import { AppHeader } from "@/components/layout/app-header";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(jobDetailOptions(id)).catch(() => {});

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AppHeader>
        <h1 className="text-sm font-medium">Job Detail</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <Suspense fallback={<JobDetailLoader />}>
          <JobDetailContent id={id} />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}
