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

  const remaining = (project?.totalAmount ?? 0) - (project?.amountPaid ?? 0);

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">{project?.title}</div>
        <h1 className="font-display text-2xl">Payments</h1>
      </header>

      <div className="px-6">
        <div className="card p-5 flex items-center justify-between mb-5">
          <SummaryCol label="Total" value={fmt(project?.totalAmount ?? 0)} />
          <div className="w-px h-9 bg-line" />
          <SummaryCol label="Paid" value={fmt(project?.amountPaid ?? 0)} accent />
          <div className="w-px h-9 bg-line" />
          <SummaryCol label="Remaining" value={fmt(remaining)} />
        </div>

        <button className="pill-btn-crimson w-full mb-8">Make a Payment</button>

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

function SummaryCol({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[10.5px] text-muted mb-1">{label}</div>
      <div className={`font-mono text-lg ${accent ? "text-crimson" : "text-ink"}`}>{value}</div>
    </div>
  );
}
