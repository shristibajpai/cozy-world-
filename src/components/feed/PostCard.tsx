"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useApp } from "@/context/AppProvider";
import type { Post, ReactionEmoji } from "@/lib/types";
import { formatTime } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PrivacyBadge } from "./PrivacyBadge";

const REACTIONS: ReactionEmoji[] = ["💜", "🥔", "🎋", "😂", "😍", "🔥"];

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { getUser, toggleLike, addReaction, addComment, toggleBookmark, state } = useApp();
  const author = getUser(post.authorId);
  const liked = post.likes.includes(state.currentUserId);
  const bookmarked = post.bookmarks.includes(state.currentUserId);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  if (!author) return null;

  const submitComment = () => {
    if (!comment.trim()) return;
    addComment(post.id, comment.trim());
    setComment("");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} layout>
      <Card className="overflow-hidden !p-0">
        <div className="flex items-center gap-3 p-4 pb-3">
          <Avatar emoji={author.avatar} ring={author.isCloseFriend} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{author.name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{formatTime(post.createdAt)} · {author.handle}</p>
          </div>
          <PrivacyBadge level={post.privacy} />
        </div>

        {post.imageUrl && (
          <div className="relative aspect-[4/3] w-full bg-[var(--color-surface-alt)]">
            <Image src={post.imageUrl} alt={post.caption || "Post"} fill className="object-cover" unoptimized />
          </div>
        )}

        <div className="p-4 pt-3">
          {post.statusText && <p className="mb-2 rounded-2xl bg-[var(--color-accent-soft)] p-3 text-sm italic">{post.statusText}</p>}
          <p className="text-sm leading-relaxed">{post.caption}</p>

          {post.reactions.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {post.reactions.map((r, i) => (
                <span key={i} className="rounded-full bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs">{r.emoji}</span>
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button onClick={() => toggleLike(post.id)} className="flex items-center gap-1 text-sm active:scale-95">
              <span>{liked ? "💜" : "🤍"}</span>
              <span className="text-[var(--color-text-muted)]">{post.likes.length || "Like"}</span>
            </button>
            <button onClick={() => setShowComments(!showComments)} className="text-sm text-[var(--color-text-muted)] active:scale-95">
              💬 {post.comments.length || "Comment"}
            </button>
            <button onClick={() => toggleBookmark(post.id)} className="text-sm active:scale-95">
              {bookmarked ? "🔖" : "📑"}
            </button>
            <div className="flex gap-1">
              {REACTIONS.slice(0, 4).map((emoji) => (
                <button key={emoji} onClick={() => addReaction(post.id, emoji)} className="text-sm active:scale-125">{emoji}</button>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {showComments && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-3 space-y-2 overflow-hidden border-t border-[var(--color-border)] pt-3">
                {post.comments.map((c) => {
                  const u = getUser(c.authorId);
                  return (
                    <div key={c.id} className="text-sm">
                      <span className="font-semibold">{u?.name} </span>
                      <span>{c.content}</span>
                    </div>
                  );
                })}
                <div className="flex gap-2">
                  <Input placeholder="Add comment..." value={comment} onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submitComment()} />
                  <button onClick={submitComment} className="shrink-0 rounded-2xl bg-[var(--color-accent)] px-3 text-sm text-white">Send</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
}
