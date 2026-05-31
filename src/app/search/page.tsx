"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Input } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { searchUsers, getSuggestions, isFollowing, followUser, unfollowUser, currentUser } = useApp();

  const results = searchUsers(query);
  const suggestions = getSuggestions();

  return (
    <AppShell>
      <Header title="Search" backHref="/" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <Input
          placeholder="Search by name or @handle..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query.trim() ? (
          <div className="space-y-2">
            {results.length === 0 && (
              <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">No users found for &quot;{query}&quot;</p>
            )}
            {results.map((user, i) => (
              <motion.div key={user.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <UserRow
                  user={user}
                  following={isFollowing(user.id)}
                  onFollow={() => followUser(user.id)}
                  onUnfollow={() => unfollowUser(user.id)}
                  currentUserId={currentUser.id}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <>
            {suggestions.length > 0 && (
              <Card>
                <h3 className="mb-3 font-bold text-sm">✨ People You May Know</h3>
                <div className="space-y-3">
                  {suggestions.map((user) => (
                    <UserRow
                      key={user.id}
                      user={user}
                      following={isFollowing(user.id)}
                      onFollow={() => followUser(user.id)}
                      onUnfollow={() => unfollowUser(user.id)}
                      currentUserId={currentUser.id}
                    />
                  ))}
                </div>
              </Card>
            )}
            <p className="text-center text-sm text-[var(--color-text-muted)]">
              Search for friends by name or handle 🔍
            </p>
          </>
        )}
      </main>
    </AppShell>
  );
}

function UserRow({
  user,
  following,
  onFollow,
  onUnfollow,
  currentUserId,
}: {
  user: { id: string; name: string; handle: string; avatar: string; bio: string; isPrivate: boolean };
  following: boolean;
  onFollow: () => void;
  onUnfollow: () => void;
  currentUserId: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-[var(--color-surface-alt)] p-3">
      <Link href={user.id === currentUserId ? "/profile" : `/profile/${user.id}`}>
        <Avatar emoji={user.avatar} />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={user.id === currentUserId ? "/profile" : `/profile/${user.id}`}>
          <p className="font-semibold truncate">{user.name}</p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">{user.handle}</p>
        </Link>
        {user.bio && <p className="text-xs text-[var(--color-text-muted)] truncate mt-0.5">{user.bio}</p>}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {user.isPrivate && <Badge variant="accent" className="text-[10px]">🔒</Badge>}
        <Button
          size="sm"
          variant={following ? "secondary" : "primary"}
          onClick={following ? onUnfollow : onFollow}
        >
          {following ? "Following" : "Follow"}
        </Button>
      </div>
    </div>
  );
}
