"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLogoutMutation } from "@/redux/api/apiSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearUser } from "@/redux/slices/authSlice";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logout] = useLogoutMutation();
  const user = useAppSelector((s) => s.auth.user);

  async function handleLogout() {
    await logout();
    dispatch(clearUser());
    router.push("/admin/login");
  }

  const links = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/pages", label: "Pages" },
  ];

  return (
    <aside className="w-60 bg-gray-900 text-gray-200 flex flex-col shrink-0 min-h-screen">
      <div className="px-4 py-4 border-b border-gray-800 font-bold text-white">CMS Admin</div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-md px-3 py-2 text-sm font-medium ${
              pathname?.startsWith(link.href) ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-800">
        {user && <p className="text-xs text-gray-400 mb-2 truncate">{user.email}</p>}
        <button onClick={handleLogout} className="text-sm text-gray-300 hover:text-white">
          Log out
        </button>
      </div>
    </aside>
  );
}