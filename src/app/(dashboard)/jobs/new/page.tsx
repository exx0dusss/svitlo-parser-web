"use client";

import { AppHeader } from "@/components/layout/app-header";
import { NewJobWizard } from "./_components/new-job-wizard";

export default function NewJobPage() {
  return (
    <>
      <AppHeader>
        <h1 className="text-sm font-medium">Create New Job</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <NewJobWizard />
      </div>
    </>
  );
}
