"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PostCard } from "@/components/feed/PostCard";

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const {
    getUser, state, currentUser, followUser, unfollowUser, isFollowing, isFollowedBy,
    blockUser, unblockUser, muteUser, isMuted, isBlocked, getChatWith, sendMessageRequest, canMessageUser,
    getFollowers, getFollowing,
  } = useApp();

  const user = getUser(id);

  if (!user || user.id === currentUser.id) {
    return (
      <AppShell>
        <Header title="Profile" backHref="/" />
        <p className="p-8 text-center text-[var(--color-text-muted)]">User not found.</p>
      </AppShell>
    );
  }

  const following = isFollowing(user.id);
  const followedByThem = isFollowedBy(user.id);
  const blocked = isBlocked(user.id);
  const muted = isMuted(user.id);
  const followers = getFollowers(user.id);
  const followingList = getFollowing(user.id);
  const userPosts = state.posts.filter((p) => p.authorId === user.id);
  const pendingRequest = state.followRequests.find(
    (r) => r.fromId === currentUser.id && r.toId === user.id && r.status === "pending"
  );

  const handleMessage = () => {
    if (canMessageUser(user.id)) {
      const existing = getChatWith(user.id);
      if (existing) {
        window.location.href = `/chat/${existing.id}`;
      } else {
        const chatId = sendMessageRequest(user.id);
        window.location.href = `/chat/${chatId}`;
      }
    } else {
      const chatId = sendMessageRequest(user.id);
      window.location.href = `/chat/${chatId}`;
    }
  };

  return (
    <AppShell>
      <Header title={user.name} backHref="/" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="text-center">
            <Avatar emoji={user.avatar} size="xl" ring={followedByThem} className="mx-auto" />
            <h2 className="mt-3 text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-[var(--color-text-muted)]">{user.handle}</p>
            {user.bio && <p className="mt-2 text-sm">{user.bio}</p>}
            <div className="mt-2 flex justify-center gap-2">
              {user.isPrivate && <Badge variant="accent">🔒 Private</Badge>}
              {followedByThem && <Badge variant="success">Follows you</Badge>}
            </div>

            <div className="mt-4 flex justify-center gap-8">
              <Link href={`/profile/${user.id}/followers`} className="text-center">
                <p className="text-xl font-bold">{followers.length}</p>
                <p className="text-xs text-[var(--color-text-muted)]">Followers</p>
              </Link>
              <Link href={`/profile/${user.id}/following`} className="text-center">
                <p className="text-xl font-bold">{followingList.length}</p>
                <p className="text-xs text-[var(--color-text-muted)]">Following</p>
              </Link>
              <div className="text-center">
                <p className="text-xl font-bold">{userPosts.length}</p>
                <p className="text-xs text-[var(--color-text-muted)]">Posts</p>
              </div>
            </div>

            {!blocked && (
              <div className="mt-4 flex justify-center gap-2">
                <Button
                  size="sm"
                  variant={following ? "secondary" : "primary"}
                  onClick={() => following ? unfollowUser(user.id) : followUser(user.id)}
                >
                  {following ? "Unfollow" : pendingRequest ? "Requested" : "Follow"}
                </Button>
                <Button size="sm" variant="secondary" onClick={handleMessage}>
                  💬 Message
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => muted ? muteUser(user.id, false, false) : muteUser(user.id)}
                >
                  {muted ? "Unmute" : "Mute"}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => blockUser(user.id)}>
                  Block
                </Button>
              </div>
            )}
            {blocked && (
              <div className="mt-4 flex justify-center gap-2">
                <Badge variant="warning">Blocked</Badge>
                <Button size="sm" variant="secondary" onClick={() => unblockUser(user.id)}>Unblock</Button>
              </div>
            )}
          </Card>
        </motion.div>

        {!blocked && !user.isPrivate && userPosts.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-[var(--color-text-muted)]">Recent Posts</h3>
            {userPosts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {!blocked && user.isPrivate && !following && (
          <Card className="text-center py-8">
            <p className="text-2xl mb-2">🔒</p>
            <p className="text-sm text-[var(--color-text-muted)]">This account is private. Follow to see their posts.</p>
          </Card>
        )}
      </main>
    </AppShell>
  );
}
