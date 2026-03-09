import "server-only";
import { cache } from "react";
import { z } from "zod";
import { api } from "@/lib/api/client";
import { blockSchema } from "./schema";

export const listBlocks = cache(async () => {
  return api.get("/blocks", { schema: z.array(blockSchema) });
});

export const getBlock = cache(async (id: string) => {
  return api.get(`/blocks/${id}`, { schema: blockSchema });
});
