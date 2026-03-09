"use client";

import { Badge } from "@/components/ui/badge";
import type { WizardData } from "./new-job-wizard";

export function ReviewStep({ data }: { data: WizardData }) {
  return (
    <div className="space-y-4 text-sm">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Parser Source</span>
        <span className="font-medium">{data.source}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Brand</span>
        <span className="font-medium">{data.brandName}</span>
      </div>
      <div>
        <span className="text-muted-foreground">Categories</span>
        <div className="mt-1 flex flex-wrap gap-1">
          {data.categories.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>
      </div>
      <div>
        <span className="text-muted-foreground">
          Columns ({data.columns.length})
        </span>
        <div className="mt-1 flex flex-wrap gap-1">
          {data.columns.slice(0, 10).map((col) => (
            <Badge key={col} variant="outline">
              {col}
            </Badge>
          ))}
          {data.columns.length > 10 && (
            <Badge variant="outline">+{data.columns.length - 10} more</Badge>
          )}
        </div>
      </div>
      {Object.keys(data.blocks).length > 0 && (
        <div>
          <span className="text-muted-foreground">HTML Blocks</span>
          <div className="mt-1 flex flex-wrap gap-1">
            {Object.keys(data.blocks).map((key) => (
              <Badge key={key} variant="secondary">
                {key}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
