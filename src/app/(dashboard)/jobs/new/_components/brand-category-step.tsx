"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useBrands, useCategories } from "@/services/parsers/use-parsers";
import type { ParserSource } from "@/services/parsers/schema";
import type { WizardData } from "./new-job-wizard";
import { cn } from "@/lib/utils";

function BrandCategoryContent({
  source,
  data,
  onChange,
}: {
  source: ParserSource;
  data: WizardData;
  onChange: (data: WizardData) => void;
}) {
  const { data: brands } = useBrands(source);
  const { data: categories } = useCategories(source);

  const toggleCategory = (slug: string) => {
    const next = data.categories.includes(slug)
      ? data.categories.filter((c) => c !== slug)
      : [...data.categories, slug];
    onChange({ ...data, categories: next });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium">Select Brand</h3>
        <div className="grid max-h-48 gap-1 overflow-y-auto">
          {brands.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  brandId: brand.id,
                  brandName: brand.name,
                })
              }
              className={cn(
                "flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted",
                data.brandId === brand.id && "bg-primary/10 text-primary",
              )}
            >
              <span>{brand.name}</span>
              <span className="text-xs text-muted-foreground">
                {brand.total_products} products
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium">Select Categories</h3>
        <div className="grid gap-2">
          {categories.map((cat) => (
            <Label
              key={cat.slug}
              className="flex items-center gap-2 rounded-md border p-3 cursor-pointer hover:bg-muted"
            >
              <Checkbox
                checked={data.categories.includes(cat.slug)}
                onCheckedChange={() => toggleCategory(cat.slug)}
              />
              <span>{cat.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {cat.code}
              </span>
            </Label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BrandCategoryStep(props: {
  source: ParserSource;
  data: WizardData;
  onChange: (data: WizardData) => void;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      }
    >
      <BrandCategoryContent {...props} />
    </Suspense>
  );
}
