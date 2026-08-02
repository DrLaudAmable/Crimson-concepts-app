"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logomark from "@/components/Logomark";

const slides = [
  {
    image: "/images/hero-bg-mobile.jpg",
    title: <>Your world,<br />at your fingertips.</>,
    body: "From first consultation to final delivery — everything about your shoot, in one refined place."
  },
  {
    image: "/images/hero-portrait-1.jpg",
    title: <>Watch your story<br />take shape.</>,
    body: "Track every stage of your wedding, shoot, or event — from booking to editing to delivery day."
  },
  {
    image: "/images/hero-portrait-2.jpg",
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
    <main className="relative min-h-screen max-w-md mx-auto overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={slide.image}
        src={slide.image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,8,7,0.55) 0%, rgba(10,8,7,0.05) 22%, rgba(10,8,7,0.15) 55%, rgba(10,8,7,0.96) 92%)" }}
      />

      <div className="relative z-10 min-h-screen flex flex-col px-6 pt-10 pb-8">
        <div className="flex items-center justify-between mb-auto">
          <Logomark size={32} />
          <button onClick={finish} className="text-xs text-cream/80 font-medium">
            Skip
          </button>
        </div>

        <div className="mt-8">
          <h2 className="font-display text-[26px] leading-tight mb-3 text-cream">{slide.title}</h2>
          <p className="text-sm text-cream/70 leading-relaxed max-w-[300px] mb-8">{slide.body}</p>

          <div className="flex gap-1.5 mb-6">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-pill transition-all ${i === index ? "w-5 bg-crimson" : "w-1.5 bg-cream/25"}`}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <button onClick={next} className="pill-btn inline-flex items-center gap-2.5">
              {index === slides.length - 1 ? "Get Started" : "Continue"}
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="#faf6f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
