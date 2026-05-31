"use client";

import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

export default function FriendsPage() {
  const {
    state, toggleCloseFriend, toggleSelectedFriend, sendFriendRequest, respondFriendRequest,
    getUser, isFollowing, followUser, unfollowUser, isBlocked, isMuted, muteUser, unmuteUser,
    blockUser, unblockUser, getPendingMessageRequests, respondMessageRequest,
  } = useApp();

  const others = state.users.filter((u) => u.id !== state.currentUserId && !isBlocked(u.id));
  const pending = state.friendRequests.filter((r) => r.status === "pending" && r.toId === state.currentUserId);
  const msgRequests = getPendingMessageRequests();
  const blocked = state.blocks.filter((b) => b.blockerId === state.currentUserId);

  return (
    <AppShell>
      <Header title="Friends & Connections" subtitle="Manage your circle 🔒" backHref="/profile" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">

        {msgRequests.length > 0 && (
          <Card>
            <h3 className="mb-2 font-bold">💬 Message Requests ({msgRequests.length})</h3>
            {msgRequests.map((r) => {
              const from = getUser(r.fromId);
              if (!from) return null;
              return (
                <div key={r.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Avatar emoji={from.avatar} />
                    <div>
                      <p className="font-semibold text-sm">{from.name}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{from.handle}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/chat/${r.chatId}`}>
                      <Button size="sm" onClick={() => respondMessageRequest(r.id, true)}>Accept</Button>
                    </Link>
                    <Button size="sm" variant="secondary" onClick={() => respondMessageRequest(r.id, false)}>Decline</Button>
                  </div>
                </div>
              );
            })}
          </Card>
        )}

        {pending.length > 0 && (
          <Card>
            <h3 className="mb-2 font-bold">Friend Requests</h3>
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
                <Link href={`/profile/${user.id}`}>
                  <Avatar emoji={user.avatar} ring={user.isCloseFriend} />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/profile/${user.id}`}>
                    <p className="font-semibold truncate">{user.name}</p>
                    <p className="text-xs text-[var(--color-text-muted)] truncate">{user.handle}</p>
                  </Link>
                  {isMuted(user.id) && <Badge variant="warning" className="mt-1 text-[10px]">Muted</Badge>}
                </div>
                <div className="flex gap-1 shrink-0">
                  {!isFollowing(user.id) && (
                    <Button size="sm" variant="secondary" onClick={() => followUser(user.id)}>Follow</Button>
                  )}
                  {isFollowing(user.id) && (
                    <Button size="sm" variant="ghost" onClick={() => unfollowUser(user.id)}>Unfollow</Button>
                  )}
                  {!user.isFriend && (
                    <Button size="sm" variant="secondary" onClick={() => sendFriendRequest(user.id)}>Add</Button>
                  )}
                </div>
              </div>
              {user.isFriend && (
                <div className="mt-2 space-y-1 pl-12">
                  <Switch label="Close Friend ⭐" checked={user.isCloseFriend} onChange={() => toggleCloseFriend(user.id)} />
                  <Switch label="Selected Friend ✨" checked={user.selectedFriend} onChange={() => toggleSelectedFriend(user.id)} />
                  <Switch label="Mute 🔇" checked={isMuted(user.id)} onChange={() => isMuted(user.id) ? unmuteUser(user.id) : muteUser(user.id)} />
                </div>
              )}
            </div>
          ))}
        </Card>

        {blocked.length > 0 && (
          <Card>
            <h3 className="mb-3 font-bold text-sm text-[var(--color-text-muted)]">Blocked Users</h3>
            {blocked.map((b) => {
              const user = getUser(b.blockedId);
              if (!user) return null;
              return (
                <div key={b.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Avatar emoji={user.avatar} />
                    <p className="font-semibold text-sm">{user.name}</p>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => unblockUser(user.id)}>Unblock</Button>
                </div>
              );
            })}
          </Card>
        )}
      </main>
    </AppShell>
  );
}
