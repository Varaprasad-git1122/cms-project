"use client";

import { useGetPublicPageBySlugQuery } from "@/redux/api/apiSlice";
import BlockRenderer from "@/components/blocks/BlockRenderer";

export default function HomePage() {
  const { data, isLoading, isError } = useGetPublicPageBySlugQuery("home");

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      {isLoading && <p className="text-gray-400">Loading…</p>}
      {isError && <p className="text-red-600">Could not load this page from the API.</p>}
      {data?.page.sections?.map((section) => (
        <section key={section.id} className="mb-10">
          {section.blocks.map((block) => (
            <BlockRenderer key={block.id} block={block} />
          ))}
        </section>
      ))}
    </main>
  );
}