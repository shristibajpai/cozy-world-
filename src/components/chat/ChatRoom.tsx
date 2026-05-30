"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import type { ChatMessage } from "@/lib/types";
import { formatTime, formatDuration } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FileUploadZone, FilePreview } from "./FileUploadZone";
import { VoiceNoteRecorder } from "./VoiceNoteRecorder";
import { CameraCapture, type CameraMode } from "./CameraCapture";

interface ChatRoomProps {
  chatId: string;
  otherUserId?: string;
}

function MessageBubble({ message, isMe, senderEmoji }: { message: ChatMessage; isMe: boolean; senderEmoji: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2 ${isMe ? "flex-row-reverse" : ""}`}>
      {!isMe && <Avatar emoji={senderEmoji} size="sm" />}
      <div className={`max-w-[80%] rounded-3xl px-4 py-2.5 ${isMe ? "rounded-br-md text-white" : "rounded-bl-md text-[var(--color-text)]"}`}
        style={{ background: isMe ? "var(--color-chat-me)" : "var(--color-chat-other)" }}>
        {message.type === "text" && <p className="text-sm">{message.content}</p>}
        {message.type === "voice" && (
          <div className="flex items-center gap-2">
            <span>🎙️</span>
            {message.content.startsWith("data:") ? (
              <audio controls className="h-8 max-w-[180px]" src={message.content} />
            ) : (
              <span className="text-xs opacity-80">{formatDuration(message.duration ?? 0)}</span>
            )}
          </div>
        )}
        {message.type === "photo" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={message.content} alt="Photo" className="max-h-56 rounded-2xl object-cover" />
        )}
        {message.type === "video" && (
          <video src={message.content} controls className="max-h-56 w-full rounded-2xl" />
        )}
        {!["text", "voice", "photo", "video"].includes(message.type) && (
          <FilePreview type={message.type} url={message.content} name={message.fileName} size={message.fileSize} />
        )}
        {message.reactions.length > 0 && (
          <div className="mt-1 flex gap-1">{message.reactions.map((r, i) => <span key={i} className="text-xs">{r.emoji}</span>)}</div>
        )}
        <p className={`mt-1 text-[10px] ${isMe ? "opacity-70" : "text-[var(--color-text-muted)]"}`}>
          {formatTime(message.createdAt)}{message.readBy.length > 1 ? " ✓✓" : " ✓"}
        </p>
      </div>
    </motion.div>
  );
}

export function ChatRoom({ chatId, otherUserId }: ChatRoomProps) {
  const {
    sendMessage, addChatFile, getUser, currentUser, state, chats,
    setTyping, markChatRead, togglePinFile, toggleFavoriteFile,
  } = useApp();
  const [text, setText] = useState("");
  const [tab, setTab] = useState<"chat" | "files">("chat");
  const [fileSearch, setFileSearch] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraMode, setCameraMode] = useState<CameraMode>("photo");
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quickPhotoRef = useRef<HTMLInputElement>(null);

  const chat = chats.find((c) => c.id === chatId);
  const privacy = state.privacy;
  const other = otherUserId ? getUser(otherUserId) : undefined;
  const canMessage = chat?.isGroup || !other || (
    privacy.allowDMsFrom === "friends" && other.isFriend
  ) || (
    privacy.allowDMsFrom === "close-friends" && other.isCloseFriend
  );

  const canMedia = canMessage && (privacy.allowPhotoSharing || privacy.allowVideoSharing);

  useEffect(() => { markChatRead(chatId); }, [chatId, markChatRead]);

  const handleTyping = (val: string) => {
    setText(val);
    setTyping(chatId, true);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => setTyping(chatId, false), 1500);
  };

  const handleSend = () => {
    if (!text.trim() || !canMessage) return;
    sendMessage(chatId, { senderId: currentUser.id, type: "text", content: text.trim() });
    setText("");
    setTyping(chatId, false);
  };

  const sendMedia = (url: string, type: "photo" | "video", fileName: string, duration?: number) => {
    if (!canMessage) return;
    if (type === "photo" && !privacy.allowPhotoSharing) return;
    if (type === "video" && !privacy.allowVideoSharing) return;

    sendMessage(chatId, {
      senderId: currentUser.id,
      type,
      content: url,
      fileName,
      mimeType: type === "photo" ? "image/jpeg" : "video/webm",
      fileSize: Math.round(url.length * 0.75),
      duration,
    });
    addChatFile(chatId, {
      name: fileName,
      mimeType: type === "photo" ? "image/jpeg" : "video/webm",
      size: Math.round(url.length * 0.75),
      url,
    });
  };

  const handleCameraCapture = (url: string, mode: CameraMode, duration?: number) => {
    const name = mode === "photo" ? `photo_${Date.now()}.jpg` : `video_${Date.now()}.webm`;
    sendMedia(url, mode === "photo" ? "photo" : "video", name, duration);
  };

  const handleFileUpload = (data: { url: string; name: string; mimeType: string; size: number; type: ChatMessage["type"] }) => {
    if (!privacy.allowFileSharing || !canMessage) return;
    sendMessage(chatId, {
      senderId: currentUser.id, type: data.type, content: data.url,
      fileName: data.name, mimeType: data.mimeType, fileSize: data.size,
    });
    addChatFile(chatId, { name: data.name, mimeType: data.mimeType, size: data.size, url: data.url });
  };

  const handleVoice = (url: string, duration: number) => {
    if (!privacy.allowVoiceNotes || !canMessage) return;
    sendMessage(chatId, { senderId: currentUser.id, type: "voice", content: url, duration });
  };

  const openCamera = (mode: CameraMode) => {
    setCameraMode(mode);
    setCameraOpen(true);
  };

  const filteredFiles = chat?.files.filter((f) =>
    f.name.toLowerCase().includes(fileSearch.toLowerCase())
  ).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) ?? [];

  if (!chat) return null;

  const typingNames = chat.typingUserIds
    .filter((id) => id !== currentUser.id)
    .map((id) => getUser(id)?.name).filter(Boolean);

  return (
    <>
      <div className="flex h-[calc(100dvh-8rem)] flex-col">
        <div className="flex border-b border-[var(--color-border)]">
          {(["chat", "files"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 text-sm font-semibold ${tab === t ? "border-b-2 border-[var(--color-accent)] text-[var(--color-accent)]" : "text-[var(--color-text-muted)]"}`}>
              {t === "chat" ? "💬 Chat" : "📁 Files"}
            </button>
          ))}
        </div>

        {tab === "chat" ? (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {chat.messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg}
                  isMe={msg.senderId === currentUser.id}
                  senderEmoji={msg.senderId === currentUser.id ? currentUser.avatar : (getUser(msg.senderId)?.avatar ?? "👤")} />
              ))}
            </div>
            {typingNames.length > 0 && (
              <p className="px-4 text-xs text-[var(--color-text-muted)]">{typingNames.join(", ")} typing...</p>
            )}
            <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] p-3">
              {canMedia && (
                <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
                  <MediaButton icon="📷" label="Camera" disabled={!privacy.allowPhotoSharing}
                    onClick={() => openCamera("photo")} />
                  <MediaButton icon="🎬" label="Record" disabled={!privacy.allowVideoSharing}
                    onClick={() => openCamera("video")} />
                  <MediaButton icon="🖼️" label="Gallery" disabled={!privacy.allowPhotoSharing}
                    onClick={() => quickPhotoRef.current?.click()} />
                  <VoiceNoteRecorder onSend={handleVoice} disabled={!canMessage} />
                </div>
              )}
              <input ref={quickPhotoRef} type="file" accept="image/*,video/*" className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    const isVideo = file.type.startsWith("video/");
                    sendMedia(reader.result as string, isVideo ? "video" : "photo", file.name);
                  };
                  reader.readAsDataURL(file);
                  e.target.value = "";
                }} />
              {privacy.allowFileSharing && <FileUploadZone onUpload={handleFileUpload} disabled={!canMessage} />}
              <div className="mx-auto mt-2 flex max-w-lg items-end gap-2">
                <div className="flex-1">
                  <Input placeholder="Message..." value={text} onChange={(e) => handleTyping(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()} disabled={!canMessage} />
                </div>
                <Button size="sm" onClick={handleSend} disabled={!text.trim() || !canMessage}>Send</Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto p-4">
            <Input placeholder="Search files..." value={fileSearch} onChange={(e) => setFileSearch(e.target.value)} />
            <div className="mt-3 space-y-2">
              {filteredFiles.map((f) => (
                <div key={f.id} className="flex items-center justify-between rounded-2xl bg-[var(--color-surface-alt)] p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{f.pinned ? "📌 " : ""}{f.name}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{f.mimeType}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => togglePinFile(chatId, f.id)} className="text-sm">{f.pinned ? "📌" : "📍"}</button>
                    <button onClick={() => toggleFavoriteFile(chatId, f.id)} className="text-sm">{f.favorite ? "⭐" : "☆"}</button>
                    <a href={f.url} download={f.name} className="text-sm">↓</a>
                  </div>
                </div>
              ))}
              {filteredFiles.length === 0 && <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">No files yet</p>}
            </div>
          </div>
        )}
      </div>

      <CameraCapture
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={handleCameraCapture}
        initialMode={cameraMode}
      />
    </>
  );
}

function MediaButton({ icon, label, onClick, disabled }: { icon: string; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex shrink-0 flex-col items-center gap-0.5 rounded-2xl bg-[var(--color-surface-alt)] px-3 py-2 transition active:scale-95 disabled:opacity-40"
    >
      <span className="text-lg">{icon}</span>
      <span className="text-[10px] font-semibold text-[var(--color-text-muted)]">{label}</span>
    </button>
  );
}
