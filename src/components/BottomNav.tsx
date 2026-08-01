"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/dashboard", label: "Home", icon: HomeIcon },
  { href: "/timeline", label: "Timeline", icon: TimelineIcon },
  { href: "/gallery", label: "Gallery", icon: GalleryIcon },
  { href: "/feedback", label: "Feedback", icon: FeedbackIcon },
  { href: "/profile", label: "Profile", icon: ProfileIcon }
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur border-t border-line px-4 py-3 flex items-center justify-between">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-pill transition ${
              active ? "bg-ink text-cream" : "text-muted"
            }`}
          >
            <Icon active={!!active} />
            <span className="text-[10px] font-semibold">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 9.2l7-6.2 7 6.2v7.3a1 1 0 01-1 1h-4v-5.2H8v5.2H4a1 1 0 01-1-1V9.2z"
        stroke={active ? "#faf6f0" : "currentColor"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function TimelineIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.2" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" />
      <path d="M10 6.2v4l3 1.9" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function GalleryIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2.5" y="4" width="15" height="12" rx="2" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" />
      <path d="M2.5 13.2l4-4 3 3 4-5 3.5 4.5" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function FeedbackIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3 4.3h14v9H8.3l-4.3 4v-4H3v-9z" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="6.6" r="3.3" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" />
      <path d="M3.2 17c1.2-3.4 4-4.8 6.8-4.8s5.6 1.4 6.8 4.8" stroke={active ? "#faf6f0" : "currentColor"} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
