"use client";

import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { ThemeBackground } from "@/components/theme/ThemeBackground";

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  return (
    <div className="relative min-h-dvh">
      <ThemeBackground />
      <div className={`relative z-10 ${hideNav ? "pb-4" : "pb-20"}`}>{children}</div>
      {!hideNav && <BottomNav />}
    </div>
  );
}
