"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { ChatListItem } from "@/components/chat/ChatListItem";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { useApp } from "@/context/AppProvider";

export default function ChatPage() {
  const { chats } = useApp();

  return (
    <AppShell>
      <Header title="Private Chats" subtitle="End-to-end cozy conversations 💬" showMascots />

      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <MascotBubble
          mascot="bamboo"
          message="Bamboo keeps your chats private. Voice notes & photos supported! 🎙️"
        />

        <div className="space-y-3">
          {chats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </div>
      </main>
    </AppShell>
  );
}
