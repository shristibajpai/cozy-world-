"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { CreatePost } from "@/components/feed/CreatePost";
import { PostCard } from "@/components/feed/PostCard";
import { StoriesRow } from "@/components/feed/StoriesRow";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { CoinBadge } from "@/components/rewards/CoinBadge";
import { useApp } from "@/context/AppProvider";

export default function HomePage() {
  const { visiblePosts } = useApp();

  return (
    <AppShell>
      <Header
        title="Cozy World"
        subtitle="Private moments with friends ✨"
        showMascots
        action={
          <div className="flex items-center gap-2">
            <CoinBadge />
            <Link href="/search" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-lg">🔍</Link>
            <Link href="/notifications" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-lg">🔔</Link>
            <Link href="/settings" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-lg">⚙️</Link>
          </div>
        }
      />

      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-4" style={{ background: "var(--color-gradient)" }}>
          <h2 className="text-lg font-bold">Hey bestie! 🥔🎋</h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">Share, study, chat & play — all private.</p>
        </motion.div>

        <StoriesRow />
        <MascotBubble message="Your feed is filtered by privacy settings. Only approved friends see your posts! 🔒" />

        <CreatePost />

        <div className="space-y-4">
          {visiblePosts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>

        {visiblePosts.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">No posts yet. Share something cozy!</p>
        )}
      </main>
    </AppShell>
  );
}
