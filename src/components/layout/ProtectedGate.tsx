"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/context/AuthProvider";
import { LoadingMascot } from "@/components/mascots/LoadingMascot";
import { ThemeBackground } from "@/components/theme/ThemeBackground";

const PUBLIC_PATHS = ["/auth/login", "/auth/signup"];

export function ProtectedGate({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;
    const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p));
    if (!user && !isPublic) router.replace("/auth/login");
    if (user && isPublic) router.replace("/");
  }, [user, isLoading, pathname, router]);

  if (isLoading) {
    return (
      <div className="relative flex min-h-dvh items-center justify-center">
        <ThemeBackground />
        <LoadingMascot message="Opening your cozy world..." />
      </div>
    );
  }

  if (!user && !PUBLIC_PATHS.some((p) => pathname.startsWith(p))) return null;

  return <>{children}</>;
}
