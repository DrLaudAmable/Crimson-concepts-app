import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SubpageHeader from "@/components/SubpageHeader";

export default async function MoodboardsPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const moodboards = await prisma.moodboard.findMany({
    where: { clientId: userId },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="Saved Moodboards" />
      <div className="px-6">
        {moodboards.length === 0 && (
          <p className="text-sm text-muted">
            Nothing here yet — your studio will share style boards and inspiration for your shoot here as your session comes together.
          </p>
        )}
        <div className="space-y-3">
          {moodboards.map((m) => (
            <div key={m.id} className="card p-4">
              {m.imageUrl && (
                <div
                  className="w-full aspect-video rounded-2xl mb-3 bg-cover bg-center border border-line"
                  style={{ backgroundImage: `url(${m.imageUrl})` }}
                />
              )}
              <div className="text-sm font-semibold">{m.title}</div>
              {m.note && <p className="text-xs text-muted mt-1 leading-relaxed">{m.note}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
