"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useColumns } from "@/services/parsers/use-parsers";
import { useBlocks } from "@/services/blocks/use-blocks";
import type { ParserSource } from "@/services/parsers/schema";
import type { WizardData } from "./new-job-wizard";

function ColumnsContent({
  source,
  data,
  onChange,
}: {
  source: ParserSource;
  data: WizardData;
  onChange: (data: WizardData) => void;
}) {
  const { data: columns } = useColumns(source);
  const { data: blocks } = useBlocks();

  const toggleColumn = (key: string) => {
    const next = data.columns.includes(key)
      ? data.columns.filter((c) => c !== key)
      : [...data.columns, key];
    onChange({ ...data, columns: next });
  };

  const selectAll = () => {
    onChange({ ...data, columns: columns.map((c) => c.key) });
  };

  const selectRequired = () => {
    onChange({
      ...data,
      columns: columns.filter((c) => c.required).map((c) => c.key),
    });
  };

  const toggleBlock = (columnKey: string, blockContent: string) => {
    const next = { ...data.blocks };
    if (next[columnKey]) {
      delete next[columnKey];
    } else {
      next[columnKey] = blockContent;
    }
    onChange({ ...data, blocks: next });
  };

  const grouped = columns.reduce(
    (acc, col) => {
      const group = col.group;
      if (!acc[group]) acc[group] = [];
      acc[group].push(col);
      return acc;
    },
    {} as Record<string, typeof columns>,
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={selectAll}
          className="text-xs text-primary hover:underline"
        >
          Select all
        </button>
        <button
          type="button"
          onClick={selectRequired}
          className="text-xs text-primary hover:underline"
        >
          Required only
        </button>
      </div>

      {Object.entries(grouped).map(([group, cols]) => (
        <div key={group}>
          <h3 className="mb-2 text-sm font-medium capitalize">{group}</h3>
          <div className="grid gap-1">
            {cols.map((col) => (
              <Label
                key={col.key}
                className="flex items-center gap-2 rounded-md px-3 py-1.5 cursor-pointer hover:bg-muted"
              >
                <Checkbox
                  checked={data.columns.includes(col.key)}
                  onCheckedChange={() => toggleColumn(col.key)}
                />
                <span className="text-sm">{col.label}</span>
                {col.required && (
                  <Badge variant="secondary" className="ml-auto">
                    required
                  </Badge>
                )}
              </Label>
            ))}
          </div>
        </div>
      ))}

      {blocks.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium">HTML Blocks</h3>
          <p className="mb-2 text-xs text-muted-foreground">
            Attach HTML blocks to custom columns
          </p>
          {blocks.map((block) => {
            const targetKey =
              block.type === "discount"
                ? "Знижка Виробника(UA)"
                : block.type === "shipping"
                  ? "Доставка(UA)"
                  : null;
            if (!targetKey) return null;
            return (
              <Label
                key={block.id}
                className="flex items-center gap-2 rounded-md px-3 py-1.5 cursor-pointer hover:bg-muted"
              >
                <Checkbox
                  checked={!!data.blocks[targetKey]}
                  onCheckedChange={() => toggleBlock(targetKey, block.content)}
                />
                <span className="text-sm">{block.name}</span>
                <Badge variant="outline" className="ml-auto">
                  {block.type}
                </Badge>
              </Label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ColumnsStep(props: {
  source: ParserSource;
  data: WizardData;
  onChange: (data: WizardData) => void;
}) {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <ColumnsContent {...props} />
    </Suspense>
  );
}
