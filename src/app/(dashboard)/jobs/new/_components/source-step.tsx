"use client";

import type { WizardData } from "./new-job-wizard";
import type { ParserSource } from "@/services/parsers/schema";
import { cn } from "@/lib/utils";

const SOURCES: { id: ParserSource; name: string; description: string }[] = [
  {
    id: "lampa",
    name: "Lampa.ua",
    description: "Parse lighting products from lampa.ua catalog",
  },
];

export function SourceStep({
  data,
  onChange,
}: {
  data: WizardData;
  onChange: (data: WizardData) => void;
}) {
  return (
    <div className="grid gap-3">
      {SOURCES.map((source) => (
        <button
          key={source.id}
          type="button"
          onClick={() =>
            onChange({
              ...data,
              source: source.id,
              brandId: "",
              brandName: "",
              categories: [],
              columns: [],
            })
          }
          className={cn(
            "rounded-lg border p-4 text-left transition-colors hover:bg-muted",
            data.source === source.id && "border-primary bg-primary/5",
          )}
        >
          <p className="font-medium">{source.name}</p>
          <p className="text-sm text-muted-foreground">{source.description}</p>
        </button>
      ))}
    </div>
  );
}
