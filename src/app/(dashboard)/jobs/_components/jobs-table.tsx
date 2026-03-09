"use client";

import Link from "next/link";
import { useJobs, useDeleteJob } from "@/services/jobs/use-jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { JobStatus } from "@/services/jobs/schema";

const statusVariant: Record<
  JobStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  pending: "outline",
  running: "secondary",
  completed: "default",
  failed: "destructive",
};

export function JobsTable() {
  const { data: jobs } = useJobs();
  const deleteJob = useDeleteJob();

  const handleDelete = (id: string) => {
    deleteJob.mutate(id, {
      onSuccess: () => toast.success("Job deleted"),
      onError: (error) => toast.error(error.message),
    });
  };

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">No jobs yet</p>
        <p className="text-xs text-muted-foreground">
          Create a new job to get started
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Status</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Brand</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id}>
              <TableCell>
                <Badge variant={statusVariant[job.status]}>
                  {job.status}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">
                {job.parser_source}
              </TableCell>
              <TableCell>{job.brand_name}</TableCell>
              <TableCell>
                {job.progress_total > 0
                  ? `${job.progress_current}/${job.progress_total}`
                  : (job.progress_message ?? "\u2014")}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(job.created_at).toLocaleDateString("uk-UA")}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    render={<Link href={`/jobs/${job.id}`} />}
                    nativeButton={false}
                  >
                    <Eye />
                  </Button>
                  {job.status === "completed" && job.result_file && (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      render={
                        <a
                          href={`/api/parser/jobs/${job.id}/download`}
                          download
                        />
                      }
                      nativeButton={false}
                    >
                      <Download />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => handleDelete(job.id)}
                    disabled={deleteJob.isPending}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
