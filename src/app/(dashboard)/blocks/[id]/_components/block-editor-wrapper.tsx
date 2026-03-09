"use client";

import { useBlock } from "@/services/blocks/use-blocks";
import { BlockEditorPage } from "../../_components/block-editor-page";

export function BlockEditorWrapper({ id }: { id: string }) {
  const { data: block } = useBlock(id);
  return <BlockEditorPage block={block} />;
}
