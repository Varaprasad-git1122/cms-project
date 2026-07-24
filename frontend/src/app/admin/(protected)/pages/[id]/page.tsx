"use client";
import BlockEditor from "@/components/admin/blocks/BlockEditor";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  useGetAdminPageQuery,
  useUpdatePageMutation,
  useCreateSectionMutation,
  useUpdateSectionMutation,
  useDeleteSectionMutation,
} from "@/redux/api/apiSlice";
import type { Block } from "@/types/content";
import BlockRenderer from "@/components/blocks/BlockRenderer";

export default function PageEditorScreen() {
  const params = useParams();
  const router = useRouter();
  const pageId = params.id as string;

  const { data, isLoading, refetch } = useGetAdminPageQuery(pageId);
  const [updatePage] = useUpdatePageMutation();
  const [createSection] = useCreateSectionMutation();
  const [updateSection] = useUpdateSectionMutation();
  const [deleteSection] = useDeleteSectionMutation();

  const [title, setTitle] = useState("");
  const [isSavingMeta, setIsSavingMeta] = useState(false);

  const page = data?.page;

  // Sync local title field once data loads
  if (page && title === "" && page.title) {
    setTitle(page.title);
  }

  async function saveTitle() {
    if (!page) return;
    setIsSavingMeta(true);
    await updatePage({ id: page.id, data: { title } });
    setIsSavingMeta(false);
  }

  async function addSection() {
    if (!page) return;
    await createSection({ pageId: page.id, data: { title: "New Section", blocks: [] } });
    refetch();
  }
  async function saveBlockChange(sectionId: string, blocks: Block[], blockId: string, updated: Block) {
    const newBlocks = blocks.map((b) => (b.id === blockId ? updated : b));
    await updateSection({ pageId, sectionId, data: { blocks: newBlocks } });
    refetch();
  }

  async function deleteBlock(sectionId: string, blocks: Block[], blockId: string) {
    const newBlocks = blocks.filter((b) => b.id !== blockId);
    await updateSection({ pageId, sectionId, data: { blocks: newBlocks } });
    refetch();
  }

  async function addBlock(sectionId: string, currentBlocks: Block[], type: Block["type"]) {
    const newBlock = createEmptyBlock(type);
    await updateSection({
      pageId,
      sectionId,
      data: { blocks: [...currentBlocks, newBlock] },
    });
    refetch();
  }

  async function removeSection(sectionId: string) {
    if (confirm("Delete this section?")) {
      await deleteSection({ pageId, sectionId });
      refetch();
    }
  }

  if (isLoading) return <div className="p-8 text-gray-400">Loading…</div>;
  if (!page) return <div className="p-8 text-red-600">Page not found.</div>;

  return (
    <div className="p-8 max-w-4xl">
      <button onClick={() => router.push("/admin/pages")} className="text-sm text-gray-500 mb-4 hover:underline">
        ← Back to Pages
      </button>

      <div className="flex items-center gap-3 mb-8">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-2xl font-bold border-b border-transparent focus:border-gray-300 focus:outline-none flex-1"
        />
        <button
          onClick={saveTitle}
          disabled={isSavingMeta}
          className="bg-gray-800 text-white text-sm px-3 py-1.5 rounded-md disabled:opacity-50"
        >
          {isSavingMeta ? "Saving…" : "Save Title"}
        </button>
      </div>

      <div className="space-y-6">
        {page.sections?.map((section) => (
          <div key={section.id} className="bg-white border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">{section.title || "Untitled Section"}</h3>
              <button onClick={() => removeSection(section.id)} className="text-xs text-red-500 hover:underline">
                Delete Section
              </button>
            </div>

            {/* Preview of current blocks */}
            <div className="mb-4">
              {section.blocks.length === 0 && <p className="text-sm text-gray-400">No content blocks yet.</p>}
              {section.blocks.map((block) => (
                <BlockEditor
                  key={block.id}
                  block={block}
                  onChange={(updated) => saveBlockChange(section.id, section.blocks, block.id, updated)}
                  onDelete={() => deleteBlock(section.id, section.blocks, block.id)}
                />
              ))}
            </div>

            {/* Add block buttons */}
            <div className="flex flex-wrap gap-2">
              {(["heading", "paragraph", "list", "table", "equation", "callout", "divider"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => addBlock(section.id, section.blocks, type)}
                  className="text-xs border border-gray-300 rounded-md px-2 py-1 hover:bg-gray-100"
                >
                  + {type}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addSection}
        className="mt-6 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md"
      >
        + Add Section
      </button>
    </div>
  );
}

function createEmptyBlock(type: Block["type"]): Block {
  const id = `blk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  switch (type) {
    case "heading":
      return { id, type, data: { level: 2, text: "New Heading" } };
    case "paragraph":
      return { id, type, data: { html: "<p>New paragraph text</p>" } };
    case "list":
      return { id, type, data: { style: "bullet", items: [{ text: "Item 1", children: [] }] } };
    case "table":
      return { id, type, data: { headers: ["Column 1", "Column 2"], rows: [["", ""]] } };
    case "equation":
      return { id, type, data: { latex: "x^2 + y^2 = z^2", displayMode: true } };
    case "callout":
      return { id, type, data: { tone: "info", html: "<p>Callout text</p>" } };
    case "divider":
      return { id, type, data: {} };
  }
}