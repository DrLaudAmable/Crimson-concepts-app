"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const slides = [
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <circle cx="28" cy="28" r="24" stroke="#a4293a" strokeWidth="1.3" />
        <circle cx="28" cy="28" r="10" stroke="#a4293a" strokeWidth="1.3" />
        <circle cx="28" cy="28" r="2.5" fill="#a4293a" />
      </svg>
    ),
    title: <>Your world,<br />at your fingertips.</>,
    body: "From first consultation to final delivery — everything about your shoot, in one refined place."
  },
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <path d="M10 44V22l18-14 18 14v22H10z" stroke="#a4293a" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="28" cy="30" r="6" stroke="#a4293a" strokeWidth="1.3" />
      </svg>
    ),
    title: <>Watch your story<br />take shape.</>,
    body: "Track every stage of your wedding, shoot, or event — from booking to editing to delivery day."
  },
  {
    icon: (
      <svg viewBox="0 0 56 56" fill="none">
        <rect x="8" y="12" width="40" height="32" rx="4" stroke="#a4293a" strokeWidth="1.3" />
        <path d="M8 36l12-10 8 7 10-11 10 9" stroke="#a4293a" strokeWidth="1.3" strokeLinejoin="round" />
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
    <main className="min-h-screen bg-cream flex flex-col justify-between px-8 py-14 max-w-md mx-auto">
      <div className="text-center pt-2">
        <div className="font-display text-lg tracking-wide">CRIMSON CONCEPTS</div>
      </div>

      <div className="flex flex-col items-start flex-1 justify-center">
        <div className="w-14 h-14 mb-8">{slide.icon}</div>
        <h2 className="font-display text-[28px] leading-tight mb-3.5">{slide.title}</h2>
        <p className="text-sm text-muted leading-relaxed max-w-[280px]">{slide.body}</p>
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
        <div className="flex items-center justify-between">
          <button onClick={finish} className="text-sm text-muted font-medium">
            Skip
          </button>
          <button
            onClick={next}
            className="w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center"
            aria-label="Next"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 9h10M9 4l5 5-5 5" stroke="#faf6f0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
