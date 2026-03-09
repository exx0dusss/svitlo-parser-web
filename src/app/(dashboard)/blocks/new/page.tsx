"use client";

import { AppHeader } from "@/components/layout/app-header";
import { BlockEditorPage } from "../_components/block-editor-page";

export default function NewBlockPage() {
  return (
    <>
      <AppHeader>
        <h1 className="text-sm font-medium">New Block</h1>
      </AppHeader>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <BlockEditorPage />
      </div>
    </>
  );
}
