"use client";

import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { unwrap } from "@/services/_shared/errors";
import { blockDetailOptions, blockKeys, blockListOptions } from "./query-options";
import { createBlock, updateBlock, deleteBlock } from "./actions";
import type { CreateBlockRequest, UpdateBlockRequest } from "./api-schema";

export function useBlocks() {
  return useSuspenseQuery(blockListOptions());
}

export function useBlock(id: string) {
  return useSuspenseQuery(blockDetailOptions(id));
}

export function useCreateBlock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: CreateBlockRequest) => unwrap(await createBlock(request)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blockKeys.lists() });
    },
  });
}

export function useUpdateBlock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: UpdateBlockRequest) => unwrap(await updateBlock(request)),
    onSuccess: (_, variables) => {
      const { path } = variables;
      queryClient.invalidateQueries({ queryKey: blockKeys.lists() });
      queryClient.invalidateQueries({ queryKey: blockKeys.detail(path.id) });
    },
  });
}

export function useDeleteBlock() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => unwrap(await deleteBlock(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blockKeys.lists() });
    },
  });
}
