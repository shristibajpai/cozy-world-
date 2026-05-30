"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDuration } from "@/lib/utils";

interface VoiceNoteRecorderProps {
  onSend: (url: string, duration: number) => void;
  disabled?: boolean;
}

export function VoiceNoteRecorder({ onSend, disabled }: VoiceNoteRecorderProps) {
  const [recording, setRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    if (disabled) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => onSend(reader.result as string, duration);
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRef.current = recorder;
      recorder.start();
      setRecording(true);
      setDuration(0);
      intervalRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch {
      // Fallback mock voice note
      setRecording(true);
      setDuration(0);
      intervalRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    }
  };

  const stopRecording = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRecording(false);
    if (mediaRef.current?.state === "recording") {
      mediaRef.current.stop();
    } else if (duration > 0) {
      onSend("voice-note-mock", duration);
    }
    setDuration(0);
  };

  return (
    <div className="flex items-center gap-2">
      {!recording ? (
        <Button variant="secondary" size="sm" onClick={startRecording} disabled={disabled}>🎙️</Button>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl bg-red-100 px-3 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          <span className="text-sm font-medium text-red-800">{formatDuration(duration)}</span>
          <Button variant="danger" size="sm" onClick={stopRecording}>Send</Button>
        </div>
      )}
    </div>
  );
}
