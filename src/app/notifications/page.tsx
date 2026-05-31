"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

export default function NotificationsPage() {
  const {
    state, markNotificationRead, markAllNotificationsRead,
    respondFriendRequest, respondFollowRequest, getUser,
  } = useApp();

  return (
    <AppShell>
      <Header title="Notifications" backHref="/" action={
        <Button variant="ghost" size="sm" onClick={markAllNotificationsRead}>Mark all read</Button>
      } />
      <main className="mx-auto max-w-lg space-y-2 px-4 py-4">
        {state.notifications.map((n) => {
          const from = n.fromUserId ? getUser(n.fromUserId) : null;
          return (
            <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              <Card className={`${!n.read ? "border-[var(--color-accent)]" : ""}`}
                onClick={() => markNotificationRead(n.id)}>
                <div className="flex gap-3">
                  <span className="text-2xl">{from?.avatar ?? "🔔"}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{n.title}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{n.body}</p>
                    <p className="mt-1 text-[10px] text-[var(--color-text-muted)]">{formatTime(n.createdAt)}</p>

                    {n.type === "friend-request" && !n.read && (
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" onClick={(e) => {
                          e.stopPropagation();
                          const fr = state.friendRequests.find((r) => r.fromId === n.fromUserId && r.status === "pending");
                          if (fr) respondFriendRequest(fr.id, true);
                          markNotificationRead(n.id);
                        }}>Accept</Button>
                        <Button size="sm" variant="secondary" onClick={(e) => {
                          e.stopPropagation();
                          const fr = state.friendRequests.find((r) => r.fromId === n.fromUserId && r.status === "pending");
                          if (fr) respondFriendRequest(fr.id, false);
                          markNotificationRead(n.id);
                        }}>Decline</Button>
                      </div>
                    )}

                    {n.type === "follow-request" && !n.read && (
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" onClick={(e) => {
                          e.stopPropagation();
                          const fr = state.followRequests.find((r) => r.fromId === n.fromUserId && r.status === "pending");
                          if (fr) respondFollowRequest(fr.id, true);
                          markNotificationRead(n.id);
                        }}>Accept</Button>
                        <Button size="sm" variant="secondary" onClick={(e) => {
                          e.stopPropagation();
                          const fr = state.followRequests.find((r) => r.fromId === n.fromUserId && r.status === "pending");
                          if (fr) respondFollowRequest(fr.id, false);
                          markNotificationRead(n.id);
                        }}>Decline</Button>
                      </div>
                    )}

                    {n.type === "follow" && n.fromUserId && (
                      <Link href={`/profile/${n.fromUserId}`} className="mt-1 block text-xs text-[var(--color-accent)]">
                        View profile →
                      </Link>
                    )}

                    {n.link && n.type !== "follow" && n.type !== "follow-request" && (
                      <Link href={n.link} className="mt-1 block text-xs text-[var(--color-accent)]">View →</Link>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
        {state.notifications.length === 0 && (
          <p className="py-12 text-center text-sm text-[var(--color-text-muted)]">All caught up! 🥔</p>
        )}
      </main>
    </AppShell>
  );
}
