"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGetMeQuery } from "@/redux/api/apiSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setUser, clearUser } from "@/redux/slices/authSlice";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { data, isLoading, isError } = useGetMeQuery();
  const hasCheckedSession = useAppSelector((s) => s.auth.hasCheckedSession);

  useEffect(() => {
    if (data?.user) {
      dispatch(setUser(data.user));
    } else if (isError) {
      dispatch(clearUser());
      router.replace("/admin/login");
    }
  }, [data, isError, dispatch, router]);

  if (isLoading || !hasCheckedSession) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">Checking session…</div>;
  }

  if (isError) return null;

  return <>{children}</>;
}