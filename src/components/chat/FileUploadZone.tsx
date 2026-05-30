"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { getFileCategory, formatFileSize, fileIcon, readFileWithProgress } from "@/lib/file-utils";
import type { MessageType } from "@/lib/types";

interface FileUploadZoneProps {
  onUpload: (data: { url: string; name: string; mimeType: string; size: number; type: MessageType }) => void;
  disabled?: boolean;
}

export function FileUploadZone({ onUpload, disabled }: FileUploadZoneProps) {
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);

  const processFile = useCallback(async (file: File) => {
    setProgress(0);
    const url = await readFileWithProgress(file, setProgress);
    const type = getFileCategory(file.name, file.type);
    onUpload({ url, name: file.name, mimeType: file.type, size: file.size, type });
    setTimeout(() => setProgress(null), 500);
  }, [onUpload]);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) await processFile(file);
  }, [disabled, processFile]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`rounded-2xl border-2 border-dashed p-3 text-center transition ${dragging ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]" : "border-[var(--color-border)]"}`}
    >
      <p className="text-xs text-[var(--color-text-muted)]">Drop files here · PDF · DOCX · code · zip · media</p>
      {progress !== null && (
        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
          className="mt-2 h-1.5 rounded-full bg-[var(--color-accent)]" />
      )}
      <label className="mt-2 inline-block cursor-pointer rounded-2xl bg-[var(--color-surface-alt)] px-3 py-1.5 text-xs font-semibold">
        <input type="file" className="hidden" disabled={disabled}
          accept="image/*,video/*,audio/*,.pdf,.docx,.pptx,.txt,.zip,.py,.js,.ts,.cpp,.java"
          onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} />
        📎 Browse files
      </label>
    </div>
  );
}

export function FilePreview({ type, url, name, size }: { type: MessageType; url: string; name?: string; size?: number }) {
  const icon = fileIcon(type);
  if (type === "photo") return <img src={url} alt={name} className="max-h-40 rounded-2xl object-cover" />;
  if (type === "video") return <video src={url} controls className="max-h-40 w-full rounded-2xl" />;
  if (type === "audio" || type === "voice") return <audio src={url} controls className="w-full" />;
  if (type === "pdf") return (
    <div className="rounded-2xl bg-red-50 p-3">
      <p className="text-sm font-semibold">{icon} {name ?? "PDF"}</p>
      <iframe src={url} className="mt-2 h-32 w-full rounded-xl" title="PDF preview" />
      <a href={url} download={name} className="mt-2 block text-xs text-[var(--color-accent)]">Download ↓</a>
    </div>
  );
  return (
    <div className="rounded-2xl bg-[var(--color-surface-alt)] p-3">
      <p className="text-sm font-semibold">{icon} {name ?? "File"}</p>
      {size && <p className="text-xs text-[var(--color-text-muted)]">{formatFileSize(size)}</p>}
      <a href={url} download={name} className="mt-1 block text-xs text-[var(--color-accent)]">Download ↓</a>
    </div>
  );
}
