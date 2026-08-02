"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function SplashPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (session) {
        router.replace("/dashboard");
        return;
      }
      const seenOnboarding = document.cookie.includes("cc_onboarded=1");
      router.replace(seenOnboarding ? "/login" : "/welcome");
    }, 3000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center max-w-md mx-auto"
      style={{ background: "radial-gradient(120% 100% at 50% 30%, #9c2f3c 0%, #6e1f2a 45%, #0d0a08 100%)" }}
    >
      <div className="animate-[splashIn_0.7s_ease-out]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-icon.png"
          alt="Crimson Concepts"
          className="w-24 h-24 rounded-[28px] shadow-2xl"
        />
      </div>
      <div className="mt-6 text-cream/80 text-[11px] font-mono tracking-[0.2em]">
        IMMORTALIZING YOUR SPECIAL MOMENTS
      </div>
      <style>{`
        @keyframes splashIn {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </main>
  );
}
