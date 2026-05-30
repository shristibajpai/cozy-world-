"use client";

import { useRef, useState } from "react";
import { useApp } from "@/context/AppProvider";
import type { PrivacyLevel } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { MascotBubble } from "@/components/mascots/MascotBubble";

const PRIVACY_OPTIONS: [PrivacyLevel, string][] = [
  ["close-friends", "⭐ Close Friends"],
  ["selected-friends", "✨ Selected"],
  ["all-friends", "💜 All Friends"],
  ["only-me", "🔒 Only Me"],
];

export function CreatePost() {
  const { addPost, state } = useApp();
  const [open, setOpen] = useState(false);
  const [caption, setCaption] = useState("");
  const [statusText, setStatusText] = useState("");
  const [privacy, setPrivacy] = useState<PrivacyLevel>(state.privacy.defaultPostPrivacy);
  const [preview, setPreview] = useState<string | undefined>();
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!caption.trim() && !preview && !statusText.trim()) return;
    addPost({ caption: caption.trim() || statusText.trim(), imageUrl: preview, statusText: statusText.trim() || undefined, privacy });
    setCaption(""); setStatusText(""); setPreview(undefined); setOpen(false);
  };

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-3xl border border-dashed border-[var(--color-accent)] bg-[var(--color-surface)] p-4 text-left shadow-sm transition hover:bg-[var(--color-accent-soft)]/30 active:scale-[0.99]">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-xl">📸</span>
        <div>
          <p className="text-sm font-semibold">Share a moment</p>
          <p className="text-xs text-[var(--color-text-muted)]">Photo · status · voice · video</p>
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="New post">
        <MascotBubble mascot="potato" message="Choose who can see this — privacy first! 🔒" />
        <div className="mt-4 space-y-4">
          <Input label="Caption" placeholder="What's on your mind?" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <Input label="Status update" placeholder="Quick status..." value={statusText} onChange={(e) => setStatusText(e.target.value)} />
          <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={handleFile} />
          {preview ? (
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Preview" className="max-h-48 w-full rounded-2xl object-cover" />
              <Button variant="ghost" size="sm" className="mt-2" onClick={() => setPreview(undefined)}>Remove</Button>
            </div>
          ) : (
            <Button variant="secondary" onClick={() => fileRef.current?.click()}>📷 Upload photo/video</Button>
          )}
          <div>
            <p className="mb-2 text-sm font-medium text-[var(--color-text-muted)]">Privacy</p>
            <div className="flex flex-wrap gap-2">
              {PRIVACY_OPTIONS.map(([value, label]) => (
                <button key={value} onClick={() => setPrivacy(value)}
                  className={`rounded-2xl px-3 py-2 text-xs font-semibold ${privacy === value ? "bg-[var(--color-accent)] text-white" : "bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Button className="w-full" onClick={handleSubmit}>Post ✨</Button>
        </div>
      </Modal>
    </>
  );
}
