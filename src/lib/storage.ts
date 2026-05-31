import { seedState } from "./seed";
import type { AppState, AuthSession } from "./types";

const APP_KEY = "cozy-world-app";
const AUTH_KEY = "cozy-world-auth";

export function loadState(): AppState {
  if (typeof window === "undefined") return seedState;
  try {
    const raw = localStorage.getItem(APP_KEY);
    if (!raw) return seedState;
    const parsed = JSON.parse(raw);
    return {
      ...seedState,
      ...parsed,
      // Ensure new fields exist for existing stored states
      follows: parsed.follows ?? seedState.follows,
      followRequests: parsed.followRequests ?? [],
      blocks: parsed.blocks ?? [],
      mutes: parsed.mutes ?? [],
      messageRequests: parsed.messageRequests ?? [],
      users: (parsed.users ?? seedState.users).map((u: AppState["users"][0]) => ({
        ...u,
        followerCount: u.followerCount ?? 0,
        followingCount: u.followingCount ?? 0,
      })),
    };
  } catch {
    return seedState;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(APP_KEY, JSON.stringify(state));
}

export function loadSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession | null): void {
  if (typeof window === "undefined") return;
  if (session) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  else localStorage.removeItem(AUTH_KEY);
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function generateCode(length = 6): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password + "cozy-salt-v1");
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
