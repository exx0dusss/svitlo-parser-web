"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BlocksHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold">HTML Blocks</h2>
        <p className="text-sm text-muted-foreground">
          Manage HTML content blocks for XLSX columns
        </p>
      </div>
      <Button render={<Link href="/blocks/new" />} nativeButton={false}>
        <Plus data-icon="inline-start" />
        New Block
      </Button>
    </div>
  );
}
