"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { formatDuration } from "@/lib/utils";

export type CameraMode = "photo" | "video";

interface CameraCaptureProps {
  open: boolean;
  onClose: () => void;
  onCapture: (dataUrl: string, mode: CameraMode, duration?: number) => void;
  initialMode?: CameraMode;
}

export function CameraCapture({ open, onClose, onCapture, initialMode = "photo" }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const galleryRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<CameraMode>(initialMode);
  const [facing, setFacing] = useState<"user" | "environment">("environment");
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [preview, setPreview] = useState<{ url: string; mode: CameraMode; duration?: number } | null>(null);
  const [error, setError] = useState("");

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    stopStream();
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: mode === "video",
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setError("Camera access denied. Allow camera permission or pick from gallery.");
    }
  }, [facing, mode, stopStream]);

  useEffect(() => {
    if (open && !preview) {
      setMode(initialMode);
      startCamera();
    }
    if (!open) {
      stopStream();
      setPreview(null);
      setRecording(false);
      setRecordSeconds(0);
    }
    return () => stopStream();
  }, [open, initialMode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open && !preview) startCamera();
  }, [facing, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => setRecordSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  const takePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    const url = canvas.toDataURL("image/jpeg", 0.85);
    setPreview({ url, mode: "photo" });
    stopStream();
  };

  const startRecording = () => {
    const stream = streamRef.current;
    if (!stream) return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported("video/webm") ? "video/webm" : undefined });
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const reader = new FileReader();
      reader.onload = () => {
        setPreview({ url: reader.result as string, mode: "video", duration: recordSeconds });
        stopStream();
      };
      reader.readAsDataURL(blob);
    };
    recorderRef.current = recorder;
    recorder.start();
    setRecording(true);
    setRecordSeconds(0);
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    setRecording(false);
  };

  const sendPreview = () => {
    if (!preview) return;
    onCapture(preview.url, preview.mode, preview.duration);
    setPreview(null);
    onClose();
  };

  const handleGallery = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const isVideo = file.type.startsWith("video/");
      onCapture(reader.result as string, isVideo ? "video" : "photo");
      onClose();
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex flex-col bg-black"
        >
          <div className="safe-top flex items-center justify-between px-4 py-3 text-white">
            <button onClick={onClose} className="rounded-full bg-white/20 px-3 py-1 text-sm">✕ Close</button>
            <div className="flex gap-2">
              <button
                onClick={() => { setPreview(null); setMode("photo"); }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${mode === "photo" && !preview ? "bg-white text-black" : "bg-white/20"}`}
              >
                📷 Photo
              </button>
              <button
                onClick={() => { setPreview(null); setMode("video"); }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${mode === "video" && !preview ? "bg-white text-black" : "bg-white/20"}`}
              >
                🎬 Video
              </button>
            </div>
            <button onClick={() => setFacing((f) => (f === "user" ? "environment" : "user"))} className="rounded-full bg-white/20 p-2 text-lg" aria-label="Flip camera">
              🔄
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            {preview ? (
              preview.mode === "photo" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview.url} alt="Preview" className="h-full w-full object-contain" />
              ) : (
                <video src={preview.url} controls className="h-full w-full object-contain" />
              )
            ) : error ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center text-white">
                <p className="text-sm">{error}</p>
                <Button variant="secondary" onClick={() => galleryRef.current?.click()}>📁 Pick from gallery</Button>
              </div>
            ) : (
              <video ref={videoRef} playsInline muted className="h-full w-full object-cover" />
            )}
            {recording && (
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-red-500 px-3 py-1 text-sm font-bold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                {formatDuration(recordSeconds)}
              </div>
            )}
          </div>

          <div className="safe-bottom flex items-center justify-center gap-6 px-4 py-6">
            <input ref={galleryRef} type="file" accept="image/*,video/*" capture="environment" className="hidden" onChange={handleGallery} />
            <button onClick={() => galleryRef.current?.click()} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-xl text-white">
              🖼️
            </button>

            {preview ? (
              <>
                <button onClick={() => { setPreview(null); startCamera(); }} className="rounded-full bg-white/20 px-5 py-3 text-sm font-semibold text-white">
                  Retake
                </button>
                <button onClick={sendPreview} className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-white">
                  Send ✨
                </button>
              </>
            ) : mode === "photo" ? (
              <button onClick={takePhoto} className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-white/30">
                <span className="h-12 w-12 rounded-full bg-white" />
              </button>
            ) : recording ? (
              <button onClick={stopRecording} className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-white">
                ⏹
              </button>
            ) : (
              <button onClick={startRecording} className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-red-400 bg-red-500/80 text-white">
                ●
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
