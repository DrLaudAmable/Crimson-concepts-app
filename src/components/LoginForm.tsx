"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Logomark from "@/components/Logomark";

export default function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pending = searchParams.get("pending") === "1";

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
    if (res?.error === "PENDING_APPROVAL") {
      setError("Your account is created but still waiting on studio approval. We'll email you once it's ready.");
      return;
    }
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
          Sign in to view your sessions, gallery, and payments.
        </p>
      </div>

      {pending && (
        <div className="bg-crimson-tint text-crimson-dark text-sm rounded-2xl px-4 py-3 mb-6">
          Your account is created and pending studio approval. We'll email you once you're in.
        </div>
      )}

      {googleEnabled && (
        <>
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="pill-btn-outline w-full mb-5 flex items-center justify-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 20 20">
              <path fill="#4285F4" d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.38a4.6 4.6 0 01-2 3.02v2.5h3.23c1.9-1.75 2.99-4.33 2.99-7.31z" />
              <path fill="#34A853" d="M10 20c2.7 0 4.96-.89 6.62-2.42l-3.23-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.06v2.59A10 10 0 0010 20z" />
              <path fill="#FBBC05" d="M4.41 11.92A5.99 5.99 0 014.09 10c0-.67.11-1.32.32-1.92V5.49H1.06A10 10 0 000 10c0 1.61.39 3.14 1.06 4.51z" />
              <path fill="#EA4335" d="M10 3.96c1.47 0 2.79.5 3.82 1.49l2.87-2.87C14.95.99 12.7 0 10 0 6.09 0 2.71 2.24 1.06 5.49l3.35 2.59C5.2 5.72 7.4 3.96 10 3.96z" />
            </svg>
            Continue with Google
          </button>
          <div className="flex items-center gap-3 mb-6 text-[11px] text-muted font-mono">
            <div className="flex-1 h-px bg-line" /> OR <div className="flex-1 h-px bg-line" />
          </div>
        </>
      )}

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

        <div className="flex justify-center mt-2">
          <button type="submit" disabled={loading} className="pill-btn inline-flex items-center gap-2.5">
            {loading ? "Signing in…" : "Sign In"}
            {!loading && (
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="#faf6f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </form>

      <p className="text-center text-sm text-muted mt-6">
        New client? <Link href="/signup" className="text-crimson font-semibold">Create an account</Link>
      </p>
      <p className="text-center text-sm text-muted mt-2">
        Or{" "}
        <a href="mailto:info@crimsonmoments.com" className="text-crimson font-semibold">
          get in touch with our studio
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
