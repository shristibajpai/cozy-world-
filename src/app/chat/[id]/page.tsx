"use client";

import { use } from "react";
import { ChatScreen } from "@/components/chat/ChatScreen";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";

export default function ChatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { chats, getUser, currentUser } = useApp();
  const chat = chats.find((c) => c.id === id);

  if (!chat) {
    return (
      <AppShell>
        <Header title="Chat not found" backHref="/chat" />
        <p className="p-8 text-center text-[var(--color-text-muted)]">This chat doesn&apos;t exist.</p>
      </AppShell>
    );
  }

  const otherId = chat.isGroup ? undefined : chat.participantIds.find((pid) => pid !== currentUser.id);
  const other = otherId ? getUser(otherId) : undefined;
  const title = chat.isGroup ? (chat.name ?? "Group Chat") : (other?.name ?? "Chat");
  const subtitle = chat.isGroup
    ? `${chat.participantIds.length} members`
    : other?.isCloseFriend ? "⭐ Close friend" : other?.handle;

  return (
    <ChatScreen
      chatId={chat.id}
      otherUserId={otherId}
      title={title}
      subtitle={subtitle}
      participantAvatar={other?.avatar ?? (chat.isGroup ? "👥" : "👤")}
    />
  );
}
