"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";

const navItems = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/search", label: "Search", icon: "🔍" },
  { href: "/chat", label: "Chat", icon: "💬" },
  { href: "/games", label: "Games", icon: "🎮" },
  { href: "/profile", label: "Me", icon: "👤" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { unreadNotifications } = useApp();

  if (pathname.startsWith("/auth")) return null;

  return (
    <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-lg items-center justify-around px-1 py-2">
        {navItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}
              className={cn("relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium transition",
                active ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)]")}>
              {active && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-2xl bg-[var(--color-accent-soft)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <span className="relative text-lg">{item.icon}</span>
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </div>
      {unreadNotifications > 0 && (
        <Link href="/notifications"
          className="absolute right-4 top-0 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-full bg-red-400 px-1 text-[10px] font-bold text-white">
          {unreadNotifications}
        </Link>
      )}
    </nav>
  );
}
