import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function fmt(n: number) {
  return n.toLocaleString();
}

export default async function PaymentsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const project = await prisma.project.findFirst({
    where: { clientId: userId },
    include: { payments: true },
    orderBy: { createdAt: "desc" }
  });

  const total = project?.totalAmount ?? 0;
  const paid = project?.amountPaid ?? 0;
  const remaining = total - paid;
  const percent = total > 0 ? Math.round((paid / total) * 100) : 0;
  const fullyPaid = remaining <= 0 && total > 0;

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">{project?.title}</div>
        <h1 className="font-display text-2xl">Payments</h1>
      </header>

      <div className="px-6">
        <div className="grid grid-cols-2 gap-2.5 mb-5">
          <StatCard
            label="Total"
            value={`GHS ${fmt(total)}`}
            tone="neutral"
            icon={
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <rect x="2.5" y="5" width="15" height="10.5" rx="2" stroke="#141110" strokeWidth="1.5" />
                <path d="M2.5 8.5h15" stroke="#141110" strokeWidth="1.5" />
              </svg>
            }
          />
          <StatCard
            label="Paid"
            value={`GHS ${fmt(paid)}`}
            tone="good"
            tag={fullyPaid ? "Fully paid" : `${percent}%`}
            icon={
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M4 10.5l4 4 8-9" stroke="#2f7a4f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
          <StatCard
            label="Remaining"
            value={`GHS ${fmt(remaining)}`}
            tone={remaining > 0 ? "attention" : "good"}
            tag={remaining > 0 ? "Due" : "Cleared"}
            icon={
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7.3" stroke="#a4293a" strokeWidth="1.5" />
                <path d="M10 6.5v4l2.8 1.7" stroke="#a4293a" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
          />
          <StatCard
            label="Progress"
            value={`${percent}%`}
            tone="brand"
            icon={
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7.3" stroke="#cead77" strokeWidth="1.5" />
                <path d="M10 2.7a7.3 7.3 0 010 14.6" stroke="#a4293a" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
          />
        </div>

        <div className="flex justify-center mb-8">
          <a
            href="https://crimsonmoments.com/payment"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn-crimson inline-flex items-center gap-2.5"
          >
            Make a Payment
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <h3 className="text-sm font-semibold text-muted mb-3">History</h3>
        <div className="card divide-y divide-line">
          {project?.payments.map((p) => (
            <div key={p.id} className={`flex items-center justify-between px-4 py-3.5 ${p.status === "DUE" ? "opacity-50" : ""}`}>
              <div>
                <div className="text-sm">{p.label}</div>
                <div className="text-[10.5px] font-mono text-muted mt-0.5">
                  {p.status === "PAID"
                    ? `${p.paidAt?.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${p.method}`
                    : p.dueLabel}
                </div>
              </div>
              <div className="text-sm font-mono">GHS {fmt(p.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const toneStyles: Record<string, { bg: string; tagBg: string; tagText: string }> = {
  neutral: { bg: "#f3ede4", tagBg: "#ece4d8", tagText: "#6d635c" },
  good: { bg: "#e7f4ec", tagBg: "#d5ecdd", tagText: "#2f7a4f" },
  attention: { bg: "#fbecee", tagBg: "#f6d9dd", tagText: "#a4293a" },
  brand: { bg: "#fbf3e4", tagBg: "#f2e2bd", tagText: "#8a6a1f" }
};

function StatCard({
  label,
  value,
  icon,
  tone,
  tag
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  tone: "neutral" | "good" | "attention" | "brand";
  tag?: string;
}) {
  const styles = toneStyles[tone];
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: styles.bg }}>
          {icon}
        </div>
        {tag && (
          <span
            className="text-[9.5px] font-mono font-medium rounded-pill px-2 py-0.5"
            style={{ background: styles.tagBg, color: styles.tagText }}
          >
            {tag}
          </span>
        )}
      </div>
      <div className="font-mono text-base text-ink mb-0.5">{value}</div>
      <div className="text-[11px] text-muted">{label}</div>
    </div>
  );
}
