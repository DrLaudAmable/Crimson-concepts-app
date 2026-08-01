import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SubpageHeader from "@/components/SubpageHeader";

export default async function DocumentsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const documents = await prisma.document.findMany({
    where: { clientId: userId },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="Contracts & Documents" />
      <div className="px-6">
        {documents.length === 0 && (
          <p className="text-sm text-muted">
            Your contracts, invoices, and other documents will appear here once your studio uploads them.
          </p>
        )}
        <div className="card divide-y divide-line">
          {documents.map((d) => (
            <a
              key={d.id}
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-4"
            >
              <div>
                <div className="text-sm font-semibold">{d.title}</div>
                <div className="text-[11px] text-muted mt-0.5">
                  {d.createdAt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                </div>
              </div>
              <span className="text-muted text-sm">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
