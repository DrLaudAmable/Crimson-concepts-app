import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { GalleryItem } from "@prisma/client";

export default async function GalleryPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const project = await prisma.project.findFirst({
    where: { clientId: userId },
    include: { galleryItems: true },
    orderBy: { createdAt: "desc" }
  });

  const byCategory = (project?.galleryItems ?? []).reduce<Record<string, GalleryItem[]>>(
    (acc, item) => {
      acc[item.category] = acc[item.category] || [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">{project?.title}</div>
        <h1 className="font-display text-2xl">Gallery</h1>
      </header>

      <div className="px-6">
        {Object.entries(byCategory).map(([category, items]) => (
          <div key={category} className="mb-7">
            <h3 className="text-sm font-semibold text-muted mb-3">
              {category} {items.every((i) => !i.isLocked) && `(${items.length})`}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {items.map((item) =>
                item.isLocked ? (
                  <div key={item.id} className="aspect-square rounded-2xl bg-white border border-line flex items-center justify-center">
                    <div className="text-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mx-auto mb-1.5 text-muted">
                        <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M8 10V7a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                      <span className="text-[9.5px] font-mono text-muted">Editing</span>
                    </div>
                  </div>
                ) : (
                  <div
                    key={item.id}
                    className="aspect-square rounded-2xl border border-line"
                    style={{ background: "linear-gradient(155deg,#f3e3e6,#fbecee)" }}
                  />
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
