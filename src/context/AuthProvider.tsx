"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from "react";
import { generateId, hashPassword, loadSession, loadState, saveSession, saveState } from "@/lib/storage";
import type { AuthSession, UserProfile } from "@/lib/types";

interface AuthContextValue {
  user: UserProfile | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (name: string, email: string, password: string, handle: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const state = loadState();
      const demo = state.registeredAccounts.find((a) => a.email === "demo@cozy.world");
      if (demo && !demo.passwordHash) {
        demo.passwordHash = await hashPassword("demo1234");
        saveState(state);
      }
      const session = loadSession();
      if (session) {
        const found = state.users.find((u) => u.id === session.userId);
        if (found) setUser(found);
      }
      setIsLoading(false);
    };
    init();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const state = loadState();
    const hash = await hashPassword(password);
    const account = state.registeredAccounts.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.passwordHash === hash
    );
    if (!account) return { ok: false, error: "Invalid email or password" };

    const profile = state.users.find((u) => u.id === account.userId);
    if (!profile) return { ok: false, error: "Account not found" };

    const session: AuthSession = { userId: account.userId, token: generateId("tok"), createdAt: new Date().toISOString() };
    saveSession(session);
    saveState({ ...state, currentUserId: account.userId });
    setUser(profile);
    return { ok: true };
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string, handle: string) => {
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters" };
    const state = loadState();

    if (state.registeredAccounts.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "Email already registered" };
    }

    const userId = generateId("user");
    const hash = await hashPassword(password);
    const profile: UserProfile = {
      id: userId, name, email, handle: handle.startsWith("@") ? handle : `@${handle}`,
      avatar: "🌟", bio: "New to the cozy world!", isPrivate: true,
      isCloseFriend: false, isFriend: false, selectedFriend: false,
      joinedAt: new Date().toISOString(), streak: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      followerCount: 0, followingCount: 0,
    };

    saveState({
      ...state,
      users: [...state.users, profile],
      registeredAccounts: [...state.registeredAccounts, { email, passwordHash: hash, userId }],
      currentUserId: userId,
    });

    const session: AuthSession = { userId, token: generateId("tok"), createdAt: new Date().toISOString() };
    saveSession(session);
    setUser(profile);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    saveSession(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isLoading, login, signup, logout }), [user, isLoading, login, signup, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
