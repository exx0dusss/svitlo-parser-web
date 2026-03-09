"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function JobsHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold">Parse Jobs</h2>
        <p className="text-sm text-muted-foreground">
          Manage your product parsing jobs
        </p>
      </div>
      <Button render={<Link href="/jobs/new" />} nativeButton={false}>
        <Plus data-icon="inline-start" />
        New Job
      </Button>
    </div>
  );
}
