"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { ChatRoom } from "@/components/chat/ChatRoom";
import { CallOverlay, type CallMode } from "@/components/chat/CallOverlay";

interface ChatScreenProps {
  chatId: string;
  otherUserId?: string;
  title: string;
  subtitle?: string;
  participantAvatar?: string;
}

export function ChatScreen({ chatId, otherUserId, title, subtitle, participantAvatar }: ChatScreenProps) {
  const [callMode, setCallMode] = useState<CallMode | null>(null);

  return (
    <AppShell hideNav>
      <Header
        title={title}
        subtitle={subtitle}
        backHref="/chat"
        action={
          <div className="flex gap-1">
            <button
              onClick={() => setCallMode("voice")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-alt)] text-base transition active:scale-95"
              aria-label="Voice call"
              title="Voice call"
            >
              📞
            </button>
            <button
              onClick={() => setCallMode("video")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-base transition active:scale-95"
              aria-label="Video call"
              title="Video call"
            >
              📹
            </button>
          </div>
        }
      />
      <ChatRoom chatId={chatId} otherUserId={otherUserId} />
      <CallOverlay
        open={callMode !== null}
        mode={callMode ?? "voice"}
        participantName={title}
        participantAvatar={participantAvatar}
        onClose={() => setCallMode(null)}
      />
    </AppShell>
  );
}
