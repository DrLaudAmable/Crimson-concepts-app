import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function GalleryPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const project = await prisma.project.findFirst({
    where: { clientId: userId },
    include: { galleryItems: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">{project?.title}</div>
        <h1 className="font-display text-2xl">Gallery</h1>
      </header>

      <div className="px-6 space-y-4">
        {(project?.galleryItems ?? []).length === 0 && (
          <p className="text-sm text-muted">Your galleries will appear here once your studio publishes them.</p>
        )}

        {(project?.galleryItems ?? []).map((item) =>
          item.isLocked ? (
            <div key={item.id} className="card p-6 flex items-center gap-4 opacity-70">
              <div className="w-14 h-14 rounded-2xl bg-cream flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="10" width="14" height="10" rx="2" stroke="#8a8078" strokeWidth="1.5" />
                  <path d="M8 10V7a4 4 0 018 0v3" stroke="#8a8078" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold">{item.category}</div>
                <div className="text-[11px] font-mono text-muted mt-0.5">Still editing — not yet ready</div>
              </div>
            </div>
          ) : (
            <a
              key={item.id}
              href={item.externalUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="card overflow-hidden block relative"
            >
              <div
                className="w-full aspect-[4/3] bg-cover bg-center"
                style={
                  item.imageUrl
                    ? { backgroundImage: `url(${item.imageUrl})` }
                    : { background: "linear-gradient(155deg,#f3e3e6,#fbecee)" }
                }
              />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">{item.category}</div>
                  <div className="text-[11px] text-muted mt-0.5">View full gallery</div>
                </div>
                <span className="w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center flex-shrink-0">
                  ↗
                </span>
              </div>
            </a>
          )
        )}
      </div>
    </div>
  );
}
