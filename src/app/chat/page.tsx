"use client";

import Link from "next/link";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { ChatListItem } from "@/components/chat/ChatListItem";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

export default function ChatPage() {
  const { chats, getPendingMessageRequests, getUser, respondMessageRequest, state } = useApp();

  const msgRequests = getPendingMessageRequests();
  // Only show accepted chats (not pending requests from others)
  const acceptedChats = chats.filter((c) => {
    const pendingReq = state.messageRequests.find(
      (r) => r.chatId === c.id && r.toId === state.currentUserId && r.status === "pending"
    );
    return !pendingReq;
  });

  return (
    <AppShell>
      <Header
        title="Private Chats"
        subtitle="End-to-end cozy conversations 💬"
        showMascots
        action={
          <Link href="/search" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-lg">
            🔍
          </Link>
        }
      />

      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        {msgRequests.length > 0 && (
          <Card>
            <h3 className="mb-3 font-bold text-sm">💬 Message Requests ({msgRequests.length})</h3>
            <div className="space-y-3">
              {msgRequests.map((req) => {
                const from = getUser(req.fromId);
                if (!from) return null;
                return (
                  <div key={req.id} className="flex items-center gap-3">
                    <Avatar emoji={from.avatar} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{from.name}</p>
                      <p className="text-xs text-[var(--color-text-muted)] truncate">{from.handle}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link href={`/chat/${req.chatId}`}>
                        <Button size="sm" onClick={() => respondMessageRequest(req.id, true)}>Accept</Button>
                      </Link>
                      <Button size="sm" variant="secondary" onClick={() => respondMessageRequest(req.id, false)}>Decline</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        <MascotBubble
          mascot="bamboo"
          message="Bamboo keeps your chats private. Voice notes & photos supported! 🎙️"
        />

        <div className="space-y-3">
          {acceptedChats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </div>

        {acceptedChats.length === 0 && msgRequests.length === 0 && (
          <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">
            No chats yet. <Link href="/search" className="text-[var(--color-accent)] font-semibold">Find friends</Link> to start chatting!
          </p>
        )}
      </main>
    </AppShell>
  );
}
