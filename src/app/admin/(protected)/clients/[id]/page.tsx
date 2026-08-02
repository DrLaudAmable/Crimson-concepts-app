import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ConfirmButton from "@/components/ConfirmButton";
import {
  createProject,
  updateProjectStatus,
  deleteProject,
  addMilestone,
  updateMilestoneStatus,
  deleteMilestone,
  addPayment,
  markPaymentPaid,
  deletePayment,
  addGalleryItem,
  toggleGalleryLock,
  deleteGalleryItem,
  addMoodboard,
  deleteMoodboard,
  addDocument,
  deleteDocument,
  sendNotification,
  deleteNotification,
  revokeClientAccess,
  restoreClientAccess,
  deleteClient
} from "@/app/admin/actions";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = await prisma.client.findUnique({
    where: { id: params.id },
    include: {
      projects: {
        include: {
          milestones: { orderBy: { order: "asc" } },
          payments: true,
          galleryItems: true
        },
        orderBy: { createdAt: "desc" }
      },
      moodboards: { orderBy: { createdAt: "desc" } },
      documents: { orderBy: { createdAt: "desc" } },
      notifications: { orderBy: { createdAt: "desc" }, take: 10 }
    }
  });

  if (!client) notFound();

  return (
    <div>
      <Link
        href="/admin/clients"
        className="w-10 h-10 rounded-full bg-white border border-line flex items-center justify-center shadow-card mb-5"
        aria-label="Back to all clients"
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
          <path d="M12 4L6 10l6 6" stroke="#141110" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-[11px] font-mono text-crimson mb-1">{client.email}</div>
          <h2 className="font-display text-2xl">{client.name}</h2>
          {!client.isActive && (
            <span className="inline-block mt-2 text-[10px] font-mono text-crimson-dark bg-crimson-tint rounded-pill px-2.5 py-1">
              Access revoked
            </span>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {client.isActive ? (
            <form action={revokeClientAccess}>
              <input type="hidden" name="clientId" value={client.id} />
              <ConfirmButton
                label="Revoke Access"
                confirmText={`Revoke ${client.name}'s login access? They won't be able to sign in until you restore it.`}
                className="text-[11px] font-semibold text-crimson-dark"
              />
            </form>
          ) : (
            <form action={restoreClientAccess}>
              <input type="hidden" name="clientId" value={client.id} />
              <button className="text-[11px] font-semibold text-crimson">Restore Access</button>
            </form>
          )}
          <form action={deleteClient}>
            <input type="hidden" name="clientId" value={client.id} />
            <ConfirmButton
              label="Delete Client"
              confirmText={`Permanently delete ${client.name} and everything attached to them — sessions, payments, gallery, documents? This cannot be undone.`}
              className="text-[11px] text-muted underline"
            />
          </form>
        </div>
      </div>

      {client.projects.map((project) => (
        <div key={project.id} className="card p-5 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[11px] font-mono text-crimson">{project.type}</div>
              <div className="font-display text-lg">{project.title}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <form action={updateProjectStatus} className="flex items-center gap-2">
                <input type="hidden" name="projectId" value={project.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <select
                  name="status"
                  defaultValue={project.status}
                  className="text-xs border border-line rounded-pill px-3 py-1.5 bg-white"
                >
                  <option value="INQUIRY">Inquiry</option>
                  <option value="BOOKED">Booked</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="DELIVERED">Delivered</option>
                </select>
                <button className="text-[11px] font-semibold text-crimson">Save</button>
              </form>
              <form action={deleteProject}>
                <input type="hidden" name="projectId" value={project.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <ConfirmButton
                  label="Delete session"
                  confirmText={`Delete "${project.title}" and everything in it — timeline, payments, gallery? This can't be undone.`}
                  className="text-[10.5px] text-muted underline"
                />
              </form>
            </div>
          </div>

          <div className="text-xs text-muted mb-5">
            GHS {project.amountPaid.toLocaleString()} paid of {project.totalAmount.toLocaleString()}
            {project.location ? ` · ${project.location}` : ""}
          </div>

          {/* Milestones */}
          <Section title="Timeline">
            {project.milestones.map((m) => (
              <div key={m.id} className="flex items-center justify-between py-2 border-b border-line last:border-0 gap-2">
                <div>
                  <div className="text-sm">{m.title}</div>
                  <div className="text-[10.5px] font-mono text-muted">{m.dateLabel}</div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <form action={updateMilestoneStatus} className="flex items-center gap-1.5">
                    <input type="hidden" name="milestoneId" value={m.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <select
                      name="status"
                      defaultValue={m.status}
                      className="text-[11px] border border-line rounded-pill px-2.5 py-1 bg-white"
                    >
                      <option value="UPCOMING">Upcoming</option>
                      <option value="CURRENT">Current</option>
                      <option value="DONE">Done</option>
                    </select>
                    <button className="text-[10.5px] font-semibold text-crimson">Save</button>
                  </form>
                  <form action={deleteMilestone}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <ConfirmButton label="✕" confirmText={`Delete "${m.title}"?`} className="text-[13px] text-muted px-1" />
                  </form>
                </div>
              </div>
            ))}
            <details className="mt-3">
              <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Add milestone</summary>
              <form action={addMilestone} className="space-y-2 mt-3">
                <input type="hidden" name="projectId" value={project.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <input className="input-field !py-2 text-sm" name="title" placeholder="Title" required />
                <input className="input-field !py-2 text-sm" name="dateLabel" placeholder="Date label, e.g. Aug 22, 2026" required />
                <input className="input-field !py-2 text-sm" name="description" placeholder="Short description (optional)" />
                <select name="status" className="input-field !py-2 text-sm" defaultValue="UPCOMING">
                  <option value="UPCOMING">Upcoming</option>
                  <option value="CURRENT">Current</option>
                  <option value="DONE">Done</option>
                </select>
                <button className="pill-btn-outline w-full !py-2 text-xs">Add</button>
              </form>
            </details>
          </Section>

          {/* Payments */}
          <Section title="Payments">
            {project.payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-line last:border-0 gap-2">
                <div>
                  <div className="text-sm">{p.label}</div>
                  <div className="text-[10.5px] font-mono text-muted">
                    GHS {p.amount.toLocaleString()} · {p.status === "PAID" ? p.method : p.dueLabel}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {p.status === "DUE" ? (
                    <form action={markPaymentPaid} className="flex items-center gap-1.5">
                      <input type="hidden" name="paymentId" value={p.id} />
                      <input type="hidden" name="projectId" value={project.id} />
                      <input type="hidden" name="clientId" value={client.id} />
                      <select name="method" className="text-[11px] border border-line rounded-pill px-2 py-1 bg-white">
                        <option>Mobile Money</option>
                        <option>Bank Transfer</option>
                        <option>Cash</option>
                      </select>
                      <button className="text-[11px] font-semibold text-crimson">Mark paid</button>
                    </form>
                  ) : (
                    <span className="text-[10.5px] font-mono text-muted">Paid</span>
                  )}
                  <form action={deletePayment}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="projectId" value={project.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <ConfirmButton
                      label="✕"
                      confirmText={`Delete "${p.label}"? ${p.status === "PAID" ? "This will also subtract it from the amount paid." : ""}`}
                      className="text-[13px] text-muted px-1"
                    />
                  </form>
                </div>
              </div>
            ))}
            <details className="mt-3">
              <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Add payment line</summary>
              <form action={addPayment} className="space-y-2 mt-3">
                <input type="hidden" name="projectId" value={project.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <input className="input-field !py-2 text-sm" name="label" placeholder="Label, e.g. Final — Delivery" required />
                <input className="input-field !py-2 text-sm" name="amount" type="number" placeholder="Amount (GHS)" required />
                <select name="status" className="input-field !py-2 text-sm" defaultValue="DUE">
                  <option value="DUE">Due (not yet paid)</option>
                  <option value="PAID">Already paid</option>
                </select>
                <input className="input-field !py-2 text-sm" name="dueLabel" placeholder="Due label, e.g. Due Oct 03, 2026" />
                <button className="pill-btn-outline w-full !py-2 text-xs">Add</button>
              </form>
            </details>
          </Section>

          {/* Gallery */}
          <Section title="Gallery" last>
            <div className="flex flex-col gap-2 mb-3">
              {project.galleryItems.map((g) => (
                <div key={g.id} className="flex items-center gap-1.5">
                  <form action={toggleGalleryLock} className="flex-1">
                    <input type="hidden" name="itemId" value={g.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <input type="hidden" name="currentlyLocked" value={String(g.isLocked)} />
                    <button
                      className={`w-full text-left text-[10.5px] font-mono px-2.5 py-1.5 rounded-pill border ${
                        g.isLocked ? "border-line text-muted" : "border-crimson text-crimson"
                      }`}
                    >
                      {g.category} · {g.isLocked ? "Locked" : "Visible"}
                    </button>
                  </form>
                  <form action={deleteGalleryItem}>
                    <input type="hidden" name="id" value={g.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <ConfirmButton label="✕" confirmText={`Delete "${g.category}" gallery card?`} className="text-[13px] text-muted px-1" />
                  </form>
                </div>
              ))}
            </div>
            <details>
              <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Add gallery category / image</summary>
              <form action={addGalleryItem} className="space-y-2 mt-3">
                <input type="hidden" name="projectId" value={project.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <input className="input-field !py-2 text-sm" name="category" placeholder="Category, e.g. Wedding Day" required />
                <input className="input-field !py-2 text-sm" name="imageUrl" placeholder="Cover image URL (optional)" />
                <input className="input-field !py-2 text-sm" name="externalUrl" placeholder="Full gallery link (Pixieset, portfolio site, etc.)" />
                <label className="flex items-center gap-2 text-xs text-muted">
                  <input type="checkbox" name="isLocked" defaultChecked /> Still editing (hide from client for now)
                </label>
                <button className="pill-btn-outline w-full !py-2 text-xs">Add</button>
              </form>
            </details>
          </Section>
        </div>
      ))}

      <div className="card p-5">
        <h3 className="text-sm font-semibold mb-4">Add a New Session</h3>
        <form action={createProject} className="space-y-3">
          <input type="hidden" name="clientId" value={client.id} />
          <input className="input-field" name="title" placeholder="Session title, e.g. Amara & Kwame" required />
          <div className="grid grid-cols-2 gap-3">
            <select name="type" className="input-field" defaultValue="WEDDING">
              <option value="WEDDING">Wedding</option>
              <option value="PHOTOSHOOT">Photoshoot</option>
              <option value="EVENT">Event</option>
              <option value="BRANDING">Branding</option>
              <option value="OTHER">Other</option>
            </select>
            <input className="input-field" name="eventDate" type="date" />
          </div>
          <input className="input-field" name="location" placeholder="Location (optional)" />
          <input className="input-field" name="totalAmount" type="number" placeholder="Total amount (GHS)" required />
          <button className="pill-btn-crimson w-full">Add Session</button>
        </form>
      </div>

      <div className="card p-5 mt-6">
        <h3 className="text-sm font-semibold mb-4">Client Extras</h3>

        <Section title="Moodboards">
          {client.moodboards.map((m) => (
            <div key={m.id} className="flex items-center justify-between py-1.5 border-b border-line last:border-0">
              <span className="text-xs">{m.title}</span>
              <form action={deleteMoodboard}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <ConfirmButton label="✕" confirmText={`Delete moodboard "${m.title}"?`} className="text-[13px] text-muted px-1" />
              </form>
            </div>
          ))}
          <details className="mt-3">
            <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Add moodboard</summary>
            <form action={addMoodboard} className="space-y-2 mt-3">
              <input type="hidden" name="clientId" value={client.id} />
              <input className="input-field !py-2 text-sm" name="title" placeholder="Title" required />
              <input className="input-field !py-2 text-sm" name="imageUrl" placeholder="Image URL (optional)" />
              <input className="input-field !py-2 text-sm" name="note" placeholder="Note (optional)" />
              <button className="pill-btn-outline w-full !py-2 text-xs">Add</button>
            </form>
          </details>
        </Section>

        <Section title="Documents">
          {client.documents.map((d) => (
            <div key={d.id} className="flex items-center justify-between py-1.5 border-b border-line last:border-0">
              <span className="text-xs">{d.title}</span>
              <form action={deleteDocument}>
                <input type="hidden" name="id" value={d.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <ConfirmButton label="✕" confirmText={`Delete document "${d.title}"?`} className="text-[13px] text-muted px-1" />
              </form>
            </div>
          ))}
          <details className="mt-3">
            <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Add document</summary>
            <form action={addDocument} className="space-y-2 mt-3">
              <input type="hidden" name="clientId" value={client.id} />
              <input className="input-field !py-2 text-sm" name="title" placeholder="Title, e.g. Signed Contract" required />
              <input className="input-field !py-2 text-sm" name="url" placeholder="File URL" required />
              <button className="pill-btn-outline w-full !py-2 text-xs">Add</button>
            </form>
          </details>
        </Section>

        <Section title="Notifications" last>
          {client.notifications.map((n) => (
            <div key={n.id} className="flex items-center justify-between py-1.5 border-b border-line last:border-0 gap-2">
              <span className="text-xs">{n.message}</span>
              <form action={deleteNotification}>
                <input type="hidden" name="id" value={n.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <ConfirmButton
                  label="✕"
                  confirmText="Delete this notification? If it was already sent, this only removes it from their list."
                  className="text-[13px] text-muted px-1 flex-shrink-0"
                />
              </form>
            </div>
          ))}
          <details className="mt-3">
            <summary className="text-xs font-semibold text-crimson cursor-pointer">+ Send notification</summary>
            <form action={sendNotification} className="space-y-2 mt-3">
              <input type="hidden" name="clientId" value={client.id} />
              <input className="input-field !py-2 text-sm" name="message" placeholder="Message to send" required />
              <button className="pill-btn-outline w-full !py-2 text-xs">Send</button>
            </form>
          </details>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={last ? "" : "mb-5 pb-5 border-b border-line"}>
      <h4 className="text-xs font-semibold text-muted mb-2 uppercase tracking-wide">{title}</h4>
      {children}
    </div>
  );
}
