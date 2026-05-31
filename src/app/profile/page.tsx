"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthProvider";
import { useApp } from "@/context/AppProvider";
import { useTheme } from "@/context/ThemeProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CoinBadge } from "@/components/rewards/CoinBadge";
import { Mascot } from "@/components/mascots/Mascot";

export default function ProfilePage() {
  const { currentUser, visiblePosts, state, getFollowers, getFollowing, getPendingFollowRequests } = useApp();
  const { theme } = useTheme();
  const { logout } = useAuth();
  const myPosts = visiblePosts.filter((p) => p.authorId === currentUser.id);
  const unlocked = state.achievements.filter((a) => a.unlockedAt);
  const followers = getFollowers(currentUser.id);
  const following = getFollowing(currentUser.id);
  const pendingFollowReqs = getPendingFollowRequests();

  return (
    <AppShell>
      <Header title="Profile" action={<Link href="/settings" className="text-sm font-semibold text-[var(--color-accent)]">Settings</Link>} />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <Card className="text-center">
          <Avatar emoji={currentUser.avatar} size="xl" ring className="mx-auto" />
          <h2 className="mt-3 text-xl font-bold">{currentUser.name}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">{currentUser.handle}</p>
          <p className="mt-2 text-sm">{currentUser.bio}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Badge variant="accent">{theme.emoji} {theme.name}</Badge>
            <Badge variant="success">🔒 Private</Badge>
            <CoinBadge />
            <Badge variant="warning">🔥 {state.dailyStreak}d streak</Badge>
          </div>

          <div className="mt-4 flex justify-center gap-8">
            <div className="text-center">
              <p className="text-xl font-bold">{myPosts.length}</p>
              <p className="text-xs text-[var(--color-text-muted)]">Posts</p>
            </div>
            <Link href={`/profile/${currentUser.id}/followers`} className="text-center">
              <p className="text-xl font-bold">{followers.length}</p>
              <p className="text-xs text-[var(--color-text-muted)]">Followers</p>
            </Link>
            <Link href={`/profile/${currentUser.id}/following`} className="text-center">
              <p className="text-xl font-bold">{following.length}</p>
              <p className="text-xs text-[var(--color-text-muted)]">Following</p>
            </Link>
          </div>
        </Card>

        {pendingFollowReqs.length > 0 && (
          <Card>
            <Link href="/followers" className="flex items-center justify-between">
              <span className="font-semibold text-sm">Follow Requests</span>
              <span className="rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-xs text-white font-bold">
                {pendingFollowReqs.length}
              </span>
            </Link>
          </Card>
        )}

        {unlocked.length > 0 && (
          <Card>
            <h3 className="mb-2 font-bold">🏆 Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {unlocked.map((a) => (
                <span key={a.id} className="rounded-2xl bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold">{a.emoji} {a.title}</span>
              ))}
            </div>
          </Card>
        )}

        <Card>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["/search", "🔍 Search"],
              ["/friends", "👥 Friends"],
              ["/pets", "🐹 Pet"],
              ["/study", "📚 Study"],
              ["/calls", "📹 Calls"],
              ["/games", "🎮 Games"],
              ["/notifications", "🔔 Alerts"],
              ["/settings", "⚙️ Settings"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-2xl bg-[var(--color-surface-alt)] p-3 text-center text-sm font-semibold">{label}</Link>
            ))}
          </div>
        </Card>

        <div className="flex items-center justify-center gap-4">
          <Mascot id="potato" size="sm" />
          <Mascot id="bamboo" size="sm" />
        </div>

        <Button variant="secondary" className="w-full" onClick={logout}>Sign Out</Button>
      </main>
    </AppShell>
  );
}
