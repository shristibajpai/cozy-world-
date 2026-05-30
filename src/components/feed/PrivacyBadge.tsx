import type { PrivacyLevel } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";

const labels: Record<PrivacyLevel, { icon: string; text: string }> = {
  "only-me": { icon: "🔒", text: "Only Me" },
  "selected-friends": { icon: "✨", text: "Selected" },
  "close-friends": { icon: "⭐", text: "Close Friends" },
  "all-friends": { icon: "💜", text: "All Friends" },
};

export function PrivacyBadge({ level }: { level: PrivacyLevel }) {
  const { icon, text } = labels[level];
  return (
    <Badge variant={level === "close-friends" ? "accent" : "default"}>
      {icon} {text}
    </Badge>
  );
}
