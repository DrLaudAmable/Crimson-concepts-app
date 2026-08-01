"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logomark from "@/components/Logomark";

const slides = [
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="22" stroke="#f6efe4" strokeWidth="1.3" />
        <circle cx="28" cy="28" r="9" stroke="#f6efe4" strokeWidth="1.3" />
        <circle cx="28" cy="28" r="2.5" fill="#f6efe4" />
      </svg>
    ),
    title: <>Your world,<br />at your fingertips.</>,
    body: "From first consultation to final delivery — everything about your shoot, in one refined place."
  },
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M10 44V22l18-14 18 14v22H10z" stroke="#f6efe4" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="28" cy="30" r="6" stroke="#f6efe4" strokeWidth="1.3" />
      </svg>
    ),
    title: <>Watch your story<br />take shape.</>,
    body: "Track every stage of your wedding, shoot, or event — from booking to editing to delivery day."
  },
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <rect x="8" y="12" width="40" height="32" rx="4" stroke="#f6efe4" strokeWidth="1.3" />
        <path d="M8 36l12-10 8 7 10-11 10 9" stroke="#f6efe4" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
    title: <>Your gallery,<br />the moment it&apos;s ready.</>,
    body: "Payments, moodboards, and final galleries — delivered straight to you, beautifully."
  }
];

export default function WelcomePage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  function finish() {
    document.cookie = "cc_onboarded=1; path=/; max-age=31536000";
    router.push("/login");
  }

  function next() {
    if (index < slides.length - 1) setIndex(index + 1);
    else finish();
  }

  const slide = slides[index];

  return (
    <main className="min-h-screen bg-cream flex flex-col px-6 pt-10 pb-8 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Logomark size={32} />
        <button onClick={finish} className="text-xs text-muted font-medium">
          Skip
        </button>
      </div>

      <div
        className="relative rounded-card overflow-hidden flex-shrink-0 flex items-center justify-center mb-8"
        style={{
          height: "46vh",
          minHeight: 260,
          background: "radial-gradient(120% 100% at 30% 20%, #b6394a 0%, #7c1f2b 55%, #2c0e13 100%)"
        }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(60% 60% at 75% 85%, #cead77 0%, transparent 70%)" }}
        />
        <div className="w-20 h-20 relative z-10">{slide.icon}</div>
      </div>

      <div className="flex-1">
        <h2 className="font-display text-[26px] leading-tight mb-3">{slide.title}</h2>
        <p className="text-sm text-muted leading-relaxed max-w-[300px]">{slide.body}</p>
      </div>

      <div>
        <div className="flex gap-1.5 justify-center mb-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-pill transition-all ${i === index ? "w-5 bg-crimson" : "w-1.5 bg-line"}`}
            />
          ))}
        </div>
        <button onClick={next} className="pill-btn w-full">
          {index === slides.length - 1 ? "Get Started" : "Continue"}
        </button>
      </div>
    </main>
  );
}
