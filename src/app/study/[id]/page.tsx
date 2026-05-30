"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { StudyRoomView } from "@/components/study/StudyRoomView";

export default function StudyRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <AppShell hideNav>
      <Header title="Study Room" backHref="/study" />
      <StudyRoomView roomId={id} />
    </AppShell>
  );
}
