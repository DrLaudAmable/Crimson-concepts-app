import Link from "next/link";

export default function SubpageHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="pt-16 pb-5 px-6">
      <div className="flex items-center justify-between mb-5">
        <Link
          href="/profile"
          aria-label="Back to Profile"
          className="w-10 h-10 rounded-full bg-white border border-line flex items-center justify-center shadow-card"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M12 4L6 10l6 6" stroke="#141110" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
      <div className="text-[11px] font-mono text-crimson font-medium mb-1">{eyebrow}</div>
      <h1 className="font-display text-2xl">{title}</h1>
    </header>
  );
}
