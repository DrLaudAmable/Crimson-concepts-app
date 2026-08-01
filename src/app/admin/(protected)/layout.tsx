import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import { logoutAdmin } from "@/app/admin/actions";

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!isAdminAuthed()) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-line bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <div className="text-[10px] font-mono text-crimson">Crimson Studio</div>
          <div className="font-display text-lg leading-tight">Client Management</div>
        </div>
        <form action={logoutAdmin}>
          <button className="text-xs font-semibold text-muted">Log out</button>
        </form>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
