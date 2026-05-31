"use client";

import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function FollowRequestsPage() {
  const { getPendingFollowRequests, respondFollowRequest, getUser, currentUser, getFollowers } = useApp();
  const pending = getPendingFollowRequests();
  const followers = getFollowers(currentUser.id);

  return (
    <AppShell>
      <Header title="Followers" backHref="/profile" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        {pending.length > 0 && (
          <Card>
            <h3 className="mb-3 font-bold">Pending Requests ({pending.length})</h3>
            <div className="space-y-3">
              {pending.map((req) => {
                const from = getUser(req.fromId);
                if (!from) return null;
                return (
                  <motion.div key={req.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3">
                    <Avatar emoji={from.avatar} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{from.name}</p>
                      <p className="text-xs text-[var(--color-text-muted)] truncate">{from.handle}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button size="sm" onClick={() => respondFollowRequest(req.id, true)}>Accept</Button>
                      <Button size="sm" variant="secondary" onClick={() => respondFollowRequest(req.id, false)}>Decline</Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        )}

        <Card>
          <h3 className="mb-3 font-bold">Followers ({followers.length})</h3>
          {followers.length === 0 && (
            <p className="py-4 text-center text-sm text-[var(--color-text-muted)]">No followers yet 🌱</p>
          )}
          <div className="space-y-3">
            {followers.map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <Avatar emoji={user.avatar} ring={user.isCloseFriend} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{user.handle}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </AppShell>
  );
}
