"use client";

import { useGetAdminPagesQuery } from "@/redux/api/apiSlice";
import { useAppSelector } from "@/redux/hooks";
import Link from "next/link";

export default function DashboardPage() {
  const { data, isLoading } = useGetAdminPagesQuery();
  const user = useAppSelector((s) => s.auth.user);
  const pages = data?.pages || [];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-1">Welcome{user ? `, ${user.name}` : ""}</h1>
      <p className="text-gray-500 mb-6">Here's an overview of your site's content.</p>

      <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Pages</p>
          <p className="text-3xl font-bold">{isLoading ? "…" : pages.length}</p>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Published</p>
          <p className="text-3xl font-bold">{isLoading ? "…" : pages.filter((p) => p.isPublished).length}</p>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Drafts</p>
          <p className="text-3xl font-bold">{isLoading ? "…" : pages.filter((p) => !p.isPublished).length}</p>
        </div>
      </div>

      <Link href="/admin/pages" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md">
        Manage Pages
      </Link>
    </div>
  );
}