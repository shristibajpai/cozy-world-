"use client";

import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";

export default function FriendsPage() {
  const { state, toggleCloseFriend, toggleSelectedFriend, sendFriendRequest, respondFriendRequest, getUser } = useApp();
  const others = state.users.filter((u) => u.id !== state.currentUserId);
  const pending = state.friendRequests.filter((r) => r.status === "pending");

  return (
    <AppShell>
      <Header title="Friends" subtitle="Approved followers only 🔒" backHref="/profile" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        {pending.length > 0 && (
          <Card>
            <h3 className="mb-2 font-bold">Pending Requests</h3>
            {pending.map((r) => {
              const from = getUser(r.fromId);
              if (!from) return null;
              return (
                <div key={r.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2"><Avatar emoji={from.avatar} />{from.name}</div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => respondFriendRequest(r.id, true)}>Accept</Button>
                    <Button size="sm" variant="secondary" onClick={() => respondFriendRequest(r.id, false)}>Decline</Button>
                  </div>
                </div>
              );
            })}
          </Card>
        )}

        <Card>
          <h3 className="mb-3 font-bold">Your Circle</h3>
          {others.map((user) => (
            <div key={user.id} className="border-b border-[var(--color-border)] py-3 last:border-0">
              <div className="flex items-center gap-3">
                <Avatar emoji={user.avatar} ring={user.isCloseFriend} />
                <div className="flex-1">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{user.handle}</p>
                </div>
                {!user.isFriend && (
                  <Button size="sm" variant="secondary" onClick={() => sendFriendRequest(user.id)}>Add</Button>
                )}
              </div>
              {user.isFriend && (
                <div className="mt-2 space-y-1 pl-12">
                  <Switch label="Close Friend ⭐" checked={user.isCloseFriend} onChange={() => toggleCloseFriend(user.id)} />
                  <Switch label="Selected Friend ✨" checked={user.selectedFriend} onChange={() => toggleSelectedFriend(user.id)} />
                </div>
              )}
            </div>
          ))}
        </Card>
      </main>
    </AppShell>
  );
}
