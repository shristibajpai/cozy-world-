"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { formatDuration } from "@/lib/utils";

export type CallMode = "voice" | "video";

interface CallOverlayProps {
  open: boolean;
  mode: CallMode;
  participantName: string;
  participantAvatar?: string;
  onClose: () => void;
}

export function CallOverlay({ open, mode, participantName, participantAvatar = "👤", onClose }: CallOverlayProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    if (!open) {
      stopStream();
      setSeconds(0);
      setConnected(false);
      setMuted(false);
      setCameraOff(false);
      setError("");
      return;
    }

    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: mode === "video",
        });
        streamRef.current = stream;
        if (localVideoRef.current && mode === "video") {
          localVideoRef.current.srcObject = stream;
          await localVideoRef.current.play().catch(() => {});
        }
        setTimeout(() => setConnected(true), 1200);
      } catch {
        setError("Microphone/camera permission required for calls.");
      }
    };
    start();
    return () => stopStream();
  }, [open, mode, stopStream]);

  useEffect(() => {
    if (!open || !connected) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [open, connected]);

  useEffect(() => {
    streamRef.current?.getAudioTracks().forEach((t) => { t.enabled = !muted; });
  }, [muted]);

  useEffect(() => {
    streamRef.current?.getVideoTracks().forEach((t) => { t.enabled = !cameraOff; });
  }, [cameraOff]);

  const endCall = () => {
    stopStream();
    onClose();
  };

  const isVideo = mode === "video";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-[#0a0a12]"
        >
          <div className="safe-top px-4 py-3 text-center text-white">
            <p className="text-sm text-white/70">{connected ? formatDuration(seconds) : "Connecting..."}</p>
            <p className="text-lg font-bold">{participantName}</p>
            {connected && <p className="text-xs text-green-400">● Connected</p>}
          </div>

          <div className="relative flex-1 overflow-hidden">
            {error ? (
              <div className="flex h-full items-center justify-center px-6 text-center text-sm text-white/80">{error}</div>
            ) : isVideo ? (
              <>
                <div className="flex h-full items-center justify-center bg-gradient-to-b from-[#1a1a2e] to-[#0a0a12]">
                  {connected ? (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                      <span className="text-7xl">{participantAvatar}</span>
                      <p className="mt-2 text-sm text-white/60">{participantName}</p>
                    </motion.div>
                  ) : (
                    <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-6xl">
                      {participantAvatar}
                    </motion.div>
                  )}
                </div>
                {!cameraOff && (
                  <div className="absolute bottom-4 right-4 h-36 w-28 overflow-hidden rounded-2xl border-2 border-white/40 shadow-xl">
                    <video ref={localVideoRef} playsInline muted className="h-full w-full scale-x-[-1] object-cover" />
                  </div>
                )}
                {cameraOff && (
                  <div className="absolute bottom-4 right-4 flex h-36 w-28 items-center justify-center rounded-2xl border-2 border-white/20 bg-black/60 text-3xl">
                    🚫
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <motion.div
                  animate={{ scale: connected && !muted ? [1, 1.06, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="flex h-36 w-36 items-center justify-center rounded-full bg-white/10 text-7xl ring-4 ring-[var(--color-accent)]/50"
                >
                  {participantAvatar}
                </motion.div>
                <p className="text-sm text-white/60">{connected ? "On call" : "Calling..."}</p>
              </div>
            )}
          </div>

          <div className="safe-bottom flex items-center justify-center gap-5 px-4 py-8">
            <CallButton icon={muted ? "🔇" : "🎤"} label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)} active={muted} />
            {isVideo && (
              <CallButton icon={cameraOff ? "📷" : "🎦"} label={cameraOff ? "Cam on" : "Cam off"} onClick={() => setCameraOff(!cameraOff)} active={cameraOff} />
            )}
            <button onClick={endCall} className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-2xl text-white shadow-lg active:scale-95">
              📵
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CallButton({ icon, label, onClick, active }: { icon: string; label: string; onClick: () => void; active?: boolean }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 active:scale-95">
      <span className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${active ? "bg-white text-black" : "bg-white/20 text-white"}`}>
        {icon}
      </span>
      <span className="text-[10px] text-white/70">{label}</span>
    </button>
  );
}
