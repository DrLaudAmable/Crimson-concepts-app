import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function TimelinePage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const projects = await prisma.project.findMany({
    where: { clientId: userId },
    include: { milestones: { orderBy: { order: "asc" } } },
    orderBy: { createdAt: "desc" }
  });
  const project = projects[0];

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">Project Journey</div>
        <h1 className="font-display text-2xl">Timeline</h1>
      </header>

      <div className="px-6">
        {projects.length > 1 && (
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {projects.map((p, i) => (
              <div
                key={p.id}
                className={`px-3.5 py-2 rounded-pill text-xs whitespace-nowrap font-semibold ${
                  i === 0 ? "bg-ink text-cream" : "bg-white border border-line text-muted"
                }`}
              >
                {p.title}
              </div>
            ))}
          </div>
        )}

        <div className="relative pl-1">
          {(project?.milestones ?? []).map((m, i, all) => {
            const isLast = i === all.length - 1;
            return (
              <div key={m.id} className="flex gap-4 relative pb-8 last:pb-0">
                {!isLast && (
                  <div className="absolute left-[15px] top-8 bottom-0 w-px bg-line" />
                )}
                <div
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border-2 z-10 ${
                    m.status === "DONE"
                      ? "bg-crimson border-crimson"
                      : m.status === "CURRENT"
                      ? "bg-white border-crimson"
                      : "bg-white border-line"
                  }`}
                >
                  {m.status === "CURRENT" && <span className="w-2 h-2 rounded-full bg-crimson" />}
                </div>
                <div className="pt-0.5">
                  <div className={`text-sm font-semibold ${m.status === "UPCOMING" ? "text-muted" : "text-ink"}`}>
                    {m.title}
                  </div>
                  <div className="text-[11px] font-mono text-muted mb-1">{m.dateLabel}</div>
                  {m.description && (
                    <div className={`text-xs leading-relaxed max-w-[230px] ${m.status === "CURRENT" ? "text-ink" : "text-muted"}`}>
                      {m.description}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
