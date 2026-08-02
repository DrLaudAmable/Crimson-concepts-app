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
    <main className="min-h-screen flex flex-col items-center justify-center max-w-md mx-auto bg-black">
      <div className="animate-[splashPop_0.9s_cubic-bezier(0.16,1,0.3,1)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-icon.png" alt="Crimson Concepts" className="w-28 h-28" />
      </div>
      <style>{`
        @keyframes splashPop {
          0% { opacity: 0; transform: scale(0.7) rotate(-8deg); }
          60% { opacity: 1; transform: scale(1.06) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
      `}</style>
    </main>
  );
}
