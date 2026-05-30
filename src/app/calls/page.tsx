"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { CallOverlay, type CallMode } from "@/components/chat/CallOverlay";

export default function CallsPage() {
  const [callMode, setCallMode] = useState<CallMode | null>(null);
  const [studyMode, setStudyMode] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "study") {
      setStudyMode(true);
    }
  }, []);

  const startCall = (mode: CallMode, study = false) => {
    setStudyMode(study);
    setCallMode(mode);
  };

  return (
    <AppShell hideNav>
      <Header title="Calls" subtitle="Voice · Video · Study" backHref="/chat" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <MascotBubble mascot="bamboo" message="Start a cozy call from chat or pick a call type here! 📹" />
        <Card className="grid grid-cols-2 gap-3">
          <Button onClick={() => startCall("voice")}>📞 Voice Call</Button>
          <Button onClick={() => startCall("video")}>📹 Video Call</Button>
          <Button variant="secondary" onClick={() => startCall("video", true)}>📚 Study Call</Button>
          <Button variant="secondary" onClick={() => startCall("video")}>👥 Group Video</Button>
        </Card>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-xs text-[var(--color-text-muted)]">
          Tip: Use 📞 and 📹 buttons in any chat header for direct calls
        </motion.p>
      </main>

      <CallOverlay
        open={callMode !== null}
        mode={callMode ?? "voice"}
        participantName={studyMode ? "Study Room" : "Friend"}
        participantAvatar={studyMode ? "📚" : "🦋"}
        onClose={() => setCallMode(null)}
      />
    </AppShell>
  );
}
