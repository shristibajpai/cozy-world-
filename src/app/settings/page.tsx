"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { ThemeSelector } from "@/components/settings/ThemeSelector";
import { PrivacySettingsPanel } from "@/components/settings/PrivacySettingsPanel";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { state, unblockUser, unmuteUser, getUser } = useApp();
  const blocked = state.blocks.filter((b) => b.blockerId === state.currentUserId);
  const muted = state.mutes.filter((m) => m.muterId === state.currentUserId);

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

        {blocked.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold">🚫 Blocked Users</h2>
            <Card>
              <div className="space-y-3">
                {blocked.map((b) => {
                  const user = getUser(b.blockedId);
                  if (!user) return null;
                  return (
                    <div key={b.id} className="flex items-center gap-3">
                      <Avatar emoji={user.avatar} />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{user.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)] truncate">{user.handle}</p>
                      </div>
                      <Button size="sm" variant="secondary" onClick={() => unblockUser(user.id)}>Unblock</Button>
                    </div>
                  );
                })}
              </div>
            </Card>
          </section>
        )}

        {muted.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold">🔇 Muted Users</h2>
            <Card>
              <div className="space-y-3">
                {muted.map((m) => {
                  const user = getUser(m.mutedId);
                  if (!user) return null;
                  return (
                    <div key={m.id} className="flex items-center gap-3">
                      <Avatar emoji={user.avatar} />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">{user.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)] truncate">{user.handle}</p>
                      </div>
                      <Button size="sm" variant="secondary" onClick={() => unmuteUser(user.id)}>Unmute</Button>
                    </div>
                  );
                })}
              </div>
            </Card>
          </section>
        )}

        <Card className="text-center text-xs text-[var(--color-text-muted)]">
          <p>Potato & Bamboo v1.0 · Made with 💜</p>
          <p className="mt-1">All data stored locally in your browser.</p>
          <Link href="/friends" className="mt-2 block text-[var(--color-accent)] font-semibold text-sm">
            Manage Friends & Connections →
          </Link>
        </Card>
      </main>
    </AppShell>
  );
}
