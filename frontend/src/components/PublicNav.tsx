"use client";

import Link from "next/link";
import { useGetPublicPagesQuery } from "@/redux/api/apiSlice";

export default function PublicNav() {
  const { data, isLoading } = useGetPublicPagesQuery();

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <nav className="max-w-3xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold text-lg">CMS Site</Link>
        <ul className="flex gap-6 text-sm font-medium">
          {isLoading && <li className="text-gray-400">Loading…</li>}
          {data?.pages.map((p) => (
            <li key={p.id}>
              <Link href={p.slug === "home" ? "/" : `/${p.slug}`} className="text-gray-600 hover:text-blue-600">
                {p.navLabel || p.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}