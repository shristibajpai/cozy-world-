"use client";

import { use } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function FollowingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getUser, getFollowing, isFollowing, followUser, unfollowUser, currentUser } = useApp();
  const user = getUser(id);
  const following = getFollowing(id);

  return (
    <AppShell>
      <Header title={`${user?.name ?? "User"} Following`} backHref={`/profile/${id}`} />
      <main className="mx-auto max-w-lg space-y-2 px-4 py-4">
        {following.length === 0 && (
          <p className="py-12 text-center text-sm text-[var(--color-text-muted)]">Not following anyone yet 🌱</p>
        )}
        {following.map((u) => (
          <Card key={u.id} className="flex items-center gap-3">
            <Link href={u.id === currentUser.id ? "/profile" : `/profile/${u.id}`}>
              <Avatar emoji={u.avatar} ring={u.isCloseFriend} />
            </Link>
            <div className="flex-1 min-w-0">
              <Link href={u.id === currentUser.id ? "/profile" : `/profile/${u.id}`}>
                <p className="font-semibold truncate">{u.name}</p>
                <p className="text-xs text-[var(--color-text-muted)] truncate">{u.handle}</p>
              </Link>
            </div>
            {u.id !== currentUser.id && (
              <Button
                size="sm"
                variant={isFollowing(u.id) ? "secondary" : "primary"}
                onClick={() => isFollowing(u.id) ? unfollowUser(u.id) : followUser(u.id)}
              >
                {isFollowing(u.id) ? "Following" : "Follow"}
              </Button>
            )}
          </Card>
        ))}
      </main>
    </AppShell>
  );
}
