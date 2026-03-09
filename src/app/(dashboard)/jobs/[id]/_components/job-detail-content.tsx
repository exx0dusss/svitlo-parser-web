"use client";

import Link from "next/link";
import { ArrowLeft, Download, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useJob, useDeleteJob } from "@/services/jobs/use-jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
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

export function JobDetailContent({ id }: { id: string }) {
  const { data: job } = useJob(id);
  const deleteJob = useDeleteJob();
  const router = useRouter();

  const handleDelete = () => {
    deleteJob.mutate(id, {
      onSuccess: () => {
        toast.success("Job deleted");
        router.push("/jobs");
      },
      onError: (error) => toast.error(error.message),
    });
  };

  const progressPercent =
    job.progress_total > 0
      ? Math.round((job.progress_current / job.progress_total) * 100)
      : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          render={<Link href="/jobs" />}
          nativeButton={false}
        >
          <ArrowLeft />
        </Button>
        <h2 className="text-lg font-semibold">{job.brand_name}</h2>
        <Badge variant={statusVariant[job.status]}>{job.status}</Badge>
        <div className="ml-auto flex gap-2">
          {job.status === "completed" && job.result_file && (
            <Button
              variant="outline"
              size="sm"
              render={
                <a
                  href={`/api/parser/jobs/${job.id}/download`}
                  download
                />
              }
              nativeButton={false}
            >
              <Download data-icon="inline-start" />
              Download XLSX
            </Button>
          )}
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={deleteJob.isPending}
          >
            <Trash2 data-icon="inline-start" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Job Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Source</span>
              <span>{job.parser_source}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Brand</span>
              <span>{job.brand_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Categories</span>
              <span>{job.categories?.length ?? 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Columns</span>
              <span>{job.columns.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created</span>
              <span>{new Date(job.created_at).toLocaleString("uk-UA")}</span>
            </div>
            {job.started_at && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Started</span>
                <span>
                  {new Date(job.started_at).toLocaleString("uk-UA")}
                </span>
              </div>
            )}
            {job.completed_at && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Completed</span>
                <span>
                  {new Date(job.completed_at).toLocaleString("uk-UA")}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            {job.progress_message && (
              <CardDescription>{job.progress_message}</CardDescription>
            )}
          </CardHeader>
          <CardContent>
            {(job.status === "running" || job.status === "completed") && (
              <Progress value={progressPercent}>
                <ProgressLabel>
                  {job.progress_current} / {job.progress_total} products
                </ProgressLabel>
                <ProgressValue />
              </Progress>
            )}
            {job.status === "pending" && (
              <p className="text-sm text-muted-foreground">
                Waiting to start...
              </p>
            )}
            {job.status === "failed" && job.error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {job.error}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
