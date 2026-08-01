import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SubpageHeader from "@/components/SubpageHeader";

export default async function NotificationsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const notifications = await prisma.notification.findMany({
    where: { clientId: userId },
    orderBy: { createdAt: "desc" }
  });

  // Mark all as read once viewed
  await prisma.notification.updateMany({
    where: { clientId: userId, read: false },
    data: { read: true }
  });

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="Notifications" />
      <div className="px-6">
        {notifications.length === 0 && (
          <p className="text-sm text-muted">No updates yet — we'll let you know here when there's news on your project.</p>
        )}
        <div className="card divide-y divide-line">
          {notifications.map((n) => (
            <div key={n.id} className="px-4 py-4">
              <p className="text-sm">{n.message}</p>
              <div className="text-[10.5px] font-mono text-muted mt-1.5">
                {n.createdAt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
