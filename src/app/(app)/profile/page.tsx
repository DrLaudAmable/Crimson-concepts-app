import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;
  const [client, unreadCount] = await Promise.all([
    prisma.client.findUnique({ where: { id: userId } }),
    prisma.notification.count({ where: { clientId: userId, read: false } })
  ]);

  const initials = client?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">Account</div>
        <h1 className="font-display text-2xl">Profile</h1>
      </header>

      <div className="px-6">
        <div className="flex flex-col items-center mb-7">
          <div className="w-20 h-20 rounded-full bg-ink text-cream flex items-center justify-center font-display text-2xl mb-3">
            {initials}
          </div>
          <h2 className="font-display text-lg">{client?.name}</h2>
          <div className="text-xs text-muted">{client?.email} · {client?.city}</div>
        </div>

        <div className="card divide-y divide-line mb-4">
          <Row href="/profile/bookings" label="My Bookings" icon={<BookingsIcon />} />
          <Row href="/profile/moodboards" label="Saved Moodboards" icon={<MoodboardIcon />} />
          <Row href="/profile/documents" label="Contracts & Documents" icon={<DocsIcon />} />
          <Row href="/profile/address" label="Delivery Address" icon={<AddressIcon />} />
        </div>

        <div className="card divide-y divide-line mb-6">
          <Row href="/profile/notifications" label="Notifications" icon={<BellIcon />} badge={unreadCount || undefined} />
          <Row href="/profile/refer" label="Refer a Friend" icon={<ReferIcon />} />
          <div className="px-4 py-3.5">
            <SignOutButton />
          </div>
        </div>

        <div className="flex items-center justify-center gap-5 mb-3">
          <a href="mailto:info@crimsonmoments.com" className="text-[11px] text-muted">
            Email us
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
        <div className="text-center text-[11px] font-mono text-muted mb-4">
          <a href="https://crimsonmoments.com" target="_blank" rel="noopener noreferrer">
            crimsonmoments.com
          </a>
        </div>
      </div>
    </div>
  );
}

function Row({
  href,
  label,
  icon,
  badge
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}) {
  return (
    <Link href={href} className="flex items-center justify-between px-4 py-3 text-sm">
      <span className="flex items-center gap-3">
        <span className="icon-badge">{icon}</span>
        {label}
      </span>
      <span className="flex items-center gap-2">
        {badge ? (
          <span className="text-[10px] font-mono bg-crimson text-white rounded-pill px-2 py-0.5">{badge}</span>
        ) : null}
        <span className="text-muted">›</span>
      </span>
    </Link>
  );
}

function BookingsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="4" width="14" height="12" rx="2" stroke="#a4293a" strokeWidth="1.4" />
      <path d="M3 8h14" stroke="#a4293a" strokeWidth="1.4" />
    </svg>
  );
}
function MoodboardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path d="M10 2l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" stroke="#a4293a" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}
function DocsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path d="M5 2.5h7l3 3v12H5z" stroke="#a4293a" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.5 10h5M7.5 13h5" stroke="#a4293a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function AddressIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path d="M10 2a6 6 0 016 6c0 4.5-6 10-6 10s-6-5.5-6-10a6 6 0 016-6z" stroke="#a4293a" strokeWidth="1.4" />
      <circle cx="10" cy="8" r="2" stroke="#a4293a" strokeWidth="1.4" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path d="M5 8a5 5 0 0110 0c0 3.5 1.5 4.5 1.5 4.5h-13S5 11.5 5 8z" stroke="#a4293a" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8.5 15a1.7 1.7 0 003 0" stroke="#a4293a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function ReferIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <circle cx="7" cy="6" r="2.5" stroke="#a4293a" strokeWidth="1.4" />
      <circle cx="14" cy="12" r="2.5" stroke="#a4293a" strokeWidth="1.4" />
      <path d="M9 7.5l3 3" stroke="#a4293a" strokeWidth="1.4" />
    </svg>
  );
}
