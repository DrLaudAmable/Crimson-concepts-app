import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SubpageHeader from "@/components/SubpageHeader";

export default async function BookingsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const projects = await prisma.project.findMany({
    where: { clientId: userId },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="My Bookings" />
      <div className="px-6">
        {projects.length === 0 && (
          <p className="text-sm text-muted">No bookings yet.</p>
        )}
        <div className="card divide-y divide-line">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-4 py-4">
              <div>
                <div className="text-sm font-semibold">{p.title}</div>
                <div className="text-[11px] text-muted mt-0.5">
                  {p.type.replace("_", " ")}
                  {p.eventDate ? ` · ${p.eventDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}` : ""}
                </div>
              </div>
              <span className="text-[10px] font-mono text-crimson bg-crimson-tint rounded-pill px-2.5 py-1">
                {p.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
