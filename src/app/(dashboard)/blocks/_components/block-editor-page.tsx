"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import {
  useCreateBlock,
  useUpdateBlock,
  useDeleteBlock,
} from "@/services/blocks/use-blocks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Block, BlockType } from "@/services/blocks/schema";

const BLOCK_TYPE_ITEMS = [
  { label: "Discount", value: "discount" },
  { label: "Shipping", value: "shipping" },
  { label: "Additional Info", value: "additional_info" },
  { label: "Custom", value: "custom" },
] as const;

export function BlockEditorPage({ block }: { block?: Block }) {
  const isEditing = !!block;
  const [name, setName] = useState(block?.name ?? "");
  const [type, setType] = useState<BlockType>(block?.type ?? "custom");
  const [content, setContent] = useState(block?.content ?? "");

  const createBlock = useCreateBlock();
  const updateBlock = useUpdateBlock();
  const deleteBlock = useDeleteBlock();
  const router = useRouter();

  const handleSave = () => {
    if (isEditing) {
      updateBlock.mutate(
        { path: { id: block.id }, data: { name, type, content } },
        {
          onSuccess: () => toast.success("Block updated"),
          onError: (error) => toast.error(error.message),
        },
      );
    } else {
      createBlock.mutate(
        { data: { name, type, content } },
        {
          onSuccess: () => {
            toast.success("Block created");
            router.push("/blocks");
          },
          onError: (error) => toast.error(error.message),
        },
      );
    }
  };

  const handleDelete = () => {
    if (!block) return;
    deleteBlock.mutate(block.id, {
      onSuccess: () => {
        toast.success("Block deleted");
        router.push("/blocks");
      },
      onError: (error) => toast.error(error.message),
    });
  };

  const isPending =
    createBlock.isPending || updateBlock.isPending || deleteBlock.isPending;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          render={<Link href="/blocks" />}
          nativeButton={false}
        >
          <ArrowLeft />
        </Button>
        <h2 className="text-lg font-semibold">
          {isEditing ? block.name : "New Block"}
        </h2>
        <div className="ml-auto flex gap-2">
          <Button
            onClick={handleSave}
            disabled={isPending || !name || !content}
          >
            <Save data-icon="inline-start" />
            Save
          </Button>
          {isEditing && (
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isPending}
            >
              <Trash2 data-icon="inline-start" />
              Delete
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Block name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select
              value={type}
              onValueChange={(v) => setType(v as BlockType)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} side="bottom">
                <SelectGroup>
                  {BLOCK_TYPE_ITEMS.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">HTML Content</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="<div>...</div>"
              className="min-h-[300px] font-mono text-xs"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Preview</Label>
          <div className="min-h-[400px] rounded-lg border bg-white p-4">
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </div>
      </div>
    </div>
  );
}
