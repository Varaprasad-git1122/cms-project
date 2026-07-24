"use client";

import { useState } from "react";
import Link from "next/link";
import {
  useGetAdminPagesQuery,
  useCreatePageMutation,
  useUpdatePageMutation,
  useDeletePageMutation,
} from "@/redux/api/apiSlice";

export default function PagesListScreen() {
  const { data, isLoading } = useGetAdminPagesQuery();
  const [createPage, { isLoading: isCreating }] = useCreatePageMutation();
  const [updatePage] = useUpdatePageMutation();
  const [deletePage] = useDeletePageMutation();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");

  const pages = data?.pages || [];

  async function handleCreate() {
    if (!title.trim()) return;
    await createPage({ title, slug: slug || undefined, isPublished: false });
    setTitle("");
    setSlug("");
    setShowForm(false);
  }

  async function togglePublish(id: string, current: boolean) {
    await updatePage({ id, data: { isPublished: !current } });
  }

  async function handleDelete(id: string) {
    if (confirm("Delete this page? This cannot be undone.")) {
      await deletePage(id);
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Pages</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md"
        >
          {showForm ? "Cancel" : "+ New Page"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white border rounded-xl p-5 mb-6 max-w-md">
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mb-3 border rounded-md px-3 py-2 text-sm"
            placeholder="e.g. Pricing"
          />
          <label className="block text-sm font-medium mb-1">Slug (optional)</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full mb-4 border rounded-md px-3 py-2 text-sm"
            placeholder="auto-generated from title if empty"
          />
          <button
            onClick={handleCreate}
            disabled={isCreating}
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md disabled:opacity-50"
          >
            {isCreating ? "Creating…" : "Create Page"}
          </button>
        </div>
      )}

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Slug</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={4} className="px-4 py-4 text-gray-400">Loading…</td></tr>
            )}
            {pages.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-2">
                  <Link href={`/admin/pages/${p.id}`} className="text-blue-600 hover:underline">
                    {p.title}
                  </Link>
                </td>
                <td className="px-4 py-2 text-gray-500">/{p.slug}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => togglePublish(p.id, p.isPublished)}
                    className={p.isPublished ? "text-emerald-600" : "text-amber-600"}
                  >
                    {p.isPublished ? "Published" : "Draft"}
                  </button>
                </td>
                <td className="px-4 py-2">
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!isLoading && pages.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-4 text-gray-400">No pages yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}