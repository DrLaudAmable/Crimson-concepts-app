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
          <Row href="/profile/bookings" label="My Bookings" />
          <Row href="/profile/moodboards" label="Saved Moodboards" />
          <Row href="/profile/documents" label="Contracts & Documents" />
          <Row href="/profile/address" label="Delivery Address" />
        </div>

        <div className="card divide-y divide-line mb-6">
          <Row href="/profile/notifications" label="Notifications" badge={unreadCount || undefined} />
          <Row href="/profile/refer" label="Refer a Friend" />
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

function Row({ href, label, badge }: { href: string; label: string; badge?: number }) {
  return (
    <Link href={href} className="flex items-center justify-between px-4 py-3.5 text-sm">
      <span>{label}</span>
      <span className="flex items-center gap-2">
        {badge ? (
          <span className="text-[10px] font-mono bg-crimson text-white rounded-pill px-2 py-0.5">{badge}</span>
        ) : null}
        <span className="text-muted">›</span>
      </span>
    </Link>
  );
}
