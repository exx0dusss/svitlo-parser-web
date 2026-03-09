"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCreateJob } from "@/services/jobs/use-jobs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SourceStep } from "./source-step";
import { BrandCategoryStep } from "./brand-category-step";
import { ColumnsStep } from "./columns-step";
import { ReviewStep } from "./review-step";
import type { ParserSource } from "@/services/parsers/schema";

export interface WizardData {
  source: ParserSource | null;
  brandId: string;
  brandName: string;
  categories: string[];
  columns: string[];
  blocks: Record<string, string>;
}

const STEPS = ["Source", "Brand & Categories", "Columns", "Review"] as const;

export function NewJobWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>({
    source: null,
    brandId: "",
    brandName: "",
    categories: [],
    columns: [],
    blocks: {},
  });
  const createJob = useCreateJob();
  const router = useRouter();

  const canNext = () => {
    switch (step) {
      case 0:
        return data.source !== null;
      case 1:
        return data.brandId !== "" && data.categories.length > 0;
      case 2:
        return data.columns.length > 0;
      default:
        return true;
    }
  };

  const handleSubmit = () => {
    if (!data.source) return;
    createJob.mutate(
      {
        data: {
          parser_source: data.source,
          brand_id: data.brandId,
          brand_name: data.brandName,
          categories: data.categories,
          columns: data.columns,
          blocks: Object.keys(data.blocks).length > 0 ? data.blocks : undefined,
        },
      },
      {
        onSuccess: (job) => {
          toast.success("Job created");
          router.push(`/jobs/${job.id}`);
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <CardTitle>
          Step {step + 1}: {STEPS[step]}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {step === 0 && <SourceStep data={data} onChange={setData} />}
        {step === 1 && data.source && (
          <BrandCategoryStep
            source={data.source}
            data={data}
            onChange={setData}
          />
        )}
        {step === 2 && data.source && (
          <ColumnsStep source={data.source} data={data} onChange={setData} />
        )}
        {step === 3 && <ReviewStep data={data} />}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
        >
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={!canNext()}>
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={createJob.isPending}>
            {createJob.isPending ? "Creating..." : "Create Job"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
