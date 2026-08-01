import Link from "next/link";

export default function SubpageHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="pt-16 pb-5 px-6">
      <Link href="/profile" className="text-xs text-muted mb-3 inline-block">
        ‹ Profile
      </Link>
      <div className="text-[11px] font-mono text-crimson font-medium mb-1">{eyebrow}</div>
      <h1 className="font-display text-2xl">{title}</h1>
    </header>
  );
}
