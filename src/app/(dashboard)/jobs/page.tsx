import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/get-query-client";
import { jobListOptions } from "@/services/jobs/query-options";
import { JobsHeader } from "./_components/jobs-header";
import { JobsTable } from "./_components/jobs-table";
import { JobsPageLoader } from "./_components/jobs-page-loader";
import { AppHeader } from "@/components/layout/app-header";

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(jobListOptions()).catch(() => {});

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AppHeader>
        <h1 className="text-sm font-medium">Jobs</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <JobsHeader />
        <Suspense fallback={<JobsPageLoader />}>
          <JobsTable />
        </Suspense>
      </div>
    </HydrationBoundary>
  );
}
