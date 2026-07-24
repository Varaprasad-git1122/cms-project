import Sidebar from "@/components/admin/Sidebar";
import AuthGuard from "@/components/admin/AuthGuard";

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex bg-gray-50">
        <Sidebar />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </AuthGuard>
  );
}