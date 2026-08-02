import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProgressRing from "@/components/ProgressRing";
import Link from "next/link";

function fmtGHS(n: number) {
  return `GHS ${n.toLocaleString()}`;
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const client = await prisma.client.findUnique({
    where: { id: userId },
    include: {
      projects: {
        include: { milestones: true },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  const primary = client?.projects.find((p) => p.status !== "DELIVERED") ?? client?.projects[0];
  const others = client?.projects.filter((p) => p.id !== primary?.id) ?? [];

  const doneCount = primary?.milestones.filter((m) => m.status === "DONE").length ?? 0;
  const totalSteps = primary?.milestones.length || 1;
  const percent = Math.round((doneCount / totalSteps) * 100);
  const currentMilestone = primary?.milestones.find((m) => m.status === "CURRENT");
  const remaining = (primary?.totalAmount ?? 0) - (primary?.amountPaid ?? 0);

  return (
    <div>
      <header className="pt-16 pb-5 px-6 flex items-start justify-between">
        <div>
          <div className="text-[11px] font-mono text-crimson font-medium mb-1">Good to see you</div>
          <h1 className="font-display text-2xl">{client?.name}</h1>
        </div>
        <div className="w-11 h-11 rounded-full bg-ink text-cream flex items-center justify-center font-display text-sm">
          {client?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2)}
        </div>
      </header>

      <div className="px-6">
        <h3 className="text-sm font-semibold text-muted mb-3">Current Session</h3>

        {primary ? (
          <div className="card p-6 mb-4">
            <div className="text-[11px] font-semibold text-crimson mb-1">
              {primary.type.replace("_", " ")} · Full Coverage
            </div>
            <h2 className="font-display text-xl mb-1">{primary.title}</h2>
            <div className="text-xs text-muted mb-5">
              {primary.eventDate?.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
              {primary.location ? ` · ${primary.location}` : ""}
            </div>

            <div className="flex items-center gap-5">
              <ProgressRing percent={percent} />
              <div className="flex-1 space-y-1.5">
                <div className="flex justify-between text-xs text-muted">
                  <span>Paid</span>
                  <span className="font-mono text-ink">{fmtGHS(primary.amountPaid)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Remaining</span>
                  <span className="font-mono text-ink">{fmtGHS(remaining)}</span>
                </div>
              </div>
            </div>

            {currentMilestone && (
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-crimson-tint text-crimson text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                Currently {currentMilestone.title.toLowerCase()}
              </div>
            )}
          </div>
        ) : (
          <div className="card p-6 mb-4 text-sm text-muted">No active sessions yet.</div>
        )}

        <div className="grid grid-cols-4 gap-2.5 mb-8">
          <QuickLink href="/timeline" label="Timeline" icon="timeline" />
          <QuickLink href="/gallery" label="Gallery" icon="gallery" />
          <QuickLink href="/payments" label="Payments" icon="payments" />
          <QuickLink href="/feedback" label="Feedback" icon="feedback" />
        </div>

        {others.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-muted mb-3">Other Bookings</h3>
            <div className="card divide-y divide-line mb-4">
              {others.map((p) => (
                <div key={p.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="w-11 h-11 rounded-xl bg-crimson-tint flex-shrink-0" />
                  <div>
                    <div className="text-sm">{p.title}</div>
                    <div className="text-[10.5px] font-mono text-muted">
                      {p.status.replace("_", " ")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const quickIcons: Record<string, React.ReactNode> = {
  timeline: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.3" stroke="#a4293a" strokeWidth="1.5" />
      <path d="M10 6.2v4l3 1.9" stroke="#a4293a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  gallery: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="#a4293a" strokeWidth="1.5" />
      <path d="M2.5 13.2l4-4 3 3 4-5 3.5 4.5" stroke="#a4293a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  payments: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2.5" y="5" width="15" height="10.5" rx="2" stroke="#a4293a" strokeWidth="1.5" />
      <path d="M2.5 8.5h15" stroke="#a4293a" strokeWidth="1.5" />
    </svg>
  ),
  feedback: (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3 4.3h14v9H8.3l-4.3 4v-4H3v-9z" stroke="#a4293a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

function QuickLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link href={href} className="card flex flex-col items-center justify-center gap-2 py-4">
      <div className="icon-badge">{quickIcons[icon]}</div>
      <span className="text-[11px] font-semibold text-ink">{label}</span>
    </Link>
  );
}
