"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/context/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { MascotBubble } from "@/components/mascots/MascotBubble";

export function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("demo@cozy.world");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await login(email, password);
    setLoading(false);
    if (!result.ok) setError(result.error ?? "Login failed");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <div className="mb-2 text-5xl">🥔🎋</div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Welcome back!</h1>
          <p className="text-sm text-[var(--color-text-muted)]">Your cozy private world awaits</p>
        </div>

        <MascotBubble mascot="both" message="Demo: demo@cozy.world / demo1234" />

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In 🔐"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-[var(--color-text-muted)]">
          New here?{" "}
          <Link href="/auth/signup" className="font-semibold text-[var(--color-accent)]">
            Create account
          </Link>
        </p>
      </Card>
    </motion.div>
  );
}

export function SignupForm() {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await signup(name, email, password, handle);
    setLoading(false);
    if (!result.ok) setError(result.error ?? "Signup failed");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <div className="mb-2 text-5xl">✨</div>
          <h1 className="text-2xl font-bold">Join the cozy world</h1>
          <p className="text-sm text-[var(--color-text-muted)]">Private · Cute · Safe</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Handle" placeholder="@username" value={handle} onChange={(e) => setHandle(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating..." : "Create Account 🌟"}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-[var(--color-text-muted)]">
          Have an account?{" "}
          <Link href="/auth/login" className="font-semibold text-[var(--color-accent)]">Sign in</Link>
        </p>
      </Card>
    </motion.div>
  );
}
