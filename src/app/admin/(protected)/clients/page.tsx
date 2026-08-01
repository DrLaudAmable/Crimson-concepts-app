import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/app/admin/actions";

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    include: { projects: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div>
      <h2 className="font-display text-2xl mb-6">Clients</h2>

      <div className="card divide-y divide-line mb-8">
        {clients.length === 0 && (
          <div className="px-5 py-6 text-sm text-muted">No clients yet — add your first one below.</div>
        )}
        {clients.map((c) => (
          <Link
            key={c.id}
            href={`/admin/clients/${c.id}`}
            className="flex items-center justify-between px-5 py-4 hover:bg-crimson-tint/40 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center font-display text-xs flex-shrink-0">
                {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-semibold flex items-center gap-2">
                  {c.name}
                  {!c.isActive && (
                    <span className="text-[9px] font-mono text-crimson-dark bg-crimson-tint rounded-pill px-2 py-0.5">
                      Revoked
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted">{c.email}</div>
              </div>
            </div>
            <div className="text-xs font-mono text-muted">
              {c.projects.length} moment{c.projects.length !== 1 ? "s" : ""} ›
            </div>
          </Link>
        ))}
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold mb-4">Add a New Client</h3>
        <form action={createClient} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field" name="name" placeholder="Full name" required />
            <input className="input-field" name="email" type="email" placeholder="Email" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field" name="phone" placeholder="Phone (optional)" />
            <input className="input-field" name="city" placeholder="City (optional)" />
          </div>
          <input
            className="input-field"
            name="password"
            type="text"
            placeholder="Initial login password for this client"
            required
          />
          <p className="text-[11px] text-muted">
            Share this password with the client directly — they can't reset it themselves yet.
          </p>
          <button type="submit" className="pill-btn-crimson w-full">
            Add Client
          </button>
        </form>
      </div>
    </div>
  );
}
