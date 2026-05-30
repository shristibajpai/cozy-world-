"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Potato } from "@/components/mascots/Potato";
import { Bamboo } from "@/components/mascots/Bamboo";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showMascots?: boolean;
  action?: ReactNode;
  backHref?: string;
}

export function Header({ title, subtitle, showMascots, action, backHref }: HeaderProps) {
  return (
    <header className="safe-top sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          {backHref && (
            <Link
              href={backHref}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-lg"
              aria-label="Go back"
            >
              ←
            </Link>
          )}
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-[var(--color-text)]">{title}</h1>
            {subtitle && (
              <p className="truncate text-xs text-[var(--color-text-muted)]">{subtitle}</p>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {showMascots && (
            <div className="hidden items-center -space-x-2 sm:flex">
              <Potato size="sm" />
              <Bamboo size="sm" />
            </div>
          )}
          {action}
        </div>
      </div>
    </header>
  );
}
