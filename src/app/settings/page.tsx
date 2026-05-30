"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { ThemeSelector } from "@/components/settings/ThemeSelector";
import { PrivacySettingsPanel } from "@/components/settings/PrivacySettingsPanel";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { Card } from "@/components/ui/Card";

export default function SettingsPage() {
  return (
    <AppShell>
      <Header title="Settings" subtitle="Themes & privacy 🛡️" backHref="/" />

      <main className="mx-auto max-w-lg space-y-6 px-4 py-4">
        <MascotBubble
          mascot="both"
          message="Your data stays on this device. Potato & Bamboo never share your secrets!"
        />

        <section>
          <h2 className="mb-3 text-lg font-bold">🎨 Pastel Themes</h2>
          <ThemeSelector />
        </section>

        <section id="privacy">
          <h2 className="mb-3 text-lg font-bold">🛡️ Privacy & Close Friends</h2>
          <PrivacySettingsPanel />
        </section>

        <Card className="text-center text-xs text-[var(--color-text-muted)]">
          <p>Potato & Bamboo v1.0 · Made with 💜</p>
          <p className="mt-1">All data stored locally in your browser.</p>
        </Card>
      </main>
    </AppShell>
  );
}
