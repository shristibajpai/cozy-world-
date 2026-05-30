"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import type { Chat } from "@/lib/types";
import { formatTime } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";

export function ChatListItem({ chat }: { chat: Chat }) {
  const { getUser, currentUser } = useApp();
  const lastMsg = chat.messages[chat.messages.length - 1];

  const title = chat.isGroup
    ? (chat.name ?? "Group")
    : getUser(chat.participantIds.find((id) => id !== currentUser.id) ?? "")?.name ?? "Chat";

  const avatar = chat.isGroup ? "👥" : getUser(chat.participantIds.find((id) => id !== currentUser.id) ?? "")?.avatar ?? "💬";

  const preview =
    lastMsg?.type === "voice" ? "🎙️ Voice note"
    : lastMsg?.type === "photo" ? "📷 Photo"
    : lastMsg?.type === "video" ? "🎬 Video"
    : ["pdf", "doc", "code", "zip", "file"].includes(lastMsg?.type ?? "") ? "📎 File"
    : lastMsg?.content ?? "No messages yet";

  return (
    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
      <Link href={`/chat/${chat.id}`}>
        <Card className="flex items-center gap-3 transition hover:bg-[var(--color-accent-soft)]/20 active:scale-[0.99]">
          <Avatar emoji={avatar} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate font-semibold">{title}</p>
              {lastMsg && <span className="shrink-0 text-xs text-[var(--color-text-muted)]">{formatTime(lastMsg.createdAt)}</span>}
            </div>
            <p className="truncate text-sm text-[var(--color-text-muted)]">{preview}</p>
            {chat.typingUserIds.filter((id) => id !== currentUser.id).length > 0 && (
              <span className="text-xs text-[var(--color-accent)]">typing...</span>
            )}
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
