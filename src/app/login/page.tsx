"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Logomark from "@/components/Logomark";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false
    });

    setLoading(false);
    if (res?.error) {
      setError("That email or password doesn't match our records.");
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-cream flex flex-col justify-center px-7 py-16 max-w-md mx-auto">
      <div className="mb-10">
        <Logomark size={40} />
        <div className="text-[11px] tracking-wide text-crimson font-mono font-medium mt-5 mb-3">
          Client Access
        </div>
        <h1 className="font-display text-3xl mb-2">Welcome back.</h1>
        <p className="text-sm text-muted">
          Sign in to view your moments, gallery, and payments.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-ink mb-2">Email</label>
          <input
            className="input-field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink mb-2">Password</label>
          <input
            className="input-field"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </div>

        {error && <p className="text-sm text-crimson-dark">{error}</p>}

        <button type="submit" disabled={loading} className="pill-btn w-full mt-2">
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <p className="text-center text-sm text-muted mt-8">
        New client?{" "}
        <a href="mailto:info@crimsonmoments.com" className="text-crimson font-semibold">
          Get in touch with our studio
        </a>
      </p>

      <div className="flex items-center justify-center gap-5 mt-5">
        <a href="mailto:info@crimsonmoments.com" className="text-[11px] text-muted">
          Email
        </a>
        <span className="text-line">·</span>
        <a href="https://wa.me/233556118361" target="_blank" rel="noopener noreferrer" className="text-[11px] text-muted">
          WhatsApp
        </a>
        <span className="text-line">·</span>
        <a href="tel:+233556118361" className="text-[11px] text-muted">
          Call
        </a>
      </div>

      <p className="text-center text-[11px] text-muted mt-14 font-mono">
        <a href="https://crimsonmoments.com" target="_blank" rel="noopener noreferrer">
          crimsonmoments.com
        </a>
      </p>
    </main>
  );
}
