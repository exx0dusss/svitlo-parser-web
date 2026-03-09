"use client";

import Link from "next/link";
import { useBlocks, useDeleteBlock } from "@/services/blocks/use-blocks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export function BlocksGrid() {
  const { data: blocks } = useBlocks();
  const deleteBlock = useDeleteBlock();

  const handleDelete = (id: string) => {
    deleteBlock.mutate(id, {
      onSuccess: () => toast.success("Block deleted"),
      onError: (error) => toast.error(error.message),
    });
  };

  if (blocks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">No blocks yet</p>
        <p className="text-xs text-muted-foreground">
          Create a block to add HTML content to XLSX columns
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {blocks.map((block) => (
        <Card key={block.id}>
          <CardHeader>
            <CardTitle>{block.name}</CardTitle>
            <CardAction>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon-xs"
                  render={<Link href={`/blocks/${block.id}`} />}
                  nativeButton={false}
                >
                  <Pencil />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleDelete(block.id)}
                  disabled={deleteBlock.isPending}
                >
                  <Trash2 />
                </Button>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{block.type}</Badge>
              {block.is_default && <Badge variant="outline">default</Badge>}
            </div>
            <pre className="mt-2 max-h-24 overflow-hidden text-xs text-muted-foreground">
              {block.content.slice(0, 200)}
              {block.content.length > 200 && "..."}
            </pre>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
