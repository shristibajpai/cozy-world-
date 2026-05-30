"use client";

import { useApp } from "@/context/AppProvider";

export function CoinBadge({ className = "" }: { className?: string }) {
  const { state } = useApp();
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 ${className}`}>
      🪙 {state.focusCoins}
    </span>
  );
}
