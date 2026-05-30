import type { MessageType } from "./types";

const CODE_EXTS = [".py", ".js", ".ts", ".tsx", ".jsx", ".cpp", ".java", ".c", ".go", ".rs", ".html", ".css"];
const DOC_EXTS = [".docx", ".pptx", ".txt", ".pdf", ".zip"];

export function getFileCategory(name: string, mime: string): MessageType {
  const lower = name.toLowerCase();
  if (mime.startsWith("image/")) return "photo";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  if (mime === "application/pdf" || lower.endsWith(".pdf")) return "pdf";
  if (CODE_EXTS.some((e) => lower.endsWith(e))) return "code";
  if (DOC_EXTS.some((e) => lower.endsWith(e))) return "doc";
  if (lower.endsWith(".zip") || mime.includes("zip")) return "zip";
  return "file";
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function fileIcon(type: MessageType): string {
  const icons: Record<MessageType, string> = {
    text: "💬", voice: "🎙️", photo: "🖼️", video: "🎬", audio: "🎵",
    pdf: "📄", doc: "📝", code: "💻", zip: "📦", file: "📎",
  };
  return icons[type];
}

export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function readFileWithProgress(
  file: File,
  onProgress: (pct: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    reader.onload = () => { onProgress(100); resolve(reader.result as string); };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
