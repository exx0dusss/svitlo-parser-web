"use server";

import { api } from "@/lib/api/client";
import { safeAction } from "@/services/_shared/safe-action";
import type { ApiResult } from "@/services/_shared/types";
import { blockSchema } from "./schema";
import type { Block } from "./schema";
import { createBlockRequestSchema, updateBlockRequestSchema } from "./api-schema";
import type { CreateBlockRequest, UpdateBlockRequest } from "./api-schema";

export async function createBlock(request: CreateBlockRequest): Promise<ApiResult<Block>> {
  return safeAction(async () => {
    const { data } = createBlockRequestSchema.parse(request);
    return await api.post("/blocks", { data, schema: blockSchema });
  }, { code: "CREATE_BLOCK_FAILED", message: "Failed to create block" });
}

export async function updateBlock(request: UpdateBlockRequest): Promise<ApiResult<Block>> {
  return safeAction(async () => {
    const { path, data } = updateBlockRequestSchema.parse(request);
    return await api.put(`/blocks/${path.id}`, { data, schema: blockSchema });
  }, { code: "UPDATE_BLOCK_FAILED", message: "Failed to update block" });
}

export async function deleteBlock(id: string): Promise<ApiResult<void>> {
  return safeAction(async () => {
    await api.delete(`/blocks/${id}`);
  }, { code: "DELETE_BLOCK_FAILED", message: "Failed to delete block" });
}
