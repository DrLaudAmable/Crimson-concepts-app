"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("amara.boateng@email.com");
  const [password, setPassword] = useState("password123");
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
        <div className="text-[11px] tracking-wide text-crimson font-mono font-medium mb-3">
          Client Access
        </div>
        <h1 className="font-display text-3xl mb-2">Welcome back.</h1>
        <p className="text-sm text-muted">
          Sign in to view your project, gallery, and payments.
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
        <a href="mailto:hello@crimsonmoments.com" className="text-crimson font-semibold">
          Get in touch with our studio
        </a>
      </p>

      <p className="text-center text-[11px] text-muted mt-16 font-mono">
        crimsonmoments.com
      </p>
    </main>
  );
}
